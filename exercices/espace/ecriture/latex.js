// Des jetons du lecteur au LaTeX du site (notations françaises). Ne change jamais le sens de ce qui est écrit.
const MOTS = ["arccos", "arcsin", "arctan", "cos", "sin", "tan", "log", "exp", "lim", "max", "min", "ln"];
const SENS = {
  "\\le": "\\leqslant", "\\ge": "\\geqslant", "\\ne": "\\neq", "\\rightarrow": "\\to", "\\phi": "\\varphi", "\\epsilon": "\\varepsilon",
  "\\emptyset": "\\varnothing", "\\subseteq": "\\subset",
};
const lettre = (t) => /^[a-zA-Z]$/.test(t ?? "");

// Groupe qui commence après l'ouverture placée en i : indice de l'accolade fermante
function fin(j, i) {
  for (let k = i + 1, p = 1; k < j.length; k++) {
    if (j[k] === "}" && !--p) return k;
    if (/\{$/.test(j[k]) && j[k] !== "\\{" && j[k] !== "}{" && j[k] !== "]{") p++;
    if (j[k] === "\\sqrt[") p++;
  }
  return j.length;
}

export function versLatex(jetons) {
  const j = [...jetons], s = [], fermetures = [];
  for (let i = 0; i < j.length; i++) {
    const t = j[i];
    // Matrices : les parenthèses autour font partie du tableau ; une accolade seule à gauche ouvre un système
    if (j[i + 1] === "\\begin{matrix}" && "([|\\{".includes(t)) {
      let k = i + 2, p = 1;
      for (; k < j.length; k++) { if (j[k] === "\\begin{matrix}") p++; else if (j[k] === "\\end{matrix}" && !--p) break; }
      const f = j[k + 1], nom = { "()": "pmatrix", "[]": "bmatrix", "||": "vmatrix" }[t + f] ?? (t === "\\{" && f !== "\\}" ? "cases" : null);
      if (nom) {
        s.push(`\\begin{${nom}}`, versLatex(j.slice(i + 2, k)), `\\end{${nom}}`);
        i = nom === "cases" ? k : k + 1;
        continue;
      }
    }
    // Mots : cos, ln, lim…
    if (lettre(t)) {
      const mot = MOTS.find((m) => [...m].every((c, n) => j[i + n] === c));
      if (mot) { s.push("\\" + mot + " "); i += mot.length - 1; continue; }
    }
    if ((t === "\\vec{" || t === "\\hat{") && fin(j, i) - i > 2 && lettre(j[i + 1]) && lettre(j[i + 2])) { s.push(t === "\\vec{" ? "\\overrightarrow{" : "\\widehat{"); continue; }
    // f^{\prime} → f'
    if (t === "^{" && j[i + 1] === "\\prime") {
      let k = i + 1;
      while (j[k] === "\\prime") k++;
      if (j[k] === "}") { s.push("'".repeat(k - i - 1)); i = k; continue; }
    }
    if (t === "," && /^\d$/.test(j[i - 1]) && /^\d$/.test(j[i + 1])) { s.push("{,}"); continue; }
    const u = SENS[t] ?? t;
    s.push(/^\\[a-zA-Z]+$/.test(u) ? u + " " : u);
  }
  return s.join("").replace(/ (?=[^a-zA-Z]|$)/g, "");
}
