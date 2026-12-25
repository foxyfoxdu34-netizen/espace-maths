// Outils de physique-chimie de l'espace de travail. Format : voir FORMAT.md. Les éditeurs sont dans ../outils-pc/.
import { OUTILS_PC } from "../outils-pc/index.js";
import { styles } from "../outils-pc/commun.js";

const T = String.raw, V = T`\placeholder{}`;
const TLE = ["PC-Tle"], C3 = ["PC-3e"], PC = ["PC-Tle", "PC-3e"];

// ---------- Blocs ----------
const reglages = new WeakMap(); // outil choisi dans chaque bloc, gardé quand l'espace recrée le bloc pour annuler
const bloc = (o) => ({
  id: o.id, type: "bloc", menu: o.menu, libelle: o.nom, icone: o.icone, aide: o.aide, cles: o.cles,
  nouveau: () => ({}),
  monter(zone, etat, ctx) {
    if (ctx.lectureSeule) { styles(); zone.innerHTML = o.apercu(etat, { figures: ctx.figures }); return { lire: () => etat, focus() {} }; }
    const cle = zone.parentElement ?? zone;
    if (!reglages.has(cle)) reglages.set(cle, {});
    // Sur papier, l'éditeur laisse sa place à l'aperçu : ni boutons, ni cases d'aide, ni tableau coupé
    const editeur = document.createElement("div"), papier = document.createElement("div");
    editeur.className = "esp-pc-editeur"; papier.className = "esp-pc-papier";
    zone.append(editeur, papier);
    const imprimer = () => { papier.innerHTML = o.apercu(outil.lire(), { figures: ctx.figures }); };
    window.addEventListener("beforeprint", imprimer);
    const outil = o.creer(editeur, etat, { commune: true, changer: ctx.signaler, figures: ctx.figures, ui: reglages.get(cle) });
    // Un bloc au repos cache sa barre : quand on le touche, la page défile d'autant pour que rien ne bouge sous le doigt.
    let avant = null;
    const noter = (ev) => { avant = zone.contains(ev.target) ? [ev.target, ev.target.getBoundingClientRect().top] : null; };
    const compenser = () => { if (!avant?.[0].isConnected) return; const d = avant[0].getBoundingClientRect().top - avant[1]; avant = null; if (Math.abs(d) > 1) (zone.closest(".esp-page") ?? window).scrollBy({ top: d, behavior: "instant" }); };
    window.addEventListener("pointerdown", noter, true);
    window.addEventListener("pointerdown", compenser);
    return {
      lire: outil.lire, focus: outil.focus, gommer: (cible, x, y) => outil.gommer(x, y),
      demonter() { window.removeEventListener("pointerdown", noter, true); window.removeEventListener("pointerdown", compenser); window.removeEventListener("beforeprint", imprimer); outil.detruire(); },
    };
  },
});

// ---------- Trames vides : les mêmes pour toutes les questions ----------
const t = (...contenu) => ({ id: "texte", etat: { contenu } }), h = (x) => ({ id: "titre", etat: { t: x } });
const c = (...m) => ({ id: "calcul", etat: { lignes: m.map((x) => ({ lien: "", m: x, note: "" })) } });
const trame = (id, menu, libelle, icone, blocs, cles) => ({ id, type: "modele", menu, libelle, icone, blocs, cles });
const trames = [
  trame("pc-m-mecanique", "physique", "Étude d'un mouvement", "→", [t("Système : "), t("Référentiel : "), t("Repère : "), t("Forces : "), t("Loi utilisée : "), c(V)], TLE),
  trame("pc-m-vecteurs", "physique", "Coordonnées de vecteurs", "( )", [c(T`\overrightarrow{${V}}\begin{pmatrix}${V}\\${V}\end{pmatrix}`, T`\overrightarrow{${V}}\begin{pmatrix}${V}\\${V}\end{pmatrix}`)], TLE),
  trame("pc-m-equadiff", "physique", "Équation différentielle", "y′", [h("Établissement de l'équation"), c(V), h("Solution"), c(V), h("Condition initiale"), c(V)], TLE),
  trame("pc-m-calcul", "physique", "Calcul d'une grandeur", "=", [t("Données : "), t("Relation : ", { m: V }), t("Application numérique : ", { m: V }), t("Résultat : ", { m: V })], PC),
  trame("pc-m-protocole", "chimie", "Protocole", "1.", [t("Matériel et produits : "), t("Étapes :\n1. "), t("Sécurité : ")], PC),
  trame("pc-m-graphique", "physique", "Lecture graphique", "⌖", [t("Méthode : "), t("Valeur lue : ", { m: V })], PC),
];

// ---------- Symboles ----------
const k = (latex, aide, inserer) => ({ latex, aide, ...(inserer && { inserer }) });
const u = (latex, aide) => k(T`\mathrm{${latex}}`, aide, T`\,\mathrm{${latex}}`);
const palette = (id, menu, libelle, groupes, cles) => ({ id, type: "palette", menu, libelle, groupes: groupes.map(([titre, ...touches]) => ({ titre, touches })), cles });
const nombres = ["Écrire une valeur", k(T`a\times 10^{n}`, "écriture scientifique", T`\times 10^{#?}`), k(T`\approx`, "environ égal"), k(T`a\pm u`, "valeur et incertitude", T`\left(#?\pm #?\right)`), k(T`\mathrm{^\circ C}`, "degré Celsius", T`\,\mathrm{^\circ C}`), k(T`\%`, "pour cent")];
const palettes = [
  palette("pc-s-unites", "physique", "Unités", [
    nombres,
    ["Mécanique", u("m", "mètre"), u("km", "kilomètre"), u("s", "seconde"), u("kg", "kilogramme"), u(T`m\cdot s^{-1}`, "mètre par seconde"), u(T`m\cdot s^{-2}`, "mètre par seconde carrée"), u("N", "newton"), u(T`N\cdot kg^{-1}`, "newton par kilogramme"), u("J", "joule"), u("W", "watt"), u("Pa", "pascal"), u("rad", "radian")],
    ["Électricité, ondes", u("V", "volt"), u("A", "ampère"), k(T`\Omega`, "ohm", T`\,\Omega`), u("F", "farad"), u("C", "coulomb"), u("Hz", "hertz"), u("dB", "décibel"), u("nm", "nanomètre"), u("eV", "électronvolt"), u(T`W\cdot m^{-2}`, "watt par mètre carré")],
    ["Chimie", u("mol", "mole"), u("L", "litre"), u("mL", "millilitre"), u(T`mol\cdot L^{-1}`, "mole par litre"), u(T`g\cdot L^{-1}`, "gramme par litre"), u(T`g\cdot mol^{-1}`, "gramme par mole"), u(T`S\cdot m^{-1}`, "siemens par mètre"), u(T`mol\cdot L^{-1}\cdot s^{-1}`, "mole par litre et par seconde")],
    ["Thermique, nucléaire", u("K", "kelvin"), u(T`J\cdot K^{-1}`, "joule par kelvin"), u(T`K\cdot W^{-1}`, "kelvin par watt"), u("Bq", "becquerel"), u(T`s^{-1}`, "par seconde")],
    ["Préfixes", ...[["n", "nano"], [T`\mu `, "micro"], ["m", "milli"], ["c", "centi"], ["k", "kilo"], ["M", "méga"], ["G", "giga"]].map(([x, nom]) => k(T`\mathrm{${x}}`, nom))],
  ], TLE),
  palette("pc-s-unites3", "physique", "Unités", [
    nombres,
    ["Mouvement, forces", u("m", "mètre"), u("km", "kilomètre"), u("s", "seconde"), u("h", "heure"), u("m/s", "mètre par seconde"), u("km/h", "kilomètre par heure"), u("kg", "kilogramme"), u("g", "gramme"), u("N", "newton"), u("N/kg", "newton par kilogramme")],
    ["Énergie, électricité", u("J", "joule"), u("kWh", "kilowattheure"), u("W", "watt"), u("kW", "kilowatt"), u("V", "volt"), u("A", "ampère"), k(T`\Omega`, "ohm", T`\,\Omega`), u("Hz", "hertz")],
    ["Matière", u("L", "litre"), u("mL", "millilitre"), u("cm^3", "centimètre cube"), u("g/cm^3", "gramme par centimètre cube"), u("g/L", "gramme par litre")],
  ], C3),
  palette("pc-s-physique", "physique", "Vecteurs et dérivées", [
    ["Vecteurs", k(T`\vec{F}`, "vecteur", T`\vec{#0}`), k(T`\overrightarrow{OM}`, "vecteur à plusieurs lettres", T`\overrightarrow{#0}`), k(T`\begin{pmatrix}x\\y\end{pmatrix}`, "coordonnées", T`\begin{pmatrix}#?\\#?\end{pmatrix}`), k(T`\left\|\vec{F}\right\|`, "norme", T`\left\|#0\right\|`), k(T`\cdot`, "produit scalaire"), k(T`\sum\vec{F}`, "somme de vecteurs", T`\sum\vec{#?}`), k(T`\vec{u}_t`, "vecteur unitaire tangent"), k(T`\vec{u}_n`, "vecteur unitaire normal")],
    ["Variations", k(T`\dfrac{\mathrm{d}y}{\mathrm{d}t}`, "dérivée par rapport au temps", T`\frac{\mathrm{d}#?}{\mathrm{d}t}`), k(T`\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}`, "dérivée seconde", T`\frac{\mathrm{d}^2#?}{\mathrm{d}t^2}`), k(T`\Delta x`, "variation", T`\Delta #?`), k(T`e^{-t/\tau}`, "exponentielle", T`e^{#?}`)],
    ["Grandeurs", k("E_c", "indice c"), k("E_{pp}", "indice pp"), k("E_m", "indice m"), k("x_f", "indice f"), k(T`x_{\max}`, "indice max"), k(T`t_{1/2}`, "indice un demi"), k("f_1'", "f prime 1"), k(T`\lambda`, "lambda"), k(T`\theta`, "thêta"), k(T`\tau`, "tau"), k(T`\Phi`, "phi"), k(T`\rho`, "rhô"), k(T`\sigma`, "sigma")],
  ], TLE),
  palette("pc-s-chimie", "chimie", "Notations de chimie", [
    ["Concentrations", k(T`[\mathrm{X}]`, "concentration d'une espèce", T`\left[\mathrm{#?}\right]`), k(T`[\mathrm{X}]_f`, "concentration finale", T`\left[\mathrm{#?}\right]_f`), k(T`\dfrac{[\ ]}{c^\circ}`, "rapport à la concentration standard", T`\frac{\left[\mathrm{#?}\right]}{c^\circ}`), k(T`c^\circ`, "concentration standard")],
    ["Grandeurs", k(T`\mathrm{pH}`, "pH"), k(T`\mathrm{p}K_A`, "p K A"), k("K_A", "K A"), k("K", "K"), k("Q_r", "Q r"), k("V_E", "V E"), k(T`\tau`, "tau"), k("x_f", "x final"), k(T`x_{\max}`, "x max"), k(T`\log`, "logarithme décimal", T`\log\left(#0\right)`), k(T`10^{n}`, "puissance de 10", T`10^{#?}`)],
    ["Entités", k(T`\mathrm{X_2}`, "symbole avec indice", T`\mathrm{#?}_{#?}`), k(T`\mathrm{X^{+}}`, "symbole avec charge", T`\mathrm{#?}^{#?}`), k(T`{}^{A}_{Z}\mathrm{X}`, "noyau", T`{}^{#?}_{#?}\mathrm{#?}`), k(T`\rightarrow`, "flèche"), k(T`\rightleftarrows`, "double flèche")],
  ], TLE),
  palette("pc-s-chimie3", "chimie", "Notations de chimie", [
    ["Entités", k(T`\mathrm{X_2}`, "symbole avec indice", T`\mathrm{#?}_{#?}`), k(T`\mathrm{X^{+}}`, "symbole avec charge", T`\mathrm{#?}^{#?}`), k(T`\rightarrow`, "flèche"), k(T`\mathrm{pH}`, "pH"), k(T`\rho`, "masse volumique")],
  ], C3),
];

export default {
  menus: [{ id: "chimie", libelle: "Chimie", ordre: 60 }, { id: "physique", libelle: "Physique", ordre: 70 }],
  outils: [...OUTILS_PC.map(bloc), ...trames, ...palettes],
  css: ".esp-bloc:not(.actif) .opc :is(.opc-barre, .opc-aide, .opc-panneau) { display:none; } .esp-bloc:not(.actif) .opc { border-color:transparent; } .esp-pc-papier { display:none; } @media print { .esp-pc-editeur { display:none; } .esp-pc-papier { display:block; } .esp-copie .opc-apercu { overflow:visible; } .esp-copie .opc-apercu table.opc-tab :is(td,th):not(.opc-op) { padding:4px 6px; } .esp-copie .opc-tab .opc-rendu { font-size:1rem; } }",
};
