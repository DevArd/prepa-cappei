import json, os, sys, urllib.request, urllib.error
URL = "https://ekueytadcmacczuwnzov.supabase.co"
CLE = "sb_publishable_U5EL4vFhcfzNqBJxI4DG8g_IRtaaEVl"
MDP = os.environ.get("ESSAI_MDP")  # mot de passe des comptes d'essai, jamais écrit dans le dépôt

def appel(methode, chemin, corps=None, jeton=None, entetes=None):
    h = {"apikey": CLE, "Content-Type": "application/json"}
    if jeton: h["Authorization"] = "Bearer " + jeton
    if entetes: h.update(entetes)
    d = json.dumps(corps).encode() if corps is not None else None
    r = urllib.request.Request(URL + chemin, data=d, method=methode, headers=h)
    try:
        with urllib.request.urlopen(r, timeout=60) as rep:
            t = rep.read().decode()
            return rep.status, (json.loads(t) if t else None)
    except urllib.error.HTTPError as e:
        t = e.read().decode()
        try: return e.code, json.loads(t)
        except Exception: return e.code, t

def connexion(email):
    s, r = appel("POST", "/auth/v1/token?grant_type=password", {"email": email, "password": MDP})
    assert s == 200, (s, r)
    return r
