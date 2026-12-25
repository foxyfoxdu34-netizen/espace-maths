// Approfondissement, physique-chimie 3e : problèmes longs qui croisent les notions, avec questions ouvertes et discussions.
// Le contenu est réparti dans PC-3e/ ; une notion hors programme est toujours introduite dans l'énoncé.
import { touchesCollege } from "../college.js";
import matiereMouvement from "./PC-3e/matiere-mouvement.js";
import energieSignaux from "./PC-3e/energie-signaux.js";

const c = (libelle, notion) => ({ libelle, notion });
const competences = {
  masse: c("Masse, volume et masse volumique", "Masse volumique"),
  volumique: c("Utiliser une masse volumique", "Masse volumique"),
  atome: c("Compter des atomes", "Constitution de l’atome"),
  chimie: c("Équation de réaction et conservation de la masse", "Transformations chimiques et conservation de la masse"),
  acide: c("Réaction entre un acide et un métal", "Réactions entre acides et métaux"),
  ph: c("Acidité et pH", "Acidité, basicité et pH"),
  force: c("Modéliser une action par une force", "Modéliser une action par une force"),
  gravite: c("Loi de gravitation", "Gravitation universelle"),
  poids: c("Distinguer et calculer poids et masse", "Poids et masse"),
  vitesse: c("Calculer avec la vitesse", "Mouvement et vitesse"),
  energie: c("Bilan d'énergie", "Formes, transferts et conversions d’énergie"),
  conversion: c("Conversions d'énergie et rendement", "Formes, transferts et conversions d’énergie"),
  mecanique: c("Énergie cinétique et énergie potentielle", "Énergie cinétique et énergie potentielle"),
  travail: c("Énergie, force et distance", "Énergie cinétique et énergie potentielle"),
  circuit: c("Circuits en série et en dérivation", "Lois de l’électricité"),
  ohm: c("Résistance et loi d'Ohm", "Résistance et loi d’Ohm"),
  puissance: c("Puissance électrique", "Puissance et énergie électriques"),
  electrique: c("Énergie électrique et coût", "Puissance et énergie électriques"),
  son: c("Distance et vitesse du son", "Signaux sonores"),
  signal: c("Durée de trajet d'un signal", "Signaux lumineux et information"),
};

export default { competences, exercices: [...matiereMouvement, ...energieSignaux], touches: touchesCollege };
