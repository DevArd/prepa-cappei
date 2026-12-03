-- Comptes d'essai temporaires, à créer dans l'éditeur SQL de Supabase avant de
-- lancer les essais, puis à supprimer (voir la fin du fichier).
-- Remplacez MOT_DE_PASSE par une longue chaîne aléatoire, la même que la
-- variable d'environnement ESSAI_MDP. Ne l'enregistrez pas dans le dépôt.
do $$
declare
  v_email text;
  v_id uuid;
begin
  foreach v_email in array array['essai-admin@example.com', 'essai-invite@example.com', 'essai-intrus@example.com'] loop
    v_id := gen_random_uuid();
    insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, email_change, email_change_token_new, recovery_token)
    values ('00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email,
      extensions.crypt('MOT_DE_PASSE', extensions.gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
    insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (gen_random_uuid(), v_id, v_id::text,
      jsonb_build_object('sub', v_id::text, 'email', v_email, 'email_verified', true, 'phone_verified', false),
      'email', now(), now(), now());
  end loop;
  insert into public.invitations (email, admin, note) values
    ('essai-admin@example.com', true, 'compte d''essai temporaire'),
    ('essai-invite@example.com', false, 'compte d''essai temporaire');
end $$;

-- Après les essais :
-- delete from auth.users where email like 'essai-%@example.com';
-- delete from public.invitations where email like 'essai-%@example.com';
