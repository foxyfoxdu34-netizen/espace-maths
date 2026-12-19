# Cours

## 1. Équation différentielle $y' = f$ et primitives

Une **équation différentielle** est une équation dont l'inconnue est une **fonction**. Résoudre $y' = f$ sur un intervalle $I$, c'est trouver toutes les fonctions $F$ dérivables sur $I$ telles que $F' = f$.

**Définition.** $F$ est une **primitive** de $f$ sur $I$ si $F$ est dérivable sur $I$ et $F' = f$.

**Théorème (admis).** Toute fonction **continue** sur un intervalle admet des primitives sur cet intervalle.

**Théorème.** Si $F$ est une primitive de $f$ sur $I$, les primitives de $f$ sur $I$ sont les fonctions $x \mapsto F(x) + C$, où $C$ est une constante réelle.

*Démonstration.* Si $G$ est une autre primitive, $(G - F)' = f - f = 0$ sur l'intervalle $I$, donc $G - F$ est constante.

**Conséquence.** Il existe une unique primitive prenant une valeur donnée $y_0$ en un point $x_0$.

> **Exemple.** Les primitives de $f(x) = 2x$ sont $F(x) = x^2 + C$. Celle qui vaut $5$ en $1$ vérifie $1 + C = 5$, donc $F(x) = x^2 + 4$.

## 2. Primitives des fonctions de référence

| $f(x)$ | Une primitive $F(x)$ | Intervalle |
|---|---|---|
| $k$ | $kx$ | $\mathbb{R}$ |
| $x^n$ ($n \neq -1$) | $\dfrac{x^{n+1}}{n+1}$ | $\mathbb{R}$ si $n \geq 0$ ; $]-\infty\,;0[$ ou $]0\,;+\infty[$ si $n \leq -2$ |
| $\dfrac{1}{x}$ | $\ln x$ | $]0\,;+\infty[$ |
| $\dfrac{1}{\sqrt{x}}$ | $2\sqrt{x}$ | $]0\,;+\infty[$ |
| $\mathrm{e}^x$ | $\mathrm{e}^x$ | $\mathbb{R}$ |
| $\cos x$ | $\sin x$ | $\mathbb{R}$ |
| $\sin x$ | $-\cos x$ | $\mathbb{R}$ |

## 3. Primitives et composées : la forme $(v' \circ u) \times u'$

Comme $\big(v(u(x))\big)' = v'(u(x))\,u'(x)$, une primitive de $u' \times (v' \circ u)$ est $v \circ u$.

| $f$ | Une primitive |
|---|---|
| $u'\,\mathrm{e}^u$ | $\mathrm{e}^u$ |
| $u'\,u^n$ ($n \neq -1$) | $\dfrac{u^{n+1}}{n+1}$ |
| $\dfrac{u'}{u}$ (avec $u > 0$) | $\ln u$ |
| $\dfrac{u'}{\sqrt{u}}$ (avec $u > 0$) | $2\sqrt{u}$ |
| $u'\cos u$ ; $u'\sin u$ | $\sin u$ ; $-\cos u$ |

> **Exemple.** $f(x) = 2x\,\mathrm{e}^{x^2}$ est de la forme $u'\mathrm{e}^u$ avec $u = x^2$ : $F(x) = \mathrm{e}^{x^2}$.

> **Exemple.** $g(x) = \dfrac{x}{x^2 + 1} = \dfrac{1}{2} \times \dfrac{2x}{x^2 + 1}$ : $G(x) = \dfrac{1}{2}\ln(x^2 + 1)$.

> **Exemple.** $h(x) = (3x - 1)^4 = \dfrac{1}{3} \times 3(3x - 1)^4$ : $H(x) = \dfrac{1}{3} \times \dfrac{(3x - 1)^5}{5} = \dfrac{(3x - 1)^5}{15}$.

## 4. L'équation $y' = ay$

**Théorème.** Les solutions sur $\mathbb{R}$ de $y' = ay$ ($a$ réel) sont les fonctions $x \mapsto C\mathrm{e}^{ax}$, $C \in \mathbb{R}$.

*Démonstration.* $C\mathrm{e}^{ax}$ convient. Réciproquement, si $f' = af$, posons $g(x) = f(x)\mathrm{e}^{-ax}$. Alors $g'(x) = f'(x)\mathrm{e}^{-ax} - af(x)\mathrm{e}^{-ax} = 0$, donc $g$ est constante égale à $C$, et $f(x) = C\mathrm{e}^{ax}$.

Pour une condition initiale $y(x_0) = y_0$, il y a une **unique** solution.

> **Exemple.** $y' = -0{,}5y$ avec $y(0) = 4$ : $y(x) = 4\mathrm{e}^{-0{,}5x}$.

## 5. L'équation $y' = ay + b$ ($a \neq 0$)

1. On cherche une **solution particulière constante** : $y = k$ avec $0 = ak + b$, donc $k = -\dfrac{b}{a}$.
2. Les solutions sont les fonctions $x \mapsto C\mathrm{e}^{ax} - \dfrac{b}{a}$, $C \in \mathbb{R}$.

> **Exemple.** $y' = -2y + 6$ : solution constante $y = 3$. Solutions : $y(x) = C\mathrm{e}^{-2x} + 3$. Avec $y(0) = 1$ : $C + 3 = 1$, donc $y(x) = 3 - 2\mathrm{e}^{-2x}$.

## 6. L'équation $y' = ay + f$

Si $g$ est une solution particulière (donnée), les solutions sont les fonctions $x \mapsto C\mathrm{e}^{ax} + g(x)$.

> **Exemple.** $y' = y - x$. On vérifie que $g(x) = x + 1$ est solution : $g'(x) = 1$ et $g(x) - x = 1$. Les solutions sont $y(x) = C\mathrm{e}^x + x + 1$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Donner une primitive de chaque fonction sur $\mathbb{R}$ (ou sur $]0\,;+\infty[$).

- a) $f(x) = 3x^2 - 4x + 1$
- b) $g(x) = \mathrm{e}^{2x}$
- c) $h(x) = \dfrac{1}{x^2}$
- d) $k(x) = \cos x - \sin x$

<details><summary>Corrigé</summary>

a) $F(x) = x^3 - 2x^2 + x$.

b) $G(x) = \dfrac{1}{2}\mathrm{e}^{2x}$.

c) $\dfrac{1}{x^2} = x^{-2}$ : $H(x) = \dfrac{x^{-1}}{-1} = -\dfrac{1}{x}$.

d) $K(x) = \sin x + \cos x$.

</details>

### Exercice 2 · ★★☆☆☆

Déterminer une primitive de :

- a) $f(x) = \dfrac{3}{3x + 2}$ sur $\left]-\frac{2}{3}\,;+\infty\right[$
- b) $g(x) = x(x^2 - 1)^3$ sur $\mathbb{R}$
- c) $h(x) = \dfrac{\mathrm{e}^x}{(\mathrm{e}^x + 1)^2}$ sur $\mathbb{R}$

<details><summary>Corrigé</summary>

a) Forme $\dfrac{u'}{u}$ : $F(x) = \ln(3x + 2)$.

b) $g(x) = \dfrac{1}{2} \times 2x(x^2 - 1)^3$ : $G(x) = \dfrac{1}{2} \times \dfrac{(x^2 - 1)^4}{4} = \dfrac{(x^2 - 1)^4}{8}$.

c) Forme $u'u^{-2}$ avec $u = \mathrm{e}^x + 1$ : $H(x) = \dfrac{u^{-1}}{-1} = -\dfrac{1}{\mathrm{e}^x + 1}$.

</details>

### Exercice 3 · ★★☆☆☆

Résoudre l'équation différentielle $y' = 3y$, puis déterminer la solution $f$ telle que $f(1) = 2$.

<details><summary>Corrigé</summary>

Solutions : $y(x) = C\mathrm{e}^{3x}$. $f(1) = C\mathrm{e}^3 = 2$, donc $C = 2\mathrm{e}^{-3}$ et $f(x) = 2\mathrm{e}^{3x - 3}$.

</details>

### Exercice 4 · ★★★☆☆

Un objet à $90\,°\text{C}$ est placé dans une pièce à $20\,°\text{C}$. Sa température $\theta(t)$ (en $°\text{C}$, $t$ en minutes) vérifie $\theta' = -0{,}1\,\theta + 2$ et $\theta(0) = 90$.

1. Déterminer $\theta(t)$.
2. Quelle est la limite de $\theta(t)$ quand $t \to +\infty$ ? Interpréter.
3. Au bout de combien de temps la température passe-t-elle sous $30\,°\text{C}$ ?

<details><summary>Corrigé</summary>

1. Solution constante : $0 = -0{,}1k + 2 \iff k = 20$. Donc $\theta(t) = C\mathrm{e}^{-0{,}1t} + 20$, et $\theta(0) = C + 20 = 90$ donne $C = 70$ : $\theta(t) = 70\mathrm{e}^{-0{,}1t} + 20$.
2. $\mathrm{e}^{-0{,}1t} \to 0$, donc $\theta(t) \to 20$ : l'objet prend la température de la pièce.
3. $70\mathrm{e}^{-0{,}1t} + 20 < 30 \iff \mathrm{e}^{-0{,}1t} < \dfrac{1}{7} \iff -0{,}1t < -\ln 7 \iff t > 10\ln 7 \approx 19{,}5$. Au bout d'environ **19,5 minutes**.

</details>

### Exercice 5 · ★★★★☆

On considère $(E) : y' + y = 2x + 3$.

1. Déterminer les réels $a$ et $b$ tels que $g(x) = ax + b$ soit solution de $(E)$.
2. En déduire toutes les solutions de $(E)$.
3. Déterminer la solution $f$ telle que $f(0) = 0$.

<details><summary>Corrigé</summary>

1. $g'(x) + g(x) = a + ax + b = ax + (a + b)$. On veut $a = 2$ et $a + b = 3$, donc $b = 1$ : $g(x) = 2x + 1$.
2. $(E)$ s'écrit $y' = -y + 2x + 3$. Les solutions sont $y(x) = C\mathrm{e}^{-x} + 2x + 1$.
3. $f(0) = C + 1 = 0$, donc $C = -1$ : $f(x) = -\mathrm{e}^{-x} + 2x + 1$.

</details>

### Exercice 6 · ★★★★★

*Modèle de Verhulst.* On étudie une population $p(t)$ (en milliers) qui vérifie $(E) : p' = 0{,}5\,p\left(1 - \dfrac{p}{10}\right)$, avec $p(0) = 1$ et $p(t) > 0$. On pose $z = \dfrac{1}{p}$.

1. Montrer que $z' = -0{,}5\,z + 0{,}05$.
2. Résoudre cette équation et en déduire $p(t)$.
3. Déterminer la limite de $p(t)$ quand $t \to +\infty$ et interpréter.

<details><summary>Corrigé</summary>

1. $z' = -\dfrac{p'}{p^2} = -\dfrac{0{,}5\,p(1 - p/10)}{p^2} = -0{,}5\left(\dfrac{1}{p} - \dfrac{1}{10}\right) = -0{,}5\,z + 0{,}05$.
2. Solution constante : $z = \dfrac{0{,}05}{0{,}5} = 0{,}1$. Donc $z(t) = C\mathrm{e}^{-0{,}5t} + 0{,}1$, et $z(0) = \dfrac{1}{p(0)} = 1$ donne $C = 0{,}9$. Ainsi $p(t) = \dfrac{1}{0{,}9\,\mathrm{e}^{-0{,}5t} + 0{,}1} = \dfrac{10}{9\mathrm{e}^{-0{,}5t} + 1}$.
3. $\mathrm{e}^{-0{,}5t} \to 0$, donc $p(t) \to 10$ : la population se stabilise à $10\,000$ individus (capacité d'accueil du milieu).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Une primitive de $x^3$ <details><summary>Réponse</summary>$\dfrac{x^4}{4}$</details>
2. Une primitive de $5$ <details><summary>Réponse</summary>$5x$</details>
3. Une primitive de $\mathrm{e}^{-x}$ <details><summary>Réponse</summary>$-\mathrm{e}^{-x}$</details>
4. Une primitive de $\dfrac{1}{x}$ sur $]0\,;+\infty[$ <details><summary>Réponse</summary>$\ln x$</details>
5. Une primitive de $\sin x$ <details><summary>Réponse</summary>$-\cos x$</details>
6. Une primitive de $\cos(2x)$ <details><summary>Réponse</summary>$\dfrac{1}{2}\sin(2x)$</details>
7. Une primitive de $\dfrac{2x}{x^2 + 3}$ <details><summary>Réponse</summary>$\ln(x^2 + 3)$</details>
8. Une primitive de $\dfrac{1}{\sqrt{x}}$ <details><summary>Réponse</summary>$2\sqrt{x}$</details>
9. Solutions de $y' = -4y$ <details><summary>Réponse</summary>$C\mathrm{e}^{-4x}$</details>
10. Solution constante de $y' = 2y - 8$ <details><summary>Réponse</summary>$y = 4$</details>
11. Solutions de $y' = 2y - 8$ <details><summary>Réponse</summary>$C\mathrm{e}^{2x} + 4$</details>
12. Deux primitives d'une même fonction sur un intervalle diffèrent de… <details><summary>Réponse</summary>… une constante.</details>

# Fiches méthodes

## Trouver une primitive

1. Si $f$ est une somme : primitiver **terme à terme**.
2. Reconnaître une **forme composée** : chercher $u$ et vérifier que $u'$ apparaît (à une constante multiplicative près).
3. **Ajuster la constante** : si on a $x\mathrm{e}^{x^2}$ au lieu de $2x\mathrm{e}^{x^2}$, écrire $\dfrac{1}{2} \times 2x\mathrm{e}^{x^2}$.
4. **Vérifier en dérivant** le résultat : c'est rapide et ça évite les erreurs.

## Résoudre $y' = ay + b$

1. Chercher la **solution constante** $k = -\dfrac{b}{a}$.
2. Écrire la **solution générale** : $y(x) = C\mathrm{e}^{ax} + k$.
3. Utiliser la **condition initiale** pour trouver $C$.
4. Interpréter, notamment la limite en $+\infty$ (si $a < 0$, $y(x) \to k$).

## Résoudre $y' = ay + f$ avec une solution particulière

1. Trouver ou vérifier la **solution particulière** $g$ (souvent on donne sa forme : $ax + b$, $a\mathrm{e}^{x}$…, et on identifie les coefficients).
2. Les solutions sont $y = C\mathrm{e}^{ax} + g$.
3. Condition initiale pour trouver $C$.

## Changement de fonction inconnue

Quand l'équation n'est pas de la forme du cours (ex. Verhulst), on pose une nouvelle fonction ($z = \frac{1}{p}$, $z = y - k$…), on montre qu'elle vérifie une équation connue, on la résout, puis on **revient** à la fonction de départ.
