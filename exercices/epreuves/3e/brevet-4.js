// Épreuve type brevet n° 4 : sujet original, fil rouge « le nouveau stade ».
import { schema, blocs, tableau, svg, ligne, texte, COULEURS } from "../../college-maths.js";
import { brevet } from "./commun.js";
const T = String.raw;

const escalier = svg(300, 170, Array.from({ length: 6 }, (_, i) => ligne(30 + 40 * i, 140 - 20 * i, 70 + 40 * i, 140 - 20 * i, COULEURS.bleu, 2.5) + ligne(70 + 40 * i, 140 - 20 * i, 70 + 40 * i, 120 - 20 * i, COULEURS.bleu, 2.5)).join("") + texte(20, 145, "A") + texte(284, 18, "B"), "Escalier de six marches, du point A en bas à gauche au point B en haut à droite");
const jardin = svg(230, 220, `<rect x="25" y="15" width="180" height="180" fill="#efe6d3" stroke="#555"/><rect x="60" y="50" width="110" height="110" fill="#cfe5c6" stroke="#555"/>` + texte(115, 110, "pelouse") + texte(115, 154, "x") + texte(42, 110, "2 m") + texte(115, 36, "allée"), "Pelouse carrée de côté x entourée d'une allée de largeur 2 mètres");

export default brevet(4, [
  [T`Calculer $\dfrac{1}{2} + \dfrac{1}{3} \times \dfrac{3}{4}$.`, T`La multiplication est prioritaire : $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$.`],
  [T`Calculer $\sqrt{81} + \sqrt{16}$.`, T`$9 + 4 = 13$.`],
  [T`Quel est le plus petit nombre entier non nul qui est à la fois multiple de $8$ et de $12$ ?`, T`$24$.`],
  [T`Développer et réduire $(3x - 2)^2$.`, T`$9x^2 - 12x + 4$.`],
  [T`Résoudre l'équation $5x + 3 = 2x - 9$.`, T`$3x = -12$, donc $x = -4$.`],
  [T`Dans un groupe de $48$ élèves, $12$ font du tennis. Quel pourcentage du groupe cela représente-t-il ?`, T`$\dfrac{12}{48} = \dfrac{1}{4} = 25\,\%$.`],
  [T`Calculer $x^2 - 3x$ pour $x = -2$.`, T`$(-2)^2 - 3 \times (-2) = 4 + 6 = 10$.`],
  [T`Sur une carte à l'échelle $\dfrac{1}{25\,000}$, deux villages sont séparés de $4$ cm. Quelle est la distance réelle, en km ?`, T`$4 \times 25\,000 = 100\,000$ cm $= 1$ km.`],
  [T`Voici le nombre de buts marqués par match. Quelle est la médiane ?${tableau(["Buts", "$1$", "$2$", "$3$"], ["Nombre de matchs", "$2$", "$5$", "$3$"])}`, T`Il y a $10$ matchs. La 5e et la 6e valeur sont égales à $2$ : la médiane est $2$.`],
  [T`Un triangle isocèle a un angle au sommet principal de $40$°. Combien mesurent les deux autres angles ?`, T`$(180 - 40) \div 2 = 70$° chacun.`],
  [T`Quel nombre ce programme affiche-t-il ?${blocs([0, "var", "mettre n à 5"], [0, "boucle", "répéter 3 fois"], [1, "var", "mettre n à n * 2"], [0, "dire", "dire n"])}`, T`$5 \to 10 \to 20 \to 40$ : il affiche $40$.`],
  [T`On lance deux fois une pièce équilibrée. Quelle est la probabilité d'obtenir deux fois « pile » ?`, T`Il y a $4$ issues équiprobables (PP, PF, FP, FF) : la probabilité est $\dfrac{1}{4}$.`],
], ["Nombres rationnels", "Racine carrée", "Multiples et diviseurs", "Calcul littéral et algébrique", "Proportionnalité", "Statistiques", "Probabilités", "Triangles", "La pensée informatique"], [
  {
    titre: "L'escalier des tribunes", points: 3, notions: ["La pensée informatique", "Triangles", "Proportionnalité"],
    enonce: T`Une architecte dessine l'escalier d'une tribune avec le programme ci-dessous. Un pas du programme représente $1$ cm dans la réalité. Au départ, le lutin est au point $A$, orienté vers la droite.
${blocs([0, "debut", "quand le drapeau vert est cliqué"], [0, "stylo", "stylo en position d'écriture"], [0, "boucle", "répéter 6 fois"], [1, "mvt", "avancer de 30 pas"], [1, "mvt", "tourner à gauche de 90 degrés"], [1, "mvt", "avancer de 17 pas"], [1, "mvt", "tourner à droite de 90 degrés"])}${escalier}
**1.** Combien de marches l'escalier compte-t-il ? Quelle est la hauteur totale entre $A$ et $B$ ?

**2.** Une règle dit qu'un escalier est confortable si $60 \leqslant 2h + p \leqslant 64$, où $h$ est la hauteur et $p$ la profondeur d'une marche, en cm. Cet escalier est-il confortable ?

**3.** On veut fixer une rampe droite de $A$ à $B$. Calculer sa longueur, arrondie au cm, et l'angle qu'elle fait avec l'horizontale, arrondi au degré.

**4.** Pour les fauteuils roulants, on construit aussi un plan incliné qui monte à la même hauteur. Sa pente doit être de $5\,\%$ : on monte de $5$ cm quand on avance de $100$ cm à l'horizontale. Quelle distance horizontale faut-il prévoir, en mètres ?`,
    corrige: T`**1.** (0,5 point) La boucle est répétée $6$ fois : il y a $6$ marches. La hauteur totale est $6 \times 17 = 102$ cm.

**2.** (0,5 point) $2 \times 17 + 30 = 64$. Ce nombre est compris entre $60$ et $64$ : l'escalier est confortable, de justesse.

**3.** (1,25 point) La distance horizontale est $6 \times 30 = 180$ cm et la distance verticale $102$ cm. Elles forment un angle droit. D'après le théorème de Pythagore, $AB^2 = 180^2 + 102^2 = 32\,400 + 10\,404 = 42\,804$, donc $AB \approx 207$ cm. L'angle avec l'horizontale vérifie $\tan \alpha = \dfrac{102}{180}$, donc $\alpha \approx 30$°.

**4.** (0,75 point) La hauteur est proportionnelle à la distance horizontale. Pour monter de $102$ cm, il faut $\dfrac{102 \times 100}{5} = 2\,040$ cm, soit $20{,}4$ m.`,
  },
  {
    titre: "L'allée autour de la pelouse", points: 3, notions: ["Calcul littéral et algébrique", "Fonctions"],
    enonce: T`Devant le stade, on aménage une pelouse carrée de côté $x$ mètres, entourée d'une allée de $2$ m de large.
${jardin}
**1.** Dans cette question, $x = 10$. Montrer que l'aire de l'allée est $96$ m².

**2.** Expliquer pourquoi, dans le cas général, l'aire de l'allée est $(x + 4)^2 - x^2$.

**3.** Montrer que cette aire est égale à $8x + 16$ :

**a.** en développant $(x+4)^2$ ;

**b.** en factorisant $(x + 4)^2 - x^2$.

**4.** La ville a de quoi couvrir $150$ m² d'allée. Quelle est la plus grande valeur possible de $x$ ?

**5.** Pour quelle valeur de $x$ l'aire de la pelouse est-elle égale au quart de l'aire du grand carré ?`,
    corrige: T`**1.** (0,5 point) Le grand carré a pour côté $10 + 2 + 2 = 14$ m. L'aire de l'allée est $14^2 - 10^2 = 196 - 100 = 96$ m².

**2.** (0,5 point) L'allée ajoute $2$ m de chaque côté : le grand carré a pour côté $x + 4$ et pour aire $(x + 4)^2$. On retire l'aire $x^2$ de la pelouse.

**3. a.** (0,5 point) $(x + 4)^2 - x^2 = x^2 + 8x + 16 - x^2 = 8x + 16$.

**b.** (0,5 point) $(x + 4)^2 - x^2 = (x + 4 + x)(x + 4 - x) = (2x + 4) \times 4 = 8x + 16$.

**4.** (0,5 point) On résout $8x + 16 \leqslant 150$, donc $8x \leqslant 134$ et $x \leqslant 16{,}75$. La plus grande valeur possible est $16{,}75$ m.

**5.** (0,5 point) On veut $\dfrac{x^2}{(x+4)^2} = \dfrac{1}{4}$, avec $x > 0$. Alors $\left(\dfrac{x}{x+4}\right)^2 = \dfrac{1}{4}$ et, comme tout est positif, $\dfrac{x}{x+4} = \dfrac{1}{2}$. Donc $2x = x + 4$ et $x = 4$. On vérifie : $\dfrac{16}{64} = \dfrac{1}{4}$.`,
  },
  {
    titre: "Le ballon sur l'eau", points: 3, notions: ["Représentation de l’espace", "Triangles", "Proportionnalité"],
    enonce: T`Un ballon est assimilé à une sphère de centre $O$ et de rayon $13$ cm.

*Rappels : volume d'une boule $\dfrac{4}{3}\pi r^3$ ; périmètre d'un cercle $2\pi r$.*

**1.** Calculer le volume du ballon, arrondi au cm³.

**2.** On range le ballon dans une boîte cubique dont il touche toutes les faces. Quel pourcentage du volume de la boîte occupe-t-il ? Arrondir à l'unité.

**3.** Le ballon tombe dans un bassin et flotte. La surface de l'eau est un plan situé à $5$ cm du centre $O$.
${schema({ points: { O: [120, 105], H: [120, 145], M: [216, 145] }, segments: ["OH", "HM", "OM"], droits: [["O", "H", "M"]], cercles: [["O", 104]], places: { O: [-12, 0], H: [-12, 8], M: [16, 10] }, alt: "Coupe du ballon : cercle de centre O, plan de l'eau représenté par la droite (HM), triangle OHM rectangle en H" })}
**a.** Quelle est la nature de la section de la sphère par la surface de l'eau ?

**b.** Calculer le rayon $HM$ de cette section.

**c.** Le ballon est couvert de peinture fraîche et laisse une trace sur l'eau, le long de cette section. Quelle est la longueur de cette trace, arrondie au cm ?`,
    corrige: T`**1.** (0,75 point) $\dfrac{4}{3} \times \pi \times 13^3 \approx 9\,203$ cm³.

**2.** (0,75 point) L'arête de la boîte est égale au diamètre, $26$ cm. Son volume est $26^3 = 17\,576$ cm³. $\dfrac{9\,203}{17\,576} \approx 0{,}52$ : le ballon occupe environ $52\,\%$ de la boîte.

**3. a.** (0,25 point) La section d'une sphère par un plan est un cercle.

**b.** (0,75 point) Le triangle $OHM$ est rectangle en $H$, avec $OH = 5$ cm et $OM = 13$ cm. D'après le théorème de Pythagore, $HM^2 = 13^2 - 5^2 = 169 - 25 = 144$, donc $HM = 12$ cm.

**c.** (0,5 point) $2 \times \pi \times 12 \approx 75$ cm.`,
  },
  {
    titre: "Sur la piste", points: 3, notions: ["Proportionnalité", "Multiples et diviseurs"],
    enonce: T`Inès et Malo préparent une course de $10$ km.

**1.** Inès court les $10$ km en $48$ minutes. Quelle est sa vitesse moyenne, en km/h ?

**2.** Malo veut finir en $48$ minutes lui aussi. Il court les $6$ premiers kilomètres à $12$ km/h. À quelle vitesse moyenne doit-il courir les $4$ derniers kilomètres ? Arrondir au dixième.

**3.** Un autre jour, ils tournent sur une piste de $400$ m. Ils partent ensemble de la ligne de départ. Inès fait un tour en $96$ secondes et Malo en $108$ secondes, à vitesse constante.

**a.** Décomposer $96$ et $108$ en produits de facteurs premiers.

**b.** Au bout de combien de temps passent-ils ensemble sur la ligne de départ pour la première fois ? Donner la réponse en minutes et secondes.

**c.** Quelle distance Inès a-t-elle alors parcourue de plus que Malo ?`,
    corrige: T`**1.** (0,5 point) $48$ min $= 0{,}8$ h. La vitesse moyenne est $10 \div 0{,}8 = 12{,}5$ km/h.

**2.** (0,75 point) Pour les $6$ premiers kilomètres, il met $6 \div 12 = 0{,}5$ h, soit $30$ min. Il lui reste $18$ min, soit $0{,}3$ h, pour $4$ km. Sa vitesse doit être $4 \div 0{,}3 \approx 13{,}3$ km/h.

**3. a.** (0,5 point) $96 = 2^5 \times 3$ et $108 = 2^2 \times 3^3$.

**b.** (0,75 point) Le temps cherché, en secondes, est le plus petit multiple commun à $96$ et $108$. Il doit contenir $2^5$ et $3^3$ : c'est $2^5 \times 3^3 = 864$ s. Or $864 = 14 \times 60 + 24$ : ils passent ensemble au bout de $14$ min $24$ s.

**c.** (0,5 point) Inès a fait $864 \div 96 = 9$ tours et Malo $864 \div 108 = 8$ tours. Elle a parcouru un tour de plus, soit $400$ m.`,
  },
]);
