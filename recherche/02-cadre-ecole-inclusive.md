# 02 — Cadre légal et dispositifs de l'école inclusive

État des sources au **3 décembre 2026**. Base de référence pour un outil de révision CAPPEI (hors épreuves et formation CAPPEI, traitées ailleurs).

---

## 0. Méthode, accès aux sources, légende

### 0.1 Ce qui a pu être ouvert, ce qui ne l'a pas été

| Source | Résultat |
|---|---|
| `www.legifrance.gouv.fr` | **Non ouvrable** : hôte autorisé par le proxy, mais le site répond par un challenge Cloudflare (HTTP 403, `cf-mitigated: challenge`). |
| `www.education.gouv.fr` (dont Bulletin officiel), `eduscol.education.gouv.fr`, `www.ac-normandie.fr`, `www.ac-bordeaux.fr`, `www.info.gouv.fr`, `www.ohchr.org`, `unesdoc.unesco.org` | **Non ouvrables** : même challenge Cloudflare (403). |
| `handicap.gouv.fr` | **Non ouvrable** : page de challenge JavaScript. |
| `echanges.dila.gouv.fr/OPENDATA/LEGI/` | **Ouvert.** Base LEGI officielle de la DILA (la base qui alimente Légifrance) : dump global `Freemium_legi_global_20261108-140000.tar.gz` + les 28 mises à jour quotidiennes `LEGI_2026*.tar.gz` jusqu'au 2 décembre 2026. Aucun des articles cités ci-dessous n'a de nouvelle version dans ces mises à jour. |
| `echanges.dila.gouv.fr/OPENDATA/CIRCULAIRES/` | **Ouvert.** Jeu officiel DILA des circulaires déposées sur l'ancien site circulaire.legifrance.gouv.fr (PDF `cir_NNNNN.pdf` + métadonnées XML). Les circulaires de l'Éducation nationale postérieures à mi-2019 n'y figurent pas. |
| `www.monparcourshandicap.gouv.fr` (CNSA / Caisse des Dépôts), `www.service-public.gouv.fr` (DILA), `www.senat.fr`, `www.assemblee-nationale.fr`, `www.cnsa.fr` | **Ouverts.** |

### 0.2 Légende de vérification

- **[V-LEGI]** : texte lu mot pour mot dans la base LEGI officielle (DILA). L'URL Légifrance donnée est l'URL canonique construite sur l'identifiant LEGIARTI/JORFTEXT du fichier lu ; **elle n'a pas été ouverte** (Cloudflare). Source réellement ouverte : `https://echanges.dila.gouv.fr/OPENDATA/LEGI/Freemium_legi_global_20261108-140000.tar.gz`.
- **[V-CIRC]** : PDF officiel de la circulaire lu dans le jeu DILA `https://echanges.dila.gouv.fr/OPENDATA/CIRCULAIRES/` (identifiant `cir_NNNNN`). Le statut « en vigueur » d'une circulaire ne peut pas être garanti par ce jeu (il donne l'état au dépôt) : voir la mention de statut de chaque fiche.
- **[V-PAGE]** : page officielle ouverte et lue (URL donnée).
- **[S]** : vu seulement dans un résumé de moteur de recherche (page non ouverte). À traiter comme source secondaire.
- **[NV]** : non trouvé / non vérifié.

Toutes les citations entre guillemets « … » sont copiées des fichiers ouverts. Les coupes sont marquées […].

---

## A. Lois fondatrices et ancrages internationaux

### A.1 Loi n° 2005-102 du 11 février 2005

- **Référence** : Loi n° 2005-102 du 11 février 2005 pour l'égalité des droits et des chances, la participation et la citoyenneté des personnes handicapées. JORFTEXT000000809647. **[V-LEGI]** (état : VIGUEUR).
- **URL** : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000809647
- **Ce qu'elle établit** : définition légale du handicap ; droit à compensation ; inscription dans l'établissement de référence et scolarisation prioritairement en milieu ordinaire ; projet personnalisé de scolarisation (PPS) ; création des MDPH et de la CDAPH ; équipes de suivi de la scolarisation.

**a) Définition du handicap — CASF, art. L. 114** [V-LEGI] (LEGIARTI000006796446, en vigueur depuis le 12 février 2005, issu de l'art. 2 de la loi 2005-102, jamais modifié) :

> « Constitue un handicap, au sens de la présente loi, toute limitation d'activité ou restriction de participation à la vie en société subie dans son environnement par une personne en raison d'une altération substantielle, durable ou définitive d'une ou plusieurs fonctions physiques, sensorielles, mentales, cognitives ou psychiques, d'un polyhandicap ou d'un trouble de santé invalidant. »

URL : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006796446

**b) Droit à compensation — CASF, art. L. 114-1-1** [V-LEGI] (LEGIARTI000041721238, version en vigueur depuis le 1er octobre 2020, ordonnance n° 2020-232 du 11 mars 2020) :

> « La personne handicapée a droit à la compensation des conséquences de son handicap quels que soient l'origine et la nature de sa déficience, son âge ou son mode de vie. Cette compensation consiste à répondre à ses besoins, qu'il s'agisse de l'accueil de la petite enfance, de la scolarité, de l'enseignement, de l'éducation, de l'insertion professionnelle […] »

URL : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041721238

**c) Droit à la scolarisation, établissement de référence — code de l'éducation, art. L. 112-1** [V-LEGI] (LEGIARTI000038902196, version en vigueur depuis le 2 septembre 2019, modifiée par la loi n° 2019-791, art. 27 ; versions antérieures : 2000, puis 12 février 2005) :

> « Pour satisfaire aux obligations qui lui incombent en application des articles L. 111-1 et L. 111-2, le service public de l'éducation assure une formation scolaire, professionnelle ou supérieure aux enfants, aux adolescents et aux adultes présentant un handicap ou un trouble de la santé invalidant. Dans ses domaines de compétence, l'Etat met en place les moyens financiers et humains nécessaires à la scolarisation en milieu ordinaire des enfants, adolescents ou adultes en situation de handicap.
> Tout enfant, tout adolescent présentant un handicap ou un trouble invalidant de la santé est inscrit dans l'école ou dans l'un des établissements mentionnés à l'article L. 351-1, le plus proche de son domicile, qui constitue son établissement de référence. »

URL : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038902196

**d) MDPH — CASF, art. L. 146-3** [V-LEGI] (LEGIARTI000031728701, version en vigueur depuis le 1er janvier 2017) :

> « Afin d'offrir un accès unique aux droits et prestations […], à toutes les possibilités d'appui dans l'accès à la formation et à l'emploi et à l'orientation vers des établissements et services ainsi que de faciliter les démarches des personnes handicapées et de leur famille, il est créé dans chaque département une maison départementale des personnes handicapées. »

**e) Équipe pluridisciplinaire — CASF, art. L. 146-8** [V-LEGI] (LEGIARTI000051188561, version en vigueur depuis le 19 février 2025, loi n° 2025-138 du 17 février 2025, art. 1) :

> « Une équipe pluridisciplinaire évalue les besoins de compensation de la personne handicapée et son incapacité permanente sur la base de son projet de vie et de références définies par voie réglementaire et propose un plan personnalisé de compensation du handicap. »

**f) CDAPH — CASF, art. L. 146-9** [V-LEGI] (LEGIARTI000048598110, version en vigueur depuis le 1er janvier 2024, loi n° 2023-1196 du 18 décembre 2023) et **art. L. 241-6** [V-LEGI] (LEGIARTI000050505394, version en vigueur depuis le 17 novembre 2024, loi n° 2024-1028, art. 5) :

> L. 146-9 : « Une commission des droits et de l'autonomie des personnes handicapées prend, sur la base de l'évaluation réalisée par l'équipe pluridisciplinaire mentionnée à l'article L. 146-8, des souhaits exprimés par la personne concernée dans son projet de vie […] et du plan personnalisé de compensation […], les décisions relatives à l'ensemble des droits de cette personne […] »
>
> L. 241-6, I : « La commission des droits et de l'autonomie des personnes handicapées est compétente pour : 1° Se prononcer sur l'orientation de la personne handicapée et les mesures propres à assurer son insertion scolaire ou professionnelle et sociale. Les mesures propres à assurer son inclusion scolaire peuvent être accordées pour l'ensemble de la durée d'un cycle pédagogique au sens du code de l'éducation ; 2° Désigner les établissements, les services mentionnés à l'article L. 312-1 ou les dispositifs au sens de l'article L. 312-7-1 correspondant aux besoins de l'enfant ou de l'adolescent […] »

URL : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050505394
**Attention (récent)** : la phrase « peuvent être accordées pour l'ensemble de la durée d'un cycle pédagogique » date de la loi du 15 novembre 2024 (voir A.5).

**g) Présentation grand public officielle** [V-PAGE] — https://www.monparcourshandicap.gouv.fr/scolarite/que-signifie-lecole-pour-tous :

> « Le droit à la scolarisation de tous les enfants, sans distinction, et dans l'établissement scolaire le plus proche de leur domicile, a été proclamé par la loi du 11 février 2005 […]. Loi par laquelle ont également été créés : le projet personnalisé de scolarisation (PPS) ; les équipes de suivi de la scolarisation (ESS) ; et les maisons départementales des personnes handicapées (MDPH). »
> « Deux principes découlent de la loi […] du 11 février 2005 : l'accessibilité : un accès à tout pour tous ; la compensation : des mesures individuelles rétablissant l'égalité des droits et des chances. »

### A.2 Loi n° 2013-595 du 8 juillet 2013 — et rédaction actuelle de l'article L. 111-1

- **Référence** : LOI n° 2013-595 du 8 juillet 2013 d'orientation et de programmation pour la refondation de l'école de la République. JORFTEXT000027677984. **[V-LEGI]** (VIGUEUR). Son article 2 modifie l'art. L. 111-1 du code de l'éducation.
- **URL** : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000027677984
- **Ce qu'elle établit** : inscrit le principe d'**inclusion scolaire** à l'art. L. 111-1 ; crée le plan d'accompagnement personnalisé (art. L. 311-7) ; socle commun « de connaissances, de compétences et de culture » (art. L. 122-1-1).

**Historique vérifié de la phrase clé de l'art. L. 111-1** [V-LEGI] :

| Version (date de début) | Phrase | Texte modificateur |
|---|---|---|
| 10 juillet 2013 | « Il veille à l'inclusion scolaire de tous les enfants, sans aucune distinction. » | Loi 2013-595, art. 2 |
| 29 juillet 2019 | idem | Loi 2019-791, art. 2 (autres alinéas) |
| **2 septembre 2019** | « Il veille à la **scolarisation inclusive** de tous les enfants, sans aucune distinction. » | Loi 2019-791, art. 27 |
| 26 août 2021 (version en vigueur) | idem | Loi n° 2021-1109 du 24 août 2021, art. 58 |

**Rédaction en vigueur (1er alinéa)** [V-LEGI] (LEGIARTI000043982767, en vigueur depuis le 26 août 2021) :

> « L'éducation est la première priorité nationale. Le service public de l'éducation est conçu et organisé en fonction des élèves et des étudiants. Il contribue à l'égalité des chances et à lutter contre les inégalités sociales et territoriales en matière de réussite scolaire et éducative. Il reconnaît que tous les enfants partagent la capacité d'apprendre et de progresser. Il veille à la scolarisation inclusive de tous les enfants, sans aucune distinction. Il veille également à la mixité sociale des publics scolarisés au sein des établissements d'enseignement. Pour garantir la réussite de tous, l'école se construit avec la participation des parents, quelle que soit leur origine sociale. Elle s'enrichit et se conforte par le dialogue et la coopération entre tous les acteurs de la communauté éducative. »

URL : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043982767

**Piège à ne pas commettre** : « inclusion scolaire » est la formule de 2013 ; la formule **en vigueur depuis le 2 septembre 2019** est « scolarisation inclusive ». Beaucoup de documents (y compris la circulaire AESH de 2017) citent encore l'ancienne formule.

### A.3 Loi n° 2019-791 du 26 juillet 2019 « pour une école de la confiance »

- **Référence** : LOI n° 2019-791 du 26 juillet 2019 pour une école de la confiance. JORFTEXT000038829065. **[V-LEGI]** (VIGUEUR). **Chapitre IV : « Le renforcement de l'école inclusive »** (intitulé lu dans la base LEGI).
- **URL** : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038829065
- **Ce qu'elle établit** [V-LEGI] : son art. 25 « A créé […] Art. L351-4, Art. L452-3-1 » et « A modifié […] Art. L111-3, Art. L112-2-1, Art. L351-1, Art. L351-3, Art. L452-2, Art. L917-1 » du code de l'éducation ; son art. 27 modifie les art. L. 111-1 et L. 112-1 ; ses art. 30 et 31 modifient les art. L. 312-1 et L. 312-7-1 du CASF (dispositif intégré).

**a) PIAL — code de l'éducation, art. L. 351-3, 4e alinéa** [V-LEGI] (LEGIARTI000038902097, **version en vigueur depuis le 2 septembre 2019, inchangée au 2 décembre 2026**) :

> « Des pôles inclusifs d'accompagnement localisés sont créés dans chaque département. Ils ont pour objet la coordination des moyens d'accompagnement humain au sein des écoles et établissements scolaires de l'enseignement public et de l'enseignement privé sous contrat. Ils constituent des pôles ressources à destination de la communauté éducative ; ils associent à cet effet des professionnels de santé et les gestionnaires des établissements et services médico-sociaux mentionnés aux 2° et 3° du I de l'article L. 312-1 du code de l'action sociale et des familles. Ces dispositifs visent à mieux prendre en compte les besoins éducatifs particuliers de l'élève en situation de handicap en vue du développement de son autonomie. »

URL : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038902097

**b) Entretien de rentrée avec la famille — art. L. 351-4** [V-LEGI] (LEGIARTI000038902131, créé par la loi 2019-791, art. 25) :

> « Les parents ou les représentants légaux de l'enfant ou de l'adolescent en situation de handicap bénéficient d'un entretien avec le ou les enseignants qui en ont la charge ainsi qu'avec la personne chargée de l'aide individuelle ou mutualisée. Cet entretien a lieu préalablement à la rentrée scolaire ou, le cas échéant, au moment de la prise de fonction de la personne chargée de l'aide individuelle ou mutualisée. »

**c) AESH** : contrats de trois ans, AESH référents (art. L. 917-1, voir C.9).

**d) Circulaire d'application** : circulaire de rentrée 2019 – École inclusive, n° 2019-088 du 5-6-2019, NOR MENE1915816C **[V-CIRC]** (cir_44727). Elle institue le « service départemental École inclusive », la « cellule départementale d'écoute et de réponse » et organise les PIAL :

> « Le Pial est une nouvelle forme d'organisation, dont l'objectif est de coordonner les moyens d'accompagnement humain en fonction des besoins des élèves en situation de handicap, à l'échelle d'une circonscription, d'un EPLE ou d'un territoire déterminé regroupant des écoles et des établissements. »

**e) Synthèse officielle** [V-PAGE] (monparcourshandicap, même URL qu'en A.1 g) : « La loi pour une école de la confiance du 26 juillet 2019 a permis de consolider le système éducatif en : créant les services départementaux de l'école inclusive ; déployant les pôles inclusifs d'accompagnement localisés (PIAL) ; créant des cellules d'écoute départementales ouvertes aux familles ; et en créant le livret de parcours inclusif. »
*Réserve* : le livret de parcours inclusif n'a pas d'article dans la loi de 2019 que j'aie pu lire ; sa base juridique vérifiée est le décret n° 2021-1246 (voir B.6).

### A.4 Loi n° 2022-1574 du 16 décembre 2022 (CDI des AESH) — rappel utile

- **Référence** : LOI n° 2022-1574 du 16 décembre 2022 visant à lutter contre la précarité des accompagnants d'élèves en situation de handicap et des assistants d'éducation. JORFTEXT000046751169. **[V-LEGI]** (VIGUEUR). Version de l'art. L. 917-1 du 18 décembre 2022.
- Décret d'application : **Décret n° 2023-597 du 13 juillet 2023** modifiant le décret n° 2014-724 **[V-LEGI]** (JORFTEXT000047826414) : voir C.9.

### A.5 Textes 2023–2026 : ce qui est réellement adopté

**1) Loi n° 2024-475 du 27 mai 2024 — AESH sur la pause méridienne : ADOPTÉE, EN VIGUEUR.**
- **Référence** : LOI n° 2024-475 du 27 mai 2024 visant la prise en charge par l'Etat de l'accompagnement humain des élèves en situation de handicap durant le temps de pause méridienne. JORFTEXT000049602933. **[V-LEGI]**. Art. 1 modifie l'art. L. 211-8 ; art. 2 modifie l'art. L. 917-1 ; art. 3 : « La présente loi entre en vigueur à la rentrée scolaire 2024. »
- **Citations** [V-LEGI] : art. L. 211-8, 8° (LEGIARTI000049603716, en vigueur depuis le 2 septembre 2024) : l'État a la charge « 8° De la rémunération du personnel affecté à l'accompagnement des élèves en situation de handicap durant le temps scolaire et le temps de pause méridienne. » ; art. L. 917-1 : « Les accompagnants des élèves en situation de handicap sont rémunérés par l'Etat durant le temps scolaire et le temps de pause méridienne. »
- **Décret d'application** : **Décret n° 2025-137 du 14 février 2025** relatif à l'intervention des accompagnants des élèves en situation de handicap sur la pause méridienne (JORFTEXT000051171101) **[V-LEGI]**, qui modifie l'art. 1 du décret n° 2014-724 (version en vigueur depuis le 17 février 2025) : « Lorsqu'ils exercent pendant le temps de pause méridienne, les accompagnants des élèves en situation de handicap se conforment aux consignes du responsable du service de restauration ou des activités périscolaires ayant pour objet la sécurité des élèves et le bon fonctionnement du service. Celles-ci ne peuvent avoir pour objet de les investir d'une autre mission que celle de l'accompagnement des élèves en situation de handicap désignés par les services de l'Etat. »
- URL : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000049602933 ; https://www.legifrance.gouv.fr/loda/id/JORFTEXT000051171101

**2) Loi n° 2024-1028 du 15 novembre 2024 — troubles du neuro-développement : ADOPTÉE, EN VIGUEUR.**
- **Référence** : LOI n° 2024-1028 du 15 novembre 2024 visant à améliorer le repérage et l'accompagnement des personnes présentant des troubles du neuro-développement et à favoriser le répit des proches aidants. JORFTEXT000050500482. **[V-LEGI]**.
- **Art. 1 (non codifié, VIGUEUR)** : « Au plus tard à la rentrée scolaire 2027, sont créés : 1° Dans chaque circonscription académique de l'hexagone et dans chaque académie d'outre-mer, au moins un dispositif consacré à la scolarisation en milieu ordinaire des élèves de l'enseignement primaire présentant un trouble du neuro-développement, avec l'appui des personnels des établissements et des services mentionnés au 2° du I de l'article L. 312-1 du code de l'action sociale et des familles ; 2° Dans chaque département, au moins un dispositif consacré à la scolarisation en milieu ordinaire des élèves de l'enseignement secondaire présentant un tel trouble, avec l'appui des mêmes personnels. »
- **Art. 2** → art. L. 112-2 du code de l'éducation, dernier alinéa (LEGIARTI000050505269, en vigueur depuis le 17 novembre 2024) : « Le service public de l'éducation veille à ce qu'il existe dans chaque établissement un ou plusieurs relais ou référents pour l'accueil des enfants présentant un trouble du neuro-développement, afin d'assurer une meilleure inclusion en milieu ordinaire. »
- **Art. 3** → art. L. 112-5 (LEGIARTI000050505273) : formation des personnels « concernant l'accueil et l'éducation des élèves et étudiants en situation de handicap, notamment de ceux qui présentent un trouble du neuro-développement ».
- **Art. 5** → CASF art. L. 241-6 : mesures d'inclusion scolaire accordables « pour l'ensemble de la durée d'un cycle pédagogique ».
- URL : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000050500482

**3) Pôles d'appui à la scolarité (PAS) : PAS DE BASE LÉGISLATIVE au 3 décembre 2026 ; déploiement par circulaires.**
- L'art. L. 351-3 du code de l'éducation est toujours dans sa rédaction de 2019 (PIAL) **[V-LEGI]**.
- **Proposition de loi « visant à renforcer le parcours inclusif des enfants à besoins éducatifs particuliers »** (déposée le 15 octobre 2024 sous le titre « … des élèves en situation de handicap », n° 439, Mme Julie Delpech) — **NON ADOPTÉE DÉFINITIVEMENT, NON PROMULGUÉE**. Étapes lues sur les dossiers législatifs **[V-PAGE]** :
  - AN 1re lecture : T.A. n° 105, 5 mai 2025 (procédure accélérée engagée le 5 mai 2025) ; Sénat 1re lecture : T.A. n° 150, 19 juin 2025 ; CMP : **désaccord**, rapport du 1er juillet 2025 ; AN nouvelle lecture : T.A. n° 281, **11 mai 2026** ; **texte n° 608 (2025-2026) transmis au Sénat le 12 mai 2026 — aucune étape ultérieure** sur la page du Sénat « mise à jour le 19 novembre 2026 ».
  - URL : https://www.senat.fr/dossier-legislatif/ppl24-571.html ; https://www.assemblee-nationale.fr/dyn/17/dossiers/renforcer_parcours_inclusif_eleves_handicap ; texte transmis : https://www.senat.fr/leg/ppl25-608.html
  - Dans le texte adopté par l'AN le 11 mai 2026, l'article sur les PAS est **supprimé** : « Article 3 bis B (Supprimé) » [V-PAGE, texte n° 608].
- **Rapport AN n° 2751 (6 mai 2026)** **[V-PAGE]** — https://www.assemblee-nationale.fr/dyn/17/rapports/cion-cedu/l17b2751_rapport-fond (contenu : https://www.assemblee-nationale.fr/dyn/docs/RAPPANR5L17B2751.raw) :
  > « La transformation des Pial en pôles d'appui à la scolarité (PAS) a été actée lors de la conférence nationale du handicap du 26 avril 2023 […]. Une phase d'expérimentation a été engagée à la rentrée 2024, sur le fondement de la circulaire interministérielle du 3 juillet 2024 dans quatre départements préfigurateurs (Aisne, Côte-d'Or, Eure-et-Loir et Var), avec le déploiement de 100 PAS. »
  > (rapporteure, en commission) « […] le déploiement des PAS à l'échelle nationale, engagé depuis septembre 2025, repose actuellement uniquement sur une circulaire. »
  > « La commission des affaires culturelles et de l'éducation a adopté, contre l'avis de la rapporteure, six amendements identiques de suppression […] » (de l'article 3 bis B).
  > CMP : « Tenue le 1er juillet 2025, celle-ci a échoué à s'entendre sur un texte, en raison de la disposition, introduite par un amendement gouvernemental […], relative aux pôles d'appui à la scolarité (PAS). »
  - Circulaires citées par ce rapport (notes 52 et 57) : « Circulaire interministérielle MENE2416076C du 3 juillet 2024 sur le déploiement des pôles d'appui à la scolarité (PAS) préfigurateurs » ; « Circulaire interministérielle MENE2520651C du 1er septembre 2025 relative au déploiement des pôles d'appui à la scolarité (PAS) ». Textes des circulaires eux-mêmes : **non ouverts** (BO inaccessible) ; URL BO vues en résultat de recherche [S] : https://www.education.gouv.fr/bo/2024/Hebdo27/MENE2416076C et https://www.education.gouv.fr/bo/2025/Hebdo33/MENE2520651C
- **Étude CNSA « mise en œuvre des pôles d'appui à la scolarité », décembre 2025** **[V-PAGE]** — https://www.cnsa.fr/sites/default/files/2026-06/PUB_Rapport-PAS-VF.pdf : « Après une phase de préfiguration de 100 PAS dans quatre départements (Aisne, Côte-d'Or, Eure-et-Loir et Var), le déploiement du dispositif poursuit un objectif de 489 PAS à la rentrée 2025 et de généralisation des PAS à la rentrée 2027. »
- **Définition grand public** [V-PAGE] (monparcourshandicap, URL A.1 g) : « Généralement installé dans une école ou un établissement scolaire, le pôle d'appui à la scolarité (PAS) est constitué d'un binôme associant : un enseignant-coordonnateur relevant de l'Éducation nationale ; et un éducateur relevant du secteur médicosocial. […] Ils apportent dans des délais courts une réponse de premier niveau, qu'elle soit de nature pédagogique, éducative ou médico-sociale, en mobilisant les ressources disponibles et sans attendre une éventuelle reconnaissance de handicap. […] Les pôles d'appui à la scolarisation sont en cours de généralisation en France, jusqu'à la rentrée scolaire 2027. »
- **Censure de 2023** [S] : la création des PAS figurait à l'article 53 du PLF 2024 (devenu art. 233 de la loi de finances pour 2024), censuré comme cavalier budgétaire par le Conseil constitutionnel, décision n° 2023-862 DC du 28 décembre 2023. Décision non ouverte.

**4) Conférence nationale du handicap (CNH) du 26 avril 2023 / « acte 2 de l'école inclusive »** : ce sont des **annonces**, pas un texte normatif. La date du 26 avril 2023 et le lien avec les PAS sont vérifiés par le rapport AN n° 2751 [V-PAGE]. Le contenu détaillé des mesures (« douze mesures ») : [S] seulement. L'expression « acte 2 / acte II de l'école inclusive » : [S] (titre d'un rapport IGÉSR vu en résultat de recherche) ; **aucun texte législatif ou réglementaire portant ce nom n'a été trouvé** dans la base LEGI.

**5) Statut des AESH** : pas de corps de fonctionnaires. Les AESH restent des agents contractuels de l'État (art. L. 917-1 [V-LEGI], voir C.9). [S] : un refus gouvernemental (janvier 2026) d'une proposition de loi créant un statut, et un rapport IGAS-IGÉSR 2026 sur les AESH, n'ont été vus qu'en résultats de recherche.

### A.6 Déclaration de Salamanque (1994)

- **Référence** : Déclaration de Salamanque et cadre d'action pour l'éducation et les besoins éducatifs spéciaux, Conférence mondiale sur l'éducation et les besoins éducatifs spéciaux, Salamanque, 7-10 juin 1994 (UNESCO / Gouvernement espagnol). Texte non contraignant.
- **Statut de vérification** : **[S]** uniquement. `unesdoc.unesco.org` refuse l'accès (Cloudflare). Le résumé de recherche indique : conférence du 7 au 10 juin 1994, « 92 gouvernements et 25 organisations internationales », principe selon lequel les personnes ayant des besoins éducatifs spéciaux doivent pouvoir accéder aux écoles ordinaires ; la version française parle d'« écoles intégratrices ». URL vue (non ouverte) : https://webarchive.unesco.org/web/20170516212406/http://unesdoc.unesco.org/images/0009/000984/098427Fo.pdf
- **Aucune citation verbatim vérifiée** : ne pas afficher de citation de Salamanque dans l'outil sans l'avoir contrôlée sur le PDF UNESCO.

### A.7 Convention des Nations unies relative aux droits des personnes handicapées (CDPH)

- **Référence** : Convention relative aux droits des personnes handicapées, adoptée par l'Assemblée générale des Nations unies le 13 décembre 2006, ouverte à la signature à New York le 30 mars 2007.
- **Vérifié** [V-PAGE] — rapport du Sénat n° 163 (2009-2010) sur le projet de loi autorisant la ratification, https://www.senat.fr/rap/l09-163/l09-1631.pdf : « La convention et le protocole facultatif sont approuvés par consensus par l'Assemblée générale des Nations unies le 13 décembre 2006. Ceux-ci sont ouverts à la signature au siège de l'Organisation des Nations unies à New York le 30 mars 2007. Le jour même, la convention réunit 82 signataires, dont la France. »
- **Ratification par la France en 2010** [V-PAGE] (monparcourshandicap, URL A.1 g) : « […] Convention internationale relative aux droits des personnes handicapées de l'ONU de 2006 ratifiée par la France en 2010. » Date précise du 18 février 2010 : [S] seulement.
- **Article 24 (éducation)** : **texte non vérifié [NV]** (ohchr.org inaccessible ; le décret de publication n'est pas dans la base LEGI). Ne pas citer l'article 24 verbatim sans contrôle.

---

## B. Plans et documents pour les élèves

Vue d'ensemble officielle [V-PAGE] — https://www.monparcourshandicap.gouv.fr/scolarite/ppre-pai-pap-pps-en-quoi-consistent-les-differentes-possibilites-dappui-la-scolarisation :
> « En dehors du PPS qui ne peut être mis en place que si votre enfant est reconnu en situation de handicap par la maison départementale des personnes handicapées (MDPH) et après décision de la commission des droits et de l'autonomie des personnes handicapées (CDAPH), il existe d'autres possibilités d'appui à la scolarisation. Ils peuvent être mis en place par l'établissement scolaire […] »

### B.1 PPS — projet personnalisé de scolarisation

- **Pour qui** : élèves en situation de handicap (reconnaissance MDPH), y compris en établissement médico-social.
- **Qui décide / élabore** : demande de la famille (ou de l'élève majeur) à la MDPH ; **élaboré par l'équipe pluridisciplinaire d'évaluation** de la MDPH ; **la CDAPH décide** (orientation, aide humaine, matériel, maintien en maternelle) ; mise en œuvre sous la responsabilité du directeur d'école / chef d'établissement ; suivi par l'enseignant référent et l'ESS.
- **Textes** [V-LEGI] : code de l'éducation, art. L. 112-2 (LEGIARTI000050505269) ; art. D. 351-5 (LEGIARTI000029892021), D. 351-6 (LEGIARTI000029892029), D. 351-7 (LEGIARTI000029892043), versions en vigueur depuis le 13 décembre 2014 (décret n° 2014-1485 du 11 décembre 2014).
- **Citations** :
  > L. 112-2 : « En fonction des résultats de l'évaluation, il est proposé à chaque enfant, adolescent ou adulte en situation de handicap, ainsi qu'à sa famille, un parcours de formation qui fait l'objet d'un projet personnalisé de scolarisation assorti des ajustements nécessaires en favorisant, chaque fois que possible, la formation en milieu scolaire ordinaire. Le projet personnalisé de scolarisation constitue un élément du plan de compensation visé à l'article L. 146-8 du code de l'action sociale et des familles. »
  > D. 351-5 : « Un projet personnalisé de scolarisation définit et coordonne les modalités de déroulement de la scolarité et les actions pédagogiques, psychologiques, éducatives, sociales, médicales et paramédicales répondant aux besoins particuliers des élèves présentant un handicap. »
  > D. 351-6 : « L'équipe pluridisciplinaire, mentionnée à l'article L. 146-8 du code de l'action sociale et des familles, élabore le projet personnalisé de scolarisation, à la demande de l'élève handicapé majeur, ou, s'il est mineur, de ses parents ou de son représentant légal […] »
  > D. 351-7 : « 1° La commission des droits et de l'autonomie des personnes handicapées se prononce sur l'orientation propre à assurer la scolarisation de l'élève handicapé […] : a) Soit en milieu scolaire ordinaire, y compris au sein des dispositifs collectifs de scolarisation et des enseignements adaptés ; b) Soit au sein des unités d'enseignement définies à l'article D. 351-17 ; c) Soit à temps partagé entre l'unité d'enseignement et l'établissement scolaire ; 2° Elle se prononce sur l'attribution d'une aide humaine conformément aux dispositions de l'article L. 351-3 ; 3° Elle se prononce sur un maintien à l'école maternelle ; 4° Elle se prononce sur les mesures de compensation […], notamment sur l'attribution d'un matériel pédagogique adapté […] »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029892021 ; fiche officielle [V-PAGE] : https://www.service-public.gouv.fr/particuliers/vosdroits/F33865 (« Vérifié le 27 mars 2026 ») : « Le PPS est mis à jour au minimum à chaque changement de cycle scolaire […] ou d'orientation scolaire. » ; délai de 4 mois avant que le DASEN informe la MDPH en cas d'absence de réponse de la famille.
- **Circulaire associée** : circulaire n° 2016-117 du 8 août 2016 (parcours de formation des élèves en situation de handicap dans les établissements scolaires) — **citée** par monparcourshandicap et par l'annexe du décret n° 2021-1246 [V-PAGE/V-LEGI pour l'existence], **texte non ouvert** (absent du jeu DILA).
- **Statut** : en vigueur.

### B.2 GEVA-Sco

- **Référence** : Arrêté du 6 février 2015 relatif au document de recueil d'informations mentionné à l'article D. 351-10 du code de l'éducation, intitulé « guide d'évaluation des besoins de compensation en matière de scolarisation » (GEVA-Sco). JORFTEXT000030218472. **[V-LEGI]** (VIGUEUR).
- **Ce qu'il établit** : document réglementaire d'échange entre l'école et la MDPH ; « GEVA-Sco première demande » renseigné par l'**équipe éducative** ; « GEVA-Sco réexamen » renseigné lors de l'**ESS**.
- **Citation** (art. 1) : « Lorsqu'un élève majeur, ou, s'il est mineur, ses responsables légaux, a saisi la maison départementale des personnes handicapées d'une première demande d'élaboration d'un projet personnalisé de scolarisation, les informations relatives à sa situation scolaire peuvent être recueillies au moyen du document intitulé « guide d'évaluation des besoins de compensation en matière de scolarisation » (GEVA-Sco première demande) annexé au présent arrêté. A la demande de l'élève handicapé majeur ou, s'il est mineur, de ses responsables légaux, ce document est renseigné par l'équipe éducative. »
- **URL** : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000030218472 (lien donné par service-public F33865) ; explication officielle [V-PAGE] : https://www.monparcourshandicap.gouv.fr/scolarite/quest-ce-que-le-geva-sco (« Renseigné par l'équipe pédagogique de l'école ou de l'établissement, le Geva-Sco constitue un outil de communication central entre l'établissement scolaire de votre enfant et la MDPH. »)
- **Statut** : en vigueur. L'arrêté du même jour fixant le modèle de document du PPS n'a pas été retrouvé dans mon extraction [NV].

### B.3 PAP — plan d'accompagnement personnalisé

- **Pour qui** : élèves dont les difficultés scolaires durables résultent d'un **trouble des apprentissages**, sans recours à la MDPH.
- **Qui décide / élabore** : proposition du conseil des maîtres / conseil de classe ou demande de la famille ; **avis du médecin de l'éducation nationale** ; élaboré par le directeur / chef d'établissement avec l'équipe ; mis en œuvre par les enseignants (professeur principal coordonnateur dans le 2nd degré).
- **Textes** : code de l'éducation, art. L. 311-7 [V-LEGI] (LEGIARTI000027682785, en vigueur depuis le 10 juillet 2013) ; art. D. 311-13 [V-LEGI] (LEGIARTI000029781253, créé par le décret n° 2014-1377 du 18 novembre 2014) ; circulaire n° 2015-016 du 22-1-2015, NOR MENE1501296C **[V-CIRC]** (cir_39194).
- **Citations** :
  > D. 311-13 : « Les élèves dont les difficultés scolaires résultent d'un trouble des apprentissages peuvent bénéficier d'un plan d'accompagnement personnalisé prévu à l'article L. 311-7, après avis du médecin de l'éducation nationale. Il se substitue à un éventuel programme personnalisé de réussite éducative. Le plan d'accompagnement personnalisé définit les mesures pédagogiques qui permettent à l'élève de suivre les enseignements prévus au programme correspondant au cycle dans lequel il est scolarisé. Il est révisé tous les ans. »
  > Circulaire 2015-016 : « Il n'est pas une réponse aux besoins des élèves qui nécessitent une décision de la commission des droits et de l'autonomie des personnes handicapées notamment pour une aide humaine, l'attribution d'un matériel pédagogique adapté, une dispense d'enseignement ou un maintien en maternelle. » — « Le plan d'accompagnement personnalisé ne constitue pas pour les familles un préalable nécessaire à la saisine de la MDPH. »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029781253 ; PDF DILA : `pdf/2015/02/cir_39194.pdf` (archives https://echanges.dila.gouv.fr/OPENDATA/CIRCULAIRES/FLUX/2015/) ; fiche [V-PAGE] : https://www.monparcourshandicap.gouv.fr/scolarite/quest-ce-que-le-pap-plan-daccompagnement-personnalise
- **Statut** : art. D. 311-13 en vigueur, inchangé depuis 2014. Circulaire 2015-016 : état « V » (valide) dans le jeu DILA ; toujours citée comme référence par monparcourshandicap et par l'annexe du décret LPI de 2021.

### B.4 PPRE — programme personnalisé de réussite éducative

- **Pour qui** : élève qui « risque de ne pas maîtriser » les connaissances et compétences attendues en fin de cycle. Pas de condition de handicap ni de trouble.
- **Qui décide / élabore** : directeur d'école / chef d'établissement, à l'initiative de l'équipe pédagogique ; parents associés.
- **Textes** [V-LEGI] : art. L. 311-3-1 (LEGIARTI000027682781, en vigueur depuis le 10 juillet 2013) ; art. D. 311-12 (LEGIARTI000049289634, **version en vigueur depuis le 18 mars 2024**, décret n° 2024-228 du 16 mars 2024, art. 1).
- **Citations** :
  > L. 311-3-1 : « A tout moment de la scolarité obligatoire, lorsqu'il apparaît qu'un élève risque de ne pas maîtriser les connaissances et les compétences indispensables à la fin d'un cycle, le directeur d'école ou le chef d'établissement met en place, dans des conditions fixées par le ministre chargé de l'éducation nationale, des dispositifs d'aide qui peuvent prendre la forme d'un programme personnalisé de réussite éducative. »
  > D. 311-12 : « Le programme personnalisé de réussite éducative, prévu à l'article L. 311-3-1, permet de coordonner les actions mises en œuvre lorsqu'il apparaît qu'un élève risque de ne pas maîtriser certaines connaissances et compétences attendues à la fin d'un cycle. Il implique des pratiques pédagogiques diversifiées et différenciées, d'une durée ajustable, suivant une progression accordée à celle de l'élève. […] le programme de réussite éducative peut également inclure la participation à des stages de réussite organisés lors des vacances scolaires dans la limite de trois semaines par an. »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049289634 ; fiche [V-PAGE] : https://www.monparcourshandicap.gouv.fr/scolarite/quest-ce-que-le-ppre-programme-personnalise-de-reussite-educative-0 (« Sa mise en œuvre est obligatoire en cas de redoublement. »)
- **Statut** : en vigueur ; **D. 311-12 modifié en mars 2024** (ajout des stages de réussite).

### B.5 PAI — projet d'accueil individualisé

- **Pour qui** : élèves atteints de troubles de la santé évoluant sur une longue période (pathologie chronique, allergie, intolérance alimentaire…), nécessitant un aménagement sans passer par le PPS.
- **Qui décide / élabore** : élaboré par le directeur d'école / chef d'établissement, à la demande ou avec l'accord de la famille, **avec le concours du médecin de l'éducation nationale** (ou de PMI).
- **Textes** : art. D. 351-9 [V-LEGI] (LEGIARTI000046183473, **version en vigueur depuis le 15 août 2022**, décret n° 2022-1155 du 12 août 2022) ; circulaire du 10 février 2021 relative aux PAI, NOR MENE2104832C — **citée** par service-public et monparcourshandicap [V-PAGE], **texte non ouvert** (URL BO donnée par service-public : https://www.education.gouv.fr/bo/21/Hebdo9/MENE2104832C.htm).
- **Citation** (D. 351-9) : « Lorsque la scolarité d'un élève, notamment en raison d'un trouble de la santé invalidant, nécessite un aménagement sans qu'il soit nécessaire de recourir aux dispositions prévues par les articles D. 351-5 à D. 351-7, un projet d'accueil individualisé est élaboré avec le concours du médecin de l'éducation nationale ou, pour les élèves relevant de l'enseignement agricole, d'un médecin désigné par l'autorité académique compétente, ou du médecin du service de protection maternelle et infantile, à la demande de la famille, ou en accord et avec la participation de celle-ci, par le directeur d'école ou le chef d'établissement. »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046183473 ; fiche [V-PAGE] : https://www.service-public.gouv.fr/particuliers/vosdroits/F21392 (« Vérifié le 01 décembre 2026 »).
- **Statut** : en vigueur. La circulaire n° 2003-135 du 8 septembre 2003 est encore celle que mentionne l'annexe du décret LPI de 2021 ; la circulaire de référence indiquée par service-public est celle du 10 février 2021 (remplacement de 2003 par 2021 : non vérifié sur le texte).

### B.6 LPI — livret de parcours inclusif

- **Référence** : Décret n° 2021-1246 du 29 septembre 2021 relatif au traitement de données à caractère personnel dénommé « Livret de parcours inclusif » (LPI). JORFTEXT000044125813. **[V-LEGI]** (VIGUEUR, art. en vigueur depuis le 1er octobre 2021) ; arrêté du 30 septembre 2021 précisant la liste des données traitées (JORFTEXT000044167586) [V-LEGI].
- **Ce qu'il établit** : application numérique nationale (responsable : ministre de l'éducation nationale) regroupant PPRE, PAI, PAP, GEVA-Sco, PPS et document de mise en œuvre du PPS.
- **Citations** :
  > Art. 2 : « Le traitement mentionné à l'article 1er a pour finalité d'améliorer la prise en charge des élèves à besoins éducatifs particuliers pour lesquels sont envisagés ou mis en œuvre un ou plusieurs des dispositifs mentionnés à l'annexe au présent décret, afin de leur proposer une réponse pédagogique adaptée à la situation de chacun. »
  > Annexe : « DISPOSITIFS DE L'ÉCOLE INCLUSIVE INCLUS DANS LE PÉRIMÈTRE DE L'APPLICATION LIVRET DE PARCOURS INCLUSIF (LPI) - le programme personnalisé de réussite éducative (PPRE) défini à l'article D. 311-12 du code de l'éducation ; - le projet d'accueil individualisé (PAI) défini dans la circulaire n° 2003-135 du 8 septembre 2003 ; - le plan d'accompagnement personnalisé (PAP) défini dans la circulaire n° 2015-016 du 22 janvier 2015 ; - le guide d'évaluation des besoins de compensation en matière de scolarisation (GEVA-Sco) défini dans l'arrêté du 6 février 2015 ; - le projet personnalisé de scolarisation (PPS) défini à l'article D. 351-5 du code de l'éducation ; - le document de mise en œuvre du PPS proposé en annexe de la circulaire n° 2016-117 du 8 août 2016. »
- **URL** : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000044125813
- **Statut** : en vigueur. **Pas encore de base législative** : l'article 1er de la proposition de loi « parcours inclusif » (inscription du LPI à l'art. L. 112-2) est toujours en navette (voir A.5, 3).

### B.7 ESS — équipe de suivi de la scolarisation

- **Textes** [V-LEGI] : art. L. 112-2-1 (LEGIARTI000038902120, en vigueur depuis le 2 septembre 2019) ; art. D. 351-10 (LEGIARTI000029892066, en vigueur depuis le 13 décembre 2014).
- **Citations** :
  > L. 112-2-1 : « Des équipes de suivi de la scolarisation sont créées dans chaque département. Elles assurent le suivi des décisions de la commission des droits et de l'autonomie des personnes handicapées […] et l'accompagnement des familles. Ces équipes comprennent l'ensemble des personnes qui concourent à la mise en oeuvre du projet personnalisé de scolarisation et en particulier le ou les enseignants qui ont en charge l'enfant ou l'adolescent ainsi que les personnes chargées de l'aide individuelle ou mutualisée […]. Le représentant de la collectivité territoriale compétente peut y être associé. »
  > D. 351-10 : « L'équipe de suivi de la scolarisation […], comprenant nécessairement l'élève, ou ses parents, ou son représentant légal ainsi que l'enseignant référent de l'élève, défini à l'article D. 351-12, facilite la mise en œuvre du projet personnalisé de scolarisation et assure son suivi pour chaque élève handicapé. Elle procède, au moins une fois par an, à l'évaluation de ce projet et de sa mise en œuvre sous la forme d'un document défini par arrêté […]. Ce document est adressé par l'enseignant référent à la maison départementale des personnes handicapées […] »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029892066
- **À ne pas confondre** : l'**équipe éducative** (qui renseigne le GEVA-Sco première demande) et l'**ESS** (réunie par l'enseignant référent, une fois le PPS existant).

### B.8 Enseignant référent (ERSEH)

- **Textes** [V-LEGI] : art. D. 351-12 (LEGIARTI000036637018, version en vigueur depuis le 24 février 2018) ; art. D. 351-13 ; Arrêté du 17 août 2006 relatif aux enseignants référents et à leurs secteurs d'intervention (JORFTEXT000000788369, VIGUEUR).
- **Citations** :
  > D. 351-12 : l'enseignant spécialisé « exerce les fonctions de référent auprès de chacun des élèves handicapés du département afin d'assurer, sur l'ensemble du parcours de formation, la permanence des relations avec l'élève, ses parents ou son représentant légal, s'il est mineur. Cet enseignant est chargé de réunir l'équipe de suivi de la scolarisation pour chacun des élèves handicapés dont il est le référent. Il favorise la continuité et la cohérence de la mise en oeuvre du projet personnalisé de scolarisation. »
  > Arrêté du 17 août 2006, art. 2 : « L'enseignant référent est, au sein de l'éducation nationale, l'acteur central des actions conduites en direction des élèves handicapés. Il est l'interlocuteur privilégié des parents ou des représentants légaux de chaque élève handicapé […] » ; art. 3 : « Il assure un lien permanent avec l'équipe pluridisciplinaire prévue par l'article L. 146-8 du code de l'action sociale et des familles, dont il est le correspondant privilégié. »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000036637018 ; https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000788369
- **Statut** : en vigueur. Les textes disent encore « CAPA-SH / 2CA-SH » (D. 351-12 et arrêté de 2006 n'ont pas été réécrits avec le mot CAPPEI).

---

## C. Structures et dispositifs

### C.1 ULIS — unités localisées pour l'inclusion scolaire

- **Référence** : circulaire n° 2015-129 du 21-8-2015, NOR MENE1504950C, « Scolarisation des élèves en situation de handicap – Unités localisées pour l'inclusion scolaire (Ulis), dispositifs pour la scolarisation des élèves en situation de handicap dans le premier et le second degrés ». **[V-CIRC]** (cir_39970, déposée le 27 août 2015).
- **Ce qu'elle établit** : remplace les CLIS par les « Ulis école » ; l'Ulis est un **dispositif** (non une classe) ; orientation par la CDAPH ; l'élève appartient à sa classe de référence ; coordonnateur = enseignant spécialisé ; effectifs.
- **Citations** :
  > « À compter du 1er septembre 2015, qu'ils soient situés dans une école, un collège ou un lycée, les dispositifs de scolarisation des établissements scolaires destinés aux élèves en situation de handicap sont dénommés unités localisées pour l'inclusion scolaire (Ulis). […] Les Ulis, dispositifs ouverts, constituent une des modalités de mise en œuvre de l'accessibilité pédagogique. »
  > « Les élèves bénéficiant de l'Ulis sont des élèves à part entière de l'établissement scolaire, leur classe de référence est la classe ou la division correspondant approximativement à leur classe d'âge, conformément à leur projet personnalisé de scolarisation (PPS). Ils bénéficient de temps de regroupement autant que de besoin. »
  > « L'effectif des Ulis école […] est limité à 12 élèves. » — « Le nombre d'élèves qui bénéficient du dispositif au titre d'une Ulis collège ou lycée ne dépasse pas dix. »
  > Troubles pris en compte : TFC, TSLA, TED (dont l'autisme), TFM, TFA, TFV, TMA — « Ces dénominations ne constituent pas, pour les Ulis, une nomenclature administrative. »
- **URL** : PDF DILA `pdf/2015/08/cir_39970.pdf` (archives https://echanges.dila.gouv.fr/OPENDATA/CIRCULAIRES/FLUX/2015/) ; BO (non ouvert) : https://www.education.gouv.fr/bo/15/Hebdo31/MENE1504950C.htm ; fiche [V-PAGE] : https://www.monparcourshandicap.gouv.fr/scolarite/quest-ce-quune-ulis-unite-localisee-pour-linclusion-scolaire
- **Statut** : elle « abroge et remplace la circulaire n° 2009-087 du 17 juillet 2009 » et abroge la circulaire n° 2010-088 du 18 juin 2010 « à l'exception du point 4.3 ». Toujours citée comme texte de référence par monparcourshandicap (fin 2026). **Aucune circulaire nationale de remplacement trouvée** ; un fichier syndical intitulé « circulaire Ulis 2025 » est apparu en recherche [S], nature et portée non vérifiées → voir « Non vérifié ».

### C.2 SEGPA

- **Références** : code de l'éducation, art. L. 332-4 [V-LEGI] (LEGIARTI000045293806, version en vigueur depuis le 4 mars 2022) et art. D. 332-7 [V-LEGI] (LEGIARTI000038348668, version en vigueur depuis le 24 mars 2019) ; circulaire n° 2015-176 du 28-10-2015, NOR MENE1525057C **[V-CIRC]** (cir_40164) ; arrêté du 21 octobre 2015 relatif aux classes des SEGPA (cité par service-public, non ouvert).
- **Citations** :
  > L. 332-4 : « Dans les collèges, des aménagements particuliers et des actions de soutien sont prévus au profit des élèves qui éprouvent des difficultés. Lorsque celles-ci sont graves et permanentes, les élèves reçoivent un enseignement adapté. »
  > D. 332-7 : « Des enseignements adaptés sont organisés dans le cadre de sections d'enseignement général et professionnel adapté, pour la formation des élèves qui connaissent des difficultés scolaires graves et durables. Les élèves y sont admis sur décision du directeur académique des services de l'éducation nationale agissant sur délégation du recteur d'académie, après accord des parents ou du représentant légal et avis d'une commission départementale créée à cet effet […] »
  > Circulaire 2015-176, 1.1 : « La Segpa accueille des élèves présentant des difficultés scolaires graves et persistantes auxquelles n'ont pu remédier les actions de prévention, d'aide et de soutien. […] La Segpa n'a pas vocation à accueillir des élèves au seul titre de troubles du comportement ou de difficultés directement liées à la compréhension de la langue française. »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038348668 ; PDF DILA `pdf/2015/10/cir_40164.pdf` ; fiche [V-PAGE] : https://www.service-public.gouv.fr/particuliers/vosdroits/F32752
- **Statut** : la circulaire 2015-176 abroge les circulaires n° 2006-139 et n° 2009-060 ; application « à compter de la rentrée 2016 ». Aucune circulaire de remplacement trouvée.
- **Nuance de vocabulaire** : la loi dit « graves et permanentes », le décret « graves et durables », la circulaire « graves et persistantes ».

### C.3 EREA / LEA

- **Référence** : circulaire n° 2017-076 du 24-4-2017, NOR MENE1711904C, « Les établissements régionaux d'enseignement adapté ». **[V-CIRC]** (cir_42107).
- **Citation** : « Les établissements régionaux d'enseignement adapté (Erea) et lycées d'enseignement adapté (LEA) sont des établissements publics locaux d'enseignement (EPLE) qui accueillent des élèves en grande difficulté scolaire et/ou sociale ou rencontrant des difficultés liées à une situation de handicap. »
- **URL** : PDF DILA `pdf/2017/04/cir_42107.pdf` ; ancienne URL citée par service-public F14953 : http://circulaires.legifrance.gouv.fr/pdf/2017/04/cir_42107.pdf (non ouverte).
- **Statut** : citée comme référence par service-public et monparcourshandicap (fin 2026).

### C.4 CDOEA

- **Références** [V-LEGI] : art. D. 332-7 (ci-dessus) ; Arrêté du 7 décembre 2005 relatif à la composition et au fonctionnement de la commission départementale d'orientation vers les enseignements adaptés du second degré (JORFTEXT000000609933, VIGUEUR).
- **Citation** (arrêté, art. 2) : « La commission examine les dossiers des élèves pour lesquels une proposition d'orientation vers des enseignements adaptés (SEGPA ou EREA) a été transmise par l'école ou l'établissement scolaire ou une demande d'admission formulée par leurs parents ou leur représentant légal, à l'exclusion des élèves qui ont fait l'objet d'une décision de la commission mentionnée à l'article L. 146-9 du code de l'action sociale et des familles. »
- **À retenir** : la CDOEA rend un **avis** ; la décision d'admission est prise par le DASEN, avec accord des parents (D. 332-7). Pour un élève en situation de handicap, c'est la CDAPH qui oriente.
- **URL** : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000609933

### C.5 RASED

- **Référence** : circulaire n° 2014-107 du 18-8-2014, NOR MENE1418316C, « Fonctionnement des réseaux d'aides spécialisées aux élèves en difficulté (Rased) et missions des personnels qui y exercent ». **[V-CIRC]** (cir_38668, déposée le 28 août 2014).
- **Ce qu'elle établit** : le RASED est une composante du « pôle ressource de la circonscription » piloté par l'IEN ; trois types de personnels.
- **Citation** : « - l'enseignant spécialisé chargé de l'aide à dominante pédagogique (maître E) ; - l'enseignant spécialisé chargé de l'aide à dominante rééducative (maître G) ; - le psychologue scolaire. » — « La présente circulaire abroge et remplace la circulaire n° 2009-088 du 17 juillet […] »
- **URL** : https://echanges.dila.gouv.fr/OPENDATA/CIRCULAIRES/pdf/2014_pdf.tar.gz (fichier `cir_38668.pdf`) ; présentation [V-PAGE] : https://www.monparcourshandicap.gouv.fr/scolarite/quels-professionnels-de-lenseignement-accompagnent-tous-les-eleves (« Ce réseau ne s'adresse pas spécifiquement aux élèves en situation de handicap. »)
- **Statut** : aucune circulaire de remplacement trouvée. Le texte parle de « maître E / maître G / psychologue scolaire » (vocabulaire antérieur au CAPPEI et au corps des psychologues de l'éducation nationale).

### C.6 Unités d'enseignement (UE) en ESMS et unités d'enseignement externalisées (UEE)

- **Références** [V-LEGI] : code de l'éducation, art. D. 351-17 (LEGIARTI000006527299, en vigueur depuis le 24 mai 2006) et D. 351-18 (LEGIARTI000025164719) ; Arrêté du 2 avril 2009 précisant les modalités de création et d'organisation d'unités d'enseignement dans les établissements et services médico-sociaux ou de santé (JORFTEXT000020492265, VIGUEUR) ; Décret n° 2009-378 du 2 avril 2009 (coopération éducation nationale / médico-social, JORFTEXT000020480797, VIGUEUR).
- **Citations** :
  > D. 351-17 : « […] une unité d'enseignement peut être créée au sein des établissements ou services mentionnés au 2° du I de l'article L. 312-1 du code de l'action sociale et des familles ou des établissements mentionnés au livre Ier de la sixième partie du code de la santé publique, accueillant des enfants ou des adolescents qui ne peuvent effectuer leur scolarité à temps plein dans une école ou un établissement scolaire. »
  > D. 351-18 : « La création d'une unité d'enseignement est prévue dans le cadre d'une convention signée entre les représentants de l'organisme gestionnaire et l'Etat représenté conjointement par le préfet de département et le directeur académique des services de l'éducation nationale […]. Le projet pédagogique de l'unité d'enseignement constitue un volet du projet de l'établissement. »
- **UEE** [V-PAGE] — https://www.monparcourshandicap.gouv.fr/scolarite/comment-seffectue-la-scolarisation-en-etablissement-medico-social-ems : « […] la scolarisation de votre enfant peut se faire : au sein de l'établissement, dans une unité d'enseignement (UE) ; dans une unité d'enseignement externalisée (UEE) au sein d'une école ou d'un établissement scolaire ; et possiblement en temps partagé. » Le cahier des charges des UEE (instruction de juin 2016) : **non retrouvé [NV]**.
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006527299 ; https://www.legifrance.gouv.fr/loda/id/JORFTEXT000020492265
- **Statut** : en vigueur.

### C.7 Dispositifs autisme / TND : UEMA, UEEA, autorégulation (DAR)

- **Vérifié** [V-PAGE] — https://www.monparcourshandicap.gouv.fr/scolarite/quelles-sont-les-differentes-modalites-de-scolarisation-de-lecole-maternelle-au-lycee :
  > UEMA : « Implantées dans des écoles maternelles et fonctionnant en coopération avec un établissement ou service médico-social, les UEMA scolarisent des enfants à partir de 3 ans. Au sein d'un groupe de 7 enfants maximum […] Les élèves sont présents au sein de l'UEMA sur la totalité du temps scolaire. »
  > UEEA : « Implantées dans des écoles élémentaires, les UEEA scolarisent sept à dix enfants avec TSA, âgés de 6 à 11 ans. Ces élèves bénéficient progressivement de temps d'apprentissages dans d'autres classes de l'école. »
- [V-PAGE] — https://www.monparcourshandicap.gouv.fr/scolarite/comment-seffectue-la-scolarisation-dans-un-etablissement-scolaire : la CDAPH peut orienter vers « l'unité d'enseignement maternelle autisme (UEMA) […] ; l'unité d'enseignement élémentaire autisme (UEEA) ; l'unité d'enseignement autisme (UEA) en collège ; l'autorégulation pour les élèves avec un ou plusieurs troubles du neuro-développement (TSA, TDAH, dys, TDI) ; l'unité d'enseignement externalisée ; le dispositif intégré (DIME, DITEP…) ».
- **Base légale récente** : loi n° 2024-1028 du 15 novembre 2024, art. 1 (dispositifs TND dans chaque circonscription / département au plus tard à la rentrée 2027) [V-LEGI], voir A.5.
- **Cahiers des charges** (instructions interministérielles) : **non ouverts**. [S] : cahier des charges UEEA mis à jour par l'instruction interministérielle n° DGCS/SD3B/DIA/DGESCO/2019/158 du 30 août 2019 (remplaçant celle du 1er août 2018). Instructions UEMA (2014/2016) et DAR : [NV].

### C.8 PIAL et PAS

- **PIAL** : art. L. 351-3 du code de l'éducation [V-LEGI] et circulaire n° 2019-088 [V-CIRC] — voir A.3. **Toujours le seul pôle prévu par la loi.**
- **PAS** : voir A.5, 3). Dispositif réel et en cours de généralisation (objectif rentrée 2027), mais fondé sur des **circulaires** (3 juillet 2024 ; 1er septembre 2025), sans article de loi. Différence de public [V-PAGE, rapport AN n° 2751] : « Alors que les Pial ont pour objet de mieux prendre en compte les besoins éducatifs des élèves en situation de handicap, les PAS ont vocation à apporter une réponse de premier niveau à l'ensemble des élèves à besoins éducatifs particuliers […], qu'ils soient ou non en situation de handicap. » ; la circulaire de 2024 « précise par ailleurs que l'action des PAS ne se substitue pas au rôle des maisons départementales des personnes handicapées (MDPH), qui demeurent seules compétentes pour la reconnaissance du handicap et l'ouverture des droits à compensation ».

### C.9 AESH

- **Statut** — code de l'éducation, art. L. 917-1 [V-LEGI] (LEGIARTI000049603726, **version en vigueur depuis le 2 septembre 2024**, loi n° 2024-475, art. 2) :
  > « Des accompagnants des élèves en situation de handicap sont recrutés pour exercer des fonctions d'aide à l'inclusion scolaire de ces élèves, y compris en dehors du temps scolaire. Ils sont recrutés par l'Etat, par les établissements d'enseignement […] »
  > « Ils sont recrutés par contrat d'une durée de trois ans, renouvelable une fois. Lorsque l'Etat conclut un nouveau contrat avec une personne ayant exercé pendant six ans en qualité d'accompagnant des élèves en situation de handicap en vue de poursuivre ces missions le contrat est à durée indéterminée. […] Un décret définit les conditions dans lesquelles, lorsque l'Etat conclut un nouveau contrat avec une personne ayant exercé pendant trois à six ans […], le contrat peut être à durée indéterminée. »
  > « Les accompagnants des élèves en situation de handicap sont régis par les dispositions réglementaires générales applicables aux agents contractuels de l'Etat […] »
  > « Dans chaque département, le directeur académique des services de l'éducation nationale désigne, parmi les accompagnants des élèves en situation de handicap […], un ou plusieurs référents […] »
- **Décret n° 2014-724 du 27 juin 2014** relatif aux conditions de recrutement et d'emploi des AESH (JORFTEXT000029147713) [V-LEGI], modifié par les décrets n° 2018-666, n° 2021-1106, **n° 2023-597 du 13 juillet 2023** et **n° 2025-137 du 14 février 2025** :
  > Art. 3 (version en vigueur depuis le 1er septembre 2023) : « Les accompagnants des élèves en situation de handicap sont recrutés par contrat d'une durée de trois ans. Ce contrat peut être renouvelé pour une durée indéterminée. »
  > Art. 2 (recrutement) : diplôme professionnel dans le domaine de l'aide à la personne, ou « expérience professionnelle d'au moins neuf mois » dans l'accompagnement, ou « titre ou diplôme classé au moins au niveau 4 ».
  > Art. 8 : formation d'adaptation à l'emploi « d'une durée d'au moins soixante heures ».
- **Missions** — circulaire n° 2017-084 du 3-5-2017, NOR MENE1712905C, « Missions et activités des personnels chargés de l'accompagnement des élèves en situation de handicap » **[V-CIRC]** (cir_42143) :
  > « La présence d'un personnel chargé de l'accompagnement n'est ni un préalable ni une condition à la scolarisation de l'élève. »
  > « Les activités des personnels chargés de l'aide humaine sont divisées en trois domaines […] » (actes de la vie quotidienne ; accès aux activités d'apprentissage ; activités de la vie sociale et relationnelle).
- **Aide individuelle / mutualisée / collective** :
  > Art. D. 351-16-1 [V-LEGI] : « L'aide individuelle et l'aide mutualisée mentionnées à l'article L. 351-3 constituent deux modalités de l'aide humaine susceptible d'être accordée aux élèves handicapés. Un même élève ne peut se voir attribuer simultanément une aide mutualisée et une aide individuelle. Ces aides sont attribuées par la commission mentionnée à l'article L. 146-9 du code de l'action sociale et des familles […] »
  > Art. D. 351-16-4 [V-LEGI] : « L'aide individuelle a pour objet de répondre aux besoins d'élèves qui requièrent une attention soutenue et continue […]. Elle est accordée lorsque l'aide mutualisée ne permet pas de répondre aux besoins d'accompagnement de l'élève handicapé. Lorsqu'elle accorde une aide individuelle, dont elle détermine la quotité horaire, la commission susmentionnée définit les activités principales de l'accompagnant. »
  > Art. D. 351-16-2 [V-LEGI] : « L'aide mutualisée est destinée à répondre aux besoins d'accompagnement d'élèves qui ne requièrent pas une attention soutenue et continue. »
  > Collectif (Ulis) — circulaire 2017-084, 1.3 [V-CIRC] : « L'affectation des personnels chargés d'une mission d'accompagnement collectif dans une Ulis du premier ou du second degré relève de l'autorité académique et ne dépend pas d'une décision de la CDAPH. »
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049603726 ; https://www.legifrance.gouv.fr/loda/id/JORFTEXT000029147713 ; PDF DILA `pdf/2017/05/cir_42143.pdf`.
- **Statut** : L. 917-1 et décret à jour ci-dessus. La circulaire 2017-084 « abroge et remplace le titre II de la circulaire n° 2003-092 », la circulaire n° 2003-093 et la circulaire n° 2004-117 ; elle cite encore l'ancienne formule « inclusion scolaire » de L. 111-1. La circulaire n° 2019-090 du 5 juin 2019 (cadre de gestion des AESH) : [NV].

### C.10 EMAS — équipes mobiles d'appui médico-social à la scolarisation

- **Référence** : CIRCULAIRE N° DGCS/SD3B/2019/138 du 14 juin 2019 relative à la création d'équipes mobiles d'appui médico-social pour la scolarisation des enfants en situation de handicap, NOR SSAA1917583C. **[V-CIRC]** (cir_44755).
- **Citations** : « La finalité des équipes mobiles d'appui est de renforcer la scolarisation des élèves en situation de handicap, en apportant une expertise et des ressources aux établissements scolaires et auprès de la communauté éducative de manière souple, en s'appuyant sur les expertises et les ressources existantes dans les établissements et services médico-sociaux. » — « L'équipe mobile n'a pas vocation à remplacer des structures existantes ni à délivrer des prestations directes d'accompagnement individuel d'élèves mais vient épauler les dispositifs existants. »
- **Statut** : texte de **préfiguration** (2019). **Remplacé / actualisé** : l'étude CNSA de décembre 2025 [V-PAGE] cite la « Circulaire n° DGCS/SD3B/2025/119 du 4 septembre 2025 relative aux équipes mobiles d'appui médico-social à la scolarisation (EMAS) », qui « établit que les EMAS et les PAS “ont vocation à fonctionner de manière intégrée” ». Texte de la circulaire de 2025 : non ouvert. Cahier des charges EMAS de 2021 : [NV].
- **URL** : PDF DILA `pdf/2019/06/cir_44755.pdf` ; https://www.cnsa.fr/sites/default/files/2026-06/PUB_Rapport-PAS-VF.pdf

### C.11 ESMS (établissements et services médico-sociaux)

- **Catégorie légale** — CASF, art. L. 312-1, I [V-LEGI] (LEGIARTI000054137518, version en vigueur depuis le 28 mai 2026 ; la modification de 2026 — loi n° 2026-404 du 26 mai 2026, art. 10 — ajoute un 18° sur les soins palliatifs et ne touche pas le 2°) : « 2° Les établissements ou services d'enseignement qui assurent, à titre principal, une éducation adaptée et un accompagnement social ou médico-social aux mineurs ou jeunes adultes handicapés ou présentant des difficultés d'adaptation ; 3° Les centres d'action médico-sociale précoce mentionnés à l'article L. 2132-4 du code de la santé publique ».
- **IME** (déficience intellectuelle) — CASF, art. D. 312-11 [V-LEGI] : établissements et services « qui accueillent et accompagnent des enfants ou des adolescents présentant un déficit intellectuel, conformément à leur plan personnalisé de compensation comprenant le projet personnalisé de scolarisation ». (Le sigle « IME » n'apparaît pas dans l'article.)
- **ITEP** — CASF, art. D. 312-59-1 [V-LEGI] : « Les instituts thérapeutiques, éducatifs et pédagogiques accueillent les enfants, adolescents ou jeunes adultes qui présentent des difficultés psychologiques dont l'expression, notamment l'intensité des troubles du comportement, perturbe gravement la socialisation et l'accès aux apprentissages. Ces enfants, adolescents et jeunes adultes se trouvent, malgré des potentialités intellectuelles et cognitives préservées, engagés dans un processus handicapant […] »
- **Dispositif intégré (DITEP, DIME…)** — CASF, art. L. 312-7-1 [V-LEGI] (version en vigueur depuis le 1er octobre 2020) : « Les établissements et services médico-sociaux mentionnés au 2° du I de l'article L. 312-1 peuvent fonctionner en dispositif intégré pour accompagner des enfants, des adolescents et des jeunes adultes handicapés ou présentant des difficultés d'adaptation. »
- **SESSAD** — CASF, art. D. 312-55 [V-LEGI] : « Un service d'éducation spéciale et de soins à domicile peut être rattaché à l'établissement. Ce service peut être également autonome. Son action est orientée, selon les âges, vers : 1° L'accompagnement précoce pour les enfants de la naissance à six ans […] ; 2° Le soutien à la scolarisation ou à l'acquisition de l'autonomie […] »
- **IEM** (déficience motrice) — CASF, art. D. 312-60 [V-LEGI] : établissements et services « qui accueillent et accompagnent des enfants ou des adolescents présentant une déficience motrice ».
- **CAMSP** — CASF, art. L. 343-1 [V-LEGI] (renvoi à l'art. L. 2132-4 du code de la santé publique) ; [V-PAGE] https://www.monparcourshandicap.gouv.fr/scolarite/de-quels-accompagnements-medico-sociaux-et-sanitaires-votre-enfant-peut-il-beneficier : « Les centres d'action médico-sociale précoce (CAMSP) sont des établissements médico-sociaux chargés de la prise en charge précoce des problématiques de handicap chez les enfants âgés de 0 à 6 ans […] » ; accès direct des parents, sans notification MDPH.
- **CMPP** : décrit sur la même page [V-PAGE] (« centre médico-psycho-pédagogique ») ; texte réglementaire fondateur : [NV].
- **Orientation** : l'accès à un IME, ITEP, IEM ou SESSAD suppose une décision de la CDAPH (CASF, art. L. 241-6, I, 2° [V-LEGI]).

### C.12 UPE2A et EFIV (circulaires du 2 octobre 2012)

- **Références** **[V-CIRC]** (PDF officiels lus dans l'archive DILA https://echanges.dila.gouv.fr/OPENDATA/CIRCULAIRES/pdf/2012_pdf.tar.gz, dossier `10/`) :
  - **circulaire n° 2012-141 du 2-10-2012**, NOR REDE1236612C, « Organisation de la scolarité des élèves allophones nouvellement arrivés » (cir_35991) ;
  - **circulaire n° 2012-142 du 2-10-2012**, NOR REDE1236611C, « Scolarisation et scolarité des enfants issus de familles itinérantes et de voyageurs » (cir_35990) ;
  - **circulaire n° 2012-143 du 2-10-2012**, NOR REDE1236614C, « Organisation des Casnav » (cir_35992).
- **Ce qu'elles établissent** : la scolarisation de ces élèves relève du droit commun ; l'inclusion en classe ordinaire est la modalité principale ; les UPE2A (élèves allophones) et les « unités pédagogiques spécifiques » (EFIV) sont des dispositifs souples d'appui, pas des classes fermées ; le Casnav est la structure académique d'expertise et d'appui pour ces deux publics.
- **Citations — UPE2A (2012-141)** :
  > « La scolarisation des élèves allophones relève du droit commun et de l'obligation scolaire. »
  > « […] une dénomination générique commune à toutes les structures spécifiques de scolarisation des élèves allophones arrivants est adoptée : « unité pédagogique pour élèves allophones arrivants », « UPE2A ». »
  > « L'inclusion dans les classes ordinaires constitue la modalité principale de scolarisation. Elle est le but à atteindre, même lorsqu'elle nécessite temporairement des aménagements et des dispositifs particuliers. Les unités pédagogiques pour élèves allophones arrivants (UPE2A) doivent disposer de toute la souplesse nécessaire à l'accueil des élèves et à la personnalisation des parcours, organiser les liens avec la classe ordinaire et donc prévoir des temps de présence en classe ordinaire. »
  > Élèves non scolarisés antérieurement (second degré) : « L'effectif de ces classes ne doit pas dépasser quinze élèves, sauf cas exceptionnel. »
- **Citations — EFIV (2012-142)** :
  > « La présente circulaire concerne les élèves issus de familles itinérantes et de familles sédentarisées depuis peu, ayant un mode de relation discontinu à l'école. »
  > « […] le droit commun s'applique en tous points à ces élèves : ils ont droit à la scolarisation et à une scolarité dans les mêmes conditions que les autres, quelles que soient la durée et les modalités du stationnement et de l'habitat, et dans le respect des mêmes règles. »
  > « Dans certaines écoles et collèges de référence, peuvent être créées des unités pédagogiques spécifiques éventuellement inter-degrés conçues comme dispositifs d'accompagnement à la scolarité, animées par des personnels spécifiquement formés à ce public. »
- **Citation — Casnav (2012-143)** : « Le Casnav est une structure d'expertise auprès du recteur et des directeurs académiques sur le dossier des élèves allophones nouvellement arrivés en France et des élèves issus de familles itinérantes et de voyageurs. »
- **Statut** : elles abrogent respectivement les circulaires n° 2002-100, n° 2002-101 et n° 2002-102 du 25 avril 2002. État « V » dans le jeu DILA (dépôt du 30 octobre 2012 ; un premier dépôt du 12 octobre 2012 est à l'état « A »). **Aucune circulaire de remplacement trouvée**, mais je n'ai pas pu le contrôler sur le BO ni sur Eduscol. Vocabulaire daté : ces textes parlent d'« inclusion scolaire » et du « socle commun de connaissances et de compétences » (formules de 2012).

### C.13 Enseignement en milieu pénitentiaire

- **Statut de vérification : [S] uniquement.** Selon les résultats de recherche : la circulaire n° 2011-239 du 8 décembre 2011 est **abrogée** et remplacée par la **circulaire n° 2020-057 du 9 mars 2020** relative à l'enseignement en milieu pénitentiaire (NOR MENE2006507C, BO n° 12 du 19 mars 2020), adossée à une convention Éducation nationale / Justice d'octobre 2019. URL vue, non ouverte : https://www.education.gouv.fr/bo/20/Hebdo12/MENE2006507C.htm
- Recherché sans succès dans le jeu DILA (mars 2020). Aucune citation verbatim disponible.

### C.14 MDPH / CDAPH

- Voir A.1 d), e), f). Présentation [V-PAGE] : https://www.monparcourshandicap.gouv.fr/scolarite/pourquoi-et-comment-deposer-un-dossier-aupres-de-la-mdph ; formulaire de demande Cerfa n° 15692*01 et certificat médical Cerfa n° 15695*01 de moins de 12 mois [V-PAGE, page PPS de monparcourshandicap].

### C.15 Aménagements d'examens

- **Références** [V-LEGI] : code de l'éducation, art. L. 112-4 (LEGIARTI000006524380, en vigueur depuis le 1er janvier 2006) ; art. D. 351-27 (LEGIARTI000006527303) et suivants.
- **Citations** :
  > L. 112-4 : « Pour garantir l'égalité des chances entre les candidats, des aménagements aux conditions de passation des épreuves orales, écrites, pratiques ou de contrôle continu des examens ou concours de l'enseignement scolaire et de l'enseignement supérieur, rendus nécessaires en raison d'un handicap ou d'un trouble de la santé invalidant, sont prévus par décret. »
  > D. 351-27 : « […] 2° Une majoration du temps imparti pour une ou plusieurs épreuves, qui ne peut excéder le tiers du temps normalement prévu pour chacune d'elles. Toutefois, cette majoration peut être augmentée, eu égard à la situation exceptionnelle du candidat, sur demande motivée du médecin […] ; 3° La conservation, durant cinq ans, des notes à des épreuves ou des unités obtenues à l'examen ou au concours […] »
- **Procédure** [V-PAGE] — https://www.service-public.gouv.fr/particuliers/vosdroits/F15112 (« Vérifié le 25 septembre 2025 ») : **procédure simplifiée** pour l'élève qui a déjà un PAI, un PAP ou un PPS (formulaire remis au professeur principal, appréciation de l'équipe pédagogique, transmission à l'autorité administrative) ; **procédure complète** dans les autres cas (avis du médecin désigné par la CDAPH). Décision notifiée « dans les 2 mois ». monparcourshandicap [V-PAGE] : « Le PAP, au même titre que le PPS, donne droit aux aménagements des examens sur demande de la famille et décision de l'autorité académique. »
- **Circulaires** (citées par service-public, **textes non ouverts**) : circulaire du 8 décembre 2020 relative à l'organisation de la procédure et adaptations et aménagements des épreuves d'examen et concours pour les candidats en situation de handicap (NOR MENE2034197C) ; **circulaire du 17 juillet 2025** relative aux adaptations et aménagements des épreuves d'examen et concours (NOR MENE2506522C, BO n° 31 du 21 août 2025). Articulation exacte entre les deux (abrogation ou complément) : [NV]. La circulaire antérieure du 3 août 2015 (NOR MENE1517584C, cir_39968) est dans le jeu DILA mais est antérieure à la procédure simplifiée.
- **En projet seulement** : adaptation des critères d'évaluation des épreuves orales pour les candidats avec PAP ou PPS (art. 1er bis A de la proposition de loi en navette — non adopté).

---

## D. Référentiels et ressources pour les enseignants

### D.1 Référentiel des compétences professionnelles (arrêté du 1er juillet 2013)

- **Référence** : Arrêté du 1er juillet 2013 relatif au référentiel des compétences professionnelles des métiers du professorat et de l'éducation. JORFTEXT000027721614. **[V-LEGI]** (VIGUEUR ; art. 1 en vigueur depuis le 1er septembre 2013 ; annexe lue dans la base LEGI).
- **Citations** (annexe) :
  > Compétence commune 4, intitulée « 4. Prendre en compte la diversité des élèves » : « Adapter son enseignement et son action éducative à la diversité des élèves. Travailler avec les personnes ressources en vue de la mise en œuvre du projet personnalisé de scolarisation des élèves en situation de handicap. Déceler les signes du décrochage scolaire afin de prévenir les situations difficiles. »
  > Compétence P3 : « P3. Construire, mettre en œuvre et animer des situations d'enseignement et d'apprentissage prenant en compte la diversité des élèves […] Différencier son enseignement en fonction des rythmes d'apprentissage et des besoins de chacun. Adapter son enseignement aux élèves à besoins éducatifs particuliers. »
- **URL** : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000027721614
- **Statut** : en vigueur. (Le référentiel propre à l'enseignant spécialisé relève du dossier CAPPEI, hors périmètre.)

### D.2 Socle commun de connaissances, de compétences et de culture

- **Références** [V-LEGI] : art. L. 122-1-1 (LEGIARTI000027682636, en vigueur depuis le 10 juillet 2013) ; art. D. 122-1 (LEGIARTI000030428781, en vigueur depuis le 1er septembre 2016, décret n° 2015-372 du 31 mars 2015).
- **Citations** :
  > L. 122-1-1 : « La scolarité obligatoire doit garantir à chaque élève les moyens nécessaires à l'acquisition d'un socle commun de connaissances, de compétences et de culture, auquel contribue l'ensemble des enseignements dispensés au cours de la scolarité. »
  > D. 122-1 : « Le socle commun […] est composé de cinq domaines de formation […] : 1° Les langages pour penser et communiquer […] ; 2° Les méthodes et outils pour apprendre […] »
- **Lien avec l'école inclusive** : les objectifs pédagogiques du PPS sont « définis par référence au socle commun de connaissances, de compétences et de culture » (art. D. 351-5 [V-LEGI]).
- **URL** : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000030428781
- **Statut** : D. 122-1 inchangé au 2 décembre 2026 (pas de nouveau socle dans la base LEGI).

### D.3 Ressources Eduscol / Cap école inclusive

**Aucune page Eduscol n'a pu être ouverte** (Cloudflare). Éléments vus en résultats de recherche seulement **[S]** :
- Rubrique « École inclusive » d'Eduscol : https://eduscol.education.gouv.fr/4743/ecole-inclusive (ancienne adresse eduscol.education.fr/1137/ecole-inclusive, qui redirige vers celle-ci — redirection constatée, page non lisible).
- « Cap école inclusive » : https://eduscol.education.gouv.fr/5496/cap-ecole-inclusive — décrite comme plateforme de ressources pédagogiques et d'appui à la formation, portée par le ministère et Réseau Canopé, proposée depuis la rentrée 2019, accès complet réservé aux agents ; permet de repérer les besoins par l'observation de l'élève.
- « Textes de référence sur la scolarisation des élèves en situation de handicap » : https://eduscol.education.gouv.fr/1165/textes-de-reference-sur-la-scolarisation-des-eleves-en-situation-de-handicap
- Guide « Répondre aux besoins éducatifs particuliers des élèves : quel plan pour qui ? » : son existence est attestée par la circulaire PAP n° 2015-016 [V-CIRC], qui y renvoie nommément ; document non ouvert.
- Rapport IGÉSR sur « l'accessibilité des apprentissages » (juillet 2026) : [S].
- L'expression « accessibilité pédagogique » est attestée dans la circulaire Ulis de 2015 [V-CIRC] : « Les Ulis, dispositifs ouverts, constituent une des modalités de mise en œuvre de l'accessibilité pédagogique. »

---

## Non vérifié / incertain

1. **Tout le site Légifrance, le Bulletin officiel (education.gouv.fr), Eduscol et les sites académiques** : non ouverts (challenge Cloudflare). Les URL Légifrance données sont des URL canoniques déduites des identifiants lus dans la base DILA, non testées.
2. **Statut « en vigueur » des circulaires** : le jeu DILA donne l'état au moment du dépôt. L'absence de circulaire de remplacement pour Ulis (2015-129), Segpa (2015-176), Erea (2017-076), Rased (2014-107), AESH (2017-084), PAP (2015-016) repose sur (a) leur citation comme références actuelles par monparcourshandicap / service-public et (b) des recherches infructueuses ; ce n'est pas une preuve formelle.
3. **« Circulaire Ulis 2025 »** : un PDF hébergé par un site syndical est apparu en recherche ; nature (nationale, académique, projet ?) non vérifiée.
4. **Circulaires non ouvertes** (existence attestée par une page officielle, texte non lu) : n° 2016-117 du 8 août 2016 (parcours de formation / document de mise en œuvre du PPS) ; PAI du 10 février 2021 ; examens du 8 décembre 2020 et du 17 juillet 2025 ; PAS du 3 juillet 2024 et du 1er septembre 2025 ; EMAS du 4 septembre 2025.
5. **Non retrouvés** : arrêté du 6 février 2015 fixant le modèle de PPS ; circulaire n° 2019-090 (cadre de gestion AESH) ; cahier des charges EMAS 2021 ; instructions/cahiers des charges UEMA, UEEA, DAR, UEE ; texte fondateur des CMPP.
6. **Enseignement en milieu pénitentiaire** : circulaire n° 2020-057 du 9 mars 2020 vue en résultat de recherche seulement.
7. **Déclaration de Salamanque** : résumé de recherche seulement ; aucune citation vérifiée.
8. **CDPH** : adoption (13 décembre 2006) et ouverture à la signature (30 mars 2007) vérifiées sur un rapport du Sénat ; « ratifiée par la France en 2010 » vérifié sur monparcourshandicap ; date du 18 février 2010 et texte de l'article 24 non vérifiés.
9. **Censure des PAS dans la loi de finances pour 2024** (décision n° 2023-862 DC du 28 décembre 2023, art. 233) : résultat de recherche seulement.
10. **CNH** : détail des mesures de la CNH du 26 avril 2023 ; tenue d'une CNH le 4 septembre 2026 ; chiffres de PAS à la rentrée 2026 (« 1 500 », objectif « 3 000 ») ; refus gouvernemental de janvier 2026 d'un statut des AESH ; rapports IGAS-IGÉSR 2026 : résultats de recherche seulement, non recoupés.
11. **Issue de la proposition de loi « parcours inclusif »** : au 19 novembre 2026 (dernière mise à jour de la page du Sénat), le texte est en attente de nouvelle lecture au Sénat. Tout événement postérieur m'échappe.
12. **Lien « loi de 2019 → création du LPI »** affirmé par monparcourshandicap : je n'ai trouvé comme base juridique que le décret n° 2021-1246.
13. **Art. D. 351-28** (procédure d'aménagement d'examens) : la version lue date de 2015 ; la base réglementaire exacte de la procédure simplifiée n'a pas été recherchée.

---

## Évolutions récentes (2023–2026)

**Adopté et en vigueur (vérifié dans la base LEGI)**

| Date | Texte | Effet |
|---|---|---|
| 13 juillet 2023 | Décret n° 2023-597 (modifie le décret n° 2014-724) ; décret n° 2023-598 (indemnité de fonctions des AESH) | AESH : contrat de trois ans qui « peut être renouvelé pour une durée indéterminée » (application de la loi n° 2022-1574 du 16 décembre 2022). |
| 16 mars 2024 | Décret n° 2024-228 | Art. D. 311-12 (PPRE) réécrit : stages de réussite possibles « dans la limite de trois semaines par an ». |
| 27 mai 2024 | Loi n° 2024-475 | L'État rémunère les AESH « durant le temps scolaire et le temps de pause méridienne » (L. 211-8, L. 917-1) ; en vigueur à la rentrée 2024. |
| 15 novembre 2024 | Loi n° 2024-1028 (TND) | Référents TND dans chaque établissement (L. 112-2) ; formation des personnels (L. 112-5) ; mesures CDAPH accordables pour un cycle (CASF L. 241-6) ; dispositifs TND dans chaque circonscription / département « au plus tard à la rentrée scolaire 2027 ». |
| 14 février 2025 | Décret n° 2025-137 | Cadre d'intervention des AESH sur la pause méridienne (art. 1 du décret n° 2014-724). |

**Déployé par circulaire, sans base législative**

- **PAS (pôles d'appui à la scolarité)** : annoncés à la CNH du 26 avril 2023 ; 100 PAS préfigurateurs à la rentrée 2024 dans l'Aisne, la Côte-d'Or, l'Eure-et-Loir et le Var (circulaire du 3 juillet 2024) ; déploiement national engagé en septembre 2025 (circulaire du 1er septembre 2025 ; objectif 489 PAS à la rentrée 2025) ; généralisation visée pour la rentrée 2027. **L'article L. 351-3 du code de l'éducation mentionne toujours les seuls PIAL.**
- **EMAS** : circulaire de préfiguration du 14 juin 2019, actualisée par une circulaire du 4 septembre 2025 (EMAS et PAS « ont vocation à fonctionner de manière intégrée »).
- **Aménagements d'examens** : nouvelle circulaire du 17 juillet 2025 (citée par service-public).

**Seulement en discussion / non adopté au 3 décembre 2026**

- Proposition de loi « visant à renforcer le parcours inclusif des enfants à besoins éducatifs particuliers » : adoptée par l'AN en nouvelle lecture le 11 mai 2026, en attente au Sénat. Elle contient (non en vigueur) : base légale du LPI, AESH « membres de l'équipe éducative », réunion trimestrielle, délais d'affectation des AESH, adaptation des critères d'évaluation des oraux, formation des AESH avant première affectation. **L'article créant les PAS en a été supprimé.**
- Statut de fonctionnaire pour les AESH : non adopté.

**Ce qu'il ne faut pas se tromper**

1. L. 111-1 dit « **scolarisation inclusive** » (depuis le 2 septembre 2019), plus « inclusion scolaire » (2013).
2. Les **PAS ne remplacent pas encore juridiquement les PIAL** : PIAL = loi (L. 351-3) ; PAS = circulaires.
3. AESH : **contractuels**, CDD de 3 ans puis CDI possible (depuis 2023) ; pause méridienne à la charge de l'État depuis la rentrée 2024.
4. Le PAP exige l'**avis du médecin de l'éducation nationale** et ne passe pas par la MDPH ; le PPS est **élaboré par l'équipe pluridisciplinaire de la MDPH** et la **CDAPH décide**.
5. La CDOEA donne un **avis** ; la CDAPH **décide**.
