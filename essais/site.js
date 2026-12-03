const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const BASE = "http://127.0.0.1:8770/", REF = "ekueytadcmacczuwnzov";
const sessions = JSON.parse(fs.readFileSync(path.join(__dirname, "sessions.json"), "utf8"));
const VUES = path.join(__dirname, "vues"); fs.mkdirSync(VUES, { recursive: true });
let ok = true;
const verifier = (nom, cond, detail) => { console.log((cond ? "OK    " : "ECHEC ") + nom + (cond ? "" : "  -> " + JSON.stringify(detail))); if (!cond) ok = false; };

async function ouvrir(navigateur, qui, opts = {}) {
  const ctx = await navigateur.newContext({ viewport: opts.viewport || { width: 1200, height: 900 }, deviceScaleFactor: 1, locale: "fr-FR" });
  if (qui) await ctx.addInitScript(([cle, s]) => { if (!sessionStorage.getItem("deja")) { localStorage.setItem(cle, s); sessionStorage.setItem("deja", "1"); } },
    ["sb-" + REF + "-auth-token", JSON.stringify(sessions[qui])]);
  const page = await ctx.newPage();
  const erreurs = [];
  page.on("console", m => { if (m.type() === "error") erreurs.push(m.text()); });
  page.on("pageerror", e => erreurs.push("pageerror: " + e.message));
  await page.goto(BASE);
  return { ctx, page, erreurs };
}
const texte = (page) => page.locator("#vue").innerText();

(async () => {
  const navigateur = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: "127.0.0.1,localhost" } });

  // 1. Sans session : écran de connexion
  {
    const { ctx, page, erreurs } = await ouvrir(navigateur, null);
    await page.waitForSelector("#connexion-email");
    verifier("connexion : écran affiché, rubriques masquées", await page.locator(".nav").isHidden() && (await texte(page)).includes("réservé aux personnes invitées"));
    await page.screenshot({ path: path.join(VUES, "connexion.png") });
    // refus simulé (comme le ferait le contrôle des invitations)
    await page.route("**/auth/v1/otp**", r => r.fulfill({ status: 403, contentType: "application/json", body: JSON.stringify({ code: 403, error_code: "hook_payload_invalid_content_type", msg: "Cette adresse ne figure pas sur la liste des personnes autorisées." }) }));
    await page.fill("#connexion-email", "Inconnue@Example.com"); await page.click("button[type=submit]");
    await page.waitForSelector(".note.erreur");
    verifier("connexion : refus expliqué", (await texte(page)).includes("ne figure pas sur la liste"), await texte(page));
    await page.unroute("**/auth/v1/otp**");
    let envoye = null;
    await page.route("**/auth/v1/otp**", r => { envoye = r.request().postDataJSON(); r.fulfill({ status: 200, contentType: "application/json", body: "{}" }); });
    await page.fill("#connexion-email", "Essai-Invite@Example.com"); await page.click("button[type=submit]");
    await page.waitForSelector("#connexion-code");
    verifier("connexion : adresse normalisée, étape du code", envoye && envoye.email === "essai-invite@example.com" && (await texte(page)).includes("essai-invite@example.com"), envoye);
    await page.screenshot({ path: path.join(VUES, "connexion-code.png") });
    verifier("connexion : aucune erreur de page", erreurs.filter(e => !/403/.test(e)).length === 0, erreurs);
    await ctx.close();
  }

  // 2. Personne invitée
  {
    const { ctx, page, erreurs } = await ouvrir(navigateur, "invite");
    await page.waitForSelector(".nav:not([hidden])", { timeout: 30000 });
    const t = await texte(page);
    verifier("invité : accueil chargé depuis la base", !t.includes("Chargement") && t.length > 200, t.slice(0, 200));
    verifier("invité : pied de page avec le compte", (await page.locator("#pied-compte").innerText()).includes("essai-invite@example.com") && !(await page.locator("#pied-compte").innerText()).includes("Administration"));
    await page.screenshot({ path: path.join(VUES, "accueil.png"), fullPage: true });
    await page.goto(BASE + "#fiches"); await page.waitForTimeout(300);
    const nbFiches = await page.locator('#vue a[href^="#f-"]').count();
    verifier("invité : 46 fiches listées", nbFiches === 46, nbFiches);
    await page.locator('#vue a[href^="#f-"]').first().click(); await page.waitForTimeout(300);
    verifier("invité : une fiche s'ouvre", (await page.locator("#vue h1").innerText()).length > 5);
    await page.goto(BASE + "#sigles"); await page.waitForTimeout(300);
    verifier("invité : sigles affichés", (await page.locator(".sigles > div").count()) === 74, await page.locator(".sigles > div").count());
    // un quiz, pour produire de la progression
    await page.goto(BASE + "#quiz"); await page.waitForTimeout(300);
    await page.locator("#vue button.btn").first().click(); await page.waitForTimeout(300);
    const choix = page.locator("#vue .choix button, #vue button.choix");
    const n = await choix.count();
    verifier("invité : une question de quiz avec 4 choix", n === 4, n);
    if (n) await choix.first().click();
    await page.waitForTimeout(4500);
    verifier("invité : progression confirmée dans le compte", (await page.locator("#pied-sync").innerText()).includes("dans votre compte"), await page.locator("#pied-sync").innerText());
    // administration fermée
    await page.goto(BASE + "#admin"); await page.waitForTimeout(500);
    verifier("invité : pas d'administration", !(await texte(page)).includes("Personnes invitées"));
    // jury : réponse réelle du serveur (clé non posée), puis réponses simulées pour le défilement
    await page.goto(BASE + "#jury"); await page.waitForTimeout(300);
    await page.locator("#vue button", { hasText: "Entretien simulé" }).first().click();
    await page.fill("#jury-contexte", "Coordonnatrice d'ULIS école, 12 élèves.");
    await page.fill("#jury-presentation", "Séance de lecture compréhension avec quatre élèves d'ULIS, co-intervention avec l'enseignante de CE2, supports adaptés et étayage différencié selon les besoins.");
    await page.locator("#vue button[type=submit]").click();
    await page.waitForSelector(".note.erreur", { timeout: 30000 });
    verifier("jury : message clair tant que la clé n'est pas posée", (await texte(page)).includes("pas encore activé"), await texte(page));
    let demande = null;
    await page.route("**/functions/v1/jury", async r => {
      demande = r.request().postDataJSON();
      const bilan = demande.type === "bilan";
      const lignes = bilan
        ? [{ t: "delta", v: "## Points d'appui\n- Présentation " }, { t: "delta", v: "claire" }, { t: "fin", texte: "## Points d'appui\n- Présentation claire\n## Axes de progrès\n- Préciser l'évaluation", restant: 7 }]
        : [{ t: "delta", v: "Texte à effacer" }, { t: "reprise" }, { t: "delta", v: "Comment avez-vous " }, { t: "delta", v: "choisi vos supports ?" }, { t: "fin", texte: "Comment avez-vous choisi vos supports ?", restant: 8 }];
      await r.fulfill({ status: 200, contentType: "application/x-ndjson; charset=utf-8", body: lignes.map(l => JSON.stringify(l)).join("\n") + "\n" });
    });
    await page.locator("#vue button", { hasText: "Réessayer" }).click();
    await page.waitForSelector("#jury-reponse", { timeout: 15000 });
    const fil = await texte(page);
    verifier("jury : question reçue, texte repris proprement", fil.includes("Comment avez-vous choisi vos supports ?") && !fil.includes("Texte à effacer"), fil.slice(0, 400));
    verifier("jury : demande bien formée", demande && demande.epreuve && demande.type === "question" && demande.nb === 8 && demande.tours.length === 1 && demande.tours[0].role === "user" && !("system" in demande), demande);
    verifier("jury : échanges restants affichés", fil.includes("Il vous reste 8 échanges"), fil.slice(-300));
    await page.fill("#jury-reponse", "J'ai choisi des textes courts avec un lexique travaillé en amont.");
    await page.locator("#vue button[type=submit]").click();
    await page.waitForFunction(() => document.querySelectorAll("#vue .tour.jury").length === 2 && document.getElementById("jury-reponse"), null, { timeout: 15000 });
    await page.fill("#jury-reponse", "Les élèves ont progressé en fluence, mesurée toutes les trois semaines.");
    await page.locator("#vue button", { hasText: "Terminer et obtenir le bilan" }).click();
    await page.waitForSelector(".bilan", { timeout: 15000 });
    verifier("jury : bilan affiché", (await texte(page)).includes("Points d'appui") && demande.type === "bilan" && demande.tours.length === 5, demande && demande.tours.length);
    await page.screenshot({ path: path.join(VUES, "bilan.png"), fullPage: true });
    await page.unroute("**/functions/v1/jury");
    verifier("invité : aucune erreur de page", erreurs.filter(e => !/503/.test(e)).length === 0, erreurs);
    // déconnexion
    await page.waitForTimeout(3500);
    await page.locator("#pied-compte button").click();
    await page.waitForSelector("#connexion-email", { timeout: 15000 });
    const reste = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith("prepa-cappei") || k.startsWith("sb-")));
    verifier("déconnexion : écran de connexion, appareil nettoyé", reste.length === 0, reste);
    await ctx.close();
  }

  // 3. Même personne, autre appareil : la progression revient du compte
  {
    const { ctx, page } = await ouvrir(navigateur, "invite", { viewport: { width: 390, height: 800 } });
    await page.waitForSelector(".nav:not([hidden])", { timeout: 30000 });
    await page.goto(BASE + "#jury"); await page.waitForTimeout(500);
    verifier("autre appareil : le bilan d'entretien est retrouvé", (await texte(page)).includes("Points d'appui") || (await texte(page)).includes("Vos derniers bilans"), (await texte(page)).slice(0, 300));
    await page.goto(BASE + "#accueil"); await page.waitForTimeout(400);
    const deborde = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    verifier("téléphone : pas de défilement horizontal", !deborde);
    await page.screenshot({ path: path.join(VUES, "accueil-telephone.png") });
    await ctx.close();
  }

  // 4. Personne non invitée
  {
    const { ctx, page, erreurs } = await ouvrir(navigateur, "intrus");
    await page.waitForSelector("text=Accès réservé", { timeout: 30000 });
    verifier("non invité : accès réservé, rubriques masquées", await page.locator(".nav").isHidden() && (await texte(page)).includes("essai-intrus@example.com"));
    await page.goto(BASE + "#fiches"); await page.waitForTimeout(500);
    verifier("non invité : aucune fiche", (await page.locator('#vue a[href^="#f-"]').count()) === 0);
    await page.screenshot({ path: path.join(VUES, "acces-reserve.png") });
    verifier("non invité : aucune erreur de page", erreurs.length === 0, erreurs);
    await ctx.close();
  }

  // 5. Administration
  {
    const { ctx, page, erreurs } = await ouvrir(navigateur, "admin");
    await page.waitForSelector(".nav:not([hidden])", { timeout: 30000 });
    verifier("admin : lien d'administration", (await page.locator("#pied-compte").innerText()).includes("Administration"));
    await page.locator("#pied-compte a").click();
    await page.waitForSelector("#invite-email", { timeout: 15000 });
    verifier("admin : liste des invitations", (await page.locator(".lignes").first().locator("> div").count()) === 2);
    await page.fill("#invite-email", "Essai-Nouveau@Example.com"); await page.fill("#invite-note", "essai");
    await page.locator("form button[type=submit]").click();
    await page.waitForSelector("text=peut maintenant se connecter", { timeout: 15000 });
    await page.waitForSelector("#invite-email");
    verifier("admin : invitation ajoutée", (await page.locator(".lignes").first().innerText()).includes("essai-nouveau@example.com"));
    await page.screenshot({ path: path.join(VUES, "administration.png"), fullPage: true });
    const ligne = page.locator(".lignes").first().locator("> div", { hasText: "essai-nouveau@example.com" });
    await ligne.locator("button").click(); await ligne.locator("button").click();
    await page.waitForSelector("text=n'a plus accès", { timeout: 15000 });
    await page.waitForSelector("#invite-email");
    verifier("admin : invitation retirée", !(await page.locator(".lignes").first().innerText()).includes("essai-nouveau@example.com"));
    await page.setInputFiles("#contenus-fichiers", [path.join(__dirname, "..", "data", "meta.json"), path.join(__dirname, "api.py")]);
    await page.locator("button", { hasText: "Publier les fichiers choisis" }).click();
    await page.waitForSelector("text=Publié : meta", { timeout: 15000 });
    verifier("admin : contenu publié, fichier étranger refusé", (await texte(page)).includes("Refusé : api.py"), (await texte(page)).slice(0, 300));
    verifier("admin : aucune erreur de page", erreurs.length === 0, erreurs);
    await ctx.close();
  }
  await navigateur.close();
  console.log(ok ? "TOUT EST BON" : "DES VERIFICATIONS ONT ECHOUE");
  process.exit(ok ? 0 : 1);
})().catch(e => { console.error("ARRET", e); process.exit(2); });
