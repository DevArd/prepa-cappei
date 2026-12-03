# CAPPEI — textes, examen, VAEP, formation, référentiel (recherche de sources)

Recherche effectuée le 2026-12-03. Périmètre : le CAPPEI lui-même (pas le cadre général de l'école inclusive).

## 0. Méthode, accès aux sources et conventions

### 0.1 Ce qui a pu être ouvert / ce qui a été refusé

| Source | Résultat |
|---|---|
| `echanges.dila.gouv.fr` (open data officiel de la DILA = données de Légifrance, bases LEGI et JORF) | **Ouvert.** Archive `Freemium_legi_global_20261108-140000.tar.gz` (1,2 Go, état au 8 nov. 2026) téléchargée et analysée intégralement (2 822 056 fichiers), plus les 28 archives quotidiennes `LEGI_2026-11-08` → `LEGI_2026-12-02`. Archive `Freemium_jorf_global_20261108-140000.tar.gz` (1,6 Go) utilisée pour la rédaction d'origine des textes modificatifs. La base « CIRCULAIRES » de la DILA (flux février-avril 2021) a aussi été contrôlée : elle ne contient pas la circulaire CAPPEI de 2021 (aucun NOR MENE21…). |
| `eduscol.education.fr/document/…/download` (PDF éduscol/DGESCO) | **Ouvert** (vademecum CAPPEI, FAQ VAEP DGESCO). |
| `siec.education.fr` (SIEC – académies de Paris, Créteil, Versailles) | **Ouvert** (arrêtés et avis d'ouverture 2026/2027, livret 1 VAEP). |
| `www.assemblee-nationale.fr`, `www.senat.fr` (réponses ministérielles publiées au JO) | **Ouvert.** |
| `www.legifrance.gouv.fr` | **Refusé** : HTTP 403, page « Just a moment… Enable JavaScript and cookies to continue » (challenge Cloudflare). Les textes ont été lus dans la base LEGI de la DILA (même donnée source). |
| `www.education.gouv.fr` (dont le Bulletin officiel) | **Refusé** : HTTP 403 « Sorry, you have been blocked – You are unable to access education.gouv.fr » (Cloudflare). |
| `eduscol.education.gouv.fr` (pages HTML éduscol) | **Refusé** : même blocage Cloudflare (403). |
| `www.ac-clermont.fr`, `www.ac-bordeaux.fr`, `www.ac-normandie.fr` | **Refusé** : même blocage Cloudflare (403). |
| `ac-clermont.fr` (sans www) | Échec TLS (« certificate has expired »). |
| `media.ac-normandie.fr` | Connexion réinitialisée par le serveur. |
| `ac-nice.fr` | Refus du proxy (403 CONNECT). |
| `web.archive.org` | Ajout à la liste d'hôtes refusé par le service d'environnement ; non utilisé. |
| Outil WebFetch | Inutilisable ici (ne résout aucun hôte). Seul WebSearch fonctionne (résumés de moteur de recherche = source secondaire). |

**Conséquence principale : le texte de la circulaire du 12 février 2021 (BO n° 10 du 11 mars 2021) et ses annexes n'ont PAS pu être ouverts.** Tout ce qui relève de cette circulaire est donc soit confirmé indirectement par un document officiel qui la cite (FAQ DGESCO de juin 2024, documents SIEC 2026), soit classé « non vérifié ».

### 0.2 Conventions

- **[OFFICIEL-OUVERT]** : lu par moi sur une source officielle effectivement ouverte ; citation verbatim.
- **[SECONDAIRE]** : vu seulement dans un résumé de moteur de recherche ou une source non officielle ; à ne pas utiliser sans revérification.
- **[NON TROUVÉ]** : non trouvé / non vérifiable ici.
- Pour les textes lus dans la base LEGI : j'indique l'identifiant de l'article (`LEGIARTI…`), son état (`VIGUEUR`, `MODIFIE`, `ABROGE`) et ses dates, tels qu'ils figurent dans le XML officiel. L'URL Légifrance correspondante est donnée pour information mais **n'a pas été ouverte**.
- Source LEGI (une seule URL pour tous les textes) : <https://echanges.dila.gouv.fr/OPENDATA/LEGI/Freemium_legi_global_20261108-140000.tar.gz> (répertoire : <https://echanges.dila.gouv.fr/OPENDATA/LEGI/>).

---

## 1. Textes en vigueur et leurs versions

### 1.1 Décret n° 2017-169 du 10 février 2017 — [OFFICIEL-OUVERT]

- Titre : « Décret n° 2017-169 du 10 février 2017 relatif au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive et à la formation professionnelle spécialisée »
- NOR : MENE1704063D — « JORF n°0037 du 12 février 2017 » — état : `VIGUEUR` — début 2017-02-13 — **dernière modification : 2020-12-24**.
- Identifiants : `JORFTEXT000034026196` / `LEGITEXT000034029137`.
- Source : base LEGI DILA (URL § 0.2), chemin `legi/global/code_et_TNC_en_vigueur/TNC_en_vigueur/JORF/TEXT/00/00/34/02/61/JORFTEXT000034026196/`. URL Légifrance correspondante (non ouverte) : <https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034026196>.
- Signataires : « Fait le 10 février 2017. Bernard Cazeneuve / Par le Premier ministre : La ministre de l'éducation nationale, de l'enseignement supérieur et de la recherche, Najat Vallaud-Belkacem ».

**Texte consolidé en vigueur (articles à l'état `VIGUEUR`) :**

> **Article 1** (en vigueur depuis 2017-02-13, LEGIARTI000034029150)
> « Il est institué un certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI), commun aux enseignants du premier degré et du second degré.
> Ce certificat est destiné à attester la qualification des enseignants du premier degré et du second degré appelés à exercer leurs fonctions dans les écoles, dans les établissements scolaires, dans les établissements et services accueillant des élèves présentant des besoins éducatifs particuliers liés à une situation de handicap, de grande difficulté scolaire ou à une maladie et à contribuer à la mission de prévention des difficultés d'apprentissage et d'adaptation de l'enseignement. »

> **Article 2** (version en vigueur depuis 2020-12-24, LEGIARTI000042724748 — « Modifié par Décret n°2020-1634 du 21 décembre 2020 - art. 1 »)
> « Peuvent se présenter à l'examen conduisant à la délivrance du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) les enseignants du premier degré et du second degré de l'enseignement public, titulaires et contractuels employés par contrat à durée indéterminée, ainsi que les maîtres contractuels, les maîtres agréés et les maîtres délégués employés par contrat à durée indéterminée des établissements d'enseignement privés sous contrat.
> Le certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) peut être délivré par la voie de la validation des acquis de l'expérience professionnelle. »

> **Article 3** (version en vigueur depuis 2020-12-24, LEGIARTI000042724746 — modifié par le décret n° 2020-1634, art. 1)
> « Un arrêté du ministre chargé de l'éducation nationale fixe les modalités d'organisation de l'examen et de la validation des acquis de l'expérience professionnelle conduisant à la délivrance du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) et la nature des épreuves. Il fixe également la composition du jury et de ses commissions. »

> **Article 4** (en vigueur depuis 2017-02-13, LEGIARTI000034029140)
> « Une formation préparant au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) est organisée à l'intention des enseignants du premier degré et du second degré de l'enseignement public, titulaires ou contractuels employés par contrat à durée indéterminée, exerçant leurs fonctions dans les écoles, dans les établissements scolaires et dans les établissements et services mentionnés au second alinéa de l'article 1er. »

> **Article 5** (en vigueur depuis 2017-02-13, LEGIARTI000034029142)
> « La formation mentionnée à l'article 4 comporte des modules de formation communs, d'approfondissement et de professionnalisation dans l'emploi.
> Les candidats se présentent à la certification après avoir suivi cette formation.
> Les candidats reçus à la certification ont, de droit, accès à des modules de formation d'initiative nationale pour compléter leur formation, pour un volume horaire équivalent à un tiers du volume total de l'ensemble des modules mentionnés au premier alinéa, dans des conditions fixées par arrêté du ministre chargé de l'éducation nationale. »

> **Article 6** (en vigueur depuis 2017-02-13, LEGIARTI000034029144)
> « Un arrêté du ministre chargé de l'éducation nationale fixe les conditions générales d'organisation de la formation préparant aux épreuves du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI), ses modalités et ses contenus. »

> **Article 7** (en vigueur depuis 2017-02-13, LEGIARTI000034029146)
> « Les modules de formation d'initiative nationale sont organisés au niveau académique, interacadémique ou national.
> Un module de formation d'initiative nationale est spécifiquement ouvert aux conseillers principaux d'éducation. »

> **Article 8** (version en vigueur depuis 2020-12-24, LEGIARTI000042724744 — modifié par le décret n° 2020-1634, art. 1)
> « Les enseignants titulaires du certificat d'aptitude professionnelle pour les aides spécialisées, les enseignements adaptés et la scolarisation des élèves en situation de handicap (CAPA-SH) et du certificat complémentaire pour les enseignements adaptés et la scolarisation des élèves en situation de handicap (2CA-SH) sont réputés être titulaires du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI). »

> **Article 9** (version en vigueur depuis 2020-12-24, LEGIARTI000042724742 — modifié par le décret n° 2020-1634, art. 1)
> « Pendant une durée de cinq ans à compter de la date d'entrée en vigueur du présent décret, les enseignants du second degré mentionnés à l'article 2 qui exercent leurs fonctions dans les établissements scolaires et les établissements et services mentionnés au second alinéa de l'article 1er sans détenir le certificat complémentaire pour les enseignements adaptés et la scolarisation des élèves en situation de handicap (2CA-SH) peuvent obtenir le certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) selon des modalités particulières fixées par arrêté du ministre chargé de l'éducation nationale. »
> *(Remarque : le décret est entré en vigueur le 13 février 2017 ; la fenêtre de cinq ans de cet article est donc arithmétiquement expirée depuis février 2022. L'article reste affiché `VIGUEUR` dans LEGI.)*

> **Article 9-1** (en vigueur depuis 2020-04-26, LEGIARTI000041823689 — « Créé par Décret n°2020-472 du 23 avril 2020 - art. 1 »)
> « -Outre les personnels enseignants mentionnés aux articles 1er et 2, peuvent se présenter à l'examen conduisant à la délivrance du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) et bénéficier de la formation spécialisée qui y prépare, dans la limite des emplois de maîtres spécialisés ouverts en loi de finances annuelle pour Wallis-et-Futuna, les maîtres agréés de l'enseignement du premier degré de Wallis-et-Futuna.
> Les articles 8 et 9 sont applicables aux maîtres agréés de l'enseignement du premier degré de Wallis-et-Futuna. »

> **Article 9-2** (en vigueur depuis 2020-04-26, LEGIARTI000041823691 — créé par le décret n° 2020-472, art. 1)
> « A Wallis-et-Futuna, en Polynésie française et en Nouvelle-Calédonie, la formation au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) est organisée par le vice-recteur qui en arrête les modalités en fonction des conditions locales d'organisation et de fonctionnement du service, en accord, en Polynésie française et en Nouvelle-Calédonie, avec le membre du gouvernement chargé de l'éducation.
> Le vice-recteur peut, en tant que de besoin, adapter les modalités de délivrance du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) aux conditions locales d'organisation du service public de l'enseignement. »

> **Article 10** : abroge le décret n° 2004-13 du 5 janvier 2004 (CAPA-SH / 2CA-SH). **Article 11** : article d'exécution.

**Versions antérieures remplacées le 2020-12-24** (état `MODIFIE`, du 2017-02-13 au 2020-12-24) — utiles pour repérer les contenus périmés :
- Ancien art. 8, al. 2 : « Les enseignants titulaires du certificat complémentaire […] (2CA-SH) exerçant leurs fonctions dans les établissements scolaires et les établissements et services mentionnés au second alinéa de l'article 1er peuvent obtenir le certificat […] (CAPPEI) selon des modalités particulières fixées par arrêté du ministre chargé de l'éducation nationale. » → supprimé : les titulaires du 2CA-SH sont désormais « réputés être titulaires » du CAPPEI.
- Ancien art. 9, al. 1 (maintien des conditions CAPA-SH/2CA-SH « jusqu'au 31 décembre 2017 ») → supprimé.

### 1.2 Textes modificatifs du décret — [OFFICIEL-OUVERT]

| Texte | NOR | Publication | Effet (d'après LEGI) |
|---|---|---|---|
| Décret n° 2020-472 du 23 avril 2020 « modifiant le décret n° 2017-169 du 10 février 2017 relatif au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive et à la formation professionnelle spécialisée » (`JORFTEXT000041820303`) | MENE1937500D | « JORF n°0101 du 25 avril 2020 » | « A créé les dispositions suivantes : - Décret n°2017-169 du 10 février 2017 Art. 9-1, Art. 9-2 » (Wallis-et-Futuna, Polynésie française, Nouvelle-Calédonie). Signé Edouard Philippe, Jean-Michel Blanquer, Annick Girardin. |
| Décret n° 2020-1634 du 21 décembre 2020 « modifiant le décret n° 2017-169 du 10 février 2017 […] » (`JORFTEXT000042713347`) | MENE2030958D | « JORF n°0310 du 23 décembre 2020 », en vigueur le 2020-12-24 | « A modifié les dispositions suivantes : - Décret n°2017-169 du 10 février 2017 Art. 2, Art. 3, Art. 8, Art. 9 ». Signé Jean Castex, Jean-Michel Blanquer. Visas : « avis du comité technique ministériel de l'éducation nationale en date du 30 septembre 2020 » ; « avis du Conseil national consultatif des personnes handicapées en date du 16 octobre 2020 ». Notice JORF : « le décret entre en application à compter de la session 2021 » (texte complet au § 2.2 bis). |

**Aucune modification postérieure au 24 décembre 2020** : dans la base LEGI au 8 novembre 2026, le champ `DERNIERE_MODIFICATION` du décret est `2020-12-24`, et aucun fichier des 28 mises à jour quotidiennes LEGI du 8 novembre au 2 décembre 2026 ne contient « éducation inclusive », « CAPPEI » ou « formation professionnelle spécialisée » (0 occurrence). — [OFFICIEL-OUVERT]

### 1.3 Arrêté « examen » du 10 février 2017 — [OFFICIEL-OUVERT]

- Titre : « Arrêté du 10 février 2017 relatif à l'organisation de l'examen pour l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) »
- NOR : MENE1704065A — « JORF n°0037 du 12 février 2017 » — état `VIGUEUR` — **dernière modification : 2021-02-15**.
- Identifiants : `JORFTEXT000034026211` / `LEGITEXT000034029786`. URL Légifrance correspondante (non ouverte) : <https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034026211>.
- Modifié par (LEGI) :
  - Arrêté du 23 avril 2020 (`JORFTEXT000041820354`, NOR MENE1937501A, « JORF n°0101 du 25 avril 2020 ») — modifie l'art. 11 (outre-mer) ;
  - Arrêté du 21 décembre 2020 « modifiant l'arrêté du 10 février 2017 relatif à l'organisation de l'examen pour l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) » (`JORFTEXT000042713375`, NOR MENE2030978A, « JORF n°0310 du 23 décembre 2020 », signé « Pour le ministre et par délégation : Le directeur général de l'enseignement scolaire, E. Geffray ») — modifie les art. 1, 3, 4, 10 ; abroge l'art. 6 ; crée l'art. 9-1 ;
  - Arrêté du 8 février 2021 « modifiant l'arrêté du 10 février 2017 […] (CAPPEI) » (`JORFTEXT000043130920`, NOR MENE2103548A, « JORF n°0039 du 14 février 2021 », en vigueur le 2021-02-15) — modifie l'art. 4.
- Le texte intégral en vigueur est reproduit au § 2.

### 1.4 Arrêté « formation » du 10 février 2017 — [OFFICIEL-OUVERT]

- **Titre actuel (depuis le 2020-12-24)** : « Arrêté du 10 février 2017 relatif à l'organisation de la formation professionnelle spécialisée et de la préparation au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive »
- Titre d'origine (2017-02-13 → 2020-12-24, état `MODIFIE`) : « Arrêté du 10 février 2017 relatif à l'organisation de la formation professionnelle spécialisée à l'intention des enseignants chargés de la scolarisation des élèves présentant des besoins éducatifs particuliers liés à une situation de handicap, de grande difficulté scolaire ou à une maladie »
- NOR : MENE1704067A — « JORF n°0037 du 12 février 2017 » — état `VIGUEUR` — **dernière modification : 2020-12-24**.
- Identifiants : `JORFTEXT000034026230` / `LEGITEXT000042727670` (version en vigueur), `LEGITEXT000034029486` (version d'origine). URL Légifrance correspondante (non ouverte) : <https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034026230>.
- Modifié par (LEGI) :
  - Arrêté du 23 avril 2020 (`JORFTEXT000041820354`) — art. 10 (outre-mer) ;
  - Arrêté du 21 décembre 2020 « modifiant l'arrêté du 10 février 2017 relatif à l'organisation de la formation professionnelle spécialisée à l'intention des enseignants chargés de la scolarisation des élèves présentant des besoins éducatifs particuliers […] » (`JORFTEXT000042713358`, NOR MENE2030976A, « JORF n°0310 du 23 décembre 2020 ») — modifie le titre et les art. 2, 5, 7, 8, 9.
- Le texte intégral en vigueur est reproduit au § 4.

### 1.5 Circulaires

**a) Circulaire n° 2017-026 du 14 février 2017** — [OFFICIEL-OUVERT, via la reproduction intégrale du corps du texte dans le vademecum éduscol]
- En-tête reproduit : « Circulaire relative à la formation professionnelle spécialisée et au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (Cappei) / NOR : MENE1704263C / circulaire n° 2017-026 du 14-2-2017 / MENESR - DGESCO A1-3 ».
- Source : vademecum « Se former et obtenir le certificat d'aptitude professionnelle aux pratiques de l'école inclusive (CAPPEI) », DGESCO/DGRH, PDF daté du 24 février 2020, p. 33-41 — <https://eduscol.education.fr/document/21169/download>.
- Numéro du BO de publication : le vademecum ne le reproduit pas. [SECONDAIRE : les résultats de recherche pointent vers `education.gouv.fr/bo/17/Hebdo7/MENE1704263C.htm`, « Bulletin officiel n°7 du 16 février 2017 » — page non ouverte.]

**b) Circulaire du 12 février 2021** — référence [OFFICIEL-OUVERT par citation] ; **corps du texte et annexes [NON OUVERTS]**
- Intitulé, date et BO, tels que cités par la DGESCO : « la circulaire du 12/02/2021 relative à la Formation professionnelle spécialisée et certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive parue au BO n° 10 du 11 mars 2021 » — FAQ « CAPPEI – Validation des acquis de l'expérience professionnelle – Foire aux questions », DGESCO, juin 2024, p. 4 — <https://eduscol.education.fr/document/58911/download>.
- Elle est toujours le texte visé par les rectorats en 2026 :
  - « Vu la circulaire du 12 février 2021 relative à la formation professionnelle spécialisée et au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive » — Arrêté n° DEC2-2026-46 du recteur de l'académie de Versailles, « Fait à Versailles, le 9 septembre 2026 » (ouverture CAPPEI VAEP session 2027) — <https://siec.education.fr/candidats/docutheque/download/cappei-vaep-arrete-douverture-academie-de-versailles-session-2027/Arr%C3%AAt%C3%A9%20d%27ouverture%20CAPPEI%20VAEP%20Versailles%20Session%202027.pdf> (niveau académique).
  - « Références : Arrêté du 10 février 2017 modifié relatif à l'organisation du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive / Décret du 10 février 2017 modifié relatif au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive et à la formation professionnelle spécialisée / Circulaire du 12 février 2021 relative à la formation professionnelle spécialisée et au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive » — Avis d'ouverture CAPPEI, académies de Paris, Créteil et Versailles, session 2026 (SIEC, publié le 12 février 2026 ; PDF scanné lu en image) — <https://siec.education.fr/candidats/docutheque/download/avis-douverture-du-cappei-academies-paris-creteil-et-versailles-session-2026/Avis%20d%27ouverture%20CAPPEI%20session%202026.pdf> (niveau académique).
  - « Vu la circulaire n°2021 du 12 février 2021 relative à la formation professionnelle spécialisée et au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) » — Arrêté n° DEC2-2026-05 du recteur de l'académie de Créteil (ouverture session 2026 ; PDF scanné lu en image) — <https://siec.education.fr/candidats/docutheque/download/arrete-douverture-cappei-academie-de-creteil-session-2026/Arr%C3%AAt%C3%A9%20d%27ouverture%20CAPPEI%20Cr%C3%A9teil%20Session%202026.pdf> (niveau académique).
- NOR « MENE2101543C » et adresse <https://www.education.gouv.fr/bo/21/Hebdo10/MENE2101543C.htm> : [SECONDAIRE — vus uniquement dans les résultats du moteur de recherche ; page bloquée]. Aucun numéro de circulaire de type « n° 2021-xxx » n'a été trouvé dans les sources ouvertes (les documents officiels ouverts disent « circulaire du 12 février 2021 »).
- Points de structure de cette circulaire attestés par la FAQ DGESCO de juin 2024 (source ci-dessus) : existence d'un « point III. 2.4 » (jury académique et sa composition), d'une « annexe VII (livret 1) » et d'une « annexe VIII (livret 2) ».

**c) Rapport entre les deux circulaires** — [NON VÉRIFIÉ] : je n'ai pas pu vérifier si la circulaire de 2021 abroge expressément la circulaire n° 2017-026. À noter : la FAQ DGESCO de juin 2024 cite encore « la circulaire n° 2017-026 du 14/02/2017 » pour des règles relatives à la VAEP (voir § 3), alors que la VAEP n'existe que depuis décembre 2020 ; cette référence est donc probablement une coquille de la FAQ, mais je ne peux pas le trancher sans le texte de 2021.

### 1.6 Y a-t-il du nouveau entre 2022 et 2026 ?

- **Aucun texte réglementaire nouveau sur le CAPPEI n'apparaît dans la base LEGI** (analyse par mots-clés de l'intégralité de l'archive du 8 nov. 2026 + mises à jour jusqu'au 2 déc. 2026) : les seuls textes dont le titre vise le CAPPEI sont ceux listés aux § 1.1 à 1.4 ; dernière modification le 15 février 2021 (arrêté examen). — [OFFICIEL-OUVERT]
- **Position du ministère (novembre 2025)** — [OFFICIEL-OUVERT] : « Le ministère n'envisage pas de modifier la réglementation relative au CAPPEI. » — Réponse du ministère de l'éducation nationale à la question écrite n° 2302 de M. Corentin Le Fur (17e législature), « Réponse publiée le 4 novembre 2025 », JO p. 8926 — <https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE2302>. Même réponse : le CAPPEI « n'est pas contingenté en fonction d'un nombre de postes prédéterminé » et « ne permet pas d'accéder au statut de fonctionnaire ».
- **Description officielle de la réforme de 2020** — [OFFICIEL-OUVERT] : « La réforme intervenue en 2020 a ouvert, pour le public visé, la possibilité d'obtenir le CAPPEI par la voie de la validation des acquis de l'expérience professionnelle (VAEP) d'un enseignement inclusif. Cette obtention du CAPPEI dans un format qui s'apparente à la VAE pour l'obtention de certifications professionnelles inscrites au RNCP n'emporte pas l'inscription du CAPPEI au RNCP. » — Réponse ministérielle à la question écrite n° 35785 (15e législature), publiée le 12 avril 2022, JO p. 2401 — <https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE35785>.
- **Objectifs annoncés de la réforme (janvier 2021)** — [OFFICIEL-OUVERT] : « Les modifications envisagées ont pour objectifs de permettre : - aux enseignants du 2nd degré titulaires du certificat complémentaire […] (2CA-SH) de ne plus avoir à présenter l'épreuve 3 pour obtenir le CAPPEI ; ils sont réputés être titulaires du CAPPEI ; - l'obtention de la certification grâce à l'obtention d'une moyenne au moins égale à 10 sur 20 aux trois épreuves ; - la délivrance de la certification par la voie de la validation des acquis de l'expérience professionnelle (VAEP) pour les enseignants qui auraient au moins cinq années d'ancienneté dont trois sur un poste qui relève de l'adaptation scolaire ou de la scolarisation des élèves en situation de handicap ; - l'accès de droit à la formation complémentaire de 100 heures de modules de formation d'initiative nationale à tous les enseignants ayant obtenu le CAPPEI (par la voie de la formation, de la VAEP ou pour les candidats libres). » Et : « Le CAPPEI n'est effectivement pas inscrits au RNCP. » — Réponse ministérielle à la question écrite n° 25082 (15e législature), publiée le 12 janvier 2021, JO p. 243 — <https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE25082>.
- **Changement de nom de l'opérateur national (INSHEA → INSEI), 2023** — [OFFICIEL-OUVERT] : Code de l'éducation, art. D. 723-1, version en vigueur depuis le 2023-03-05 : « Les règles d'organisation et de fonctionnement de l'Institut national supérieur de formation et de recherche pour l'éducation inclusive sont fixées par le décret n° 2005-1754 du 30 décembre 2005 […] » ; modification opérée par le « Décret n° 2023-150 du 3 mars 2023 portant modification du décret n° 2005-1754 du 30 décembre 2005 relatif à l'Institut national supérieur de formation et de recherche pour l'éducation des jeunes handicapés et les enseignements adaptés » (base LEGI). Les textes CAPPEI de 2017 et le vademecum de 2020 parlent encore d'« INSHEA » et d'« ESPE » ; la FAQ DGESCO de 2024 parle d'« INSEI ».
- **Statistique officielle** — [OFFICIEL-OUVERT] : le nombre d'enseignants obtenant le CAPPEI « est en augmentation, passant de 1 573 en 2022 à 1 849 enseignants certifiés en 2023 » — Réponse ministérielle à la question écrite n° 3275 (17e législature), publiée le 2 septembre 2025 — <https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE3275>.

---

## 2. L'examen

Source de tout ce § sauf mention contraire : arrêté du 10 février 2017 « examen », version consolidée en vigueur, base LEGI DILA (§ 1.3). — [OFFICIEL-OUVERT]

### 2.1 Libellé exact des trois épreuves et durées

> **Article 3** (version en vigueur depuis 2020-12-24, LEGIARTI000042728589 — « Modifié par Arrêté du 21 décembre 2020 - art. 2 »)
> « L'examen du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) comporte trois épreuves consécutives devant une commission désignée par le jury défini à l'article 5 :
> - épreuve 1 : une séance pédagogique d'une durée de 45 minutes avec un groupe d'élèves, suivie d'un entretien d'une durée de 45 minutes avec la commission.
> La séance pédagogique permet d'évaluer, en situation professionnelle, les compétences pédagogiques spécifiques de l'enseignant.
> L'entretien permet au candidat d'expliquer, dans son contexte d'exercice, le choix de ses démarches pour répondre aux besoins des élèves. Le candidat doit être capable d'analyser sa pratique par référence aux aspects théoriques et institutionnels, notamment de l'éducation inclusive.
> - épreuve 2 : un entretien avec la commission à partir d'un dossier élaboré par le candidat portant sur sa pratique professionnelle. La présentation de ce dossier n'excède pas 15 minutes. Elle est suivie d'un entretien d'une durée de 45 minutes ;
> - épreuve 3 : la présentation pendant 10 minutes d'une action conduite par le candidat témoignant de son rôle de personne ressource en matière d'éducation inclusive et de sa connaissance des modalités de scolarisation des élèves à besoins éducatifs particuliers, suivie d'un échange d'une durée de 20 minutes avec la commission. La présentation peut se faire à partir de tout support écrit ou numérique (enregistrements audio, vidéo, etc.). »

Récapitulatif des durées (texte en vigueur) :

| Épreuve | Temps 1 | Temps 2 | Total |
|---|---|---|---|
| 1 | séance pédagogique : 45 min | entretien : 45 min | 1 h 30 |
| 2 | présentation du dossier : 15 min au plus (« n'excède pas 15 minutes ») | entretien : 45 min | 1 h au plus |
| 3 | présentation : **10 min** | échange : **20 min** | 30 min |

**ATTENTION — point modifié en 2020 et souvent présenté à l'ancienne :** dans la version d'origine (état `MODIFIE`, 2017-02-13 → 2020-12-24, LEGIARTI000034029809), l'épreuve 3 était « la présentation pendant **20 minutes** […] suivie d'un échange d'une durée de **10 minutes** avec la commission ». Depuis le 24 décembre 2020, c'est l'inverse (10 min + 20 min). Le vademecum éduscol toujours en ligne (PDF de février 2020, <https://eduscol.education.fr/document/21169/download>) reproduit l'ancienne version (20 + 10) dans son corps de texte, dans le « Cadre horaire des épreuves » (modèle Clermont-Ferrand) et dans la reproduction de l'arrêté ; il est donc **périmé sur ce point** (curieusement, son « Guide du jury (modèle rectorat de Lyon) » indiquait déjà « 30 minutes : 10 min présentation + 20 min entretien »).

### 2.2 Notation, seuil, conservation des notes

> **Article 4** (version en vigueur depuis 2021-02-15, LEGIARTI000043137479 — « Modifié par Arrêté du 8 février 2021 - art. 1 »)
> « Chaque épreuve est notée sur 20.
> Une note moyenne au moins égale à 10 sur 20 à l'ensemble des trois épreuves est exigée pour l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI).
> Le candidat il a échoué, peut demander à conserver les notes supérieures ou égales à 10 sur 20 qu'il a obtenues à une épreuve pendant trois années au maximum. A l'issue de cette période, il doit présenter à nouveau cette épreuve. »

- La phrase « Le candidat il a échoué, peut demander… » est **telle quelle dans le XML officiel de la base LEGI** (défaut de consolidation ; ce n'est pas une erreur de ma transcription). Voir § 2.2 bis : d'après les arrêtés modificatifs publiés au JORF, il faut lire « Le candidat peut demander à conserver les notes supérieures ou égales à 10 sur 20 qu'il a obtenues à une épreuve pendant trois années au maximum. »
- Historique de l'article 4 (LEGI) :
  - 2017-02-13 → 2020-12-24 (`MODIFIE`) : « Une note au moins égale à 10 sur 20 à chaque épreuve est exigée […]. Le candidat qui, après un premier échec à l'examen, s'inscrit à la session d'examen qui suit celle à laquelle il a échoué, peut demander à conserver les notes supérieures ou égales à 10 sur 20 qu'il a obtenues à la première session. »
  - 2020-12-24 → 2021-02-15 (`MODIFIE`, arrêté du 21 décembre 2020, art. 3) : « Une note moyenne au moins égale à 10 sur 20 à l'ensemble des trois épreuves est exigée […]. Le candidat il a échoué, peut demander à conserver les notes supérieures ou égales à 10 sur 20 qu'il a obtenues à une épreuve. A l'issue de cette période, il doit présenter à nouveau cette épreuve. »
  - depuis 2021-02-15 : ajout de « pendant trois années au maximum ».
- Donc, en vigueur : **chaque épreuve sur 20 ; admission à la moyenne ≥ 10/20 sur l'ensemble des trois épreuves (compensation entre épreuves) ; en cas d'échec, conservation possible, sur demande, des notes ≥ 10/20 pendant trois années au maximum.**
- Cas particulier encore inscrit dans l'arrêté — **Article 7** (en vigueur depuis 2017-02-13, LEGIARTI000034029805) : « Les enseignants mentionnés au second alinéa de l'article 9 du décret du 10 février 2017 susvisé se présentent à la seule épreuve 1 du certificat […] mentionnée à l'article 3. Le jury leur délivre ce certificat d'aptitude s'ils obtiennent une note égale ou supérieure à 10/20 à cette unique épreuve. » *(Renvoi devenu incohérent : depuis le 24 déc. 2020 l'article 9 du décret n'a plus qu'un seul alinéa, et la période de cinq ans qu'il prévoit a couru à partir du 13 février 2017.)*
- **Article 6 abrogé** (`ABROGE`, 2017-02-13 → 2020-12-24, « Abrogé par Arrêté du 21 décembre 2020 - art. 4 ») : il prévoyait que les titulaires du 2CA-SH « se présentent à la seule épreuve 3 ». Cette modalité **n'existe plus** (ils sont réputés titulaires du CAPPEI, décret art. 8).

### 2.2 bis Rédaction d'origine des textes modificatifs (base JORF) — [OFFICIEL-OUVERT]

Source : base JORF de la DILA (textes tels que publiés au Journal officiel), archive <https://echanges.dila.gouv.fr/OPENDATA/JORF/Freemium_jorf_global_20261108-140000.tar.gz> (1,6 Go, 7 188 987 fichiers parcourus). URL Légifrance correspondantes (non ouvertes) : `https://www.legifrance.gouv.fr/jorf/id/<identifiant JORFTEXT>`.

**Arrêté du 21 décembre 2020 modifiant l'arrêté « examen » (`JORFTEXT000042713375`)** :
> « Article 1 — A l'article 1er de l'arrêté du 10 février 2017 susvisé, il est ajouté un second alinéa ainsi rédigé : « Les candidats désirant se présenter à l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) par la voie de l'expérience professionnelle devront justifier de cinq ans d'exercice en tant qu'enseignant dont trois dans le domaine de l'enseignement adapté ou de la scolarisation des élèves en situation de handicap. »
> Article 2 — Au dernier alinéa de l'article 3 du même arrêté : 1° le nombre : « 20 » est remplacé par le nombre : « 10 » ; 2° le nombre : « 10 » est remplacé par le nombre : « 20 ».
> Article 3 — L'article 4 du même arrêté est ainsi modifié : 1° Au deuxième alinéa : a) Après le mot : « note » est ajouté le mot : « moyenne » ; b) Les mots : « à chaque épreuve » sont remplacés par les mots : « à l'ensemble des trois épreuves » ; 2° Au troisième alinéa : a) Les mots : « qui, après un premier échec à l'examen, s'inscrit à la session d'examen qui suit celle à laquelle il a échoué, » sont supprimés ; b) Les mots : « la première session » sont remplacés par les mots : « une épreuve » ; c) L'alinéa est complété par la phrase suivante : « A l'issue de cette période, il doit présenter à nouveau cette épreuve. ».
> Article 4 — L'article 6 du même arrêté est abrogé.
> Article 5 — Après l'article 9 du même arrêté, il est ajouté un article 9-1 ainsi rédigé : […] *(texte reproduit au § 3.1)*
> Article 6 — A la fin de l'article 10 du même arrêté, les mots : « sous réserve des dispositions de l'article 9 du décret du 10 février 2017 » sont supprimés. »

**Arrêté du 8 février 2021 (`JORFTEXT000043130920`)** :
> « Article 1 — A l'article 4 de l'arrêté du 10 février 2017 susvisé, le troisième alinéa est ainsi modifié : Après les mots : « à une épreuve », les mots suivants sont ajoutés : « pendant trois années au maximum ». »

**Conséquence pour la lecture de l'article 4, al. 3** : en appliquant à la lettre ces instructions au texte de 2017 (suppression du membre de phrase « qui, après un premier échec à l'examen, s'inscrit à la session d'examen qui suit celle à laquelle il a échoué, »), l'alinéa voulu par le JORF se lit : « Le candidat peut demander à conserver les notes supérieures ou égales à 10 sur 20 qu'il a obtenues à une épreuve pendant trois années au maximum. A l'issue de cette période, il doit présenter à nouveau cette épreuve. » Les mots « il a échoué, » qui subsistent dans la version consolidée de LEGI/Légifrance sont un reliquat de consolidation. *(Cette phrase reconstituée est ma déduction à partir des deux textes officiels, pas une citation d'un texte consolidé.)*

**Décret n° 2020-1634 du 21 décembre 2020 (`JORFTEXT000042713347`)** — notice publiée au JORF :
> « Publics concernés : candidats au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI). Objet : mesures ouvrant l'accès au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive par la voie de la validation des acquis de l'expérience professionnelle et accordant de plein droit le CAPPEI aux titulaires du certificat complémentaire pour les enseignements adaptés et la scolarisation des élèves en situation de handicap (2CA-SH). Entrée en vigueur : le décret entre en application à compter de la session 2021. Notice : le décret ouvre, d'une part, l'accès au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive par la voie de la validation des acquis de l'expérience professionnelle et, d'autre part, accorde de plein droit le bénéficie du CAPPEI aux titulaires du certificat complémentaire pour les enseignements adaptés et la scolarisation des élèves en situation de handicap (2CA-SH). »

Article 1 du même décret : « Le décret du 10 février 2017 susvisé est modifié ainsi qu'il suit : 1° L'article 2 est complété par un alinéa ainsi rédigé : « Le certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) peut être délivré par la voie de la validation des acquis de l'expérience professionnelle. » ; 2° A l'article 3, après le mot : « examen », sont ajoutés les mots : « et de la validation des acquis de l'expérience professionnelle » ; 3° L'article 8 est modifié ainsi qu'il suit : a) Après la mention : « (CAPA-SH) », sont ajoutés les mots : « et du certificat complémentaire pour les enseignements adaptés et la scolarisation des élèves en situation de handicap (2CA-SH) » ; b) Le second alinéa est supprimé ; 4° Le premier alinéa de l'article 9 est supprimé ; 5° A l'article 10, les mots : «, sous réserve des dispositions du premier alinéa de l'article 9 » sont supprimés. »

**Arrêté du 21 décembre 2020 modifiant l'arrêté « formation » (`JORFTEXT000042713358`)** : « Article 1 — L'intitulé de l'arrêté du 10 février 2017 susvisé est remplacé par l'intitulé suivant : « Arrêté du 10 février 2017 relatif à l'organisation de la formation professionnelle spécialisée et de la préparation au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive ». Article 2 — Au deuxième alinéa de l'article 2 du même arrêté, les mots : « le domaine de l'éducation inclusive » sont remplacés par les mots : « les domaines de l'adaptation scolaire et de la scolarisation des élèves en situation de handicap ». Article 3 — Au premier alinéa de l'article 5 du même arrêté, les mots : « qui ont suivi la formation préparant au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) et » sont supprimés. Article 4 — Le dernier alinéa de l'article 7 du même arrêté est supprimé. Article 5 — L'article 8 du même arrêtéest ainsi modifié : 1° Au quatrième alinéa, les mots : «, après consultation des commissions paritaires compétentes pour les corps de fonctionnaires et les agents publics concernés, » sont supprimés ; 2° La dernière phrase du cinquième alinéa est remplacée par la phrase suivante : « La liste des stagiaires est arrêtée par le directeur général de l'enseignement scolaire. » »

**Décret n° 2020-472 du 23 avril 2020 (`JORFTEXT000041820303`)** — notice : « […] Notice : le décret étend l'application du décret du 10 février 2017 aux maîtres agréés de l'enseignement du premier degré de Wallis-et-Futuna en prévoyant qu'ils peuvent bénéficier de la formation spécialisée conduisant à l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive dans la limite des emplois de maîtres spécialisés ouverts chaque année par la loi de finances pour Wallis-et-Futuna. Le décret procède également à l'adaptation des dispositions du décret du 10 février 2017 pour tenir compte de la situation particulière des collectivités d'outre-mer de Wallis-et-Futuna, de Polynésie française et de Nouvelle-Calédonie. » **Arrêté du 23 avril 2020 (`JORFTEXT000041820354`)** : remplace « A Mayotte » par « Dans les îles Wallis et Futuna, en Polynésie française et en Nouvelle-Calédonie » dans l'art. 11 de l'arrêté examen et l'art. 10 de l'arrêté formation, et ajoute : « Pour l'application de l'article 2 dans les îles Wallis et Futuna, en Polynésie française et en Nouvelle-Calédonie, les candidats s'inscrivent auprès du vice-rectorat. »

### 2.3 Jury et commission

> **Article 5** (en vigueur depuis 2017-02-13, **jamais modifié**, LEGIARTI000034029795)
> « Le jury académique est composé par le recteur d'académie qui en désigne le président.
> Le président et les membres du jury sont choisis parmi les directeurs académiques des services de l'éducation nationale ou leurs adjoints, les inspecteurs de l'éducation nationale chargés de l'adaptation scolaire et de la scolarisation des élèves en situation de handicap, les inspecteurs de l'éducation nationale chargés de l'enseignement du premier degré, les inspecteurs d'académie-inspecteurs pédagogiques régionaux, les inspecteurs de l'éducation nationale de l'enseignement général ou de l'enseignement technique, les formateurs et conseillers pédagogiques impliqués dans la formation préparant au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive et les enseignants spécialisés en matière d'éducation inclusive.
> Les épreuves conduisant à l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) sont évaluées par une des commissions du jury désigné par le recteur pour l'ensemble des candidats inscrits dans son académie.
> Chaque commission mentionnée à l'alinéa précédent est composée de quatre membres du jury académique :
> - un inspecteur de l'éducation nationale chargé de l'adaptation scolaire et de la scolarisation des élèves en situation de handicap ou un inspecteur d'académie-inspecteur pédagogique régional chargé d'une mission pour l'adaptation scolaire et la scolarisation des élèves en situation de handicap ;
> - un inspecteur de l'éducation nationale chargé de l'enseignement du premier degré ou un inspecteur d'académie-inspecteur pédagogique régional de discipline ou un inspecteur de l'éducation nationale de l'enseignement général ou de l'enseignement technique ou un directeur académique des services de l'éducation nationale ou son adjoint ;
> - un formateur ou un conseiller pédagogique impliqué dans la formation préparant au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive mais n'ayant pas suivi le candidat ;
> - un enseignant spécialisé du parcours de formation, prévu à l'article 1er de l'arrêté du 10 février 2017 susvisé, suivi par le candidat. »

- **La commission d'examen compte donc quatre membres** selon l'arrêté en vigueur ; c'est le **jury de VAEP** qui compte trois personnes (art. 9-1, § 3). Ne pas confondre.

> **Article 8** (en vigueur depuis 2017-02-13) : « Le jury se réunit en séance plénière avant le début de la session d'examen afin d'harmoniser les critères de notation retenus et en fin de session pour arrêter la liste des candidats admis. »

> **Article 9** (en vigueur depuis 2017-02-13) : « A l'issue de la délibération du jury, le recteur d'académie établit la liste des candidats reçus, auxquels il délivre le certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive.
> Ce certificat précise le parcours de formation mentionné à l'article 1er de l'arrêté du 10 février 2017 susvisé suivi par le lauréat. »

Précisions DGESCO (FAQ juin 2024, <https://eduscol.education.fr/document/58911/download>, p. 6-7) — [OFFICIEL-OUVERT] :
- « Est-ce qu'un IEN faisant fonction ou un IEN stagiaire peuvent participer en qualité de membre du jury académique? Oui. L'IA-DASEN peut les solliciter pour participer en tant que membre de la commission du jury académique. »
- « Est-ce qu'un IEN ou IEN ASH retraités peuvent participer en qualité de membres du jury ? Non. Les IEN doivent être en activité. »
- « Pour un candidat PLP, faut-il obligatoirement un membre du jury PLP ? Non. »

### 2.4 Qui peut se présenter ; inscription ; candidats libres

- Public : décret art. 2, al. 1 (§ 1.1) — enseignants des 1er et 2d degrés du public « titulaires et contractuels employés par contrat à durée indéterminée », et « maîtres contractuels, […] maîtres agréés et […] maîtres délégués employés par contrat à durée indéterminée des établissements d'enseignement privés sous contrat » ; plus les maîtres agréés du premier degré de Wallis-et-Futuna (art. 9-1). — [OFFICIEL-OUVERT]
- Décret art. 5, al. 2 : « Les candidats se présentent à la certification après avoir suivi cette formation. » — [OFFICIEL-OUVERT]
- Inscription — arrêté examen, **Article 2** (en vigueur depuis 2017-02-13) : « Les candidats s'inscrivent auprès de la direction des services départementaux de l'éducation nationale de leur département pour les enseignants du premier degré ou du rectorat de leur académie pour les enseignants du second degré, selon le calendrier établi par le recteur d'académie.
  Le recteur d'académie arrête la liste des candidats admis à se présenter à l'examen. » — [OFFICIEL-OUVERT]
- Candidats libres :
  - Circulaire n° 2017-026, II.2 : « Les épreuves du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive sont ouvertes aux candidats libres. » et II.4 : « Pour les candidats libres, le certificat précise le lieu d'exercice dans lequel s'est déroulée l'épreuve 1. » — vademecum éduscol, p. 38-39 — [OFFICIEL-OUVERT pour la circulaire de 2017 ; maintien dans la circulaire de 2021 non vérifié sur le texte].
  - Confirmation 2026 (niveau académique) : « Les épreuves du CAPPEI sont ouvertes aux candidats libres. » — Avis d'ouverture CAPPEI session 2026, SIEC (URL § 1.5). — [OFFICIEL-OUVERT]
  - Candidat en classe ordinaire : « Un candidat en poste sur une classe ordinaire peut s'inscrire au CAPPEI sous réserve des conditions d'éligibilité (5 ans d'ancienneté et 3 ans d'exercice dans le domaine de l'ASH). » — FAQ DGESCO juin 2024, p. 4 (réponse rangée dans la partie « Public éligible à la VAEP » de la FAQ). — [OFFICIEL-OUVERT ; portée exacte — VAEP seule ou aussi examen en candidat libre — à vérifier sur la circulaire de 2021]
  - **Conditions propres aux candidats libres pour l'examen (ancienneté, poste, lieu de l'épreuve 1) : [NON TROUVÉ]** dans les sources ouvertes ; ni le décret ni l'arrêté n'en fixent.
- Exclusions précisées par la DGESCO (FAQ juin 2024, p. 2-3) — [OFFICIEL-OUVERT] :
  - « Les enseignants en UPE2A sont-ils éligibles ? Non, le CAPPEI par voie d'examen ou VAEP ne concerne pas les enseignants d'UPE2A qui enseignent auprès d'élèves allophones nouvellement arrivés (EANA). »
  - « Les enseignants en maisons familiales rurales (MFR) sont-ils éligibles ? Non, pour rappel, les MFR relèvent de la compétence du Ministère de l'Agriculture et de la Souveraineté alimentaire. »
- Abandon : « À partir du moment où le candidat bénéficie de la formation, il s'engage à la suivre dans son entièreté et à passer les épreuves. Dans le cas contraire, il rédige une demande d'abandon de la formation auprès de l'IA-DASEN et au président du jury académique sous couvert de sa hiérarchie […]. » — FAQ DGESCO juin 2024, p. 7. — [OFFICIEL-OUVERT]
- Aménagements : « Est-ce qu'un candidat au CAPPEI, par exemple en situation de handicap, peut demander un aménagement des épreuves ? Oui, en fonction du contexte, s'il y a un certificat médical et après prise de contact avec la médecine de prévention et visa du médecin des personnels du rectorat. Le candidat doit le signaler dès l'inscription auprès de l'IEN ASH du département et du jury académique. » — FAQ DGESCO juin 2024, p. 6. — [OFFICIEL-OUVERT]

### 2.5 Sessions, calendrier, lieu de l'épreuve 1

- **Article 1, al. 1** de l'arrêté examen (version en vigueur depuis 2020-12-24, LEGIARTI000042728585) : « L'examen pour l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) prévu à l'article 1er du décret du 10 février 2017 susvisé a lieu chaque année dans une période fixée par le recteur d'académie. » — [OFFICIEL-OUVERT]
- Arrêté formation, art. 3, dernier alinéa (en vigueur) : « Les périodes de formation sont déterminées de façon à permettre l'organisation des épreuves du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) à partir du troisième trimestre de l'année scolaire et avant la fin de l'année civile. » — [OFFICIEL-OUVERT]
- **Une session par an, pouvant comporter deux périodes** — FAQ DGESCO juin 2024, p. 7 (la question, posée par une académie, décrit « deux périodes. Une première période en mai-juin pour les candidats libres et une seconde période en septembre-octobre pour les candidats en formation ») ; réponse DGESCO : « Un arrêté vaut pour une session. Par conséquent, mai/juin et octobre/décembre figureront sur un même arrêté car il s'agit de la même session. Un autre arrêté doit être proposé dans le cadre de la VAEP. » — [OFFICIEL-OUVERT]. *(Le découpage candidats libres au printemps / candidats en formation à l'automne est une pratique décrite par l'académie qui pose la question, pas une règle nationale lue dans un texte.)*
- Exemple de calendrier 2026 (niveau académique, SIEC Paris-Créteil-Versailles, avis d'ouverture session 2026, URL § 1.5) : « Le registre des inscriptions est ouvert du mercredi 4 mars 2026 (12H00) au vendredi 3 avril 2026 (17H00) sur le site Cyclades » ; « Le dossier support de l'épreuve 2 devra être déposé entre le lundi 4 mai (8H00) et le vendredi 25 septembre 2026 (17H00) sur la plateforme DEXCO (en format PDF) » ; « Les épreuves orales seront organisées à compter du 26 mai 2026 pour la première période. » — [OFFICIEL-OUVERT]
- **Lieu de l'épreuve 1** : l'arrêté dit seulement « avec un groupe d'élèves » et « dans son contexte d'exercice » (art. 3). Éléments officiels complémentaires :
  - « Le tuteur accompagne le professeur dès sa prise de fonction dans son contexte d'exercice ou dans la classe désignée comme contexte de passation de l'épreuve 1. » — vademecum éduscol (2020), p. 6. — [OFFICIEL-OUVERT]
  - « Pour les candidats libres, le certificat précise le lieu d'exercice dans lequel s'est déroulée l'épreuve 1. » — circulaire n° 2017-026, II.4 (vademecum p. 39). — [OFFICIEL-OUVERT pour 2017]
  - Effectif : « Concernant l'épreuve 1 du CAPPEI, quel est l'effectif minimum d'élèves ? Le groupe d'élèves doit au moins compter 2 élèves hormis pour certaines situations (par exemple en psychiatrie). Le candidat devra être en capacité de justifier la spécificité organisationnelle de cet environnement. » — FAQ DGESCO juin 2024, p. 7. — [OFFICIEL-OUVERT]
  - Les trois épreuves sont « consécutives » (art. 3) ; le modèle Clermont-Ferrand du vademecum prévoit que le candidat « prévoit un lieu adapté pour l'entretien qui suit la séance pédagogique et les épreuves 2 et 3 » (p. 14) — modèle académique repris dans un document national de 2020.
  - Visioconférence : « Si le candidat n'est pas en capacité pour motif personnel (par exemple pour raison médicale) de se rendre sur site pour l'entretien […] Selon le contexte, il appartient au Jury académique de statuer. La visioconférence est une modalité possible. » — FAQ DGESCO juin 2024, p. 7. — [OFFICIEL-OUVERT]

### 2.6 Le dossier de l'épreuve 2

- Dans l'arrêté (en vigueur) : seulement « un dossier élaboré par le candidat portant sur sa pratique professionnelle » (art. 3). **Aucune limite de pages dans l'arrêté.** — [OFFICIEL-OUVERT]
- Dans la circulaire n° 2017-026, II.3 (vademecum éduscol p. 38) — [OFFICIEL-OUVERT pour la circulaire de 2017] :
  > « Ce dossier de 25 pages maximum est communiqué aux membres de la commission au plus tard 15 jours avant la date fixée pour l'épreuve. Il comprend :
  > - une sélection de documents choisis par le candidat pour étayer sa pratique professionnelle ;
  > - un texte rédigé par le candidat dans lequel il justifie et commente son choix documentaire pour faire valoir la cohérence de son action.
  > Lors de la présentation, le candidat s'appuie sur ce dossier pour témoigner de sa capacité à identifier les questions ou difficultés rencontrées dans son activité professionnelle, les analyser et avoir une approche critique des réponses mises en œuvre.
  > Plus que le nombre de documents, c'est la pertinence du choix et l'intérêt du document au regard de l'expérience d'enseignement analysée qui seront évalués.
  > Les documents (extraits de textes législatifs et réglementaires, circulaires, références théoriques, documents de travail personnels, éléments de connaissance de l'environnement permettant de situer son action dans le contexte d'exercice, etc.) devront être ordonnés, structurés et témoigner d'une analyse. »
- **Maintien de la limite « 25 pages maximum » et du délai « 15 jours » dans la circulaire de 2021 : [NON VÉRIFIÉ]** (texte de 2021 non ouvert).
- Épreuve 3, précision de la circulaire n° 2017-026, II.3 : « Il s'agit pour le candidat de présenter une action de sensibilisation, d'information, de valorisation d'une action pédagogique à destination de professionnels de l'éducation ou de partenaires. » (vademecum p. 39) — [OFFICIEL-OUVERT pour 2017].

### 2.7 Ce qui est périmé dans la circulaire n° 2017-026 / le vademecum de 2020 (par comparaison avec l'arrêté en vigueur)

| Point | Circulaire 2017 / vademecum 2020 | Arrêté en vigueur (LEGI) |
|---|---|---|
| Seuil | « Une note minimale de 10 sur 20 à chaque épreuve est exigée » | « Une note moyenne au moins égale à 10 sur 20 à l'ensemble des trois épreuves » |
| Conservation des notes | seulement « en vue de la session qui suit le premier échec » | « pendant trois années au maximum » |
| Épreuve 3 | 20 min de présentation + 10 min d'échange | 10 min de présentation + 20 min d'échange |
| Titulaires du 2CA-SH | « se présentent à la seule épreuve 3 » | réputés titulaires du CAPPEI (décret art. 8) ; art. 6 de l'arrêté abrogé |
| VAEP | absente | décret art. 2 et 3 ; arrêté art. 1 et 9-1 |
| Accès aux MIN (100 h) | enseignants « ayant suivi la formation et obtenu le Cappei » | « Les enseignants qui ont obtenu ce certificat » (arrêté formation art. 5) |
| Commission d'examen | quatre membres | quatre membres (inchangé) |

---

## 3. La VAEP (validation des acquis de l'expérience professionnelle)

### 3.1 Base réglementaire — [OFFICIEL-OUVERT] (base LEGI, § 1.1 et 1.3)

- Décret, art. 2, al. 2 : « Le certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) peut être délivré par la voie de la validation des acquis de l'expérience professionnelle. »
- Arrêté examen, **Article 1, al. 2** (en vigueur depuis 2020-12-24) : « Les candidats désirant se présenter à l'obtention du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) par la voie de l'expérience professionnelle devront justifier de cinq ans d'exercice en tant qu'enseignant dont trois dans le domaine de l'enseignement adapté ou de la scolarisation des élèves en situation de handicap. »
- Arrêté examen, **Article 9-1** (en vigueur depuis 2020-12-24, LEGIARTI000042727614 — « Créé par Arrêté du 21 décembre 2020 - art. 5 ») :
  > « Le certificat d'aptitude aux pratiques de l'éducation inclusive (CAPPEI) peut être obtenu par la validation des acquis de l'expérience professionnelle d'un enseignement inclusif, par décision d'un jury composé de trois personnes :
  > -un inspecteur de l'éducation nationale chargé de l'adaptation scolaire et de la scolarisation des élèves en situation de handicap ou un inspecteur d'académie-inspecteur pédagogique régional chargé d'une mission pour l'adaptation scolaire et la scolarisation des élèves en situation de handicap ;
  > -un inspecteur de l'éducation nationale chargé de l'enseignement du premier degré ou un inspecteur d'académie-inspecteur pédagogique régional de discipline ou un inspecteur de l'éducation nationale de l'enseignement général ou de l'enseignement technique ou un directeur académique des services de l'éducation nationale ou son adjoint ;
  > -un enseignant spécialisé du parcours de formation, prévu à l'article 1er du présent arrêté, suivi par le candidat.
  > La validation par le jury est menée à partir du dossier élaboré par le candidat portant sur sa pratique professionnelle. La présentation par le candidat de son dossier est d'une durée de 15 minutes suivie d'un entretien d'une durée de 45 minutes. »

### 3.2 Conditions d'éligibilité (recevabilité)

- Règle de l'arrêté : cinq ans d'exercice comme enseignant, dont trois dans l'enseignement adapté ou la scolarisation des élèves en situation de handicap (ci-dessus).
- Modèle national « Annexe VII » tel que publié par le SIEC pour la session 2027 — « Annexe VII - Dossier de recevabilité de la VAEP - Livret 1 », académie de Versailles, <https://siec.education.fr/candidats/docutheque/download/livret-1-academie-de-versailles-session-2027/Dossier%20de%20recevabilit%C3%A9%20livret%201%20CAPPEI%20VAEP%20Acad%C3%A9mie%20de%20Versailles%20session%202027.pdf> — [OFFICIEL-OUVERT, document académique reprenant l'annexe VII de la circulaire de 2021 ; les dates sont propres à l'académie] :
  > « Critères de recevabilité (l'ancienneté est calculée au 1 er septembre de l'année scolaire en cours) :
  > avoir exercé la fonction de professeur du 1er ou du 2nd degré pendant une durée minimale de cinq ans ;
  > dont une expérience minimale dans le domaine de l'adaptation scolaire ou de la scolarisation des élèves en situation de handicap :
  > - de trois ans à temps complet, OU
  > - de trois à six ans à temps partiel avec un minimum de 50 % des obligations réglementaires de service.
  > Décision de la recevabilité de la candidature transmise avant le 30 novembre de l'année scolaire en cours.
  > Durée de validité de la recevabilité : 3 ans »
- Décompte selon la quotité — FAQ DGESCO juin 2024, p. 3 : « Le décompte est le suivant : Candidat exerçant à temps complet sur un poste spécialisé : 3 ans / Candidat exerçant à 50 % de son ORS sur un poste spécialisé : 4 ans / Candidat exerçant à moins de 50 % de son ORS sur un poste spécialisé : 6 ans ». *(Légère discordance de formulation avec le livret 1, qui parle d'« un minimum de 50 % » ; les deux sont cités tels quels.)* — [OFFICIEL-OUVERT]
- Durée de validité : « C'est effectivement l'annexe VII qui précise que la durée de validité de la recevabilité de la VAEP est de 3 ans. » — FAQ DGESCO juin 2024, p. 4. — [OFFICIEL-OUVERT]
- Fonctions éligibles hors poste d'enseignant spécialisé — FAQ DGESCO juin 2024, p. 2 — [OFFICIEL-OUVERT] :
  > « […] sont éligibles les candidats qui justifient de 5 ans d'ancienneté et 3 ans dans les métiers de l'adaptation scolaire et scolarisation des élèves handicapés en qualité de :
  > enseignants référents à la scolarisation des élèves en situation de handicap (ERSEH) ;
  > professeurs ressources pour les troubles du spectre de l'autisme/les troubles du neuro-développement (PR TSA/TND) ;
  > conseillers pédagogiques école inclusive/ASH ;
  > coordonnateurs/chargés de mission de la commission départementale d'orientation vers les enseignements adaptés (CDOEA) ;
  > faisant fonction de directeur adjoint chargé de sections d'enseignement général et professionnel adapté (SEGPA) ;
  > professeurs exerçant en milieu pénitentiaire ou en centre éducatif fermé (CEF) ;
  > responsables locaux de l'enseignement (RLE) ;
  > coordonnateurs de l'accompagnement pédagogique à domicile à l'hôpital ou à l'école (APADHE) ;
  > coordonnateurs d'unité d'enseignement d'un établissement spécialisé médico-social ou sanitaire ;
  > chargés de missions relatives à l'école inclusive, à la scolarisation des élèves à besoins éducatifs particuliers (sur un support d'enseignant), en service déconcentré (DSDEN ou Rectorat). »
  *(La FAQ introduit cette liste par « Conformément à la circulaire n° 2017-026 du 14/02/2017 » — référence douteuse, voir § 1.5 c.)*
- Autres précisions de la FAQ DGESCO juin 2024 (p. 2-5) — [OFFICIEL-OUVERT] :
  - Personnels hors face-à-face pédagogique : « Oui, s'ils ont eu 3 ans de pratique en face à face élèves avant cette mission. Parmi les 3 actions présentées dans le dossier, le candidat peut cependant s'appuyer sur les missions exercées hors classe d'enseignement. »
  - Contractuels : « Les années effectuées en tant que contractuel peuvent être comptabilisées dans le calcul des 5 et 3 ans. »
  - Année(s) de stage CAPPEI : « Oui, dès lors que l'enseignant a un procès-verbal d'installation sur un poste ASH et si l'on parle bien de l'année de stage CAPPEI. »
  - PLC/PLP accueillant des élèves d'ULIS/SEGPA : « Non, s'il s'agit d'inclusions individuelles d'élèves issus de ces dispositifs. Oui, si l'enseignant effectue tout ou partie de son service auprès d'élèves en dispositif ULIS ou en SEGPA (et si l'ancienneté générale de service attendue est conforme). »
  - Cumul formation + VAEP : « Réglementairement oui, mais cela n'est institutionnellement pas cohérent et doit interroger le jury académique […]. »
  - Congé longue durée / longue maladie : le candidat « peut s'inscrire » mais « ne bénéficie pas d'un tuteur pour sa préparation toute la durée de son absence et ne peut pas se présenter à l'entretien de validation pendant son congé maladie ».

### 3.3 Ce que produit le candidat

- **Livret 1 (dossier de recevabilité, annexe VII)** : identité, situation actuelle, tableau « RECEVABILITE : RECENSEMENT DES SERVICES EN TANT QUE PROFESSEUR », déclaration sur l'honneur, pièces justificatives : « (état civil, diplômes, certifications professionnelles, dernier rapport d'inspection ou compte rendu de rendez-vous de carrière, justificatifs de l'expérience professionnelle) » — livret 1 SIEC Versailles session 2027 (URL § 3.2). Définition qui y figure : « Les acquis de l'expérience professionnelle d'un candidat doivent être entendus comme l'ensemble des compétences, des aptitudes professionnelles et des connaissances qu'il a acquis dans l'exercice d'une activité en qualité de professeur. » — [OFFICIEL-OUVERT]
- **Livret 2 (dossier de validation, annexe VIII)** — FAQ DGESCO juin 2024, p. 4 — [OFFICIEL-OUVERT] :
  > « Le dossier de recevabilité et le dossier de validation doivent correspondre aux modèles figurant à l'annexe VII (livret 1) et à l'annexe VIII (livret 2) de la circulaire du 12/02/2021 […].
  > Le dossier de validation en format numérique doit comporter :
  > 1 page pour l'introduction,
  > 1 page pour la fiche descriptive de la structure,
  > 1 page pour la fiche descriptive du poste occupé,
  > 2 à 3 pages maximum pour la fiche descriptive de chaque activité. Les annexes, au nombre maximum de 3, n'excéderont donc pas un total de six pages.
  > Il est rédigé dans la police de caractère utilisée dans les annexes, à savoir Arial 10. »
  - « Un candidat peut-il proposer des annexes ? Les documents attendus sont limités aux modèles en annexe VIII de la circulaire du 12/02/2021 […]. »
  - Le dossier présente « 3 actions » (cf. « Parmi les 3 actions présentées dans le dossier », FAQ p. 2). Le modèle même du livret 2 (annexe VIII) n'a pas été ouvert.
- **Oral** : présentation du dossier de 15 minutes puis entretien de 45 minutes (arrêté art. 9-1).

### 3.4 Instruction, accompagnement, évaluation — FAQ DGESCO juin 2024 — [OFFICIEL-OUVERT]

- Recevabilité : « Le dossier de recevabilité est renseigné et transmis par le candidat à la DEC ou au SIEC qui vérifiera si la demande est en conformité avec les textes applicables en lien avec le Jury académique désigné. Les dispositifs académiques de validation des acquis (DAVA) ne sont pas concernés, car il s'agit d'une certification interne qui n'est pas inscrite au Répertoire national des certifications professionnelles (RNCP). » ; « L'avis de l'IEN ASH n'est pas obligatoire. »
- « Que doit-on évaluer lors de l'étude du livret 1 ? Seule la recevabilité de la candidature est évaluée à ce stade, aucun élément qualitatif n'est pris en compte. »
- Tuteur : « […] un accompagnement par un pair est proposé au candidat à la certification par la voie de la VAEP par un tuteur volontaire, exerçant des missions comparables. Ce tuteur est titulaire du CAPPEI. Il n'y a pas de formation spécifique pour le tuteur. » ; « L'attribution d'un tuteur est obligatoire sur une année uniquement, durant les 3 ans d'éligibilité. »
- Jury : « Oui, il faut mettre en place un jury d'admission. Le point III. 2.4 de la circulaire du 12/02/2021 […] prévoit une présentation devant un jury académique, ainsi que la composition de celui-ci. « Le jury se réunit en séance plénière avant le début de la session d'examen afin d'harmoniser les critères de notation retenus et en fin de session pour arrêter la liste des candidats admis. » »
- Évaluation : « L'évaluation s'appuie sur l'ensemble du référentiel de compétences. Elle prend en compte le dossier et l'entretien. Une grille de compétences générales est nécessaire. À l'issue, soit le candidat est validé, soit il ne l'est pas. Il n'y a pas nécessairement de notes à attribuer. »
- Champ sensoriel (LSF/braille) : « L'expertise technique et pédagogique étant particulièrement élevée, il est très fortement recommandé d'avoir bénéficié des modules d'approfondissement dispensés par l'INSEI, avant la VAEP, notamment en candidat libre, soit de s'engager à passer la certification CAPPEI en adéquation avec ces missions. »
- Un arrêté de jury distinct : « Un autre arrêté doit être proposé dans le cadre de la VAEP. »

### 3.5 Exemple de calendrier VAEP (niveau académique, Versailles, session 2027) — [OFFICIEL-OUVERT]

Arrêté n° DEC2-2026-46 du 9 septembre 2026 (URL § 1.5) : inscriptions « du lundi 21 septembre 2026 (9h00) au vendredi 9 octobre 2026 (17h00) » ; dépôt du Livret 1 « à partir du lundi 12 octobre 2026 (9h00) jusqu'au vendredi 23 octobre 2026 (23h59) » ; dépôt du Livret 2 par les candidats recevables « à partir du lundi 23 novembre 2026 (9h00) et jusqu'au vendredi 15 janvier 2027 (23h59) » ; « Article 6: Les entretiens avec le jury se dérouleront aux mois de février et mars 2027. » ; « Les candidats redoublants et ceux déjà éligibles au dossier de recevabilité, dont la durée de validité est de 3 ans, devront obligatoirement renouveler leur inscription ».

---

## 4. La formation

### 4.1 Texte en vigueur de l'arrêté « formation » — [OFFICIEL-OUVERT] (base LEGI, § 1.4)

> **Article 1** (en vigueur depuis 2017-02-13)
> « La formation prévue à l'article 5 du décret du 10 février 2017 susvisé est dispensée, selon les cas, dans un cadre académique, inter-académique ou national.
> Elle comporte :
> - un parcours de formation conduisant aux épreuves du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) qui est organisé à l'intention des enseignants du premier et du second degré de l'enseignement public, titulaires et contractuels employés par contrat à durée indéterminée, exerçant leurs fonctions dans les écoles, les établissements scolaires et les établissements et services accueillant des élèves présentant des besoins éducatifs particuliers liés à une situation de handicap, de grande difficulté scolaire ou à une maladie et contribuant à la mission de prévention des difficultés d'apprentissage et d'adaptation de l'enseignement ;
> - des modules de formation d'initiative nationale organisés conformément à l'article 7 du décret du 10 février 2017 susvisé. »

> **Article 2** (version en vigueur depuis 2020-12-24 — modifié par l'arrêté du 21 décembre 2020, art. 2)
> « La préparation aux épreuves du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) consiste en une formation professionnelle spécialisée dispensée dans un centre académique, inter-académique ou national et organisée de manière coordonnée avec l'exercice des fonctions du candidat dans une école, un établissement scolaire ou un établissement ou service mentionné au second alinéa de l'article 1er du décret du 10 février 2017 susvisé.
> Les candidats en formation sont accompagnés jusqu'à la présentation des épreuves par un tuteur choisi en raison de son expérience parmi les enseignants spécialisés dans les domaines de l'adaptation scolaire et de la scolarisation des élèves en situation de handicap désignés par les corps d'inspection, en concertation avec les centres de formation. »
> *(Avant le 24 déc. 2020 : « …parmi les enseignants spécialisés dans le domaine de l'éducation inclusive… ».)*

> **Article 3** (en vigueur depuis 2017-02-13, **jamais modifié**, LEGIARTI000034029489)
> « La formation est composée :
> a) D'un tronc commun, non fractionnable, de 144 heures comportant 6 modules obligatoires ;
> b) De deux modules d'approfondissement d'une durée totale de 104 heures, chaque module étant non fractionnable ;
> c) D'un module de professionnalisation dans l'emploi d'une durée de 52 heures, non fractionnable ;
> d) De modules de formation d'initiative nationale d'une durée totale de 100 heures.
> Les modules, a, b et c, organisés sur une année scolaire, constituent la formation préparant aux épreuves du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI).
> Les modules de professionnalisation dans l'emploi sont :
> - enseigner en section d'enseignement général et professionnel adapté ou en établissement régional d'enseignement adapté ;
> - travailler en réseau d'aides spécialisées aux élèves en difficulté - aide à dominante pédagogique ; travailler en réseau d'aides spécialisées aux élèves en difficulté - aide à dominante relationnelle ;
> - coordonner une unité localisée pour l'inclusion scolaire ;
> - enseigner en unité d'enseignement ;
> - enseigner en milieu pénitentiaire ou en centre éducatif fermé.
> Un module " exercer comme enseignant référent de scolarisation ou comme secrétaire de commission départementale d'orientation vers les enseignements adaptés " est accessible après une expérience professionnelle de deux ans comme enseignant du premier degré ou du second degré de l'enseignement public, en qualité de titulaire ou contractuel employé par contrat à durée indéterminée, dans une école, un établissement scolaire ou un établissement ou service mentionné au second alinéa de l'article 1er du décret du 10 février 2017 susvisé.
> Les périodes de formation sont déterminées de façon à permettre l'organisation des épreuves du certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) à partir du troisième trimestre de l'année scolaire et avant la fin de l'année civile. »

> **Article 4** (en vigueur depuis 2017-02-13)
> « Les candidats exerçant à titre provisoire leurs fonctions dans une école, un établissement scolaire ou un établissement ou service mentionné au second alinéa de l'article 1er du décret du 10 février 2017 susvisé qui n'ont pas obtenu la certification à l'issue de la première année de formation peuvent être maintenus dans leur poste sous réserve de se présenter à la session suivante de l'examen. Une dérogation à cette durée de deux années peut être accordée par le recteur d'académie, au vu des motifs présentés par l'enseignant à l'appui de sa demande. »

> **Article 5** (version en vigueur depuis 2020-12-24 — modifié par l'arrêté du 21 décembre 2020, art. 3)
> « Les enseignants qui ont obtenu ce certificat ont, de droit, accès aux modules de formation d'initiative nationale pour une durée totale de 100 heures pendant les cinq années qui suivent l'obtention de cette certification, dans la limite maximale chaque année de deux modules et d'un total de 50 heures ou, pour les modules mentionnés au deuxième alinéa de l'article 7, d'un unique module dans l'année, sous réserve d'exercer leurs fonctions dans les écoles, les établissements scolaires ou les établissements et services mentionnés au second alinéa de l'article 1er du décret du 10 février 2017 susvisé. Dans le cadre du calendrier arrêté par le recteur d'académie, l'accès à ce ou ces modules s'effectue l'année où le candidat en fait la demande.
> La participation à ces modules de formation du CAPPEI fait l'objet d'une attestation professionnelle précisant les formations suivies. »
> *(Avant le 24 déc. 2020 : « Les enseignants qui ont suivi la formation préparant au certificat […] et qui ont obtenu ce certificat ont, de droit, accès… ».)*

> **Article 6** (en vigueur depuis 2017-02-13)
> « Dans le cadre de la formation continue, les enseignants spécialisés et les autres personnels qui souhaitent accroître leurs compétences peuvent demander à participer à un ou plusieurs modules d'approfondissement, ou à un ou plusieurs modules de formation d'initiative nationale correspondant à leur besoin.
> Les enseignants spécialisés qui souhaitent se préparer à l'exercice de nouvelles fonctions peuvent demander à participer à un module de professionnalisation dans l'emploi.
> La participation aux modules de formation du CAPPEI fait l'objet d'une attestation professionnelle précisant les formations suivies et permettant notamment une mobilité professionnelle dans un nouveau contexte d'exercice des fonctions. »

> **Article 7** (version en vigueur depuis 2020-12-24 — modifié par l'arrêté du 21 décembre 2020, art. 4)
> « Les modules de formation d'initiative nationale ont une durée de 25 ou de 50 heures.
> Par dérogation à l'alinéa précédent, les modules d'apprentissage de la langue des signes française, ainsi que les modules d'apprentissage du braille et des outils numériques y afférant peuvent atteindre une durée de 75 ou 100 heures.
> La liste des modules de formation d'initiative nationale est arrêtée, en concertation avec les recteurs d'académie et les opérateurs de formation, par la directrice générale de l'enseignement scolaire et la directrice générale de l'enseignement supérieur selon un calendrier annuel, en fonction des besoins recensés. Cette liste précise pour chaque module son périmètre de recrutement : académique, inter-académique, national. Elle fait l'objet d'une publication au Bulletin officiel de l'éducation nationale en cours d'année civile, en prévision de la rentrée scolaire suivante, sous la responsabilité de la directrice générale de l'enseignement scolaire. »
> *(L'alinéa sur la consultation des commissions paritaires a été supprimé le 24 déc. 2020.)*

> **Article 8** (version en vigueur depuis 2020-12-24 — modifié par l'arrêté du 21 décembre 2020, art. 5)
> « Il appartient à chaque recteur d'académie, en liaison avec les directeurs académiques des services de l'éducation nationale, de procéder à l'analyse des besoins en formation spécialisée de son académie. A partir de cette analyse des besoins, le recteur arrête un plan prévisionnel des formations spécialisées, en concertation avec les organismes de formation.
> Le plan prévisionnel et l'implantation des formations académiques et inter-académiques, ainsi que les modalités de mise en œuvre de la formation sont présentés au comité technique académique.
> L'élaboration et le suivi de la carte nationale des formations font l'objet d'une concertation entre les académies, les directions d'administration centrale concernées et les opérateurs de formation.
> Les recteurs d'académie et les directeurs académiques des services de l'éducation nationale agissant par délégation du recteur d'académie sont chargés de désigner les personnels candidats retenus pour suivre les formations.
> Lorsque les formations ne sont pas proposées sur le territoire de l'académie, les candidatures sont adressées par les recteurs à la directrice générale de l'enseignement scolaire qui en assure le traitement. La liste des stagiaires est arrêtée par le directeur général de l'enseignement scolaire.
> Les enseignants retenus pour suivre la formation au certificat d'aptitude professionnelle aux pratiques de l'éducation inclusive (CAPPEI) bénéficient durant l'année scolaire précédant le début de la formation d'une préparation d'une durée de 24 heures. »

> **Article 9** : abroge les arrêtés du 5 janvier 2004 (options et formation CAPA-SH / 2CA-SH). **Article 10** (version en vigueur depuis 2020-04-26) : « Dans les îles Wallis et Futuna, en Polynésie française et en Nouvelle-Calédonie, les compétences que le présent arrêté confie aux recteurs et aux directeurs académiques des services de l'éducation nationale sont exercées par le vice-recteur. » **Article 11** : publication.

### 4.2 Volumes horaires — synthèse

| Bloc | Heures | Source |
|---|---|---|
| a) Tronc commun (6 modules obligatoires, non fractionnable) | 144 h | arrêté formation art. 3 [OFFICIEL-OUVERT] |
| b) Deux modules d'approfondissement (chacun non fractionnable) | 104 h au total ; « deux modules d'approfondissement de 52 heures chacun » | arrêté art. 3 ; vademecum éduscol 2020 p. 5 [OFFICIEL-OUVERT] |
| c) Un module de professionnalisation dans l'emploi (non fractionnable) | 52 h | arrêté art. 3 [OFFICIEL-OUVERT] |
| **Total de la formation préparant aux épreuves (a + b + c)** | **300 h** (144 + 104 + 52) | « Cette formation, d'une durée totale de 300 heures, comprend un tronc commun de 144 heures, deux modules d'approfondissement de 52 heures chacun et un module de professionnalisation dans l'emploi de 52 heures. » — vademecum éduscol p. 5 [OFFICIEL-OUVERT] |
| d) Modules de formation d'initiative nationale (MIN), après la certification | 100 h (= « un tiers » de 300 h, décret art. 5), dans les 5 ans ; au plus 2 modules et 50 h par an ; modules de 25 ou 50 h (LSF, braille : 75 ou 100 h) | décret art. 5 ; arrêté formation art. 3, 5, 7 [OFFICIEL-OUVERT] |
| Préparation l'année précédant la formation | 24 h | arrêté formation art. 8 [OFFICIEL-OUVERT] |

Présentation ministérielle (réponse publiée au JO Sénat du 18/01/2018, question écrite n° 00375) — [OFFICIEL-OUVERT] : « La formation au certificat d'aptitude professionnelle aux pratiques de l'école inclusive (CAPPEI), d'une durée totale de 400 heures, se déploie en deux temps : une formation de base, d'une durée totale de 300 heures qui conduit à la certification. Elle est construite autour de modules répartis en trois volets : tronc commun (144 heures), approfondissement (104 heures), et professionnalisation dans l'emploi (52 heures) ; une formation complémentaire, d'une durée de 100 heures de modules de formation d'initiative nationale (MIN). Les nouveaux certifiés ont de droit accès à ces modules de formation d'initiative nationale pendant les cinq années qui suivent la certification. » — <https://www.senat.fr/questions/base/2017/qSEQ170700375.html>

Durée d'organisation : l'arrêté en vigueur dit toujours « organisés sur une année scolaire » (art. 3). Le vademecum éduscol 2020 (p. 4) indique : « Celle-ci pourra être organisée sur deux années scolaires, en particulier pour les enseignants exerçant en second degré, afin de pallier les difficultés rencontrées pour le remplacement des personnels. » ; et la FAQ DGESCO 2024 évoque une académie où « La formation CAPPEI se déroule sur 2 années ». — [OFFICIEL-OUVERT]

### 4.3 Liste des modules — titres

**Seule source ouverte pour les intitulés détaillés : la circulaire n° 2017-026 (reproduite dans le vademecum éduscol, p. 34-35 et 40-41). La liste de l'annexe III de la circulaire de 2021 n'a pas pu être ouverte : son identité avec la liste de 2017 est [NON VÉRIFIÉE].** Les modules de professionnalisation sont en revanche confirmés par l'arrêté en vigueur (art. 3, § 4.1).

**a) Tronc commun — 144 heures, 6 modules obligatoires** — circulaire n° 2017-026, I.1-1 a) puis intitulés de l'annexe III-1 — [OFFICIEL-OUVERT pour 2017]

| # | Intitulé court (corps de la circulaire) | Intitulé de l'annexe III-1 |
|---|---|---|
| a | « enjeux éthiques et sociétaux » | « S'approprier les enjeux éthiques et sociétaux de l'éducation inclusive » |
| b | « cadre législatif et réglementaire » | « Connaître le cadre législatif et réglementaire et sa mise en œuvre » |
| c | « connaissance des partenaires » | « Connaître les univers institutionnels, les cultures et les pratiques des professionnels de l'accompagnement et du soin » |
| d | « relations avec les familles » | « Professionnaliser les relations et construire le parcours de formation avec les familles » |
| e | « besoins éducatifs particuliers et réponses pédagogiques » | « Identifier, analyser et prendre en compte les besoins éducatifs particuliers pour leur apporter des réponses pédagogiques et éducatives » |
| f | « personne-ressource » | « Exercer dans l'école inclusive comme personne ressource » |

**Répartition des 144 heures entre les six modules du tronc commun : [NON TROUVÉ]** dans les sources ouvertes (ni l'arrêté, ni le corps de la circulaire de 2017, ni le vademecum ne la donnent ; elle figure vraisemblablement dans le contenu détaillé de l'annexe III, non ouvert).

**b) Modules d'approfondissement — deux modules, 104 heures au total (52 h chacun)** — circulaire n° 2017-026, I.1-1 b) et annexe III-2 — [OFFICIEL-OUVERT pour 2017]

Corps de la circulaire :
> « - grande difficulté scolaire, module1 ;
> - grande difficulté scolaire, module 2 ;
> - grande difficulté de compréhension des attentes de l'école ;
> - troubles psychiques ;
> - troubles spécifiques du langage et des apprentissages ;
> - troubles des fonctions cognitives ;
> - troubles de la fonction auditive, modules 1 et 2 ;
> - troubles de la fonction visuelle, modules 1 et 2 ;
> - troubles du spectre autistique, modules 1 et 2 ;
> - troubles des fonctions motrices et maladies invalidantes, modules 1 et 2. »

Annexe III-2 (intitulés) : « a) Grande difficulté scolaire module 1 / b) Grande difficulté scolaire module 2 / c) Grande difficulté de compréhension des attentes de l'école / d) Troubles psychiques / e) Troubles spécifiques du langage et des apprentissages / f) Troubles des fonctions cognitives / g) Troubles de la fonction auditive (1) et (2) / h) Troubles de la fonction visuelle (1) et (2) / i) Troubles du spectre autistique (1) et (2) / j) Troubles des fonctions motrices et maladies invalidantes (1) et (2) ».

**c) Modules de professionnalisation dans l'emploi — un module, 52 heures**

- Liste de l'arrêté en vigueur (art. 3, § 4.1) — [OFFICIEL-OUVERT, en vigueur] :
  1. « enseigner en section d'enseignement général et professionnel adapté ou en établissement régional d'enseignement adapté » ;
  2. « travailler en réseau d'aides spécialisées aux élèves en difficulté - aide à dominante pédagogique » ; « travailler en réseau d'aides spécialisées aux élèves en difficulté - aide à dominante relationnelle » ;
  3. « coordonner une unité localisée pour l'inclusion scolaire » ;
  4. « enseigner en unité d'enseignement » ;
  5. « enseigner en milieu pénitentiaire ou en centre éducatif fermé » ;
  6. module « exercer comme enseignant référent de scolarisation ou comme secrétaire de commission départementale d'orientation vers les enseignements adaptés », « accessible après une expérience professionnelle de deux ans ».
- Formulation de la circulaire n° 2017-026 (I.1-1 c) — [OFFICIEL-OUVERT pour 2017] : « - enseigner en section d'enseignement général et professionnel adapté (Segpa) ou en établissement régional d'enseignement adapté (Erea) ; - travailler en Réseau d'aides spécialisées aux élèves en difficulté (Rased)-aide à dominante pédagogique- ; travailler en Rased-aide à dominante relationnelle- ; - coordonner une unité localisée pour l'inclusion scolaire (Ulis) ; - enseigner en unité d'enseignement (UE) des établissements et services sanitaires et médico-sociaux) ; - enseigner en milieu pénitentiaire ou en centre éducatif fermé ; - exercer comme enseignant référent pour la scolarisation des élèves handicapés ou secrétaire de la commission d'orientation vers les enseignements adaptés du second degré (CDOEA). Ce module est accessible en deuxième spécialisation, soit après une expérience de deux ans minimum dans un autre emploi spécialisé. »
- Annexe III-3 (intitulés) : « a) Enseigner en Segpa ou Erea / b) Travailler en Rased -aide à dominante pédagogique – et travailler en Rased – aide à dominante relationnelle- / c) Coordonner une Ulis / d) Enseigner en UE / e) Enseigner en milieu carcéral ou en centre éducatif fermé / f) Exercer comme enseignant référent de scolarisation pour les élèves handicapés, ou secrétaire de CDOEA ».

**d) Modules de formation d'initiative nationale (MIN)** — 100 h, accessibles après la certification — règles : arrêté art. 5 et 7 (§ 4.1). Circulaire n° 2017-026, I.2 : « Les modules de formation d'initiative nationale sont ouverts : - aux enseignants titulaires du Cappei pour compléter leur formation ou pour se préparer à de nouvelles fonctions ; - à l'ensemble des personnels d'enseignement et d'éducation pour approfondir leurs compétences. » — [OFFICIEL-OUVERT pour 2017]. **La liste annuelle des MIN (publiée au BO, y compris celle pour 2026-2027) : [NON OUVERTE].**

**Autres éléments de la circulaire de 2017 sur la formation** (vademecum p. 34-37) — [OFFICIEL-OUVERT pour 2017] :
- « Le parcours de formation est déterminé en fonction de l'emploi visé. »
- Cas particuliers : « Les candidats se destinant à exercer auprès d'élèves présentant des troubles de la fonction visuelle doivent justifier d'une première compétence en braille et outils numériques afférents préalablement vérifiée et attestée par un centre de formation […]. Les candidats se destinant à exercer auprès d'élèves présentant des troubles de la fonction auditive doivent justifier du niveau A1 en langue des signes française (LSF). »
- Préparation de 24 heures : « - présentation de la formation dans sa globalité ; - rencontre et temps d'échange avec le tuteur désigné en vue de préparer la prise de fonction à la rentrée suivante ; - observation de la mise en œuvre des séances pédagogiques ou des prises en charge dans la classe ou le dispositif d'exercice du tuteur ; - présentation des modalités de certification : anticipation et aide méthodologique, présentation des épreuves, ressources bibliographiques. »
- Annexes de la circulaire de 2017 (titres) : « Annexe I : Référentiel des compétences spécifiques d'un enseignant spécialisé / Annexe II : Présentation générale de la formation et parcours de formation recommandés / Annexe III : Contenu des modules de formation / Annexe IV : Attestation de parcours de formation / Annexe V : Équivalences entre le Capa-SH, le 2CA-SH et le Cappei ».

Exemple de parcours cité par le ministère (réponse JO Sénat du 18/01/2018, URL § 4.2) — [OFFICIEL-OUVERT] : « Ainsi le parcours CAPPEI spécifique RASED propose un module de professionnalisation « travailler en RASED », deux modules d'approfondissement portant sur la grande difficulté scolaire et sur les difficultés de compréhension des attentes de l'école. Par ailleurs, les deux modules « grande difficulté scolaire » présentent deux valences distinctes : l'aide à dominante pédagogique (ex option E) et l'aide à dominante relationnelle (ex option G). »

---

## 5. Référentiel des compétences caractéristiques d'un enseignant spécialisé

**Source ouverte** : vademecum « Se former et obtenir le certificat d'aptitude professionnelle aux pratiques de l'école inclusive (CAPPEI) », DGESCO/DGRH, section 3.C « Référentiel des compétences caractéristiques d'un enseignant spécialisé », p. 17-18 (PDF créé le 24 février 2020) — <https://eduscol.education.fr/document/21169/download>. — [OFFICIEL-OUVERT]

**Réserves** : (1) c'est le référentiel tel que reproduit par la DGESCO en 2020 (issu de l'annexe I de la circulaire n° 2017-026, que la circulaire elle-même intitule « Référentiel des compétences spécifiques d'un enseignant spécialisé ») ; **le texte de l'annexe I de la circulaire du 12 février 2021 n'a pas pu être ouvert, son identité mot pour mot avec celui-ci est [NON VÉRIFIÉE]**. (2) La mise en page du vademecum fusionne visiblement certaines puces (plusieurs « en … ; en … » sur une même puce) : le découpage ci-dessous est celui du PDF éduscol, reproduit tel quel ; le découpage en items du BO peut différer.

Texte intégral, verbatim (découpage du PDF) :

> **C. Référentiel des compétences caractéristiques d'un enseignant spécialisé**
>
> L'enseignant spécialisé est un professeur du premier ou du second degré. Il maîtrise les compétences décrites par le référentiel de compétences professionnelles des métiers du professorat et de l'éducation (arrêté du 1er juillet 2013, annexe 1).
>
> Le présent référentiel s'inscrit dans la complémentarité de celui des métiers du professorat et de l'éducation. Il décrit les compétences particulières et complémentaires attendues d'un enseignant qui accède à une certification spécialisée.
>
> Ce référentiel est conçu de telle sorte qu'il fait apparaître la spécificité des formes d'intervention des enseignants appelés à :
> ● exercer dans le contexte professionnel spécifique d'un dispositif d'éducation inclusive - exercer une fonction d'expert de l'analyse des besoins éducatifs particuliers et des réponses à construire ;
> ● exercer une fonction de personne ressources pour l'éducation inclusive dans des situations diverses.
>
> **1. L'enseignant spécialisé exerce dans le contexte professionnel spécifique d'un dispositif d'éducation inclusive:**
> o en contribuant à l'élaboration et à la mise en œuvre d'un projet d'établissement inclusif ; en concevant son action pédagogique en articulation avec toutes les classes de l'établissement ;
> o en concevant avec d'autres enseignants des séquences d'enseignement et en co-intervenant dans le cadre de pratiques inclusives ;
> o en œuvrant à l'accessibilité des apprentissages dans le cadre des programmes en vigueur et du socle commun de connaissances, de compétences et de culture ;
> o en s'inscrivant dans une démarche de coopération avec différents acteurs et partenaires ;
> o en coordonnant des actions avec les membres de la communauté éducative pour la scolarisation et l'accompagnement des élèves.
>
> **2. L'enseignant spécialisé exerce une fonction d'expert de l'analyse des besoins éducatifs particuliers et des réponses à construire :**
> o en assurant une mission de prévention des difficultés d'apprentissage ;
> o en contribuant à l'élaboration de parcours de formation adaptés visant une bonne insertion sociale et professionnelle ;
> o en se dotant et utilisant des méthodes et outils d'évaluation adaptés ;
> o en définissant des stratégies d'apprentissages personnalisées et explicites ;
> o en adaptant les situations d'apprentissage, les supports d'enseignement et d'évaluation ;
> o en élaborant ou en contribuant à l'élaboration et la mise en œuvre de projets individualisés dans une perspective d'un parcours de réussite.
>
> **3. L'enseignant spécialisé exerce une fonction de personne ressources pour l'éducation inclusive dans des situations diverses :**
> o en s'appropriant et en diffusant les enjeux éthiques et sociétaux de l'École inclusive ; en répondant dans le contexte d'exercice aux demandes de conseils concernant l'élaboration de réponses pédagogiques concertées à des besoins éducatifs particuliers ; en mobilisant les éléments des cadres législatif et réglementaire dans la variété de ses missions ;
> o en connaissant et en coopérant avec la diversité des partenaires et des acteurs de l'École inclusive ;
> o en construisant des relations professionnelles avec les familles en les associant au parcours de formation ;
> o en concevant et en mettant en œuvre des modalités de co-intervention ;
> o en construisant et en animant des actions de sensibilisation, d'information et en participant à des actions de formation sur le thème de l'éducation inclusive ;
> o en prévenant l'apparition de difficultés chez certains élèves ayant une fragilité particulière.

Indice sur le découpage réel du volet 3 : dans la partie « La présentation d'une action témoignant du rôle de personne ressources (épreuve 3) » du même vademecum (p. 9), les mêmes éléments sont listés en puces séparées : « ● en s'appropriant et en diffusant les enjeux éthiques et sociétaux de l'École inclusive ; ● en répondant dans le contexte d'exercice aux demandes de conseils concernant l'élaboration de réponses pédagogiques concertées à des besoins éducatifs particuliers ; ● en mobilisant les éléments des cadres législatif et réglementaire ; ● en connaissant et en coopérant avec la diversité des partenaires et des acteurs de l'École inclusive. ● en construisant des relations professionnelles avec les familles et en les associant au parcours de formation ; ● en concevant et en mettant en œuvre des modalités de co-intervention ; ● en construisant et en animant des actions de sensibilisation, d'information et en participant à des actions de formation sur le thème de l'éducation inclusive. »

Rôle du référentiel dans la notation :
- Circulaire n° 2017-026, II.5 : « Chacune de ces épreuves est notée de 0 à 20 en relation avec les éléments du référentiel en annexe I de la présente circulaire. » (vademecum p. 39) — [OFFICIEL-OUVERT pour 2017].
- VAEP : « L'évaluation s'appuie sur l'ensemble du référentiel de compétences. » — FAQ DGESCO juin 2024, p. 6 — [OFFICIEL-OUVERT].

---

## 6. Ce que le jury évalue dans chaque épreuve

### 6.1 Niveau NATIONAL — textes réglementaires (en vigueur) — [OFFICIEL-OUVERT]

- Épreuve 1 (arrêté examen, art. 3) : « La séance pédagogique permet d'évaluer, en situation professionnelle, les compétences pédagogiques spécifiques de l'enseignant. L'entretien permet au candidat d'expliquer, dans son contexte d'exercice, le choix de ses démarches pour répondre aux besoins des élèves. Le candidat doit être capable d'analyser sa pratique par référence aux aspects théoriques et institutionnels, notamment de l'éducation inclusive. »
- Épreuve 3 (art. 3) : action « témoignant de son rôle de personne ressource en matière d'éducation inclusive et de sa connaissance des modalités de scolarisation des élèves à besoins éducatifs particuliers ».
- Harmonisation (art. 8) : « Le jury se réunit en séance plénière avant le début de la session d'examen afin d'harmoniser les critères de notation retenus […] ».
- **L'arrêté ne contient aucune grille d'évaluation.**

### 6.2 Niveau NATIONAL — circulaire n° 2017-026 — [OFFICIEL-OUVERT pour 2017 ; équivalent 2021 non ouvert]

- Notation « en relation avec les éléments du référentiel en annexe I » (II.5).
- Épreuve 2 : « […] témoigner de sa capacité à identifier les questions ou difficultés rencontrées dans son activité professionnelle, les analyser et avoir une approche critique des réponses mises en œuvre. Plus que le nombre de documents, c'est la pertinence du choix et l'intérêt du document au regard de l'expérience d'enseignement analysée qui seront évalués. » ; les documents « devront être ordonnés, structurés et témoigner d'une analyse ».
- Non-admis : « Le jury établit un avis motivé pour les candidats qui ont passé l'ensemble des épreuves de certification mais n'ont pas été admis. » (II.4).

### 6.3 Niveau NATIONAL — vademecum DGESCO/DGRH (2020), § 1.A.4 « La certification » — [OFFICIEL-OUVERT]

Source : <https://eduscol.education.fr/document/21169/download>, p. 7-9. Introduction : « L'examen du CAPPEI comporte trois épreuves consécutives devant une commission désignée par le jury (cf. annexe). Les attendus des commissions et du jury sont présentés pour chaque épreuve. » *(Document antérieur à la réforme de décembre 2020 : les attendus qualitatifs restent utiles, les durées et règles de notation qu'il cite sont périmées, voir § 2.7.)*

**Épreuve 1 — « L'épreuve de pratique professionnelle suivie d'un entretien (épreuve 1) »**
> « Les membres de la commission doivent pouvoir situer les enjeux de la séance observée et saisir le contexte d'exercice. Ils seront attentifs au cadre de travail proposé aux élèves. Ils tiennent également compte des spécificités du contexte d'exercice du candidat.
> Il est attendu que le candidat
> ● témoigne de sa capacité réflexive sur les apprentissages effectués par les élèves ;
> ● développe des stratégies de résolution des problèmes rencontrés ;
> ● montre sa capacité à proposer des dispositifs pédagogiques différenciés et adaptés répondant aux besoins identifiés de ses élèves (situations pédagogiques, supports, stratégies) ;
> ● dispose d'outils de pilotage permettant d'éclairer sa pratique.
> L'évaluation fait partie de l'enseignement différencié et adapté. L'observation et l'évaluation de l'élève en situation permettent de mieux ajuster sa pratique en tenant compte de particularités de chacun. L'enseignant conserve des traces écrites (grilles d'observation).
> Le candidat doit être en capacité d'argumenter pédagogiquement et/ou didactiquement ses choix.
> La présence d'outils professionnels améliorant la lisibilité de la séance observée est appréciée. Ils permettent de renforcer l'analyse réflexive lors de l'entretien.
> Le candidat devra porter une attention particulière :
> ● au respect du temps de l'épreuve ;
> ● à proposer des outils explicites et synthétiques à transmettre à la commission ;
> ● à proposer des séances ambitieuses qui correspondent aux compétences identifiées des élèves ;
> ● à lier les objectifs de la séance avec les attendus des programmes ;
> ● à proposer une différenciation effective ;
> ● à veiller à l'adéquation entre les tâches proposées et les projets individuels des élèves ;
> ● à s'assurer de la cohérence des séances proposées avec les programmations/progressions rédigées :
> ● à penser à la conception de supports pédagogiques adaptés avec du matériel de manipulation diversifié ;
> ● à envisager le travail de groupe et les interactions entre les élèves.
> Quelques questions peuvent aider le candidat pour la préparation du travail à présenter à la commission :
> ● En quoi la séance proposée reflète-t-elle le travail d'un enseignant spécialisé ?
> ● Quels progrès des élèves peut-on mesurer, depuis l'évaluation diagnostique ?
> ● Quels apprentissages les élèves construisent-ils le jour de l'examen ?
> ● Quelles sont les difficultés probables que les élèves vont rencontrer le jour de l'examen ?
> ● Quelles réponses vais-je pouvoir proposer ?
> ● Comment justifier les différenciations / adaptations mises en place ?
> ● Quelles vont être les suites données à la séance observée ? »

**Épreuve 2 — « L'épreuve d'entretien à partir d'un dossier (épreuve 2) »**
> « Le dossier se compose :
> ● d'une sélection de documents choisis par le candidat pour étayer sa pratique professionnelle ;
> ● d'un texte rédigé par le candidat dans lequel il justifie et commente son choix documentaire pour faire valoir la cohérence de son action.
> Le candidat apportera un soin particulier à la qualité d'expression écrite de son dossier.
> Lors de sa présentation, le candidat s'appuie sur ce dossier pour témoigner de sa capacité à identifier les questions ou difficultés rencontrées dans son activité professionnelle, les analyser et avoir une approche critique des réponses mises en œuvre. Plus que le nombre de documents, c'est la pertinence du choix et l'intérêt du document au regard de l'expérience d'enseignement analysée qui seront évalués.
> Le candidat doit soigner la présentation orale de son dossier. Elle doit lui permettre d'opérer une distance critique avec son support écrit.
> La présentation du dossier ne doit pas se limiter à une paraphrase du contenu : elle doit permettre d'en affiner l'analyse et de présenter des perspectives. Une analyse a posteriori des effets du dispositif d'apprentissage mis en œuvre est attendue. Elle doit permettre également à la commission de mesurer le cheminement dans la réflexion du candidat. Cette démarche réflexive est indispensable.
> Ce dossier est d'abord une réflexion personnelle du candidat sur sa pratique professionnelle ou porte sur une question relative aux élèves à besoins éducatifs particuliers. Le candidat veillera à faire du lien entre les apprentissages des élèves et/ou leur parcours de formation. »

**Épreuve 3 — « La présentation d'une action témoignant du rôle de personne ressources (épreuve 3) »**
> « L'enseignant spécialisé exerce une fonction de personne ressources pour l'éducation inclusive dans des situations diverses : [liste reproduite au § 5]
> Les candidats devront porter une attention particulière à :
> ● définir le rôle de la personne ressources et proposer une action effective et concrète en ce sens ;
> ● l'action présentée devra être évaluée ou en cours d'évaluation à partir d'indicateurs précis ;
> ● préparer leur oral qui devra suivre un plan anticipé ;
> ● respecter le temps de présentation ;
> ● être dans l'échange et le dialogue avec le jury.
> La prestation orale sera préparée et pourra être étayée par l'utilisation d'un diaporama. La présentation prendra appui sur une action réellement menée en précisant le public bénéficiaire, les modalités retenues, les objectifs visés et les résultats qui auront été obtenus. Le candidat s'assurera que les conditions matérielles de présentation seront bien réunies le jour de l'épreuve (vidéoprojecteur, ordinateur, enceinte, accès wifi si nécessaire...) »

### 6.4 Niveau ACADÉMIQUE (modèles académiques publiés dans le vademecum national, « à titre indicatif ») — [OFFICIEL-OUVERT]

Le vademecum (partie 3, « Exemples et modèles de documents élaborés par les services académiques ») précise que ce sont des « modèles de documents produits par des services académiques pour aider à la mise en œuvre du CAPPEI ». **Ce ne sont pas des grilles nationales opposables.**

**a) Académie de Clermont-Ferrand — « Guide du candidat (modèle rectorat de Clermont-Ferrand) », « Observables pour l'évaluation de la séance pédagogique »** (p. 14-15)
> « Cette liste n'est pas exhaustive. Elle a vocation à nourrir le travail des membres des commissions dans des situations très variées en fonction des publics, des fonctions des candidats, et des établissements dans lesquels ont lieu les épreuves. Les observables recensés ici entrent en synergie avec les normes officielles en vigueur relatives aux compétences des enseignants.
> ● L'organisation par le candidat de l'espace d'enseignement ou d'intervention (répartition du mobilier et des équipements, affichages et référentiels pour les élèves, outils divers des élèves et de la classe) : ils peuvent être des indicateurs de choix pédagogiques implicites ou explicites. Attention : dans certaines configurations, le candidat n'a pas été en mesure d'effectuer ces choix.
> ● Supports individuels et collectifs de l'enseignement choisis par le candidat pour les élèves, éléments destinés à conforter leurs apprentissages.
> ● Travaux usuels des élèves (cahiers, classeurs, fichiers, évaluations, organisation).
> ● Registre d'expression orale du candidat vis-à-vis des élèves et de la commission.
> ● Mobilisation et implication du candidat dans les outils et références institutionnels de partenariat et d'équipe (conseils des maîtres, conseil d'école, conseil de classe, ESS, rencontre avec les parents).
> ● Mobilisation et utilisation par le candidat des outils et références institutionnels de l'enseignement du service public : programmes, socle commun, projet d'école ou d'établissement, programmations, emploi du temps de classe, cahier journal, ENT (s'il existe), livret scolaire unique, bulletins périodiques.
> ● Adéquation entre les objectifs identifiés, les références institutionnelles et les situations d'enseignement mises en œuvre par le candidat.
> ● Qualité de la relation pédagogique et prise en compte du collectif et de chacun des élèves.
> ● Pertinence des tâches proposées (sens, démarche, modalités pédagogiques).
> ● Attention de l'enseignant à l'activité des élèves (de chacun et du groupe). »

Même guide, « Conseils aux candidats pour la séance pédagogique » (p. 14) : le candidat « veille à ce que chaque membre de la commission puisse disposer d'un dossier avec les éléments nécessaires à la compréhension de la situation : préparation didactique de la séance, projet de classe ou du dispositif, projet de l'Ulis, de l'UE, de la Segpa ou de l'Erea, projets personnalisés des élèves à besoins éducatifs particuliers pour lesquels sa compétence est mobilisée dans la classe ou le dispositif (Projet d'aide spécialisée [Rased], PAP, PPRE, PPS, PAI, PIF, PPI, PIA, selon les cas) » et « met à disposition de la commission les outils usuels de l'enseignant […] ». Mention finale du cadre horaire : « La commission peut délivrer des conseils au candidat. »

**b) Académie de Lyon — « Guide du jury (modèle rectorat de Lyon) », « 2. Guide pour l'évaluation des épreuves (à titre indicatif) »** (p. 19-20). Échelle à quatre degrés : « très insuffisant* / Insuffisant* / Satisfaisant* / très satisfaisant* » (« * dans le contexte professionnel spécifique d'un dispositif d'éducation inclusive »).

| Épreuve | Items (verbatim) |
|---|---|
| Épreuve 1 – Temps 1 | « ● Compétences professionnelles d'enseignant ● Maîtrise didactique et pédagogique ● Objectifs d'apprentissage ciblés, référés aux exigences institutionnelles, prenant en compte les besoins et ressources des élèves ● Adaptations et/ou compensations appropriées ● Indicateurs concernant les productions des élèves ● Outils professionnels éclairant la pratique » |
| Épreuve 1 – Temps 2 | « ● Capacité d'expliciter la pratique conduite ● Capacité d'argumenter les choix pédagogiques et didactiques ● Capacité de recul et de prise de distance ● Prise en compte du partenariat interne et externe » |
| Épreuve 2 | « ● Qualité générale du dossier présenté / Cohérence et logique d'agencement des éléments du corpus / Cohérence entre thématique/problématique et corpus ● Respect critères formels ● Identification d'une question référée à une activité professionnelle ● Articulation théorie/pratique ● Prise de distance réflexive » |
| Épreuve 3 | « ● Action qui prend appui sur une analyse préalable du contexte ● Action concrètement conduite auprès de professionnels de l'éducation ou de partenaires ● Action évaluée ou en cours d'évaluation (existence d'indicateurs) ● Compréhension de la dynamique inclusive ● Positionnement en tant que personne ressources ● Connaissance des modalités de scolarisation des élèves à besoins éducatifs particuliers » |
| Pour chacun des entretiens | « ● Écoute et prise en compte des sollicitations des membres de la commission ● Maîtrise des concepts mobilisés ● Cohérence dans le discours ● Mise à distance critique » |

Déroulement type (même modèle Lyon, p. 19) : « Arrivée membres de la commission : 15 minutes avant le début des épreuves » ; épreuve 1 « Séance 45 minutes », « Temps d'échange pour la commission : préparation questions 10 à 15 minutes », « Entretien 45 minutes » ; « Pause avant Épreuve 2 « Pour mettre la note » 5 à 10 minutes » ; épreuve 2 « 1 heure : 15 min présentation + 45 min entretien » ; épreuve 3 « 30 minutes : 10 min présentation + 20 min entretien » ; « Délibération commission « s'accorder sur les 3 notes et commentaires » 15 à 20 minutes » ; « Retour au candidat 10 minutes » ; « Total durée examen pour les 3 épreuves CAPPEI : Au maximum : 4h20 ».

**c) « Recommandations pour les candidats »** (vademecum p. 16-17, dans la partie « modèles académiques », sans académie d'origine indiquée) — extraits verbatim :
- Épreuve 1 : « ● Préparer minutieusement sa séance (maîtrise des contenus, des programmes, préparation matérielle, cohérence avec les séances précédentes et suivantes…) et les documents présentés au jury. ● Analyser finement les points d'appui des élèves et les difficultés à anticiper. ● Anticiper l'accompagnement nécessaire, les modalités de différenciation, personnalisation des apprentissages. ● Positionner la séance au sein d'une progression explicite. ● Questionner le sens des apprentissages pour les élèves (dans leur diversité). ● Penser l'intérêt des interactions enseignant-élèves et entre pairs. ● Diversifier les approches possibles de la situation d'apprentissage en fonction des profils des élèves. ● Penser le transfert dans le cadre des situations ultérieures d'inclusion. ● Prévoir des temps d'explicitation des procédures, des stratégies, des contenus d'apprentissage. ● Prévoir des temps d'observation, d'écoute des élèves et de leurs productions en vue de l'analyse lors de l'entretien avec le jury. ● Gérer les temps. ● Cadrer, structurer mais ne pas trop restreindre l'intérêt de la séance pour pouvoir prendre en compte les remarques, réactions, difficultés éventuelles des élèves. ● Lors de l'entretien avec le jury : appuyer son analyse sur des faits, des productions d'élèves, sa connaissance des élèves / présenter une posture ouverte pour proposer une analyse critique de sa séance (points forts, points faibles, différentiel effets attendus-objectifs atteints, remédiations et/ou prolongements à envisager) / mettre en lien avec les contenus théoriques travaillés / se tenir informé des orientations, recommandations ministérielles (ex : guide orange, circulaires relatives aux recommandations pédagogiques…). »
- Épreuve 2 : « ● Mettre en lien l'analyse de la pratique avec les apports théoriques et les textes officiels (ne pas traiter les deux versants indépendamment). ● Appuyer son analyse sur des productions concrètes (productions écrites d'élèves, échanges transcrits…) et non uniquement sur des faits décrits. ● Proposer une analyse sur la durée (analyser les processus d'apprentissages dans le temps : les évolutions, progrès, régressions … en fonction des différents facteurs pédagogiques, didactiques). ● Se positionner explicitement en tant que professeur spécialisé, ouvrir sur les différents aspects du métier. ● Expliciter en quoi l'expérience, expérimentation menée a permis au candidat non seulement de faire progresser ses élèves, mais également d'évoluer lui-même dans sa conception de l'acte d'enseignement, dans son futur rôle d'enseignant spécialisé. ● Se relire, se faire relire. ● Ne joindre que les annexes qui apportent quelque chose à la réflexion, à l'analyse. ● Proposer un plan logique et cohérent qui crée pour le jury un horizon d'attente. ● Proposer à l'oral des éléments de réflexion, des prolongements au dossier. ● Rester ouvert au dialogue pendant l'entretien, argumenter ses positionnements mais aussi accepter d'envisager d'autres approches possibles (qualité importante chez une personne ressources). ● Prendre quelques secondes de réflexion avant de répondre aux questions. ● Ne pas hésiter à faire reformuler la question si difficulté de compréhension. »
- Épreuve 3 : « ● Bien avoir en tête toutes les dimensions que peut revêtir son action en tant que personne-ressource. ● S'appuyer sur des actions concrètes mais prendre de la hauteur par rapport au sens de son action de manière plus générale, plus large : quels transferts possibles ? Quels prolongements ? ● Analyser les points de tension, difficultés rencontrées et proposer des perspectives, les « leçons à tirer », ne pas mettre en avant uniquement ce qui a très bien fonctionné. ● Analyser en quoi les réussites observées pourront s'avérer des points d'appui dans le futur rôle d'enseignant spécialisé : quelle exploitation ultérieure, quel réinvestissement, quel transfert ? »

### 6.5 Rapports de jury académiques récents (session 2025) — [SECONDAIRE / NON OUVERTS]

Des rapports de jury CAPPEI 2025 (Créteil, Versailles, Bordeaux, Lyon, Nantes, Nancy-Metz, Normandie…) sont signalés par le moteur de recherche, mais aucun n'a pu être ouvert : les fichiers SIEC de 2025 renvoient désormais « Erreur 404 » (docuthèque SIEC CAPPEI consultée le 2026-12-03 : seuls y figurent des arrêtés/avis 2026-2027 et les livrets 1 VAEP) ; les sites `ac-*.fr` sont bloqués. Rien n'en est repris ici.

---

## Non vérifié / incertain

1. **Texte et annexes de la circulaire du 12 février 2021 (BO n° 10 du 11 mars 2021) : non ouverts** (education.gouv.fr bloqué par Cloudflare ; pas de copie sur un hôte accessible). En conséquence, ne sont PAS vérifiés sur le texte de 2021 :
   - son NOR (« MENE2101543C », vu seulement via le moteur de recherche) et l'existence éventuelle d'un numéro de circulaire ;
   - le maintien de la limite « 25 pages maximum » et du délai de « 15 jours » pour le dossier de l'épreuve 2 (ces chiffres ne sont établis que pour la circulaire n° 2017-026) ;
   - la rédaction 2021 du **référentiel** (annexe I) — le texte du § 5 est celui reproduit par la DGESCO en février 2020 ;
   - la liste et les intitulés 2021 des modules de tronc commun, d'approfondissement et de professionnalisation (annexe III), ainsi que la **répartition horaire des six modules du tronc commun** (non trouvée du tout) ;
   - les dispositions 2021 sur les candidats libres (conditions, lieu de l'épreuve 1), sur l'« avis motivé » aux non-admis, et le contenu du « point III. 2.4 » (jury) ;
   - le modèle du livret 2 de VAEP (annexe VIII) et la description de la VAEP par la circulaire ;
   - la question de savoir si la circulaire de 2021 abroge la circulaire n° 2017-026.
2. **Composition de la commission d'examen** : l'arrêté en vigueur (art. 5, jamais modifié) dit « quatre membres ». Si la circulaire de 2021 ou des pratiques académiques décrivent autre chose, je n'ai pas pu le vérifier ; le chiffre « trois personnes » ne vaut, dans l'arrêté, que pour le jury de VAEP (art. 9-1).
3. **Phrase défectueuse de l'article 4 de l'arrêté examen** (« Le candidat il a échoué, peut demander… ») : reproduite telle qu'elle figure dans la base LEGI ; la lecture corrigée du § 2.2 bis est une reconstitution à partir des arrêtés modificatifs du JORF. La règle des « trois années au maximum » est certaine ; les conditions pratiques (forme de la demande, point de départ du délai) ne sont pas précisées par l'arrêté.
4. **Statut de l'article 7 de l'arrêté examen** (épreuve 1 seule pour certains enseignants du second degré) : toujours `VIGUEUR` dans LEGI, mais il renvoie à un alinéa qui n'existe plus et à une période de cinq ans ouverte le 13 février 2017. Je n'ai trouvé aucun texte disant s'il est encore appliqué.
5. **Sessions** : « chaque année dans une période fixée par le recteur » (arrêté) et « un arrêté vaut pour une session » avec deux périodes (FAQ DGESCO). Le fait que les candidats libres passent au printemps et les candidats en formation à l'automne est une organisation décrite par une académie, non une règle nationale vérifiée.
6. **Liste des modules de formation d'initiative nationale (MIN) 2026-2027** : publiée au BO, non ouverte.
7. **Rapports de jury et grilles d'évaluation académiques 2025-2026** : non ouverts (§ 6.5). Les grilles citées au § 6.4 datent du vademecum de 2020.
8. **Vademecum éduscol** : le PDF accessible (document 21169) date de février 2020 et est antérieur à la réforme de décembre 2020 ; je n'ai pas pu vérifier s'il existe une édition plus récente (la page éduscol « Devenir enseignant spécialisé » est bloquée).
9. **Résumés du moteur de recherche non revérifiés** (à ne pas utiliser tels quels) : mention d'un « arrêté du 21-12-2021 modifiant l'arrêté du 10-2-2017 » dans un document académique (la base LEGI ne connaît que des arrêtés du 21 décembre **2020** et du 8 février 2021 — probable coquille) ; mention d'un « arrêté modificatif de l'arrêté du 19 avril 2023 » dans un document de l'académie de Nice (vraisemblablement un acte rectoral local ; aucun texte national de cette date dans LEGI) ; une « circulaire CAPPEI 2026-2027 » hébergée sur un site syndical (vraisemblablement une circulaire académique de départ en formation).
10. **Pages Légifrance** : les URL `legifrance.gouv.fr/loda/id/…` données au § 1 n'ont pas été ouvertes (challenge Cloudflare) ; les contenus proviennent de l'export officiel LEGI de la DILA (état au 8 novembre 2026, mises à jour quotidiennes contrôlées jusqu'au 2 décembre 2026). Le texte du jour (3 décembre 2026) n'a pas pu être contrôlé au-delà.
