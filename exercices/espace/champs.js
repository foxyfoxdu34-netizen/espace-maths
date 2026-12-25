// Champs de saisie de l'espace de travail : formule (MathLive), texte mêlé de formules, petits boutons.
import { chargerMathLive, clavier } from "../moteur.js";

const ZW = "\u200B"; // caractère invisible : permet au curseur de se placer à côté d'une formule

export const el = (tag, cls, texte) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texte !== undefined) e.textContent = texte;
  return e;
};

const TACTILE = matchMedia("(pointer: coarse)").matches;
// Clavier à l'écran : affiché d'office au doigt, à la demande sinon.
export const clavierEcran = {
  voulu: TACTILE,
  basculer() {
    this.voulu = !this.voulu;
    if (this.voulu) window.mathVirtualKeyboard.show(); else window.mathVirtualKeyboard.hide();
    return this.voulu;
  },
};
export async function preparer(touches) {
  await chargerMathLive();
  window.mathVirtualKeyboard.layouts = [...clavier(touches), "alphabetic", "greek"];
}

// ---------- Dernier endroit où l'élève a écrit ----------
export const curseur = { champ: null, texte: null, plage: null };

export function bouton(libelle, action, { aide, icone, cls = "" } = {}) {
  const b = el("button", "esp-bouton " + cls);
  b.type = "button";
  if (icone) b.innerHTML = icone.startsWith("<") ? icone : `<span aria-hidden="true">${icone}</span>`;
  if (libelle) b.append(el("span", "", libelle));
  if (aide) { b.title = aide; if (!libelle) b.setAttribute("aria-label", aide); }
  b.addEventListener("pointerdown", (ev) => ev.preventDefault()); // garde le curseur dans la copie
  b.addEventListener("click", action);
  return b;
}

// ---------- Formule ----------
// options : { latex, aide, lectureSeule, change(), entree(ev), vide() : retour arrière dans une formule vide }
export function champ({ latex = "", aide = "", lectureSeule = false, change, entree, vide } = {}) {
  const mf = document.createElement("math-field");
  mf.className = "esp-champ";
  mf.setAttribute("math-virtual-keyboard-policy", "manual");
  mf.setAttribute("smart-fence", "");
  mf.setAttribute("math-mode-space", "\\:");
  mf.setAttribute("aria-label", aide || "Formule");
  if (lectureSeule) mf.setAttribute("read-only", "");
  else if (aide) mf.setAttribute("placeholder", `\\text{${aide}}`);
  mf.textContent = latex;
  if (lectureSeule) return mf;
  mf.addEventListener("mount", () => {
    mf.menuItems = [];
    // Virgule décimale à la française après un chiffre
    mf.inlineShortcuts = { ...mf.inlineShortcuts, ",": { after: "digit", value: "{,}" }, "<=": "\\leqslant", ">=": "\\geqslant", "<=>": "\\Leftrightarrow" };
  }, { once: true });
  mf.addEventListener("focusin", () => {
    curseur.champ = mf; curseur.texte = null;
    if (clavierEcran.voulu) window.mathVirtualKeyboard.show();
  });
  mf.addEventListener("input", () => change?.());
  mf.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && entree) { ev.preventDefault(); ev.stopPropagation(); entree(ev); }
    else if (ev.key === "Backspace" && vide && !mf.value) { ev.preventDefault(); ev.stopPropagation(); vide(); }
  }, { capture: true });
  return mf;
}

// ---------- Texte mêlé de formules ----------
// contenu : ["Soit ", { m: "x^2" }, " la suite\n"]
export function texte({ contenu = [], aide = "", lectureSeule = false, change, uneLigne = false, entree, vide } = {}) {
  const zone = el("div", "esp-texte");
  zone.contentEditable = lectureSeule ? "false" : "true";
  zone.spellcheck = true;
  zone.lang = "fr";
  if (!lectureSeule) {
    zone.setAttribute("role", "textbox");
    zone.setAttribute("aria-multiline", String(!uneLigne));
    zone.setAttribute("aria-label", aide || "Texte");
    zone.dataset.aide = aide;
  }
  const majVide = () => zone.classList.toggle("vide", !zone.querySelector("math-field, br + *") && !zone.textContent.replaceAll(ZW, "") && zone.querySelectorAll("br").length < 2);
  const signaler = () => { majVide(); change?.(); };

  function formule(latex) {
    const s = el("span", "esp-f");
    s.contentEditable = "false";
    const sortir = (avant) => {
      const n = avant ? s.previousSibling : s.nextSibling, r = document.createRange();
      if (n?.nodeType === 3) r.setStart(n, avant ? n.length : Math.min(1, n.length)); else avant ? r.setStartBefore(s) : r.setStartAfter(s);
      placer(r);
    };
    const retirer = () => { sortir(true); s.remove(); signaler(); };
    const mf = champ({ latex, lectureSeule, change: signaler, entree: () => sortir(false), vide: retirer });
    if (!lectureSeule) {
      mf.addEventListener("move-out", (ev) => { ev.preventDefault(); sortir(ev.detail.direction === "backward" || ev.detail.direction === "upward"); });
      // Une formule restée vide disparaît quand on la quitte
      mf.addEventListener("focusout", () => setTimeout(() => {
        if (s.isConnected && !mf.value && !mf.hasFocus() && curseur.champ !== mf) { s.remove(); signaler(); }
      }, 200));
    }
    s.append(mf);
    return s;
  }
  function placer(r) {
    zone.focus();
    r.collapse(true);
    const sel = getSelection();
    sel.removeAllRanges(); sel.addRange(r);
    memoriser();
  }
  function memoriser() {
    const sel = getSelection();
    if (sel.rangeCount && zone.contains(sel.anchorNode) && !sel.anchorNode.parentElement?.closest(".esp-f")) {
      curseur.champ = null; curseur.texte = api; curseur.plage = sel.getRangeAt(0).cloneRange();
    }
  }
  function insererFormule(latex = "") {
    let r = curseur.texte === api && curseur.plage && zone.contains(curseur.plage.startContainer) ? curseur.plage : null;
    if (!r) { r = document.createRange(); r.selectNodeContents(zone); r.collapse(false); }
    r.deleteContents();
    const s = formule(latex), apres = document.createTextNode(ZW);
    r.insertNode(apres); r.insertNode(s); r.insertNode(document.createTextNode(ZW));
    const mf = s.firstChild;
    curseur.champ = mf; curseur.texte = null;
    mf.focus();
    signaler();
    return mf;
  }
  function lire() {
    const morceaux = [];
    const ajouter = (t) => { if (t) typeof morceaux.at(-1) === "string" ? (morceaux[morceaux.length - 1] += t) : morceaux.push(t); };
    const visiter = (n) => {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) ajouter(c.data.replaceAll(ZW, "").replaceAll("\u00A0", " "));
        else if (c.nodeName === "BR") ajouter("\n");
        else if (c.classList?.contains("esp-f")) { const m = c.firstChild.value ?? c.firstChild.textContent; if (m) morceaux.push({ m }); }
        else { if (c.nodeName === "DIV" && morceaux.length) ajouter("\n"); visiter(c); }
      }
    };
    visiter(zone);
    // Le navigateur garde un saut de ligne technique à la fin
    if (typeof morceaux.at(-1) === "string" && zone.lastChild?.nodeName === "BR") {
      const t = morceaux.pop().replace(/\n$/, "");
      if (t) morceaux.push(t);
    }
    return morceaux;
  }
  for (const c of contenu) {
    if (typeof c === "string") c.split("\n").forEach((t, i) => { if (i) zone.append(el("br")); if (t) zone.append(t); });
    else zone.append(ZW, formule(c.m), ZW);
  }
  if (typeof contenu.at(-1) === "string" && contenu.at(-1).endsWith("\n")) zone.append(el("br"));
  majVide();

  const api = {
    element: zone, lire, insererFormule,
    focus() { const r = document.createRange(); r.selectNodeContents(zone); r.collapse(false); placer(r); },
  };
  zone.espTexte = api;
  if (lectureSeule) return api;

  const dansFormule = (ev) => ev.target !== zone;
  zone.addEventListener("keydown", (ev) => {
    if (dansFormule(ev)) return;
    if (ev.key === "Enter") {
      ev.preventDefault();
      if (entree) entree(ev); else if (!uneLigne) document.execCommand("insertLineBreak");
    } else if (ev.key === "$") { ev.preventDefault(); memoriser(); insererFormule(); }
    else if (ev.key === "Backspace" && vide && zone.classList.contains("vide")) { ev.preventDefault(); vide(); }
    else if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
      // Entrer dans la formule voisine avec les flèches
      const sel = getSelection(), n = sel.anchorNode, droite = ev.key === "ArrowRight";
      if (!sel.isCollapsed || ev.shiftKey || n?.nodeType !== 3) return;
      const reste = (droite ? n.data.slice(sel.anchorOffset) : n.data.slice(0, sel.anchorOffset)).replaceAll(ZW, "");
      let v = droite ? n.nextSibling : n.previousSibling;
      while (v?.nodeType === 3 && !v.data.replaceAll(ZW, "")) v = droite ? v.nextSibling : v.previousSibling;
      if (reste || !v?.classList?.contains("esp-f")) return;
      ev.preventDefault();
      v.firstChild.focus();
      v.firstChild.position = droite ? 0 : v.firstChild.lastOffset;
    }
  });
  zone.addEventListener("beforeinput", (ev) => { if (!dansFormule(ev) && /^format/.test(ev.inputType)) ev.preventDefault(); });
  zone.addEventListener("paste", (ev) => {
    if (dansFormule(ev)) return;
    ev.preventDefault();
    const t = ev.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, uneLigne ? t.replace(/\s*\n\s*/g, " ") : t);
  });
  zone.addEventListener("drop", (ev) => ev.preventDefault());
  zone.addEventListener("input", (ev) => { if (!dansFormule(ev)) { memoriser(); signaler(); } });
  for (const t of ["keyup", "pointerup", "focus"]) zone.addEventListener(t, (ev) => { if (!dansFormule(ev)) setTimeout(memoriser); });
  zone.addEventListener("focusin", (ev) => { if (!dansFormule(ev) && !TACTILE) return; if (!dansFormule(ev)) window.mathVirtualKeyboard?.hide(); });
  return api;
}

// ---------- Gomme : efface le caractère ou le symbole sous le pointeur ----------
export function gommerSaisie(cible, x, y) {
  const mf = cible.closest?.("math-field");
  if (mf && !mf.hasAttribute("read-only")) {
    if (!mf.value) return false;
    const o = mf.getOffsetFromPoint(x, y, { bias: 0 });
    // Symbole dont le cadre contient le point, sinon rien
    const touche = [o, o + 1, o - 1].find((k) => {
      const b = k > 0 && k <= mf.lastOffset && mf.getElementInfo(k)?.bounds;
      return b && x >= b.left - 2 && x <= b.right + 2 && y >= b.top - 3 && y <= b.bottom + 3;
    });
    if (touche === undefined) return false;
    const avant = mf.value;
    mf.selection = { ranges: [[touche - 1, touche]] };
    mf.executeCommand("deleteBackward");
    return mf.value !== avant;
  }
  const zone = cible.closest?.(".esp-texte");
  if (!zone) return false;
  let n, i;
  if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); n = p?.offsetNode; i = p?.offset; }
  else { const r = document.caretRangeFromPoint?.(x, y); n = r?.startContainer; i = r?.startOffset; }
  if (n?.nodeType !== 3 || !zone.contains(n)) return false;
  const r = document.createRange();
  for (const k of [i, i - 1]) {
    if (k < 0 || k >= n.length || n.data[k] === ZW) continue;
    r.setStart(n, k); r.setEnd(n, k + 1);
    const b = r.getBoundingClientRect();
    if (x >= b.left - 2 && x <= b.right + 2 && y >= b.top - 3 && y <= b.bottom + 3) {
      r.deleteContents();
      zone.dispatchEvent(new Event("input"));
      return true;
    }
  }
  return false;
}
