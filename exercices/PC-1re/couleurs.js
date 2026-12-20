// Banque d'exercices interactifs : physique-chimie Première, Couleurs.
import { entier, choix, melanger, qcmMelange, vraiFaux } from "../outils.js";
import { touchesPhysique } from "../physique.js";

const competences = {
  vision: { libelle: "Vision des couleurs et trichromie", partie: "Cours", titre: "5. Vision des couleurs et trichromie" },
  additive: { libelle: "Synthèse additive, couleurs complémentaires", partie: "Cours", titre: "2. Synthèse additive" },
  soustractive: { libelle: "Synthèse soustractive, filtres", partie: "Cours", titre: "3. Synthèse soustractive" },
  objets: { libelle: "Couleur des objets : absorption, diffusion, transmission", partie: "Cours", titre: "4. Couleur des objets" },
  percue: { libelle: "Prévoir la couleur perçue d'un objet", partie: "Fiches méthodes", titre: "Prévoir la couleur apparente d'un objet" },
  filtres: { libelle: "Prévoir l'effet d'un ou plusieurs filtres", partie: "Fiches méthodes", titre: "Prévoir l'effet de filtres colorés" },
};

// Couleurs codées par leurs composantes primaires : rouge = 4, vert = 2, bleu = 1.
const NOM = { 0: "noir", 1: "bleu", 2: "vert", 3: "cyan", 4: "rouge", 5: "magenta", 6: "jaune", 7: "blanc" };
const COMPO = { 0: "aucune lumière", 1: "B", 2: "V", 3: "V + B", 4: "R", 5: "R + B", 6: "R + V", 7: "R + V + B" };
const TOUTES = [0, 1, 2, 3, 4, 5, 6, 7];
const COLOREES = [1, 2, 3, 4, 5, 6]; // couleurs primaires et secondaires
const PRIMAIRES = [1, 2, 4];
const SECONDAIRES = [3, 5, 6];
const nom = (m) => NOM[m];
const compo = (m) => `${NOM[m]} (${COMPO[m]})`;
// QCM sur une couleur : bonne réponse + 3 autres couleurs tirées au hasard.
const qcmCouleur = (m, parmi = TOUTES) => qcmMelange(NOM[m], ...melanger(parmi.filter((x) => x !== m)).slice(0, 3).map((x) => NOM[x]));
const deuxDistinctes = (liste) => { const t = melanger(liste); return [t[0], t[1]]; };

const automatismes = [
  () => {
    const [a, b] = deuxDistinctes(PRIMAIRES);
    return { texte: `On superpose sur un écran blanc une lumière ${nom(a)} et une lumière ${nom(b)}. Couleur obtenue ?`, reponse: qcmCouleur(a | b), competence: "additive", correction: `Synthèse additive : ${COMPO[a]} + ${COMPO[b]} = ${compo(a | b)}.` };
  },
  () => {
    const [a, b] = deuxDistinctes(COLOREES);
    return { texte: `Synthèse additive : on superpose une lumière ${nom(a)} et une lumière ${nom(b)}. Couleur obtenue ?`, reponse: qcmCouleur(a | b), competence: "additive", correction: `${COMPO[a]} et ${COMPO[b]} : on réunit les composantes, soit ${compo(a | b)}.` };
  },
  () => {
    const a = choix(COLOREES);
    return { texte: `Quelle est la couleur complémentaire du ${nom(a)} ?`, reponse: qcmCouleur(7 ^ a, COLOREES), competence: "additive", correction: `${compo(a)} + ${compo(7 ^ a)} = blanc : le ${nom(7 ^ a)} est complémentaire du ${nom(a)}.` };
  },
  () => {
    const L = choix([7, ...COLOREES]), F = choix(COLOREES);
    return { texte: `Une lumière ${nom(L)} traverse un filtre ${nom(F)}. Couleur de la lumière transmise ?`, reponse: qcmCouleur(L & F), competence: "filtres", correction: `Le filtre ${nom(F)} ne transmet que ${COMPO[F]} ; la lumière contient ${COMPO[L]}. Transmis : ${compo(L & F)}.` };
  },
  () => {
    const [F1, F2] = deuxDistinctes(SECONDAIRES);
    return { texte: `De la lumière blanche traverse un filtre ${nom(F1)} puis un filtre ${nom(F2)}. Couleur de la lumière transmise ?`, reponse: qcmCouleur(F1 & F2), competence: "filtres", correction: `Après le filtre ${nom(F1)} : ${COMPO[F1]} ; le filtre ${nom(F2)} ne laisse passer que ${COMPO[F2]}. Reste : ${compo(F1 & F2)}.` };
  },
  () => {
    const O = choix([7, ...COLOREES]), L = choix(COLOREES);
    return { texte: `Un objet qui paraît ${nom(O)} en lumière blanche est éclairé en lumière ${nom(L)}. Couleur perçue ?`, reponse: qcmCouleur(O & L), competence: "percue", correction: `L'objet diffuse ${COMPO[O]} et absorbe le reste ; la lumière reçue contient ${COMPO[L]}. Diffusé : ${compo(O & L)}.` };
  },
  () => {
    const [a, b] = deuxDistinctes(SECONDAIRES);
    return { texte: `Un peintre mélange une peinture ${nom(a)} et une peinture ${nom(b)}. Couleur du mélange (éclairé en lumière blanche) ?`, reponse: qcmCouleur(a & b), competence: "soustractive", correction: `Synthèse soustractive : seule la lumière diffusée par les deux pigments subsiste, ${COMPO[a]} et ${COMPO[b]} ont en commun ${compo(a & b)}.` };
  },
  () => {
    const O = choix(COLOREES);
    return { texte: `Un objet paraît ${nom(O)} en lumière blanche. Quelle lumière colorée absorbe-t-il ?`, reponse: qcmCouleur(7 ^ O, COLOREES), competence: "objets", correction: `Il diffuse ${COMPO[O]} et absorbe la couleur complémentaire : ${compo(7 ^ O)}.` };
  },
  () => {
    const [R, V, B] = [choix([0, 255]), choix([0, 255]), choix([0, 255])];
    const m = (R ? 4 : 0) | (V ? 2 : 0) | (B ? 1 : 0);
    return { texte: `Un pixel d'écran a pour code (R, V, B) = (${R} ; ${V} ; ${B}), 255 étant l'intensité maximale. Couleur perçue de loin ?`, reponse: qcmCouleur(m), competence: "vision", correction: `Sous-pixels allumés : ${m ? COMPO[m] : "aucun"} ; synthèse additive : ${nom(m)}.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Un écran de téléphone crée les couleurs par :", ["synthèse additive", "synthèse soustractive", "absorption par des filtres"], "additive"],
      ["Une imprimante couleur crée les couleurs par :", ["synthèse soustractive", "synthèse additive", "émission de lumière"], "soustractive"],
      ["Les couleurs primaires de la synthèse additive sont :", ["rouge, vert, bleu", "cyan, magenta, jaune", "rouge, jaune, bleu"], "additive"],
      ["Les couleurs primaires de la synthèse soustractive sont :", ["cyan, magenta, jaune", "rouge, vert, bleu", "rouge, jaune, bleu"], "soustractive"],
      ["La rétine contient, pour la vision des couleurs :", ["trois types de cônes", "un seul type de cône", "uniquement des bâtonnets"], "vision"],
      ["Les bâtonnets de la rétine servent surtout à :", ["la vision en faible lumière", "distinguer les couleurs", "accommoder"], "vision"],
      ["Une lumière de longueur d'onde $450\\ \\mathrm{nm}$ est perçue :", ["bleue", "rouge", "verte", "jaune"], "vision"],
      ["Une lumière de longueur d'onde $650\\ \\mathrm{nm}$ est perçue :", ["rouge", "bleue", "verte", "violette"], "vision"],
      ["Un filtre coloré agit sur la lumière par :", ["absorption d'une partie de la lumière", "ajout de lumière colorée", "émission de lumière"], "filtres"],
      ["Un objet qui absorbe toutes les radiations visibles paraît :", ["noir", "blanc", "gris clair"], "objets"],
      ["Un objet qui diffuse toutes les radiations visibles paraît, en lumière blanche :", ["blanc", "noir", "transparent"], "objets"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, e] = choix([
      ["Deux lumières colorées complémentaires superposées donnent du blanc.", true, "additive", "c'est la définition de couleurs complémentaires."],
      ["La couleur perçue d'un objet ne dépend que de l'objet.", false, "percue", "elle dépend aussi de la lumière qui l'éclaire."],
      ["Un filtre jaune transmet les lumières rouge et verte.", true, "filtres", "jaune = R + V."],
      ["Un filtre rouge ajoute du rouge à la lumière qui le traverse.", false, "filtres", "un filtre ne fait que retirer (absorber) une partie de la lumière."],
      ["Une feuille blanche éclairée en lumière bleue paraît bleue.", true, "percue", "elle diffuse tout ce qu'elle reçoit."],
      ["Un objet transparent coloré transmet la lumière de sa couleur et absorbe les autres.", true, "objets", "c'est le principe du filtre."],
      ["Superposer les trois encres cyan, magenta et jaune donne du blanc.", false, "soustractive", "on obtient du noir : toutes les lumières sont absorbées."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: `${v ? "Vrai" : "Faux"} : ${e}` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [a, b] = deuxDistinctes(PRIMAIRES), c = 7 ^ (a | b);
    return {
      titre: "Projecteurs de scène",
      enonce: `Sur une scène, trois projecteurs rouge, vert et bleu éclairent un mur blanc. On allume d'abord les projecteurs ${nom(a)} et ${nom(b)}.`,
      questions: [
        { texte: "Couleur de la zone éclairée par les deux projecteurs :", reponse: qcmCouleur(a | b), competence: "additive", correction: `${COMPO[a]} + ${COMPO[b]} = ${compo(a | b)}.` },
        { texte: `On allume aussi le projecteur ${nom(c)}. Couleur de la zone éclairée par les trois :`, reponse: qcmCouleur(7), competence: "additive", correction: "R + V + B = blanc." },
        { texte: `Le ${nom(c)} et le ${nom(a | b)} sont :`, reponse: qcmMelange("complémentaires", "identiques", "tous deux primaires"), competence: "additive", correction: `Leur superposition donne du blanc : ils sont complémentaires.` },
        { texte: "Ce mode de création des couleurs relève de :", reponse: qcmMelange("la synthèse additive", "la synthèse soustractive"), competence: "additive", correction: "On ajoute des lumières : synthèse additive." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const F1 = choix(SECONDAIRES), F2 = choix(SECONDAIRES.filter((x) => x !== F1)), P = choix(PRIMAIRES.filter((x) => (x & F1 & F2) === 0));
    return {
      titre: "Filtres colorés",
      enonce: `On éclaire en lumière blanche un écran à travers des filtres colorés : un filtre ${nom(F1)}, un filtre ${nom(F2)} et un filtre ${nom(P)}.`,
      questions: [
        { texte: `Couleur de la lumière transmise par le filtre ${nom(F1)} seul :`, reponse: qcmCouleur(F1), competence: "filtres", correction: `Il transmet ${COMPO[F1]} : ${nom(F1)}.` },
        { texte: `Le filtre ${nom(F1)} absorbe la lumière :`, reponse: qcmCouleur(7 ^ F1, COLOREES), competence: "soustractive", correction: `Il absorbe la couleur complémentaire : ${compo(7 ^ F1)}.` },
        { texte: `Couleur transmise par les filtres ${nom(F1)} et ${nom(F2)} superposés :`, reponse: qcmCouleur(F1 & F2), competence: "filtres", correction: `${COMPO[F1]} puis ${COMPO[F2]} : reste ${compo(F1 & F2)}.` },
        { texte: `On ajoute le filtre ${nom(P)} aux deux précédents. Couleur sur l'écran :`, reponse: qcmCouleur(0), competence: "filtres", correction: `Le filtre ${nom(P)} absorbe le ${nom(F1 & F2)} : plus aucune lumière, l'écran paraît noir.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const L = choix(COLOREES);
    return {
      titre: "Le panier de fruits",
      enonce: `Un panier contient une tomate rouge, une pomme verte, une banane jaune et une nappe blanche (couleurs vues en lumière blanche). On éclaire la scène avec une lumière ${compo(L)}.`,
      questions: [
        { texte: "Couleur perçue de la tomate :", reponse: qcmCouleur(4 & L), competence: "percue", correction: `La tomate diffuse R ; elle reçoit ${COMPO[L]} : elle paraît ${nom(4 & L)}.` },
        { texte: "Couleur perçue de la pomme :", reponse: qcmCouleur(2 & L), competence: "percue", correction: `La pomme diffuse V ; elle paraît ${nom(2 & L)}.` },
        { texte: "Couleur perçue de la banane :", reponse: qcmCouleur(6 & L), competence: "percue", correction: `La banane diffuse R et V ; elle paraît ${nom(6 & L)}.` },
        { texte: "Couleur perçue de la nappe :", reponse: qcmCouleur(L), competence: "objets", correction: `Un objet blanc diffuse toute la lumière reçue : ${nom(L)}.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [a, b] = deuxDistinctes(SECONDAIRES), cible = choix(PRIMAIRES);
    const encres = SECONDAIRES.filter((x) => (x & cible) === cible);
    return {
      titre: "Encres d'une imprimante",
      enonce: `Une imprimante utilise trois encres : cyan, magenta et jaune, déposées sur un papier blanc éclairé en lumière blanche.`,
      questions: [
        { texte: `L'encre ${nom(a)} absorbe la lumière :`, reponse: qcmCouleur(7 ^ a, COLOREES), competence: "soustractive", correction: `Elle diffuse ${COMPO[a]} et absorbe ${compo(7 ^ a)}.` },
        { texte: `Couleur d'une zone où l'on superpose les encres ${nom(a)} et ${nom(b)} :`, reponse: qcmCouleur(a & b), competence: "soustractive", correction: `Seule la lumière diffusée par les deux encres subsiste : ${compo(a & b)}.` },
        { texte: `Pour imprimer du ${nom(cible)}, il faut superposer les encres :`, reponse: qcmMelange(`${nom(encres[0])} et ${nom(encres[1])}`, ...SECONDAIRES.filter((x) => !encres.includes(x)).flatMap((x) => [`${nom(x)} et ${nom(encres[0])}`, `${nom(x)} et ${nom(encres[1])}`])), competence: "soustractive", correction: `Le ${nom(cible)} est diffusé par le ${nom(encres[0])} et par le ${nom(encres[1])} : ${COMPO[encres[0]]} et ${COMPO[encres[1]]} ont en commun ${COMPO[cible]}.` },
        { texte: "Les trois encres superposées donnent :", reponse: qcmCouleur(0), competence: "soustractive", correction: "Toutes les lumières sont absorbées : noir." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const L = choix(SECONDAIRES), O = choix([...SECONDAIRES, 7]), F = choix(SECONDAIRES.filter((x) => x !== L));
    const diff = L & O, vu = diff & F;
    return {
      titre: "Objet, éclairage et filtre",
      enonce: `Un objet qui paraît ${nom(O)} en lumière blanche est éclairé par un projecteur ${compo(L)}. Un observateur le regarde à travers un filtre ${nom(F)}.`,
      questions: [
        { texte: "Lumière diffusée par l'objet :", reponse: qcmCouleur(diff), competence: "percue", correction: `L'objet diffuse ${COMPO[O]} ; il reçoit ${COMPO[L]} : il diffuse ${compo(diff)}.` },
        { texte: "Couleur perçue par l'observateur à travers le filtre :", reponse: qcmCouleur(vu), competence: "filtres", correction: `Le filtre ne transmet que ${COMPO[F]} : il reste ${vu ? compo(vu) : "rien, l'objet paraît noir"}.` },
        { texte: "On remplace le projecteur par une lumière blanche (filtre conservé). Couleur perçue :", reponse: qcmCouleur(O & F), competence: "filtres", correction: `L'objet diffuse alors ${COMPO[O]} ; le filtre transmet ${COMPO[F]} : ${compo(O & F)}.` },
        { texte: "L'œil perçoit ces couleurs grâce :", reponse: qcmMelange("à trois types de cônes sensibles au rouge, au vert et au bleu", "à un seul type de récepteur", "aux bâtonnets uniquement"), competence: "vision", correction: "Trichromie : trois types de cônes." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
