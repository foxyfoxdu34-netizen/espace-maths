// Épreuve type brevet n° 1 : sujet original, fil rouge « un week-end en montagne ».
import { repere, schema, boites, tableau, COULEURS } from "../../college-maths.js";
import { brevet } from "./commun.js";
const T = String.raw;

export default brevet(1, [
  [T`Calculer $\dfrac{3}{4} + \dfrac{1}{6}$.`, T`$\dfrac{9}{12} + \dfrac{2}{12} = \dfrac{11}{12}$.`],
  [T`Donner l'écriture scientifique de $0{,}00047$.`, T`$4{,}7 \times 10^{-4}$.`],
  [T`Décomposer $84$ en produit de facteurs premiers.`, T`$84 = 2^2 \times 3 \times 7$.`],
  [T`Développer et réduire $(x + 5)^2$.`, T`$x^2 + 10x + 25$.`],
  [T`Résoudre l'équation $4x - 7 = 9$.`, T`$4x = 16$, donc $x = 4$.`],
  [T`Calculer $15\,\%$ de $80$ €.`, T`$10\,\%$ de $80$ font $8$ et $5\,\%$ font $4$ : le résultat est $12$ €.`],
  [T`Soit $f$ la fonction définie par $f(x) = 3x - 2$. Quelle est l'image de $-4$ par $f$ ?`, T`$f(-4) = 3 \times (-4) - 2 = -14$.`],
  [T`Quelle est la médiane de la série $7$ ; $12$ ; $9$ ; $15$ ; $8$ ?`, T`On range : $7$ ; $8$ ; $9$ ; $12$ ; $15$. La médiane est $9$.`],
  [T`On lance un dé équilibré à six faces. Quelle est la probabilité d'obtenir un multiple de $3$ ?`, T`Les issues favorables sont $3$ et $6$ : la probabilité est $\dfrac{2}{6} = \dfrac{1}{3}$.`],
  [T`Un triangle est rectangle. Les côtés de l'angle droit mesurent $6$ cm et $8$ cm. Quelle est la longueur de l'hypoténuse ?`, T`$6^2 + 8^2 = 100$, donc l'hypoténuse mesure $10$ cm.`],
  [T`Convertir $2{,}5$ h en minutes.`, T`$2{,}5 \times 60 = 150$ min.`],
  [T`La droite ci-dessous représente une fonction affine $g$. Lire l'antécédent de $5$ par $g$.${repere({ x: [-2, 5], y: [-1, 7], ux: 34, uy: 26, courbes: [{ f: (x) => 2 * x - 1, couleur: COULEURS.bleu, nom: "", en: 2 }], alt: "Droite qui passe par les points de coordonnées (0 ; -1) et (3 ; 5)" })}`, T`Le point de la droite d'ordonnée $5$ a pour abscisse $3$ : l'antécédent de $5$ est $3$.`],
], undefined, [
  {
    titre: "Le téléphérique", points: 3, notions: ["Triangles", "Proportionnalité"],
    enonce: T`Un téléphérique relie la station $A$ au refuge $C$. Son câble est représenté par le segment $[AC]$. Le point $B$ est à la verticale de $C$ et à la même altitude que $A$. On donne $AB = 1\,200$ m et $BC = 350$ m.

Un pylône vertical $[DE]$ soutient le câble au point $D$. Le point $E$ appartient à $[AB]$ et $AE = 480$ m.
${schema({ points: { A: [0, 150], B: [340, 150], C: [340, 40], E: [136, 150], D: [136, 106] }, segments: ["AB", "BC", "AC", "DE"], droits: [["A", "B", "C"], ["D", "E", "B"]], places: { E: [0, 16], D: [-6, -10] }, alt: "Triangle ABC rectangle en B, avec D sur [AC], E sur [AB] et (DE) perpendiculaire à (AB)" })}
*La figure n'est pas à l'échelle.*

**1.** Montrer que le câble $[AC]$ mesure $1\,250$ m.

**2.** Calculer la mesure de l'angle $\widehat{BAC}$ que fait le câble avec l'horizontale. Arrondir au degré.

**3.** Justifier que les droites $(DE)$ et $(BC)$ sont parallèles, puis calculer la hauteur $DE$ du pylône.

**4.** La cabine avance à $5$ m/s. Quelle est la durée du trajet de $A$ à $C$, en minutes et secondes ?`,
    corrige: T`**1.** (0,75 point) Le triangle $ABC$ est rectangle en $B$. D'après le théorème de Pythagore, $AC^2 = AB^2 + BC^2 = 1\,200^2 + 350^2 = 1\,440\,000 + 122\,500 = 1\,562\,500$. Donc $AC = \sqrt{1\,562\,500} = 1\,250$ m.

**2.** (0,75 point) Dans le triangle $ABC$ rectangle en $B$, $\tan \widehat{BAC} = \dfrac{BC}{AB} = \dfrac{350}{1\,200}$. À la calculatrice, $\widehat{BAC} \approx 16$°.

**3.** (1 point) Les droites $(DE)$ et $(BC)$ sont toutes les deux verticales, donc perpendiculaires à $(AB)$ : elles sont parallèles. Les points $A$, $E$, $B$ et $A$, $D$, $C$ sont alignés dans cet ordre. D'après le théorème de Thalès, $\dfrac{AE}{AB} = \dfrac{DE}{BC}$, donc $DE = \dfrac{480 \times 350}{1\,200} = 140$ m.

**4.** (0,5 point) $1\,250 \div 5 = 250$ s. Or $250 = 4 \times 60 + 10$ : le trajet dure $4$ min $10$ s.`,
  },
  {
    titre: "Choisir son forfait", points: 3, notions: ["Fonctions", "Calcul littéral et algébrique", "Proportionnalité"],
    enonce: T`Le téléphérique propose trois tarifs pour la saison :

- tarif A : $8$ € par trajet ;
- tarif B : une carte à $30$ €, puis $3$ € par trajet ;
- tarif C : $75$ € pour un nombre de trajets illimité.

On note $x$ le nombre de trajets.

**1.** Combien paie-t-on pour $4$ trajets avec chacun des trois tarifs ?

**2.** Exprimer en fonction de $x$ le prix $f(x)$ avec le tarif A et le prix $g(x)$ avec le tarif B. L'une de ces fonctions est-elle linéaire ?

**3.** Résoudre l'équation $f(x) = g(x)$. Que signifie la solution pour un client ?

**4.** Les trois tarifs sont représentés ci-dessous. Associer chaque droite à son tarif, puis indiquer le tarif le plus avantageux selon le nombre de trajets.
${repere({ x: [0, 20], y: [0, 120], ux: 21, uy: 2.1, px: 2, py: 20, courbes: [{ f: (x) => 8 * x, couleur: COULEURS.bleu, nom: "d1", en: 13, decal: [-22, -4] }, { f: (x) => 30 + 3 * x, couleur: COULEURS.rouge, nom: "d2", en: 18.4 }, { f: () => 75, couleur: COULEURS.vert, nom: "d3", en: 3 }], noms: ["trajets", "prix (€)"], alt: "Trois droites d1, d2 et d3 qui représentent les prix en fonction du nombre de trajets" })}`,
    corrige: T`**1.** (0,75 point) Tarif A : $4 \times 8 = 32$ €. Tarif B : $30 + 4 \times 3 = 42$ €. Tarif C : $75$ €.

**2.** (0,75 point) $f(x) = 8x$ et $g(x) = 30 + 3x$. La fonction $f$ est linéaire, car le prix est proportionnel au nombre de trajets. La fonction $g$ est affine, mais elle n'est pas linéaire.

**3.** (0,75 point) $8x = 30 + 3x$, donc $5x = 30$ et $x = 6$. Pour $6$ trajets, les tarifs A et B coûtent le même prix : $48$ €.

**4.** (0,75 point) $d_1$ passe par l'origine : c'est le tarif A. $d_2$ coupe l'axe vertical à $30$ : c'est le tarif B. $d_3$ est horizontale : c'est le tarif C.

Les tarifs B et C sont égaux quand $30 + 3x = 75$, soit $x = 15$. Le tarif A est le plus avantageux pour moins de $6$ trajets, le tarif B entre $6$ et $15$ trajets, et le tarif C pour plus de $15$ trajets. Pour $6$ et $15$ trajets, deux tarifs sont à égalité.`,
  },
  {
    titre: "Les randonneurs du refuge", points: 3, notions: ["Statistiques", "Probabilités"],
    enonce: T`Le gardien du refuge a interrogé les $30$ personnes arrivées samedi sur la distance qu'elles ont parcourue.
${tableau(["Distance (en km)", "$3$", "$4$", "$5$", "$6$", "$7$"], ["Nombre de personnes", "$4$", "$7$", "$8$", "$6$", "$5$"])}
**1.** Calculer la distance moyenne parcourue samedi. Arrondir au dixième.

**2.** Déterminer la médiane et les quartiles de cette série.

**3.** Le diagramme ci-dessous résume les distances parcourues dimanche. Comparer les deux journées à l'aide de deux arguments.
${boites({ a: 2, b: 12, pas: 1, series: [{ nom: "Dimanche", v: [3, 5, 7, 8, 11] }] })}
**4.** Parmi les $30$ personnes de samedi, $12$ ont des bâtons, $10$ ont une carte et $5$ ont les deux. On interroge une de ces personnes au hasard. Quelle est la probabilité qu'elle ait des bâtons ou une carte ?`,
    corrige: T`**1.** (0,75 point) $\dfrac{4 \times 3 + 7 \times 4 + 8 \times 5 + 6 \times 6 + 5 \times 7}{30} = \dfrac{151}{30} \approx 5{,}0$ km.

**2.** (1 point) L'effectif total est $30$. La médiane est entre la 15e et la 16e valeur. Les effectifs cumulés sont $4$, $11$, $19$, $25$ et $30$ : ces deux valeurs sont égales à $5$, donc la médiane est $5$ km.

$\dfrac{30}{4} = 7{,}5$ : le premier quartile est la 8e valeur, soit $4$ km. $\dfrac{3 \times 30}{4} = 22{,}5$ : le troisième quartile est la 23e valeur, soit $6$ km.

**3.** (0,5 point) La médiane est plus grande dimanche ($7$ km contre $5$ km) : les distances sont en général plus longues. L'étendue est aussi plus grande dimanche ($11 - 3 = 8$ km contre $7 - 3 = 4$ km) : les distances sont plus dispersées.

**4.** (0,75 point) On ajoute les deux groupes et on retire les personnes comptées deux fois : $12 + 10 - 5 = 17$. La probabilité est $\dfrac{17}{30}$. On peut aussi écrire $\dfrac{12}{30} + \dfrac{10}{30} - \dfrac{5}{30} = \dfrac{17}{30}$.`,
  },
  {
    titre: "La réserve d'eau", points: 3, notions: ["Représentation de l’espace", "Proportionnalité"],
    enonce: T`La citerne du refuge est formée d'un cylindre de rayon $0{,}6$ m et de hauteur $1{,}5$ m, posé sur une demi-boule de même rayon.

*Rappels : volume d'un cylindre $\pi r^2 h$ ; volume d'une boule $\dfrac{4}{3}\pi r^3$ ; $1$ m³ $= 1\,000$ L.*

**1.** Montrer que le volume de la citerne est d'environ $2{,}149$ m³.

**2.** Le refuge accueille $25$ personnes par jour. Chaque personne utilise en moyenne $12$ L d'eau. Combien de jours entiers peut-on tenir avec la citerne pleine ?

**3.** Ce matin, la citerne n'est remplie qu'à $80\,\%$. Pour économiser l'eau, le gardien demande à chacun de réduire sa consommation de $20\,\%$. Le refuge peut-il tenir $7$ jours ?

**4.** Une source remplit la citerne avec un débit de $15$ L par minute. Combien de temps faut-il pour remplir la citerne vide ? Donner la réponse en heures et minutes, arrondie à la minute.`,
    corrige: T`**1.** (1 point) Cylindre : $\pi \times 0{,}6^2 \times 1{,}5 = 0{,}54\pi$ m³. Demi-boule : $\dfrac{1}{2} \times \dfrac{4}{3}\pi \times 0{,}6^3 = 0{,}144\pi$ m³. Total : $0{,}684\pi \approx 2{,}149$ m³.

**2.** (0,5 point) La citerne contient environ $2\,149$ L. La consommation est de $25 \times 12 = 300$ L par jour. $2\,149 \div 300 \approx 7{,}2$ : on peut tenir $7$ jours entiers.

**3.** (1 point) Volume disponible : $0{,}8 \times 2\,149 \approx 1\,719$ L. Consommation réduite : $0{,}8 \times 300 = 240$ L par jour. $1\,719 \div 240 \approx 7{,}2$ : oui, le refuge peut tenir $7$ jours. Ce n'est pas un hasard : les deux quantités sont multipliées par le même nombre, $0{,}8$, donc le quotient ne change pas.

**4.** (0,5 point) $2\,149 \div 15 \approx 143$ min, soit $2$ h $23$ min.`,
  },
]);
