// Épreuve type de brevet, physique-chimie, sujet original (format 2027 : 30 min, 9 points + 1 point de langue).
import { R, graphe } from "../../problemes-pc.js";

const vol = graphe({ x: [0, 40, 5], y: [0, 400, 50], noms: ["temps (min)", "altitude (m)"], alt: "Altitude de la montgolfière selon le temps : elle monte de 0 à 300 mètres en 5 minutes, reste à 300 mètres jusqu'à 30 minutes, puis redescend jusqu'au sol à 40 minutes", courbes: [{ pts: [[0, 0], [5, 300], [30, 300], [40, 0]] }] });

export default {
  titre: "Sujet type 4 : un vol en montgolfière",
  duree: 30,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 1,
  consignes: "Les exercices sont indépendants. Toute réponse doit être justifiée, sauf indication contraire. Une démarche, même inachevée, est prise en compte.",
  exercices: [
    {
      titre: "Pourquoi vole-t-elle ?", points: 3.5,
      notions: ["Masse volumique", "Poids et masse", "Modéliser une action par une force"],
      enonce: R`Une montgolfière est faite d'une enveloppe remplie d'air chaud et d'une nacelle. L'enveloppe, la nacelle, les bouteilles de gaz et les passagers ont une masse totale de $600\ \mathrm{kg}$, **sans compter l'air chaud**. Le volume de l'enveloppe est de $2\,400\ \mathrm{m^3}$.

| | Air extérieur, à $20\ \mathrm{^\circ C}$ | Air chaud de l'enveloppe |
|---|---|---|
| Masse volumique | $1{,}20\ \mathrm{kg/m^3}$ | $0{,}95\ \mathrm{kg/m^3}$ |

**Donnée :** $g = 9{,}8\ \mathrm{N/kg}$.

**Q1.** Calculer la masse d'air chaud contenue dans l'enveloppe, puis la masse totale de la montgolfière avec cet air.

**Q2.** Calculer la masse d'un même volume ($2\,400\ \mathrm{m^3}$) d'air extérieur. On admet que la montgolfière flotte dans l'air quand ces deux masses sont égales. Conclure.

**Q3.** Calculer le poids de la montgolfière avec son air chaud. Quelles sont la direction, le sens et la valeur de la force que l'air extérieur exerce sur elle quand elle est immobile en l'air ?

**Q4.** La pilote chauffe davantage l'air. Sa masse volumique diminue et de l'air s'échappe par le bas de l'enveloppe. Que fait la montgolfière ?`,
      corrige: R`**Q1.** (1 point) $m = \rho \times V = 0{,}95 \times 2\,400 = 2\,280\ \mathrm{kg}$. Masse totale : $2\,280 + 600 = 2\,880\ \mathrm{kg}$.

**Q2.** (0,75 point) $1{,}20 \times 2\,400 = 2\,880\ \mathrm{kg}$. Les deux masses sont égales : la montgolfière flotte dans l'air.

**Q3.** (1,25 point) $P = m \times g = 2\,880 \times 9{,}8 = 28\,224\ \mathrm{N}$, soit environ $28\,200\ \mathrm{N}$. Elle est immobile : les deux forces se compensent. L'air exerce une force verticale, vers le haut, de même valeur, environ $28\,200\ \mathrm{N}$.

**Q4.** (0,5 point) La masse d'air chaud diminue, donc le poids aussi. La force exercée par l'air extérieur devient plus grande que le poids : la montgolfière monte.`,
    },
    {
      titre: "Le brûleur", points: 2.5,
      notions: ["Transformations chimiques et conservation de la masse"],
      enonce: R`Le brûleur utilise du propane $\mathrm{C_3H_8}$, qui réagit avec le dioxygène de l'air et forme du dioxyde de carbone et de l'eau.

**Q1.** Donner la composition en atomes d'une molécule de propane.

**Q2.** Une seule de ces équations est correcte. Laquelle ? Justifier en comptant les atomes.

- **A :** $\mathrm{C_3H_8 + O_2 \rightarrow CO_2 + H_2O}$
- **B :** $\mathrm{C_3H_8 + 5\,O_2 \rightarrow 3\,CO_2 + 4\,H_2O}$
- **C :** $\mathrm{C_3H_8 + 3\,O_2 \rightarrow 3\,CO_2 + 4\,H_2O}$

**Q3.** La combustion de $22\ \mathrm{kg}$ de propane consomme $80\ \mathrm{kg}$ de dioxygène et forme $36\ \mathrm{kg}$ d'eau. Calculer la masse de dioxyde de carbone rejetée. Citer un effet de ce gaz sur l'environnement.`,
      corrige: R`**Q1.** (0,5 point) 3 atomes de carbone et 8 atomes d'hydrogène.

**Q2.** (1 point) L'équation **B**. À gauche : 3 C, 8 H et $5 \times 2 = 10$ O. À droite : 3 C, $4 \times 2 = 8$ H et $3 \times 2 + 4 = 10$ O. Dans A, le carbone n'est pas conservé ; dans C, il n'y a que 6 atomes d'oxygène à gauche pour 10 à droite.

**Q3.** (1 point) La masse se conserve : $22 + 80 = 102\ \mathrm{kg}$ de réactifs, donc $102 - 36 = 66\ \mathrm{kg}$ de dioxyde de carbone. C'est un gaz à effet de serre, qui contribue au réchauffement climatique.`,
    },
    {
      titre: "Le vol", points: 3,
      notions: ["Mouvement et vitesse", "Énergie cinétique et énergie potentielle"],
      enonce: R`On relève l'altitude de la montgolfière pendant le vol.

${vol}

**Q1.** Pendant combien de temps la montgolfière reste-t-elle à altitude constante ?

**Q2.** Calculer sa vitesse moyenne de montée, en $\mathrm{m/s}$.

**Q3.** Comment son énergie potentielle évolue-t-elle au cours des trois phases du vol ?

**Q4.** Pendant les $40\ \mathrm{min}$ du vol, le vent la pousse à $15\ \mathrm{km/h}$ en moyenne. À quelle distance horizontale du départ se pose-t-elle, si la direction du vent ne change pas ? Pourquoi une voiture doit-elle la suivre ?`,
      corrige: R`**Q1.** (0,5 point) De $5$ à $30\ \mathrm{min}$ : pendant $25\ \mathrm{min}$.

**Q2.** (1 point) Elle monte de $300\ \mathrm{m}$ en $5\ \mathrm{min} = 300\ \mathrm{s}$. $v = \dfrac{300}{300} = 1\ \mathrm{m/s}$.

**Q3.** (0,75 point) L'énergie potentielle dépend de l'altitude : elle augmente pendant la montée, reste constante quand l'altitude est constante, puis diminue pendant la descente. (On néglige les variations de la masse d'air chaud et de gaz.)

**Q4.** (0,75 point) $40\ \mathrm{min} = \dfrac{40}{60}\ \mathrm{h}$. $d = 15 \times \dfrac{40}{60} = 10\ \mathrm{km}$. La montgolfière ne choisit pas sa direction : c'est le vent qui la fixe. La voiture va donc chercher l'équipage là où il se pose.`,
    },
  ],
};
