// Deux appareils ouverts sur le même compte : aucun texte du dossier ne doit se perdre.
// Usage : ESSAI_MDP=… python3 essais/sessions.py && node essais/appareils.js (site servi sur le port 8770).
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const BASE = "http://127.0.0.1:8770/", REF = "ekueytadcmacczuwnzov";
const sessions = JSON.parse(fs.readFileSync(path.join(__dirname, "sessions.json"), "utf8"));
let ok = true;
const verifier = (nom, cond, detail) => { console.log((cond ? "OK    " : "ECHEC ") + nom + (cond ? "" : "  -> " + JSON.stringify(detail))); if (!cond) ok = false; };

async function appareil(navigateur, largeur) {
  const ctx = await navigateur.newContext({ viewport: { width: largeur, height: 850 }, locale: "fr-FR" });
  await ctx.addInitScript(([cle, s]) => { if (!sessionStorage.getItem("deja")) { localStorage.setItem(cle, s); sessionStorage.setItem("deja", "1"); } },
    ["sb-" + REF + "-auth-token", JSON.stringify(sessions.invite)]);
  const page = await ctx.newPage();
  page.erreurs = [];
  page.on("pageerror", e => page.erreurs.push(e.message));
  await page.goto(BASE); await page.waitForSelector(".nav:not([hidden])", { timeout: 30000 });
  return page;
}
// Attend que tout ce qui a été écrit sur l'appareil soit dans le compte.
const synchro = (page) => page.waitForFunction(() => {
  const k = Object.keys(localStorage).find(x => /^prepa-cappei:v2:[^:]+$/.test(x));
  return k && String(JSON.parse(localStorage.getItem(k)).maj) === localStorage.getItem(k + ":sync");
}, null, { timeout: 20000, polling: 250 });
const etape = async (page, id) => { await page.goto(BASE + "#d-" + id); await page.waitForSelector('#dossier-texte[data-etape="' + id + '"]'); };
const ecrire = async (page, id, texte) => { await etape(page, id); await page.fill("#dossier-texte", texte); await page.waitForTimeout(900); await synchro(page); };
const lire = async (page, id) => { await etape(page, id); return page.inputValue("#dossier-texte"); };
// Empêche un appareil de regarder si le compte a changé : il reste « en retard », comme un onglet oublié.
const aveugler = (page) => page.route(u => u.pathname.endsWith("/rest/v1/progressions") && u.search.includes("select=m"), r => r.abort());
const T = (nom) => nom + " : " + "texte d'essai rédigé sur cet appareil, assez long pour compter comme une étape rédigée. ".repeat(3);

(async () => {
  const navigateur = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: "127.0.0.1,localhost" } });
  const A = await appareil(navigateur, 1200);
  await ecrire(A, "contexte", T("contexte, ordinateur"));
  const B = await appareil(navigateur, 390);
  verifier("un second appareil reçoit le texte déjà écrit", (await lire(B, "contexte")) === T("contexte, ordinateur"));
  await aveugler(A); await aveugler(B);

  // 1. Chaque appareil modifie une étape différente, sans s'être mis à jour.
  await ecrire(A, "question", T("question, ordinateur"));
  await ecrire(B, "corpus", T("documents, téléphone"));
  verifier("étapes différentes : le téléphone garde la sienne et reçoit celle de l'ordinateur",
    (await lire(B, "corpus")) === T("documents, téléphone") && (await lire(B, "question")) === T("question, ordinateur") && (await B.locator("#autres-versions").count()) === 0);
  await A.reload(); await A.waitForSelector(".nav:not([hidden])");
  verifier("étapes différentes : l'ordinateur a les deux, sans version mise de côté",
    (await lire(A, "corpus")) === T("documents, téléphone") && (await lire(A, "question")) === T("question, ordinateur") && (await A.locator("#autres-versions").count()) === 0);

  // 2. Les deux appareils modifient la même étape.
  await ecrire(A, "analyse", T("analyse, ordinateur"));
  await ecrire(B, "analyse", T("analyse, téléphone"));
  await B.waitForSelector("#autres-versions", { timeout: 15000 });
  verifier("même étape : l'avertissement apparaît sans quitter la page ni perdre le curseur", await B.evaluate(() => document.activeElement && document.activeElement.id === "dossier-texte"));
  verifier("même étape : le texte le plus récent est gardé", (await lire(B, "analyse")) === T("analyse, téléphone"));
  verifier("même étape : l'autre texte est mis de côté, pas perdu", (await B.locator("#autres-versions").textContent()).includes("analyse, ordinateur"), await B.locator("#vue").innerText());
  await B.locator("#autres-versions summary").click();
  verifier("même étape : sur téléphone, la version mise de côté se lit sans défilement horizontal", await B.locator("#autres-versions button").first().isVisible() && !(await B.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
  fs.mkdirSync(path.join(__dirname, "vues"), { recursive: true });
  await B.locator("#autres-versions").scrollIntoViewIfNeeded();
  await B.screenshot({ path: path.join(__dirname, "vues", "tel-autre-version.png") });
  await B.goto(BASE + "#dossier"); await B.waitForSelector(".etapes");
  verifier("même étape : l'atelier le signale", (await B.locator(".etapes").innerText()).includes("une autre version a été mise de côté") && (await B.locator(".etapes .pastille.ok").count()) === 4, await B.locator(".etapes").innerText());

  // 3. L'ordinateur, resté sur l'étape, se met à jour en revenant au premier plan.
  await etape(A, "analyse");
  await A.unrouteAll();
  await A.waitForTimeout(15500);
  await A.evaluate(() => window.dispatchEvent(new Event("focus")));
  await A.waitForSelector("#autres-versions", { timeout: 15000 });
  verifier("retour au premier plan : l'ordinateur affiche le texte gardé et la version mise de côté",
    (await A.inputValue("#dossier-texte")) === T("analyse, téléphone") && (await A.locator("#autres-versions").textContent()).includes("analyse, ordinateur"));

  // 4. Reprendre l'autre version, puis supprimer celle qui reste de côté.
  await A.locator("#autres-versions summary").click();
  await A.locator("#autres-versions button", { hasText: "Reprendre cette version" }).click();
  await A.waitForFunction(() => document.getElementById("dossier-texte").value.includes("analyse, ordinateur"));
  verifier("reprendre : les deux textes échangent leur place", (await A.locator("#autres-versions").textContent()).includes("analyse, téléphone") && (await A.locator("#autres-versions details").count()) === 1);
  await A.locator("#autres-versions summary").click();
  await A.locator("#autres-versions button", { hasText: "Supprimer cette version" }).click();
  await A.locator("#autres-versions button", { hasText: "Confirmer la suppression" }).click();
  await A.waitForFunction(() => !document.getElementById("autres-versions"));
  await synchro(A);
  await B.reload(); await B.waitForSelector(".nav:not([hidden])");
  verifier("le choix fait sur l'ordinateur arrive sur le téléphone", (await lire(B, "analyse")) === T("analyse, ordinateur") && (await B.locator("#autres-versions").count()) === 0);

  // 5. Bilan : les quatre étapes sont identiques des deux côtés.
  const attendu = { contexte: T("contexte, ordinateur"), question: T("question, ordinateur"), corpus: T("documents, téléphone"), analyse: T("analyse, ordinateur") };
  for (const [nom, page] of [["ordinateur", A], ["téléphone", B]]) {
    const lu = {}; for (const id of Object.keys(attendu)) lu[id] = await lire(page, id);
    verifier(nom + " : les quatre étapes sont complètes", JSON.stringify(lu) === JSON.stringify(attendu), lu);
  }
  // 6. Première ouverture après la mise à jour du site : la copie de l'appareil n'a pas encore de repère.
  const sansRepere = (page, recul, texte) => page.evaluate(([recul, texte]) => {
    const k = Object.keys(localStorage).find(x => /^prepa-cappei:v2:[^:]+$/.test(x)), e = JSON.parse(localStorage.getItem(k));
    e.maj += recul; e.dossier.parties.contexte = texte; delete e.dossier.m; delete e.dossier.autres;
    localStorage.setItem(k, JSON.stringify(e)); localStorage.removeItem(k + ":sync");
  }, [recul, texte]);
  await sansRepere(B, -3600000, "Vieux texte resté sur le téléphone.");
  await B.reload(); await B.waitForSelector(".nav:not([hidden])");
  verifier("copie ancienne sans repère : le compte, plus récent, l'emporte, sans fausse alerte", (await lire(B, "contexte")) === T("contexte, ordinateur") && (await B.locator("#autres-versions").count()) === 0);
  await sansRepere(B, 3600000, T("contexte, écrit hors connexion"));
  await B.reload(); await B.waitForSelector(".nav:not([hidden])"); await synchro(B);
  await A.reload(); await A.waitForSelector(".nav:not([hidden])");
  verifier("copie sans repère plus récente que le compte : elle est gardée et envoyée", (await lire(A, "contexte")) === T("contexte, écrit hors connexion") && (await lire(A, "analyse")) === T("analyse, ordinateur"));
  verifier("aucune erreur de page", A.erreurs.length === 0 && B.erreurs.length === 0, A.erreurs.concat(B.erreurs));
  await navigateur.close();
  console.log(ok ? "TOUT EST BON" : "DES VERIFICATIONS ONT ECHOUE");
  process.exit(ok ? 0 : 1);
})().catch(e => { console.error("ARRET", e); process.exit(2); });
