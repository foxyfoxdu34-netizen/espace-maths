// Écran partagé des épreuves et des problèmes : l'énoncé à gauche (.ep-gauche), l'éditeur à droite (.ep-droite),
// les commandes en haut (.ep-commandes). L'énoncé reste utilisable si l'éditeur ne se charge pas.
import { el } from "./champs.js";

export const ecranVoulu = () => { try { return localStorage.getItem("espace-ferme") !== "1"; } catch { return true; } };
// Le plein écran du navigateur n'est accordé que pendant un clic ; sans lui, l'écran partagé couvre quand même la page
export function pleinEcran(oui) {
  try {
    if (oui && !document.fullscreenElement) document.documentElement.requestFullscreen?.()?.catch(() => {});
    if (!oui && document.fullscreenElement) document.exitFullscreen()?.catch(() => {});
  } catch {}
}
const bouton = (cls, texte) => { const b = el("button", cls, texte); b.type = "button"; return b; };

// options : { zone, barre, gauche, droite (déjà dans zone), titre, retour (adresse de « Quitter »), apres : bouton après lequel
//             placer les réglages, aLEcran : boutons réservés à l'écran partagé, espace : options de monterEspace,
//             envoi facultatif (élève connecté) : { derniere() : date du dernier envoi ou null, envoyer(reponses) : date }, promesses }
export function ecranPartage({ zone, barre, gauche, droite, titre, retour, apres, aLEcran = [], espace, envoi }) {
  let travail = null, finie = false, rester = false;
  const partage = () => document.body.classList.contains("esp-large");
  const bMode = bouton("discret", "Travailler sur feuille"), bPlein = bouton("discret ep-plein", "Plein écran"), quitterLien = el("a", "ep-quitter", "← Quitter");
  quitterLien.href = retour;
  if (envoi) aLEcran = [...aLEcran, boutonEnvoi()];
  // « Envoyer au professeur » : tout ce qui est écrit part, y compris ce qui n'était pas encore posé dans le sujet
  function boutonEnvoi() {
    const boite = el("span", "ep-envoi"), b = bouton("", "Envoyer au professeur"), etat = el("span", "ep-envoi-etat");
    etat.setAttribute("role", "status");
    boite.append(b, etat);
    const envoyee = (date) => {
      b.textContent = "Renvoyer ma copie";
      etat.textContent = `Envoyée le ${new Date(date).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`;
    };
    envoi.derniere().then((d) => { if (d && !b.disabled) envoyee(d); }).catch((err) => { if (err.code === "PGRST202") boite.remove(); }); // base pas encore prête
    b.addEventListener("click", async () => {
      if (!travail) return;
      b.disabled = true;
      etat.classList.remove("echec"); etat.textContent = "Envoi…";
      try { envoyee(await envoi.envoyer(travail.copie())); }
      catch (err) { etat.classList.add("echec"); etat.textContent = `Pas envoyée : ${err?.message || err}`; }
      b.disabled = false;
    });
    return boite;
  }
  const ouvrir = (oui, garder = true) => {
    document.body.classList.toggle("esp-large", oui);
    bMode.textContent = oui ? "Travailler sur feuille" : "Répondre à l'écran";
    for (const b of aLEcran) b.hidden = !oui;
    if (!oui) { travail?.fermer(); zone.classList.remove("page-ouverte"); pleinEcran(false); }
    if (garder) try { localStorage.setItem("espace-ferme", oui ? "0" : "1"); } catch {}
  };
  const majPlein = () => { bPlein.textContent = document.fullscreenElement ? "Quitter le plein écran" : "Plein écran"; };
  bPlein.hidden = !document.fullscreenEnabled;
  bPlein.addEventListener("click", () => pleinEcran(!document.fullscreenElement));
  document.addEventListener("fullscreenchange", majPlein); majPlein();
  bMode.addEventListener("click", () => { ouvrir(!partage()); if (partage()) pleinEcran(true); });
  barre.prepend(quitterLien, el("b", "ep-titre", titre));
  apres.after(...aLEcran, bMode, bPlein);
  zone.classList.remove("page-ouverte");
  ouvrir(ecranVoulu(), false);
  const attente = el("p", "ent-attente", "Chargement de l'éditeur…");
  droite.append(attente);
  import("./espace.js").then((m) => m.monterEspace({ ...espace, zone: droite, surPage: (ouverte) => zone.classList.toggle("page-ouverte", ouverte) })).then((t) => {
    attente.remove();
    if (!barre.isConnected) return;
    travail = t;
    if (finie) t.rendre();
  }).catch((err) => { console.error(err); attente.className = "erreur"; attente.textContent = "L'éditeur n'a pas pu être chargé. L'énoncé reste utilisable sur feuille."; });
  const quitter = () => {
    if (!rester) { document.body.classList.remove("esp-large"); pleinEcran(false); }
    window.removeEventListener("hashchange", quitter);
    document.removeEventListener("fullscreenchange", majPlein);
  };
  window.addEventListener("hashchange", quitter);

  return {
    partage,
    clavierVoulu: () => !!travail?.clavierVoulu(),
    // Page suivante du même genre : on garde l'écran partagé et le plein écran
    rester() { rester = true; },
    // Travail terminé : l'éditeur enregistre tout et laisse sa place aux corrigés
    finir() { finie = true; bMode.remove(); travail?.rendre(); },
    // Corrigés posés à droite ; petit écran : on passe du corrigé à l'énoncé et inversement
    montrerCorriges() {
      if (!partage()) return;
      const sujet = bouton("ep-bascule", "Voir le sujet et mes réponses"), corriges = bouton("ep-bascule", "Voir les corrigés");
      sujet.addEventListener("click", () => zone.classList.remove("page-ouverte"));
      corriges.addEventListener("click", () => zone.classList.add("page-ouverte"));
      zone.classList.add("page-ouverte");
      gauche.prepend(corriges); droite.prepend(sujet);
      gauche.scrollTop = droite.scrollTop = 0;
    },
  };
}
