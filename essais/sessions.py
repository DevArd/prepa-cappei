import json
from api import connexion
json.dump({n: connexion("essai-%s@example.com" % n) for n in ("admin", "invite", "intrus")}, open("sessions.json", "w"))
print("sessions prêtes")
