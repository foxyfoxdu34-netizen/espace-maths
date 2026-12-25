// Brevet, format de la session 2027 : 2 h, partie 1 (6 points, 20 min, sans calculatrice), partie 2 (12 points),
// maîtrise de la langue (2 points). Chaque question de la partie 1 rapporte 0,5 point.
const NOTIONS1 = ["Nombres rationnels", "Calcul littéral et algébrique", "Proportionnalité", "Statistiques", "Probabilités"];

// questions : 12 paires [énoncé, corrigé]
export const partie1 = (questions, notions = NOTIONS1) => ({
  titre: "Partie 1 : automatismes et applications directes", points: 6, partie: true, notions,
  enonce: "*20 minutes. La calculatrice est interdite. Aucune justification n'est demandée. Chaque question rapporte 0,5 point.*\n\n" + questions.map(([q], i) => `**${i + 1}.** ${q}`).join("\n\n"),
  corrige: questions.map(([, c], i) => `**${i + 1}.** (0,5 point) ${c}`).join("\n\n"),
});

export const brevet = (n, questions, notions, exercices) => ({
  titre: `Épreuve type n° ${n}`, duree: 120, langue: 2,
  calculatrice: "La calculatrice est interdite dans la partie 1 et autorisée dans la partie 2.",
  consignes: "Le jour de l'examen, la copie de la partie 1 est ramassée au bout de 20 minutes. Fais-la d'une traite et sans calculatrice. Dans la partie 2, justifie toutes tes réponses, sauf indication contraire.",
  exercices: [partie1(questions, notions), ...exercices.map((e, i) => ({ numero: i + 1, ...e }))],
});
