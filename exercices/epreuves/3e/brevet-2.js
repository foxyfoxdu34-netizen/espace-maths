// Épreuve type brevet n° 2 : sujet original, fil rouge « la fête du collège ».
import { schema, blocs } from "../../college-maths.js";
import { brevet } from "./commun.js";
const T = String.raw;

export default brevet(2, [
  [T`Calculer $-3 \times (-4) - 15$.`, T`$12 - 15 = -3$.`],
  [T`Calculer $\dfrac{5}{6} \times \dfrac{9}{10}$. Donner une fraction irréductible.`, T`$\dfrac{45}{60} = \dfrac{3}{4}$.`],
  [T`Écrire $2^3 \times 2^{-5}$ sous la forme d'une seule puissance de $2$, puis sous la forme d'une fraction.`, T`$2^{-2} = \dfrac{1}{4}$.`],
  [T`Factoriser $x^2 - 49$.`, T`$x^2 - 7^2 = (x + 7)(x - 7)$.`],
  [T`Donner les solutions de l'équation $(x - 3)(2x + 8) = 0$.`, T`$x - 3 = 0$ ou $2x + 8 = 0$ : les solutions sont $3$ et $-4$.`],
  [T`Un vêtement coûte $60$ €. Son prix baisse de $30\,\%$. Quel est le nouveau prix ?`, T`$30\,\%$ de $60$ font $18$ : le nouveau prix est $42$ €.`],
  [T`Donner tous les nombres $x$ tels que $x^2 = 36$.`, T`$6$ et $-6$.`],
  [T`Convertir $0{,}35$ m³ en litres.`, T`$0{,}35 \times 1\,000 = 350$ L.`],
  [T`Calculer la moyenne de $8$ ; $12$ ; $13$ et $15$.`, T`$\dfrac{48}{4} = 12$.`],
  [T`Sur la figure, les droites $(MN)$ et $(BC)$ sont parallèles. On donne $AM = 3$, $AB = 9$ et $BC = 12$. Calculer $MN$.${schema({ points: { A: [90, 0], B: [0, 135], C: [200, 135], M: [60, 45], N: [127, 45] }, segments: ["AB", "AC", "BC", "MN"], places: { M: [-14, 0], N: [14, 0] }, alt: "Triangle ABC avec M sur [AB], N sur [AC] et (MN) parallèle à (BC)" })}`, T`$\dfrac{MN}{BC} = \dfrac{AM}{AB} = \dfrac{1}{3}$, donc $MN = 4$.`],
  [T`Une urne contient $3$ boules rouges, $5$ boules bleues et $2$ boules vertes. On tire une boule au hasard. Quelle est la probabilité qu'elle ne soit pas bleue ?`, T`$\dfrac{5}{10} = \dfrac{1}{2}$.`],
  [T`$ABCD$ est un parallélogramme. Citer un vecteur égal à $\overrightarrow{AB}$.`, T`$\overrightarrow{AB} = \overrightarrow{DC}$. L'ordre des lettres compte : $\overrightarrow{CD}$ est faux.`],
], ["Nombres rationnels", "Puissances", "Racine carrée", "Calcul littéral et algébrique", "Proportionnalité", "Statistiques", "Probabilités", "Triangles", "Translations et vecteurs"], [
  {
    titre: "Les sachets de la tombola", points: 3, notions: ["Multiples et diviseurs", "Proportionnalité", "Calcul littéral et algébrique"],
    enonce: T`Pour la fête du collège, les élèves ont reçu $180$ stylos et $252$ porte-clés. Ils veulent préparer des sachets tous identiques, en utilisant tous les objets.

**1.** Peut-on préparer $24$ sachets ? Justifier.

**2. a.** Décomposer $180$ et $252$ en produits de facteurs premiers.

**b.** Quel est le plus grand nombre de sachets que l'on peut préparer ? Que contient alors chaque sachet ?

**3.** Finalement, ils préparent $36$ sachets. Les emballages coûtent $18$ € en tout. Ils veulent gagner au moins $90$ € une fois les emballages payés, en vendant tous les sachets au même prix. Quel est le prix de vente minimal d'un sachet ?`,
    corrige: T`**1.** (0,5 point) $180 \div 24 = 7{,}5$ : $24$ n'est pas un diviseur de $180$. On ne peut pas préparer $24$ sachets identiques en utilisant tous les stylos.

**2. a.** (0,75 point) $180 = 2^2 \times 3^2 \times 5$ et $252 = 2^2 \times 3^2 \times 7$.

**b.** (1 point) Le nombre de sachets doit diviser $180$ et $252$. Les facteurs communs aux deux décompositions sont $2^2 \times 3^2 = 36$ : c'est le plus grand diviseur commun. On peut préparer $36$ sachets au maximum. Chacun contient $180 \div 36 = 5$ stylos et $252 \div 36 = 7$ porte-clés.

**3.** (0,75 point) Soit $x$ le prix d'un sachet, en euros. On veut $36x - 18 \geqslant 90$, donc $36x \geqslant 108$ et $x \geqslant 3$. Le prix minimal est $3$ €.`,
  },
  {
    titre: "La machine à nombres", points: 3, notions: ["La pensée informatique", "Calcul littéral et algébrique"],
    enonce: T`Un stand propose un jeu sur ordinateur. Voici le programme.
${blocs([0, "debut", "quand le drapeau vert est cliqué"], [0, "capteur", "demander « Choisis un nombre » et attendre"], [0, "var", "mettre x à réponse"], [0, "var", "mettre résultat à x + 3"], [0, "var", "mettre résultat à résultat * résultat"], [0, "var", "mettre résultat à résultat - 9"], [0, "dire", "dire résultat"])}
**1.** Vérifier que le programme affiche $16$ quand on choisit le nombre $2$. Que se passe-t-il quand on choisit $-5$ ?

**2.** On note $x$ le nombre choisi. Montrer que le programme affiche $x^2 + 6x$.

**3.** Un élève gagne un lot si le programme affiche $0$. Quels nombres peut-il choisir ?

**4.** Lina affirme : « Si je choisis un nombre entier pair, le programme affiche toujours un multiple de $4$. » A-t-elle raison ? Justifier.`,
    corrige: T`**1.** (0,75 point) Avec $2$ : $2 + 3 = 5$, puis $5 \times 5 = 25$, puis $25 - 9 = 16$. Avec $-5$ : $-5 + 3 = -2$, puis $(-2) \times (-2) = 4$, puis $4 - 9 = -5$. Le programme affiche $-5$, le nombre de départ.

**2.** (0,75 point) Le programme calcule $(x + 3)^2 - 9 = x^2 + 6x + 9 - 9 = x^2 + 6x$.

**3.** (0,75 point) On résout $x^2 + 6x = 0$, soit $x(x + 6) = 0$. Un produit est nul quand l'un de ses facteurs est nul : $x = 0$ ou $x = -6$. L'élève peut choisir $0$ ou $-6$.

**4.** (0,75 point) Un nombre pair s'écrit $x = 2n$, où $n$ est un entier. Alors $x^2 + 6x = 4n^2 + 12n = 4(n^2 + 3n)$. Comme $n^2 + 3n$ est entier, le résultat est un multiple de $4$ : Lina a raison.`,
  },
  {
    titre: "Le drapeau de la fête", points: 3, notions: ["Triangles", "Translations et vecteurs"],
    enonce: T`Les élèves dessinent un drapeau à partir d'un triangle $ABC$ tel que $AB = 60$ cm, $AC = 80$ cm et $BC = 100$ cm. Ils construisent ensuite le point $D$, image du point $C$ par la translation de vecteur $\overrightarrow{AB}$.

**1.** Démontrer que le triangle $ABC$ est rectangle en $A$.

**2.** Calculer la mesure de l'angle $\widehat{ABC}$, arrondie au degré.

**3.** Faire une figure à l'échelle $\dfrac{1}{10}$, puis justifier que le quadrilatère $ABDC$ est un rectangle.

**4.** Recopier et compléter : $\overrightarrow{CA} + \overrightarrow{AB} = \dots$ et $\overrightarrow{AB} + \overrightarrow{AC} = \dots$

**5.** Le tissu coûte $12$ € le mètre carré. Les élèves veulent fabriquer $15$ drapeaux $ABDC$. Quel est le prix du tissu, sans compter les chutes ?`,
    corrige: T`**1.** (0,75 point) Le plus grand côté est $[BC]$. $BC^2 = 100^2 = 10\,000$ et $AB^2 + AC^2 = 3\,600 + 6\,400 = 10\,000$. Les deux résultats sont égaux : d'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.

**2.** (0,5 point) Dans $ABC$ rectangle en $A$, $\cos \widehat{ABC} = \dfrac{AB}{BC} = \dfrac{60}{100} = 0{,}6$. Donc $\widehat{ABC} \approx 53$°.

**3.** (0,75 point) Sur la figure, $AB = 6$ cm, $AC = 8$ cm et $BC = 10$ cm. Le point $D$ est l'image de $C$ par la translation de vecteur $\overrightarrow{AB}$, donc $\overrightarrow{CD} = \overrightarrow{AB}$ et $ABDC$ est un parallélogramme. Il a un angle droit en $A$ : c'est un rectangle.

**4.** (0,5 point) D'après la relation de Chasles, $\overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$. Comme $\overrightarrow{AC} = \overrightarrow{BD}$, on a $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BD} = \overrightarrow{AD}$.

**5.** (0,5 point) L'aire d'un drapeau est $0{,}6 \times 0{,}8 = 0{,}48$ m². Pour $15$ drapeaux : $15 \times 0{,}48 = 7{,}2$ m². Le prix est $7{,}2 \times 12 = 86{,}40$ €.`,
  },
  {
    titre: "Le stand des jetons", points: 3, notions: ["Probabilités", "Multiples et diviseurs", "Statistiques"],
    enonce: T`Un sac contient $40$ jetons numérotés de $1$ à $40$, impossibles à distinguer au toucher. Un joueur tire un jeton au hasard, puis le remet dans le sac. On considère les évènements :

- $T$ : « le numéro est un multiple de $3$ » ;
- $C$ : « le numéro est un multiple de $5$ ».

**1.** Montrer que la probabilité de $T$ est $\dfrac{13}{40}$, puis calculer la probabilité de $C$.

**2.** Quels numéros sont à la fois multiples de $3$ et de $5$ ?

**3.** Le joueur gagne si le numéro est un multiple de $3$ ou un multiple de $5$. Montrer que la probabilité de gagner est $0{,}475$.

**4.** La partie coûte $2$ € et le gagnant reçoit un lot qui vaut $3$ €. On attend $200$ parties. Quel bénéfice les organisateurs peuvent-ils espérer ?

**5.** À la fin de la fête, il y a eu $104$ gagnants sur $200$ parties. Un organisateur pense que quelqu'un a triché. Donner un argument pour le rassurer.`,
    corrige: T`**1.** (0,75 point) Les $40$ issues sont équiprobables. $40 = 3 \times 13 + 1$ : il y a $13$ multiples de $3$, donc $P(T) = \dfrac{13}{40}$. $40 = 5 \times 8$ : il y a $8$ multiples de $5$, donc $P(C) = \dfrac{8}{40} = \dfrac{1}{5}$.

**2.** (0,5 point) Ce sont les multiples de $15$ : $15$ et $30$.

**3.** (0,75 point) Il y a $13 + 8 - 2 = 19$ numéros gagnants, car $15$ et $30$ sont comptés deux fois. La probabilité est $\dfrac{19}{40} = 0{,}475$.

**4.** (0,5 point) On peut s'attendre à environ $200 \times 0{,}475 = 95$ gagnants. Recette : $200 \times 2 = 400$ €. Lots : $95 \times 3 = 285$ €. Le bénéfice espéré est d'environ $115$ €.

**5.** (0,5 point) La fréquence observée est $\dfrac{104}{200} = 0{,}52$, assez proche de $0{,}475$. Sur $200$ parties, la fréquence peut s'écarter un peu de la probabilité à cause du hasard. Cet écart ne prouve donc pas qu'il y a eu une tricherie.`,
  },
]);
