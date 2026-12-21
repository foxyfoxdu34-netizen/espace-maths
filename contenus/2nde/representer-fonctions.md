# Cours

## 1. Notion de fonction

**Définition.** Soit $D$ un intervalle ou une réunion finie d'intervalles de $\mathbb{R}$. Définir une **fonction** $f$ sur $D$, c'est associer à chaque réel $x$ de $D$ **un unique** réel noté $f(x)$. On note $f : x \mapsto f(x)$. L'ensemble $D$ est l'**ensemble de définition** de $f$.

- $f(x)$ est l'**image** de $x$ par $f$ (elle est unique).
- Si $f(a) = b$, on dit que $a$ est **un antécédent** de $b$ (un nombre peut avoir zéro, un ou plusieurs antécédents).

Une fonction exprime la **dépendance** d'une variable par rapport à une autre. Elle peut être donnée par une expression algébrique, un tableau de valeurs, une courbe ou un programme de calcul.

**Ensemble de définition.** On exclut les valeurs qui annulent un dénominateur, et celles qui rendent négatif un nombre sous une racine carrée.

> **Exemple.** $f(x) = \dfrac{1}{x - 3}$ est définie sur $\mathbb{R} \setminus \{3\} = ]-\infty\,;3[\,\cup\,]3\,;+\infty[$. $g(x) = \sqrt{x + 2}$ est définie pour $x + 2 \geq 0$, soit sur $[-2\,;+\infty[$.

> **Exemple.** Pour $f(x) = 2x^2 - 3$ : l'image de $-2$ est $f(-2) = 2 \times 4 - 3 = 5$. Les antécédents de $5$ vérifient $2x^2 - 3 = 5$, soit $x^2 = 4$ : ce sont $-2$ et $2$.

## 2. Courbe représentative

**Définition.** Dans un repère, la **courbe représentative** $\mathcal{C}_f$ de $f$ est l'ensemble des points $M(x\,;y)$ tels que $x \in D$ et $y = f(x)$. On dit que $\mathcal{C}_f$ a pour **équation** $y = f(x)$.

**Conséquences.**

- Un point $M(a\,;b)$ appartient à $\mathcal{C}_f$ si et seulement si $a \in D$ et $f(a) = b$.
- Le point de $\mathcal{C}_f$ d'abscisse $a$ a pour ordonnée $f(a)$.
- Les points de $\mathcal{C}_f$ d'ordonnée $b$ ont pour abscisses les antécédents de $b$.

**Lecture graphique.** L'image de $a$ se lit sur l'axe des ordonnées ; les antécédents de $b$ se lisent sur l'axe des abscisses, aux points d'intersection de $\mathcal{C}_f$ avec la droite $y = b$.

> **Exemple.** $f(x) = x^2 - 4x + 1$. $A(3\,;-2) \in \mathcal{C}_f$ car $f(3) = 9 - 12 + 1 = -2$. $B(-1\,;5) \notin \mathcal{C}_f$ car $f(-1) = 6 \neq 5$.

## 3. Résoudre f(x) = k et f(x) < k

On choisit une méthode adaptée :

- **graphique** : solutions de $f(x) = k$ = abscisses des points d'intersection de $\mathcal{C}_f$ et de la droite $y = k$ ; solutions de $f(x) < k$ = abscisses des points de $\mathcal{C}_f$ strictement **sous** cette droite (résultat approché) ;
- **algébrique** : on transforme l'équation (développer, factoriser, se ramener à une fonction de référence) ; résultat exact ;
- **logicielle** : calculatrice, tableur, Python ou logiciel de géométrie dynamique (tableau de valeurs, zoom, outil « intersection »).

> **Exemple.** $f(x) = (x - 1)^2 + 2$. $f(x) = 6 \iff (x - 1)^2 = 4 \iff x - 1 = 2$ ou $x - 1 = -2$, donc $S = \{-1\,;3\}$. L'équation $f(x) = 1$ n'a pas de solution car $f(x) \geq 2$ pour tout $x$.

## 4. Tableau de signes

**Signe de $ax + b$** ($a \neq 0$). L'expression s'annule en $x_0 = -\dfrac{b}{a}$ ; elle est **du signe de $a$ à droite de $x_0$** et du signe contraire à gauche.

**Règle des signes.** Un produit ou un quotient est positif si ses facteurs ont le même signe, négatif sinon. Un quotient n'existe pas lorsque le dénominateur s'annule : **valeur interdite**, notée par une double barre dans le tableau.

**Méthode.** Pour résoudre une inéquation produit ou quotient : tout passer dans un membre, factoriser, dresser le tableau de signes, lire les solutions.

> **Exemple.** $(2x - 6)(x + 1) \geq 0$. $2x - 6$ s'annule en $3$, $x + 1$ en $-1$.

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $2x - 6$ | | $-$ | | $-$ | $0$ | $+$ | |
| $x + 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| produit | | $+$ | $0$ | $-$ | $0$ | $+$ | |

> $S = ]-\infty\,;-1]\cup[3\,;+\infty[$.

> **Exemple.** $\dfrac{x - 2}{x + 3} \leq 0$ : le quotient est négatif entre $-3$ (valeur interdite, exclue) et $2$ (inclus) : $S = ]-3\,;2]$.

## 5. Résoudre f(x) = g(x) et f(x) < g(x)

**Graphiquement.** Les solutions de $f(x) = g(x)$ sont les **abscisses des points d'intersection** de $\mathcal{C}_f$ et $\mathcal{C}_g$. Les solutions de $f(x) < g(x)$ sont les abscisses des points où $\mathcal{C}_f$ est **strictement en dessous** de $\mathcal{C}_g$.

**Algébriquement.** $f(x) < g(x) \iff f(x) - g(x) < 0$ : on étudie le signe de la différence.

> **Exemple.** $f(x) = x^2$, $g(x) = x + 2$. $f(x) - g(x) = x^2 - x - 2 = (x - 2)(x + 1)$. Les courbes se coupent en $(-1\,;1)$ et $(2\,;4)$ ; la parabole est sous la droite pour $x \in ]-1\,;2[$.

## 6. Parité

**Définitions.** Soit $f$ définie sur un ensemble $D$ **symétrique par rapport à $0$** (si $x \in D$, alors $-x \in D$).

- $f$ est **paire** si pour tout $x \in D$, $f(-x) = f(x)$.
- $f$ est **impaire** si pour tout $x \in D$, $f(-x) = -f(x)$.

**Traduction géométrique** (repère orthogonal).

- $f$ paire $\iff$ $\mathcal{C}_f$ est **symétrique par rapport à l'axe des ordonnées**.
- $f$ impaire $\iff$ $\mathcal{C}_f$ est **symétrique par rapport à l'origine** $O$.

> **Exemple.** La fonction carré est paire ; les fonctions inverse et cube sont impaires. La fonction racine carrée n'est ni paire ni impaire (son ensemble de définition $[0\,;+\infty[$ n'est pas symétrique).

**Pour montrer qu'une fonction n'est ni paire ni impaire**, il suffit d'un **contre-exemple** : $h(x) = x^2 + x$ vérifie $h(1) = 2$ et $h(-1) = 0$, donc $h(-1) \neq h(1)$ et $h(-1) \neq -h(1)$.

**Remarque.** Si $f$ est impaire et définie en $0$, alors $f(0) = -f(0)$, donc $f(0) = 0$.

## 7. Modéliser par une fonction

Pour modéliser une situation : choisir la **variable** (souvent $x$, ou $t$ pour le temps), préciser son **domaine** (contraintes concrètes), exprimer la grandeur étudiée en fonction de la variable, puis traduire la question en équation ou inéquation.

Quand la variable est un entier naturel (nombre d'objets, d'années…), on parle de fonction définie sur $\mathbb{N}$ et on note $u(n)$ au lieu de $f(x)$.

> **Exemple.** Un rectangle a un périmètre de $20$ cm et une largeur $x$. Sa longueur vaut $10 - x$, avec $x \in ]0\,;10[$, et son aire est $A(x) = x(10 - x)$.

> **Exemple.** Un abonnement coûte $15$ € plus $2$ € par séance : pour $n$ séances, le coût est $u(n) = 15 + 2n$, $n \in \mathbb{N}$.

## 8. Algorithme : tableau de valeurs et résolution approchée

Une fonction peut se programmer comme un **programme de calcul**. Le programme ci-dessous affiche un tableau de valeurs, puis cherche par balayage les valeurs de $x$ où $f(x) - k$ change de signe (solutions approchées de $f(x) = k$).

```python
def f(x):
    return x**2 - 4*x + 1

# tableau de valeurs de -1 à 5 avec un pas de 1
for x in range(-1, 6):
    print(x, f(x))

def solutions_approchees(f, k, a, b, pas):
    sol = []
    x = a
    while x < b:
        if (f(x) - k) * (f(x + pas) - k) <= 0:
            sol.append(round(x, 3))
        x = x + pas
    return sol

print(solutions_approchees(f, 0, -1, 5, 0.01))   # environ 0.26 et 3.73
```

# Exercices

### Exercice 1 · ★☆☆☆☆ — Images et antécédents

Soit $f(x) = 2x^2 - 3$ définie sur $\mathbb{R}$.

1. Calculer $f(0)$, $f(-2)$ et $f(1{,}5)$.
2. Déterminer les antécédents de $5$, de $-3$ et de $-5$.

<details><summary>Corrigé</summary>

1. $f(0) = -3$ ; $f(-2) = 2 \times 4 - 3 = 5$ ; $f(1{,}5) = 2 \times 2{,}25 - 3 = 1{,}5$.
2. $2x^2 - 3 = 5 \iff x^2 = 4$ : antécédents $-2$ et $2$. $2x^2 - 3 = -3 \iff x^2 = 0$ : un seul antécédent, $0$. $2x^2 - 3 = -5 \iff x^2 = -1$ : aucun antécédent.

</details>

### Exercice 2 · ★☆☆☆☆ — Ensembles de définition

Déterminer l'ensemble de définition de chaque fonction.

- a) $f(x) = \dfrac{1}{x - 3}$
- b) $g(x) = \sqrt{x + 2}$
- c) $h(x) = \dfrac{x + 1}{2x + 4}$
- d) $k(x) = \sqrt{6 - 2x}$

<details><summary>Corrigé</summary>

a) $x - 3 \neq 0$ : $D = \mathbb{R} \setminus \{3\}$.

b) $x + 2 \geq 0 \iff x \geq -2$ : $D = [-2\,;+\infty[$.

c) $2x + 4 \neq 0 \iff x \neq -2$ : $D = \mathbb{R} \setminus \{-2\}$.

d) $6 - 2x \geq 0 \iff x \leq 3$ : $D = ]-\infty\,;3]$.

</details>

### Exercice 3 · ★★☆☆☆ — Exploiter l'équation d'une courbe

Soit $f(x) = x^2 - 4x + 1$ et $\mathcal{C}_f$ sa courbe.

1. Les points $A(3\,;-2)$ et $B(-1\,;5)$ appartiennent-ils à $\mathcal{C}_f$ ?
2. Calculer l'ordonnée du point de $\mathcal{C}_f$ d'abscisse $0{,}5$.
3. Déterminer les points de $\mathcal{C}_f$ d'ordonnée $1$.
4. Donner le point d'intersection de $\mathcal{C}_f$ avec l'axe des ordonnées.

<details><summary>Corrigé</summary>

1. $f(3) = 9 - 12 + 1 = -2$ : $A \in \mathcal{C}_f$. $f(-1) = 1 + 4 + 1 = 6 \neq 5$ : $B \notin \mathcal{C}_f$.
2. $f(0{,}5) = 0{,}25 - 2 + 1 = -0{,}75$.
3. $x^2 - 4x + 1 = 1 \iff x(x - 4) = 0 \iff x = 0$ ou $x = 4$ : points $(0\,;1)$ et $(4\,;1)$.
4. $f(0) = 1$ : le point $(0\,;1)$.

</details>

### Exercice 4 · ★★☆☆☆ — Tableau de valeurs

Une fonction $g$ définie sur $[-3\,;3]$ a pour tableau de valeurs :

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $g(x)$ | $4$ | $0$ | $-2$ | $1$ | $4$ | $0$ | $-1$ |

1. Quelle est l'image de $-1$ ? de $1$ ?
2. Quels sont les antécédents de $4$ ? de $0$ présents dans le tableau ?
3. Ce tableau permet-il d'affirmer que $g$ n'a pas d'autre antécédent de $0$ ?

<details><summary>Corrigé</summary>

1. $g(-1) = -2$ et $g(1) = 4$.
2. Antécédents de $4$ dans le tableau : $-3$ et $1$. Antécédents de $0$ : $-2$ et $2$.
3. Non : entre $-1$ et $0$, $g$ passe de $-2$ à $1$, et entre $2$ et $3$ de $0$ à $-1$ ; un tableau de valeurs ne donne aucune information entre les valeurs tabulées (par exemple, si la courbe est continue, $0$ a un antécédent entre $-1$ et $0$).

</details>

### Exercice 5 · ★★☆☆☆ — Inéquation produit

Résoudre à l'aide d'un tableau de signes :

- a) $(2x - 6)(x + 1) < 0$
- b) $(3 - x)(2x + 5) \geq 0$

<details><summary>Corrigé</summary>

a) Racines $3$ et $-1$. Le produit est positif à l'extérieur, négatif entre (voir le tableau du cours) : $S = ]-1\,;3[$.

b) $3 - x$ s'annule en $3$ et est positif pour $x < 3$ ; $2x + 5$ s'annule en $-2{,}5$ et est positif pour $x > -2{,}5$.

| $x$ | $-\infty$ | | $-2{,}5$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $3 - x$ | | $+$ | | $+$ | $0$ | $-$ | |
| $2x + 5$ | | $-$ | $0$ | $+$ | | $+$ | |
| produit | | $-$ | $0$ | $+$ | $0$ | $-$ | |

$S = [-2{,}5\,;3]$.

</details>

### Exercice 6 · ★★★☆☆ — Inéquation quotient

Résoudre :

- a) $\dfrac{x - 2}{x + 3} \leq 0$
- b) $\dfrac{4 - 2x}{x} > 0$

<details><summary>Corrigé</summary>

a) Valeur interdite $-3$ ; numérateur nul en $2$.

| $x$ | $-\infty$ | | $-3$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x - 2$ | | $-$ | | $-$ | $0$ | $+$ | |
| $x + 3$ | | $-$ | $0$ | $+$ | | $+$ | |
| quotient | | $+$ | $\Vert$ | $-$ | $0$ | $+$ | |

$S = ]-3\,;2]$ ($-3$ exclu car interdit, $2$ inclus car le quotient y est nul).

b) $4 - 2x$ s'annule en $2$ (positif avant), $x$ s'annule en $0$ (valeur interdite). Le quotient est positif lorsque les deux ont le même signe : sur $]0\,;2[$. $S = ]0\,;2[$.

</details>

### Exercice 7 · ★★★☆☆ — Se ramener à un produit

Résoudre :

- a) $x^2 < 3x$
- b) $(x + 1)^2 \geq 4$
- c) $x^2 - 9 = (x + 3)(2x - 1)$

<details><summary>Corrigé</summary>

a) $x^2 - 3x < 0 \iff x(x - 3) < 0$ : négatif entre les racines $0$ et $3$. $S = ]0\,;3[$.

b) $(x + 1)^2 - 4 \geq 0 \iff (x + 1 - 2)(x + 1 + 2) \geq 0 \iff (x - 1)(x + 3) \geq 0$ : positif à l'extérieur des racines. $S = ]-\infty\,;-3]\cup[1\,;+\infty[$.

c) $(x - 3)(x + 3) - (x + 3)(2x - 1) = 0 \iff (x + 3)(x - 3 - 2x + 1) = 0 \iff (x + 3)(-x - 2) = 0$. $S = \{-3\,;-2\}$.

</details>

### Exercice 8 · ★★★☆☆ — Intersection d'une parabole et d'une droite

Soit $f(x) = x^2$ et $g(x) = x + 2$.

1. Résoudre $f(x) = g(x)$ et donner les coordonnées des points d'intersection des courbes.
2. Résoudre $f(x) > g(x)$ et interpréter graphiquement.

<details><summary>Corrigé</summary>

1. $x^2 - x - 2 = 0 \iff (x - 2)(x + 1) = 0$ (vérification : $(x - 2)(x + 1) = x^2 - x - 2$). Solutions $-1$ et $2$ ; points $(-1\,;1)$ et $(2\,;4)$.
2. $(x - 2)(x + 1) > 0$ à l'extérieur des racines : $S = ]-\infty\,;-1[\,\cup\,]2\,;+\infty[$. Sur ces intervalles, la parabole est strictement au-dessus de la droite.

</details>

### Exercice 9 · ★★★☆☆ — Parité

Étudier la parité des fonctions suivantes.

- a) $f(x) = x^4 - 3x^2$ sur $\mathbb{R}$
- b) $g(x) = x^3 + 2x$ sur $\mathbb{R}$
- c) $h(x) = x^2 + x$ sur $\mathbb{R}$
- d) $k(x) = \dfrac{1}{x} - x$ sur $\mathbb{R}^*$
- e) $\ell(x) = x^2$ sur $[-1\,;2]$

<details><summary>Corrigé</summary>

a) $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2 = f(x)$ : $f$ est paire.

b) $g(-x) = -x^3 - 2x = -g(x)$ : $g$ est impaire.

c) $h(1) = 2$ et $h(-1) = 0$ : $h(-1) \neq h(1)$ et $h(-1) \neq -h(1)$, donc $h$ n'est ni paire ni impaire.

d) $\mathbb{R}^*$ est symétrique ; $k(-x) = -\dfrac{1}{x} + x = -k(x)$ : $k$ est impaire.

e) $[-1\,;2]$ n'est pas symétrique par rapport à $0$ ($2$ y est, pas $-2$) : $\ell$ n'est ni paire ni impaire.

</details>

### Exercice 10 · ★★★★☆ — Chute d'une balle

Une balle est lâchée d'une hauteur de $80$ m. Sa hauteur (en m) au bout de $t$ secondes est $h(t) = 80 - 5t^2$.

1. Au bout de combien de temps touche-t-elle le sol ? En déduire le domaine d'étude.
2. Pendant combien de temps est-elle à au moins $35$ m du sol ?
3. Calculer $h(1)$, $h(2)$ et $h(3)$. Les distances parcourues chaque seconde sont-elles égales ?

<details><summary>Corrigé</summary>

1. $80 - 5t^2 = 0 \iff t^2 = 16 \iff t = 4$ (car $t \geq 0$). Domaine : $[0\,;4]$.
2. $80 - 5t^2 \geq 35 \iff 5t^2 \leq 45 \iff t^2 \leq 9 \iff t \leq 3$ (car $t \geq 0$). Pendant $3$ secondes : $t \in [0\,;3]$.
3. $h(1) = 75$, $h(2) = 60$, $h(3) = 35$. Distances parcourues : $5$ m, puis $15$ m, puis $25$ m : elles augmentent, la balle accélère (la fonction n'est pas affine).

</details>

### Exercice 11 · ★★★★☆ — Rectangle de périmètre fixé

Un rectangle a un périmètre de $20$ cm ; on note $x$ sa largeur (en cm).

1. Exprimer son aire $A(x)$ et préciser le domaine de $x$.
2. Vérifier que $A(x) - 21 = -(x - 3)(x - 7)$.
3. Pour quelles largeurs l'aire est-elle d'au moins $21$ cm² ?
4. Montrer que $A(x) = 25 - (x - 5)^2$ et résoudre $A(x) = 25$.

<details><summary>Corrigé</summary>

1. La longueur vaut $10 - x$ ; $A(x) = x(10 - x) = 10x - x^2$, avec $x \in ]0\,;10[$.
2. $-(x - 3)(x - 7) = -(x^2 - 10x + 21) = -x^2 + 10x - 21 = A(x) - 21$.
3. $A(x) \geq 21 \iff -(x - 3)(x - 7) \geq 0 \iff (x - 3)(x - 7) \leq 0$ : entre les racines. $x \in [3\,;7]$.
4. $25 - (x - 5)^2 = 25 - x^2 + 10x - 25 = 10x - x^2 = A(x)$. $A(x) = 25 \iff (x - 5)^2 = 0 \iff x = 5$ : c'est le carré de côté $5$ cm.

</details>

### Exercice 12 · ★★★★☆ — Inéquation à transformer

Résoudre $\dfrac{2x + 1}{x - 1} \geq 1$.

<details><summary>Corrigé</summary>

Valeur interdite : $1$. On ne multiplie pas par $x - 1$ (signe inconnu) ; on passe tout dans un membre :
$$\frac{2x + 1}{x - 1} - 1 = \frac{2x + 1 - (x - 1)}{x - 1} = \frac{x + 2}{x - 1}.$$

| $x$ | $-\infty$ | | $-2$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x + 2$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 1$ | | $-$ | | $-$ | $0$ | $+$ | |
| quotient | | $+$ | $0$ | $-$ | $\Vert$ | $+$ | |

$S = ]-\infty\,;-2]\cup]1\,;+\infty[$.

</details>

### Exercice 13 · ★★★★★ — Compléter une fonction impaire

Une fonction $f$ est **impaire** sur $[-3\,;3]$ et, pour $x \in [0\,;3]$, $f(x) = x^2 - 2x$.

1. Calculer $f(-1)$ et $f(-3)$.
2. Montrer que pour $x \in [-3\,;0]$, $f(x) = -x^2 - 2x$.
3. Résoudre $f(x) = 0$ sur $[-3\,;3]$.
4. Résoudre $f(x) > 0$ sur $[-3\,;3]$.
5. Comment obtient-on la courbe de $f$ sur $[-3\,;0]$ à partir de celle sur $[0\,;3]$ ?

<details><summary>Corrigé</summary>

1. $f(-1) = -f(1) = -(1 - 2) = 1$ ; $f(-3) = -f(3) = -(9 - 6) = -3$.
2. Si $x \in [-3\,;0]$, alors $-x \in [0\,;3]$ et $f(x) = -f(-x) = -\left[(-x)^2 - 2(-x)\right] = -(x^2 + 2x) = -x^2 - 2x$.
3. Sur $[0\,;3]$ : $x(x - 2) = 0 \iff x = 0$ ou $x = 2$. Sur $[-3\,;0]$ : $-x(x + 2) = 0 \iff x = 0$ ou $x = -2$. $S = \{-2\,;0\,;2\}$.
4. Sur $[0\,;3]$ : $x(x - 2) > 0$ pour $x \in ]2\,;3]$. Sur $[-3\,;0]$ : $-x(x + 2) > 0 \iff x(x + 2) < 0 \iff x \in ]-2\,;0[$. $S = ]-2\,;0[\,\cup\,]2\,;3]$.
5. Par la symétrie de centre $O$ (fonction impaire).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $f(x) = 3x - 1$ : image de $-2$ ? <details><summary>Réponse</summary>$-7$</details>
2. $f(x) = x^2 + 1$ : $f(-3)$ ? <details><summary>Réponse</summary>$10$</details>
3. Ensemble de définition de $x \mapsto \dfrac{1}{x + 5}$ ? <details><summary>Réponse</summary>$\mathbb{R} \setminus \{-5\}$</details>
4. $A(2\,;3)$ est-il sur la courbe de $f(x) = x^2 - 1$ ? <details><summary>Réponse</summary>Oui, $f(2) = 3$</details>
5. Antécédents de $0$ par $f(x) = (x - 1)(x + 4)$ ? <details><summary>Réponse</summary>$1$ et $-4$</details>
6. Signe de $-2x + 6$ pour $x > 3$ ? <details><summary>Réponse</summary>Négatif</details>
7. Valeur interdite de $\dfrac{x + 1}{2x - 8}$ ? <details><summary>Réponse</summary>$4$</details>
8. $f$ paire et $f(3) = 7$ : $f(-3)$ ? <details><summary>Réponse</summary>$7$</details>
9. $f$ impaire et $f(2) = -5$ : $f(-2)$ ? <details><summary>Réponse</summary>$5$</details>
10. $f$ impaire définie en $0$ : $f(0)$ ? <details><summary>Réponse</summary>$0$</details>
11. Courbe symétrique par rapport à l'axe des ordonnées : fonction ? <details><summary>Réponse</summary>Paire</details>
12. Solutions de $x(x - 5) < 0$ ? <details><summary>Réponse</summary>$]0\,;5[$</details>
13. Intersection de la courbe de $f(x) = 2x^2 - x + 7$ avec l'axe des ordonnées ? <details><summary>Réponse</summary>$(0\,;7)$</details>
14. Graphiquement, que sont les solutions de $f(x) = g(x)$ ? <details><summary>Réponse</summary>Les abscisses des points d'intersection de $\mathcal{C}_f$ et $\mathcal{C}_g$</details>
15. Antécédents de $-1$ par $x \mapsto x^2$ ? <details><summary>Réponse</summary>Aucun</details>

# Fiches méthodes

## Calculer une image, chercher un antécédent

1. Pour l'image de $a$ : remplacer $x$ par $a$ (avec des parenthèses) et calculer $f(a)$.
2. Pour les antécédents de $b$ : résoudre l'équation $f(x) = b$ en tenant compte de l'ensemble de définition.
3. Graphiquement : l'image se lit en ordonnée, les antécédents en abscisse, sur la droite $y = b$.

> **Exemple.** $f(x) = x^2 - 2x$ : $f(-1) = 1 + 2 = 3$ ; antécédents de $0$ : $x(x - 2) = 0$, soit $0$ et $2$.

## Vérifier qu'un point appartient à une courbe

1. Vérifier que l'abscisse $a$ du point est dans l'ensemble de définition.
2. Calculer $f(a)$.
3. Comparer à l'ordonnée $b$ du point : $M(a\,;b) \in \mathcal{C}_f \iff f(a) = b$.

> **Exemple.** $f(x) = \sqrt{x} + 1$ : $M(4\,;3) \in \mathcal{C}_f$ car $\sqrt{4} + 1 = 3$.

## Résoudre une inéquation avec un tableau de signes

1. Tout passer dans un membre (comparer à $0$), sans multiplier par une expression de signe inconnu.
2. Factoriser, ou réduire au même dénominateur.
3. Chercher où chaque facteur s'annule et son signe ($ax + b$ a le signe de $a$ à droite de sa racine).
4. Dresser le tableau, appliquer la règle des signes, marquer les valeurs interdites par une double barre.
5. Lire les solutions en soignant les crochets.

> **Exemple.** $\dfrac{x + 4}{x} < 0$ : quotient négatif entre $-4$ et $0$, $S = ]-4\,;0[$.

## Résoudre graphiquement f(x) = g(x) ou f(x) < g(x)

1. Tracer $\mathcal{C}_f$ et $\mathcal{C}_g$ dans le même repère (ou à l'écran d'une calculatrice).
2. Repérer les points d'intersection : leurs abscisses sont les solutions de $f(x) = g(x)$.
3. Repérer les zones où $\mathcal{C}_f$ est en dessous de $\mathcal{C}_g$ : leurs abscisses sont les solutions de $f(x) < g(x)$.
4. Préciser que les valeurs lues sont approchées ; confirmer algébriquement si possible.

> **Exemple.** $x^2 < x + 2$ : la parabole est sous la droite entre les intersections d'abscisses $-1$ et $2$, $S = ]-1\,;2[$.

## Étudier la parité d'une fonction

1. Vérifier que l'ensemble de définition est symétrique par rapport à $0$ ; sinon, ni paire ni impaire.
2. Calculer $f(-x)$ et simplifier.
3. Si $f(-x) = f(x)$ : paire ; si $f(-x) = -f(x)$ : impaire.
4. Sinon, donner un contre-exemple numérique pour conclure « ni paire ni impaire ».

> **Exemple.** $f(x) = \dfrac{x}{x^2 + 1}$ : $f(-x) = \dfrac{-x}{x^2 + 1} = -f(x)$, $f$ est impaire.
