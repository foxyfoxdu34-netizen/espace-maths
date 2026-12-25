// Épreuve type de brevet, physique-chimie, sujet original (format 2027 : 30 min, 9 points + 1 point de langue).
import { R, graphe } from "../../problemes-pc.js";

const suivi = graphe({ x: [0, 30, 5], y: [5.5, 8, 0.5], noms: ["temps (jours)", "pH de l'eau"], alt: "pH de l'eau de l'aquarium pendant 30 jours : il diminue régulièrement de 7,5 à 6, et vaut 6,5 au vingtième jour", courbes: [{ pts: [[0, 7.5], [30, 6]] }], points: [[0, 7.5], [10, 7], [20, 6.5], [30, 6]] });

export default {
  titre: "Sujet type 3 : un aquarium à la maison",
  duree: 30,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 1,
  consignes: "Les exercices sont indépendants. Toute réponse doit être justifiée, sauf indication contraire. Une démarche, même inachevée, est prise en compte.",
  exercices: [
    {
      titre: "Installer l'aquarium", points: 2.5,
      notions: ["Masse volumique", "Poids et masse"],
      enonce: R`Noé veut poser un aquarium sur un meuble qui supporte au maximum $120\ \mathrm{kg}$. L'aquarium vide a une masse de $18\ \mathrm{kg}$. L'eau qu'il contient occupe un pavé de $80\ \mathrm{cm}$ de long, $30\ \mathrm{cm}$ de large et $40\ \mathrm{cm}$ de haut.

**Données :** masse volumique de l'eau : $1{,}0\ \mathrm{kg/L}$ ; $1\ \mathrm{L} = 1\,000\ \mathrm{cm^3}$ ; $g = 9{,}8\ \mathrm{N/kg}$.

**Q1.** Montrer que le volume d'eau est de $96\ \mathrm{L}$.

**Q2.** Le meuble convient-il ?

**Q3.** Calculer le poids de l'aquarium rempli.`,
      corrige: R`**Q1.** (0,75 point) $V = 80 \times 30 \times 40 = 96\,000\ \mathrm{cm^3} = 96\ \mathrm{L}$.

**Q2.** (1 point) Masse d'eau : $m = \rho \times V = 1{,}0 \times 96 = 96\ \mathrm{kg}$. Masse totale : $96 + 18 = 114\ \mathrm{kg}$. C'est inférieur à $120\ \mathrm{kg}$ : le meuble convient, mais la marge n'est que de $6\ \mathrm{kg}$. Le sable et les pierres risquent de la dépasser.

**Q3.** (0,75 point) $P = m \times g = 114 \times 9{,}8 = 1\,117\ \mathrm{N}$, soit environ $1\,120\ \mathrm{N}$.`,
    },
    {
      titre: "Chauffer et éclairer l'eau", points: 3.5,
      notions: ["Lois de l’électricité", "Résistance et loi d’Ohm", "Puissance et énergie électriques", "Formes, transferts et conversions d’énergie"],
      enonce: R`Une résistance chauffante de $100\ \mathrm{W}$ et une lampe sont branchées **en dérivation** sur une multiprise reliée au secteur ($230\ \mathrm{V}$). La lampe est traversée par un courant de $0{,}10\ \mathrm{A}$.

**Q1.** Quelle est la tension aux bornes de la résistance chauffante ? Nommer la loi utilisée.

**Q2.** Montrer que l'intensité qui traverse la résistance chauffante est d'environ $0{,}43\ \mathrm{A}$. En déduire l'intensité du courant fourni par la multiprise.

**Q3.** Calculer la valeur de la résistance chauffante, en ohms.

**Q4.** Recopier et compléter : « La résistance chauffante convertit l'énergie … en énergie …, transférée à l'eau. »

**Q5.** La résistance fonctionne $8\ \mathrm{h}$ par jour. Le kilowattheure coûte $0{,}20$ €. Calculer le coût pour une année de 365 jours.`,
      corrige: R`**Q1.** (0,5 point) $230\ \mathrm{V}$ : dans un circuit en dérivation, la tension est la même aux bornes de chaque branche (loi d'unicité de la tension).

**Q2.** (1 point) $I = \dfrac{P}{U} = \dfrac{100}{230} = 0{,}43\ \mathrm{A}$. Loi d'additivité des intensités : $0{,}43 + 0{,}10 = 0{,}53\ \mathrm{A}$.

**Q3.** (0,5 point) $R = \dfrac{U}{I} = \dfrac{230}{0{,}43} \approx 530\ \mathrm{\Omega}$.

**Q4.** (0,5 point) Énergie **électrique**, convertie en énergie **thermique**.

**Q5.** (1 point) Par jour : $E = P \times t = 0{,}100 \times 8 = 0{,}8\ \mathrm{kWh}$. Par an : $0{,}8 \times 365 = 292\ \mathrm{kWh}$. Coût : $292 \times 0{,}20 = 58{,}40$ €.`,
    },
    {
      titre: "Surveiller l'eau", points: 3,
      notions: ["Acidité, basicité et pH", "Transformations chimiques et conservation de la masse"],
      enonce: R`Les poissons de Noé vivent bien dans une eau dont le pH est compris entre $6{,}5$ et $7{,}5$. Noé mesure le pH pendant un mois sans changer l'eau.

${suivi}

**Q1.** Avec quoi peut-on mesurer un pH ? Citer deux moyens, et indiquer le plus précis.

**Q2.** Lire le pH au bout de 10 jours, puis de 30 jours. L'eau est-elle alors acide, neutre ou basique ?

**Q3.** À partir de quel jour Noé doit-il intervenir ? Comment les ions $\mathrm{H^+}$ et $\mathrm{OH^-}$ se comparent-ils alors dans l'eau ?

**Q4.** Les plantes produisent du dioxygène par photosynthèse : $\mathrm{6\,CO_2 + 6\,H_2O \rightarrow C_6H_{12}O_6 + 6\,O_2}$. Vérifier que les atomes d'oxygène sont conservés. Pourquoi les plantes sont-elles utiles aux poissons ?`,
      corrige: R`**Q1.** (0,5 point) Avec du papier pH ou un pH-mètre. Le pH-mètre est le plus précis.

**Q2.** (0,75 point) À 10 jours, $\mathrm{pH} = 7{,}0$ : l'eau est neutre. À 30 jours, $\mathrm{pH} = 6{,}0$ : l'eau est acide.

**Q3.** (0,75 point) Le pH atteint $6{,}5$ au 20ᵉ jour : il faut changer une partie de l'eau avant de dépasser ce jour. Le pH est alors inférieur à 7 : il y a plus d'ions $\mathrm{H^+}$ que d'ions $\mathrm{OH^-}$.

**Q4.** (1 point) À gauche : $6 \times 2 + 6 \times 1 = 18$ atomes d'oxygène. À droite : $6 + 6 \times 2 = 18$. Ils sont conservés. Les plantes consomment le dioxyde de carbone rejeté par les poissons et produisent le dioxygène qu'ils respirent.`,
    },
  ],
};
