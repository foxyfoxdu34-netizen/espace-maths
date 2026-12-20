# Cours

## 1. Norme d'un vecteur et projeté orthogonal

La **norme** du vecteur $\vec{u} = \overrightarrow{AB}$ est la longueur $AB$ ; on la note $\|\vec{u}\|$. On a $\|\vec{u}\| = 0 \iff \vec{u} = \vec{0}$ et, pour tout réel $k$, $\|k\vec{u}\| = |k| \times \|\vec{u}\|$.

**Définition.** Le **projeté orthogonal** d'un point $C$ sur une droite $(AB)$ est le point $H$ de $(AB)$ tel que $(CH) \perp (AB)$ (si $C \in (AB)$, alors $H = C$).

## 2. Définitions du produit scalaire

**Définition (projection).** Soit $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$ avec $\vec{u} \neq \vec{0}$, et $H$ le projeté orthogonal de $C$ sur $(AB)$. Le **produit scalaire** de $\vec{u}$ par $\vec{v}$ est le **réel**

$$\vec{u} \cdot \vec{v} = \overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH} = \begin{cases} AB \times AH & \text{si } \overrightarrow{AB} \text{ et } \overrightarrow{AH} \text{ sont de même sens,} \\ -AB \times AH & \text{sinon.} \end{cases}$$

Si $\vec{u} = \vec{0}$ ou $\vec{v} = \vec{0}$, on pose $\vec{u} \cdot \vec{v} = 0$.

**Propriété (cosinus).** Si $\vec{u}$ et $\vec{v}$ sont non nuls :

$$\vec{u} \cdot \vec{v} = \|\vec{u}\| \times \|\vec{v}\| \times \cos(\vec{u}, \vec{v}).$$

*Justification.* Si l'angle $\widehat{BAC}$ est aigu, $H$ est sur la demi-droite $[AB)$ et, dans le triangle $AHC$ rectangle en $H$, $AH = AC \cos \widehat{BAC}$. S'il est obtus, $AH = AC \cos(\pi - \widehat{BAC}) = -AC\cos\widehat{BAC}$ et le signe est négatif. Dans les deux cas $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AC \times \cos \widehat{BAC}$.

**Carré scalaire.** $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$, noté $\vec{u}^{\,2}$. Ainsi $\overrightarrow{AB}^{\,2} = AB^2$.

> **Exemple.** $ABC$ équilatéral de côté $4$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \times 4 \times \cos\dfrac{\pi}{3} = 8$. Avec la projection : le projeté de $C$ sur $(AB)$ est le milieu $I$ de $[AB]$, donc $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AI = 4 \times 2 = 8$.

## 3. Propriétés et expression en coordonnées

**Propriétés.** Pour tous vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ et tout réel $k$ :
- **symétrie** : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$ ;
- **bilinéarité** : $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ et $\vec{u} \cdot (k\vec{v}) = k(\vec{u} \cdot \vec{v})$ (de même à gauche).

**Théorème (base orthonormée).** Dans une base orthonormée, si $\vec{u}\,(x\,;y)$ et $\vec{v}\,(x'\,;y')$ :

$$\vec{u} \cdot \vec{v} = xx' + yy' \qquad \text{et} \qquad \|\vec{u}\| = \sqrt{x^2 + y^2}.$$

*Démonstration.* Soit $(\vec{\imath}, \vec{\jmath})$ la base : $\vec{\imath}^{\,2} = \vec{\jmath}^{\,2} = 1$ et $\vec{\imath} \cdot \vec{\jmath} = 0$. Par bilinéarité, $(x\vec{\imath} + y\vec{\jmath}) \cdot (x'\vec{\imath} + y'\vec{\jmath}) = xx'\,\vec{\imath}^{\,2} + (xy' + yx')\,\vec{\imath} \cdot \vec{\jmath} + yy'\,\vec{\jmath}^{\,2} = xx' + yy'$.

> **Exemple.** $\vec{u}\,(3\,;-2)$ et $\vec{v}\,(4\,;5)$ : $\vec{u} \cdot \vec{v} = 12 - 10 = 2$, $\|\vec{u}\| = \sqrt{13}$.

## 4. Identités remarquables et polarisation

Par bilinéarité et symétrie :

$$\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2, \qquad \|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 - 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2,$$
$$(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v}) = \|\vec{u}\|^2 - \|\vec{v}\|^2.$$

**Identités de polarisation** (produit scalaire à l'aide des normes seules) :

$$\vec{u} \cdot \vec{v} = \frac{1}{2}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right) = \frac{1}{2}\left(\|\vec{u}\|^2 + \|\vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2\right).$$

> **Exemple.** Si $AB = 5$, $AC = 7$, $BC = 6$ : $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$, donc $\overrightarrow{AB} \cdot \overrightarrow{AC} = \dfrac{1}{2}(25 + 49 - 36) = 19$.

## 5. Orthogonalité

**Définition.** $\vec{u}$ et $\vec{v}$ sont **orthogonaux** si l'un est nul ou si leurs directions sont perpendiculaires.

**Théorème.** $\vec{u}$ et $\vec{v}$ sont orthogonaux $\iff \vec{u} \cdot \vec{v} = 0$. En base orthonormée : $xx' + yy' = 0$.

*Démonstration.* Si les vecteurs sont non nuls, $\vec{u} \cdot \vec{v} = 0 \iff \cos(\vec{u}, \vec{v}) = 0 \iff$ l'angle vaut $\dfrac{\pi}{2}$ (au signe près).

> **Exemple.** $\vec{u}\,(3\,;-2)$ et $\vec{w}\,(2\,;3)$ : $6 - 6 = 0$, ils sont orthogonaux.

## 6. Formule d'Al-Kashi

**Théorème.** Dans un triangle $ABC$, avec $a = BC$, $b = AC$, $c = AB$ :

$$a^2 = b^2 + c^2 - 2bc\cos\widehat{A}.$$

*Démonstration.* $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, donc
$$BC^2 = \|\overrightarrow{AC} - \overrightarrow{AB}\|^2 = AC^2 - 2\,\overrightarrow{AC} \cdot \overrightarrow{AB} + AB^2 = b^2 + c^2 - 2bc\cos\widehat{A}.$$

Si $\widehat{A}$ est droit, $\cos\widehat{A} = 0$ : on retrouve le théorème de Pythagore.

> **Exemple.** $AB = 3$, $AC = 5$, $\widehat{A} = 60°$ : $BC^2 = 9 + 25 - 2 \times 3 \times 5 \times \dfrac{1}{2} = 19$, donc $BC = \sqrt{19} \approx 4{,}36$.

## 7. Ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$

**Transformation.** Soit $I$ le milieu de $[AB]$. Pour tout point $M$ :
$$\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$

*Démonstration.* $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB} = \overrightarrow{MI} - \overrightarrow{IA}$. D'où $\overrightarrow{MA} \cdot \overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2 = MI^2 - \dfrac{AB^2}{4}$.

**Théorème.** L'ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ est le **cercle de diamètre $[AB]$**.

*Démonstration.* $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0 \iff MI^2 = \dfrac{AB^2}{4} \iff MI = \dfrac{AB}{2}$ : c'est le cercle de centre $I$ et de rayon $\dfrac{AB}{2}$. Pour $M \neq A$ et $M \neq B$, on retrouve : $AMB$ est rectangle en $M$.

## 8. Algorithme : produit scalaire et angle

```python
from math import sqrt, acos, degrees

def angle(x, y, xp, yp):
    ps = x*xp + y*yp
    return degrees(acos(ps / (sqrt(x**2 + y**2) * sqrt(xp**2 + yp**2))))

print(angle(3, 1, 1, 3))   # environ 53.13 (degrés)
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Dans une base orthonormée, on donne $\vec{u}\,(3\,;-2)$, $\vec{v}\,(4\,;5)$ et $\vec{w}\,(-6\,;-9)$.

1. Calculer $\vec{u} \cdot \vec{v}$, $\|\vec{u}\|$ et $\|\vec{v}\|$.
2. Les vecteurs $\vec{u}$ et $\vec{w}$ sont-ils orthogonaux ?

<details><summary>Corrigé</summary>

1. $\vec{u} \cdot \vec{v} = 3 \times 4 + (-2) \times 5 = 2$ ; $\|\vec{u}\| = \sqrt{9 + 4} = \sqrt{13}$ ; $\|\vec{v}\| = \sqrt{16 + 25} = \sqrt{41}$.
2. $\vec{u} \cdot \vec{w} = -18 + 18 = 0$ : oui, ils sont orthogonaux.

</details>

### Exercice 2 · ★★☆☆☆

On donne $\|\vec{u}\| = 4$, $\|\vec{v}\| = 3$ et $(\vec{u}, \vec{v}) = \dfrac{\pi}{3}$. Calculer $\vec{u} \cdot \vec{v}$, puis $\|\vec{u} + \vec{v}\|$ et $(2\vec{u} - \vec{v}) \cdot \vec{v}$.

<details><summary>Corrigé</summary>

$\vec{u} \cdot \vec{v} = 4 \times 3 \times \dfrac{1}{2} = 6$.

$\|\vec{u} + \vec{v}\|^2 = 16 + 2 \times 6 + 9 = 37$, donc $\|\vec{u} + \vec{v}\| = \sqrt{37}$.

$(2\vec{u} - \vec{v}) \cdot \vec{v} = 2\,\vec{u} \cdot \vec{v} - \|\vec{v}\|^2 = 12 - 9 = 3$.

</details>

### Exercice 3 · ★★☆☆☆

$ABCD$ est un carré de côté $4$ et $I$ le milieu de $[CD]$. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AI}$, $\overrightarrow{AB} \cdot \overrightarrow{AC}$, $\overrightarrow{AC} \cdot \overrightarrow{BD}$ et $\overrightarrow{IA} \cdot \overrightarrow{IB}$.

<details><summary>Corrigé</summary>

- Le projeté de $I$ sur $(AB)$ est le milieu $J$ de $[AB]$ : $\overrightarrow{AB} \cdot \overrightarrow{AI} = AB \times AJ = 4 \times 2 = 8$.
- Le projeté de $C$ sur $(AB)$ est $B$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB^2 = 16$.
- Les diagonales d'un carré sont perpendiculaires : $\overrightarrow{AC} \cdot \overrightarrow{BD} = 0$.
- Dans le repère $(A\,;\tfrac{1}{4}\overrightarrow{AB}, \tfrac{1}{4}\overrightarrow{AD})$ : $I(2\,;4)$, $\overrightarrow{IA}\,(-2\,;-4)$, $\overrightarrow{IB}\,(2\,;-4)$, donc $\overrightarrow{IA} \cdot \overrightarrow{IB} = -4 + 16 = 12$.

</details>

### Exercice 4 · ★★★☆☆

Dans un repère orthonormé, $A(1\,;2)$, $B(4\,;3)$ et $C(2\,;5)$. Calculer une valeur approchée au centième de degré de l'angle $\widehat{BAC}$.

<details><summary>Corrigé</summary>

$\overrightarrow{AB}\,(3\,;1)$ et $\overrightarrow{AC}\,(1\,;3)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 3 + 3 = 6$, $AB = AC = \sqrt{10}$.

$\cos\widehat{BAC} = \dfrac{6}{\sqrt{10} \times \sqrt{10} } = \dfrac{6}{10} = 0{,}6$, donc $\widehat{BAC} \approx 53{,}13°$.

</details>

### Exercice 5 · ★★★☆☆

Dans un triangle $ABC$, $AB = 5$, $AC = 7$ et $\widehat{BAC} = 120°$.

1. Calculer $BC$.
2. En déduire une valeur approchée au centième de degré de $\widehat{ABC}$.

<details><summary>Corrigé</summary>

1. Al-Kashi : $BC^2 = 25 + 49 - 2 \times 5 \times 7 \times \cos 120° = 74 - 70 \times \left(-\dfrac{1}{2}\right) = 109$, donc $BC = \sqrt{109} \approx 10{,}44$.
2. Al-Kashi en $B$ : $AC^2 = AB^2 + BC^2 - 2 \times AB \times BC \times \cos\widehat{B}$, donc
$$\cos\widehat{B} = \frac{25 + 109 - 49}{2 \times 5 \times \sqrt{109} } = \frac{85}{10\sqrt{109} } \approx 0{,}8142,$$
d'où $\widehat{ABC} \approx 35{,}50°$.

</details>

### Exercice 6 · ★★★★☆

$A$ et $B$ sont deux points tels que $AB = 6$, et $I$ est le milieu de $[AB]$. Déterminer l'ensemble des points $M$ du plan tels que :

1. $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ ;
2. $\overrightarrow{MA} \cdot \overrightarrow{MB} = 16$ ;
3. $\overrightarrow{MA} \cdot \overrightarrow{MB} = -10$.

<details><summary>Corrigé</summary>

D'après le cours, $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \dfrac{AB^2}{4} = MI^2 - 9$.

1. $MI^2 = 9 \iff MI = 3$ : cercle de centre $I$ et de rayon $3$ (cercle de diamètre $[AB]$).
2. $MI^2 = 25 \iff MI = 5$ : cercle de centre $I$ et de rayon $5$.
3. $MI^2 = -1$ : impossible, l'ensemble est **vide**.

</details>

### Exercice 7 · ★★★★★

**Théorème de la médiane.** Soit $I$ le milieu de $[AB]$.

1. Démontrer que pour tout point $M$ : $MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}$.
2. Application : $ABC$ est un triangle avec $AB = 4$, $AC = 6$ et $BC = 8$. Calculer la longueur de la médiane issue de $A$.

<details><summary>Corrigé</summary>

1. $MA^2 = (\overrightarrow{MI} + \overrightarrow{IA})^2 = MI^2 + 2\,\overrightarrow{MI} \cdot \overrightarrow{IA} + IA^2$ et $MB^2 = (\overrightarrow{MI} - \overrightarrow{IA})^2 = MI^2 - 2\,\overrightarrow{MI} \cdot \overrightarrow{IA} + IA^2$ (car $\overrightarrow{IB} = -\overrightarrow{IA}$). En ajoutant : $MA^2 + MB^2 = 2MI^2 + 2IA^2 = 2MI^2 + 2 \times \dfrac{AB^2}{4} = 2MI^2 + \dfrac{AB^2}{2}$.
2. Soit $J$ le milieu de $[BC]$. Avec $M = A$ et le segment $[BC]$ : $AB^2 + AC^2 = 2AJ^2 + \dfrac{BC^2}{2}$, soit $16 + 36 = 2AJ^2 + 32$, donc $AJ^2 = 10$ et $AJ = \sqrt{10} \approx 3{,}16$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\vec{u}\,(2\,;-1) \cdot \vec{v}\,(3\,;4)$ <details><summary>Réponse</summary>$6 - 4 = 2$</details>
2. Norme de $\vec{u}\,(-3\,;4)$ <details><summary>Réponse</summary>$5$</details>
3. $\|\vec{u}\| = 2$, $\|\vec{v}\| = 5$, angle $\dfrac{\pi}{3}$ : $\vec{u} \cdot \vec{v}$ ? <details><summary>Réponse</summary>$5$</details>
4. $\|\vec{u}\| = 3$, $\|\vec{v}\| = 2$, angle $\pi$ : $\vec{u} \cdot \vec{v}$ ? <details><summary>Réponse</summary>$-6$</details>
5. $\vec{u}\,(m\,;2)$ et $\vec{v}\,(3\,;-6)$ orthogonaux : $m$ ? <details><summary>Réponse</summary>$3m - 12 = 0$, $m = 4$</details>
6. $\overrightarrow{AB} \cdot \overrightarrow{AB}$ avec $AB = 7$ <details><summary>Réponse</summary>$49$</details>
7. Développer $\|\vec{u} - \vec{v}\|^2$ <details><summary>Réponse</summary>$\|\vec{u}\|^2 - 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$</details>
8. $ABC$ rectangle en $B$, $AB = 3$ : $\overrightarrow{AB} \cdot \overrightarrow{AC}$ ? <details><summary>Réponse</summary>$9$ (projeté de $C$ en $B$)</details>
9. $\vec{u} \cdot \vec{v} < 0$ : l'angle est-il aigu ou obtus ? <details><summary>Réponse</summary>Obtus</details>
10. $\|\vec{u}\| = 4$, $\|\vec{v}\| = 3$ : $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v})$ ? <details><summary>Réponse</summary>$16 - 9 = 7$</details>
11. Al-Kashi : $b = c = 1$, $\widehat{A} = 90°$, $a^2$ ? <details><summary>Réponse</summary>$2$</details>
12. Ensemble des $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ <details><summary>Réponse</summary>Le cercle de diamètre $[AB]$</details>

# Fiches méthodes

## Choisir une méthode de calcul du produit scalaire

1. **Coordonnées connues** (repère orthonormé) : $xx' + yy'$.
2. **Normes et angle connus** : $\|\vec{u}\| \times \|\vec{v}\| \times \cos(\vec{u}, \vec{v})$.
3. **Figure avec angles droits** : projeter orthogonalement l'un des vecteurs sur la direction de l'autre, puis $\pm AB \times AH$ (signe selon le sens).
4. **Seulement des longueurs** : identité de polarisation, $\vec{u} \cdot \vec{v} = \dfrac{1}{2}(\|\vec{u}\|^2 + \|\vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2)$.
5. **Sinon** : décomposer les vecteurs avec la relation de Chasles et développer par bilinéarité.

## Démontrer une orthogonalité

1. Écrire les deux vecteurs (directeurs des droites, ou côtés de l'angle).
2. Calculer leur produit scalaire (coordonnées ou décomposition par Chasles).
3. Conclure : produit scalaire nul $\iff$ vecteurs orthogonaux $\iff$ droites perpendiculaires.

## Calculer un angle

1. Calculer $\vec{u} \cdot \vec{v}$, $\|\vec{u}\|$ et $\|\vec{v}\|$.
2. Calculer $\cos(\vec{u}, \vec{v}) = \dfrac{\vec{u} \cdot \vec{v} }{\|\vec{u}\| \times \|\vec{v}\|}$.
3. Reconnaître une valeur remarquable ou utiliser $\arccos$ à la calculatrice (mode degrés).

## Calculer une longueur dans un triangle (Al-Kashi)

1. Repérer l'angle connu et les deux côtés qui l'encadrent.
2. Le côté **opposé** à cet angle vérifie $a^2 = b^2 + c^2 - 2bc\cos\widehat{A}$.
3. Pour retrouver un angle à partir des trois côtés : $\cos\widehat{A} = \dfrac{b^2 + c^2 - a^2}{2bc}$.

## Déterminer l'ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = k$

1. Introduire le milieu $I$ de $[AB]$ et écrire $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \dfrac{AB^2}{4}$.
2. En déduire $MI^2 = k + \dfrac{AB^2}{4}$.
3. Conclure : si ce nombre est strictement positif, cercle de centre $I$ ; s'il est nul, le point $I$ seul ; s'il est négatif, ensemble vide.
