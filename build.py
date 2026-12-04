#!/usr/bin/env python3
"""Assemble et contrôle le contenu : src/*.json -> data/*.json (un enregistrement par ligne)."""
import glob
import json
import os
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ICI, "src")
OUT = os.path.join(ICI, "data")
erreurs = []


def lire(nom):
    with open(os.path.join(SRC, nom), encoding="utf-8") as f:
        return json.load(f)


def lire_serie(prefixe):
    tout = []
    for chemin in sorted(glob.glob(os.path.join(SRC, prefixe + "-*.json"))):
        with open(chemin, encoding="utf-8") as f:
            tout.extend(json.load(f))
    return tout


def ecrire(nom, donnees):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, nom), "w", encoding="utf-8") as f:
        if isinstance(donnees, list):
            f.write("[\n" + ",\n".join(json.dumps(d, ensure_ascii=False, separators=(",", ":")) for d in donnees) + "\n]\n")
        else:
            json.dump(donnees, f, ensure_ascii=False, separators=(",", ":"))


def uniques(liste, cle, quoi):
    vus = set()
    for x in liste:
        if x[cle] in vus:
            erreurs.append(f"{quoi} en double : {x[cle]}")
        vus.add(x[cle])
    return vus


meta = lire("meta.json")
themes = lire("themes.json")
fiches = lire_serie("fiches")
quiz = lire_serie("quiz")
sigles = lire("sigles.json")
jury = lire("jury.json")
referentiel = lire("referentiel.json")
dossier = lire("dossier.json")
positionnement = lire("positionnement.json")

ids_themes = uniques(themes, "id", "thème")
ids_fiches = uniques(fiches, "id", "fiche")
uniques(quiz, "id", "question")
uniques(sigles, "s", "sigle")

for f in fiches:
    if f["theme"] not in ids_themes:
        erreurs.append(f"fiche {f['id']} : thème inconnu {f['theme']}")
    for champ in ("titre", "resume", "sections"):
        if not f.get(champ):
            erreurs.append(f"fiche {f['id']} : champ {champ} vide")
    for s in f.get("sources", []):
        if s.get("u") and not s["u"].startswith("https://"):
            erreurs.append(f"fiche {f['id']} : lien non https {s['u']}")
theme_de = {f["id"]: f["theme"] for f in fiches}
for q in quiz:
    if q["theme"] not in ids_themes:
        erreurs.append(f"question {q['id']} : thème inconnu")
    if q.get("fiche") and q["fiche"] not in ids_fiches:
        erreurs.append(f"question {q['id']} : fiche inconnue {q['fiche']}")
    elif q.get("fiche") and theme_de[q["fiche"]] != q["theme"]:
        erreurs.append(f"question {q['id']} : thème différent de celui de sa fiche")
    if len(q["choix"]) != 4 or len(set(q["choix"])) != 4:
        erreurs.append(f"question {q['id']} : il faut 4 choix distincts (le premier est la bonne réponse)")
    if not q.get("exp"):
        erreurs.append(f"question {q['id']} : explication manquante")
for s in sigles:
    if not s.get("d"):
        erreurs.append(f"sigle {s['s']} : développement manquant")
for e in jury:
    for champ in ("id", "num", "court", "titre", "format", "evalue", "champ", "aide", "questions"):
        if not e.get(champ):
            erreurs.append(f"épreuve {e.get('id')} : champ {champ} vide")
uniques(dossier, "id", "étape du dossier")
for d in dossier:
    for champ in ("id", "titre", "court", "but", "questions", "pieges", "champ", "max"):
        if not d.get(champ):
            erreurs.append(f"dossier {d.get('id')} : champ {champ} vide")
    if not str(d.get("id", "")).isalnum() or len(str(d.get("id", ""))) > 20:
        erreurs.append(f"dossier {d.get('id')} : identifiant en lettres et chiffres, 20 caractères au plus")
    if not isinstance(d.get("max"), int) or not 500 <= d["max"] <= 12000:
        erreurs.append(f"dossier {d.get('id')} : max entre 500 et 12000 caractères")
# L'auto-positionnement suit le référentiel : un repère par compétence, dans l'ordre (a1-1 = axe 1, 1re compétence).
attendus = [f"a{i + 1}-{j + 1}" for i, axe in enumerate(referentiel) for j in range(len(axe["items"]))]
if [p.get("id") for p in positionnement] != attendus:
    erreurs.append("positionnement : il faut exactement un repère par compétence du référentiel, dans l'ordre")
for p in positionnement:
    if not p.get("fiches"):
        erreurs.append(f"positionnement {p.get('id')} : aucune fiche associée")
    for f in p.get("fiches", []):
        if f not in ids_fiches:
            erreurs.append(f"positionnement {p.get('id')} : fiche inconnue {f}")
for t in themes:
    if not any(f["theme"] == t["id"] for f in fiches) and not os.environ.get("PARTIEL"):
        erreurs.append(f"thème {t['id']} : aucune fiche")
if "À COMPLÉTER" in json.dumps([meta, themes, fiches, quiz, sigles, jury, referentiel, dossier, positionnement], ensure_ascii=False) and not os.environ.get("PARTIEL"):
    erreurs.append("il reste des mentions « À COMPLÉTER » dans le contenu")

if erreurs:
    print("\n".join(erreurs))
    sys.exit(1)

ecrire("meta.json", meta)
ecrire("themes.json", themes)
ecrire("fiches.json", fiches)
ecrire("quiz.json", quiz)
ecrire("sigles.json", sigles)
ecrire("jury.json", jury)
ecrire("referentiel.json", referentiel)
ecrire("dossier.json", dossier)
ecrire("positionnement.json", positionnement)
par_theme = {t["id"]: (sum(f["theme"] == t["id"] for f in fiches), sum(q["theme"] == t["id"] for q in quiz)) for t in themes}
print(f"{len(fiches)} fiches, {len(quiz)} questions, {len(sigles)} sigles, {sum(len(e['questions']) for e in jury)} questions de jury")
for t, (nf, nq) in par_theme.items():
    print(f"  {t}: {nf} fiches, {nq} questions")
