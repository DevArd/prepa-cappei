/* Prépa CAPPEI : application. Tout texte affiché passe par textContent, jamais par innerHTML. */
(() => {
"use strict";

const CLE = "prepa-cappei:v2";
const INTERVALLES = [0, 1, 3, 7, 16, 35];   // jours avant la prochaine révision, selon le niveau 0 à 5
const TAILLE_SESSION = 10;
const TAILLES = [["100%", "normal"], ["112.5%", "grand"], ["125%", "très grand"]];
const FICHIERS = ["meta", "themes", "fiches", "quiz", "sigles", "jury", "referentiel", "dossier", "positionnement"];
const NIVEAUX = [   // échelle d'auto-positionnement : libellé court, phrase complète
  ["À découvrir", "Je ne saurais pas en parler."],
  ["Connu", "Je connais, sans exemple précis."],
  ["Avec exemple", "J'ai un exemple tiré de ma pratique."],
  ["Solide", "Je sais l'expliquer et le justifier devant un jury."]
];
const MIN_DOSSIER = 400;   // caractères, au total, avant de pouvoir demander une relecture
const SEUIL_ETAPE = 200;   // caractères à partir desquels une étape du dossier compte comme rédigée
const vue = document.getElementById("vue");
let D = null;           // contenu chargé
let session = null;     // session de quiz en cours
let prepa = null;       // écran de préparation d'entretien : { epreuve, texte }
let banque = null;      // identifiant de l'épreuve dont on affiche les questions types
let appel = null;       // appel à Claude en cours pour l'entretien : { ctl, type, texte, erreur }
let appelD = null;      // appel à Claude en cours pour le dossier, même forme
let aMontrer = null;    // résultat du dossier à faire défiler à l'écran : "relecture" ou "anticipation"

/* ---------- Outils ---------- */
function h(tag, attrs, ...enfants) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, "");
    else if (k === "value") el.value = v;
    else el.setAttribute(k, v);
  }
  for (const e of enfants.flat(Infinity)) {
    if (e == null || e === false) continue;
    el.append(e.nodeType ? e : document.createTextNode(String(e)));
  }
  return el;
}
function afficher(...noeuds) { vue.replaceChildren(...noeuds.flat(Infinity).filter(Boolean)); }
function melanger(t) { const a = t.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }
function isoLocal(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function jour() { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
function dateFr(iso) { const d = new Date(iso); return isNaN(d) ? "" : d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }); }
function nombre(n) { return n.toLocaleString("fr-FR"); }
function surVue(nom) { return (location.hash || "#accueil").slice(1) === nom; }
/* Les jours sont comptés en nombre de jours depuis 1970, à l'heure locale ; le jour 0 était un jeudi. */
function lundi(j) { return j - ((j + 3) % 7); }
function jourIso(iso) { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ""); return m ? Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000) : null; }
function jourDe(horodatage) { const d = new Date(horodatage); return isNaN(d) ? null : Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
function dateHeure(ms) { const d = new Date(ms); return isNaN(d) ? "date inconnue" : d.toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }); }
function dateJour(j) { return new Date(j * 86400000).toLocaleDateString("fr-FR", { timeZone: "UTC", day: "numeric", month: "long" }); }
function gras(s) { return String(s).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? h("strong", { text: p }) : p)); }
/* Texte simple -> paragraphes, listes à puces et intertitres. Tout passe par textContent. */
function texteRiche(txt) {
  const bloc = h("div", { class: "prose" });
  let ul = null, m;
  for (const brute of String(txt).split("\n")) {
    const l = brute.trim();
    if (!l) { ul = null; continue; }
    if ((m = l.match(/^#{1,4}\s+(.*)$/))) { ul = null; bloc.append(h("h3", null, gras(m[1]))); }
    else if ((m = l.match(/^[-•*]\s+(.*)$/))) { if (!ul) { ul = h("ul"); bloc.append(ul); } ul.append(h("li", null, gras(m[1]))); }
    else { ul = null; bloc.append(h("p", null, gras(l))); }
  }
  return bloc;
}
/* ---------- Connexion au serveur ---------- */
const CFG = window.PREPA_CAPPEI || {};
const sb = (window.supabase && CFG.url && CFG.cle) ? window.supabase.createClient(CFG.url, CFG.cle) : null;
let utilisateur = null;   // personne connectée : { id, email }
let acces = null;         // ses droits : { autorise, admin }
let connexion = { etape: "adresse", email: "", erreur: "", info: "" };
let restantJury = null;   // échanges avec le jury encore possibles aujourd'hui, quand le serveur l'a indiqué
let admin = { invitations: null, contenus: null, usage: null, erreur: "", message: "" };

/* ---------- Progression (appareil et compte) ---------- */
const etatVide = () => ({ v: 1, maj: 0, quiz: {}, lues: {}, examen: null, taille: 0, jury: { session: null, bilans: [], contexte: "" },
  /* Dossier : texte par étape (parties), heure de la dernière modification de chaque étape (m), versions mises de côté
     quand deux appareils ont modifié la même étape (autres), derniers retours, jour de la dernière modification (j). */
  dossier: { parties: {}, m: {}, autres: {}, relecture: null, anticipation: null, j: 0 },
  pos: {},        // auto-positionnement : { "a1-1": { n: 1 à 4, t: situation à citer, m: heure de modification } }
  hebdo: null }); // semaine en cours : { s: jour du lundi, q: réponses au quiz, cq et cf: objectifs fixés pour la semaine, ex: date d'épreuve prise en compte }
function normaliser(o) {
  const e = Object.assign(etatVide(), o || {});
  e.jury = Object.assign(etatVide().jury, e.jury || {});
  if (!Array.isArray(e.jury.bilans)) e.jury.bilans = [];
  if (!e.quiz || typeof e.quiz !== "object") e.quiz = {};
  if (!e.lues || typeof e.lues !== "object") e.lues = {};
  e.dossier = Object.assign(etatVide().dossier, e.dossier && typeof e.dossier === "object" ? e.dossier : {});
  for (const k of ["parties", "m", "autres"]) if (!e.dossier[k] || typeof e.dossier[k] !== "object" || Array.isArray(e.dossier[k])) e.dossier[k] = {};
  if (!e.pos || typeof e.pos !== "object") e.pos = {};
  if (!e.hebdo || typeof e.hebdo !== "object") e.hebdo = null;
  return e;
}
/* Chaque personne a sa propre copie sur l'appareil : deux comptes sur le même ordinateur ne se mélangent pas. */
function cleLocale() { return utilisateur ? CLE + ":" + utilisateur.id : null; }
function lire() { const k = cleLocale(); try { const t = k && localStorage.getItem(k); if (t) return normaliser(JSON.parse(t)); } catch (e) {} return etatVide(); }
let etat = etatVide();
let syncOk = false, syncConfirmee = false, minuterie = null, enAttente = false, ecriture = false, aRecrire = false;
/* Repère de synchronisation : la valeur « maj » de la dernière version que cet appareil a lue dans le compte ou y a écrite.
   null : aucune ligne connue dans le compte ; -1 : une ligne existe, sans repère exploitable. */
let base = null;
/* Vrai tant qu'une copie laissée sur l'appareil par l'ancienne version du site, sans repère, n'a pas été comparée au compte. */
let sansRepere = false;
function lireBase() { const k = cleLocale(); try { const t = k && localStorage.getItem(k + ":sync"); const n = t == null ? NaN : Number(t); return Number.isFinite(n) ? n : null; } catch (e) { return null; } }
function poserBase(v) {
  base = v;
  const k = cleLocale();
  try { if (k) { localStorage.setItem(k + ":sync", v == null ? "aucune" : String(v)); } } catch (e) {}
}
function planifier(ms) { enAttente = true; clearTimeout(minuterie); minuterie = setTimeout(pousser, ms); }
function enregistrer() {
  etat.maj = Date.now();
  const k = cleLocale();
  if (!k) return;
  try { localStorage.setItem(k, JSON.stringify(etat)); } catch (e) {}
  if (syncOk) planifier(2500);
}
/* Pendant la frappe d'un long texte, l'enregistrement attend une courte pause. */
let differe = null;
function enregistrerBientot() { clearTimeout(differe); differe = setTimeout(() => { differe = null; enregistrer(); }, 800); }
function enregistrerDiffere() { if (differe) { clearTimeout(differe); differe = null; enregistrer(); } }

/* Réunit deux versions de la progression qui ont divergé depuis « repere », la « maj » de leur dernière version
   commune. Rien de ce qui a été écrit d'un côté n'est perdu : quand la même étape du dossier a été modifiée
   des deux côtés, la plus récente est gardée et l'autre est mise de côté. */
function fusionner(a, b, repere) {
  const recent = b.maj > a.maj ? b : a, ancien = recent === a ? b : a;   // pour les réglages simples, la version la plus récente l'emporte
  const f = normaliser(JSON.parse(JSON.stringify(recent)));
  for (const [id, q] of Object.entries(ancien.quiz)) { const p = f.quiz[id]; if (!p || (q.n || 0) > (p.n || 0)) f.quiz[id] = q; }
  for (const [id, j] of Object.entries(ancien.lues)) if (!f.lues[id]) f.lues[id] = j;
  for (const [id, p] of Object.entries(ancien.pos)) { const q = f.pos[id]; if (!q || (p.m || 0) > (q.m || 0)) f.pos[id] = p; }
  if (ancien.hebdo && (!f.hebdo || ancien.hebdo.s > f.hebdo.s)) f.hebdo = ancien.hebdo;
  else if (ancien.hebdo && f.hebdo && ancien.hebdo.s === f.hebdo.s) f.hebdo.q = Math.max(f.hebdo.q || 0, ancien.hebdo.q || 0);
  /* Entretiens : tous les bilans, et l'entretien le plus avancé ou commencé le plus récemment. */
  const vus = new Set(f.jury.bilans.map(x => x.date));
  f.jury.bilans = f.jury.bilans.concat(ancien.jury.bilans.filter(x => !vus.has(x.date))).sort((x, y) => (x.date < y.date ? 1 : -1)).slice(0, 5);
  const sa = ancien.jury.session, sf = f.jury.session, neuf = x => x && Date.parse(x.debut) > repere;
  if (sa && sf && sa.debut === sf.debut) { if (sa.tours.length > sf.tours.length || (sa.termine && !sf.termine)) f.jury.session = sa; }
  else if (neuf(sa) && (!neuf(sf) || sa.debut > sf.debut)) f.jury.session = sa;
  /* Dossier, étape par étape. */
  const da = a.dossier, db = b.dossier, d = f.dossier, autres = {};
  const texte = (x, id) => (typeof x.parties[id] === "string" ? x.parties[id] : "");
  const heure = (e, id) => Number(e.dossier.m[id]) || (texte(e.dossier, id).trim() ? Number(e.maj) || 0 : 0);   // sans heure connue : celle de la version entière
  const deCote = (id, v) => { if (!v || typeof v.texte !== "string" || !v.texte.trim()) return; const l = autres[id] || (autres[id] = []); if (!l.some(x => x.texte === v.texte)) l.push({ texte: v.texte, date: Number(v.date) || 0 }); };
  for (const x of [da, db]) for (const [id, l] of Object.entries(x.autres)) if (Array.isArray(l)) l.forEach(v => deCote(id, v));
  d.parties = {}; d.m = {}; d.autres = {};
  for (const id of new Set(Object.keys(da.parties).concat(Object.keys(db.parties), Object.keys(da.m), Object.keys(db.m), Object.keys(autres)))) {
    const ta = texte(da, id), tb = texte(db, id), ha = heure(a, id), hb = heure(b, id);
    let garde = ta, quand = Math.max(ha, hb);
    if (ta !== tb) {
      const ca = ha > repere, cb = hb > repere;
      const prendA = ca !== cb ? ca : ha > hb;   // un seul côté a changé depuis le repère : c'est lui ; sinon, le plus récent
      garde = prendA ? ta : tb; quand = prendA ? ha : hb;
      if (ca === cb) deCote(id, prendA ? { texte: tb, date: hb } : { texte: ta, date: ha });
    }
    if (garde.trim()) d.parties[id] = garde;
    if (quand) d.m[id] = quand;
    const reste = (autres[id] || []).filter(v => v.texte !== garde).sort((x, y) => y.date - x.date).slice(0, 2);
    if (reste.length) d.autres[id] = reste;
  }
  for (const k of ["relecture", "anticipation"]) { const x = da[k], y = db[k]; d[k] = !x ? y : !y ? x : (x.date >= y.date ? x : y); }
  d.j = Math.max(da.j || 0, db.j || 0);
  return f;
}
/* Prend en compte la version du compte : elle remplace celle de l'appareil s'il n'a rien de neuf, sinon les deux sont réunies. */
function integrer(d) {
  enregistrerDiffere();
  const distant = normaliser(d), dm = Number(distant.maj), avant = etat, ancienne = sansRepere;
  sansRepere = false;
  /* Copie sans repère : on ne sait pas ce qu'elle a de neuf. Comme avant, la plus récente des deux l'emporte, une seule fois. */
  if (!etat.maj || (base != null && etat.maj === base) || (ancienne && dm > etat.maj)) etat = distant;                 // rien de neuf sur cet appareil
  else if (dm === etat.maj || (base != null && dm === base) || ancienne) { /* le compte n'a pas changé : l'appareil est à jour ou en avance */ }
  else { etat = fusionner(etat, distant, base > 0 ? base : 0); etat.maj = Math.max(Date.now(), (dm || 0) + 1); }
  /* Un entretien en cours garde le même objet : la page ouverte continue d'y écrire. */
  const sa = avant.jury.session, sn = etat.jury.session;
  if (sa && sn && sa !== sn && sa.debut === sn.debut && sa.tours.length === sn.tours.length) etat.jury.session = sa;
  poserBase(Number.isFinite(dm) ? dm : -1);
  try { localStorage.setItem(cleLocale(), JSON.stringify(etat)); } catch (e) {}
  appliquerTaille();
}
/* Après une mise à jour venue du compte, on redessine la page, sauf si la personne est en train d'écrire
   dans un champ que cette mise à jour ne touche pas. */
function apresFusion() {
  if (!D) return;
  const a = document.activeElement, saisie = a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && a.type !== "radio" && a.type !== "checkbox"));
  const z = document.getElementById("dossier-texte");
  if (!saisie || (z && z.value !== texteEtape(z.dataset.etape))) { rendre(); return; }
  /* Étape en cours d'écriture, texte inchangé : si une version vient d'être mise de côté, on l'annonce sans déplacer le curseur. */
  if (a === z && document.querySelectorAll("#autres-versions details").length !== versionsDeCote(z.dataset.etape).length) {
    const debut = z.selectionStart, fin = z.selectionEnd, haut = z.scrollTop;
    rendre();
    const n = document.getElementById("dossier-texte");
    if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(debut, fin); } catch (e) {} n.scrollTop = haut; }
  }
}
/* Écrit la progression dans le compte, à condition qu'il n'ait pas changé depuis le repère ; sinon, reprend
   d'abord sa version. Un autre appareil ne peut donc pas être écrasé sans avoir été lu. Rend true si c'est écrit. */
async function ecrire(moi) {
  for (let essai = 0; essai < 3; essai++) {
    const copie = JSON.parse(JSON.stringify(etat)), ligne = { etat: copie, maj: new Date().toISOString() };
    if (base == null) {
      const r = await sb.from("progressions").insert(Object.assign({ user_id: moi }, ligne));
      if (!utilisateur || utilisateur.id !== moi) return false;
      if (!r.error) { poserBase(copie.maj); return true; }
      if (r.error.code !== "23505") return false;
    } else {
      let q = sb.from("progressions").update(ligne).eq("user_id", moi);
      if (base >= 0) q = q.eq("etat->>maj", String(base));
      const r = await q.select("user_id");
      if (!utilisateur || utilisateur.id !== moi || r.error) return false;
      if (r.data && r.data.length) { poserBase(copie.maj); return true; }
    }
    const d = await sb.from("progressions").select("etat").eq("user_id", moi).maybeSingle();
    if (d.error || !utilisateur || utilisateur.id !== moi) return false;
    if (!d.data) { poserBase(null); continue; }
    integrer(d.data.etat); apresFusion();
  }
  return false;
}
async function pousser() {
  clearTimeout(minuterie); enAttente = false;
  if (!sb || !utilisateur || !syncOk) return;
  if (ecriture) { aRecrire = true; return; }
  ecriture = true; aRecrire = false;
  const moi = utilisateur.id;
  let echec = false;
  try { echec = !(await ecrire(moi)); } catch (e) { echec = true; }
  ecriture = false;
  if (!utilisateur || utilisateur.id !== moi) return;
  syncConfirmee = !echec;
  piedSync();
  if (echec) planifier(30000);
  else if (aRecrire || etat.maj !== base) await pousser();
}
async function initSync() {
  const moi = utilisateur.id;
  try {
    const r = await sb.from("progressions").select("etat").eq("user_id", moi).maybeSingle();
    if (r.error || !utilisateur || utilisateur.id !== moi) return;
    syncOk = true;
    if (!r.data) { sansRepere = false; poserBase(null); if (etat.maj) pousser(); }
    else {
      integrer(r.data.etat);
      if (etat.maj !== base) pousser(); else syncConfirmee = true;
    }
    piedSync();
  } catch (e) {}
}
/* Quand on revient sur la page ou sur le dossier, on regarde si un autre appareil a écrit entre-temps. */
let dernierControle = 0;
async function verifierDistant() {
  if (!sb || !utilisateur || !syncOk || !D || ecriture || Date.now() - dernierControle < 15000) return;
  dernierControle = Date.now();
  const moi = utilisateur.id, encore = () => utilisateur && utilisateur.id === moi && !ecriture;
  try {
    const r = await sb.from("progressions").select("m:etat->>maj").eq("user_id", moi).maybeSingle();
    if (r.error || !r.data || !encore() || (base != null && Number(r.data.m) === base)) return;
    const d = await sb.from("progressions").select("etat").eq("user_id", moi).maybeSingle();
    if (d.error || !d.data || !encore()) return;
    integrer(d.data.etat); apresFusion();
    if (etat.maj !== base) pousser(); else { syncConfirmee = true; piedSync(); }
  } catch (e) {}
}
window.addEventListener("focus", verifierDistant);
setInterval(() => { if (document.visibilityState === "visible") verifierDistant(); }, 60000);
function piedSync() {
  document.getElementById("pied-sync").textContent = !utilisateur ? ""
    : (syncOk && syncConfirmee) ? "Votre progression est enregistrée sur cet appareil et dans votre compte : vous la retrouvez sur vos autres appareils."
    : "Votre progression est enregistrée sur cet appareil.";
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "hidden") { verifierDistant(); return; }
  enregistrerDiffere(); if (enAttente) pousser();
});

/* ---------- Taille du texte ---------- */
function appliquerTaille() {
  const t = TAILLES[etat.taille] || TAILLES[0];
  document.documentElement.style.fontSize = t[0];
  document.documentElement.dataset.taille = String(TAILLES.indexOf(t));
  document.getElementById("taille-etat").textContent = t[1];
}
document.getElementById("taille").addEventListener("click", () => {
  etat.taille = ((etat.taille || 0) + 1) % TAILLES.length;
  appliquerTaille(); enregistrer();
});
appliquerTaille();

/* ---------- Répétition espacée ---------- */
function statut(q) { const e = etat.quiz[q.id]; return !e ? "nouvelle" : e.b >= 3 ? "maitrisee" : "encours"; }
function bilanListe(liste) {
  const r = { total: liste.length, maitrisee: 0, encours: 0, nouvelle: 0, dues: 0 }, j = jour();
  for (const q of liste) { r[statut(q)]++; const e = etat.quiz[q.id]; if (e && e.d <= j) r.dues++; }
  return r;
}
function composerSession(liste, n) {
  const j = jour();
  const dues = melanger(liste.filter(q => etat.quiz[q.id] && etat.quiz[q.id].d <= j)).sort((a, b) => etat.quiz[a.id].b - etat.quiz[b.id].b);
  const neuves = melanger(liste.filter(q => !etat.quiz[q.id]));
  let s = dues.slice(0, n);
  if (s.length < n) s = s.concat(neuves.slice(0, n - s.length));
  if (s.length < n) {
    const reste = liste.filter(q => !s.includes(q)).sort((a, b) => etat.quiz[a.id].d - etat.quiz[b.id].d);
    s = s.concat(reste.slice(0, n - s.length));
  }
  return melanger(s);
}
function noter(q, juste) {
  const e = etat.quiz[q.id] || { b: 0, n: 0, ok: 0 };
  e.n++;
  if (juste) { e.ok++; e.b = Math.min(5, e.b + 1); } else e.b = 0;
  e.d = jour() + INTERVALLES[e.b];
  etat.quiz[q.id] = e;
  semaine().q++;
  enregistrer();
}
/* Suivi de la semaine en cours, du lundi au dimanche ; il repart de zéro chaque lundi. */
function semaine() {
  const s = lundi(jour());
  if (!etat.hebdo || etat.hebdo.s !== s) etat.hebdo = { s, q: 0, cq: null, cf: null, ex: null };
  return etat.hebdo;
}
function jauge(b) {
  const pct = n => (b.total ? (100 * n / b.total) : 0) + "%";
  const m = h("i", { class: "m" }), c = h("i", { class: "c" });
  m.style.width = pct(b.maitrisee); c.style.width = pct(b.encours);
  return h("span", { class: "jauge", role: "img", "aria-label": b.maitrisee + " maîtrisées, " + b.encours + " en cours, " + b.nouvelle + " jamais vues, sur " + b.total }, m, c);
}
function questionsDe(themeId) { return themeId === "sigles" ? D.qSigles : D.quiz.filter(q => q.theme === themeId); }
function toutesQuestions() { return D.quiz.concat(D.qSigles); }
function nomTheme(id) { if (id === "sigles") return "Sigles"; const t = D.themes.find(x => x.id === id); return t ? t.titre : ""; }

/* ---------- Chargement ---------- */
async function charger() {
  const r = await sb.from("contenus").select("cle,donnees");
  if (r.error) throw r.error;
  const d = {};
  for (const l of r.data || []) d[l.cle] = l.donnees;
  for (const n of FICHIERS) if (d[n] == null) throw new Error(n);
  D = d;
  D.qSigles = D.sigles.map(s => ({ id: "s-" + s.s, theme: "sigles", sigle: s }));
  const m = D.meta || {};
  if (m.verifie) document.getElementById("pied-source").textContent =
    "Outil de révision indépendant, sans lien avec le ministère de l'Éducation nationale. Points réglementaires contrôlés sur les sources officielles le " + dateFr(m.verifie) + " ; les textes publiés au Bulletin officiel et sur Légifrance font foi.";
}

/* ---------- Accueil ---------- */
function compteARebours(apres) {
  const boite = h("div", { class: "rebours" });
  const dessiner = () => {
    boite.replaceChildren();
    if (etat.examen) {
      const n = Math.round((Date.parse(etat.examen + "T00:00:00") - Date.parse(isoLocal(new Date()) + "T00:00:00")) / 86400000);
      boite.append(
        h("span", { class: "jours" }, n > 0 ? "J-" + n : n === 0 ? "Jour J" : "Épreuve passée"),
        h("span", { class: "doux" }, n >= 0 ? "avant votre épreuve du " + dateFr(etat.examen + "T00:00:00") : ""),
        h("button", { class: "lien", type: "button", onclick: () => { etat.examen = null; enregistrer(); if (apres) apres(); else dessiner(); } }, "Modifier")
      );
    } else {
      const champ = h("input", { type: "date", id: "date-examen", min: isoLocal(new Date()) });
      boite.append(
        h("label", { for: "date-examen", class: "doux petit" }, "Date de votre première épreuve"),
        champ,
        h("button", { class: "btn sec mini", type: "button", onclick: () => { if (champ.value) { etat.examen = champ.value; enregistrer(); if (apres) apres(); else dessiner(); } } }, "Enregistrer")
      );
    }
  };
  dessiner();
  return boite;
}
function vueAccueil() {
  const toutes = toutesQuestions(), b = bilanListe(toutes);
  let phrase;
  if (b.dues) phrase = pluriel(b.dues, "question") + " à revoir aujourd'hui" + (b.nouvelle ? ", " + b.nouvelle + " jamais vues." : ".");
  else if (b.nouvelle) phrase = "Rien à revoir aujourd'hui. " + pluriel(b.nouvelle, "question") + " sur " + b.total + " n'ont pas encore été vues.";
  else phrase = "Tout est à jour. Une session supplémentaire entretient vos acquis.";

  const lignes = D.themes.map(t => {
    const qs = questionsDe(t.id), bt = bilanListe(qs);
    const fs = D.fiches.filter(f => f.theme === t.id), lues = fs.filter(f => etat.lues[f.id]).length;
    return h("li", null,
      h("div", null,
        h("div", { class: "nom" }, t.titre),
        h("div", { class: "meta" }, lues + "/" + fs.length + " fiches lues · " + bt.maitrisee + "/" + bt.total + " questions maîtrisées")),
      jauge(bt),
      h("button", { class: "btn sec mini", type: "button", disabled: !qs.length, onclick: () => lancerSession(t.titre, qs) }, "Quiz"));
  });
  const bs = bilanListe(D.qSigles);
  lignes.push(h("li", null,
    h("div", null, h("div", { class: "nom" }, "Sigles"), h("div", { class: "meta" }, bs.maitrisee + "/" + bs.total + " sigles maîtrisés")),
    jauge(bs),
    h("button", { class: "btn sec mini", type: "button", onclick: () => lancerSession("Sigles", D.qSigles) }, "Quiz")));

  const dernier = etat.jury.bilans[0];
  const nonLues = D.fiches.filter(f => !etat.lues[f.id]);
  const bd = bilanDossier();
  afficher(
    h("div", { class: "entete" }, h("h1", null, "Votre préparation"), compteARebours(redessinerDate)),
    h("section", { class: "carte phare" },
      h("div", null, h("h2", null, "Session du jour"), h("p", { class: "doux" }, phrase)),
      h("button", { class: "btn", type: "button", onclick: () => lancerSession("Session du jour", toutes) }, "Lancer " + TAILLE_SESSION + " questions")),
    cartePlan(),
    h("section", { class: "pile" },
      h("div", { class: "entete" }, h("h2", null, "Progression par thème"),
        h("div", { class: "legende" }, h("span", { class: "m" }, "maîtrisé"), h("span", { class: "c" }, "en cours"), h("span", null, "jamais vu"))),
      h("ul", { class: "themes" }, lignes)),
    h("section", { class: "duo" },
      h("div", { class: "carte" },
        h("h2", null, "Entretien avec le jury"),
        h("p", { class: "doux" }, etat.jury.session && !etat.jury.session.termine ? "Un entretien est en cours."
          : dernier ? "Dernier bilan : " + dateFr(dernier.date) + "." : "Un jury simulé vous interroge sur votre séance, votre dossier ou votre action de personne ressource, puis vous remet un bilan."),
        h("a", { class: "btn sec", href: "#jury" }, etat.jury.session && !etat.jury.session.termine ? "Reprendre l'entretien" : "S'entraîner à l'oral")),
      h("div", { class: "carte" },
        h("h2", null, "Dossier de l'épreuve 2"),
        h("p", { class: "doux" }, bd.total ? bd.faites + " étapes sur " + bd.etapes.length + " rédigées. Faites-le relire, puis préparez les questions que la commission posera probablement."
          : "Un plan en six étapes pour construire votre dossier de pratique professionnelle, une relecture critique et les questions probables de la commission."),
        h("a", { class: "btn sec", href: bd.total && bd.prochaine ? "#d-" + bd.prochaine.e.id : "#dossier" }, bd.total ? (bd.prochaine ? "Continuer : " + bd.prochaine.e.court.toLowerCase() : "Ouvrir l'atelier") : "Commencer mon dossier")),
      h("div", { class: "carte" },
        h("h2", null, "Fiches à lire"),
        h("p", { class: "doux" }, nonLues.length ? pluriel(nonLues.length, "fiche") + " sur " + D.fiches.length + " restent à lire." : "Vous avez lu toutes les fiches."),
        nonLues.length ? h("a", { class: "btn sec", href: "#f-" + nonLues[0].id }, "Lire : " + nonLues[0].titre) : h("a", { class: "btn sec", href: "#fiches" }, "Revoir les fiches")))
  );
}

/* ---------- Fiches ---------- */
function vueFiches() {
  const blocs = D.themes.map(t => {
    const fs = D.fiches.filter(f => f.theme === t.id);
    if (!fs.length) return null;
    return h("section", { class: "pile" },
      h("div", null, h("h2", null, t.titre), h("p", { class: "doux" }, t.desc)),
      h("ul", { class: "liste-fiches" }, fs.map(f => h("li", null, h("a", { href: "#f-" + f.id },
        h("span", null, h("span", { class: "titre" }, f.titre), h("span", { class: "res" }, f.resume)),
        etat.lues[f.id] ? h("span", { class: "pastille ok" }, "lue") : null)))));
  });
  afficher(h("div", null, h("h1", null, "Fiches de révision"),
    h("p", { class: "doux" }, "L'essentiel à connaître, avec le renvoi aux textes officiels et les questions que le jury peut poser.")), blocs);
}
function vueFiche(id) {
  const f = D.fiches.find(x => x.id === id);
  if (!f) { location.hash = "#fiches"; return; }
  const idx = D.fiches.indexOf(f), suivante = D.fiches[idx + 1];
  const qs = D.quiz.filter(q => q.fiche === f.id);
  const lue = !!etat.lues[f.id];
  const btnLue = h("button", { class: lue ? "btn discret" : "btn", type: "button", onclick: () => {
    if (etat.lues[f.id]) delete etat.lues[f.id]; else etat.lues[f.id] = jour();
    enregistrer(); rendre();
  } }, lue ? "Marquer comme non lue" : "J'ai lu cette fiche");
  afficher(h("article", { class: "fiche pile" },
    h("p", null, h("a", { href: "#fiches" }, "← Toutes les fiches")),
    h("div", null, h("span", { class: "etiquette" }, nomTheme(f.theme)), h("h1", null, f.titre)),
    h("p", { class: "chapo" }, f.resume),
    (f.sections || []).map(s => h("section", null, h("h2", null, s.h), texteRiche(s.t))),
    f.oral && f.oral.length ? h("section", { class: "note" }, h("h3", null, "Ce que le jury peut vous demander"), h("ul", null, f.oral.map(o => h("li", null, o)))) : null,
    f.sources && f.sources.length ? h("section", { class: "sources" }, h("h3", null, "Textes de référence"),
      h("ul", null, f.sources.map(s => h("li", null, /^https:\/\//.test(s.u || "") ? h("a", { href: s.u, target: "_blank", rel: "noopener" }, s.l) : s.l)))) : null,
    h("div", { class: "rang" },
      btnLue,
      qs.length ? h("button", { class: "btn sec", type: "button", onclick: () => lancerSession(f.titre, qs, qs.length) }, "Me tester sur cette fiche (" + qs.length + ")") : null,
      f.id === "epreuve-2" ? h("a", { class: "btn sec", href: "#dossier" }, "Travailler mon dossier") : null,
      suivante ? h("a", { class: "btn discret", href: "#f-" + suivante.id }, "Fiche suivante →") : null)));
}

/* ---------- Quiz ---------- */
function preparer(q) {
  if (q.sigle) {
    const autres = melanger(D.sigles.filter(s => s.s !== q.sigle.s && s.d !== q.sigle.d)).slice(0, 3);
    return { q, enonce: "Que signifie le sigle " + q.sigle.s + " ?", exp: q.sigle.x || "",
      choix: melanger([{ texte: q.sigle.d, juste: true }].concat(autres.map(s => ({ texte: s.d, juste: false })))), repondu: null };
  }
  return { q, enonce: q.q, exp: q.exp || "", choix: melanger(q.choix.map((c, i) => ({ texte: c, juste: i === 0 }))), repondu: null };
}
function lancerSession(titre, liste, n) {
  const qs = composerSession(liste, Math.min(n || TAILLE_SESSION, liste.length));
  if (!qs.length) return;
  session = { titre, liste, items: qs.map(preparer), i: 0, bonnes: 0, fini: false };
  if (location.hash === "#quiz") rendre(); else location.hash = "#quiz";
}
function vueQuiz() {
  if (session) return session.fini ? vueResultat() : vueQuestion();
  const toutes = toutesQuestions(), b = bilanListe(toutes);
  const lignes = D.themes.concat([{ id: "sigles", titre: "Sigles" }]).map(t => {
    const qs = questionsDe(t.id), bt = bilanListe(qs);
    return h("li", null,
      h("div", null, h("div", { class: "nom" }, t.titre),
        h("div", { class: "meta" }, pluriel(bt.total, "question") + (bt.dues ? " · " + bt.dues + " à revoir" : ""))),
      jauge(bt),
      h("button", { class: "btn sec mini", type: "button", disabled: !qs.length, onclick: () => lancerSession(t.titre, qs) }, "Commencer"));
  });
  afficher(
    h("div", null, h("h1", null, "Quiz"),
      h("p", { class: "doux" }, "Une question réussie revient plus tard, une question manquée revient dès la session suivante : c'est ce rythme qui fixe les connaissances.")),
    h("section", { class: "carte phare" },
      h("div", null, h("h2", null, "Session du jour"),
        h("p", { class: "doux" }, "Les questions à revoir d'abord, complétées par des nouvelles. " + b.dues + " à revoir, " + b.nouvelle + " jamais vues.")),
      h("button", { class: "btn", type: "button", onclick: () => lancerSession("Session du jour", toutes) }, "Lancer " + TAILLE_SESSION + " questions")),
    h("section", { class: "pile" }, h("h2", null, "Par thème"), h("ul", { class: "themes" }, lignes)));
}
function vueQuestion() {
  const s = session, item = s.items[s.i], q = item.q;
  const fiche = q.fiche ? D.fiches.find(f => f.id === q.fiche) : null;
  const retour = h("div", { class: "pile", "aria-live": "polite" });
  const av = h("i", { class: "c" }); av.style.width = (100 * s.i / s.items.length) + "%"; av.style.opacity = "1";
  const boutons = item.choix.map((c, k) => h("button", { type: "button", class: "choix", onclick: () => repondre(k) }, c.texte));
  function montrer() {
    const k = item.repondu, juste = item.choix[k].juste;
    boutons.forEach((b, i) => { b.disabled = true; if (item.choix[i].juste) b.classList.add("juste"); else if (i === k) b.classList.add("faux"); });
    const dernier = s.i === s.items.length - 1;
    const suite = h("button", { class: "btn", type: "button", onclick: () => { if (dernier) s.fini = true; else s.i++; rendre(); } }, dernier ? "Voir mon résultat" : "Question suivante");
    retour.replaceChildren(
      h("p", { class: "verdict " + (juste ? "ok" : "ko") }, juste ? "Bonne réponse." : "Ce n'est pas la bonne réponse."),
      item.exp ? h("p", null, item.exp) : null,
      fiche ? h("p", { class: "petit" }, "Pour revoir ce point : ", h("a", { href: "#f-" + fiche.id }, fiche.titre)) : null,
      h("div", null, suite));
    suite.focus();
  }
  function repondre(k) {
    if (item.repondu != null) return;
    item.repondu = k;
    const juste = item.choix[k].juste;
    noter(q, juste);
    if (juste) s.bonnes++;
    montrer();
  }
  afficher(h("div", { class: "question" },
    h("div", { class: "avance" }, h("span", null, "Question " + (s.i + 1) + " sur " + s.items.length), h("span", { class: "jauge" }, av),
      h("button", { class: "lien", type: "button", onclick: () => { session = null; rendre(); } }, "Quitter")),
    h("div", null, h("span", { class: "etiquette" }, s.titre === nomTheme(q.theme) ? s.titre : s.titre + " · " + nomTheme(q.theme)), h("h2", null, item.enonce)),
    h("div", { class: "choix-liste" }, boutons),
    retour));
  if (item.repondu != null) montrer();
}
function vueResultat() {
  const s = session, total = s.items.length;
  const rates = s.items.filter(it => !it.choix[it.repondu].juste);
  afficher(h("div", { class: "question" },
    h("div", null, h("span", { class: "etiquette" }, s.titre), h("h1", null, "Résultat de la session")),
    h("p", null, h("span", { class: "score" }, s.bonnes + "/" + total), " ", h("span", { class: "doux" }, rates.length ? "Les questions manquées reviendront dès votre prochaine session." : "Sans faute. Ces questions reviendront plus tard pour vérifier qu'elles tiennent.")),
    rates.length ? h("section", { class: "pile" }, h("h2", null, "À revoir"),
      h("ol", { class: "erreurs" }, rates.map(it => {
        const fiche = it.q.fiche ? D.fiches.find(f => f.id === it.q.fiche) : null;
        return h("li", null, h("div", { class: "pile", style: "gap:.25rem" },
          h("strong", null, it.enonce),
          h("span", null, "Réponse attendue : " + it.choix.find(c => c.juste).texte),
          it.exp ? h("span", { class: "doux petit" }, it.exp) : null,
          fiche ? h("a", { class: "petit", href: "#f-" + fiche.id }, "Fiche : " + fiche.titre) : null));
      }))) : null,
    h("div", { class: "rang" },
      rates.length ? h("button", { class: "btn", type: "button", onclick: () => { const l = rates.map(it => it.q); session = { titre: s.titre, liste: s.liste, items: melanger(l).map(preparer), i: 0, bonnes: 0, fini: false }; rendre(); } }, "Refaire mes erreurs") : null,
      h("button", { class: rates.length ? "btn sec" : "btn", type: "button", onclick: () => lancerSession(s.titre, s.liste) }, "Nouvelle session"),
      h("a", { class: "btn discret", href: "#accueil", onclick: () => { session = null; } }, "Retour à l'accueil"))));
}

/* ---------- Sigles ---------- */
function vueSigles() {
  const liste = h("dl", { class: "sigles" });
  const vide = h("p", { class: "doux", hidden: true }, "Aucun sigle ne correspond à cette recherche.");
  const champ = h("input", { type: "search", id: "recherche-sigle", placeholder: "ULIS, PPS, médico-social…", autocomplete: "off" });
  const norme = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const tri = D.sigles.slice().sort((a, b) => a.s.localeCompare(b.s, "fr"));
  const dessiner = () => {
    const r = norme(champ.value.trim());
    const res = tri.filter(s => !r || norme(s.s + " " + s.d + " " + (s.x || "")).includes(r));
    liste.replaceChildren(...res.map(s => h("div", null, h("dt", null, s.s), h("dd", null, h("span", { class: "dev" }, s.d), s.x ? h("span", { class: "def" }, s.x) : null))));
    vide.hidden = res.length > 0;
  };
  champ.addEventListener("input", dessiner);
  dessiner();
  afficher(
    h("div", { class: "entete" },
      h("div", null, h("h1", null, "Sigles"), h("p", { class: "doux" }, pluriel(D.sigles.length, "sigle") + " de l'école inclusive, à savoir développer sans hésiter devant le jury.")),
      h("button", { class: "btn sec", type: "button", onclick: () => lancerSession("Sigles", D.qSigles) }, "M'entraîner sur les sigles")),
    h("div", { class: "champ" }, h("label", { for: "recherche-sigle" }, "Rechercher"), champ),
    liste, vide);
}

/* ---------- Jury ---------- */
function epreuve(id) { return D.jury.find(e => e.id === id); }
function messageErreur(e) {
  const c = e && e.code;
  if (c === "plafond_personnel") return "Vous avez atteint le nombre d'échanges avec le jury prévu pour une journée. Votre entretien est conservé : vous pourrez le reprendre demain.";
  if (c === "plafond_general") return "Le jury simulé a beaucoup servi aujourd'hui et fait une pause. Votre entretien est conservé : réessayez plus tard.";
  if (c === "rate_limited") return "Trop de demandes en peu de temps. Patientez un instant avant de réessayer.";
  if (c === "non_connecte") return "Votre connexion a expiré. Rechargez la page, reconnectez-vous, puis reprenez l'entretien : il est conservé.";
  if (c === "non_autorise") return "Votre adresse n'est plus sur la liste des personnes autorisées.";
  if (c === "refused") return "Le jury n'a pas pu traiter ce message. Reformulez votre réponse, puis réessayez.";
  if (c === "demande_invalide" || c === "demande_refusee") return "L'entretien est devenu trop long pour être envoyé. Demandez le bilan maintenant, ou commencez un nouvel entretien.";
  if (c === "non_configure") return "Le jury simulé n'est pas encore activé sur ce site. Les questions types restent accessibles pour vous entraîner.";
  return "La réponse a été interrompue. Réessayez.";
}
/* Envoie une demande à la fonction jury et lit sa réponse, qui arrive ligne par ligne : des fragments
   de texte, puis une ligne de fin ou d'erreur. Rend la ligne de fin, ou lève { code }. */
async function fluxJury(corps, moi) {
  const ses = await sb.auth.getSession();
  const jeton = ses.data && ses.data.session && ses.data.session.access_token;
  if (!jeton) throw { code: "non_connecte" };
  const rep = await fetch(CFG.url + "/functions/v1/jury", {
    method: "POST", signal: moi.ctl.signal,
    headers: { "Content-Type": "application/json", apikey: CFG.cle, Authorization: "Bearer " + jeton },
    body: JSON.stringify(corps)
  });
  if (!rep.ok) {
    let code = rep.status === 401 ? "non_connecte" : "upstream_error";
    try { const j = await rep.json(); if (rep.status !== 401 && j && j.code) code = j.code; } catch (e) {}
    throw { code };
  }
  let fin = null, erreur = null, tampon = "";
  const traiter = (ligne) => {
    if (!ligne.trim()) return;
    let o; try { o = JSON.parse(ligne); } catch (e) { return; }
    if (o.t === "delta") moi.texte += o.v;
    else if (o.t === "reprise") moi.texte = "";
    else if (o.t === "fin") fin = o;
    else if (o.t === "erreur") erreur = o.code || "upstream_error";
    const z = document.getElementById(moi.zone);
    if (z && moi.texte && (appel === moi || appelD === moi)) { if (moi.riche) z.replaceChildren(texteRiche(moi.texte)); else z.textContent = moi.texte; }
  };
  const lecteur = rep.body.getReader(), decodeur = new TextDecoder();
  for (;;) {
    const { done, value } = await lecteur.read();
    if (value) tampon += decodeur.decode(value, { stream: true });
    let i;
    while ((i = tampon.indexOf("\n")) >= 0) { traiter(tampon.slice(0, i)); tampon = tampon.slice(i + 1); }
    if (done) break;
  }
  traiter(tampon);
  if (erreur) throw { code: erreur };
  if (!fin || !fin.texte) throw { code: "upstream_error" };
  if (typeof fin.restant === "number") restantJury = fin.restant;
  return fin;
}
function codeErreur(e) { return { code: e && typeof e.code === "string" ? e.code : "upstream_error" }; }
async function appelJury(type) {
  const s = etat.jury.session;
  if (!s || !sb) return;
  const moi = appel = { ctl: new AbortController(), type, texte: "", erreur: null, zone: "flux", riche: false };
  if (surVue("jury")) rendre();
  try {
    const fin = await fluxJury({ epreuve: s.epreuve, type, contexte: s.contexte || "", nb: s.nb, tours: s.tours.map(t => ({ role: t.role, content: t.content })) }, moi);
    if (appel !== moi || etat.jury.session !== s) return;
    if (type === "question") s.tours.push({ role: "assistant", content: fin.texte });
    else {
      s.bilan = fin.texte; s.termine = true;
      etat.jury.bilans.unshift({ date: new Date().toISOString(), epreuve: s.epreuve, texte: fin.texte });
      etat.jury.bilans = etat.jury.bilans.slice(0, 5);
    }
    appel = null; enregistrer();
  } catch (e) {
    if (appel !== moi) return;
    if (e && e.name === "AbortError") appel = null; else moi.erreur = codeErreur(e);
  }
  /* On ne redessine que la page du jury : ailleurs, la personne est peut-être en train d'écrire. */
  if (surVue("jury")) rendre();
}
function vueJury() {
  const s = etat.jury.session;
  if (s) return s.termine ? vueBilan(s) : vueEntretien(s);
  if (prepa) return vuePreparation();
  if (banque) return vueBanque();
  const cartes = D.jury.map(ep => h("div", { class: "carte" },
    h("div", null, h("span", { class: "etiquette" }, "Épreuve " + ep.num), h("h2", null, ep.court)),
    h("ul", null, ep.format.map(f => h("li", null, f))),
    h("div", { class: "rang" },
      h("button", { class: "btn mini", type: "button", onclick: () => { prepa = { epreuve: ep.id }; rendre(); } }, "Entretien simulé"),
      h("button", { class: "btn sec mini", type: "button", onclick: () => { banque = ep.id; rendre(); } }, "Questions types"))));
  const bilans = etat.jury.bilans;
  afficher(
    h("div", null, h("h1", null, "Entretien avec le jury"),
      h("p", { class: "doux" }, "Choisissez une épreuve. Vous présentez votre travail par écrit, un jury simulé vous interroge question après question, puis vous recevez un bilan appuyé sur le référentiel de compétences.")),
    h("section", { class: "epreuves" }, cartes),
    h("p", { class: "note" }, "Le jury simulé est joué par Claude, un modèle d'intelligence artificielle d'Anthropic : le texte de votre entretien lui est transmis pour produire les questions et le bilan, et il est enregistré avec votre progression. Ses bilans sont une aide à l'entraînement et ne préjugent pas de l'appréciation d'une commission réelle."),
    bilans.length ? h("section", { class: "pile" }, h("h2", null, "Vos derniers bilans"),
      h("div", null, bilans.map(b => h("details", null, h("summary", null, "Épreuve " + (epreuve(b.epreuve) || {}).num + " · " + dateFr(b.date)), texteRiche(b.texte))))) : null);
}
function vueBanque() {
  const ep = epreuve(banque);
  const cats = [];
  for (const q of ep.questions) { let c = cats.find(x => x.nom === q.cat); if (!c) { c = { nom: q.cat, qs: [] }; cats.push(c); } c.qs.push(q.q); }
  afficher(
    h("p", null, h("button", { class: "lien", type: "button", onclick: () => { banque = null; rendre(); } }, "← Les trois épreuves")),
    h("div", null, h("span", { class: "etiquette" }, "Épreuve " + ep.num + " · questions types"), h("h1", null, ep.court),
      h("p", { class: "doux" }, "Répondez à voix haute, en deux minutes par question, comme devant la commission.")),
    h("section", { class: "note" }, h("h3", null, "Ce que la commission apprécie"), h("ul", null, ep.evalue.map(e => h("li", null, e)))),
    cats.map(c => h("section", { class: "pile" }, h("h2", null, c.nom), h("ol", { class: "banque" }, c.qs.map(q => h("li", null, q))))),
    h("div", { class: "rang" }, h("button", { class: "btn", type: "button", onclick: () => { banque = null; prepa = { epreuve: ep.id }; rendre(); } }, "Passer à l'entretien simulé")));
}
function vuePreparation() {
  const ep = epreuve(prepa.epreuve);
  const ctx = h("textarea", { id: "jury-contexte", maxlength: "1500", value: etat.jury.contexte || "", placeholder: "Par exemple : coordonnatrice d'ULIS école depuis deux ans, 12 élèves de 7 à 11 ans, école de 9 classes." });
  ctx.style.minHeight = "4.5rem";
  const pres = h("textarea", { id: "jury-presentation", maxlength: "8000", value: prepa.texte || "", placeholder: ep.exemple || "" });
  pres.style.minHeight = "12rem";
  const nb = h("select", { id: "jury-nb" }, [5, 8, 12].map(n => h("option", { value: String(n) }, n + " questions")));
  nb.value = "8"; nb.style.width = "auto";
  const alerte = h("p", { class: "note erreur", hidden: true }, "Décrivez ce que vous présentez en quelques phrases au moins : le jury part de votre texte pour vous interroger.");
  afficher(
    h("p", null, h("button", { class: "lien", type: "button", onclick: () => { prepa = null; rendre(); } }, "← Les trois épreuves")),
    h("div", null, h("span", { class: "etiquette" }, "Épreuve " + ep.num + " · préparation"), h("h1", null, ep.court)),
    h("form", { class: "pile", style: "max-width:42rem", onsubmit: (ev) => {
      ev.preventDefault();
      const texte = pres.value.trim();
      if (texte.length < 80) { alerte.hidden = false; pres.focus(); return; }
      etat.jury.contexte = ctx.value.trim();
      etat.jury.session = { epreuve: ep.id, contexte: etat.jury.contexte, nb: Number(nb.value), debut: new Date().toISOString(),
        tours: [{ role: "user", content: "PRÉSENTATION DU CANDIDAT :\n" + texte }], termine: false, bilan: null };
      prepa = null; enregistrer(); appelJury("question");
    } },
      h("div", { class: "champ" }, h("label", { for: "jury-contexte" }, "Votre contexte d'exercice"),
        h("span", { class: "aide" }, "Poste, dispositif ou structure, élèves accompagnés. Il est conservé pour vos prochains entretiens."), ctx),
      h("div", { class: "champ" }, h("label", { for: "jury-presentation" }, ep.champ),
        h("span", { class: "aide" }, ep.aide), pres),
      prepa.texte ? h("p", { class: "note" }, "Ce texte reprend votre dossier, raccourci si nécessaire pour tenir dans la limite. Modifiez-le librement avant de commencer.") : null,
      alerte,
      h("p", { class: "note alerte" }, "N'écrivez aucun nom d'élève, de famille, de collègue ou d'établissement : désignez les élèves par une initiale ou un prénom d'emprunt."),
      h("div", { class: "rang" }, h("div", { class: "champ" }, h("label", { for: "jury-nb" }, "Durée de l'entretien"), nb)),
      h("div", { class: "rang" }, h("button", { class: "btn", type: "submit" }, "Commencer l'entretien"))));
}
function vueEntretien(s) {
  const ep = epreuve(s.epreuve);
  const posees = s.tours.filter(t => t.role === "assistant").length;
  const reponses = s.tours.filter(t => t.role === "user").length - 1;
  const enCours = appel && !appel.erreur;
  const attendJury = s.tours[s.tours.length - 1].role === "user";
  const fil = h("div", { class: "fil" }, s.tours.map((t, i) => h("div", { class: "tour " + (t.role === "assistant" ? "jury" : "moi") },
    h("span", { class: "etiquette" }, t.role === "assistant" ? "Jury" : i === 0 ? "Votre présentation" : "Vous"),
    h("div", { class: "bulle" }, i === 0 ? t.content.replace(/^PRÉSENTATION DU CANDIDAT :\n/, "") : t.content))));
  if (enCours) fil.append(h("div", { class: "tour jury" },
    h("span", { class: "etiquette" }, appel.type === "bilan" ? "Bilan en cours de rédaction" : "Jury"),
    h("div", { class: "bulle", id: "flux", "aria-live": "polite" }, appel.texte || (appel.type === "bilan" ? "Le jury délibère…" : "Le jury prépare sa question…"))));
  const bas = h("div", { class: "pile" });
  if (appel && appel.erreur) {
    const type = appel.type;
    bas.append(h("p", { class: "note erreur" }, messageErreur(appel.erreur)),
      h("div", { class: "rang" },
        h("button", { class: "btn", type: "button", onclick: () => appelJury(type) }, "Réessayer"),
        reponses > 0 && type !== "bilan" ? h("button", { class: "btn sec", type: "button", onclick: () => appelJury("bilan") }, "Demander le bilan") : null));
  } else if (enCours) {
    bas.append(h("div", { class: "rang" }, h("button", { class: "btn discret", type: "button", onclick: () => appel && appel.ctl.abort() }, "Arrêter")));
  } else if (attendJury) {
    bas.append(h("div", { class: "rang" },
      h("button", { class: "btn", type: "button", onclick: () => appelJury(posees >= s.nb ? "bilan" : "question") }, posees >= s.nb ? "Obtenir le bilan" : "Reprendre l'entretien")));
  } else {
    const rep = h("textarea", { id: "jury-reponse", maxlength: "4000", placeholder: "Votre réponse, comme vous la diriez à l'oral." });
    const derniere = posees >= s.nb;
    bas.append(h("form", { class: "pile", onsubmit: (ev) => {
      ev.preventDefault();
      const t = rep.value.trim();
      if (!t) { rep.focus(); return; }
      s.tours.push({ role: "user", content: t });
      enregistrer();
      appelJury(derniere ? "bilan" : "question");
    } },
      h("div", { class: "champ" }, h("label", { for: "jury-reponse" }, "Votre réponse"), rep),
      h("div", { class: "rang" },
        h("button", { class: "btn", type: "submit" }, derniere ? "Répondre et obtenir le bilan" : "Répondre"),
        reponses > 0 && !derniere ? h("button", { class: "btn sec", type: "button", onclick: () => { const t = rep.value.trim(); if (t) { s.tours.push({ role: "user", content: t }); enregistrer(); } else if (s.tours[s.tours.length - 1].role === "assistant") { s.tours.pop(); } appelJury("bilan"); } }, "Terminer et obtenir le bilan") : null)));
  }
  const quitter = h("button", { class: "lien", type: "button" }, "Abandonner cet entretien");
  quitter.addEventListener("click", () => {
    if (quitter.dataset.sur) { if (appel && appel.ctl) appel.ctl.abort(); appel = null; etat.jury.session = null; enregistrer(); rendre(); }
    else { quitter.dataset.sur = "1"; quitter.textContent = "Confirmer l'abandon : l'entretien sera effacé"; }
  });
  afficher(
    h("div", { class: "entete" },
      h("div", null, h("span", { class: "etiquette" }, "Épreuve " + ep.num + " · entretien simulé"), h("h1", null, ep.court)),
      h("span", { class: "pastille" }, "Question " + Math.min(Math.max(posees, 1), s.nb) + " sur " + s.nb)),
    fil, bas,
    restantJury != null && restantJury <= 10 ? h("p", { class: "petit doux" }, "Il vous reste " + pluriel(restantJury, "échange") + " avec le jury pour aujourd'hui.") : null,
    h("p", { class: "petit" }, quitter));
  const cible = document.getElementById("jury-reponse") || document.getElementById("flux");
  if (cible && posees > 0) cible.scrollIntoView({ block: "nearest" });
}
function vueBilan(s) {
  const ep = epreuve(s.epreuve);
  afficher(
    h("div", null, h("span", { class: "etiquette" }, "Épreuve " + ep.num + " · bilan de l'entretien"), h("h1", null, ep.court)),
    h("section", { class: "carte bilan" }, texteRiche(s.bilan || "")),
    h("p", { class: "note" }, "Ce bilan est produit par une IA à partir de vos seules réponses écrites. Il ne remplace ni l'avis de vos formateurs ni la lecture des textes officiels."),
    h("details", null, h("summary", null, "Relire l'entretien"),
      h("div", { class: "fil", style: "padding-top:.8rem" }, s.tours.map((t, i) => h("div", { class: "tour " + (t.role === "assistant" ? "jury" : "moi") },
        h("span", { class: "etiquette" }, t.role === "assistant" ? "Jury" : i === 0 ? "Votre présentation" : "Vous"),
        h("div", { class: "bulle" }, i === 0 ? t.content.replace(/^PRÉSENTATION DU CANDIDAT :\n/, "") : t.content))))),
    h("div", { class: "rang" },
      h("button", { class: "btn", type: "button", onclick: () => { etat.jury.session = null; enregistrer(); rendre(); } }, "Nouvel entretien"),
      h("a", { class: "btn discret", href: "#accueil" }, "Retour à l'accueil")));
}

/* ---------- Atelier dossier (épreuve 2) ---------- */
function texteEtape(id) { const t = etat.dossier.parties[id]; return typeof t === "string" ? t : ""; }
function versionsDeCote(id) { const l = etat.dossier.autres[id]; return Array.isArray(l) ? l.filter(v => v && typeof v.texte === "string") : []; }
function bilanDossier() {
  const etapes = D.dossier.map(e => ({ e, n: texteEtape(e.id).trim().length }));
  return { etapes, total: etapes.reduce((s, x) => s + x.n, 0), faites: etapes.filter(x => x.n >= SEUIL_ETAPE).length,
    prochaine: etapes.find(x => x.n < SEUIL_ETAPE) || null };
}
/* Le dossier, raccourci à parts égales, pour servir de présentation à l'entretien simulé. */
function extraitDossier(max) {
  const parts = D.dossier.map(e => ({ e, t: texteEtape(e.id).trim() })).filter(x => x.t);
  if (!parts.length) return "";
  const part = Math.max(200, Math.floor(max / parts.length) - 80);
  return parts.map(x => x.e.titre.toUpperCase() + "\n" + (x.t.length > part ? x.t.slice(0, part).replace(/\s+\S*$/, "") + " […]" : x.t)).join("\n\n").slice(0, max);
}
const TRAVAUX = {
  relecture: { titre: "Relecture critique", attente: "Lecture de votre dossier…",
    desc: "Un regard de formateur sur votre question professionnelle, le lien entre théorie et pratique, la distance réflexive et l'écriture, puis trois priorités." },
  anticipation: { titre: "Questions probables de la commission", attente: "Préparation des questions…",
    desc: "Les questions que votre texte appelle, chacune avec ce qui la motive, et ce que la commission voudra vérifier." }
};
function messageErreurDossier(e) {
  const c = e && e.code;
  if (c === "plafond_personnel") return "Vous avez atteint le nombre d'échanges prévu pour une journée (un travail sur le dossier en compte cinq). Votre texte est conservé : réessayez demain.";
  if (c === "plafond_general") return "L'outil a beaucoup servi aujourd'hui et fait une pause. Votre texte est conservé : réessayez plus tard.";
  if (c === "rate_limited") return "Trop de demandes en peu de temps. Patientez un instant avant de réessayer.";
  if (c === "non_connecte") return "Votre connexion a expiré. Rechargez la page et reconnectez-vous : votre texte est conservé.";
  if (c === "non_autorise") return "Votre adresse n'est plus sur la liste des personnes autorisées.";
  if (c === "refused") return "Ce texte n'a pas pu être traité. Vérifiez qu'il ne contient que votre dossier, puis réessayez.";
  if (c === "demande_invalide" || c === "demande_refusee") return "Votre texte ne peut pas être envoyé tel quel : il faut au moins " + MIN_DOSSIER + " caractères au total, et chaque étape doit rester dans sa limite.";
  if (c === "non_configure") return "Le travail sur le dossier n'est pas encore activé sur ce site. Le plan guidé reste utilisable.";
  return "La réponse a été interrompue. Réessayez.";
}
async function appelDossier(type) {
  if (!sb || (appelD && !appelD.erreur)) return;
  enregistrerDiffere();
  const parties = D.dossier.map(e => ({ id: e.id, texte: texteEtape(e.id).trim() })).filter(p => p.texte);
  const moi = appelD = { ctl: new AbortController(), type, texte: "", erreur: null, zone: "flux-dossier", riche: true };
  aMontrer = "encours";
  if (surVue("dossier")) rendre();
  try {
    const fin = await fluxJury({ type, contexte: etat.jury.contexte || "", parties }, moi);
    if (appelD !== moi) return;
    etat.dossier[type] = { date: new Date().toISOString(), texte: fin.texte, tronque: !!fin.tronque };
    appelD = null; aMontrer = type; enregistrer();
  } catch (e) {
    if (appelD !== moi) return;
    if (e && e.name === "AbortError") appelD = null; else moi.erreur = codeErreur(e);
  }
  if (surVue("dossier")) rendre();
}
function vueDossier() {
  const b = bilanDossier(), d = etat.dossier;
  const enCours = appelD && !appelD.erreur;
  const pret = b.total >= MIN_DOSSIER;
  const ctx = h("textarea", { id: "dossier-contexte", maxlength: "1500", value: etat.jury.contexte || "", placeholder: "Par exemple : coordonnatrice d'ULIS école depuis deux ans, 12 élèves de 7 à 11 ans, école de 9 classes." });
  ctx.style.minHeight = "4.5rem";
  ctx.addEventListener("input", () => { etat.jury.contexte = ctx.value.trim(); enregistrerBientot(); });
  const etapes = h("ol", { class: "etapes" }, b.etapes.map((x, i) => h("li", null, h("a", { href: "#d-" + x.e.id },
    h("span", { class: "num", "aria-hidden": "true" }, String(i + 1)),
    h("span", null, h("span", { class: "titre" }, x.e.titre),
      versionsDeCote(x.e.id).length ? h("span", { class: "res" }, h("span", { class: "pastille attention" }, "une autre version a été mise de côté")) : h("span", { class: "res" }, x.e.questions[0])),
    x.n >= SEUIL_ETAPE ? h("span", { class: "pastille ok" }, nombre(x.n) + " caractères")
      : x.n ? h("span", { class: "pastille attention" }, "commencée") : h("span", { class: "pastille" }, "à commencer")))));
  const carte = (type) => {
    const t = TRAVAUX[type], r = d[type];
    return h("div", { class: "carte" }, h("h3", null, t.titre), h("p", { class: "doux" }, t.desc),
      h("button", { class: r ? "btn sec" : "btn", type: "button", "data-travail": type, disabled: !pret || enCours, onclick: () => appelDossier(type) }, r ? "Refaire" : "Demander"));
  };
  const resultat = (type) => {
    const r = d[type];
    if (!r) return null;
    const perime = d.j && jourDe(r.date) != null && d.j > jourDe(r.date);
    return h("details", { id: "resultat-" + type, open: aMontrer === type || (!aMontrer && !d[type === "relecture" ? "anticipation" : "relecture"]) },
      h("summary", null, TRAVAUX[type].titre + " du " + dateFr(r.date)),
      h("div", { class: "pile", style: "padding-top:.7rem" },
        perime ? h("p", { class: "petit doux" }, "Votre texte a été modifié depuis.") : null,
        texteRiche(r.texte),
        r.tronque ? h("p", { class: "note alerte" }, "La réponse a été coupée avant la fin : refaites la demande pour l'obtenir en entier.") : null));
  };
  const entretien = etat.jury.session && !etat.jury.session.termine
    ? h("a", { class: "btn sec", href: "#jury" }, "Reprendre l'entretien en cours")
    : h("button", { class: "btn sec", type: "button", disabled: !pret, onclick: () => { enregistrerDiffere(); prepa = { epreuve: "e2", texte: extraitDossier(7800) }; location.hash = "#jury"; } }, "M'entraîner à l'entretien sur ce dossier");
  afficher(
    h("div", null, h("span", { class: "etiquette" }, "Épreuve 2"), h("h1", null, "Atelier dossier"),
      h("p", { class: "doux" }, "Le dossier de pratique professionnelle réunit des documents choisis dans votre pratique et un texte qui justifie et commente ce choix. Cet atelier vous aide à construire ce texte, étape par étape, puis à le faire relire.")),
    h("p", { class: "note" }, "L'outil ne rédige pas à votre place : il pose des questions, relit et signale ce qui manque. La longueur du dossier et sa date de remise sont fixées par la note de cadrage de votre académie. ",
      h("a", { href: "#f-epreuve-2" }, "Relire la fiche sur l'épreuve 2")),
    h("section", { class: "pile" },
      h("div", { class: "entete" }, h("h2", null, "Votre plan de travail"),
        h("span", { class: "pastille" + (b.faites === b.etapes.length ? " ok" : "") }, b.faites + " sur " + b.etapes.length + " étapes rédigées")),
      etapes,
      b.total ? h("div", { class: "rang" }, h("a", { class: "btn sec", href: "#dossier-texte" }, "Voir et exporter le texte complet"),
        h("span", { class: "petit doux" }, nombre(b.total) + " caractères au total")) : null),
    h("section", { class: "pile" },
      h("h2", null, "Faire relire votre texte"),
      h("p", { class: "note alerte" }, "N'écrivez aucun nom d'élève, de famille, de collègue ou d'établissement : désignez les élèves par une initiale ou un prénom d'emprunt."),
      h("div", { class: "champ", style: "max-width:42rem" }, h("label", { for: "dossier-contexte" }, "Votre contexte d'exercice"),
        h("span", { class: "aide" }, "Poste, dispositif ou structure, élèves accompagnés. C'est le même que pour les entretiens avec le jury."), ctx),
      !pret ? h("p", { class: "doux" }, "Écrivez au moins " + MIN_DOSSIER + " caractères dans votre plan de travail pour demander une relecture (" + nombre(b.total) + " pour l'instant).") : null,
      h("div", { class: "duo" }, carte("relecture"), carte("anticipation")),
      h("p", { class: "petit doux" }, "Votre texte est transmis à Claude, un modèle d'intelligence artificielle d'Anthropic, qui ne voit pas vos documents. Chaque demande compte pour cinq échanges sur votre quota du jour"
        + (restantJury != null ? " (il vous en reste " + restantJury + ")." : ".")),
      enCours ? h("section", { class: "carte pile", id: "travail-encours" },
        h("div", { class: "entete" }, h("span", { class: "etiquette", role: "status" }, TRAVAUX[appelD.type].titre + " en cours"),
          h("button", { class: "btn discret mini", type: "button", onclick: () => appelD && appelD.ctl.abort() }, "Arrêter")),
        h("div", { id: "flux-dossier" }, appelD.texte ? texteRiche(appelD.texte) : h("p", { class: "attente" }, TRAVAUX[appelD.type].attente)),
        h("p", { class: "petit doux" }, "Cela prend une à deux minutes. Vous pouvez continuer à travailler ailleurs : le résultat sera conservé ici.")) : null,
      appelD && appelD.erreur ? h("div", { class: "pile" }, h("p", { class: "note erreur", role: "alert" }, messageErreurDossier(appelD.erreur)),
        h("div", { class: "rang" }, h("button", { class: "btn", type: "button", onclick: () => appelDossier(appelD.type) }, "Réessayer"))) : null,
      d.relecture || d.anticipation ? h("div", null, resultat("relecture"), resultat("anticipation")) : null,
      d.relecture || d.anticipation ? h("p", { class: "note" }, "Ces retours sont produits par une IA à partir de votre seul texte. Ils ne remplacent ni l'avis de vos formateurs ni la note de cadrage de votre académie, et ne préjugent pas de l'appréciation de la commission.") : null),
    h("section", { class: "pile" },
      h("h2", null, "Passer à l'oral"),
      h("p", { class: "doux" }, "La présentation du dossier dure quinze minutes au plus, suivies de quarante-cinq minutes d'entretien. Le jury simulé peut vous interroger à partir de votre texte."),
      h("div", { class: "rang" }, entretien)));
  const cible = aMontrer === "encours" ? document.getElementById("travail-encours") : aMontrer ? document.getElementById("resultat-" + aMontrer) : null;
  if (cible) cible.scrollIntoView({ block: "start" });
  aMontrer = null;
}
function vueEtape(id) {
  const i = D.dossier.findIndex(e => e.id === id);
  if (i < 0) { location.hash = "#dossier"; return; }
  const e = D.dossier[i], avant = D.dossier[i - 1], apres = D.dossier[i + 1];
  const zone = h("textarea", { id: "dossier-texte", "data-etape": e.id, maxlength: String(e.max), value: texteEtape(e.id) });
  zone.style.minHeight = "18rem";
  const compteur = h("span", { class: "petit doux" });
  const compter = () => { compteur.textContent = nombre(zone.value.length) + " sur " + nombre(e.max) + " caractères · enregistré automatiquement"; };
  zone.addEventListener("input", () => {
    if (zone.value.trim()) etat.dossier.parties[e.id] = zone.value; else delete etat.dossier.parties[e.id];
    etat.dossier.m[e.id] = Date.now(); etat.dossier.j = jour();
    compter(); enregistrerBientot();
  });
  compter();
  /* Versions mises de côté quand deux appareils ont modifié cette étape chacun de leur côté. */
  const autres = versionsDeCote(e.id);
  const ranger = () => { if (!etat.dossier.autres[e.id].length) delete etat.dossier.autres[e.id]; enregistrer(); rendre(); };
  const blocAutres = autres.length ? h("section", { class: "note alerte pile", id: "autres-versions" },
    h("h3", null, autres.length > 1 ? "D'autres versions de ce texte ont été mises de côté" : "Une autre version de ce texte a été mise de côté"),
    h("p", null, "Cette étape a été modifiée sur deux appareils qui ne s'étaient pas mis à jour entre-temps. Rien n'est perdu : comparez, puis gardez ce qui vous convient."),
    h("div", null, autres.map((v) => {
      const retirer = h("button", { class: "lien", type: "button" }, "Supprimer cette version");
      retirer.addEventListener("click", () => {
        if (!retirer.dataset.sur) { retirer.dataset.sur = "1"; retirer.textContent = "Confirmer la suppression"; return; }
        const l = etat.dossier.autres[e.id], k = l.indexOf(v); if (k >= 0) l.splice(k, 1); ranger();
      });
      return h("details", null, h("summary", null, "Version du " + dateHeure(v.date) + " (" + nombre(v.texte.length) + " caractères)"),
        h("div", { class: "pile", style: "padding-top:.6rem" }, h("div", { class: "texte-dossier" }, v.texte),
          h("div", { class: "rang" },
            h("button", { class: "btn sec mini", type: "button", onclick: () => {
              /* Les deux textes échangent leur place : celui qui était affiché passe de côté. */
              enregistrerDiffere();
              const l = etat.dossier.autres[e.id], k = l.indexOf(v), actuel = texteEtape(e.id);
              if (k < 0) return;
              if (actuel.trim()) l[k] = { texte: actuel, date: Number(etat.dossier.m[e.id]) || Date.now() }; else l.splice(k, 1);
              etat.dossier.parties[e.id] = v.texte; etat.dossier.m[e.id] = Date.now(); etat.dossier.j = jour();
              ranger();
            } }, "Reprendre cette version"),
            retirer)));
    }))) : null;
  afficher(h("article", { class: "fiche pile" },
    h("p", null, h("a", { href: "#dossier" }, "← Atelier dossier")),
    h("div", null, h("span", { class: "etiquette" }, "Étape " + (i + 1) + " sur " + D.dossier.length), h("h1", null, e.titre)),
    h("p", null, e.but),
    h("section", { class: "note" }, h("h3", null, "Questions pour vous guider"), h("ul", null, e.questions.map(q => h("li", null, q)))),
    h("section", null, h("h3", null, "Pièges à éviter"), h("ul", null, e.pieges.map(q => h("li", null, q)))),
    h("div", { class: "champ" }, h("label", { for: "dossier-texte" }, e.champ),
      h("span", { class: "aide" }, "Sans nom d'élève, de famille, de collègue ni d'établissement."), zone, compteur),
    blocAutres,
    h("div", { class: "rang" },
      apres ? h("a", { class: "btn", href: "#d-" + apres.id }, "Étape suivante : " + apres.court.toLowerCase() + " →") : h("a", { class: "btn", href: "#dossier" }, "Terminer et revenir à l'atelier"),
      avant ? h("a", { class: "btn discret", href: "#d-" + avant.id }, "← Étape précédente") : null)));
}

/* Le texte entier, dans l'ordre des étapes, pour le relire d'une traite et le sortir de l'outil. */
function vueTexteDossier() {
  const parts = D.dossier.map(e => ({ e, t: texteEtape(e.id).trim() })).filter(x => x.t);
  if (!parts.length) { location.hash = "#dossier"; return; }
  const complet = parts.map(x => x.e.titre.toUpperCase() + "\n\n" + x.t).join("\n\n\n");
  const mots = parts.reduce((n, x) => n + (x.t.match(/\S+/g) || []).length, 0), signes = parts.reduce((n, x) => n + x.t.length, 0);
  const info = h("p", { class: "petit doux sans-impression", role: "status" });
  const copier = async () => {
    try { await navigator.clipboard.writeText(complet); info.textContent = "Texte copié : collez-le dans votre traitement de texte."; }
    catch (e) { info.textContent = "La copie n'a pas abouti sur cet appareil : téléchargez le fichier, ou sélectionnez le texte ci-dessous."; }
  };
  const telecharger = () => {
    /* Fichier texte lisible partout : marque d'encodage en tête et fins de ligne de Windows. */
    const url = URL.createObjectURL(new Blob(["\ufeff" + complet.replace(/\r?\n/g, "\r\n")], { type: "text/plain;charset=utf-8" }));
    const a = h("a", { href: url, download: "dossier-cappei.txt" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    info.textContent = "Fichier « dossier-cappei.txt » téléchargé.";
  };
  afficher(h("article", { class: "fiche pile" },
    h("p", { class: "sans-impression" }, h("a", { href: "#dossier" }, "← Atelier dossier")),
    h("div", null, h("span", { class: "etiquette sans-impression" }, "Épreuve 2"), h("h1", null, "Votre texte complet"),
      h("p", { class: "doux sans-impression" }, nombre(mots) + " mots, " + nombre(signes) + " caractères espaces compris. Les titres sont ceux du plan de travail : gardez-les ou remplacez-les par les vôtres.")),
    h("div", { class: "rang sans-impression" },
      h("button", { class: "btn", type: "button", onclick: copier }, "Copier le texte"),
      h("button", { class: "btn sec", type: "button", onclick: telecharger }, "Télécharger (.txt)"),
      h("button", { class: "btn sec", type: "button", onclick: () => window.print() }, "Imprimer")),
    info,
    parts.map(x => h("section", null,
      h("div", { class: "entete" }, h("h2", null, x.e.titre), h("a", { class: "petit sans-impression", href: "#d-" + x.e.id }, "Modifier")),
      h("div", { class: "texte-dossier" }, x.t)))));
}

/* ---------- Auto-positionnement sur le référentiel ---------- */
/* Les compétences du référentiel, à plat, avec les fiches qui s'y rapportent. */
function competences() {
  if (D.comp) return D.comp;
  const liste = []; let k = 0;
  D.referentiel.forEach((axe, a) => axe.items.forEach((texte) => {
    const p = D.positionnement[k++] || {};
    liste.push({ id: p.id || ("c" + k), axe: a, texte, fiches: (p.fiches || []).map(id => D.fiches.find(f => f.id === id)).filter(Boolean) });
  }));
  return (D.comp = liste);
}
function niveau(id) { const p = etat.pos[id], n = p && Number(p.n); return n >= 1 && n <= 4 ? n : 0; }
function vuePosition() {
  const comp = competences();
  const resume = h("span", { class: "pastille", role: "status" });
  const majResume = () => {
    const n = comp.filter(c => niveau(c.id)).length;
    resume.textContent = n + " sur " + comp.length + " compétences situées";
    resume.className = "pastille" + (n === comp.length ? " ok" : "");
  };
  majResume();
  const bloc = (c) => {
    const p = etat.pos[c.id] || {};
    const champNote = h("input", { type: "text", id: "pos-note-" + c.id, maxlength: "300", value: typeof p.t === "string" ? p.t : "", placeholder: "Par exemple : la co-intervention en CE2 sur la résolution de problèmes" });
    const note = h("div", { class: "champ", hidden: !niveau(c.id) }, h("label", { for: "pos-note-" + c.id, class: "petit" }, "Situation que vous pourriez citer (facultatif)"), champNote);
    champNote.addEventListener("input", () => { if (etat.pos[c.id]) { etat.pos[c.id].t = champNote.value; etat.pos[c.id].m = Date.now(); enregistrerBientot(); } });
    const choix = NIVEAUX.map((nv, i) => {
      const radio = h("input", { type: "radio", name: "pos-" + c.id, value: String(i + 1), "aria-label": (i + 1) + " : " + nv[1] });
      radio.checked = niveau(c.id) === i + 1;
      radio.addEventListener("change", () => { etat.pos[c.id] = { n: i + 1, t: champNote.value, m: Date.now() }; enregistrer(); note.hidden = false; majResume(); });
      return h("label", { class: "niveau", title: nv[1] }, radio, h("span", { "aria-hidden": "true" }, h("b", null, String(i + 1)), " " + nv[0]));
    });
    return h("div", { class: "comp", role: "group", "aria-labelledby": "pos-titre-" + c.id },
      h("div", { class: "intitule", id: "pos-titre-" + c.id }, c.texte),
      h("div", { class: "niveaux" }, choix),
      note,
      c.fiches.length ? h("p", { class: "petit doux" }, "Fiches liées : ", c.fiches.map((f, i) => [i ? " · " : null, h("a", { href: "#f-" + f.id }, f.titre)])) : null);
  };
  afficher(
    h("div", { class: "entete" },
      h("div", null, h("p", null, h("a", { href: "#plan" }, "← Plan de révision")), h("h1", null, "Vous situer sur le référentiel")),
      resume),
    h("p", { class: "doux" }, "Pour chacune des " + comp.length + " compétences de l'enseignant spécialisé, dites où vous en êtes. Le plan de révision met alors en avant les fiches des compétences que vous jugez les moins sûres."),
    h("section", { class: "note pile", style: "gap:.5rem" }, h("h3", null, "L'échelle"),
      h("ol", { class: "echelle" }, NIVEAUX.map((nv, i) => h("li", null, h("strong", null, (i + 1) + " · " + nv[0]), " : " + nv[1])))),
    D.referentiel.map((axe, a) => h("section", { class: "pile", style: "gap:.2rem" }, h("h2", null, axe.titre), comp.filter(c => c.axe === a).map(bloc))),
    h("p", { class: "petit doux" }, "Vos réponses sont enregistrées au fur et à mesure, sans nom d'élève, de famille, de collègue ni d'établissement dans les situations citées."),
    h("div", { class: "rang" }, h("a", { class: "btn", href: "#plan" }, "Voir mon plan de révision")));
}

/* ---------- Plan de révision ---------- */
function prioriteFiche(f) {
  if (f.theme === "examen") return 5;   // connaître l'examen passe avant tout
  let p = -1;
  for (const c of competences()) if (c.fiches.includes(f)) p = Math.max(p, 4 - (niveau(c.id) || 2));
  return p < 0 ? 1.5 : p;
}
function fichesParPriorite() {
  return D.fiches.map((f, i) => ({ f, i, p: prioriteFiche(f) })).filter(x => !etat.lues[x.f.id]).sort((a, b) => b.p - a.p || a.i - b.i).map(x => x.f);
}
/* Les épreuves, celle qui a été travaillée le moins récemment d'abord. */
function epreuvesParAnciennete() {
  const vus = etat.jury.bilans.map(b => b.epreuve);
  const rang = id => { const i = vus.indexOf(id); return i < 0 ? 99 : i; };
  return D.jury.slice().sort((a, b) => rang(b.id) - rang(a.id));
}
/* Fiches à relire quand tout a été lu : celles des compétences jugées les moins sûres, en tournant d'une semaine à l'autre. */
function fichesARevoir(n, tour) {
  const liste = [];
  for (const c of competences().filter(c => niveau(c.id) && niveau(c.id) <= 2).sort((a, b) => niveau(a.id) - niveau(b.id)))
    for (const f of c.fiches) if (!liste.includes(f)) liste.push(f);
  if (!liste.length) return [];
  const debut = (tour * n) % liste.length;
  return liste.slice(debut).concat(liste.slice(0, debut)).slice(0, n);
}
function calculerPlan() {
  const auj = jour(), s0 = lundi(auj), ex = jourIso(etat.examen), hb = semaine();
  const nonLues = fichesParPriorite(), luesSemaine = D.fiches.filter(f => etat.lues[f.id] >= s0);
  const p = { auj, s0, ex, hb, nonLues, luesSemaine, semaines: 0, aLire: [], suite: [],
    situees: competences().filter(c => niveau(c.id)).length,
    entretienFait: etat.jury.bilans.some(b => jourDe(b.date) >= s0), epreuves: epreuvesParAnciennete(), dossier: bilanDossier() };
  if (ex == null || ex <= auj) return p;
  p.semaines = Math.ceil((ex - s0) / 7);
  const lecture = Math.max(1, p.semaines - 1);   // la dernière semaine est gardée pour réviser
  if (hb.cq == null || hb.ex !== etat.examen) {
    /* Les objectifs sont fixés une fois pour la semaine : ils ne bougent pas à mesure qu'on avance. */
    hb.cf = Math.ceil((nonLues.length + luesSemaine.length) / lecture);
    hb.cq = Math.min(140, Math.max(30, Math.ceil(bilanListe(toutesQuestions()).nouvelle / lecture / 10) * 10 + 20));
    hb.ex = etat.examen;
    enregistrer();
  }
  p.aLire = nonLues.slice(0, Math.max(0, hb.cf - luesSemaine.length));
  const reste = nonLues.slice(p.aLire.length), par = lecture > 1 ? Math.ceil(reste.length / (lecture - 1)) : 0;
  const decale = p.entretienFait ? 1 : 0;
  for (let i = 1; i < p.semaines; i++) {
    const derniere = i === p.semaines - 1;
    p.suite.push({ debut: s0 + 7 * i, derniere, fiches: derniere ? [] : reste.slice((i - 1) * par, i * par), epreuve: p.epreuves[(i - decale) % p.epreuves.length] });
  }
  return p;
}
function allerEntretien(id) { prepa = { epreuve: id }; if (surVue("jury")) rendre(); else location.hash = "#jury"; }
function redessinerDate() { rendre(); const c = document.getElementById("date-examen"); if (c) c.focus(); }
function cartePlan() {
  const p = calculerPlan(), nb = competences().length;
  let phrase;
  if (p.ex == null) phrase = "Indiquez la date de votre première épreuve, en haut de cette page : l'outil en tire un programme semaine par semaine, ajusté à la manière dont vous vous situez sur le référentiel.";
  else if (p.ex <= p.auj) phrase = "La date de votre épreuve est atteinte. Modifiez-la, en haut de cette page, pour préparer une autre échéance.";
  else {
    const morceaux = [];
    if (p.hb.cf) morceaux.push("lire " + pluriel(p.hb.cf, "fiche") + " (" + pluriel(p.luesSemaine.length, "lue") + ")");
    morceaux.push("répondre à " + p.hb.cq + " questions (" + pluriel(p.hb.q, "faite") + ")");
    morceaux.push(p.entretienFait ? "un entretien simulé (fait)" : "un entretien simulé sur l'épreuve " + p.epreuves[0].num);
    phrase = "Cette semaine : " + morceaux.join(", ") + ". " + (p.semaines > 1 ? "Il reste " + p.semaines + " semaines avant l'épreuve." : "C'est la dernière semaine avant l'épreuve.");
  }
  return h("section", { class: "carte phare", id: "carte-plan" },
    h("div", null, h("h2", null, "Votre semaine"), h("p", { class: "doux" }, phrase)),
    h("div", { class: "rang" },
      h("a", { class: "btn sec", href: "#plan" }, "Voir mon plan"),
      p.situees < nb ? h("a", { class: "btn discret", href: "#position" }, p.situees ? "Finir de me situer (" + p.situees + "/" + nb + ")" : "Me situer sur le référentiel") : null));
}
function tache(fait, nom, detail, agir) {
  return h("li", { class: fait ? "fait" : fait === null ? "libre" : null },
    h("span", { class: "coche", "aria-hidden": "true" }, fait ? "✓" : ""),
    h("div", { class: "pile", style: "gap:.3rem" },
      h("span", { class: "nom" }, fait ? h("span", { class: "sr" }, "Fait : ") : null, nom), detail),
    agir ? h("div", { class: "agir" }, agir) : null);
}
function listeFiches(lues, aLire, max) {
  return h("ul", { class: "mini" },
    lues.map(f => h("li", null, h("a", { href: "#f-" + f.id }, f.titre), " ", h("span", { class: "pastille ok" }, "lue"))),
    aLire.slice(0, max).map(f => h("li", null, h("a", { href: "#f-" + f.id }, f.titre))),
    aLire.length > max ? h("li", { class: "doux" }, "… et " + pluriel(aLire.length - max, "autre") + ", dans cet ordre de priorité.") : null);
}
function vuePlan() {
  const p = calculerPlan(), comp = competences(), toutes = toutesQuestions();
  const entete = h("div", { class: "entete" }, h("h1", null, "Votre plan de révision"), compteARebours(redessinerDate));
  const fragiles = comp.filter(c => niveau(c.id) && niveau(c.id) <= 2);
  const blocCompetences = h("section", { class: "pile" },
    h("h2", null, "Vos compétences à consolider"),
    p.situees === 0 ? h("p", { class: "doux" }, "Vous ne vous êtes pas encore situé sur le référentiel : le plan suit pour l'instant l'ordre des fiches.")
      : fragiles.length ? h("ul", null, fragiles.map(c => h("li", null, c.texte, " ", h("span", { class: "pastille attention" }, niveau(c.id) + " · " + NIVEAUX[niveau(c.id) - 1][0]))))
      : h("p", { class: "doux" }, "Aucune des compétences que vous avez situées n'est en dessous du niveau 3."),
    h("div", { class: "rang" }, h("a", { class: "btn sec", href: "#position" },
      p.situees === 0 ? "Me situer sur le référentiel" : p.situees < comp.length ? "Finir de me situer (" + p.situees + "/" + comp.length + ")" : "Revoir mon positionnement")));
  if (p.ex == null || p.ex <= p.auj) {
    const debut = p.nonLues.slice(0, 5);
    afficher(entete,
      h("p", { class: "note" }, p.ex == null ? "Indiquez la date de votre première épreuve, ci-dessus : le plan répartit alors les fiches, les quiz et les entretiens semaine par semaine."
        : "La date enregistrée est atteinte ou passée. Modifiez-la, ci-dessus, pour préparer une autre échéance."),
      debut.length ? h("section", { class: "pile" }, h("h2", null, "Par où commencer"),
        h("p", { class: "doux" }, "Les fiches non lues les plus utiles, d'après votre positionnement."), listeFiches([], debut, 5)) : null,
      blocCompetences);
    return;
  }
  const hb = p.hb, taches = [];
  if (p.situees < comp.length) taches.push(tache(false, "Vous situer sur le référentiel (" + p.situees + " sur " + comp.length + ")",
    h("span", { class: "detail" }, "Dix minutes : le plan classe ensuite les fiches selon vos besoins."),
    h("a", { class: "btn sec mini", href: "#position" }, "Me situer")));
  if (hb.cf > 0) taches.push(tache(p.luesSemaine.length >= hb.cf, "Lire " + pluriel(hb.cf, "fiche") + " (" + pluriel(Math.min(p.luesSemaine.length, hb.cf), "lue") + ")",
    [hb.cf > 12 ? h("span", { class: "detail" }, "Le délai est court : commencez par les premières, classées par priorité.") : null, listeFiches(p.luesSemaine, p.aLire, 10)],
    p.aLire.length ? h("a", { class: "btn sec mini", href: "#f-" + p.aLire[0].id }, "Lire") : null));
  else {
    const revoir = fichesARevoir(3, Math.floor(p.s0 / 7));
    taches.push(tache(null, "Toutes les fiches sont lues",
      revoir.length ? [h("span", { class: "detail" }, "À relire cette semaine, d'après vos compétences les moins sûres :"), listeFiches([], revoir, 3)]
        : h("span", { class: "detail" }, "Relisez celles qui touchent à votre dossier et à votre poste."),
      h("a", { class: "btn sec mini", href: "#fiches" }, "Fiches")));
  }
  taches.push(tache(hb.q >= hb.cq, "Répondre à " + hb.cq + " questions de quiz (" + pluriel(Math.min(hb.q, hb.cq), "faite") + ")",
    h("span", { class: "detail" }, "Soit " + pluriel(Math.ceil(hb.cq / TAILLE_SESSION), "session") + " de " + TAILLE_SESSION + " questions, à répartir sur la semaine."),
    h("button", { class: "btn sec mini", type: "button", onclick: () => lancerSession("Session du jour", toutes) }, "Quiz")));
  const enCours = etat.jury.session && !etat.jury.session.termine;
  taches.push(tache(p.entretienFait, p.entretienFait ? "Un entretien simulé" : "Un entretien simulé : épreuve " + p.epreuves[0].num + ", " + p.epreuves[0].court.toLowerCase(),
    h("span", { class: "detail" }, p.entretienFait ? "Relisez le bilan : il indique ce qu'il faut travailler." : "Les épreuves tournent d'une semaine à l'autre, en commençant par celle que vous avez le moins travaillée."),
    enCours ? h("a", { class: "btn sec mini", href: "#jury" }, "Reprendre") : p.entretienFait ? h("a", { class: "btn sec mini", href: "#jury" }, "Bilans")
      : h("button", { class: "btn sec mini", type: "button", onclick: () => allerEntretien(p.epreuves[0].id) }, "Préparer")));
  const d = etat.dossier, b = p.dossier, travaille = d.j >= p.s0;
  if (b.prochaine) taches.push(tache(travaille, "Avancer votre dossier : étape " + (b.etapes.indexOf(b.prochaine) + 1) + ", " + b.prochaine.e.titre.toLowerCase(),
    h("span", { class: "detail" }, b.faites + " étapes sur " + b.etapes.length + " rédigées."),
    h("a", { class: "btn sec mini", href: "#d-" + b.prochaine.e.id }, "Écrire")));
  else taches.push(tache(null, !d.relecture ? "Faire relire votre dossier" : !d.anticipation ? "Préparer les questions probables de la commission" : "Vous entraîner sur les questions probables de la commission",
    h("span", { class: "detail" }, "Les six étapes sont rédigées."),
    h("a", { class: "btn sec mini", href: "#dossier" }, "Atelier")));
  const suite = p.suite.slice(0, 12).map(s => h("details", null,
    h("summary", null, "Semaine du " + dateJour(s.debut) + (s.derniere ? " · dernière semaine" : s.fiches.length ? " · " + pluriel(s.fiches.length, "fiche") : "")),
    h("ul", { class: "mini", style: "padding-top:.6rem" },
      s.derniere ? h("li", null, "Révision générale, sans nouvelle fiche : relire celles de vos compétences les moins sûres, refaire les questions à revoir, reprendre les bilans de vos entretiens et les retours sur votre dossier.")
        : s.fiches.length ? h("li", null, "Fiches : ", s.fiches.map((f, i) => [i ? " · " : null, h("a", { href: "#f-" + f.id }, f.titre)])) : h("li", null, "Fiches : relire celles de vos compétences les moins sûres."),
      h("li", null, "Quiz : la session du jour, plusieurs fois dans la semaine."),
      h("li", null, s.derniere ? "Entretiens simulés : un par épreuve si vous le pouvez." : "Entretien simulé : épreuve " + s.epreuve.num + ", " + s.epreuve.court.toLowerCase() + "."))));
  afficher(entete,
    h("p", { class: "doux" }, (p.semaines > 1 ? "Il vous reste " + p.semaines + " semaines. " : "C'est la dernière semaine avant l'épreuve. ")
      + "Le plan est recalculé chaque lundi d'après ce que vous avez fait et la manière dont vous vous situez sur le référentiel."),
    h("section", { class: "pile" },
      h("div", { class: "entete" }, h("h2", null, "Cette semaine"), h("span", { class: "petit doux" }, "du lundi " + dateJour(p.s0) + " au dimanche " + dateJour(p.s0 + 6))),
      p.semaines === 1 ? h("p", { class: "note" }, "Dernière ligne droite : privilégiez la révision de ce que vous avez déjà vu, vos bilans d'entretien et la présentation de votre dossier.") : null,
      h("ul", { class: "taches" }, taches)),
    p.suite.length ? h("section", { class: "pile" }, h("h2", null, "Semaines suivantes"), h("div", null, suite),
      p.suite.length > 12 ? h("p", { class: "petit doux" }, "Le programme des semaines plus lointaines s'affichera au fur et à mesure.") : null) : null,
    blocCompetences);
}

/* ---------- Navigation ---------- */
function rendre() {
  if (!D) return;
  const nom = (location.hash || "#accueil").slice(1);
  let rubrique = nom;
  if (nom.slice(0, 2) === "f-") { rubrique = "fiches"; vueFiche(nom.slice(2)); }
  else if (nom === "fiches") vueFiches();
  else if (nom === "quiz") vueQuiz();
  else if (nom === "jury") vueJury();
  else if (nom === "sigles") vueSigles();
  else if (nom === "dossier") vueDossier();
  else if (nom === "dossier-texte") { rubrique = "dossier"; vueTexteDossier(); }
  else if (nom.slice(0, 2) === "d-") { rubrique = "dossier"; vueEtape(nom.slice(2)); }
  else if (nom === "plan") { rubrique = "accueil"; vuePlan(); }
  else if (nom === "position") { rubrique = "accueil"; vuePosition(); }
  else if (nom === "admin" && acces && acces.admin) { rubrique = ""; vueAdmin(); }
  else { rubrique = "accueil"; vueAccueil(); }
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.dataset.vue === rubrique) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", () => {
  enregistrerDiffere();
  if (/^#(dossier|d-)/.test(location.hash || "")) verifierDistant();
  if ((location.hash || "").slice(1) !== "jury") { prepa = null; banque = null; }
  if ((location.hash || "").slice(1) !== "admin") admin.invitations = null;
  rendre();
  window.scrollTo(0, 0);
  vue.focus({ preventScroll: true });
});

function echecChargement() {
  afficher(h("h1", null, "Votre préparation"),
    h("p", { class: "note erreur" }, "Le contenu n'a pas pu être chargé. Vérifiez votre connexion, puis réessayez."),
    h("div", null, h("button", { class: "btn", type: "button", onclick: ouvrir }, "Réessayer")));
}
/* ---------- Connexion, accès, compte ---------- */
function barre(visible) { document.querySelector(".nav").hidden = !visible; }
function piedCompte() {
  const p = document.getElementById("pied-compte");
  if (!utilisateur) { p.replaceChildren(); return; }
  p.replaceChildren("Connecté : " + utilisateur.email + " · ",
    h("button", { class: "lien", type: "button", onclick: deconnecter }, "Se déconnecter"));
  if (acces && acces.admin) p.append(" · ", h("a", { href: "#admin" }, "Administration"));
}
function erreurConnexion(e) {
  const c = e && (e.code || ""), m = e && (e.message || "");
  if (c === "over_email_send_rate_limit" || c === "over_request_rate_limit" || (e && e.status === 429)) return "Trop de demandes en peu de temps. Patientez une minute, puis réessayez.";
  if (c === "otp_expired" || c === "invalid_credentials") return "Ce code n'est pas le bon, ou il a expiré. Vérifiez-le, ou demandez un nouveau courriel.";
  if (c === "signup_disabled" || c === "otp_disabled" || c === "hook_payload_invalid_content_type" || /liste des personnes autoris/.test(m)) return "Cette adresse ne figure pas sur la liste des personnes autorisées. Vérifiez l'adresse saisie, ou contactez la personne qui vous a proposé l'outil.";
  if (c === "validation_failed" || c === "email_address_invalid") return "Cette adresse ne semble pas valide.";
  return "La connexion n'a pas abouti. Vérifiez votre accès à Internet, puis réessayez.";
}
async function demanderCourriel(email) {
  connexion.erreur = ""; connexion.info = "";
  const r = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
  if (utilisateur) return;
  if (r.error) { connexion.erreur = erreurConnexion(r.error); }
  else { connexion.etape = "code"; connexion.email = email; }
  vueConnexion();
}
function vueConnexion() {
  if (connexion.etape === "code") {
    const code = h("input", { id: "connexion-code", type: "text", inputmode: "numeric", autocomplete: "one-time-code", maxlength: "10", placeholder: "123456" });
    code.style.maxWidth = "12rem";
    const bouton = h("button", { class: "btn", type: "submit" }, "Valider le code");
    afficher(
      h("div", null, h("h1", null, "Consultez votre messagerie"),
        h("p", { class: "doux" }, "Un courriel vient d'être envoyé à " + connexion.email + ". Cliquez sur le lien qu'il contient ou, s'il affiche un code, saisissez-le ici. Pensez à regarder dans les courriers indésirables.")),
      h("form", { class: "pile", style: "max-width:26rem", onsubmit: async (ev) => {
        ev.preventDefault();
        const t = code.value.replace(/\D/g, "");
        if (t.length < 6) { code.focus(); return; }
        bouton.disabled = true;
        const r = await sb.auth.verifyOtp({ email: connexion.email, token: t, type: "email" });
        if (r.error && !utilisateur) { connexion.erreur = erreurConnexion(r.error); vueConnexion(); }
      } },
        h("div", { class: "champ" }, h("label", { for: "connexion-code" }, "Code reçu par courriel"), code),
        connexion.erreur ? h("p", { class: "note erreur", role: "alert" }, connexion.erreur) : null,
        connexion.info ? h("p", { class: "note", role: "status" }, connexion.info) : null,
        h("div", { class: "rang" }, bouton,
          h("button", { class: "btn discret", type: "button", onclick: () => { connexion = { etape: "adresse", email: connexion.email, erreur: "", info: "" }; vueConnexion(); } }, "Changer d'adresse"))),
      h("p", { class: "petit doux" }, "Rien reçu après quelques minutes ? ",
        h("button", { class: "lien", type: "button", onclick: async (ev) => { ev.target.disabled = true; await demanderCourriel(connexion.email); if (!connexion.erreur) { connexion.info = "Un nouveau courriel a été envoyé."; vueConnexion(); } } }, "Renvoyer le courriel")));
    code.focus();
    return;
  }
  const email = h("input", { id: "connexion-email", type: "email", autocomplete: "email", required: true, maxlength: "254", value: connexion.email || "", placeholder: "prenom.nom@exemple.fr" });
  const bouton = h("button", { class: "btn", type: "submit" }, "Recevoir le courriel de connexion");
  afficher(
    h("div", null, h("h1", null, "Connexion"),
      h("p", { class: "doux" }, "Cet outil de révision du CAPPEI est réservé aux personnes invitées. Indiquez l'adresse avec laquelle vous avez été invité : vous recevrez un courriel pour vous connecter, sans mot de passe à retenir.")),
    h("form", { class: "pile", style: "max-width:26rem", onsubmit: async (ev) => {
      ev.preventDefault();
      const a = email.value.trim().toLowerCase();
      if (!a) { email.focus(); return; }
      bouton.disabled = true; bouton.textContent = "Envoi en cours…";
      await demanderCourriel(a);
    } },
      h("div", { class: "champ" }, h("label", { for: "connexion-email" }, "Votre adresse électronique"), email),
      connexion.erreur ? h("p", { class: "note erreur", role: "alert" }, connexion.erreur) : null,
      h("div", { class: "rang" }, bouton)));
}
function vueNonAutorise() {
  afficher(
    h("div", null, h("h1", null, "Accès réservé"),
      h("p", { class: "doux" }, "Vous êtes connecté avec l'adresse " + utilisateur.email + ", mais elle ne figure pas sur la liste des personnes autorisées.")),
    h("p", { class: "note" }, "Si vous avez été invité avec une autre adresse, déconnectez-vous et reconnectez-vous avec celle-là. Sinon, contactez la personne qui vous a proposé l'outil."),
    h("div", { class: "rang" },
      h("button", { class: "btn", type: "button", onclick: ouvrir }, "Réessayer"),
      h("button", { class: "btn discret", type: "button", onclick: deconnecter }, "Se déconnecter")));
}
async function deconnecter() {
  enregistrerDiffere();
  if (syncOk && (enAttente || ecriture)) { try { await pousser(); } catch (e) {} }
  /* La copie de l'appareil n'est retirée que si le compte en ligne est à jour. */
  const k = cleLocale();
  if (k && syncOk && syncConfirmee && !enAttente && !ecriture) { try { localStorage.removeItem(k); localStorage.removeItem(k + ":sync"); } catch (e) {} }
  await sb.auth.signOut({ scope: "local" });
}
function surSession(s) {
  const u = s && s.user ? { id: s.user.id, email: s.user.email || "" } : null;
  if (u && utilisateur && u.id === utilisateur.id) return;   // simple renouvellement de la connexion
  if (appel && appel.ctl) appel.ctl.abort();
  if (appelD && appelD.ctl) appelD.ctl.abort();
  clearTimeout(minuterie); clearTimeout(differe); differe = null;
  utilisateur = u; acces = null; D = null; session = null; prepa = null; banque = null; appel = null; appelD = null; aMontrer = null;
  syncOk = false; syncConfirmee = false; enAttente = false; restantJury = null;
  admin = { invitations: null, contenus: null, usage: null, erreur: "", message: "" };
  etat = lire(); base = lireBase(); dernierControle = 0;
  sansRepere = false;
  try { sansRepere = !!(u && etat.maj) && localStorage.getItem(cleLocale() + ":sync") == null; } catch (e) {}
  appliquerTaille(); piedCompte(); piedSync();
  if (!u) { barre(false); connexion = { etape: "adresse", email: "", erreur: "", info: "" }; vueConnexion(); return; }
  ouvrir();
}
async function ouvrir() {
  const moi = utilisateur.id;
  barre(false);
  afficher(h("h1", null, "Votre préparation"), h("p", { class: "attente" }, "Chargement des fiches, des questions et des sujets d'entretien…"));
  try {
    const r = await sb.rpc("mon_acces");
    if (r.error) throw r.error;
    if (!utilisateur || utilisateur.id !== moi) return;
    acces = r.data || {};
    piedCompte();
    if (!acces.autorise) { vueNonAutorise(); return; }
    await Promise.all([charger(), initSync()]);
    if (!utilisateur || utilisateur.id !== moi) return;
    barre(true); rendre();
  } catch (e) { if (utilisateur && utilisateur.id === moi) echecChargement(); }
}

/* ---------- Administration ---------- */
async function chargerAdmin() {
  const depuis = new Date(Date.now() - 86400000).toISOString();
  const [a, b, c] = await Promise.all([
    sb.from("invitations").select("email,admin,note,cree_le").order("email"),
    sb.from("contenus").select("cle,maj").order("cle"),
    sb.from("jury_appels").select("user_id,poids,tokens_entree,tokens_sortie").gte("cree_le", depuis).limit(2000)
  ]);
  admin.invitations = a.data || []; admin.contenus = b.data || []; admin.usage = c.data || [];
  admin.erreur = (a.error || b.error || c.error) ? "Une partie des informations n'a pas pu être chargée. Rechargez la page pour réessayer." : "";
  if ((location.hash || "").slice(1) === "admin") rendre();
}
function vueAdmin() {
  if (!admin.invitations) {
    afficher(h("h1", null, "Administration"), h("p", { class: "attente" }, "Chargement…"));
    chargerAdmin();
    return;
  }
  const dire = (texte) => { admin.message = texte; admin.invitations = null; rendre(); };
  /* Personnes invitées */
  const email = h("input", { id: "invite-email", type: "email", required: true, maxlength: "254", placeholder: "prenom.nom@exemple.fr" });
  const note = h("input", { id: "invite-note", type: "text", maxlength: "200", placeholder: "Facultatif : promotion, académie…" });
  const estAdmin = h("input", { id: "invite-admin", type: "checkbox" });
  const alerte = h("p", { class: "note erreur", role: "alert", hidden: true });
  const lignes = admin.invitations.map(i => {
    const moi = i.email === utilisateur.email.toLowerCase();
    const retirer = h("button", { class: "lien", type: "button" }, "Retirer");
    retirer.addEventListener("click", async () => {
      if (!retirer.dataset.sur) { retirer.dataset.sur = "1"; retirer.textContent = "Confirmer le retrait"; return; }
      retirer.disabled = true;
      const r = await sb.from("invitations").delete().eq("email", i.email);
      dire(r.error ? "Le retrait n'a pas abouti." : i.email + " n'a plus accès à l'outil.");
    });
    return h("div", null,
      h("div", null, h("strong", null, i.email), i.admin ? h("span", { class: "pastille ok", style: "margin-left:.5rem" }, "Administration") : null,
        i.note ? h("span", { class: "def" }, i.note) : null),
      moi ? h("span", { class: "petit doux" }, "Vous") : retirer);
  });
  /* Contenus */
  const fichiers = h("input", { id: "contenus-fichiers", type: "file", accept: ".json,application/json", multiple: true });
  const etatImport = h("p", { class: "note", role: "status", hidden: true });
  const publier = h("button", { class: "btn sec", type: "button" }, "Publier les fichiers choisis");
  publier.addEventListener("click", async () => {
    const liste = Array.from(fichiers.files || []);
    if (!liste.length) { fichiers.focus(); return; }
    publier.disabled = true;
    const faits = [], refus = [];
    for (const f of liste) {
      const cle = f.name.replace(/\.json$/i, "");
      try {
        if (!FICHIERS.includes(cle)) throw new Error("nom");
        const donnees = JSON.parse(await f.text());
        if (cle === "meta" ? (!donnees || typeof donnees !== "object" || Array.isArray(donnees)) : (!Array.isArray(donnees) || !donnees.length)) throw new Error("forme");
        const r = await sb.from("contenus").upsert({ cle, donnees, maj: new Date().toISOString() });
        if (r.error) throw r.error;
        faits.push(cle);
      } catch (e) { refus.push(f.name); }
    }
    if (faits.length) { try { await charger(); } catch (e) {} }
    dire((faits.length ? "Publié : " + faits.join(", ") + ". " : "") + (refus.length ? "Refusé : " + refus.join(", ") + " (le nom doit être celui d'un contenu, par exemple fiches.json, et le fichier doit sortir de build.py)." : ""));
  });
  /* Jury */
  const u = admin.usage, personnes = new Set(u.map(x => x.user_id)).size;
  const entree = u.reduce((n, x) => n + (x.tokens_entree || 0), 0), sortie = u.reduce((n, x) => n + (x.tokens_sortie || 0), 0);
  const echanges = u.reduce((n, x) => n + (x.poids || 1), 0);
  afficher(
    h("div", null, h("h1", null, "Administration"), h("p", { class: "doux" }, "Cette page n'est visible que des personnes qui administrent l'outil.")),
    admin.message ? h("p", { class: "note", role: "status" }, admin.message) : null,
    admin.erreur ? h("p", { class: "note erreur", role: "alert" }, admin.erreur) : null,
    h("section", { class: "pile" }, h("h2", null, "Personnes invitées"),
      h("p", { class: "doux" }, pluriel(admin.invitations.length, "adresse") + ". Une personne invitée se connecte avec son adresse, sans mot de passe ; la retirer lui ferme l'accès aussitôt."),
      h("div", { class: "lignes" }, lignes),
      h("form", { class: "pile carte", style: "max-width:32rem", onsubmit: async (ev) => {
        ev.preventDefault();
        const a = email.value.trim().toLowerCase();
        if (!a) { email.focus(); return; }
        const r = await sb.from("invitations").insert({ email: a, note: note.value.trim() || null, admin: estAdmin.checked });
        if (r.error) { alerte.hidden = false; alerte.textContent = r.error.code === "23505" ? "Cette adresse est déjà invitée." : "L'invitation n'a pas abouti. Vérifiez l'adresse."; return; }
        dire(a + " peut maintenant se connecter. Pensez à lui transmettre l'adresse du site.");
      } },
        h("h3", null, "Inviter une personne"),
        h("div", { class: "champ" }, h("label", { for: "invite-email" }, "Adresse électronique"), email),
        h("div", { class: "champ" }, h("label", { for: "invite-note" }, "Note"), note),
        h("label", { class: "case", for: "invite-admin" }, estAdmin, "Peut aussi administrer l'outil"),
        alerte,
        h("div", { class: "rang" }, h("button", { class: "btn", type: "submit" }, "Inviter")))),
    h("section", { class: "pile" }, h("h2", null, "Contenus publiés"),
      h("div", { class: "lignes" }, admin.contenus.map(c => h("div", null, h("strong", null, c.cle + ".json"), h("span", { class: "petit doux" }, "mis à jour le " + dateFr(c.maj))))),
      h("div", { class: "champ", style: "max-width:32rem" }, h("label", { for: "contenus-fichiers" }, "Remplacer des contenus"),
        h("span", { class: "aide" }, "Choisissez un ou plusieurs fichiers du dossier data produit par build.py. Ils remplacent aussitôt les contenus du même nom pour tout le monde."), fichiers),
      etatImport, h("div", { class: "rang" }, publier)),
    h("section", { class: "pile" }, h("h2", null, "Jury simulé"),
      h("p", null, u.length ? "Sur les dernières 24 heures : " + pluriel(echanges, "échange") + " avec Claude, par " + pluriel(personnes, "personne") + " ; environ " + entree.toLocaleString("fr-FR") + " jetons lus et " + sortie.toLocaleString("fr-FR") + " jetons écrits par Claude."
        : "Aucun échange avec le jury sur les dernières 24 heures."),
      h("p", { class: "petit doux" }, "Chaque question et chaque bilan d'entretien compte pour un échange ; une relecture de dossier ou une liste de questions probables en compte cinq. Les plafonds par personne et pour l'ensemble du site se règlent dans la base (table private.reglages).")));
  admin.message = "";
}

/* ---------- Démarrage ---------- */
if (!sb) {
  afficher(h("h1", null, "Prépa CAPPEI"), h("p", { class: "note erreur" }, "Le site n'est pas configuré : le fichier config.js ou la bibliothèque de connexion est introuvable."));
} else {
  /* La bibliothèque signale la session trouvée au chargement, puis chaque connexion ou déconnexion.
     On sort de son rappel avant de l'interroger de nouveau. */
  sb.auth.onAuthStateChange((evenement, s) => { setTimeout(() => surSession(s), 0); });
}
})();
