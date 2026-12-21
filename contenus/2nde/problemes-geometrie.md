# Cours

## 1. Projeté orthogonal d'un point sur une droite

**Définition.** Soit $\Delta$ une droite et $M$ un point. Le **projeté orthogonal** de $M$ sur $\Delta$ est le point $H$ d'intersection de $\Delta$ avec la perpendiculaire à $\Delta$ passant par $M$. Si $M \in \Delta$, alors $H = M$.

**Théorème.** Le projeté orthogonal $H$ du point $M$ sur la droite $\Delta$ est le point de $\Delta$ le plus proche de $M$ : pour tout point $N$ de $\Delta$ distinct de $H$, $MN > MH$.

*Démonstration.* Si $M \in \Delta$, alors $MH = 0$ et $MN > 0$ pour $N \neq H$. Sinon, soit $N$ un point de $\Delta$ distinct de $H$. Le triangle $MHN$ est rectangle en $H$, donc d'après le théorème de Pythagore :
$$MN^2 = MH^2 + HN^2.$$
Comme $N \neq H$, $HN^2 > 0$, donc $MN^2 > MH^2$, et comme les longueurs sont positives, $MN > MH$.

**Définition.** La longueur $MH$ est la **distance du point $M$ à la droite $\Delta$**.

> **Exemple.** Dans un repère orthonormé, le projeté orthogonal de $M(3\,;-7)$ sur l'axe des abscisses est $H(3\,;0)$ ; la distance de $M$ à cet axe vaut $7$.

## 2. Trigonométrie dans le triangle rectangle

Dans un triangle $ABC$ rectangle en $A$, pour l'angle aigu $\alpha = \widehat{ABC}$ :
$$\cos \alpha = \frac{AB}{BC} = \frac{\text{adjacent}}{\text{hypoténuse}}, \qquad \sin \alpha = \frac{AC}{BC} = \frac{\text{opposé}}{\text{hypoténuse}}, \qquad \tan \alpha = \frac{AC}{AB} = \frac{\sin \alpha}{\cos \alpha}.$$

Pour un angle aigu, $0 < \cos \alpha < 1$ et $0 < \sin \alpha < 1$.

**Propriété.** Pour tout angle aigu $\alpha$ d'un triangle rectangle : $\cos^2(\alpha) + \sin^2(\alpha) = 1$.

*Démonstration.* Avec les notations ci-dessus :
$$\cos^2(\alpha) + \sin^2(\alpha) = \frac{AB^2}{BC^2} + \frac{AC^2}{BC^2} = \frac{AB^2 + AC^2}{BC^2} = \frac{BC^2}{BC^2} = 1,$$
car $AB^2 + AC^2 = BC^2$ par le théorème de Pythagore.

**Valeurs remarquables.**

| $\alpha$ | $30°$ | $45°$ | $60°$ |
|---|---|---|---|
| $\cos \alpha$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ |
| $\sin \alpha$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ |

> **Exemple.** Si $\alpha$ est aigu et $\cos \alpha = 0{,}6$, alors $\sin^2 \alpha = 1 - 0{,}36 = 0{,}64$ et $\sin \alpha = 0{,}8$ (positif).

## 3. Longueurs, aires et volumes

**Aires.** Triangle : $\dfrac{\text{base} \times \text{hauteur}}{2}$ ; parallélogramme : $\text{base} \times \text{hauteur}$ ; trapèze : $\dfrac{(B + b) \times h}{2}$ ; disque : $\pi r^2$.

**Aire d'un triangle avec un angle.** Dans un triangle $ABC$, avec $a = BC$, $b = CA$ et $\widehat{C}$ aigu, la hauteur issue de $A$ vaut $b \sin \widehat{C}$, donc
$$\mathcal{A} = \frac{1}{2}ab\sin \widehat{C}.$$

**Volumes.** Pavé : $L \times \ell \times h$ ; prisme et cylindre : $\mathcal{B} \times h$ ; pyramide et cône : $\dfrac{1}{3}\mathcal{B} \times h$ ; boule : $\dfrac{4}{3}\pi r^3$.

> **Exemple.** Cône de rayon $3$ cm et de hauteur $4$ cm : $V = \dfrac{1}{3} \times \pi \times 3^2 \times 4 = 12\pi \approx 37{,}7$ cm³.

## 4. Configurations du triangle et du cercle

**Médiatrices.** La médiatrice de $[AB]$ est l'ensemble des points équidistants de $A$ et $B$. Les trois médiatrices d'un triangle sont **concourantes** en un point $O$, **centre du cercle circonscrit**.

*Justification.* Si $O$ est sur les médiatrices de $[AB]$ et $[BC]$, alors $OA = OB$ et $OB = OC$, donc $OA = OC$ : $O$ est aussi sur la médiatrice de $[AC]$, et le cercle de centre $O$ de rayon $OA$ passe par $A$, $B$, $C$.

**Hauteurs.** Les trois hauteurs d'un triangle $ABC$ sont concourantes (en l'**orthocentre**).

*Justification.* On trace par chaque sommet la parallèle au côté opposé : on obtient un triangle $A'B'C'$ ($A'$ en face de $A$, etc.). Les quadrilatères $ABCB'$ et $AC'BC$ ont leurs côtés opposés parallèles : ce sont des parallélogrammes, donc $\overrightarrow{B'A} = \overrightarrow{CB} = \overrightarrow{AC'}$ et $A$ est le milieu de $[B'C']$ (de même, $B$ et $C$ sont les milieux des autres côtés). La hauteur issue de $A$ est perpendiculaire à $(BC)$, donc à $(B'C')$, et passe par le milieu $A$ de $[B'C']$ : c'est une médiatrice de $A'B'C'$. Les hauteurs de $ABC$ sont les médiatrices de $A'B'C'$, qui sont concourantes.

**Triangle rectangle et cercle.** Un triangle $ABC$ est rectangle en $C$ si et seulement si $C$ appartient au cercle de diamètre $[AB]$ (privé de $A$ et $B$). Le centre du cercle circonscrit à un triangle rectangle est le **milieu de l'hypoténuse**.

**Quadrilatères.** Parallélogramme : diagonales de même milieu. Rectangle : parallélogramme à diagonales de même longueur. Losange : parallélogramme à diagonales perpendiculaires. Carré : rectangle et losange.

> **Exemple.** $A(-2\,;0)$, $B(4\,;0)$, $C(1\,;3)$ : $CA^2 = 18$, $CB^2 = 18$, $AB^2 = 36 = CA^2 + CB^2$. Le triangle est rectangle (isocèle) en $C$ ; son cercle circonscrit a pour centre le milieu $(1\,;0)$ de $[AB]$ et pour rayon $3$.

## 5. Résoudre un problème avec ou sans repère

On choisit l'outil le plus adapté :

- **sans repère** : propriétés des configurations, Pythagore, Thalès, trigonométrie, aires, vecteurs et relation de Chasles ;
- **avec un repère orthonormé** (souvent placé sur un angle droit de la figure) : distances $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, milieux, colinéarité par le déterminant, réciproque de Pythagore pour un angle droit.

> **Exemple.** Pour montrer qu'un triangle de sommets connus est rectangle, on calcule les carrés des trois longueurs et on vérifie l'égalité de Pythagore.

## 6. Problèmes d'optimisation

Pour optimiser une grandeur (aire, longueur, volume) :

1. choisir une variable $x$ et préciser son intervalle ;
2. exprimer la grandeur comme une fonction $f(x)$ ;
3. chercher le maximum ou le minimum de $f$ (forme canonique, tableau de variations, graphique ou calculatrice) ;
4. conclure dans le contexte.

> **Exemple.** Parmi les rectangles de périmètre $20$, celui d'aire maximale : $f(x) = x(10 - x) = -(x - 5)^2 + 25$, maximal pour $x = 5$ : c'est le carré de côté $5$, d'aire $25$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Trigonométrie de base

$ABC$ est rectangle en $A$ avec $AB = 6$ et $BC = 10$.

1. Calculer $AC$.
2. Calculer $\cos \widehat{ABC}$ et $\sin \widehat{ABC}$, puis vérifier que $\cos^2 + \sin^2 = 1$.
3. Donner une valeur approchée de $\widehat{ABC}$ au dixième de degré.

<details><summary>Corrigé</summary>

1. Pythagore : $AC^2 = 100 - 36 = 64$, donc $AC = 8$.
2. $\cos \widehat{ABC} = \dfrac{6}{10} = 0{,}6$ et $\sin \widehat{ABC} = \dfrac{8}{10} = 0{,}8$. On a bien $0{,}36 + 0{,}64 = 1$.
3. $\widehat{ABC} = \arccos(0{,}6) \approx 53{,}1°$.

</details>

### Exercice 2 · ★☆☆☆☆ — Du cosinus au sinus

$\alpha$ désigne un angle aigu. Calculer $\sin \alpha$ (et $\tan \alpha$) dans chaque cas.

- a) $\cos \alpha = \dfrac{5}{13}$
- b) $\cos \alpha = \dfrac{1}{3}$

<details><summary>Corrigé</summary>

a) $\sin^2 \alpha = 1 - \dfrac{25}{169} = \dfrac{144}{169}$, et $\sin \alpha > 0$, donc $\sin \alpha = \dfrac{12}{13}$ et $\tan \alpha = \dfrac{12}{5}$.

b) $\sin^2 \alpha = 1 - \dfrac{1}{9} = \dfrac{8}{9}$, donc $\sin \alpha = \dfrac{\sqrt{8} }{3} = \dfrac{2\sqrt{2} }{3}$ et $\tan \alpha = \dfrac{2\sqrt{2}/3}{1/3} = 2\sqrt{2}$.

</details>

### Exercice 3 · ★★☆☆☆ — Volumes

Un cylindre, un cône et une boule ont le même rayon $r = 3$ cm ; le cylindre et le cône ont la même hauteur $h = 4$ cm.

1. Calculer les trois volumes en fonction de $\pi$.
2. Calculer la longueur d'une génératrice du cône (distance du sommet à un point du cercle de base).

<details><summary>Corrigé</summary>

1. Cylindre : $\pi \times 9 \times 4 = 36\pi \approx 113{,}1$ cm³. Cône : $\dfrac{1}{3} \times 36\pi = 12\pi \approx 37{,}7$ cm³. Boule : $\dfrac{4}{3}\pi \times 27 = 36\pi \approx 113{,}1$ cm³ (autant que le cylindre).
2. Le sommet, le centre de la base et un point du cercle forment un triangle rectangle de côtés $4$ et $3$ : génératrice $\sqrt{16 + 9} = 5$ cm.

</details>

### Exercice 4 · ★★☆☆☆ — Triangle rectangle et cercle circonscrit

Dans un repère orthonormé, $A(-2\,;0)$, $B(4\,;0)$ et $C(1\,;3)$.

1. Démontrer que le triangle $ABC$ est rectangle.
2. Déterminer le centre et le rayon de son cercle circonscrit.
3. Calculer son aire de deux façons.

<details><summary>Corrigé</summary>

1. $AB^2 = 36$, $AC^2 = 3^2 + 3^2 = 18$, $BC^2 = (-3)^2 + 3^2 = 18$. Comme $AC^2 + BC^2 = 36 = AB^2$, le triangle est rectangle en $C$ (et isocèle).
2. Le centre est le milieu de l'hypoténuse $[AB]$ : $(1\,;0)$ ; le rayon vaut $\dfrac{AB}{2} = 3$.
3. Avec les côtés de l'angle droit : $\dfrac{\sqrt{18} \times \sqrt{18} }{2} = 9$. Avec la base $[AB]$ et la hauteur issue de $C$ (distance de $C$ à l'axe des abscisses, égale à $3$) : $\dfrac{6 \times 3}{2} = 9$.

</details>

### Exercice 5 · ★★☆☆☆ — Projeté orthogonal sur une droite

Dans un repère orthonormé, $\Delta$ est la droite d'équation $y = x$, $M(4\,;0)$ et $H(2\,;2)$.

1. Vérifier que $H \in \Delta$ et que le triangle $OHM$ est rectangle en $H$. Que représente $H$ ?
2. En déduire la distance de $M$ à $\Delta$.
3. Calculer $MN$ pour $N(3\,;3)$ et comparer avec $MH$.

<details><summary>Corrigé</summary>

1. $y_H = x_H = 2$ donc $H \in \Delta$. $OH^2 = 8$, $HM^2 = 2^2 + 2^2 = 8$ et $OM^2 = 16 = OH^2 + HM^2$ : rectangle en $H$. Donc $(MH) \perp \Delta$ et $H$ est le projeté orthogonal de $M$ sur $\Delta$.
2. La distance vaut $MH = \sqrt{8} = 2\sqrt{2} \approx 2{,}83$.
3. $MN = \sqrt{1 + 9} = \sqrt{10} \approx 3{,}16 > 2\sqrt{2}$, conformément au théorème : $H$ est le point de $\Delta$ le plus proche de $M$.

</details>

### Exercice 6 · ★★★☆☆ — Hauteur, aire et longueur

Dans le triangle $ABC$, $AB = 8$, $AC = 5$ et $\widehat{BAC} = 60°$. On note $H$ le projeté orthogonal de $C$ sur $(AB)$.

1. Calculer $AH$ et $CH$.
2. En déduire l'aire de $ABC$, puis la longueur $BC$.

<details><summary>Corrigé</summary>

1. Dans le triangle $ACH$ rectangle en $H$ : $AH = 5\cos 60° = 2{,}5$ et $CH = 5 \sin 60° = \dfrac{5\sqrt{3} }{2}$.
2. Aire : $\dfrac{1}{2} \times 8 \times \dfrac{5\sqrt{3} }{2} = 10\sqrt{3} \approx 17{,}32$. Comme $AH < AB$, $H \in [AB]$ et $HB = 8 - 2{,}5 = 5{,}5$. Dans $CHB$ rectangle en $H$ : $BC^2 = 5{,}5^2 + \dfrac{75}{4} = 30{,}25 + 18{,}75 = 49$, donc $BC = 7$.

</details>

### Exercice 7 · ★★★☆☆ — Distance d'un point à une droite par les aires

Dans un repère orthonormé, $A(0\,;3)$ et $B(4\,;0)$. On note $H$ le projeté orthogonal de $O$ sur $(AB)$.

1. Calculer $AB$ et l'aire du triangle $OAB$.
2. En exprimant cette aire d'une autre façon, en déduire la distance $OH$ de $O$ à la droite $(AB)$.

<details><summary>Corrigé</summary>

1. $AB = \sqrt{16 + 9} = 5$. Le triangle est rectangle en $O$ : aire $\dfrac{3 \times 4}{2} = 6$.
2. Avec la base $[AB]$ et la hauteur $[OH]$ : $\dfrac{AB \times OH}{2} = 6$, donc $OH = \dfrac{12}{5} = 2{,}4$.

</details>

### Exercice 8 · ★★★☆☆ — Nature d'un triangle

On donne $A(1\,;2)$, $B(5\,;4)$ et $C(3\,;8)$.

1. Déterminer la nature du triangle $ABC$.
2. En déduire la mesure de l'angle $\widehat{BAC}$, l'aire du triangle et le centre de son cercle circonscrit.

<details><summary>Corrigé</summary>

1. $AB^2 = 4^2 + 2^2 = 20$, $BC^2 = (-2)^2 + 4^2 = 20$, $AC^2 = 2^2 + 6^2 = 40$. On a $AB = BC$ et $AB^2 + BC^2 = AC^2$ : $ABC$ est **rectangle isocèle en $B$**.
2. Un triangle rectangle isocèle a deux angles aigus égaux de somme $90°$ : $\widehat{BAC} = 45°$. Aire : $\dfrac{AB \times BC}{2} = \dfrac{20}{2} = 10$. Centre du cercle circonscrit : milieu de $[AC]$, soit $(2\,;5)$.

</details>

### Exercice 9 · ★★★★☆ — Rectangle inscrit dans un triangle

Dans un repère orthonormé, $O(0\,;0)$, $A(6\,;0)$, $B(0\,;4)$. Pour $x \in [0\,;6]$, on place $M(x\,;0)$ sur $[OA]$, puis $P$ sur $[AB]$ ayant même abscisse que $M$, et on construit le rectangle $OMPQ$ avec $Q$ sur $[OB]$.

1. Montrer que $MP = 4 - \dfrac{2}{3}x$ (on pourra utiliser Thalès dans le triangle $AOB$).
2. Exprimer l'aire $f(x)$ du rectangle et vérifier que $f(x) = -\dfrac{2}{3}(x - 3)^2 + 6$.
3. En déduire les dimensions du rectangle d'aire maximale.

<details><summary>Corrigé</summary>

1. $(MP) \parallel (OB)$ ; Thalès dans $AOB$ : $\dfrac{MP}{OB} = \dfrac{AM}{AO}$, soit $MP = 4 \times \dfrac{6 - x}{6} = 4 - \dfrac{2}{3}x$.
2. $f(x) = x\left(4 - \dfrac{2}{3}x\right) = 4x - \dfrac{2}{3}x^2$. Et $-\dfrac{2}{3}(x^2 - 6x + 9) + 6 = -\dfrac{2}{3}x^2 + 4x - 6 + 6 = 4x - \dfrac{2}{3}x^2$.
3. Comme $-\dfrac{2}{3}(x - 3)^2 \leq 0$, on a $f(x) \leq 6$, avec égalité pour $x = 3$. Le rectangle d'aire maximale mesure $3$ sur $4 - 2 = 2$, d'aire $6$ (la moitié de l'aire du triangle).

</details>

### Exercice 10 · ★★★★☆ — Point d'une droite le plus proche

Dans un repère orthonormé, $\Delta$ est la droite d'équation $y = 2x$ et $A(5\,;0)$. Pour $t$ réel, on note $M_t(t\,;2t)$ un point de $\Delta$.

1. Montrer que $AM_t^2 = 5t^2 - 10t + 25 = 5(t - 1)^2 + 20$.
2. En déduire le point $H$ de $\Delta$ le plus proche de $A$ et la distance de $A$ à $\Delta$.
3. Vérifier que le triangle $OHA$ est rectangle en $H$. Quel théorème du cours retrouve-t-on ?

<details><summary>Corrigé</summary>

1. $AM_t^2 = (t - 5)^2 + (2t)^2 = t^2 - 10t + 25 + 4t^2 = 5t^2 - 10t + 25$, et $5(t - 1)^2 + 20 = 5t^2 - 10t + 5 + 20$ : c'est bien égal.
2. $AM_t^2 \geq 20$, avec égalité si et seulement si $t = 1$. Le point le plus proche est $H(1\,;2)$ et la distance vaut $\sqrt{20} = 2\sqrt{5} \approx 4{,}47$.
3. $OH^2 = 1 + 4 = 5$, $HA^2 = 16 + 4 = 20$, $OA^2 = 25 = OH^2 + HA^2$ : rectangle en $H$. Le point le plus proche est bien le projeté orthogonal de $A$ sur $\Delta$.

</details>

### Exercice 11 · ★★★★☆ — Hauteur d'un arbre

D'un point $P$ au sol, on voit le sommet d'un arbre sous un angle de $35°$ avec l'horizontale. En reculant de $10$ m dans l'alignement, on le voit sous un angle de $25°$. On note $h$ la hauteur de l'arbre et $d$ la distance de $P$ au pied de l'arbre (sol horizontal, arbre vertical).

1. Exprimer $h$ de deux façons en fonction de $d$.
2. En déduire $d$ puis $h$, arrondis au centimètre.

<details><summary>Corrigé</summary>

1. Dans les deux triangles rectangles au pied de l'arbre : $h = d\tan 35°$ et $h = (d + 10)\tan 25°$.
2. $d\tan 35° = d\tan 25° + 10\tan 25°$, d'où $d = \dfrac{10\tan 25°}{\tan 35° - \tan 25°} \approx \dfrac{4{,}663}{0{,}2339} \approx 19{,}94$ m, puis $h = d\tan 35° \approx 13{,}96$ m.

</details>

### Exercice 12 · ★★★★★ — Triangle inscrit dans un carré

$ABCD$ est un carré de côté $4$. Pour $x \in [0\,;4]$, on place $M$ sur $[AB]$ avec $AM = x$ et $N$ sur $[BC]$ avec $BN = x$. On se place dans le repère orthonormé où $A(0\,;0)$, $B(4\,;0)$, $C(4\,;4)$, $D(0\,;4)$.

1. Donner les coordonnées de $M$ et $N$.
2. Montrer que l'aire du triangle $DMN$ vaut $g(x) = \dfrac{1}{2}x^2 - 2x + 8$.
3. Écrire $g(x)$ sous la forme $\dfrac{1}{2}(x - a)^2 + b$ et en déduire la position de $M$ qui rend l'aire minimale.
4. Dans ce cas, démontrer que le triangle $DMN$ est isocèle et calculer $\cos \widehat{DMN}$ à l'aide du projeté orthogonal de $D$ sur $(MN)$.

<details><summary>Corrigé</summary>

1. $M(x\,;0)$ et $N(4\,;x)$.
2. On retire au carré les trois triangles rectangles : $ADM$ d'aire $\dfrac{4x}{2} = 2x$, $MBN$ d'aire $\dfrac{(4 - x)x}{2}$ et $NCD$ d'aire $\dfrac{4(4 - x)}{2} = 8 - 2x$. Donc $g(x) = 16 - 2x - \dfrac{4x - x^2}{2} - 8 + 2x = 8 - 2x + \dfrac{x^2}{2}$.
3. $\dfrac{1}{2}(x^2 - 4x) + 8 = \dfrac{1}{2}\left[(x - 2)^2 - 4\right] + 8 = \dfrac{1}{2}(x - 2)^2 + 6$. L'aire est minimale pour $x = 2$ ($M$ milieu de $[AB]$) et vaut $6$.
4. Pour $x = 2$ : $M(2\,;0)$, $N(4\,;2)$. $DM^2 = 4 + 16 = 20$, $DN^2 = 16 + 4 = 20$, $MN^2 = 4 + 4 = 8$ : $DM = DN$, triangle isocèle en $D$. Le projeté orthogonal $K$ de $D$ sur $(MN)$ est alors le milieu de $[MN]$ (la hauteur issue de $D$ est aussi médiane), donc $MK = \dfrac{\sqrt{8} }{2} = \sqrt{2}$ et, dans $DKM$ rectangle en $K$ : $\cos \widehat{DMN} = \dfrac{MK}{DM} = \dfrac{\sqrt{2} }{\sqrt{20} } = \dfrac{1}{\sqrt{10} } \approx 0{,}316$. Contrôle par l'aire : $DK = \sqrt{20 - 2} = 3\sqrt{2}$ et $\dfrac{\sqrt{8} \times 3\sqrt{2} }{2} = 6$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Valeur de $\cos^2(30°) + \sin^2(30°)$ <details><summary>Réponse</summary>$1$</details>
2. $\alpha$ aigu et $\cos \alpha = 0{,}8$ : $\sin \alpha$ ? <details><summary>Réponse</summary>$\sqrt{1 - 0{,}64} = 0{,}6$</details>
3. $\sin 30°$ et $\cos 60°$ <details><summary>Réponse</summary>Tous deux valent $\dfrac{1}{2}$</details>
4. Hypoténuse d'un triangle rectangle de côtés $5$ et $12$ <details><summary>Réponse</summary>$\sqrt{25 + 144} = 13$</details>
5. Un triangle de côtés $6$, $8$, $10$ est-il rectangle ? <details><summary>Réponse</summary>Oui : $36 + 64 = 100$</details>
6. Aire d'un triangle de base $6$ et de hauteur $5$ <details><summary>Réponse</summary>$15$</details>
7. Volume d'une pyramide de base $9$ cm² et de hauteur $4$ cm <details><summary>Réponse</summary>$\dfrac{9 \times 4}{3} = 12$ cm³</details>
8. Volume d'une boule de rayon $3$ <details><summary>Réponse</summary>$\dfrac{4}{3}\pi \times 27 = 36\pi$</details>
9. Aire d'un disque de diamètre $10$ <details><summary>Réponse</summary>$25\pi$</details>
10. Projeté orthogonal de $M(3\,;-7)$ sur l'axe des ordonnées <details><summary>Réponse</summary>$(0\,;-7)$</details>
11. Distance de $A(2\,;5)$ à l'axe des abscisses <details><summary>Réponse</summary>$5$</details>
12. Centre du cercle circonscrit à un triangle rectangle <details><summary>Réponse</summary>Le milieu de l'hypoténuse</details>
13. Point de concours des médiatrices d'un triangle <details><summary>Réponse</summary>Le centre du cercle circonscrit</details>
14. Côté opposé $3$, côté adjacent $4$ : $\tan \alpha$ ? <details><summary>Réponse</summary>$\dfrac{3}{4} = 0{,}75$</details>
15. Aire d'un triangle avec $a = 4$, $b = 6$ et $\widehat{C} = 30°$ <details><summary>Réponse</summary>$\dfrac{1}{2} \times 4 \times 6 \times \dfrac{1}{2} = 6$</details>

# Fiches méthodes

## Calculer une longueur ou un angle par la trigonométrie

1. Repérer un triangle rectangle contenant l'angle et les longueurs utiles.
2. Nommer les côtés par rapport à l'angle : hypoténuse, opposé, adjacent.
3. Choisir la formule (cos, sin ou tan) qui relie la donnée et l'inconnue, puis résoudre.
4. Pour un angle, utiliser $\arccos$, $\arcsin$ ou $\arctan$ (calculatrice en degrés).

**Exemple.** Hypoténuse $10$, angle $40°$ : côté adjacent $= 10\cos 40° \approx 7{,}66$.

## Déterminer un projeté orthogonal et une distance

1. Tracer la perpendiculaire à $\Delta$ passant par $M$ : elle coupe $\Delta$ en $H$.
2. Calculer $MH$ par Pythagore, par la trigonométrie, ou par une aire ($\text{aire} = \dfrac{\text{base} \times \text{hauteur}}{2}$).
3. En repère, vérifier l'angle droit par la réciproque de Pythagore.
4. Retenir : $MH$ est la plus courte distance de $M$ à un point de $\Delta$.

**Exemple.** Triangle rectangle de côtés $6$ et $8$ : hypoténuse $10$, et la distance du sommet de l'angle droit à l'hypoténuse vaut $\dfrac{6 \times 8}{10} = 4{,}8$.

## Démontrer qu'un triangle est rectangle

1. Calculer les carrés des trois longueurs (en repère : $(x_B - x_A)^2 + (y_B - y_A)^2$).
2. Comparer le plus grand carré à la somme des deux autres.
3. S'il y a égalité, le triangle est rectangle (réciproque de Pythagore) ; sinon, il ne l'est pas.
4. Autre méthode : montrer que le troisième sommet est sur le cercle de diamètre le plus grand côté.

**Exemple.** Côtés $\sqrt{5}$, $\sqrt{20}$, $5$ : $5 + 20 = 25$, rectangle.

## Résoudre un problème d'optimisation géométrique

1. Choisir la variable $x$ et son intervalle de valeurs possibles.
2. Exprimer la grandeur à optimiser en fonction de $x$ (Pythagore, Thalès, aires).
3. Trouver l'extremum : forme canonique $a(x - \alpha)^2 + \beta$, tableau de variations ou calculatrice.
4. Vérifier que la valeur trouvée est dans l'intervalle, puis conclure par une phrase.

**Exemple.** $f(x) = x(8 - x) = -(x - 4)^2 + 16$ sur $[0\,;8]$ : maximum $16$ pour $x = 4$.
