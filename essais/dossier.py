"""Essais de la fonction jury : entretien (non-régression) et travail sur le dossier.

Appelle réellement Claude : trois échanges facturés sur la clé du site.
Usage : ESSAI_MDP=… python3 sessions.py && python3 dossier.py
"""
import json, os, sys, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(__file__))
from api import URL, CLE, appel

S = json.load(open(os.path.join(os.path.dirname(__file__), "sessions.json")))
I, X = S["invite"]["access_token"], S["intrus"]["access_token"]
ok = True


def verifier(nom, cond, detail=""):
    global ok
    print(("OK   " if cond else "ECHEC"), nom, detail if not cond else "")
    ok = ok and cond


def jury(corps, jeton):
    """Renvoie (statut, code d'erreur ou None, ligne de fin ou None, nombre de fragments)."""
    r = urllib.request.Request(URL + "/functions/v1/jury", data=json.dumps(corps).encode(), method="POST",
                               headers={"apikey": CLE, "Content-Type": "application/json", "Authorization": "Bearer " + jeton})
    try:
        with urllib.request.urlopen(r, timeout=300) as rep:
            fin, erreur, n = None, None, 0
            for ligne in rep.read().decode().splitlines():
                if not ligne.strip():
                    continue
                o = json.loads(ligne)
                if o["t"] == "delta":
                    n += 1
                elif o["t"] == "fin":
                    fin = o
                elif o["t"] == "erreur":
                    erreur = o.get("code")
            return rep.status, erreur, fin, n
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode()).get("code"), None, 0
        except Exception:
            return e.code, None, None, 0


CONTEXTE = "Coordonnatrice d'ULIS école depuis deux ans, 12 élèves de 7 à 11 ans, école de 9 classes."
PARTIES = [
    {"id": "contexte", "texte": "J'exerce comme coordonnatrice d'une ULIS école qui accueille douze élèves de sept à onze ans, "
     "tous notifiés par la MDPH pour des troubles des fonctions cognitives. L'école compte neuf classes. Chaque élève est inscrit "
     "dans sa classe de référence et vient dans le dispositif pour des temps de regroupement. Je travaille avec une AESH collective "
     "et avec les neuf enseignants des classes."},
    {"id": "question", "texte": "Depuis la rentrée, je constate que trois élèves de cycle 3, que j'appellerai A., B. et C., "
     "décodent correctement mais ne comprennent pas les textes lus en classe de référence. Leurs enseignants me disent qu'ils "
     "« décrochent » pendant les séances de lecture. Je me suis donc demandé comment travailler la compréhension de l'écrit dans "
     "le dispositif pour que ces élèves puissent participer aux séances de leur classe. Mon dossier porte sur l'autonomie des "
     "élèves en lecture."},
    {"id": "analyse", "texte": "J'ai mis en place un enseignement explicite des stratégies de compréhension, à raison de trois "
     "séances par semaine pendant une période. Je me suis appuyée sur les travaux de Goigoux et Cèbe. Les élèves ont beaucoup "
     "progressé et ils participent davantage en classe. Les enseignants sont satisfaits. J'ai aussi fabriqué des supports adaptés "
     "que les collègues réutilisent."},
    {"id": "recul", "texte": ""},
]

# Demandes refusées avant tout appel à Claude
s, c, f, n = jury({"type": "relecture", "contexte": CONTEXTE, "parties": [{"id": "contexte", "texte": "Trop court."}]}, I)
verifier("dossier trop court refusé", s == 400 and c == "demande_invalide", (s, c))
s, c, f, n = jury({"type": "relecture", "contexte": CONTEXTE, "parties": [{"id": "inconnue", "texte": "x" * 600}]}, I)
verifier("partie inconnue refusée", s == 400 and c == "demande_invalide", (s, c))
s, c, f, n = jury({"type": "relecture", "contexte": CONTEXTE, "parties": [{"id": "analyse", "texte": "x" * 12300}]}, I)
verifier("partie trop longue refusée", s == 400 and c == "demande_invalide", (s, c))
s, c, f, n = jury({"type": "anticipation", "contexte": CONTEXTE, "parties": PARTIES}, X)
verifier("personne non invitée refusée", s == 403 and c == "non_autorise", (s, c))
s, r = appel("GET", "/rest/v1/jury_appels?select=id", None, I)
avant = len(r)

# Entretien : la fonction d'origine répond toujours
s, c, f, n = jury({"epreuve": "e1", "type": "question", "contexte": CONTEXTE, "nb": 5,
                   "tours": [{"role": "user", "content": "PRÉSENTATION DU CANDIDAT :\nSéance de compréhension de l'écrit avec quatre élèves d'ULIS, "
                              "en co-intervention avec l'enseignante de CE2, à partir d'un texte narratif court et de supports adaptés."}]}, I)
verifier("entretien : une question arrive", s == 200 and not c and f and len(f["texte"]) > 20 and n > 0, (s, c, f))
restant = f["restant"] if f else None

# Relecture critique
s, c, f, n = jury({"type": "relecture", "contexte": CONTEXTE, "parties": PARTIES}, I)
verifier("relecture : réponse complète", s == 200 and not c and f and not f.get("tronque") and n > 0, (s, c))
if f:
    t = f["texte"]
    titres = ["## Vue d'ensemble", "## La question professionnelle", "## Cohérence entre la question et les documents",
              "## Articulation entre théorie et pratique", "## Distance réflexive", "## Écriture et forme", "## Partie par partie", "## Trois priorités"]
    verifier("relecture : les huit rubriques, dans l'ordre", [x for x in titres if x in t] == titres and t.index(titres[0]) < t.index(titres[-1]), [x for x in titres if x not in t])
    verifier("relecture : cinq échanges décomptés", f["restant"] == restant - 5, (restant, f["restant"]))
    restant = f["restant"]
    print("\n--- RELECTURE ---\n" + t + "\n")

# Questions probables
s, c, f, n = jury({"type": "anticipation", "contexte": CONTEXTE, "parties": PARTIES}, I)
verifier("questions probables : réponse complète", s == 200 and not c and f and not f.get("tronque"), (s, c))
if f:
    t = f["texte"]
    # Seules les lignes de la première rubrique sont des questions.
    nb = sum(1 for l in t.split("## Ce que la commission")[0].splitlines() if l.strip().startswith("- **"))
    verifier("questions probables : trois rubriques, 10 à 12 questions", all(x in t for x in ("## Questions probables", "## Ce que la commission voudra vérifier", "## Pour vous préparer")) and 10 <= nb <= 12, nb)
    verifier("questions probables : cinq échanges décomptés", f["restant"] == restant - 5, (restant, f["restant"]))
    print("\n--- QUESTIONS PROBABLES ---\n" + t + "\n")

s, r = appel("GET", "/rest/v1/jury_appels?select=type,poids,tokens_entree,tokens_sortie,modele&order=id", None, I)
verifier("journal : trois appels de plus, poids 1, 5 et 5", len(r) == avant + 3 and [x["poids"] for x in r[-3:]] == [1, 5, 5] and all(x["tokens_sortie"] for x in r[-3:]), r[-3:])
print(r[-3:])
sys.exit(0 if ok else 1)
