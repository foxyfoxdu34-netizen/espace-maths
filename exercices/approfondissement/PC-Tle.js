// Approfondissement, physique-chimie Terminale : problèmes longs qui croisent les notions, avec questions ouvertes et discussions.
// Le contenu est réparti par thème dans PC-Tle/ ; une notion hors programme est toujours introduite dans l'énoncé.
import { touchesPhysique } from "../physique.js";
import matiere from "./PC-Tle/matiere.js";
import mouvement from "./PC-Tle/mouvement.js";
import energieOndes from "./PC-Tle/energie-ondes.js";

const c = (libelle, notion) => ({ libelle, notion });
const competences = {
  acidebase: c("Transformations acide-base", "Transformations acide-base"),
  acides: c("pH, constantes d'acidité et prédominance", "Force des acides et des bases"),
  titrages: c("Exploiter un titrage", "Titrages"),
  cinetique: c("Loi d'ordre 1 et temps de demi-réaction", "Cinétique chimique"),
  radio: c("Décroissance radioactive et activité", "Décroissance radioactive"),
  evolution: c("Quotient de réaction et équilibre", "Sens d’évolution spontanée et piles"),
  piles: c("Piles et conversion d'énergie", "Sens d’évolution spontanée et piles"),
  electrolyse: c("Électrolyse : charge, durée, quantités", "Électrolyse"),
  synthese: c("Optimiser une synthèse", "Synthèse organique"),
  decrire: c("Décrire un mouvement", "Décrire un mouvement"),
  newton: c("Appliquer la deuxième loi de Newton", "Deuxième loi de Newton"),
  champ: c("Mouvement et énergie dans un champ uniforme", "Mouvement dans un champ uniforme"),
  gravitation: c("Satellites, planètes et lois de Kepler", "Mouvement dans un champ de gravitation"),
  fluide: c("Débit, Bernoulli et poussée d'Archimède", "Écoulement d’un fluide"),
  gaz: c("Équation d'état du gaz parfait et ses limites", "Modèle du gaz parfait"),
  energie: c("Bilan d'énergie", "Premier principe de la thermodynamique"),
  thermique: c("Flux et résistance thermiques, loi de Newton", "Transferts thermiques"),
  son: c("Niveau sonore et atténuation", "Intensité sonore"),
  diffraction: c("Diffraction et pouvoir de séparation", "Diffraction"),
  ondes: c("Interférences de deux ondes", "Interférences"),
  interferences: c("Interférences lumineuses", "Interférences"),
  doppler: c("Effet Doppler", "Effet Doppler"),
  lunette: c("Lunette afocale et grossissement", "Lunette astronomique"),
  photons: c("Énergie des photons et rendement", "Effet photoélectrique et photons"),
  rc: c("Condensateur et circuit RC", "Circuit RC"),
};

export default { competences, exercices: [...matiere, ...mouvement, ...energieOndes], touches: touchesPhysique };
