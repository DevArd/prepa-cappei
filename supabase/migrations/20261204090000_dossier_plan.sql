-- Atelier dossier (épreuve 2) et plan de révision.
-- Deux contenus de plus, deux types d'appel à Claude de plus, et un poids par
-- appel : relire un dossier entier coûte plus cher que poser une question.

-- -------------------------------------------------------------------- Contenus
alter table public.contenus drop constraint contenus_cle_check;
alter table public.contenus add constraint contenus_cle_check
  check (cle in ('meta', 'themes', 'fiches', 'quiz', 'sigles', 'jury', 'referentiel', 'dossier', 'positionnement'));

-- ------------------------------------------------------------- Journal du jury
alter table public.jury_appels drop constraint jury_appels_type_check;
alter table public.jury_appels add constraint jury_appels_type_check
  check (type in ('question', 'bilan', 'relecture', 'anticipation'));
alter table public.jury_appels
  add column poids smallint not null default 1 check (poids between 1 and 20);
comment on column public.jury_appels.poids is
  'Nombre d''échanges décomptés des plafonds pour cet appel : 1 pour une question ou un bilan, 5 pour un travail sur le dossier.';
comment on table private.reglages is
  'Plafonds d''échanges avec Claude sur 24 heures glissantes : par personne, et pour tout le monde. Un travail sur le dossier compte pour 5 échanges.';

-- Réserve un appel si les plafonds le permettent. Seule cette fonction écrit
-- dans le journal : une personne ne peut pas effacer ses appels pour repartir de zéro.
create or replace function private.jury_reserver(p_epreuve text, p_type text) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_r private.reglages;
  v_poids integer;
  v_moi integer;
  v_tous integer;
  v_id bigint;
begin
  if v_uid is null or not (select private.est_autorise()) then
    return jsonb_build_object('ok', false, 'raison', 'non_autorise');
  end if;
  if p_type is null or p_type not in ('question', 'bilan', 'relecture', 'anticipation')
     or p_epreuve is null or length(p_epreuve) > 20 then
    return jsonb_build_object('ok', false, 'raison', 'demande_invalide');
  end if;
  v_poids := case when p_type in ('relecture', 'anticipation') then 5 else 1 end;
  perform pg_advisory_xact_lock(hashtextextended(v_uid::text, 0));
  select * into v_r from private.reglages limit 1;
  select coalesce(sum(poids), 0) into v_moi from public.jury_appels
    where user_id = v_uid and cree_le > now() - interval '24 hours';
  if v_moi + v_poids > v_r.jury_par_personne_par_jour then
    return jsonb_build_object('ok', false, 'raison', 'plafond_personnel');
  end if;
  select coalesce(sum(poids), 0) into v_tous from public.jury_appels
    where cree_le > now() - interval '24 hours';
  if v_tous + v_poids > v_r.jury_total_par_jour then
    return jsonb_build_object('ok', false, 'raison', 'plafond_general');
  end if;
  insert into public.jury_appels (user_id, epreuve, type, poids)
    values (v_uid, p_epreuve, p_type, v_poids) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id,
    'restant', v_r.jury_par_personne_par_jour - v_moi - v_poids);
end
$$;
