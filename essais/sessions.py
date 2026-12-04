"""Ouvre les sessions des comptes d'essai et remet leur progression à zéro, pour des essais qui partent du même point."""
import json, os, time
from api import appel, connexion
S = {n: connexion("essai-%s@example.com" % n) for n in ("admin", "invite", "intrus")}
json.dump(S, open(os.path.join(os.path.dirname(__file__), "sessions.json"), "w"))
for n in ("admin", "invite"):
    s, r = appel("POST", "/rest/v1/progressions", {"etat": {"v": 1, "maj": int(time.time() * 1000)}}, S[n]["access_token"],
                 {"Prefer": "resolution=merge-duplicates,return=minimal"})
    assert s in (200, 201, 204), (n, s, r)
print("sessions prêtes, progressions remises à zéro")
