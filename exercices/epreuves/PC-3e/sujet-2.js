// Épreuve type de brevet, physique-chimie, sujet original (format 2027 : 30 min, 9 points + 1 point de langue).
import { R, graphe } from "../../problemes-pc.js";

const profil = graphe({ x: [0, 12, 1], y: [800, 1600, 100], noms: ["distance parcourue (km)", "altitude (m)"], alt: "Profil du parcours : départ à 900 mètres d'altitude, montée jusqu'à 1500 mètres au kilomètre 5, plat jusqu'au kilomètre 7, puis descente jusqu'à 900 mètres au kilomètre 12", courbes: [{ pts: [[0, 900], [5, 1500], [7, 1500], [12, 900]] }] });

export default {
  titre: "Sujet type 2 : un trail en montagne",
  duree: 30,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 1,
  consignes: "Les exercices sont indépendants. Toute réponse doit être justifiée, sauf indication contraire. Une démarche, même inachevée, est prise en compte.",
  exercices: [
    {
      titre: "Le parcours", points: 4,
      notions: ["Mouvement et vitesse", "Poids et masse", "Énergie cinétique et énergie potentielle"],
      enonce: R`Lina participe à un trail de $12\ \mathrm{km}$. Avec son équipement, sa masse est de $60\ \mathrm{kg}$. Voici le profil du parcours.

${profil}

**Donnée :** $g = 9{,}8\ \mathrm{N/kg}$.

**Q1.** Lina termine en $1\ \mathrm{h}\ 30\ \mathrm{min}$. Calculer sa vitesse moyenne en $\mathrm{km/h}$.

**Q2.** Lire l'altitude du départ et celle du sommet. En déduire le dénivelé de la montée.

**Q3.** Calculer le poids de Lina, puis l'énergie potentielle qu'elle gagne pendant la montée, sachant que $E_p = m \times g \times h$.

**Q4.** Une barre énergétique apporte $800\,000\ \mathrm{J}$. Lina affirme : « Une barre suffit largement pour la montée. » On sait que les muscles ne convertissent qu'environ un quart de l'énergie reçue en énergie utile au mouvement. Que penser de son affirmation ?`,
      corrige: R`**Q1.** (0,75 point) $1\ \mathrm{h}\ 30\ \mathrm{min} = 1{,}5\ \mathrm{h}$. $v = \dfrac{12}{1{,}5} = 8\ \mathrm{km/h}$.

**Q2.** (0,75 point) Départ : $900\ \mathrm{m}$ ; sommet : $1\,500\ \mathrm{m}$. Dénivelé : $1\,500 - 900 = 600\ \mathrm{m}$.

**Q3.** (1,25 point) $P = m \times g = 60 \times 9{,}8 = 588\ \mathrm{N}$. $E_p = 60 \times 9{,}8 \times 600 = 352\,800\ \mathrm{J}$.

**Q4.** (1,25 point) Énergie utile fournie par une barre : $\dfrac{800\,000}{4} = 200\,000\ \mathrm{J}$. C'est moins que $352\,800\ \mathrm{J}$ : une barre ne suffit pas, il en faut au moins deux. Le reste de l'énergie est converti en énergie thermique : c'est pourquoi Lina a chaud.`,
    },
    {
      titre: "La chaufferette", points: 2.5,
      notions: ["Transformations chimiques et conservation de la masse", "Constitution de l’atome"],
      enonce: R`Au sommet, Lina réchauffe ses mains avec une chaufferette : un sachet perméable à l'air, qui contient de la poudre de fer. À l'ouverture de l'emballage, le fer réagit avec le dioxygène de l'air et le sachet chauffe. L'équation de la réaction est :

$$\mathrm{4\,Fe + 3\,O_2 \rightarrow 2\,Fe_2O_3}$$

**Q1.** Citer les réactifs et le produit. Justifier qu'il s'agit d'une transformation chimique.

**Q2.** Montrer que l'équation respecte la conservation des atomes.

**Q3.** Avant usage, le sachet pèse $40{,}0\ \mathrm{g}$. Quand il est froid, il pèse $42{,}4\ \mathrm{g}$. Lina s'étonne : « De la masse est apparue ! » Lui répondre.`,
      corrige: R`**Q1.** (0,75 point) Réactifs : le fer et le dioxygène. Produit : l'oxyde de fer $\mathrm{Fe_2O_3}$. Des espèces disparaissent et une nouvelle espèce se forme : c'est une transformation chimique.

**Q2.** (0,75 point) À gauche : 4 atomes de fer et $3 \times 2 = 6$ atomes d'oxygène. À droite : $2 \times 2 = 4$ atomes de fer et $2 \times 3 = 6$ atomes d'oxygène. Les atomes sont conservés.

**Q3.** (1 point) La masse totale se conserve, à condition de compter **tous** les réactifs. Le sachet a fixé du dioxygène venu de l'air : $42{,}4 - 40{,}0 = 2{,}4\ \mathrm{g}$. L'air a perdu exactement cette masse.`,
    },
    {
      titre: "La lampe et la montre", points: 2.5,
      notions: ["Puissance et énergie électriques", "Résistance et loi d’Ohm", "Signaux lumineux et information"],
      enonce: R`**Q1.** La lampe frontale de Lina est alimentée par une batterie de $3{,}7\ \mathrm{V}$ et traversée par un courant de $0{,}30\ \mathrm{A}$. Calculer sa puissance.

**Q2.** La batterie stocke une énergie de $8{,}9\ \mathrm{Wh}$. Pendant combien de temps environ peut-elle alimenter la lampe ? La nuit dure 10 h : que conseiller à Lina ?

**Q3.** Sa montre reçoit les signaux de satellites situés à environ $20\,000\ \mathrm{km}$. Ces signaux se propagent à la vitesse de la lumière, $300\,000\ \mathrm{km/s}$. Calculer la durée de leur trajet.`,
      corrige: R`**Q1.** (0,75 point) $P = U \times I = 3{,}7 \times 0{,}30 = 1{,}1\ \mathrm{W}$.

**Q2.** (1 point) $t = \dfrac{E}{P} = \dfrac{8{,}9}{1{,}1} \approx 8\ \mathrm{h}$. La batterie ne tiendrait pas toute la nuit : il faut emporter une batterie de rechange, ou choisir un éclairage moins puissant.

**Q3.** (0,75 point) $t = \dfrac{d}{v} = \dfrac{20\,000}{300\,000} = 0{,}067\ \mathrm{s}$.`,
    },
  ],
};
