# Cours

## 1. L'ensemble $\mathbb{C}$

On admet l'existence d'un ensemble $\mathbb{C}$, les **nombres complexes**, qui contient $\mathbb{R}$, possède un élément $i$ tel que $i^2 = -1$, et dans lequel les règles de calcul de $\mathbb{R}$ restent valables.

Tout nombre complexe s'écrit de façon **unique** sous **forme algébrique** $z = a + ib$ avec $a$, $b$ réels :
- $a = \text{Re}(z)$ est la **partie réelle**, $b = \text{Im}(z)$ la **partie imaginaire** ;
- $z$ est **réel** si $b = 0$, **imaginaire pur** si $a = 0$.

**Unicité** : $a + ib = a' + ib' \iff a = a'$ et $b = b'$. En particulier $a + ib = 0 \iff a = b = 0$.

## 2. Opérations

On calcule comme avec des réels, en remplaçant $i^2$ par $-1$.

> **Exemple.** $(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i$.

**Puissances de $i$** : $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, puis le cycle recommence ($i^{4k} = 1$).

**Identité utile** : $(a + ib)(a - ib) = a^2 + b^2$, un réel positif.

## 3. Conjugué

Le **conjugué** de $z = a + ib$ est $\overline{z} = a - ib$.

- $z + \overline{z} = 2\,\text{Re}(z)$ et $z - \overline{z} = 2i\,\text{Im}(z)$.
- $z$ est réel $\iff \overline{z} = z$ ; $z$ est imaginaire pur $\iff \overline{z} = -z$.
- $z\overline{z} = a^2 + b^2$.

**Propriétés.** $\overline{z + z'} = \overline{z} + \overline{z'}$, $\overline{zz'} = \overline{z}\,\overline{z'}$, $\overline{\left(\dfrac{1}{z}\right)} = \dfrac{1}{\overline{z}}$, $\overline{z^n} = \overline{z}^{\,n}$.

*Démonstration (produit).* Avec $z = a + ib$, $z' = a' + ib'$ : $zz' = (aa' - bb') + i(ab' + a'b)$, donc $\overline{zz'} = (aa' - bb') - i(ab' + a'b)$. Et $\overline{z}\,\overline{z'} = (a - ib)(a' - ib') = (aa' - bb') - i(ab' + a'b)$. Pour la puissance, récurrence sur $n$.

## 4. Inverse et quotient

Si $z = a + ib \neq 0$ : $\dfrac{1}{z} = \dfrac{\overline{z}}{z\overline{z}} = \dfrac{a - ib}{a^2 + b^2}$. Pour un quotient, on **multiplie par le conjugué du dénominateur**.

> **Exemples.** $\dfrac{1}{1 + 2i} = \dfrac{1 - 2i}{5} = \dfrac{1}{5} - \dfrac{2}{5}i$.
> $\dfrac{3 + i}{1 - i} = \dfrac{(3 + i)(1 + i)}{2} = \dfrac{3 + 3i + i - 1}{2} = 1 + 2i$.

## 5. Formule du binôme

Pour tous complexes $a$, $b$ et tout entier $n \geq 0$ : $(a + b)^n = \displaystyle\sum_{k=0}^{n} \binom{n}{k} a^k b^{n-k}$ (démonstration par récurrence avec la relation de Pascal).

> **Exemple.** $(1 + i)^4 = 1 + 4i + 6i^2 + 4i^3 + i^4 = 1 + 4i - 6 - 4i + 1 = -4$.

## 6. Équations

- **$az = b$** ($a \neq 0$) : $z = \dfrac{b}{a}$, puis forme algébrique.
- **Équation avec $z$ et $\overline{z}$** : on pose $z = x + iy$, on sépare parties réelle et imaginaire, et on résout le système obtenu.

# Exercices

### Exercice 1 · ★☆☆☆☆

Écrire sous forme algébrique : $z_1 = (2 - i) + (3 + 4i)$, $z_2 = (2 - i)(3 + 4i)$, $z_3 = (1 + i)^2$.

<details><summary>Corrigé</summary>

$z_1 = 5 + 3i$ ; $z_2 = 6 + 8i - 3i - 4i^2 = 10 + 5i$ ; $z_3 = 1 + 2i + i^2 = 2i$.

</details>

### Exercice 2 · ★★☆☆☆

Écrire sous forme algébrique : $\dfrac{1}{3 - 4i}$ et $\dfrac{2 + i}{1 + 2i}$.

<details><summary>Corrigé</summary>

$\dfrac{1}{3 - 4i} = \dfrac{3 + 4i}{9 + 16} = \dfrac{3}{25} + \dfrac{4}{25}i$.

$\dfrac{2 + i}{1 + 2i} = \dfrac{(2 + i)(1 - 2i)}{5} = \dfrac{2 - 4i + i + 2}{5} = \dfrac{4}{5} - \dfrac{3}{5}i$.

</details>

### Exercice 3 · ★★☆☆☆

Résoudre dans $\mathbb{C}$ : $(1 + i)z = 3 - i$, puis $2z - 3 = iz + 1$.

<details><summary>Corrigé</summary>

$z = \dfrac{3 - i}{1 + i} = \dfrac{(3 - i)(1 - i)}{2} = \dfrac{3 - 3i - i - 1}{2} = 1 - 2i$.

$(2 - i)z = 4$, donc $z = \dfrac{4}{2 - i} = \dfrac{4(2 + i)}{5} = \dfrac{8}{5} + \dfrac{4}{5}i$.

</details>

### Exercice 4 · ★★★☆☆

1. Résoudre dans $\mathbb{C}$ l'équation $2z + \overline{z} = 3 - 2i$.
2. Montrer que pour tout complexe $z$, $Z = z\overline{z} + z + \overline{z}$ est réel.

<details><summary>Corrigé</summary>

1. On pose $z = x + iy$ : $2x + 2iy + x - iy = 3x + iy$. Par unicité de la forme algébrique, $3x = 3$ et $y = -2$, donc $z = 1 - 2i$.
2. $\overline{Z} = \overline{z}\,z + \overline{z} + z = Z$ : $Z$ est réel. (Directement : $Z = x^2 + y^2 + 2x$.)

</details>

### Exercice 5 · ★★★★☆

1. À l'aide de la formule du binôme, calculer $(1 + i)^5$.
2. Calculer $i^{2027}$.

<details><summary>Corrigé</summary>

1. $(1 + i)^5 = 1 + 5i + 10i^2 + 10i^3 + 5i^4 + i^5 = 1 + 5i - 10 - 10i + 5 + i = -4 - 4i$.
2. $2027 = 4 \times 506 + 3$, donc $i^{2027} = (i^4)^{506} \times i^3 = -i$.

</details>

### Exercice 6 · ★★★★★

Soit $P(z) = z^3 - 3z^2 + 4z - 2$ (coefficients réels).

1. Montrer que pour tout complexe $z$, $\overline{P(z)} = P(\overline{z})$.
2. Vérifier que $1 + i$ est solution de $P(z) = 0$. En déduire une autre solution sans calcul.
3. Vérifier que $1$ est aussi solution.

<details><summary>Corrigé</summary>

1. Par les propriétés du conjugué : $\overline{P(z)} = \overline{z}^{\,3} - 3\overline{z}^{\,2} + 4\overline{z} - 2 = P(\overline{z})$, car les coefficients sont réels (donc égaux à leur conjugué).
2. $(1 + i)^2 = 2i$ et $(1 + i)^3 = 2i(1 + i) = -2 + 2i$. Donc $P(1 + i) = -2 + 2i - 6i + 4 + 4i - 2 = 0$.

   Alors $P(1 - i) = P\big(\overline{1 + i}\big) = \overline{P(1 + i)} = 0$ : $1 - i$ est aussi solution.
3. $P(1) = 1 - 3 + 4 - 2 = 0$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $i^3$ <details><summary>Réponse</summary>$-i$</details>
2. $i^{10}$ <details><summary>Réponse</summary>$-1$</details>
3. $(1 + i)^2$ <details><summary>Réponse</summary>$2i$</details>
4. $(2 + i)(2 - i)$ <details><summary>Réponse</summary>$5$</details>
5. $\overline{3 - 2i}$ <details><summary>Réponse</summary>$3 + 2i$</details>
6. $\text{Re}$ et $\text{Im}$ de $\dfrac{4 - 6i}{2}$ <details><summary>Réponse</summary>$2$ et $-3$</details>
7. $\dfrac{1}{i}$ <details><summary>Réponse</summary>$-i$</details>
8. $(3 + 2i) - (1 - 4i)$ <details><summary>Réponse</summary>$2 + 6i$</details>
9. $z + \overline{z}$ pour $z = 5 - 7i$ <details><summary>Réponse</summary>$10$</details>
10. $i(2 + 3i)$ <details><summary>Réponse</summary>$-3 + 2i$</details>
11. $z\overline{z}$ pour $z = 1 - 3i$ <details><summary>Réponse</summary>$10$</details>
12. Valeur de $a$ réel pour que $(a + 2) + 3i$ soit imaginaire pur <details><summary>Réponse</summary>$a = -2$</details>

# Fiches méthodes

## Mettre un quotient sous forme algébrique

1. Multiplier numérateur et dénominateur par le **conjugué du dénominateur**.
2. Le dénominateur devient le réel $a^2 + b^2$.
3. Développer le numérateur et séparer partie réelle et partie imaginaire.

## Résoudre une équation contenant $\overline{z}$

1. Poser $z = x + iy$ avec $x$, $y$ réels, donc $\overline{z} = x - iy$.
2. Mettre chaque membre sous forme algébrique.
3. Identifier parties réelles et parties imaginaires : on obtient un système de deux équations réelles.

## Montrer qu'un complexe est réel ou imaginaire pur

- Réel : montrer $\text{Im}(Z) = 0$, ou $\overline{Z} = Z$.
- Imaginaire pur : montrer $\text{Re}(Z) = 0$, ou $\overline{Z} = -Z$.

## Calculer une puissance

- De $i$ : diviser l'exposant par $4$ et garder le reste.
- De $a + ib$ : formule du binôme pour de petits exposants (sinon, forme exponentielle : voir *Nombres complexes et trigonométrie*).
