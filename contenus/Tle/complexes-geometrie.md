# Cours

## 1. Le quotient $\dfrac{c - a}{b - a}$

Soient $A$, $B$, $C$ trois points distincts d'affixes $a$, $b$, $c$. Alors :

$$\left|\frac{c - a}{b - a}\right| = \frac{AC}{AB} \qquad \arg\left(\frac{c - a}{b - a}\right) = \left(\overrightarrow{AB}, \overrightarrow{AC}\right)\ [2\pi]$$

*Justification.* $|c - a| = AC$, $|b - a| = AB$, et un argument de $b - a$ (resp. $c - a$) est l'angle $(\vec{u}, \overrightarrow{AB})$ (resp. $(\vec{u}, \overrightarrow{AC})$) ; on soustrait.

## 2. Applications

| Le quotient $\dfrac{c - a}{b - a}$ est… | Conclusion |
|---|---|
| réel | $A$, $B$, $C$ alignés |
| imaginaire pur | $(AB) \perp (AC)$ |
| égal à $i$ ou $-i$ | $ABC$ rectangle isocèle en $A$ |
| égal à $e^{i\pi/3}$ ou $e^{-i\pi/3}$ | $ABC$ équilatéral |
| de module $1$ | $ABC$ isocèle en $A$ |

> **Exemple.** $A(1 + i)$, $B(3 + 2i)$, $C(3i)$ : $\dfrac{c - a}{b - a} = \dfrac{-1 + 2i}{2 + i} = \dfrac{(-1 + 2i)(2 - i)}{5} = \dfrac{5i}{5} = i$. Le triangle $ABC$ est rectangle isocèle en $A$.

## 3. Racines $n$-ièmes de l'unité

Une **racine $n$-ième de l'unité** est un complexe $z$ tel que $z^n = 1$ ($n \geq 1$). On note $\mathbb{U}_n$ leur ensemble.

**Théorème.** $\mathbb{U}_n = \left\{e^{2ik\pi/n},\ k \in \{0, 1, \dots, n - 1\}\right\}$ : il y a exactement $n$ racines $n$-ièmes de l'unité.

*Démonstration.* Si $z^n = 1$, alors $|z|^n = 1$ donc $|z| = 1$, et $z = e^{i\theta}$. Puis $e^{in\theta} = 1 \iff n\theta = 2k\pi \iff \theta = \dfrac{2k\pi}{n}$, $k \in \mathbb{Z}$. Les valeurs $k = 0, \dots, n - 1$ donnent $n$ complexes distincts, et les autres valeurs de $k$ redonnent les mêmes (période $n$).

**Représentation.** Les images des éléments de $\mathbb{U}_n$ sont les sommets d'un **polygone régulier** à $n$ côtés inscrit dans le cercle trigonométrique, dont un sommet est le point d'affixe $1$.

**Cas particuliers.**
- $\mathbb{U}_2 = \{1, -1\}$.
- $\mathbb{U}_3 = \{1, j, j^2\}$ avec $j = e^{2i\pi/3} = -\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$ (triangle équilatéral).
- $\mathbb{U}_4 = \{1, i, -1, -i\}$ (carré).

**Somme.** Pour $n \geq 2$, la somme des racines $n$-ièmes de l'unité est nulle : avec $\omega = e^{2i\pi/n} \neq 1$, $1 + \omega + \dots + \omega^{n-1} = \dfrac{1 - \omega^n}{1 - \omega} = 0$. Par exemple $1 + j + j^2 = 0$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Les points $A(1)$, $B(3 + 2i)$ et $C(5 + 4i)$ sont-ils alignés ?

<details><summary>Corrigé</summary>

$\dfrac{c - a}{b - a} = \dfrac{4 + 4i}{2 + 2i} = 2$, réel : les points sont alignés (et $\overrightarrow{AC} = 2\overrightarrow{AB}$).

</details>

### Exercice 2 · ★★☆☆☆

On donne $A(1 + i)$, $B(4 + 2i)$ et $C(4i)$. Déterminer la nature du triangle $ABC$.

<details><summary>Corrigé</summary>

$\dfrac{c - a}{b - a} = \dfrac{-1 + 3i}{3 + i} = \dfrac{(-1 + 3i)(3 - i)}{10} = \dfrac{-3 + i + 9i + 3}{10} = i$.

Donc $AC = AB$ et $(\overrightarrow{AB}, \overrightarrow{AC}) = \frac{\pi}{2}$ : $ABC$ est rectangle isocèle en $A$.

</details>

### Exercice 3 · ★★☆☆☆

On pose $j = e^{2i\pi/3}$.

1. Écrire $j$ et $j^2$ sous forme algébrique.
2. Calculer $j^3$, $1 + j + j^2$ et $\overline{j}$.

<details><summary>Corrigé</summary>

1. $j = -\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$ et $j^2 = e^{4i\pi/3} = -\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}$.
2. $j^3 = e^{2i\pi} = 1$ ; $1 + j + j^2 = 1 - \frac{1}{2} - \frac{1}{2} + i\left(\frac{\sqrt{3}}{2} - \frac{\sqrt{3}}{2}\right) = 0$ ; $\overline{j} = e^{-2i\pi/3} = j^2$.

</details>

### Exercice 4 · ★★★☆☆

On donne $A(0)$ et $B(2)$.

1. Déterminer l'affixe du point $C$ tel que $\dfrac{c - a}{b - a} = e^{i\pi/3}$. Quelle est la nature de $ABC$ ?
2. Déterminer l'affixe du point $D$, distinct de $C$, tel que $ABD$ soit aussi équilatéral.

<details><summary>Corrigé</summary>

1. $c = 2e^{i\pi/3} = 1 + i\sqrt{3}$. $AC = AB$ et $(\overrightarrow{AB}, \overrightarrow{AC}) = \frac{\pi}{3}$ : $ABC$ est équilatéral.
2. On prend l'angle $-\frac{\pi}{3}$ : $d = 2e^{-i\pi/3} = 1 - i\sqrt{3}$ (symétrique de $C$ par rapport à l'axe réel).

</details>

### Exercice 5 · ★★★★☆

1. Déterminer les solutions de $z^6 = 1$ sous forme exponentielle puis algébrique.
2. Montrer que leurs images forment un hexagone régulier et calculer son périmètre.

<details><summary>Corrigé</summary>

1. $\mathbb{U}_6 = \{e^{ik\pi/3},\ k = 0, \dots, 5\}$ : $1$, $\frac{1}{2} + i\frac{\sqrt{3}}{2}$, $-\frac{1}{2} + i\frac{\sqrt{3}}{2}$, $-1$, $-\frac{1}{2} - i\frac{\sqrt{3}}{2}$, $\frac{1}{2} - i\frac{\sqrt{3}}{2}$.
2. Les points sont sur le cercle de centre $O$ et de rayon $1$, et deux points consécutifs se déduisent l'un de l'autre par une rotation d'angle $\frac{\pi}{3}$ : c'est un hexagone régulier. Côté : $\left|e^{i\pi/3} - 1\right| = \left|-\frac{1}{2} + i\frac{\sqrt{3}}{2}\right| = 1$. Périmètre : $6$.

</details>

### Exercice 6 · ★★★★★

*Valeur exacte de $\cos\frac{2\pi}{5}$.* On pose $\omega = e^{2i\pi/5}$, $\alpha = \omega + \omega^4$ et $\beta = \omega^2 + \omega^3$.

1. Justifier que $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$.
2. Montrer que $\alpha = 2\cos\frac{2\pi}{5}$ et $\beta = 2\cos\frac{4\pi}{5}$.
3. Calculer $\alpha + \beta$ et $\alpha\beta$. En déduire que $\alpha$ et $\beta$ sont solutions de $X^2 + X - 1 = 0$.
4. En déduire la valeur exacte de $\cos\frac{2\pi}{5}$.

<details><summary>Corrigé</summary>

1. C'est la somme des racines cinquièmes de l'unité : $\dfrac{1 - \omega^5}{1 - \omega} = 0$ car $\omega^5 = 1$ et $\omega \neq 1$.
2. $\omega^4 = e^{8i\pi/5} = e^{-2i\pi/5} = \overline{\omega}$, donc $\alpha = \omega + \overline{\omega} = 2\cos\frac{2\pi}{5}$. De même $\omega^3 = \overline{\omega^2}$ et $\beta = 2\cos\frac{4\pi}{5}$.
3. $\alpha + \beta = -1$ (question 1). $\alpha\beta = \omega^3 + \omega^4 + \omega^6 + \omega^7 = \omega^3 + \omega^4 + \omega + \omega^2 = -1$. Donc $\alpha$ et $\beta$ ont pour somme $-1$ et pour produit $-1$ : ce sont les racines de $X^2 + X - 1 = 0$, c'est-à-dire $\dfrac{-1 \pm \sqrt{5}}{2}$.
4. $\frac{2\pi}{5} \in \left]0\,;\frac{\pi}{2}\right[$ donc $\alpha > 0$ : $\alpha = \dfrac{-1 + \sqrt{5}}{2}$ et $\cos\dfrac{2\pi}{5} = \dfrac{\sqrt{5} - 1}{4} \approx 0{,}309$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\dfrac{c - a}{b - a}$ réel : conclusion ? <details><summary>Réponse</summary>$A$, $B$, $C$ alignés</details>
2. $\dfrac{c - a}{b - a} = 3i$ : conclusion ? <details><summary>Réponse</summary>$(AB) \perp (AC)$ (rectangle en $A$)</details>
3. $\left|\dfrac{c - a}{b - a}\right| = 1$ : conclusion ? <details><summary>Réponse</summary>$AB = AC$ (isocèle en $A$)</details>
4. $\mathbb{U}_4$ <details><summary>Réponse</summary>$\{1, i, -1, -i\}$</details>
5. Nombre d'éléments de $\mathbb{U}_{10}$ <details><summary>Réponse</summary>$10$</details>
6. $j^3$ avec $j = e^{2i\pi/3}$ <details><summary>Réponse</summary>$1$</details>
7. $1 + j + j^2$ <details><summary>Réponse</summary>$0$</details>
8. $j^4$ <details><summary>Réponse</summary>$j$</details>
9. Polygone formé par les images de $\mathbb{U}_4$ <details><summary>Réponse</summary>Un carré</details>
10. Somme des racines $7$-ièmes de l'unité <details><summary>Réponse</summary>$0$</details>
11. $(1 + i)/(1 - i)$ <details><summary>Réponse</summary>$i$</details>
12. $e^{2i\pi/3}$ appartient-il à $\mathbb{U}_6$ ? <details><summary>Réponse</summary>Oui ($(e^{2i\pi/3})^6 = e^{4i\pi} = 1$)</details>

# Fiches méthodes

## Étudier une configuration avec les complexes

1. Choisir le sommet $A$ où l'on étudie l'angle, et calculer $\dfrac{c - a}{b - a}$ sous forme algébrique.
2. Interpréter : réel (alignement), imaginaire pur (angle droit), $\pm i$ (rectangle isocèle), $e^{\pm i\pi/3}$ (équilatéral).
3. Pour une longueur seule : $AB = |b - a|$.

## Construire un point par une rotation

« $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\theta$ » se traduit par $c - a = e^{i\theta}(b - a)$.

## Résoudre $z^n = 1$

1. Écrire $z = re^{i\theta}$ ; $z^n = 1$ donne $r^n = 1$ donc $r = 1$, et $n\theta = 2k\pi$.
2. Conclure : $z = e^{2ik\pi/n}$ pour $k = 0, 1, \dots, n - 1$.
3. Placer les points : polygone régulier inscrit dans le cercle unité, un sommet en $1$.

## Utiliser la somme des racines de l'unité

Pour $\omega = e^{2i\pi/n}$ : $1 + \omega + \dots + \omega^{n-1} = 0$, et $\omega^{n-k} = \overline{\omega^k}$. Regrouper les termes conjugués fait apparaître des cosinus.
