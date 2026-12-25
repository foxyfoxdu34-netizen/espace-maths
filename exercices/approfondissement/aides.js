// Écriture courte des problèmes d'approfondissement.
export const T = String.raw; // LaTeX sans doubler les barres obliques : T`$\dfrac{${a}}{2}$`
// pb(niveau, notions, hors programme ou null, () => [titre, énoncé, [questions]])
export const pb = (niveau, notions, horsProgramme, creer) => ({ niveau, notions, ...(horsProgramme && { horsProgramme }), creer() { const [titre, enonce, questions] = creer(); return { titre, enonce, questions }; } });
// Question corrigée automatiquement ; question rédigée (critères à cocher)
export const calc = (texte, reponse, competence, correction, ...indices) => ({ texte, reponse, competence, correction, indices });
export const red = (texte, attendus, correction, ...indices) => ({ texte, reponse: { type: "redaction", attendus }, correction, indices });
// Valeur acceptée à « rel » près en proportion (1 % par défaut)
export const environ = (x, tex, rel = 0.01) => ({ type: "expr", attendu: `(${x})`, tex, tol: x !== 0 && Math.abs(x) < 1 ? rel * Math.abs(x) : rel });
// Solution de f(x) = 0 par dichotomie (f change de signe entre a et b)
export function zero(f, a, b) { const s = Math.sign(f(a)); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(f(m)) === s) a = m; else b = m; } return (a + b) / 2; }
