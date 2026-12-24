// Lecture vocale : transforme les formules (LaTeX) et le texte en français prononçable.
// direFormule("\\dfrac{x+1}{2}") → « le quotient de ixe plus 1 par 2 »
// Les lettres isolées sont écrites comme elles se prononcent, sinon la voix lit « 2 m » « deux mètres ».

const LETTRES = { a: "a", b: "bé", c: "cé", d: "dé", e: "e", f: "effe", g: "gé", h: "hache", i: "i", j: "ji", k: "ka", l: "elle", m: "emme", n: "enne", o: "o", p: "pé", q: "ku", r: "erre", s: "esse", t: "té", u: "u", v: "vé", w: "double vé", x: "ixe", y: "i grec", z: "zède" };
const lettre = (c) => LETTRES[c.toLowerCase()] ?? c;
const epeler = (mot) => [...mot].map(lettre).join(" ");

// ---------- Unités ----------
// symbole → [singulier, pluriel, féminin]
const BASES = {
  m: ["mètre"], g: ["gramme"], L: ["litre"], l: ["litre"], s: ["seconde", 1], A: ["ampère"], V: ["volt"], W: ["watt"], Wh: ["wattheure"],
  J: ["joule"], N: ["newton"], C: ["coulomb"], F: ["farad"], Hz: ["hertz"], Pa: ["pascal"], Bq: ["becquerel"], eV: ["électronvolt"],
  mol: ["mole", 1], "Ω": ["ohm"], K: ["kelvin"], S: ["siemens"], T: ["tesla"], rad: ["radian"], bar: ["bar"], pc: ["parsec"], Ah: ["ampère-heure"], Sv: ["sievert"], Gy: ["gray"],
};
const PREFIXES = { k: "kilo", h: "hecto", da: "déca", d: "déci", c: "centi", m: "milli", "µ": "micro", n: "nano", p: "pico", M: "méga", G: "giga", T: "téra" };
const UNITES = {
  min: ["minute", 1], h: ["heure", 1], j: ["jour"], jour: ["jour"], jours: ["jour"], an: ["an"], ans: ["an"], "°C": ["degré Celsius"], "°": ["degré"], "%": ["pour cent"], "€": ["euro"],
  dB: ["décibel"], atm: ["atmosphère", 1], ha: ["hectare"], t: ["tonne", 1], u: ["unité de masse atomique", 1], ua: ["unité astronomique", 1],
  al: ["année-lumière", 1], "a.l.": ["année-lumière", 1], div: ["division", 1], tr: ["tour"], D: ["dioptrie", 1], "δ": ["dioptrie", 1],
};
for (const [s, u] of Object.entries(BASES)) {
  UNITES[s] ??= u;
  for (const [p, nom] of Object.entries(PREFIXES)) UNITES[p + s] ??= [nom + u[0], u[1]];
}
// Écritures qui ressemblent à une unité mais n'en sont pas (grandeurs, sigles)
for (const faux of ["pH", "cl", "dS", "dT", "dV", "dA", "dF", "dC", "dN", "dK", "cV", "cK", "nT", "hs", "cS", "ds", "MC", "MA", "MN", "MS", "MT", "MF", "MK", "TA", "TC", "TN", "GN", "GA", "GF", "GS", "TS", "TL", "GL", "ML", "Mm"]) delete UNITES[faux];
const INVARIABLES = /(?:hertz|siemens|pour cent)$/;
// Accord : seul le premier mot varie (« degrés Celsius », « années-lumière »)
const pluriel = (nom) => INVARIABLES.test(nom) ? nom : nom === "ampère-heure" ? "ampères-heures" : nom.replace(/^[^\s-]+/, "$&s");

// Décompose « mol·L^{-1} », « km/h », « cm³ » ; renvoie null si ce n'est pas une unité.
function lireUnite(brut) {
  let s = brut.replace(/\\mu\s*|μ/g, "µ").replace(/\\Omega\s*/g, "Ω").replace(/\{?\^\s*\{?\s*\\circ\s*\}?\}?\s*C/g, "°C").replace(/\^\s*\{?\s*\\circ\s*\}?/g, "°")
    .replace(/\\%/g, "%").replace(/\\cdot\s*/g, "·").replace(/A\s*·\s*h$/, "Ah").replace(/\\[,;! ]/g, "").replace(/\s+/g, "")
    .replace(/⁻¹/g, "^{-1}").replace(/⁻²/g, "^{-2}").replace(/⁻³/g, "^{-3}").replace(/²/g, "^2").replace(/³/g, "^3");
  const facteurs = [];
  let signe = 1;
  while (s) {
    const m = /^(a\.l\.|[A-Za-zµΩ°%€δ]+)(?:\^(?:\{(-?\d)\}|(\d)))?([·/]|$)/.exec(s);
    if (!m || !Object.hasOwn(UNITES, m[1])) return null;
    facteurs.push({ sym: m[1], exp: signe * Number(m[2] ?? m[3] ?? 1) });
    if (m[4] && s.length === m[0].length) return null;
    signe = m[4] === "/" ? -1 : 1;
    s = s.slice(m[0].length);
  }
  return facteurs.length ? facteurs : null;
}
// valeur : nombre qui précède (NaN si inconnu, on met alors le pluriel)
function direUnite(facteurs, valeur = NaN) {
  const plur = !(Math.abs(valeur) < 2);
  const dit = facteurs.map(({ sym, exp }, i) => {
    const [nom, fem] = UNITES[sym];
    const n = Math.abs(exp);
    const accord = exp > 0 && plur && (i === 0 || facteurs[i - 1].exp > 0);
    const puis = n === 1 ? "" : /m$/.test(sym) ? (n === 2 ? " carré" : " cube") + (accord ? "s" : "") : n === 2 ? ` carré${fem ? "e" : ""}${accord ? "s" : ""}` : n === 3 ? " au cube" : ` puissance ${n}`;
    return (exp < 0 ? "par " : "") + (accord ? pluriel(nom) : nom) + puis;
  });
  return dit.join(" ");
}
const feminine = (facteurs) => facteurs[0].exp > 0 && !!UNITES[facteurs[0].sym][1];
const nombreDe = (s) => parseFloat(String(s).replace(/\s/g, "").replace(",", "."));

// ---------- Analyse du LaTeX ----------
const GRECQUES = { alpha: "alpha", beta: "bêta", gamma: "gamma", delta: "delta", Delta: "delta", epsilon: "epsilon", varepsilon: "epsilon", eta: "êta", theta: "thêta", Theta: "thêta", lambda: "lambda", Lambda: "lambda", mu: "mu", nu: "nu", xi: "xi", pi: "pi", Pi: "pi", rho: "rô", sigma: "sigma", Sigma: "sigma", tau: "tau", phi: "phi", varphi: "phi", Phi: "phi", chi: "khi", psi: "psi", Psi: "psi", omega: "oméga", Omega: "oméga", Gamma: "gamma", ell: "elle", imath: "i", jmath: "ji" };
const RELATIONS = {
  "=": "égale", "<": "inférieur à", ">": "supérieur à", leq: "inférieur ou égal à", le: "inférieur ou égal à", leqslant: "inférieur ou égal à", geq: "supérieur ou égal à", ge: "supérieur ou égal à", geqslant: "supérieur ou égal à",
  neq: "différent de", ne: "différent de", approx: "environ égal à", simeq: "environ égal à", sim: "suit", equiv: "congru à", in: "appartient à", notin: "n'appartient pas à", ni: "contient", subset: "inclus dans", mid: "tel que",
  iff: ", équivaut à,", Leftrightarrow: ", équivaut à,", Longleftrightarrow: ", équivaut à,", Rightarrow: ", donc,", Longrightarrow: ", donc,", implies: ", donc,", Leftarrow: ", est impliqué par,",
  to: "tend vers", rightarrow: "donne", longrightarrow: "donne", rightleftarrows: "en équilibre avec", rightleftharpoons: "en équilibre avec", leftrightarrow: "équivaut à", leftarrow: "reçoit", mapsto: "a pour image",
  parallel: "parallèle à", perp: "perpendiculaire à", ll: "très inférieur à", gg: "très supérieur à", propto: "proportionnel à", nmid: "ne divise pas",
};
const OPERATIONS = { "+": "plus", "-": "moins", "*": "fois", times: "fois", div: "divisé par", pm: "plus ou moins", mp: "moins ou plus", cap: "inter", cup: "union", setminus: "privé de", "/": "sur" };
const FONCTIONS = { cos: "cosinus", sin: "sinus", tan: "tangente", arccos: "arc cosinus", arcsin: "arc sinus", arctan: "arc tangente", ln: "elle enne", log: "log", exp: "exponentielle", det: "déterminant", arg: "argument", max: "maximum", min: "minimum", Card: "cardinal", card: "cardinal", PGCD: "PGCD", PPCM: "PPCM", Re: "partie réelle", Im: "partie imaginaire" };
const SYMBOLES = { infty: "l'infini", forall: "pour tout", exists: "il existe", varnothing: "l'ensemble vide", emptyset: "l'ensemble vide", square: "case à compléter", Box: "case à compléter", nearrow: "croissante", searrow: "décroissante", "%": "pour cent", prime: "prime", partial: "d rond", hbar: "h barre", bullet: "", star: "étoile", circ: "rond", "€": "euros", "?": "?", "&": "et", "#": "dièse", "_": " " };
const ACCENTS = { vec: "vecteur", overrightarrow: "vecteur", widehat: "angle", hat: "chapeau", overline: "barre", bar: "barre", dot: "point", ddot: "deux points" };
const POLICES = ["mathbb", "mathcal", "mathscr", "mathbf", "mathit", "boldsymbol", "operatorname", "mathsf"];
const IGNORES = new Set(["left", "right", "big", "Big", "bigg", "Bigg", "bigl", "bigr", "Bigl", "Bigr", "limits", "nolimits", "displaystyle", "textstyle", "scriptstyle", "hline", "mathstrut", "strut", "!", "middle"]);

function jetons(tex) {
  const s = tex.replace(/²/g, "^2").replace(/³/g, "^3").replace(/°/g, "^{\\circ}").replace(/…/g, "\\dots ").replace(/[−–]/g, "-").replace(/×/g, "\\times ").replace(/÷/g, "\\div ").replace(/π/g, "\\pi ").replace(/≤/g, "\\leq ").replace(/≥/g, "\\geq ").replace(/≈/g, "\\approx ").replace(/·/g, "\\cdot ").replace(/→/g, "\\rightarrow ").replace(/’/g, "'");
  const t = [];
  const re = /\\([a-zA-Z]+|[\s\S])|(\d+(?:\{,\}\d+|,(?=\d)\d+)?)|([\s\S])/g;
  for (let m; (m = re.exec(s));) t.push({ cmd: m[1], nb: m[2], c: m[3], i: m.index, fin: re.lastIndex });
  return { t, s };
}

function analyser(tex) {
  const { t, s } = jetons(tex);
  let p = 0;
  const saute = () => { while (t[p]?.c !== undefined && /\s/.test(t[p].c)) p++; };
  // Texte brut d'un groupe { … }, sans l'analyser
  function brut() {
    saute();
    if (t[p]?.c !== "{") { const k = t[p++]; return k ? s.slice(k.i, k.fin) : ""; }
    const debut = t[p].fin;
    let n = 1; p++;
    while (p < t.length && n) { if (t[p].c === "{") n++; else if (t[p].c === "}") n--; p++; }
    return s.slice(debut, t[p - 1].i);
  }
  function argument() {
    saute();
    if (t[p]?.c === "{") { p++; const l = suite((k) => k.c === "}"); p++; return l; }
    const n = noeud();
    return n ? [n] : [];
  }
  function lignes(nom) {
    const rangs = [[]];
    const fin = (k) => k.c === "&" || k.cmd === "\\" || k.cmd === "end";
    for (;;) {
      rangs.at(-1).push(suite(fin));
      const k = t[p++];
      if (!k) break;
      if (k.cmd === "\\") rangs.push([]);
      if (k.cmd === "end") { brut(); break; }
    }
    return { t: "env", nom, rangs: rangs.filter((r) => r.some((c) => c.length)) };
  }
  function noeud() {
    const k = t[p++];
    if (!k) return null;
    if (k.nb !== undefined) return { t: "nb", v: k.nb.replace("{,}", ",") };
    if (k.cmd !== undefined) {
      const c = k.cmd;
      if (IGNORES.has(c)) { if ((c === "left" || c === "right") && t[p]?.c === ".") p++; return null; }
      if (/^[\s,;:]$/.test(c) || c === "quad" || c === "qquad") return { t: "sp", large: c.length > 1 };
      if (c === "{" || c === "}") return { t: "del", v: "\\" + c };
      if (/^(lvert|rvert|vert)$/.test(c)) return { t: "del", v: "|" };
      if (/^(\||Vert|lVert|rVert)$/.test(c)) return { t: "del", v: "‖" };
      if (c === "lfloor" || c === "rfloor") return { t: "del", v: c };
      if (/^[dt]?frac$/.test(c)) return { t: "frac", a: argument(), b: argument() };
      if (/^[dt]?binom$/.test(c)) return { t: "binom", a: argument(), b: argument() };
      if (c === "sqrt") {
        let ordre = null;
        saute();
        if (t[p]?.c === "[") { p++; ordre = suite((x) => x.c === "]"); p++; }
        return { t: "racine", ordre, a: argument() };
      }
      if (c === "mathrm") return { t: "rm", brut: brut() };
      if (c === "text" || c === "textbf" || c === "textit" || c === "mbox") return { t: "txt", brut: brut() };
      if (POLICES.includes(c)) return { t: "grp", c: argument(), police: c };
      if (Object.hasOwn(ACCENTS, c)) return { t: "acc", v: c, a: argument() };
      if (c === "underline" || c === "underbrace" || c === "boxed" || c === "cancel") return { t: "grp", c: argument() };
      if (c === "overset") { const h = brut(); const a = argument(); return h.includes("frown") ? { t: "acc", v: "arc", a } : { t: "grp", c: a }; }
      if (c === "phantom" || c === "hspace" || c === "color") { brut(); return null; }
      if (c === "begin") { const nom = brut(); if (nom === "array") brut(); return lignes(nom); }
      if (c === "not") { const n = noeud(); return n && { t: "rel", v: n.v === "subset" ? "non inclus dans" : n.v === "in" ? "n'appartient pas à" : "différent de" }; }
      if (c === "dots" || c === "ldots" || c === "cdots") return { t: "dots" };
      if (c === "cdot") return { t: "op", v: "cdot" };
      if (/^(lim|sum|int|prod)$/.test(c)) return { t: "grand", v: c };
      if (Object.hasOwn(GRECQUES, c)) return { t: "let", v: c, grec: true };
      if (Object.hasOwn(FONCTIONS, c)) return { t: "fn", v: c };
      if (Object.hasOwn(RELATIONS, c)) return { t: "rel", v: c };
      if (Object.hasOwn(OPERATIONS, c)) return { t: "op", v: c };
      return { t: "sym", v: c };
    }
    const c = k.c;
    if (/\s|~/.test(c)) return null;
    if (c === "{") { const l = suite((x) => x.c === "}"); p++; return { t: "grp", c: l }; }
    if (c === "}" || c === "&") return null;
    if ("()[]|".includes(c)) return { t: "del", v: c };
    if ("=<>".includes(c)) return { t: "rel", v: c };
    if ("+-*/".includes(c)) return { t: "op", v: c };
    if (",;.:".includes(c)) return { t: "ponct", v: c };
    if (c === "!") return { t: "fact" };
    if (/\p{L}/u.test(c)) return { t: "let", v: c };
    return { t: "sym", v: c };
  }
  function suite(arret) {
    const l = [];
    while (p < t.length && !arret(t[p])) {
      const k = t[p];
      if (k.c === "'" ) { p++; const d = l.findLast((n) => n.t !== "sp"); if (d) d.prime = (d.prime || 0) + 1; continue; }
      if (k.c === "^" || k.c === "_") {
        p++;
        const a = argument();
        let d = l.at(-1);
        if (!d || (d.t === "sp" && k.c === "^")) { d = { t: "grp", c: [] }; l.push(d); }
        if (a.length === 1 && a[0].v === "prime") { d.prime = (d.prime || 0) + 1; continue; }
        d[k.c === "^" ? "sup" : "sub"] = a;
        continue;
      }
      const n = noeud();
      if (n) l.push(n);
    }
    return plier(l);
  }
  return suite(() => false);
}

// Regroupe les délimiteurs : parenthèses, intervalles à la française, valeurs absolues, ensembles.
function plier(l) {
  const estDel = (n, v) => n.t === "del" && v.includes(n.v);
  // parenthèses appariées et accolades
  const pile = [[]];
  const ouvertures = [];
  for (const n of l) {
    if (n.t === "del" && (n.v === "(" || n.v === "\\{")) { ouvertures.push(n); pile.push([]); continue; }
    const attendu = ouvertures.at(-1)?.v === "(" ? ")" : "\\}";
    if (n.t === "del" && ouvertures.length && n.v === attendu) {
      const c = pile.pop();
      ouvertures.pop();
      pile.at(-1).push({ ...n, t: attendu === ")" ? "par" : "ens", c: plierCrochets(c) });
      continue;
    }
    pile.at(-1).push(n);
  }
  while (ouvertures.length) { const c = pile.pop(); pile.at(-1).push(ouvertures.pop(), ...c); }
  return plierCrochets(pile[0]);

  function plierCrochets(x) {
    const r = [];
    for (let i = 0; i < x.length; i++) {
      const n = x[i];
      if (estDel(n, ["[", "]"])) {
        const pv = x.findIndex((m, j) => j > i && m.t === "ponct" && m.v === ";");
        const premier = x.findIndex((m, j) => j > i && estDel(m, ["[", "]"]));
        if (pv > 0 && premier > pv) {
          r.push({ ...x[premier], t: "intervalle", ouvG: n.v === "]", ouvD: x[premier].v === "[", a: x.slice(i + 1, pv), b: x.slice(pv + 1, premier) });
          i = premier; continue;
        }
        const f = x.findIndex((m, j) => j > i && estDel(m, ["]", ")"]));
        if (n.v === "[" && f > 0) {
          r.push({ ...x[f], t: "crochet", demi: x[f].v === ")", c: plierCrochets(x.slice(i + 1, f)) });
          i = f; continue;
        }
      }
      if (estDel(n, ["|", "‖"])) {
        const f = x.findIndex((m, j) => j > i && m.t === "del" && m.v === n.v);
        if (f > 0) { r.push({ ...x[f], t: "abs", norme: n.v === "‖", c: x.slice(i + 1, f) }); i = f; continue; }
      }
      if (n.t === "del" && n.v === "lfloor") {
        const f = x.findIndex((m, j) => j > i && m.v === "rfloor");
        if (f > 0) { r.push({ ...x[f], t: "entiere", c: x.slice(i + 1, f) }); i = f; continue; }
      }
      r.push(n);
    }
    return r;
  }
}

// ---------- Prononciation ----------
const utiles = (l) => l.filter((n) => n.t !== "sp");
const estMaj = (n) => n?.t === "let" && !n.grec && /\p{Lu}/u.test(n.v);
const estRm = (n) => n.t === "rm" || n.t === "txt";
// Expression sans addition ni relation : se lit sans ambiguïté d'un seul tenant
const simple = (l) => {
  const u = utiles(l);
  const v = u[0]?.t === "op" && u[0].v === "-" ? u.slice(1) : u;
  return !v.some((n) => ["op", "rel", "ponct", "grand", "env", "dots"].includes(n.t) || (n.t === "frac" && v.length > 1) || (n.t === "par" && !simple(n.c)));
};
const estOrdinal = (n) => { const e = utiles(n.sup ?? []); return e.length === 1 && estRm(e[0]) && /^(e|ème|er|re|nd|nde)$/.test(e[0].brut); };
const seul = (l) => { const u = utiles(l); return u.length === 1 || (u.length === 2 && u[0].t === "op"); };
const nombreSeul = (l) => { const u = utiles(l); return u.length === 1 && u[0].t === "nb" && !u[0].sup ? u[0].v : null; };
const PARTS = { 2: "demi", 3: "tiers", 4: "quart", 5: "cinquième", 6: "sixième", 7: "septième", 8: "huitième", 9: "neuvième", 10: "dixième", 100: "centième", 1000: "millième" };
const ABREGES = { "éq": "équivalence", "éb": "ébullition", vap: "vaporisation", fus: "fusion", cste: "constante", tot: "total", moy: "moyen", max: "max", min: "min", ext: "extérieur", int: "intérieur", "él": "élastique", "élec": "électrique", "méca": "mécanique", ox: "oxydant", "réd": "réducteur", disp: "disparition", imm: "immergé", hyp: "hypoténuse", soit: ", soit,", donc: ", donc,", "d'où": ", d'où," };
const MOTS_FONCTION = new Set(["f", "g", "h", "F", "G", "P", "E", "V", "p", "sigma", "varphi", "phi", "Phi", "psi"]);
const EST_ESPECE = /^[\s\d(){}[\]^_+\-,=|/.·*]*(?:(?:\\(?:[,;: !]|rightarrow|longrightarrow|rightleftarrows|square|cdot|equiv|dots|ldots|bullet|to|beta|alpha|gamma|quad|text\{ou\})|[A-Z][a-z]?|aq|[slge]\b|[eghnpsl](?=[\^_)])|[\s\d(){}[\]^_+\-,=|/.·*])\s*)+$/;

// Formule chimique, équation de réaction ou noyau
function direEspece(brut) {
  let s = brut.replace(/\\(?:long)?rightarrow|\\to\b/g, " ⟶ ").replace(/\\rightleftarrows/g, " ⇄ ").replace(/\\square/g, " □ ").replace(/\\(?:dots|ldots)/g, " … ").replace(/\{=\}/g, "＝").replace(/(?<!\^)\{-\}/g, "‐").replace(/\{?\\equiv\}?/g, "≣").replace(/\\cdot|\\bullet/g, " · ").replace(/\\quad|\\[,;: !]/g, " ").replace(/\\text\{ou\}/g, " ou ");
  // Formule semi-développée : une courte pause à chaque liaison plutôt que le mot « liaison »
  if (s.split("‐").length > 2) s = s.replace(/‐/g, ",");
  // Configuration électronique : 1s² 2s² → « 1 esse 2, 2 esse 2 »
  if (/^\s*(?:\d[spdf]\s*\^\s*\{?\d+\}?\s*)+$/.test(s)) return [...s.matchAll(/(\d)([spdf])\s*\^\s*\{?(\d+)/g)].map((m) => `${m[1]} ${lettre(m[2])} ${m[3]}`).join(", ");
  const ETATS = { aq: "aqueux", s: "solide", l: "liquide", g: "gazeux" };
  const out = [];
  while (s) {
    let m;
    if ((m = /^\s+/.exec(s))) { /* espace */ }
    else if ((m = /^\((aq|s|l|g)\)/.exec(s))) out.push(ETATS[m[1]]);
    else if ((m = /^\^\{?\s*(\d*)\s*([+-]|\\bullet)?\s*\}?/.exec(s))) out.push(m[1] && /\d$/.test(out.at(-1) ?? "") ? "," : "", m[1], m[2] === "+" ? "plus" : m[2] === "-" ? "moins" : "");
    else if ((m = /^_\{?\s*(-?\d+|[a-z])\s*\}?/.exec(s))) out.push(m[1].replace("-", "moins ").replace(/^[a-z]$/, lettre));
    else if ((m = /^\d+(?:\{,\}\d+|,\d+)?/.exec(s))) out.push(m[0].replace("{,}", ","));
    else if ((m = /^\\(alpha|beta|gamma)/.exec(s))) out.push(GRECQUES[m[1]]);
    else if ((m = /^ou\b/.exec(s))) out.push("ou");
    else if ((m = /^[A-Za-z]/.exec(s))) out.push(lettre(m[0]));
    else {
      m = [s[0]];
      out.push({ "+": ", plus,", "-": "moins", "=": ", égale,", "⟶": ", donne,", "⇄": ", en équilibre avec,", "□": "case à compléter,", "…": "trois petits points", "＝": "double liaison", "‐": "liaison", "≣": "triple liaison", "/": "sur", ",": ",", "(": "parenthèse", ")": "fermée", "[": "", "]": "" }[s[0]] ?? "");
    }
    s = s.slice(m[0].length);
  }
  return out.filter(Boolean).join(" ");
}

function creerLecteur(tex, avant) {
  // Une même lettre en majuscule et en minuscule dans la formule : on précise « grand »
  const nu = tex.replace(/\\[a-zA-Z]+/g, " ").replace(/\\?(?:mathrm|text)\{[^}]*\}/g, " ");
  const ambigue = (c) => /\p{Lu}/u.test(c) && nu.includes(c.toLowerCase()) && new RegExp(`(?<![A-Z])${c}(?![A-Z])`).test(nu);

  const dire = (l, ctx = {}) => {
    const out = [];
    const u = l;
    const suivant = (i) => { let j = i + 1; while (u[j]?.t === "sp") j++; return u[j]; };
    const precedent = (i) => { let j = i - 1; while (u[j]?.t === "sp") j--; return u[j]; };
    for (let i = 0; i < u.length; i++) {
      const n = u[i], av = precedent(i), ap = suivant(i);
      const espace = u[i - 1]?.t === "sp";
      switch (n.t) {
        case "sp": if (n.large) out.push(","); break;
        case "nb": {
          // Milliers séparés par une espace fine : 12\,500
          let v = n.v, j = i, dernier = n;
          while (/^\d{1,3}$|^\d{4,}$/.test(v) && !dernier.sup && !dernier.sub && u[j + 1]?.t === "sp" && !u[j + 1].large && u[j + 2]?.t === "nb" && /^\d{3}(,\d+)?$/.test(u[j + 2].v)) { dernier = u[j + 2]; v += dernier.v; j += 2; }
          while (/,\d*$/.test(v) && !dernier.sup && u[j + 1]?.t === "sp" && !u[j + 1].large && u[j + 2]?.t === "nb" && /^\d{1,3}$/.test(u[j + 2].v) && /,(\d{3})+$/.test(v)) { dernier = u[j + 2]; v += dernier.v; j += 2; }
          if (av?.t === "nb") out.push(","); // deux nombres côte à côte sans opération
          i = j;
          if (estOrdinal(dernier)) { out.push(v === "1" ? "premier" : ORDINAUX[v] ?? `${v}e`); break; }
          const unite = suivant(i);
          const f = unite && estRm(unite) && Math.abs(nombreDe(v)) === 1 ? lireUnite(unite.brut) : null;
          out.push(f && v === "1" && feminine(f) ? "une" : v, scripts(dernier, ctx));
          n.v = v; u[i] = { ...dernier, t: "nb", v };
          break;
        }
        case "let": {
          if (n.v === "P" && n.sub && ap?.t === "par" && (estMaj(utiles(n.sub)[0]) || utiles(n.sub)[0]?.t === "acc")) {
            out.push("pé de", dire(ap.c), "sachant", dire(n.sub), ",");
            i = u.indexOf(ap); break;
          }
          if (n.v === "C" && av?.sup?.length === 1 && av.sup[0].v === "circ") { out.push("Celsius"); break; }
          if (n.v === "delta" && av?.t === "nb" && espace) { out.push("dioptries"); break; }
          out.push((ambigue(n.v) && !estMaj(u[i - 1]) && !estMaj(u[i + 1]) ? "grand " : "") + (n.grec ? GRECQUES[n.v] : lettre(n.v)), scripts(n, ctx));
          if (ap?.t === "par") i = appel(u, i, ap, out, n);
          break;
        }
        case "op":
          if (n.v === "cdot") out.push(av && ap && (av.t === "acc" || ap.t === "acc") && !(av.t === "nb") ? "scalaire" : "fois");
          else out.push(OPERATIONS[n.v] + (n.v === "-" && ap?.t === "par" && seul(ap.c) && ap.c[0]?.v === "-" ? "," : ""), scripts(n, ctx));
          break;
        case "rel": {
          if (n.v === "=" && ctx.somme) { out.push("égale"); break; }
          if (n.v === "mid" && !ctx.ens) { out.push("divise"); break; }
          if (n.v === "sim" && (!av || ap?.t === "nb")) { out.push("environ"); break; }
          if (n.v === "to" && av?.t === "nb" && !ctx.limite) { out.push("vers"); break; }
          out.push(RELATIONS[n.v] ?? n.v);
          break;
        }
        case "ponct":
          if (n.v === ":") out.push(av?.t === "nb" && ap?.t === "nb" ? "pour" : ",");
          else out.push(n.v === "." ? "." : n.v === ";" ? " ;" : ",");
          break;
        case "dots": {
          const entre = (x) => x && (x.t === "op" || x.t === "ponct");
          if (entre(av) && entre(ap)) { out.push(", et ainsi de suite jusqu'à"); if (ap.t === "ponct" || ap.t === "op") i = u.indexOf(ap); }
          else if (av && (av.t === "ponct" || av.t === "nb" || av.t === "op") && !ap) out.push(av.t === "op" ? "et ainsi de suite" : ", et ainsi de suite");
          else out.push("trois petits points");
          break;
        }
        case "fact": out.push("factorielle"); break;
        case "sym": out.push(SYMBOLES[n.v] ?? "", scripts(n, ctx)); break;
        case "frac": out.push(fraction(n), scripts(n, ctx)); break;
        case "binom": out.push(dire(n.b), "parmi", dire(n.a), ","); break;
        case "racine": {
          const o = n.ordre && nombreSeul(n.ordre);
          out.push(o === "3" ? "racine cubique de" : n.ordre ? `racine ${dire(n.ordre)}-ième de` : "racine carrée de", dire(n.a), simple(n.a) && !n.sup ? "" : ",", n.sup ? "le tout " + scripts(n, ctx) : "");
          break;
        }
        case "rm": case "txt": out.push(romain(n, av, ap, espace, ctx), scripts(n, ctx)); if (ap?.t === "par") i = appel(u, i, ap, out, n); break;
        case "grp": {
          // Noyau : {}^{18}_{9}F
          if (!n.c.length && n.sub && n.sup && ap) {
            const x = { ...ap, sub: null, sup: null };
            out.push(estRm(x) && x.brut.trim().length < 3 ? epeler(x.brut.trim()) : dire([x], ctx), ", nombre de masse", dire(n.sup), ", numéro atomique", dire(n.sub), ",");
            i = u.indexOf(ap); break;
          }
          const d = dire(n.c, ctx);
          out.push(d, scripts(n, ctx, !simple(n.c)));
          if (ap?.t === "par") i = appel(u, i, ap, out, n);
          break;
        }
        case "acc": {
          const a = dire(n.a);
          const c = n.v === "arc" ? "arc " + a : ["vec", "overrightarrow", "widehat"].includes(n.v) ? `${ACCENTS[n.v]} ${a}` : `${a} ${simple(n.a) ? "" : ", le tout "}${ACCENTS[n.v]}`;
          out.push(c, scripts(n, ctx));
          if (ap?.t === "par") i = appel(u, i, ap, out, n);
          break;
        }
        case "fn": {
          if (ctx.indice) { out.push(n.v === "ln" ? FONCTIONS.ln : n.v); break; }
          out.push(FONCTIONS[n.v], scripts(n, ctx));
          if (ap?.t === "par") { out.push(ap.c.some((x) => x.v === ";") ? "entre" : "de", dire(ap.c), scripts(ap, ctx, true), ","); i = u.indexOf(ap); }
          else if (ap && !["op", "rel", "ponct"].includes(ap.t) || (ap?.t === "op" && ap.v === "-")) out.push("de");
          break;
        }
        case "grand": {
          const b = n.sub ? dire(n.sub, { limite: n.v === "lim" }) : "", h = n.sup ? dire(n.sup) : "";
          if (n.v === "lim") out.push("limite", b ? `quand ${b.replace(/^,|,$/g, "")},` : "", "de");
          else if (n.v === "int") out.push("intégrale", b ? `de ${b} à ${h}` : "", "de");
          else out.push(n.v === "sum" ? "somme" : "produit", b ? (h && b.includes("égale") ? `pour ${b.replace("égale", "allant de")} à ${h}` : `pour ${b}`) : "", b ? "," : "", "de");
          break;
        }
        case "par": parenthese(n, av, ap, espace, out, ctx, u, i); break;
        case "crochet": {
          const c = utiles(n.c);
          const d = dire(n.c, ctx);
          if (n.sub && n.sup) out.push(`entre crochets ${d}, de ${dire(n.sub)} à ${dire(n.sup)},`);
          else if (n.demi) out.push("demi-droite", d);
          else if (c.length && c.every(estMaj) && utiles(n.c).length === 2) out.push("segment", d);
          else if (u.some((x) => x.v === "equiv")) out.push(", modulo", d);
          else if (c.length === 1 && (estRm(c[0]) || estMaj(c[0]))) out.push("concentration en", c[0].t === "rm" && EST_ESPECE.test(c[0].brut) ? direEspece(c[0].brut) : d, scripts(n, ctx), ",");
          else out.push("entre crochets,", d, scripts(n, ctx, true), ",");
          break;
        }
        case "intervalle": {
          const infG = n.a.some((x) => x.v === "infty"), infD = n.b.some((x) => x.v === "infty");
          const g = n.ouvG && !infG ? " exclu" : "", d = n.ouvD && !infD ? " exclu" : "";
          out.push(`intervalle de ${dire(n.a)}${g} à ${dire(n.b)}${d},`, scripts(n, ctx));
          break;
        }
        case "abs": out.push(n.norme ? "norme de" : /(^|[^a-z])z/.test(JSON.stringify(n.c.map((x) => x.v))) ? "module de" : "valeur absolue de", dire(n.c), ",", scripts(n, ctx, true)); break;
        case "entiere": out.push("partie entière de", dire(n.c), ","); break;
        case "ens": out.push("ensemble", dire(n.c, { ens: true }), ","); break;
        case "env": out.push(environnement(n, av)); break;
        case "del": break;
      }
    }
    return out.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  };

  // Indice, exposant et prime d'un nœud. tout : l'exposant porte sur toute l'expression qui précède
  function scripts(n, ctx, tout = false) {
    const r = [];
    if (n.prime) r.push(["", "prime", "seconde", "tierce"][n.prime] ?? "prime");
    const mot = n.sub?.every((x) => x.t === "let" && !x.sub && !x.sup) ? n.sub.map((x) => x.v).join("") : "";
    if (Object.hasOwn(ABREGES, mot)) r.push(ABREGES[mot]);
    else if (n.sub) r.push(seul(n.sub) || simple(n.sub) || estRm(n.sub[0]) ? dire(n.sub, { indice: true }) : `indice ${dire(n.sub, { indice: true })},`);
    if (n.sup) {
      const e = utiles(n.sup);
      const v = nombreSeul(n.sup);
      const x = e.length === 1 ? e[0].v : null;
      const debut = tout ? ", le tout " : "";
      if (x === "circ" && n.t === "let") r.push("standard");
      else if (x === "circ") r.push(n.t === "nb" && Math.abs(nombreDe(n.v)) < 2 ? "degré" : "degrés");
      else if (x === "*") r.push("étoile");
      else if ((x === "+" || x === "-") && e[0].t === "op") r.push(OPERATIONS[x]);
      else if (v === "2") r.push(debut + "au carré");
      else if (v === "3") r.push(debut + "au cube");
      else if (estOrdinal(n)) { if (n.t !== "nb") r.push("ième"); }
      else if (e.length) r.push(`${debut}puissance ${dire(n.sup)}${seul(n.sup) || simple(n.sup) ? "" : ","}`);
    }
    return r.join(" ");
  }

  // f(x), P(A), M(2 ; 3), k(a + b)… Renvoie l'indice du dernier nœud lu.
  function appel(u, i, ap, out, n) {
    const c = utiles(ap.c);
    const j = u.indexOf(ap);
    if (c.some((x) => x.t === "ponct" && x.v === ";") && (estMaj(n) || n.t === "acc")) { out.push("de coordonnées", dire(ap.c), ","); return j; }
    if (n.police === "mathcal" && n.c[0]?.v === "B" && c.some((x) => x.v === ";")) { out.splice(-2); out.push("la loi binomiale de paramètres", dire(ap.c), ","); return j; }
    if (estMaj(n) && c.length > 1 && c.some((x) => x.v === "i") && !MOTS_FONCTION.has(n.v)) { out.push("d'affixe", dire(ap.c), ","); return j; }
    const nom = estRm(n) ? n.brut.trim() : n.v;
    if (estRm(n) && Object.hasOwn(FONCTIONS, nom)) { out.push("de", dire(ap.c), simple(ap.c) ? "" : ","); return j; }
    const fonction = MOTS_FONCTION.has(nom) || n.prime || n.t === "grp" || (estRm(n) && !lireUnite(n.brut) && !(n.t === "rm" && EST_ESPECE.test(n.brut)))
      || (/^[uvwxyzqiaT]$/.test(nom) && c[0]?.v === "t" && !(nom === "a" && c.length > 1)) || (c.length === 1 && c[0].t !== "par") || c.some((x) => x.t === "ponct");
    if (!fonction || c.length === 0 || n.t === "acc") return i; // un produit : lu par « parenthese »
    if (n.t === "txt" || n.t === "rm") { if (n.t === "txt" || c.length > 1) { out.push(","); return i; } }
    // unité entre parenthèses après une grandeur : F (N)
    if (c.length === 1 && estRm(c[0]) && lireUnite(c[0].brut) && u[j - 1]?.t === "sp") { out.push("en", direUnite(lireUnite(c[0].brut)), ","); return j; }
    out.push("de", dire(ap.c), simple(ap.c) ? "" : ",", scripts(ap, {}, true));
    const apres = u[j + 1]?.t === "sp" ? u[j + 2] : u[j + 1];
    if (apres?.t === "let" && !(apres.v === "d")) out.push("fois");
    return j;
  }

  function parenthese(n, av, ap, espace, out, ctx) {
    const c = utiles(n.c);
    const d = dire(n.c, ctx);
    const e = scripts(n, ctx, true);
    if (!c.length) return;
    if (c.every(estMaj) && (c.length === 2 || c.length === 3) && !(av && !["rel", "op", "ponct", "txt"].includes(av.t))) { out.push(c.length === 2 ? "droite" : "plan", d); return; }
    if (c.some((x) => x.t === "ponct" && (x.v === ";" || x.v === ","))) { out.push(av?.t === "acc" || estMaj(av) ? "de coordonnées" : c.filter((x) => x.t === "ponct" && x.v === ";").length === 1 ? "couple" : "", d, ",", e); return; }
    if (c.length === 1 && estRm(c[0]) && lireUnite(c[0].brut)) { out.push(", en", direUnite(lireUnite(c[0].brut)), ","); return; }
    const produit = av && !["op", "rel", "ponct", "txt", "dots", "fn", "grand"].includes(av.t);
    if (seul(n.c) && !produit) { out.push(d, e, e ? "," : ""); return; }
    if (produit) out.push(av.t === "par" && !out.at(-1)?.endsWith(",") ? ", facteur de" : "facteur de", d, e, ",");
    else if (!av && !ap) out.push(d, e);
    else if (ap?.t === "par" && !n.sup) out.push(d);
    else if (n.sup && (!av || av.t === "rel")) out.push(d, e, ",");
    else out.push("entre parenthèses", d, e, ",");
  }

  function fraction(n) {
    const a = nombreSeul(n.a), b = nombreSeul(n.b);
    if (a && b && /^\d{1,3}$/.test(a) && PARTS[b] && a !== "0" && (Number(a) <= 20 || Number(b) >= 10)) {
      const pl = Number(a) > 1 && b !== "3";
      return `${a === "1" ? "un" : a} ${PARTS[b]}${pl ? "s" : ""}`;
    }
    const points = (l) => l.length === 1 && l[0].t === "dots";
    if ((simple(n.a) || points(n.a)) && (simple(n.b) || points(n.b))) return `${dire(n.a)}${n.a.some((x) => x.t === "racine" || x.t === "fn") ? "," : ""} sur ${dire(n.b)}`;
    return `le quotient de ${dire(n.a)} par ${dire(n.b)},`;
  }

  // Contenu de \mathrm{…} ou \text{…} : unité, espèce chimique, abréviation ou mots
  function romain(n, av, ap, espace, ctx) {
    const s = n.brut.trim();
    if (!s) return "";
    if (!ctx.indice) {
      const f = lireUnite(s);
      const nombre = av?.t === "nb" || (espace && av && !["op", "rel", "ponct"].includes(av.t));
      if (f && (nombre || (av?.t === "grp" && av.sup) || (!av && !ap && /(?:^|[\s(])en\s*\(?$/.test(avant)) || (s.replace(/\\/g, "").length > 1 && !/^(?:al|an|div|tr|ha|bar|ua|min|[A-Z][a-z]?)$/.test(s))))
        return direUnite(f, av?.t === "nb" && !av.sup ? nombreDe(av.v) : NaN);
      // « min 20 s » après un nombre
      const m = /^(h|min)((?:\\?\s)*\d+)(?:(?:\\?\s)*(min|s))?$/.exec(s);
      if (m) return `${m[1] === "h" ? "heures" : "minutes"} ${m[2].replace(/\\|\s/g, "")} ${m[3] === "min" ? "minutes" : m[3] ? "secondes" : ""}`;
    }
    if (Object.hasOwn(FONCTIONS, s) && ap?.t === "par") return FONCTIONS[s];
    if (Object.hasOwn(ABREGES, s)) return ABREGES[s];
    if (n.t === "txt") return s === "V" || s.length === 1 ? lettre(s) : direTexte(s, { nombreAvant: av?.t === "nb" });
    if (/^[a-zA-Z]$/.test(s)) return lettre(s);
    if (s === "pH" || s === "pOH") return epeler(s);
    if (/^[^\\^_{}]*[a-zà-ÿ]{3,}[^\\^_{}]*$/.test(s)) return direTexte(s);
    if (EST_ESPECE.test(s) && /[A-Z]|e\^/.test(s)) return direEspece(s);
    if (/^[\p{L}'\s.-]+$/u.test(s)) return direTexte(s);
    if (/[\p{Ll}]{3,}/u.test(s.replace(/\\[a-z]+/gi, ""))) return direTexte(s.replace(/\\[,;: ]/g, " ").replace(/\\text\{([^}]*)\}/g, " $1 ").replace(/[\\{}]/g, " "));
    return dire(analyser(s.replace(/\\mathrm/g, "")), ctx).replace(/tend vers/g, "donne");
  }

  function environnement(n, av) {
    const R = n.rangs.map((r) => r.map((c) => dire(c)));
    if (n.nom === "cases") {
      const si = n.rangs.some((r) => r.length > 1);
      return `${si ? "" : ", système : "}${R.map((r) => r.join(", ")).join(" ; ")}.`;
    }
    if (n.nom.endsWith("matrix")) {
      if (R.every((r) => r.length === 1)) return `${av?.t === "acc" || estMaj(av) ? "de coordonnées" : "colonne"} ${R.map((r) => r[0]).join(", ")},`;
      return `${n.nom === "vmatrix" ? "déterminant" : "matrice"} : ${R.map((r, i) => `ligne ${i + 1}, ${r.join(", ")}`).join(" ; ")} ;`;
    }
    if (n.nom === "array") {
      const fleche = (c) => c === "croissante" || c === "décroissante";
      if (R.length > 2 && R.some((r) => r.some(fleche))) {
        const x = R[0][0], f = R.slice(1).map((r) => r[0]).find(Boolean) ?? "f";
        const pas = [];
        for (let j = 1; j < R[0].length; j++) {
          const v = R.slice(1).map((r) => r[j]).find(Boolean) ?? "";
          if (R[0][j]) pas.push(`pour ${x} égale ${R[0][j]}${v ? `, la valeur est ${v}` : ""}`);
          else if (v) pas.push(`puis la fonction est ${v}`);
        }
        return `Tableau de variations de ${f} : ${pas.join(" ; ")}.`;
      }
      return `Tableau. ${R.map((r) => r.map((c) => c || "case vide").join(", ")).join(". ")}.`;
    }
    return R.map((r) => r.join(" ")).join(" ; ");
  }

  return dire;
}

// Contractions et répétitions : « de le quotient » → « du quotient », « vecteur vecteur u » → « vecteur u »
function accorder(s) {
  return s.replace(/\bde le quotient/g, "du quotient").replace(/(^|\s)à le quotient/g, "$1au quotient")
    .replace(/(^|\s)(de|à) (angle|intégrale|intervalle|ensemble|argument|exponentielle|arc)\b/g, "$1$2 l'$3").replace(/(^|\s)(de|à) (droite|limite|somme|racine|valeur absolue|norme|matrice|partie|demi-droite|concentration)\b/g, "$1$2 la $3").replace(/(^|\s)de (vecteur|segment|module|plan|produit|cosinus|sinus|cardinal|déterminant)\b/g, "$1du $2").replace(/(^|\s)à (vecteur|segment|module|plan|produit|cosinus|sinus|cardinal|déterminant)\b/g, "$1au $2")
    .replace(/\b(pour|tout|soit) ((?:grand |delta )?\S+) appartient à/gi, "$1 $2 appartenant à")
    .replace(/\bsuit loi/g, "suit la loi").replace(/\bloi la loi/g, "loi").replace(/\bnon la loi/g, "non la loi")
    .replace(/\b(vecteur|angle|droite|segment|plan|intervalle|ensemble|couple|matrice|système|concentration|limite|intégrale|module|arc|demi-droite)(s?) (?:(?:de |en )?(?:l'|la |le )?)\1\b/g, "$1$2");
}

// Nettoie la ponctuation produite par l'assemblage des morceaux
function polir(s) {
  return accorder(s.replace(/\s+/g, " ")).replace(/\s+([,.])/g, "$1").replace(/(?:\s*[,;:]\s*)+(?=[.;:!?])/g, " ").replace(/,(?:\s*,)+/g, ",")
    .replace(/([.:;])\s*,/g, "$1").replace(/^[\s,;]+/, "").replace(/\s+([.,])/g, "$1").trim();
}

// avant : texte qui précède la formule (pour reconnaître « en $\mathrm{N}$ »)
export function direFormule(tex, avant = "") {
  let d;
  try { d = creerLecteur(tex, avant)(analyser(tex)); } catch { d = tex.replace(/\\[a-zA-Z]+|[{}\\$^_]/g, " "); }
  return polir(d).replace(/,$/, "");
}

// ---------- Texte courant ----------
const ESPACES = /[\u00a0\u202f\u2009\u2007]/g;
const SIGLES_LUS = new Set(["MAX", "MIN", "COM", "LED", "SOH", "CAH", "TOA", "GIEC", "SAMU", "ITER", "PAPA", "OUI", "NON", "VRAI", "FAUX", "ET", "OU", "SI", "PLAGE", "NB"]);
const ROMAINS = { II: "2", III: "3", IV: "4", VI: "6", VII: "7", VIII: "8", IX: "9", XVII: "17", XVIII: "18", XIX: "19", XX: "20" };
const ORDINAUX = { 2: "deuxième", 3: "troisième", 4: "quatrième", 5: "cinquième", 6: "sixième", 7: "septième", 8: "huitième", 9: "neuvième", 10: "dixième" };
// Unités reconnues même sans nombre devant (les autres, comme « m » ou « h », seraient ambiguës)
const UNITE_LIBRE = /^(?:[kcmdhµn]m[²³]?|dam[²³]?|m[²³]|k?g\/(?:L|m³|cm³|mL)|[kcm]?m\/[hs]|[kmcdh]?m³|mg|kg|[mcdhk]L|k?Hz|kWh?|m[AV]|kJ|°C|N\/kg|[µm]s|Pa|hPa|mol\/L)$/;

// nombreAvant : le texte suit un nombre (« 15 » puis « cm² »)
export function direTexte(texte, { nombreAvant = false } = {}) {
  const N = "\ue000";
  let s = (nombreAvant ? N : "") + texte.replace(ESPACES, " ").replace(/’/g, "'").replace(/µ|μ/g, "µ");
  s = s.replace(/(\p{L}{2})\((s|e|es|x|ne)\)/gu, "$1$2"); // « produit(s) »
  s = s.replace(/(?<![\p{L}'])(\p{L})\(([^()]*)\)/gu, "$1 de $2"); // P(A), f(x)
  s = s.replace(/[★☆]{5}/g, (e) => `, difficulté ${[...e].filter((c) => c === "★").length} sur 5,`);
  s = s.replace(/(\d)(?: (?=\d{3}(?!\d)))/g, "$1");
  // Unités : d'abord après un nombre, puis les écritures sans ambiguïté
  s = s.replace(new RegExp(`(\\d+(?:,\\d+)?|…|${N})( ?)([A-Za-zµΩ°%€][A-Za-z°µΩ²³⁻¹/·.]*)(?![\\p{L}\\d'])`, "gu"), (tout, nb, esp, sym) => {
    const point = /\.$/.test(sym) ? "." : "";
    const cle = sym.replace(/\.$/, "");
    if (/^[ACVSTHFKDujl]$/.test(cle) && !(esp && /^[l]$/.test(cle)) || (!esp && nb !== N && /^[a-zA-Z]$/.test(cle) && cle !== "h")) return tout;
    const f = /[²³⁻°%€/·]/.test(cle) || Object.hasOwn(UNITES, cle) ? lireUnite(cle) : null;
    if (!f) return tout;
    const un = nb === "1" && feminine(f) ? "une" : nb;
    return `${un} ${direUnite(f, nombreDe(nb))}${point}`;
  });
  s = s.replace(/(?<![\p{L}\d'])(?:°C|[a-zA-Zµ]+[²³]?(?:\/[a-zA-Z]+[²³]?)?)(?![\p{L}\d²³])/gu, (m, i, tout) => UNITE_LIBRE.test(m) ? direUnite(lireUnite(m), /(?:^|\s)(?:du|le|un|au|par|chaque) $/.test(tout.slice(0, i)) ? 1 : NaN) : m);
  s = s.replace(/ \(([smghLJW])\)| en ([smghL])(?=[\s,.;:?)]|$)/g, (_, a, b) => ` en ${direUnite(lireUnite(a ?? b))}`);
  s = s.replaceAll(N, "");
  s = s.replace(/(\d+)(?:e|ème)(?![\p{L}])/gu, (m, n) => ORDINAUX[n] ?? m).replace(/\b2nde\b/g, "seconde").replace(/\b1re\b/g, "première").replace(/\bTle\b/g, "terminale").replace(/\bn°\s*/g, "numéro ");
  // Points, segments et sigles : lettre par lettre
  s = s.replace(/(?<![\p{L}])\p{Lu}{2,5}(?!\p{Ll})(?=\d|\P{L}|$)/gu, (m) => ROMAINS[m] ?? (SIGLES_LUS.has(m) ? m.toLowerCase() : /^[A-Z]+$/.test(m) ? epeler(m) + " " : m));
  s = s.replace(/(\d) ?[/] ?(\d)/g, "$1 sur $2").replace(/\s\/\s|\//g, " ou ");
  s = s.replace(/(\d)\s*[x×]\s*(?=\d)/g, "$1 fois ").replace(/×/g, " fois ").replace(/÷/g, " divisé par ").replace(/≈/g, " environ égal à ").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/≠/g, " différent de ").replace(/≡/g, " congru à ").replace(/[⟺⇔]/g, ", équivaut à, ").replace(/⇒/g, ", donc, ").replace(/⇐/g, ", est impliqué par, ")
    .replace(/∪/g, " union ").replace(/∩/g, " inter ").replace(/√/g, " racine carrée de ").replace(/π/g, " pi ").replace(/Δ/g, "delta ").replace(/[αβγδλθρσμω](?![\p{L}])/gu, (c) => ({ α: "alpha", β: "bêta", γ: "gamma", δ: "delta", λ: "lambda", θ: "thêta", ρ: "rô", σ: "sigma", μ: "mu", ω: "oméga" })[c]).replace(/Ā/g, "a barre").replace(/Ω/g, " ohms ").replace(/²/g, " au carré ").replace(/³/g, " au cube ").replace(/⁺/g, " plus ").replace(/⁻/g, " moins ").replace(/¹/g, " 1 ")
    .replace(/↗/g, " croissante ").replace(/↘/g, " décroissante ").replace(/↑/g, " flèche vers le haut ").replace(/↓/g, " flèche vers le bas ").replace(/←/g, " reçoit ").replace(/→/g, ", ").replace(/[■▲●★☆✓✗]/g, " ");
  s = s.replace(/(^|\s)−(?=\s|\d|$)/g, "$1moins ").replace(/−/g, "-").replace(/=/g, " égale ").replace(/\+/g, " plus ").replace(/(^|[\s(])[-–](?=\d)/g, "$1moins ").replace(/\s[—–]\s|—/g, ", ").replace(/(\d)\s?[–]\s?(?=\d)/g, "$1 à ").replace(/ · /g, ", ").replace(/·/g, " ").replace(/%/g, " pour cent").replace(/°/g, " degrés").replace(/€/g, " euros").replace(/ < /g, " inférieur à ").replace(/ > /g, " supérieur à ")
    .replace(/[«»"“”_*|{}[\]\\^&#$~]/g, " ").replace(/[()]/g, ", ").replace(/…/g, "... ");
  return s.replace(/\s+/g, " ");
}

// Assemble une suite de morceaux { texte } et { tex } en une phrase prononçable
export function direMorceaux(morceaux) {
  let sortie = "", nombre = false; // nombre : ce qui précède est une quantité, une unité peut suivre
  for (const m of morceaux) {
    if (m.tex !== undefined || m.code !== undefined) {
      const d = m.code !== undefined ? direCode(m.code) : direFormule(m.tex, sortie);
      sortie += (/['\s(]$/.test(sortie) || !sortie ? "" : " ") + d;
      nombre = m.tex !== undefined && (/(?:^|[\s,])\d+(?:,\d+)?$/.test(d) || /(?:demis?|tiers|quarts?|ièmes?|points)$/.test(d));
      continue;
    }
    if (!m.texte) continue;
    const unite = nombre && /^\s*[A-Za-z°%€µΩ]/.test(m.texte.replace(ESPACES, " "));
    // « $1$ h » : on relit le nombre avec son unité pour l'accorder (« une heure »)
    const fin = unite && /(?:^|\s)(\d+(?:,\d+)?)$/.exec(sortie);
    if (fin) sortie = sortie.slice(0, -fin[1].length);
    const t = direTexte((fin ? fin[1] : "") + m.texte, { nombreAvant: unite && !fin });
    sortie += (unite && !fin && /^[\p{L}\d]/u.test(t) ? " " : "") + t;
    if (m.texte.trim()) nombre = /\d\s*$/.test(m.texte);
  }
  return polir(sortie);
}

// Code Python ou tableur écrit dans une phrase : « L[-1] » → « L crochet moins 1 »
function direCode(c) {
  return c.replace(/\*\*/g, " puissance ").replace(/\*/g, " fois ").replace(/==?/g, " égale ").replace(/!=/g, " différent de ").replace(/<=/g, " inférieur ou égal à ").replace(/>=/g, " supérieur ou égal à ").replace(/</g, " inférieur à ").replace(/>/g, " supérieur à ")
    .replace(/\/\//g, " division entière ").replace(/\//g, " divisé par ").replace(/%/g, " modulo ").replace(/\+/g, " plus ").replace(/(^|[\s[(])-/g, "$1 moins ").replace(/\[\]/g, " liste vide ").replace(/\[/g, " crochet ").replace(/\(\)/g, "").replace(/\(/g, " de ").replace(/[\])_"':{}#]/g, " ").replace(/\s+/g, " ").trim();
}
