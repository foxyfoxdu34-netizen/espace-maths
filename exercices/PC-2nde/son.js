// Banque d'exercices interactifs : physique-chimie Seconde, Émission et perception d'un son.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  emission: { libelle: "Émission d'un son, caisse de résonance", partie: "Cours", titre: "1. Émission d'un son" },
  propagation: { libelle: "Propagation et vitesse du son", partie: "Cours", titre: "2. Propagation d'un signal sonore" },
  mesure: { libelle: "Mesurer la vitesse du son", partie: "Fiches méthodes", titre: "Mesurer la vitesse du son" },
  periode: { libelle: "Période et fréquence d'un signal", partie: "Fiches méthodes", titre: "Déterminer la période et la fréquence sur un oscillogramme" },
  perception: { libelle: "Hauteur, timbre, domaines de fréquences", partie: "Cours", titre: "5. Perception du son" },
  niveau: { libelle: "Niveau d'intensité sonore et dangers", partie: "Fiches méthodes", titre: "Exploiter une échelle de niveaux d'intensité sonore" },
};
const V = 340;

const automatismes = [
  () => {
    const T = entier(1, 50) / 10 * choix([1, 10]);
    return { texte: `Un signal sonore a une période $T = ${sci(T, 2)}\\ \\mathrm{ms}$. Sa fréquence en Hz ?`, reponse: res(1000 / T, U.Hz), competence: "periode", correction: `$f = \\dfrac{1}{T} = \\dfrac{1}{${sci(T / 1000, 2, true)}} = ${sci(1000 / T, 3)}\\ \\mathrm{Hz}$ (période en secondes).` };
  },
  () => {
    const f = choix([50, 110, 220, 262, 330, 440, 880, 1000, 2000, 5000]);
    return { texte: `Période d'un son de fréquence $${f}\\ \\mathrm{Hz}$, en millisecondes ?`, reponse: res(1000 / f, U.ms), competence: "periode", correction: `$T = \\dfrac{1}{f} = \\dfrac{1}{${f}} = ${sci(1 / f, 3, true)}\\ \\mathrm{s} = ${sci(1000 / f, 3)}\\ \\mathrm{ms}$.` };
  },
  () => {
    const n = entier(2, 6), div = entier(3, 8), b = choix([0.5, 1, 2, 5]);
    const T = div * b / n;
    return { texte: `Sur un oscillogramme, $${n}$ périodes occupent $${div}$ divisions ; balayage : $${sci(b, 1)}\\ \\mathrm{ms}$ par division. Période en ms ?`, reponse: res(T, U.ms), competence: "periode", correction: `$${n}\\,T = ${div} \\times ${sci(b, 1)} = ${sci(div * b, 3)}\\ \\mathrm{ms}$ donc $T = ${sci(T, 3)}\\ \\mathrm{ms}$. Mesurer plusieurs périodes améliore la précision.` };
  },
  () => {
    const d = entier(10, 3000);
    return { texte: `Durée mise par un son pour parcourir $${d}\\ \\mathrm{m}$ dans l'air ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$) ?`, reponse: res(d / V, U.s), competence: "propagation", correction: `$\\Delta t = \\dfrac{d}{v} = \\dfrac{${d}}{340} = ${sci(d / V, 3)}\\ \\mathrm{s}$.` };
  },
  () => {
    const t = entier(1, 20) / 2;
    return { texte: `On entend le tonnerre $${sci(t, 2)}\\ \\mathrm{s}$ après avoir vu l'éclair. Distance de l'orage ? ($v_{\\text{son}} = 340\\ \\mathrm{m\\cdot s^{-1}}$, la lumière arrive quasi instantanément)`, reponse: res(V * t, U.m), competence: "propagation", correction: `$d = v\\Delta t = 340 \\times ${sci(t, 2)} = ${sci(V * t, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const t = entier(2, 40) / 10;
    return { texte: `Un écho revient $${sci(t, 2)}\\ \\mathrm{s}$ après un cri face à une falaise. Distance de la falaise ? ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$)`, reponse: res(V * t / 2, U.m), competence: "mesure", correction: `Le son fait l'aller-retour : $d = \\dfrac{v\\Delta t}{2} = \\dfrac{340 \\times ${sci(t, 2)}}{2} = ${sci(V * t / 2, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const f = choix([5, 12, 50, 440, 8000, 15000, 25000, 40000, 2e5]);
    const dom = f < 20 ? "infrason" : f > 20000 ? "ultrason" : "son audible";
    return { texte: `Un son de fréquence $${sci(f, 3)}\\ \\mathrm{Hz}$ est :`, reponse: qcmMelange(dom, ...["infrason", "son audible", "ultrason"].filter((x) => x !== dom)), competence: "perception", correction: "Domaine audible de l'être humain : de $20\\ \\mathrm{Hz}$ à $20\\ \\mathrm{kHz}$ environ ; en dessous, infrasons ; au-dessus, ultrasons." };
  },
  () => {
    const [t, b, c] = choix([
      ["La hauteur d'un son est liée à :", ["sa fréquence", "son amplitude", "la forme de son signal"], "perception"],
      ["Le timbre d'un son est lié à :", ["la forme du signal", "sa fréquence seulement", "sa vitesse"], "perception"],
      ["Un son plus aigu a une fréquence :", ["plus grande", "plus petite", "identique"], "perception"],
      ["Le son ne se propage pas :", ["dans le vide", "dans l'eau", "dans l'acier"], "propagation"],
      ["La caisse de résonance d'une guitare sert à :", ["amplifier le son", "changer la hauteur du son", "accorder les cordes"], "emission"],
      ["Un son est produit par :", ["la vibration d'un objet", "la lumière", "un courant électrique seul"], "emission"],
      ["Vitesse du son dans l'air (ordre de grandeur) :", ["$340\\ \\mathrm{m\\cdot s^{-1}}$", "$3 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$", "$34\\ \\mathrm{m\\cdot s^{-1}}$"], "propagation"],
      ["Le son se propage plus vite :", ["dans les solides que dans l'air", "dans l'air que dans l'eau", "dans le vide"], "propagation"],
      ["Le niveau d'intensité sonore se mesure avec :", ["un sonomètre", "un oscilloscope seul", "un thermomètre"], "niveau"],
      ["Seuil de danger pour l'oreille (exposition prolongée) :", ["environ $85\\ \\mathrm{dB}$", "environ $30\\ \\mathrm{dB}$", "environ $200\\ \\mathrm{dB}$"], "niveau"],
      ["Seuil de douleur :", ["environ $120\\ \\mathrm{dB}$", "environ $60\\ \\mathrm{dB}$", "environ $0\\ \\mathrm{dB}$"], "niveau"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Deux notes de même hauteur jouées par deux instruments différents ont le même timbre.", false, "perception", "Faux : même fréquence, mais formes de signal différentes."],
      ["Plus l'intensité sonore est grande, plus le niveau d'intensité sonore est grand.", true, "niveau", "Vrai (mais l'échelle en décibels n'est pas proportionnelle)."],
      ["Le son a besoin d'un milieu matériel pour se propager.", true, "propagation", "Vrai : il se propage de proche en proche par la vibration du milieu."],
      ["La fréquence s'exprime en hertz ($\\mathrm{Hz}$), soit en $\\mathrm{s^{-1}}$.", true, "periode", "Vrai : $f = 1/T$."],
      ["Un niveau de $0\\ \\mathrm{dB}$ signifie qu'il n'y a aucun son.", false, "niveau", "Faux : c'est le seuil d'audibilité."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const f = choix([220, 262, 330, 392, 440, 494, 523]);
    return {
      titre: "Le diapason",
      enonce: `Un diapason vibre et émet un son de fréquence $${f}\\ \\mathrm{Hz}$. On le pose sur une caisse en bois.`,
      questions: [
        { texte: "Période du son, en ms :", reponse: res(1000 / f, U.ms), competence: "periode", correction: `$T = \\dfrac{1}{${f}} = ${sci(1000 / f, 3)}\\ \\mathrm{ms}$.` },
        { texte: "Rôle de la caisse en bois :", reponse: qcmMelange("amplifier le son", "changer la fréquence", "arrêter la vibration"), competence: "emission", correction: "La caisse de résonance vibre aussi et amplifie le son." },
        { texte: "Ce son est :", reponse: qcmMelange("audible", "un infrason", "un ultrason"), competence: "perception", correction: "Entre 20 Hz et 20 kHz : audible." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const d = entier(5, 30) / 10, dt = d / V;
    return {
      titre: "Mesurer la vitesse du son",
      enonce: `Deux micros sont placés à $${sci(d, 2)}\\ \\mathrm{m}$ l'un de l'autre, alignés avec un clap. L'oscilloscope mesure un retard $\\Delta t = ${sci(dt * 1000, 3)}\\ \\mathrm{ms}$ entre les deux signaux.`,
      questions: [
        { texte: "Vitesse du son mesurée :", reponse: res(V, U.ms1), competence: "mesure", correction: `$v = \\dfrac{d}{\\Delta t} = \\dfrac{${sci(d, 2)}}{${sci(dt, 3, true)}} = ${sci(V, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Pour améliorer la précision, on peut :", reponse: qcmMelange("éloigner davantage les micros", "rapprocher les micros", "parler plus fort"), competence: "mesure", correction: "Un retard plus grand est mesuré avec une incertitude relative plus faible." },
        { texte: "Avec un retard de $5{,}0\\ \\mathrm{ms}$, distance entre les micros :", reponse: res(V * 0.005, U.m), competence: "propagation", correction: `$d = 340 \\times 5{,}0 \\times 10^{-3} = ${sci(V * 0.005, 3)}\\ \\mathrm{m}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = entier(2, 5), div = entier(4, 9), b = choix([0.5, 1, 2]);
    const T = div * b / n, f = 1000 / T;
    return {
      titre: "Lire un oscillogramme",
      enonce: `Un micro relié à un oscilloscope enregistre une note de musique. On compte $${n}$ motifs identiques sur $${div}$ divisions horizontales ; le balayage est réglé sur $${sci(b, 1)}\\ \\mathrm{ms/div}$.`,
      questions: [
        { texte: "Le signal est :", reponse: qcmMelange("périodique", "non périodique"), competence: "periode", correction: "Le même motif se répète : signal périodique." },
        { texte: "Période en ms :", reponse: res(T, U.ms), competence: "periode", correction: `$T = \\dfrac{${div} \\times ${sci(b, 1)}}{${n}} = ${sci(T, 3)}\\ \\mathrm{ms}$.` },
        { texte: "Fréquence en Hz :", reponse: res(f, U.Hz), competence: "periode", correction: `$f = \\dfrac{1}{T} = ${sci(f, 3)}\\ \\mathrm{Hz}$.` },
        { texte: "Si une autre note a une fréquence double, elle est :", reponse: qcmMelange("plus aiguë (une octave au-dessus)", "plus grave", "plus forte"), competence: "perception", correction: "Fréquence plus grande : son plus aigu (doubler la fréquence = monter d'une octave)." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const L = choix([[30, "une bibliothèque"], [60, "une conversation"], [80, "une rue animée"], [95, "un concert dans la salle"], [105, "un baladeur au maximum"], [120, "un avion au décollage proche"]]);
    const danger = L[0] >= 85;
    return {
      titre: "Niveaux sonores",
      enonce: `Un sonomètre indique $${L[0]}\\ \\mathrm{dB}$ dans ${L[1]}. Échelle : seuil d'audibilité $0\\ \\mathrm{dB}$ ; seuil de danger $85\\ \\mathrm{dB}$ ; seuil de douleur $120\\ \\mathrm{dB}$.`,
      questions: [
        { texte: "Écart par rapport au seuil de danger, en dB :", reponse: res(L[0] - 85, U.dB, { abs: 0.5 }), competence: "niveau", correction: `$${L[0]} - 85 = ${L[0] - 85}\\ \\mathrm{dB}$.` },
        { texte: "Une exposition prolongée est-elle dangereuse ?", reponse: danger ? qcmMelange("oui, il faut se protéger", "non") : qcmMelange("non", "oui, il faut se protéger"), competence: "niveau", correction: danger ? "Au-delà de 85 dB, risque de lésions auditives : bouchons, pauses, éloignement." : "Sous 85 dB, pas de danger pour l'audition." },
        { texte: "Le niveau d'intensité sonore :", reponse: qcmMelange("augmente avec l'intensité sonore, mais pas proportionnellement", "est proportionnel à l'intensité sonore", "ne dépend pas de l'intensité"), competence: "niveau", correction: "L'échelle des décibels n'est pas linéaire." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const f = entier(30, 60) * 1000, d = entier(5, 80) / 10, ve = 1500;
    const t = 2 * d / ve;
    return {
      titre: "Sonar d'un bateau",
      enonce: `Un sonar émet des ondes de fréquence $${f / 1000}\\ \\mathrm{kHz}$ vers le fond de l'eau, où le son se propage à $1\\,500\\ \\mathrm{m\\cdot s^{-1}}$. L'écho revient au bout de $${sci(t * 1000, 3)}\\ \\mathrm{ms}$.`,
      questions: [
        { texte: "Ces ondes sont :", reponse: qcmMelange("des ultrasons", "des sons audibles", "des infrasons"), competence: "perception", correction: `$${f / 1000}\\ \\mathrm{kHz} > 20\\ \\mathrm{kHz}$ : ultrasons.` },
        { texte: "Profondeur de l'eau, en m :", reponse: res(d, U.m), competence: "mesure", correction: `$d = \\dfrac{v\\Delta t}{2} = \\dfrac{1\\,500 \\times ${sci(t, 3, true)}}{2} = ${sci(d, 3)}\\ \\mathrm{m}$.` },
        { texte: "Période des ondes émises, en µs :", reponse: res(1e6 / f, "\\mathrm{\\mu s}"), competence: "periode", correction: `$T = \\dfrac{1}{${f}} = ${sci(1e6 / f, 3)}\\ \\mathrm{\\mu s}$.` },
        { texte: "Rapport entre la vitesse du son dans l'eau et dans l'air ($340\\ \\mathrm{m\\cdot s^{-1}}$) :", reponse: res(ve / V, ""), competence: "propagation", correction: `$\\dfrac{1\\,500}{340} = ${sci(ve / V, 3)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
