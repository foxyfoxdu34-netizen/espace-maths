# Cours

## 1. Équation du second degré à coefficients réels

On considère $az^2 + bz + c = 0$ avec $a$, $b$, $c$ réels, $a \neq 0$, et $\Delta = b^2 - 4ac$.

- Si $\Delta > 0$ : deux solutions réelles $\dfrac{-b - \sqrt{\Delta}}{2a}$ et $\dfrac{-b + \sqrt{\Delta}}{2a}$.
- Si $\Delta = 0$ : une solution réelle $-\dfrac{b}{2a}$.
- Si $\Delta < 0$ : deux solutions complexes **conjuguées** $z_1 = \dfrac{-b - i\sqrt{-\Delta}}{2a}$ et $z_2 = \overline{z_1} = \dfrac{-b + i\sqrt{-\Delta}}{2a}$.

Dans tous les cas, $az^2 + bz + c = a(z - z_1)(z - z_2)$, avec $z_1 + z_2 = -\dfrac{b}{a}$ et $z_1z_2 = \dfrac{c}{a}$.

> **Exemple.** $z^2 + 2z + 5 = 0$ : $\Delta = 4 - 20 = -16 = (4i)^2$. Solutions : $z = \dfrac{-2 \pm 4i}{2} = -1 \pm 2i$.

## 2. Factorisation de $z^n - a^n$

**Propriété.** Pour tout complexe $a$ et tout entier $n \geq 1$ :

$$z^n - a^n = (z - a)\left(z^{n-1} + az^{n-2} + \dots + a^{n-2}z + a^{n-1}\right)$$

*Démonstration.* En développant le membre de droite, $z \times (\dots)$ donne $z^n + az^{n-1} + \dots + a^{n-1}z$ et $-a \times (\dots)$ donne $-az^{n-1} - \dots - a^{n-1}z - a^n$ : tous les termes se simplifient sauf $z^n - a^n$.

> **Exemple.** $z^3 - 1 = (z - 1)(z^2 + z + 1)$.

## 3. Racine d'un polynôme et factorisation

**Théorème.** Si $P$ est un polynôme de degré $n \geq 1$ et si $P(a) = 0$, alors il existe un polynôme $Q$ de degré $n - 1$ tel que $P(z) = (z - a)Q(z)$.

*Démonstration.* $P(z) = P(z) - P(a) = \sum_k c_k(z^k - a^k)$, et chaque $z^k - a^k$ se factorise par $z - a$ d'après la propriété précédente.

**Conséquence.** Un polynôme de degré $n$ a **au plus $n$ racines**. (Si $a_1, \dots, a_p$ sont des racines distinctes, on factorise successivement : $(z - a_1)\cdots(z - a_p)$ divise $P$, donc $p \leq n$.)

**Coefficients réels.** Si $P$ est à coefficients réels et $P(z_0) = 0$, alors $P(\overline{z_0}) = \overline{P(z_0)} = 0$ : les racines non réelles vont **par paires conjuguées**.

## 4. Équation de degré 3 dont une racine est connue

1. Vérifier que $a$ est racine : $P(a) = 0$.
2. Écrire $P(z) = (z - a)(\alpha z^2 + \beta z + \gamma)$, développer et **identifier** les coefficients (on admet que deux polynômes égaux ont les mêmes coefficients).
3. Résoudre l'équation du second degré.

> **Exemple.** $P(z) = z^3 + z^2 + 3z - 5$ et $P(1) = 0$. On écrit $P(z) = (z - 1)(z^2 + \beta z + \gamma)$ : en développant, $z^3 + (\beta - 1)z^2 + (\gamma - \beta)z - \gamma$. Donc $\gamma = 5$ et $\beta = 2$ : $P(z) = (z - 1)(z^2 + 2z + 5)$, de racines $1$, $-1 + 2i$, $-1 - 2i$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Résoudre dans $\mathbb{C}$ : $z^2 - 4z + 13 = 0$ et $z^2 + 9 = 0$.

<details><summary>Corrigé</summary>

$\Delta = 16 - 52 = -36$ : $z = \dfrac{4 \pm 6i}{2} = 2 \pm 3i$.

$z^2 = -9 = (3i)^2$ : $z = 3i$ ou $z = -3i$.

</details>

### Exercice 2 · ★★☆☆☆

Résoudre dans $\mathbb{C}$ : $z^2 + z + 1 = 0$ et $2z^2 - 2z + 1 = 0$.

<details><summary>Corrigé</summary>

$\Delta = 1 - 4 = -3$ : $z = \dfrac{-1 \pm i\sqrt{3}}{2}$.

$\Delta = 4 - 8 = -4$ : $z = \dfrac{2 \pm 2i}{4} = \dfrac{1}{2} \pm \dfrac{1}{2}i$.

</details>

### Exercice 3 · ★★☆☆☆

Factoriser $z^3 - 8$, puis résoudre $z^3 = 8$ dans $\mathbb{C}$.

<details><summary>Corrigé</summary>

$z^3 - 2^3 = (z - 2)(z^2 + 2z + 4)$. Pour le second facteur, $\Delta = 4 - 16 = -12$, d'où $z = \dfrac{-2 \pm 2i\sqrt{3}}{2} = -1 \pm i\sqrt{3}$.

Solutions : $2$, $-1 + i\sqrt{3}$, $-1 - i\sqrt{3}$.

</details>

### Exercice 4 · ★★★☆☆

Soit $P(z) = z^3 - 4z^2 + 9z - 10$.

1. Trouver une racine entière « évidente » de $P$.
2. Factoriser $P(z)$ et résoudre $P(z) = 0$ dans $\mathbb{C}$.

<details><summary>Corrigé</summary>

1. $P(2) = 8 - 16 + 18 - 10 = 0$.
2. $P(z) = (z - 2)(z^2 + \beta z + \gamma) = z^3 + (\beta - 2)z^2 + (\gamma - 2\beta)z - 2\gamma$. Par identification, $\beta = -2$ et $\gamma = 5$ (et on vérifie $\gamma - 2\beta = 9$).

   $z^2 - 2z + 5 = 0$ : $\Delta = -16$, $z = 1 \pm 2i$. Solutions : $2$, $1 + 2i$, $1 - 2i$.

</details>

### Exercice 5 · ★★★★☆

1. Résoudre dans $\mathbb{C}$ l'équation $z^3 + 8 = 0$.
2. On note $A$, $B$, $C$ les images des solutions. Montrer que $ABC$ est équilatéral.

<details><summary>Corrigé</summary>

1. $-2$ est racine : $z^3 + 8 = (z + 2)(z^2 - 2z + 4)$. Pour le second facteur, $\Delta = -12$, donc $z = 1 \pm i\sqrt{3}$. Solutions : $-2$, $1 + i\sqrt{3}$, $1 - i\sqrt{3}$.
2. $A(-2)$, $B(1 + i\sqrt{3})$, $C(1 - i\sqrt{3})$ : $AB = |3 + i\sqrt{3}| = \sqrt{12}$, $AC = |3 - i\sqrt{3}| = \sqrt{12}$, $BC = |2i\sqrt{3}| = \sqrt{12}$. Le triangle est équilatéral de côté $2\sqrt{3}$.

</details>

### Exercice 6 · ★★★★★

1. Résoudre dans $\mathbb{C}$ l'équation $z^4 + 5z^2 + 4 = 0$ (on pourra poser $Z = z^2$).
2. Factoriser $z^4 - 16$ à l'aide de la propriété $z^n - a^n$, puis résoudre $z^4 = 16$.
3. Pourquoi est-on sûr, dans chaque cas, d'avoir trouvé **toutes** les solutions ?

<details><summary>Corrigé</summary>

1. $Z^2 + 5Z + 4 = 0$ a pour solutions $Z = -1$ et $Z = -4$. Puis $z^2 = -1 \iff z = \pm i$ et $z^2 = -4 \iff z = \pm 2i$. Solutions : $i$, $-i$, $2i$, $-2i$.
2. $z^4 - 2^4 = (z - 2)(z^3 + 2z^2 + 4z + 8)$, et $z^3 + 2z^2 + 4z + 8 = z^2(z + 2) + 4(z + 2) = (z + 2)(z^2 + 4)$.

   Donc $z^4 - 16 = (z - 2)(z + 2)(z - 2i)(z + 2i)$ : solutions $2$, $-2$, $2i$, $-2i$.
3. Un polynôme de degré $4$ a au plus $4$ racines, et on en a trouvé $4$ distinctes à chaque fois.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Solutions de $z^2 = -4$ <details><summary>Réponse</summary>$2i$ et $-2i$</details>
2. Solutions de $z^2 + 1 = 0$ <details><summary>Réponse</summary>$i$ et $-i$</details>
3. $\Delta$ de $z^2 + 2z + 2 = 0$ <details><summary>Réponse</summary>$-4$</details>
4. Solutions de $z^2 + 2z + 2 = 0$ <details><summary>Réponse</summary>$-1 \pm i$</details>
5. $z^2 - 1$ factorisé <details><summary>Réponse</summary>$(z - 1)(z + 1)$</details>
6. $z^3 - 1$ factorisé par $z - 1$ <details><summary>Réponse</summary>$(z - 1)(z^2 + z + 1)$</details>
7. $2 + 3i$ est racine d'un polynôme réel : une autre racine ? <details><summary>Réponse</summary>$2 - 3i$</details>
8. Nombre maximal de racines d'un polynôme de degré $5$ <details><summary>Réponse</summary>$5$</details>
9. Somme et produit des racines de $z^2 - 6z + 13$ <details><summary>Réponse</summary>$6$ et $13$</details>
10. $P(z) = z^3 - 2z^2 + z - 2$ : $P(2)$ ? <details><summary>Réponse</summary>$0$</details>
11. $z^2 + 4$ factorisé dans $\mathbb{C}$ <details><summary>Réponse</summary>$(z - 2i)(z + 2i)$</details>
12. Polynôme de degré 2 de racines $1 + i$ et $1 - i$ <details><summary>Réponse</summary>$z^2 - 2z + 2$</details>

# Fiches méthodes

## Résoudre $az^2 + bz + c = 0$ (coefficients réels)

1. Calculer $\Delta = b^2 - 4ac$.
2. Si $\Delta < 0$, écrire $\Delta = (i\sqrt{-\Delta})^2$ et donner les deux solutions conjuguées $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.
3. Vérifier : somme $= -\dfrac{b}{a}$, produit $= \dfrac{c}{a}$.

## Résoudre une équation de degré 3

1. Chercher une racine évidente parmi $0$, $\pm 1$, $\pm 2$, $\pm i$… (ou celle donnée par l'énoncé).
2. Factoriser par **identification** : $P(z) = (z - a)(\alpha z^2 + \beta z + \gamma)$.
   - $\alpha$ = coefficient de $z^3$ ;
   - $-a\gamma$ = coefficient constant ;
   - vérifier avec un coefficient restant.
3. Résoudre le facteur du second degré.

## Équation bicarrée $az^4 + bz^2 + c = 0$

Poser $Z = z^2$, résoudre en $Z$, puis résoudre $z^2 = Z$ pour chaque solution ($z^2 = -k^2 \iff z = \pm ik$).

## Factoriser $z^n - a^n$

Écrire $z^n - a^n = (z - a)(z^{n-1} + az^{n-2} + \dots + a^{n-1})$ : le second facteur a $n$ termes, les puissances de $z$ décroissent et celles de $a$ croissent.
