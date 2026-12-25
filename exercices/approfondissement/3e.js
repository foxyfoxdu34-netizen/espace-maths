// Approfondissement, Troisième (maths) : problèmes longs qui mélangent les notions, parfois au-delà du programme.
import nombres from "./3e-nombres.js";
import geometrie from "./3e-geometrie.js";

const c = (libelle, notion) => ({ libelle, notion });
const competences = {
  litteral: c("Mettre un problème en équation", "Calcul littéral et algébrique"),
  diviseurs: c("Utiliser les multiples, les diviseurs et les restes", "Multiples et diviseurs"),
  fonctions: c("Exprimer et optimiser une grandeur", "Fonctions"),
  proportion: c("Raisonner sur des proportions et des pourcentages", "Proportionnalité"),
  puissances: c("Utiliser les puissances", "Puissances"),
  racines: c("Utiliser les racines carrées", "Racine carrée"),
  probas: c("Calculer des probabilités", "Probabilités"),
  stats: c("Moyenne, médiane, étendue", "Statistiques"),
  algo: c("Exécuter un programme", "La pensée informatique"),
  pythagore: c("Utiliser le théorème de Pythagore", "Triangles"),
  thales: c("Utiliser le théorème de Thalès", "Triangles"),
  semblables: c("Utiliser des triangles semblables", "Triangles"),
  trigo: c("Utiliser la trigonométrie", "Triangles"),
  vecteurs: c("Raisonner avec des vecteurs", "Translations et vecteurs"),
  espace: c("Calculer et comparer des volumes", "Représentation de l’espace"),
};

export default { competences, exercices: [...nombres, ...geometrie], touches: [] };
