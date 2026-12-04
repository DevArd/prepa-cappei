# Prépa CAPPEI

Outil de révision pour le CAPPEI (certificat d'aptitude professionnelle aux
pratiques de l'éducation inclusive) : fiches, quiz à répétition espacée, sigles,
entretien simulé avec le jury, atelier pour le dossier de l'épreuve 2,
auto-positionnement sur le référentiel et plan de révision jusqu'à l'épreuve.
L'accès est réservé aux personnes invitées.

Outil indépendant, sans lien avec le ministère de l'Éducation nationale.

## Ce que contient le dépôt

| Dossier | Rôle |
|---|---|
| `src/` | Les contenus, à la main : fiches, questions, sigles, épreuves, référentiel, étapes du dossier, lien entre compétences et fiches. |
| `build.py` | Contrôle les contenus et produit `data/*.json`. |
| `data/` | Les contenus prêts à publier (produits par `build.py`). |
| `site/` | Le site : pages, polices et bibliothèque de connexion. Aucun contenu de révision n'y figure. |
| `supabase/migrations/` | La base : invitations, contenus, progression, journal du jury, règles d'accès. |
| `supabase/functions/jury/` | La fonction serveur qui interroge Claude pour l'entretien simulé et pour le travail sur le dossier. |
| `essais/` | Les vérifications automatiques (règles d'accès, parcours dans le navigateur). |
| `recherche/` | Les deux rapports de sources qui ont servi à rédiger et contrôler les fiches. |
| `artifact/` | La première version, publiée comme page claude.ai (sans comptes). |

## Comment l'accès est protégé

- Se connecter ne suffit pas : seule une adresse présente dans la table
  `invitations` lit les contenus, enregistre sa progression ou appelle le jury.
  Ce sont les règles de la base qui le garantissent, pas le site.
- Les contenus sont dans la base, pas dans le site : une personne non invitée
  qui ouvre le site ne peut rien télécharger.
- La progression de chacun n'est lisible que par lui.
- La clé de l'API Claude n'existe que comme secret de la fonction serveur
  (`ANTHROPIC_API_KEY`). Elle n'est ni dans ce dépôt ni dans le site.
- Le site ne charge que ses propres fichiers et ne parle qu'au projet Supabase
  (règle `Content-Security-Policy` dans `site/index.html`).

## Mettre à jour les contenus

```bash
python3 build.py
```

Le script signale toute erreur (identifiant en double, thème inconnu, question
sans explication…). Ensuite, dans le site, page **Administration** → « Remplacer
des contenus » : choisissez les fichiers de `data/` à publier.

## Le dossier, le positionnement et le plan

- **Atelier dossier** (`src/dossier.json`) : six étapes, chacune avec son but,
  des questions pour guider l'écriture et les pièges à éviter. Le candidat écrit
  son texte dans le site ; il est enregistré avec sa progression. Deux demandes
  à Claude sont possibles : une relecture critique et la liste des questions
  que la commission posera probablement. L'outil ne rédige pas à la place du
  candidat, et seul le texte est transmis, pas les documents.
- **Texte complet** : depuis l'atelier, une page réunit les étapes rédigées,
  dans l'ordre, pour les copier, les télécharger en fichier texte ou les
  imprimer.
- **Auto-positionnement** (`src/positionnement.json`) : pour chacune des vingt
  compétences du référentiel, le candidat se situe sur quatre niveaux. Le
  fichier relie chaque compétence aux fiches qui la travaillent.
- **Plan de révision** : calculé dans le navigateur à partir de la date de
  l'épreuve, des fiches lues et du positionnement. Les fiches sur l'examen
  viennent d'abord, puis celles des compétences jugées les moins sûres ; la
  dernière semaine est gardée pour réviser. Les objectifs de la semaine (fiches,
  questions de quiz, un entretien simulé, une étape du dossier) sont fixés le
  lundi et ne bougent plus de la semaine.

## Travailler sur plusieurs appareils

La progression est enregistrée sur l'appareil et dans le compte. Quand deux
appareils sont ouverts sur le même compte, aucun n'écrase l'autre :

- chaque appareil retient la version du compte qu'il a lue en dernier et
  n'écrit que si le compte n'a pas changé depuis. Sinon, il relit le compte,
  réunit les deux versions, puis écrit le résultat ;
- la réunion se fait élément par élément : chaque question de quiz, chaque
  compétence du positionnement, chaque étape du dossier. Deux étapes
  différentes modifiées sur deux appareils sont donc gardées toutes les deux ;
- si la même étape du dossier a été modifiée des deux côtés, le texte le plus
  récent est gardé et l'autre est mis de côté dans la page de l'étape, où l'on
  peut le relire, le reprendre ou le supprimer ;
- le site regarde si le compte a changé au retour sur l'onglet, à l'ouverture
  de l'atelier dossier et une fois par minute.

Un onglet resté ouvert avec une ancienne version du site écrit encore sans ce
contrôle tant qu'il n'a pas été rechargé.

## Le jury simulé

`supabase/functions/jury/index.ts` reçoit l'épreuve et le fil de l'entretien,
ou le texte du dossier pour une relecture, vérifie l'accès et les plafonds,
compose les consignes à partir des contenus publiés et renvoie la réponse de
Claude au fil de l'eau.

- Modèle : `claude-opus-5-5` (modifiable par le secret `JURY_MODELE`), effort
  `low` pour les questions, `medium` pour le bilan et le dossier, repli automatique sur le
  modèle recommandé si une demande est déclinée.
- Plafonds sur 24 heures glissantes, dans la table `private.reglages` :
  40 échanges par personne, 400 pour l'ensemble du site. Chaque question et
  chaque bilan compte pour un échange ; une relecture de dossier ou une liste
  de questions probables en compte cinq (colonne `poids` du journal).
- Le journal `jury_appels` garde le nombre de jetons de chaque échange, jamais
  le texte des entretiens ni celui des dossiers.

## Mise en service (à faire une fois)

Dans le tableau de bord Supabase du projet `prepa-cappei` :

1. **Premier administrateur** — éditeur SQL :
   `insert into public.invitations (email, admin) values ('votre.adresse@exemple.fr', true);`
   (adresse en minuscules). Les invitations suivantes se font dans le site.
2. **Clé Claude** — Edge Functions → Secrets : ajouter `ANTHROPIC_API_KEY`.
3. **Adresse du site** — Authentication → URL Configuration : mettre l'adresse
   où le site est hébergé dans « Site URL ».
4. **Envoi des courriels** — Authentication → SMTP : brancher un service d'envoi.
   Sans cela, Supabase n'envoie de courriel de connexion qu'aux membres de
   l'organisation Supabase.
5. **Inscriptions sur invitation** — Authentication → Hooks → « Before User
   Created » : choisir la fonction Postgres `public.hook_inscription_sur_invitation`.
   Une adresse non invitée ne peut alors même plus créer de compte.
6. **Courriel en français** (facultatif) — Authentication → Email Templates →
   « Magic Link » : traduire le message ; pour un code à saisir, y placer `{{ .Token }}`.

## Hébergement : Cloudflare

Le site est le dossier `site/`, servi tel quel, sans étape de construction.
Le dépôt est relié à Cloudflare (Workers & Pages → importer un dépôt Git) ; le
fichier `wrangler.jsonc`, à la racine, indique à Cloudflare de ne publier que
`site/`. Sans lui, Cloudflare choisit lui-même un dossier et peut publier le
mauvais. Aucun réglage n'est à saisir dans Cloudflare : commande de
construction vide, commande de déploiement par défaut (`npx wrangler deploy`).

Chaque envoi sur la branche principale met le site à jour. Le fichier
`site/_headers` ajoute les en-têtes de sécurité (pas d'affichage dans un cadre,
pas d'indexation par les moteurs de recherche).

L'adresse obtenue (`https://….workers.dev` ou votre propre domaine) est celle à
indiquer dans Supabase, Authentication → URL Configuration → « Site URL ».

## Essayer le site sur son ordinateur

```bash
cd site && python3 -m http.server 8770 --bind 127.0.0.1
```

Puis ouvrir http://127.0.0.1:8770/ (cette adresse doit figurer dans les
« Redirect URLs » de Supabase pour que le lien du courriel y ramène).

## Vérifications automatiques

`essais/comptes.sql` crée trois comptes d'essai temporaires (administrateur,
invité, non invité). Avec `ESSAI_MDP` dans l'environnement :

```bash
python3 essais/regles.py data
```

```bash
python3 essais/sessions.py && node essais/site.js
```

```bash
python3 essais/sessions.py && node essais/appareils.js
```

```bash
python3 essais/dossier.py
```

Le premier contrôle les règles d'accès sur l'API réelle ; le deuxième parcourt le
site dans un navigateur (le site doit être servi sur le port 8770), en simulant
les réponses de Claude ; le troisième ouvre le même compte sur deux appareils
et vérifie qu'aucun texte du dossier ne se perd ; le quatrième appelle
réellement Claude (une question d'entretien, une relecture et une liste de
questions probables sur un dossier fictif, soit onze échanges facturés).
`sessions.py` ouvre les sessions des comptes d'essai et remet leur progression
à zéro. Supprimez les comptes d'essai ensuite.

## Bibliothèques et polices embarquées

- `site/vendor/supabase-2.120.0.js` : `@supabase/supabase-js` 2.120.0 (licence MIT), fichier `dist/umd/supabase.js` du paquet npm.
- `site/polices/` : Atkinson Hyperlegible et Bricolage Grotesque (licence OFL 1.1), paquets Fontsource.
- Fonction serveur : `@anthropic-ai/sdk` 1.16.0 et `@supabase/supabase-js` 2.120.0, versions figées dans le code.
