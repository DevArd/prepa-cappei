-- Prépa CAPPEI : socle de la base.
-- Principe : se connecter ne suffit pas. Seule une adresse présente dans
-- public.invitations (et confirmée) lit les contenus, enregistre sa
-- progression ou appelle le jury. Les administrateurs gèrent la liste.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- ---------------------------------------------------------------- Invitations
create table public.invitations (
  email   text primary key
          check (email = lower(btrim(email)) and email like '%_@_%' and length(email) <= 254),
  admin   boolean not null default false,
  note    text check (note is null or length(note) <= 200),
  cree_le timestamptz not null default now()
);
comment on table public.invitations is
  'Adresses autorisées à utiliser l''outil. admin = peut gérer cette liste et publier les contenus.';
alter table public.invitations enable row level security;

-- Fonctions d'autorisation : hors du schéma exposé, elles lisent auth.users
-- et la liste d'invitations avec les droits de leur propriétaire.
create function private.email_courant() returns text
language sql stable security definer set search_path = ''
as $$
  select lower(u.email)
  from auth.users u
  where u.id = (select auth.uid()) and u.email_confirmed_at is not null
$$;

create function private.est_autorise() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.invitations i
    where i.email = (select private.email_courant())
  )
$$;

create function private.est_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.invitations i
    where i.email = (select private.email_courant()) and i.admin
  )
$$;

revoke all on function private.email_courant(), private.est_autorise(), private.est_admin() from public, anon;
grant execute on function private.email_courant(), private.est_autorise(), private.est_admin() to authenticated;

revoke all on table public.invitations from anon, authenticated;
grant select, insert, update, delete on table public.invitations to authenticated;

create policy "admin lit les invitations" on public.invitations
  for select to authenticated using ((select private.est_admin()));
create policy "admin ajoute une invitation" on public.invitations
  for insert to authenticated with check ((select private.est_admin()));
-- Un administrateur ne peut ni modifier ni retirer sa propre ligne :
-- il ne se ferme pas la porte par erreur.
create policy "admin modifie une invitation" on public.invitations
  for update to authenticated
  using ((select private.est_admin()) and email <> (select private.email_courant()))
  with check ((select private.est_admin()) and email <> (select private.email_courant()));
create policy "admin retire une invitation" on public.invitations
  for delete to authenticated
  using ((select private.est_admin()) and email <> (select private.email_courant()));

-- Ce que l'application demande au démarrage.
create function public.mon_acces() returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object('autorise', private.est_autorise(), 'admin', private.est_admin())
$$;
revoke all on function public.mon_acces() from public, anon;
grant execute on function public.mon_acces() to authenticated;

-- ------------------------------------------------------------------- Contenus
create table public.contenus (
  cle     text primary key
          check (cle in ('meta', 'themes', 'fiches', 'quiz', 'sigles', 'jury', 'referentiel')),
  donnees jsonb not null check (octet_length(donnees::text) <= 2000000),
  maj     timestamptz not null default now()
);
comment on table public.contenus is
  'Contenus de révision (un document JSON par clé), lisibles par les seules personnes invitées.';
alter table public.contenus enable row level security;
revoke all on table public.contenus from anon, authenticated;
grant select, insert, update, delete on table public.contenus to authenticated;

create policy "invités lisent les contenus" on public.contenus
  for select to authenticated using ((select private.est_autorise()));
create policy "admin publie un contenu" on public.contenus
  for insert to authenticated with check ((select private.est_admin()));
create policy "admin remplace un contenu" on public.contenus
  for update to authenticated
  using ((select private.est_admin())) with check ((select private.est_admin()));
create policy "admin retire un contenu" on public.contenus
  for delete to authenticated using ((select private.est_admin()));

-- --------------------------------------------------------------- Progressions
create table public.progressions (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  etat    jsonb not null check (octet_length(etat::text) <= 400000),
  maj     timestamptz not null default now()
);
comment on table public.progressions is
  'Progression de chaque personne (quiz, fiches lues, entretiens), visible d''elle seule.';
alter table public.progressions enable row level security;
revoke all on table public.progressions from anon, authenticated;
grant select, insert, update, delete on table public.progressions to authenticated;

create policy "chacun lit sa progression" on public.progressions
  for select to authenticated
  using ((select auth.uid()) = user_id and (select private.est_autorise()));
create policy "chacun crée sa progression" on public.progressions
  for insert to authenticated
  with check ((select auth.uid()) = user_id and (select private.est_autorise()));
create policy "chacun met à jour sa progression" on public.progressions
  for update to authenticated
  using ((select auth.uid()) = user_id and (select private.est_autorise()))
  with check ((select auth.uid()) = user_id and (select private.est_autorise()));
create policy "chacun efface sa progression" on public.progressions
  for delete to authenticated using ((select auth.uid()) = user_id);

-- ------------------------------------------------------- Jury : journal, quotas
create table private.reglages (
  id                        boolean primary key default true check (id),
  jury_par_personne_par_jour integer not null default 40 check (jury_par_personne_par_jour >= 0),
  jury_total_par_jour        integer not null default 400 check (jury_total_par_jour >= 0)
);
comment on table private.reglages is
  'Plafonds d''appels au jury simulé sur 24 heures glissantes : par personne, et pour tout le monde.';
insert into private.reglages default values;
alter table private.reglages enable row level security;

create table public.jury_appels (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references auth.users (id) on delete cascade,
  cree_le       timestamptz not null default now(),
  epreuve       text not null check (length(epreuve) <= 20),
  type          text not null check (type in ('question', 'bilan')),
  tokens_entree integer,
  tokens_sortie integer,
  modele        text check (modele is null or length(modele) <= 80)
);
comment on table public.jury_appels is
  'Un appel au jury simulé par ligne : sert aux plafonds et au suivi du coût. Aucun texte d''entretien n''y est conservé.';
create index jury_appels_personne_idx on public.jury_appels (user_id, cree_le desc);
create index jury_appels_date_idx on public.jury_appels (cree_le desc);
alter table public.jury_appels enable row level security;
revoke all on table public.jury_appels from anon, authenticated;
grant select on table public.jury_appels to authenticated;

create policy "chacun lit ses appels, l'admin les lit tous" on public.jury_appels
  for select to authenticated
  using ((select auth.uid()) = user_id or (select private.est_admin()));

-- Réserve un appel si les plafonds le permettent. Seule cette fonction écrit
-- dans le journal : une personne ne peut pas effacer ses appels pour repartir de zéro.
create function private.jury_reserver(p_epreuve text, p_type text) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_r private.reglages;
  v_moi integer;
  v_tous integer;
  v_id bigint;
begin
  if v_uid is null or not (select private.est_autorise()) then
    return jsonb_build_object('ok', false, 'raison', 'non_autorise');
  end if;
  if p_type not in ('question', 'bilan') or p_epreuve is null or length(p_epreuve) > 20 then
    return jsonb_build_object('ok', false, 'raison', 'demande_invalide');
  end if;
  perform pg_advisory_xact_lock(hashtextextended(v_uid::text, 0));
  select * into v_r from private.reglages limit 1;
  select count(*) into v_moi from public.jury_appels
    where user_id = v_uid and cree_le > now() - interval '24 hours';
  if v_moi >= v_r.jury_par_personne_par_jour then
    return jsonb_build_object('ok', false, 'raison', 'plafond_personnel');
  end if;
  select count(*) into v_tous from public.jury_appels
    where cree_le > now() - interval '24 hours';
  if v_tous >= v_r.jury_total_par_jour then
    return jsonb_build_object('ok', false, 'raison', 'plafond_general');
  end if;
  insert into public.jury_appels (user_id, epreuve, type)
    values (v_uid, p_epreuve, p_type) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id,
    'restant', v_r.jury_par_personne_par_jour - v_moi - 1);
end
$$;

-- Complète la ligne réservée avec la consommation constatée.
create function private.jury_consigner(p_id bigint, p_entree integer, p_sortie integer, p_modele text)
returns void
language sql volatile security definer set search_path = ''
as $$
  update public.jury_appels
  set tokens_entree = greatest(p_entree, 0), tokens_sortie = greatest(p_sortie, 0), modele = left(p_modele, 80)
  where id = p_id and user_id = (select auth.uid()) and tokens_entree is null
$$;

revoke all on function private.jury_reserver(text, text), private.jury_consigner(bigint, integer, integer, text) from public, anon;
grant execute on function private.jury_reserver(text, text), private.jury_consigner(bigint, integer, integer, text) to authenticated;

create function public.jury_reserver(p_epreuve text, p_type text) returns jsonb
language sql volatile security invoker set search_path = ''
as $$ select private.jury_reserver(p_epreuve, p_type) $$;

create function public.jury_consigner(p_id bigint, p_entree integer, p_sortie integer, p_modele text)
returns void
language sql volatile security invoker set search_path = ''
as $$ select private.jury_consigner(p_id, p_entree, p_sortie, p_modele) $$;

revoke all on function public.jury_reserver(text, text), public.jury_consigner(bigint, integer, integer, text) from public, anon;
grant execute on function public.jury_reserver(text, text), public.jury_consigner(bigint, integer, integer, text) to authenticated;

-- ------------------------------------- Inscription réservée aux adresses invitées
-- À brancher dans Authentication > Hooks > « Before User Created ».
-- Tant qu'il n'est pas branché, une personne non invitée peut créer un compte,
-- mais elle n'accède à rien : les règles ci-dessus la bloquent.
create function public.hook_inscription_sur_invitation(event jsonb) returns jsonb
language plpgsql stable set search_path = ''
as $$
declare
  v_email text := lower(btrim(event -> 'user' ->> 'email'));
begin
  if v_email is not null and exists (select 1 from public.invitations where email = v_email) then
    return '{}'::jsonb;
  end if;
  return jsonb_build_object('error', jsonb_build_object(
    'http_code', 403,
    'message', 'Cette adresse ne figure pas sur la liste des personnes autorisées.'));
end
$$;
revoke all on function public.hook_inscription_sur_invitation(jsonb) from public, anon, authenticated;
grant execute on function public.hook_inscription_sur_invitation(jsonb) to supabase_auth_admin;
grant select on table public.invitations to supabase_auth_admin;
create policy "le service d'authentification lit les invitations" on public.invitations
  for select to supabase_auth_admin using (true);
