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
const deborde = (page) => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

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
    // menu
    verifier("menu : six rubriques, sans débordement", (await page.locator(".nav a").count()) === 6 && !(await deborde(page)), await page.locator(".nav a").count());
    // toutes les demandes à Claude sont simulées ici : la fonction réelle est essayée par dossier.py
    let demande = null, refus = null;
    await page.route("**/functions/v1/jury", async r => {
      demande = r.request().postDataJSON();
      if (refus) return r.fulfill({ status: 429, contentType: "application/json", body: JSON.stringify({ code: refus }) });
      const lignes = demande.type === "bilan"
        ? [{ t: "delta", v: "## Points d'appui\n- Présentation " }, { t: "delta", v: "claire" }, { t: "fin", texte: "## Points d'appui\n- Présentation claire\n## Axes de progrès\n- Préciser l'évaluation", restant: 7 }]
        : demande.type === "relecture"
        ? [{ t: "delta", v: "## Vue d'ensemble\nVotre dossier " }, { t: "delta", v: "cherche à montrer" }, { t: "fin", texte: "## Vue d'ensemble\nVotre dossier cherche à montrer un travail.\n## Trois priorités\n- **Stabiliser la question.** Choisissez.", restant: 30 }]
        : demande.type === "anticipation"
        ? [{ t: "delta", v: "## Questions probables\n" }, { t: "fin", texte: "## Questions probables\n- **Quelle est exactement votre question ?** Le texte hésite.\n## Pour vous préparer\nFixez votre question.", restant: 25, tronque: true }]
        : [{ t: "delta", v: "Texte à effacer" }, { t: "reprise" }, { t: "delta", v: "Comment avez-vous " }, { t: "delta", v: "choisi vos supports ?" }, { t: "fin", texte: "Comment avez-vous choisi vos supports ?", restant: 8 }];
      await new Promise(f => setTimeout(f, 150));
      await r.fulfill({ status: 200, contentType: "application/x-ndjson; charset=utf-8", body: lignes.map(l => JSON.stringify(l)).join("\n") + "\n" });
    });

    // auto-positionnement
    await page.goto(BASE + "#position"); await page.waitForSelector(".comp");
    verifier("positionnement : 20 compétences, 4 niveaux chacune", (await page.locator(".comp").count()) === 20 && (await page.locator(".comp input[type=radio]").count()) === 80);
    verifier("positionnement : la situation à citer n'apparaît qu'après le choix", await page.locator("#pos-note-a1-1").isHidden());
    await page.locator('input[name="pos-a1-1"][value="1"]').check();
    await page.locator('input[name="pos-a1-2"][value="4"]').check();
    await page.locator('input[name="pos-a2-1"][value="2"]').check();
    await page.fill("#pos-note-a1-1", "Conseil des maîtres sur le projet d'école");
    verifier("positionnement : compte tenu à jour", (await texte(page)).includes("3 sur 20 compétences situées"), (await texte(page)).slice(0, 200));
    await page.screenshot({ path: path.join(VUES, "position.png"), fullPage: true });

    // plan de révision : sans date, puis avec une épreuve dans six semaines
    await page.goto(BASE + "#plan"); await page.waitForSelector("#date-examen");
    verifier("plan : sans date, il la demande", (await texte(page)).includes("Indiquez la date de votre première épreuve") && (await texte(page)).includes("Par où commencer"));
    const auj = new Date(), decalage = (auj.getDay() + 6) % 7;
    const epreuve = new Date(auj.getFullYear(), auj.getMonth(), auj.getDate() - decalage + 40);
    const iso = epreuve.getFullYear() + "-" + String(epreuve.getMonth() + 1).padStart(2, "0") + "-" + String(epreuve.getDate()).padStart(2, "0");
    await page.fill("#date-examen", iso);
    await page.locator(".rebours button", { hasText: "Enregistrer" }).click();
    await page.waitForSelector(".taches");
    let plan = await texte(page);
    verifier("plan : six semaines, dix fiches cette semaine", plan.includes("Il vous reste 6 semaines") && plan.includes("Lire 10 fiches (0 lue)"), plan.slice(0, 500));
    verifier("plan : la question de quiz déjà faite est comptée", /Répondre à \d+ questions de quiz \(1 faite\)/.test(plan), plan.slice(0, 900));
    const liste = await page.locator(".taches > li").nth(1).locator("ul.mini a").allInnerTexts();
    verifier("plan : d'abord l'examen, puis les fiches de la compétence la moins sûre", liste.length === 10 && liste[0].includes("CAPPEI") && liste.slice(7).some(t => /personne ressource/i.test(t)), liste);
    verifier("plan : cinq semaines suivantes, la dernière pour réviser", (await page.locator("#vue details").count()) === 5 && (await page.locator("#vue details").last().innerText()).includes("dernière semaine"));
    verifier("plan : compétences à consolider", plan.includes("Vos compétences à consolider") && plan.includes("1 · À découvrir") && plan.includes("2 · Connu") && !plan.includes("4 · Solide"));
    await page.screenshot({ path: path.join(VUES, "plan.png"), fullPage: true });
    await page.locator(".taches .agir a", { hasText: /^Lire$/ }).click();
    await page.locator("#vue button", { hasText: "J'ai lu cette fiche" }).click();
    await page.goto(BASE + "#plan"); await page.waitForSelector(".taches");
    plan = await texte(page);
    verifier("plan : la fiche lue est cochée, l'objectif ne bouge pas", plan.includes("Lire 10 fiches (1 lue)") && (await page.locator(".taches .pastille.ok").count()) === 1, plan.slice(0, 500));
    await page.goto(BASE + "#accueil"); await page.waitForSelector("#carte-plan");
    verifier("accueil : la semaine est résumée", (await page.locator("#carte-plan").innerText()).includes("lire 10 fiches (1 lue)"), await page.locator("#carte-plan").innerText());
    await page.screenshot({ path: path.join(VUES, "accueil-plan.png"), fullPage: true });

    // atelier dossier
    await page.goto(BASE + "#dossier"); await page.waitForSelector(".etapes");
    verifier("dossier : six étapes, relecture fermée tant que le texte manque", (await page.locator(".etapes li").count()) === 6 && await page.locator("[data-travail=relecture]").isDisabled() && await page.locator("[data-travail=anticipation]").isDisabled());
    await page.locator(".etapes a").first().click(); await page.waitForSelector("#dossier-texte");
    verifier("dossier : étape guidée", (await texte(page)).includes("Questions pour vous guider") && (await texte(page)).includes("Pièges à éviter") && /étape 1 sur 6/i.test(await texte(page)));
    const T1 = "J'exerce comme coordonnatrice d'une ULIS école qui accueille douze élèves de sept à onze ans. L'école compte neuf classes. Chaque élève est inscrit dans sa classe de référence et vient dans le dispositif pour des temps de regroupement. Je travaille avec une AESH collective et avec les enseignants des classes.";
    const T2 = "Trois élèves de cycle 3, A., B. et C., décodent correctement mais ne comprennent pas les textes lus en classe de référence. Je me suis demandé comment travailler la compréhension de l'écrit dans le dispositif pour qu'ils participent aux séances de leur classe. Mon hypothèse de départ était qu'un enseignement explicite des stratégies les y aiderait.";
    await page.fill("#dossier-texte", T1);
    verifier("dossier : compteur de caractères", new RegExp(T1.length + " sur 12\\s000 caractères").test(await texte(page)), (await texte(page)).slice(-300));
    await page.locator("#vue a.btn", { hasText: "Étape suivante" }).click();
    await page.waitForFunction(() => document.querySelector("#vue h1").textContent.includes("question professionnelle"));
    await page.fill("#dossier-texte", T2);
    await page.goto(BASE + "#dossier"); await page.waitForSelector(".etapes");
    verifier("dossier : avancement affiché", (await texte(page)).includes("2 sur 6 étapes rédigées") && (await page.locator(".etapes .pastille.ok").count()) === 2, (await texte(page)).slice(0, 400));
    await page.fill("#dossier-contexte", "Coordonnatrice d'ULIS école, 12 élèves.");
    refus = "plafond_personnel";
    await page.locator("[data-travail=relecture]").click();
    await page.waitForSelector(".note.erreur");
    verifier("dossier : plafond expliqué, texte conservé", (await texte(page)).includes("en compte cinq") && (await texte(page)).includes("Votre texte est conservé"));
    refus = null;
    await page.locator("#vue button", { hasText: "Réessayer" }).click();
    await page.waitForSelector("#resultat-relecture[open]", { timeout: 15000 });
    verifier("dossier : demande de relecture bien formée", demande && demande.type === "relecture" && demande.contexte === "Coordonnatrice d'ULIS école, 12 élèves." && demande.parties.length === 2
      && demande.parties[0].id === "contexte" && demande.parties[0].texte === T1 && demande.parties[1].id === "question" && !("tours" in demande) && !("epreuve" in demande), demande);
    verifier("dossier : relecture affichée et mise en forme", (await page.locator("#resultat-relecture h3").count()) === 2 && (await page.locator("#resultat-relecture strong").innerText()) === "Stabiliser la question."
      && (await texte(page)).includes("il vous en reste 30"), await page.locator("#resultat-relecture").innerText());
    await page.locator("[data-travail=anticipation]").click();
    await page.waitForSelector("#resultat-anticipation[open]", { timeout: 15000 });
    verifier("dossier : questions probables affichées, coupure signalée", demande.type === "anticipation" && (await page.locator("#resultat-anticipation").innerText()).includes("Quelle est exactement votre question ?")
      && (await page.locator("#resultat-anticipation").innerText()).includes("coupée avant la fin") && (await page.locator("[data-travail=relecture]").innerText()) === "Refaire");
    await page.screenshot({ path: path.join(VUES, "dossier.png"), fullPage: true });
    await page.goto(BASE + "#d-question"); await page.waitForSelector("#dossier-texte");
    verifier("dossier : le texte d'une étape est retrouvé", (await page.inputValue("#dossier-texte")) === T2);

    // texte complet : lecture, copie, fichier, impression
    await page.goto(BASE + "#dossier"); await page.waitForSelector(".etapes");
    await page.locator("#vue a", { hasText: "Voir et exporter le texte complet" }).click();
    await page.waitForSelector(".texte-dossier");
    const complet = (await texte(page));
    const nbMots = (T1.match(/\S+/g) || []).length + (T2.match(/\S+/g) || []).length;
    verifier("texte complet : les deux étapes rédigées, dans l'ordre, avec le décompte", (await page.locator(".texte-dossier").count()) === 2 && complet.indexOf(T1.trim()) > 0 && complet.indexOf(T2.trim()) > complet.indexOf(T1.trim())
      && complet.replace(/\s/g, " ").includes(nbMots + " mots") && new RegExp((T1.trim().length + T2.trim().length).toLocaleString("fr-FR").replace(/\s/g, "\\s") + " caractères").test(complet), complet.slice(0, 400));
    await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.locator("#vue button", { hasText: "Copier le texte" }).click();
    await page.waitForSelector("text=Texte copié");
    const copie = await page.evaluate(() => navigator.clipboard.readText());
    verifier("texte complet : la copie contient les titres et les deux textes", copie.includes("\n\n" + T1.trim()) && copie.includes(T2.trim()) && /^[^a-zà-ÿ\n]+\n\n/.test(copie), copie.slice(0, 200));
    const [fichier] = await Promise.all([page.waitForEvent("download"), page.locator("#vue button", { hasText: "Télécharger (.txt)" }).click()]);
    const octets = fs.readFileSync(await fichier.path());
    const contenu = octets.toString("utf8");
    verifier("texte complet : fichier .txt lisible partout (nom, encodage, fins de ligne)", fichier.suggestedFilename() === "dossier-cappei.txt" && octets[0] === 0xef && octets[1] === 0xbb && octets[2] === 0xbf
      && contenu.slice(1).replace(/\r\n/g, "\n") === copie && !/[^\r]\n/.test(contenu) && contenu.includes("\r\n"), [fichier.suggestedFilename(), contenu.slice(0, 120)]);
    await page.emulateMedia({ media: "print" });
    verifier("texte complet : à l'impression, il ne reste que les titres et le texte", await page.locator(".haut").isHidden() && await page.locator("#vue button").first().isHidden() && await page.locator(".texte-dossier").first().isVisible() && await page.locator("#vue h2").first().isVisible());
    await page.emulateMedia({ media: null });
    await page.screenshot({ path: path.join(VUES, "dossier-texte.png"), fullPage: true });
    await page.locator("#vue a", { hasText: "Modifier" }).nth(1).click(); await page.waitForSelector('#dossier-texte[data-etape="question"]');
    verifier("texte complet : « Modifier » ramène à l'étape", (await page.inputValue("#dossier-texte")) === T2);
    await page.screenshot({ path: path.join(VUES, "etape.png"), fullPage: true });

    // du dossier à l'entretien simulé de l'épreuve 2
    await page.goto(BASE + "#dossier"); await page.waitForSelector(".etapes");
    await page.locator("#vue button", { hasText: "M'entraîner à l'entretien sur ce dossier" }).click();
    await page.waitForSelector("#jury-presentation");
    const pres = await page.inputValue("#jury-presentation");
    verifier("entretien : présentation préremplie depuis le dossier", pres.includes("SITUER VOTRE ACTION") && pres.includes(T1) && pres.includes(T2) && (await texte(page)).includes("ÉPREUVE 2"), pres.slice(0, 200));
    refus = "non_configure";
    await page.locator("#vue button[type=submit]").click();
    await page.waitForSelector(".note.erreur", { timeout: 30000 });
    verifier("jury : message clair si le jury n'est pas activé", (await texte(page)).includes("pas encore activé"), await texte(page));
    refus = null;
    await page.locator("#vue button", { hasText: "Réessayer" }).click();
    await page.waitForSelector("#jury-reponse", { timeout: 15000 });
    const fil = await texte(page);
    verifier("jury : question reçue, texte repris proprement", fil.includes("Comment avez-vous choisi vos supports ?") && !fil.includes("Texte à effacer"), fil.slice(0, 400));
    verifier("jury : demande bien formée", demande && demande.epreuve === "e2" && demande.type === "question" && demande.nb === 8 && demande.tours.length === 1 && demande.tours[0].role === "user" && !("system" in demande), demande);
    verifier("jury : échanges restants affichés", fil.includes("Il vous reste 8 échanges"), fil.slice(-300));
    await page.fill("#jury-reponse", "J'ai choisi des textes courts avec un lexique travaillé en amont.");
    await page.locator("#vue button[type=submit]").click();
    await page.waitForFunction(() => document.querySelectorAll("#vue .tour.jury").length === 2 && document.getElementById("jury-reponse"), null, { timeout: 15000 });
    await page.fill("#jury-reponse", "Les élèves ont progressé en fluence, mesurée toutes les trois semaines.");
    await page.locator("#vue button", { hasText: "Terminer et obtenir le bilan" }).click();
    await page.waitForSelector(".bilan", { timeout: 15000 });
    verifier("jury : bilan affiché", (await texte(page)).includes("Points d'appui") && demande.type === "bilan" && demande.tours.length === 5, demande && demande.tours.length);
    await page.screenshot({ path: path.join(VUES, "bilan.png"), fullPage: true });
    await page.goto(BASE + "#plan"); await page.waitForSelector(".taches");
    verifier("plan : entretien et dossier de la semaine cochés", (await page.locator(".taches li.fait").count()) === 2 && (await texte(page)).includes("Avancer votre dossier : étape 3"), await page.locator(".taches").innerText());
    await page.unroute("**/functions/v1/jury");
    verifier("invité : aucune erreur de page", erreurs.filter(e => !/429/.test(e)).length === 0, erreurs);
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
    await page.goto(BASE + "#dossier"); await page.waitForSelector(".etapes");
    verifier("autre appareil : le dossier et ses retours sont retrouvés", (await texte(page)).includes("2 sur 6 étapes rédigées") && (await page.locator("#resultat-relecture").count()) === 1 && (await page.locator("#resultat-anticipation").count()) === 1);
    await page.goto(BASE + "#position"); await page.waitForSelector(".comp");
    verifier("autre appareil : le positionnement est retrouvé", (await page.locator('input[name="pos-a1-1"][value="1"]').isChecked()) && (await page.inputValue("#pos-note-a1-1")).includes("Conseil des maîtres"));
    for (const largeur of [390, 320]) {
      await page.setViewportSize({ width: largeur, height: 800 });
      for (const vue of ["accueil", "dossier", "dossier-texte", "d-question", "position", "plan", "jury", "fiches"]) {
        await page.goto(BASE + "#" + vue); await page.waitForTimeout(350);
        verifier("téléphone " + largeur + " px, " + vue + " : pas de défilement horizontal", !(await deborde(page)));
        if (largeur === 390) await page.screenshot({ path: path.join(VUES, "tel-" + vue + ".png"), fullPage: vue !== "accueil" });
      }
    }
    await page.locator("#taille").click(); await page.locator("#taille").click();
    for (const vue of ["accueil", "position", "plan", "dossier", "dossier-texte"]) {
      await page.goto(BASE + "#" + vue); await page.waitForTimeout(350);
      verifier("téléphone 320 px, très grand texte, " + vue + " : pas de défilement horizontal", !(await deborde(page)));
    }
    await page.screenshot({ path: path.join(VUES, "tel-320-grand.png") });
    // ordinateur : le menu à six rubriques tient à toutes les largeurs et tailles de texte
    for (const largeur of [860, 1024, 1280]) {
      await page.setViewportSize({ width: largeur, height: 800 });
      await page.goto(BASE + "#plan"); await page.waitForTimeout(350);
      const haut = await page.evaluate(() => document.querySelector(".haut").getBoundingClientRect().height);
      verifier("ordinateur " + largeur + " px, très grand texte : pas de défilement horizontal (en-tête " + Math.round(haut) + " px)", !(await deborde(page)));
      await page.screenshot({ path: path.join(VUES, "ecran-" + largeur + "-grand.png") });
    }
    await page.locator("#taille").click();
    for (const largeur of [860, 1024, 1280]) {
      await page.setViewportSize({ width: largeur, height: 800 });
      await page.goto(BASE + "#dossier"); await page.waitForTimeout(350);
      const haut = await page.evaluate(() => document.querySelector(".haut").getBoundingClientRect().height);
      verifier("ordinateur " + largeur + " px, texte normal : menu sur une ligne (en-tête " + Math.round(haut) + " px)", !(await deborde(page)) && haut < 64, haut);
      await page.screenshot({ path: path.join(VUES, "ecran-" + largeur + ".png") });
    }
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
    verifier("admin : liste des invitations", (await page.locator(".lignes").first().locator("> div").count()) >= 2);
    await page.fill("#invite-email", "Essai-Nouveau@Example.com"); await page.fill("#invite-note", "essai");
    await page.locator("form button[type=submit]").click();
    await page.waitForSelector("text=peut maintenant se connecter", { timeout: 15000 });
    await page.waitForSelector("#invite-email");
    verifier("admin : invitation ajoutée", (await page.locator(".lignes").first().innerText()).includes("essai-nouveau@example.com"));
    const ligne = page.locator(".lignes").first().locator("> div", { hasText: "essai-nouveau@example.com" });
    await ligne.locator("button").click(); await ligne.locator("button").click();
    await page.waitForSelector("text=n'a plus accès", { timeout: 15000 });
    await page.waitForSelector("#invite-email");
    verifier("admin : invitation retirée", !(await page.locator(".lignes").first().innerText()).includes("essai-nouveau@example.com"));
    await page.setInputFiles("#contenus-fichiers", [path.join(__dirname, "..", "data", "meta.json"), path.join(__dirname, "api.py")]);
    await page.locator("button", { hasText: "Publier les fichiers choisis" }).click();
    await page.waitForSelector("text=Publié : meta", { timeout: 15000 });
    verifier("admin : contenu publié, fichier étranger refusé", (await texte(page)).includes("Refusé : api.py"), (await texte(page)).slice(0, 300));
    verifier("admin : neuf contenus, échanges pondérés expliqués", (await page.locator(".lignes").nth(1).locator("> div").count()) === 9 && (await texte(page)).includes("en compte cinq"));
    verifier("admin : aucune erreur de page", erreurs.length === 0, erreurs);
    await ctx.close();
  }
  await navigateur.close();
  console.log(ok ? "TOUT EST BON" : "DES VERIFICATIONS ONT ECHOUE");
  process.exit(ok ? 0 : 1);
})().catch(e => { console.error("ARRET", e); process.exit(2); });
