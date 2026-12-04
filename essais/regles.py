import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from api import appel, connexion
ok = True
def verifier(nom, cond, detail=""):
    global ok
    print(("OK   " if cond else "ECHEC"), nom, detail if not cond else "")
    ok = ok and cond

admin = connexion("essai-admin@example.com"); A = admin["access_token"]
invite = connexion("essai-invite@example.com"); I = invite["access_token"]
intrus = connexion("essai-intrus@example.com"); X = intrus["access_token"]

# Sans connexion
s, r = appel("GET", "/rest/v1/contenus?select=cle"); verifier("anonyme : contenus refusés", s in (401, 403) or r == [], (s, r))
s, r = appel("GET", "/rest/v1/invitations?select=email"); verifier("anonyme : invitations refusées", s in (401, 403) or r == [], (s, r))
s, r = appel("POST", "/rest/v1/rpc/mon_acces", {}); verifier("anonyme : mon_acces refusé", s in (401, 403, 404), (s, r))
s, r = appel("POST", "/rest/v1/rpc/hook_inscription_sur_invitation", {"event": {}}); verifier("anonyme : hook non appelable", s in (401, 403, 404), (s, r))
s, r = appel("POST", "/rest/v1/rpc/hook_inscription_sur_invitation", {"event": {}}, I); verifier("invité : hook non appelable", s in (401, 403, 404), (s, r))

# Accès
for nom, j, att in (("admin", A, {"autorise": True, "admin": True}), ("invité", I, {"autorise": True, "admin": False}), ("intrus", X, {"autorise": False, "admin": False})):
    s, r = appel("POST", "/rest/v1/rpc/mon_acces", {}, j); verifier(nom + " : mon_acces", s == 200 and r == att, (s, r))

# Publication des contenus
P = {"Prefer": "resolution=merge-duplicates,return=minimal"}
s, r = appel("POST", "/rest/v1/contenus", {"cle": "meta", "donnees": {"verifie": "x"}}, I, P); verifier("invité : ne publie pas", s in (401, 403), (s, r))
s, r = appel("POST", "/rest/v1/contenus", {"cle": "meta", "donnees": {"verifie": "x"}}, X, P); verifier("intrus : ne publie pas", s in (401, 403), (s, r))
if len(sys.argv) > 1:
    for cle in ["meta", "themes", "fiches", "quiz", "sigles", "jury", "referentiel", "dossier", "positionnement"]:
        d = json.load(open(os.path.join(sys.argv[1], cle + ".json"), encoding="utf-8"))
        s, r = appel("POST", "/rest/v1/contenus", {"cle": cle, "donnees": d, "maj": "now()"}, A, P); verifier("admin : publie " + cle, s in (200, 201, 204), (s, r))
s, r = appel("GET", "/rest/v1/contenus?select=cle", None, I); verifier("invité : lit 9 contenus", s == 200 and len(r) == 9, (s, r))
s, r = appel("GET", "/rest/v1/contenus?select=cle", None, X); verifier("intrus : ne lit aucun contenu", s == 200 and r == [], (s, r))

# Invitations
s, r = appel("GET", "/rest/v1/invitations?select=email", None, I); verifier("invité : ne voit pas la liste", s == 200 and r == [], (s, r))
s, r = appel("POST", "/rest/v1/invitations", {"email": "x@example.com"}, I); verifier("invité : n'invite pas", s in (401, 403), (s, r))
s, r = appel("GET", "/rest/v1/invitations?select=email,admin", None, A); verifier("admin : voit la liste", s == 200 and len(r) >= 2 and any(x["email"] == "essai-invite@example.com" for x in r), (s, len(r)))
s, r = appel("POST", "/rest/v1/invitations", {"email": "Nouvelle@Example.com"}, A); verifier("admin : adresse non normalisée refusée", s == 400, (s, r))
s, r = appel("POST", "/rest/v1/invitations", {"email": "nouvelle@example.com"}, A, {"Prefer": "return=minimal"}); verifier("admin : invite", s == 201, (s, r))
s, r = appel("PATCH", "/rest/v1/invitations?email=eq.essai-admin@example.com", {"admin": False}, A, {"Prefer": "return=representation"}); verifier("admin : ne se rétrograde pas", s == 200 and r == [], (s, r))
s, r = appel("DELETE", "/rest/v1/invitations?email=eq.essai-admin@example.com", None, A, {"Prefer": "return=representation"}); verifier("admin : ne se retire pas", s == 200 and r == [], (s, r))
s, r = appel("DELETE", "/rest/v1/invitations?email=eq.nouvelle@example.com", None, A, {"Prefer": "return=representation"}); verifier("admin : retire une invitation", s == 200 and len(r) == 1, (s, r))

# Progression
uidI, uidX, uidA = invite["user"]["id"], intrus["user"]["id"], admin["user"]["id"]
s, r = appel("POST", "/rest/v1/progressions", {"etat": {"v": 1, "maj": 5}}, I, P); verifier("invité : enregistre sa progression", s in (200, 201, 204), (s, r))
s, r = appel("POST", "/rest/v1/progressions", {"etat": {"v": 1, "maj": 6}}, I, P); verifier("invité : la met à jour", s in (200, 201, 204), (s, r))
s, r = appel("GET", "/rest/v1/progressions?select=user_id,etat", None, I); verifier("invité : relit la sienne", s == 200 and len(r) == 1 and r[0]["etat"]["maj"] == 6, (s, r))
s, r = appel("GET", "/rest/v1/progressions?select=user_id", None, A); verifier("admin : ne voit pas celle des autres", s == 200 and all(x["user_id"] == uidA for x in r), (s, r))
s, r = appel("POST", "/rest/v1/progressions", {"user_id": uidI, "etat": {"v": 1}}, A, P); verifier("admin : n'écrit pas celle d'un autre", s in (401, 403), (s, r))
s, r = appel("PATCH", "/rest/v1/progressions?user_id=eq." + uidI, {"user_id": uidA}, I, {"Prefer": "return=representation"}); verifier("invité : ne réattribue pas sa ligne", s in (401, 403), (s, r))
s, r = appel("POST", "/rest/v1/progressions", {"etat": {"v": 1}}, X, P); verifier("intrus : n'enregistre rien", s in (401, 403), (s, r))

# Jury : journal et plafonds
s, r = appel("POST", "/rest/v1/rpc/jury_reserver", {"p_epreuve": "e1", "p_type": "question"}, X); verifier("intrus : pas de réservation", s == 200 and r == {"ok": False, "raison": "non_autorise"}, (s, r))
s, r = appel("POST", "/rest/v1/rpc/jury_reserver", {"p_epreuve": "e1", "p_type": "question"}, I); verifier("invité : réserve un appel", s == 200 and r.get("ok") and isinstance(r.get("restant"), int), (s, r)); idr = r.get("id"); restant = r.get("restant")
s, r = appel("POST", "/rest/v1/rpc/jury_reserver", {"p_epreuve": "e2", "p_type": "relecture"}, I); verifier("invité : un travail sur le dossier compte cinq échanges", s == 200 and r.get("ok") and r.get("restant") == restant - 5, (s, r, restant))
s, r = appel("POST", "/rest/v1/rpc/jury_reserver", {"p_epreuve": "e2", "p_type": "autre"}, I); verifier("invité : type d'appel inconnu refusé", s == 200 and r == {"ok": False, "raison": "demande_invalide"}, (s, r))
s, r2 = appel("POST", "/rest/v1/rpc/jury_consigner", {"p_id": idr, "p_entree": 1200, "p_sortie": 300, "p_modele": "essai"}, A); 
s, r = appel("GET", "/rest/v1/jury_appels?select=id,tokens_entree&id=eq.%s" % idr, None, I); verifier("un autre ne consigne pas à sa place", s == 200 and r and r[0]["tokens_entree"] is None, (s, r))
s, r2 = appel("POST", "/rest/v1/rpc/jury_consigner", {"p_id": idr, "p_entree": 1200, "p_sortie": 300, "p_modele": "essai"}, I)
s, r = appel("GET", "/rest/v1/jury_appels?select=id,tokens_entree&id=eq.%s" % idr, None, I); verifier("invité : consommation consignée", s == 200 and r and r[0]["tokens_entree"] == 1200, (s, r))
s, r = appel("DELETE", "/rest/v1/jury_appels?id=eq.%s" % idr, None, I, {"Prefer": "return=representation"}); verifier("invité : n'efface pas le journal", s in (401, 403) or r == [], (s, r))
s, r = appel("POST", "/rest/v1/jury_appels", {"user_id": uidI, "epreuve": "e1", "type": "question"}, I); verifier("invité : n'écrit pas dans le journal", s in (401, 403), (s, r))
s, r = appel("GET", "/rest/v1/jury_appels?select=id", None, A); verifier("admin : voit le journal", s == 200 and len(r) >= 1, (s, r))
s, r = appel("GET", "/rest/v1/jury_appels?select=id", None, X); verifier("intrus : journal vide", s == 200 and r == [], (s, r))
s, r = appel("GET", "/rest/v1/reglages?select=*", None, A, {"Accept-Profile": "private"}); verifier("schéma private non exposé", s in (400, 403, 404, 406), (s, r))
print("TOUT EST BON" if ok else "DES VERIFICATIONS ONT ECHOUE")
