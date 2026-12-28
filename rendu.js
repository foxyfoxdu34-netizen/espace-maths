// Affichage des textes : Markdown + formules, avec marked et KaTeX. Commun au site (index.html) et à la lecture des copies (copie.html).
function chargerScript(src) {
  return new Promise((ok, ko) => {
    const sc = document.createElement("script");
    sc.src = src; sc.onload = ok; sc.onerror = () => ko(new Error("chargement impossible : " + src));
    document.head.append(sc);
  });
}

let biblios = null;
export function chargerBiblios() {
  if (!biblios) {
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css";
    document.head.append(css);
    biblios = Promise.all([
      chargerScript("https://cdn.jsdelivr.net/npm/marked@15.0.12/marked.min.js"),
      chargerScript("https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.js"),
    ]);
  }
  return biblios;
}

// Markdown + formules : on met les formules de côté avant Markdown, puis on les rend avec KaTeX.
export function rendre(md) {
  const formules = [];
  const garde = (tex, bloc) => { formules.push([tex, bloc]); return `@@F${formules.length - 1}@@`; };
  md = md.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => garde(t, true))
         .replace(/\$([^$\n]+?)\$/g, (_, t) => garde(t, false));
  let html = window.marked.parse(md);
  html = html.replace(/@@F(\d+)@@/g, (_, i) => {
    const [tex, bloc] = formules[+i];
    try { return window.katex.renderToString(tex, { displayMode: bloc, throwOnError: false }); }
    catch { return tex; }
  });
  // Étoiles de difficulté en couleur
  return html.replace(/([★☆]{5})/g, '<span class="etoiles" aria-label="difficulté">$1</span>');
}
