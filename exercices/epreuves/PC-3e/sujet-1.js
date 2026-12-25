// Épreuve type de brevet, physique-chimie, sujet original (format 2027 : 30 min, 9 points + 1 point de langue).
import { R, graphe } from "../../problemes-pc.js";

const vitesse = graphe({ x: [0, 80, 10], y: [0, 10, 2], noms: ["temps (s)", "vitesse (m/s)"], alt: "Vitesse de la vedette selon le temps : elle augmente de 0 à 8 mètres par seconde pendant 20 secondes, reste constante jusqu'à 60 secondes, puis diminue jusqu'à 0 à 80 secondes", courbes: [{ pts: [[0, 0], [20, 8], [60, 8], [80, 0]] }] });

export default {
  titre: "Sujet type 1 : le phare et la mer",
  duree: 30,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 1,
  consignes: "Les exercices sont indépendants. Toute réponse doit être justifiée, sauf indication contraire. Une démarche, même inachevée, est prise en compte.",
  exercices: [
    {
      titre: "Voir et entendre le phare", points: 3.5,
      notions: ["Signaux lumineux et information", "Signaux sonores"],
      enonce: R`Un phare guide les bateaux grâce à deux signaux : un éclat lumineux et, par temps de brume, un son puissant. Les deux signaux sont émis au même instant.

**Données :** vitesse de la lumière dans l'air : $300\,000\ \mathrm{km/s}$ ; vitesse du son dans l'air : $340\ \mathrm{m/s}$.

**Q1.** Le phare est-il une source primaire de lumière ou un objet diffusant ? Même question pour la coque blanche d'un bateau éclairée par le phare.

**Q2.** Calculer la durée mise par la lumière pour atteindre un bateau situé à $27\ \mathrm{km}$.

**Q3.** Une navigatrice voit l'éclat, puis entend le son $6{,}0\ \mathrm{s}$ plus tard. À quelle distance du phare se trouve-t-elle ? Expliquer pourquoi on peut négliger la durée de trajet de la lumière.

**Q4.** Le son de la corne a une fréquence de $300\ \mathrm{Hz}$. Est-il audible par un être humain ? Pourrait-on l'entendre s'il n'y avait pas d'air ?`,
      corrige: R`**Q1.** (0,5 point) Le phare produit la lumière qu'il émet : c'est une source primaire. La coque renvoie la lumière reçue : c'est un objet diffusant.

**Q2.** (1 point) $t = \dfrac{d}{v} = \dfrac{27}{300\,000} = 0{,}00009\ \mathrm{s}$, soit $9 \times 10^{-5}\ \mathrm{s}$.

**Q3.** (1,25 point) $d = v \times t = 340 \times 6{,}0 = 2\,040\ \mathrm{m}$, soit environ $2\ \mathrm{km}$. Sur cette distance, la lumière met moins d'un cent-millième de seconde : c'est négligeable devant $6\ \mathrm{s}$.

**Q4.** (0,75 point) Oui, car $300\ \mathrm{Hz}$ est compris entre $20\ \mathrm{Hz}$ et $20\,000\ \mathrm{Hz}$. Sans air, on n'entendrait rien : le son a besoin d'un milieu matériel pour se propager.`,
    },
    {
      titre: "La vedette de sauvetage", points: 3,
      notions: ["Mouvement et vitesse", "Énergie cinétique et énergie potentielle", "Poids et masse"],
      enonce: R`Une vedette de masse $1\,500\ \mathrm{kg}$ quitte le port en ligne droite pour rejoindre un voilier en difficulté.

${vitesse}

**Donnée :** $g = 9{,}8\ \mathrm{N/kg}$.

**Q1.** Décrire le mouvement de la vedette pendant chacune des trois phases.

**Q2.** Quelle distance parcourt-elle entre $20\ \mathrm{s}$ et $60\ \mathrm{s}$ ?

**Q3.** Calculer son énergie cinétique pendant cette phase.

**Q4.** Calculer le poids de la vedette. En déduire la valeur de la force verticale exercée par l'eau quand la vedette flotte, immobile.`,
      corrige: R`**Q1.** (0,75 point) La trajectoire est une droite. De $0$ à $20\ \mathrm{s}$, la vitesse augmente : mouvement rectiligne accéléré. De $20$ à $60\ \mathrm{s}$, elle est constante : mouvement rectiligne uniforme. De $60$ à $80\ \mathrm{s}$, elle diminue : mouvement rectiligne ralenti.

**Q2.** (0,75 point) Durée : $60 - 20 = 40\ \mathrm{s}$. $d = v \times t = 8 \times 40 = 320\ \mathrm{m}$.

**Q3.** (0,75 point) $E_c = \dfrac{1}{2} \times m \times v^2 = \dfrac{1}{2} \times 1\,500 \times 8^2 = 48\,000\ \mathrm{J}$.

**Q4.** (0,75 point) $P = m \times g = 1\,500 \times 9{,}8 = 14\,700\ \mathrm{N}$. La vedette est immobile : les deux forces se compensent. L'eau exerce donc une force verticale, vers le haut, de $14\,700\ \mathrm{N}$.`,
    },
    {
      titre: "Une eau de mer qui change", points: 2.5,
      notions: ["Acidité, basicité et pH", "Ions, molécules et tableau périodique", "Masse volumique"],
      enonce: R`Près du phare, une équipe scientifique analyse l'eau de mer.

| Année | pH de l'eau de mer |
|---|---|
| 1990 | $8{,}11$ |
| 2005 | $8{,}08$ |
| 2020 | $8{,}05$ |

**Q1.** L'eau de mer est-elle acide, neutre ou basique ? Comment son pH évolue-t-il depuis 1990 ?

**Q2.** Choisir la bonne affirmation et justifier : « l'eau de mer est devenue acide » ou « l'eau de mer est devenue moins basique ».

**Q3.** L'eau de mer contient des ions sodium $\mathrm{Na^+}$. L'atome de sodium possède 11 électrons. Combien l'ion sodium en possède-t-il ?

**Q4.** Un échantillon de $250\ \mathrm{mL}$ d'eau de mer a une masse de $256\ \mathrm{g}$. Calculer sa masse volumique et la comparer à celle de l'eau douce, $1{,}00\ \mathrm{g/mL}$.`,
      corrige: R`**Q1.** (0,5 point) Son pH est supérieur à 7 : elle est basique. Il diminue régulièrement, de $0{,}03$ tous les 15 ans.

**Q2.** (0,5 point) « L'eau de mer est devenue moins basique » : le pH se rapproche de 7 mais lui reste supérieur. Elle n'est donc pas acide.

**Q3.** (0,5 point) L'ion $\mathrm{Na^+}$ a perdu un électron : il en possède 10.

**Q4.** (1 point) $\rho = \dfrac{m}{V} = \dfrac{256}{250} = 1{,}02\ \mathrm{g/mL}$. Elle est légèrement plus grande que celle de l'eau douce, à cause des sels dissous.`,
    },
  ],
};
