# Cours

## 1. Produire et utiliser une formule

**Expression littérale.** C'est une expression où des lettres remplacent des nombres. Elle permet d'écrire un calcul valable pour **tous** les nombres.

**Conventions d'écriture.** On supprime le signe $\times$ devant une lettre ou une parenthèse : $3 \times x = 3x$ ; $5 \times (x + 2) = 5(x + 2)$ ; $x \times x = x^2$ ; $1 \times x = x$.

| Phrase | Expression |
|---|---|
| le double de $n$ | $2n$ |
| le carré de $n$ | $n^2$ |
| l'entier qui suit $n$ (successeur) | $n + 1$ |
| l'entier qui précède $n$ (prédécesseur) | $n - 1$ |
| un nombre pair | $2n$, avec $n$ entier |
| un nombre impair | $2n + 1$, avec $n$ entier |

**Calculer une valeur.** On remplace la lettre par le nombre, avec des parenthèses s'il est négatif.

> **Exemple.** Pour $x = -3$ : $2x^2 - 5x = 2 \times (-3)^2 - 5 \times (-3) = 18 + 15 = 33$.

**Contrôler une formule.** Avant de l'utiliser, on la teste sur un cas simple dont on connaît le résultat.

## 2. Réduire une expression

**Réduire** une somme, c'est regrouper les termes de même nature : les $x^2$ ensemble, les $x$ ensemble, les nombres ensemble.

> **Exemple.** $3x + 7 - 5x + 2 = -2x + 9$ et $4x^2 + x - x^2 + 6x = 3x^2 + 7x$.

**Produits.** $3x \times 2x = 6x^2$ et $-4 \times 5x = -20x$.

> **Attention.** $3x + 2$ ne se réduit pas : ce n'est pas $5x$. Et $x + x = 2x$, alors que $x \times x = x^2$.

**Supprimer des parenthèses** dans une somme :

- après un signe $+$, on garde les signes : $5 + (x - 3) = 5 + x - 3$ ;
- après un signe $-$, on change **tous** les signes : $5 - (x - 3) = 5 - x + 3$.

## 3. Développer

**Développer**, c'est transformer un produit en somme. Pour tous nombres $k$, $a$ et $b$ :
$$k(a + b) = ka + kb \qquad k(a - b) = ka - kb.$$

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 278 136" width="278" height="136" role="img" aria-label="Rectangle de largeur k partagé en deux rectangles de longueurs a et b" style="max-width:100%;min-width:278px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(34 28)"><line x1="0" y1="0" x2="210" y2="0" stroke="#1e2333" stroke-width="2" /><line x1="210" y1="0" x2="210" y2="80" stroke="#1e2333" stroke-width="2" /><line x1="210" y1="80" x2="0" y2="80" stroke="#1e2333" stroke-width="2" /><line x1="0" y1="80" x2="0" y2="0" stroke="#1e2333" stroke-width="2" /><line x1="130" y1="0" x2="130" y2="80" stroke="#1e2333" stroke-width="2" /><text x="65" y="-8" fill="#27489b" text-anchor="middle" >a</text><text x="170" y="-8" fill="#27489b" text-anchor="middle" >b</text><text x="-14" y="45" fill="#27489b" text-anchor="middle" >k</text><text x="65" y="45" fill="#27489b" text-anchor="middle" >ka</text><text x="170" y="45" fill="#27489b" text-anchor="middle" >kb</text></g></svg></div>

*Avec des nombres positifs, l'aire du grand rectangle se calcule de deux façons : $k(a + b)$ ou $ka + kb$.*

> **Exemple.** $4(2x - 5) = 8x - 20$ ; $-3(x + 6) = -3x - 18$ ; $2x(x + 7) = 2x^2 + 14x$.

## 4. Factoriser

**Factoriser**, c'est transformer une somme en produit. On cherche un **facteur commun** à tous les termes :
$$ka + kb = k(a + b).$$

> **Exemple.** $6x + 15 = 3 \times 2x + 3 \times 5 = 3(2x + 5)$.

> **Exemple.** $x^2 - 8x = x \times x - x \times 8 = x(x - 8)$ ; $7x + 7 = 7 \times x + 7 \times 1 = 7(x + 1)$.

Réduire, c'est aussi factoriser : $3x + 5x = (3 + 5)x = 8x$.

## 5. Démontrer avec le calcul littéral

Des exemples ne suffisent pas pour démontrer qu'une propriété est **toujours** vraie. On utilise une lettre qui représente n'importe quel nombre.

> **Exemple.** *La somme de trois entiers consécutifs est un multiple de $3$.* On note $n$ le premier entier. La somme est $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$. Comme $n + 1$ est entier, c'est un multiple de $3$.

> **Exemple.** *La somme de deux nombres impairs est paire.* On les écrit $2n + 1$ et $2p + 1$, avec $n$ et $p$ entiers. La somme est $2n + 2p + 2 = 2(n + p + 1)$ : c'est un nombre pair.

Pour montrer qu'une affirmation est **fausse**, un seul **contre-exemple** suffit.

## 6. Équations du premier degré

**Vocabulaire.** Une **équation** est une égalité qui contient une lettre, l'**inconnue**. **Résoudre** l'équation, c'est trouver toutes les valeurs de l'inconnue pour lesquelles l'égalité est vraie : ce sont les **solutions**.

**Règles.** Une équation garde les mêmes solutions :

- si on ajoute ou soustrait un même nombre aux deux membres ;
- si on multiplie ou divise les deux membres par un même nombre **non nul**.

> **Exemple ($ax + b = c$).** $3x + 5 = -7$. On soustrait $5$ : $3x = -12$. On divise par $3$ : $x = -4$. Vérification : $3 \times (-4) + 5 = -7$.

> **Exemple ($ax + b = cx + d$).** $7x - 4 = 2x + 11$. On soustrait $2x$ : $5x - 4 = 11$. On ajoute $4$ : $5x = 15$. On divise par $5$ : $x = 3$. Vérification : $7 \times 3 - 4 = 17$ et $2 \times 3 + 11 = 17$.

## 7. Mettre un problème en équation

1. **Choisir** l'inconnue et dire ce qu'elle représente.
2. **Traduire** l'énoncé par une équation.
3. **Résoudre** l'équation.
4. **Conclure** par une phrase, après avoir vérifié avec l'énoncé.

> **Exemple.** Un taxi A demande $4$ € plus $2$ € par kilomètre, un taxi B demande $1$ € plus $2{,}50$ € par kilomètre. Pour quelle distance les prix sont-ils égaux ? On note $x$ la distance en km : $2x + 4 = 2{,}5x + 1$. Donc $3 = 0{,}5x$ et $x = 6$. Les prix sont égaux pour $6$ km ($16$ € chacun).

**Avec un tableur.** On calcule les deux membres pour plusieurs valeurs de $x$ et on repère celle qui les rend égaux. Si l'égalité se produit entre deux valeurs, on obtient un encadrement de la solution.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Réduire

Réduire chaque expression.

- a) $5x + 3x$
- b) $7x - 9x$
- c) $4x \times 3x$
- d) $2x + 8 - 6x - 3$
- e) $x^2 + 4x + 2x^2 - x$

<details><summary>Corrigé</summary>

a) $8x$ ; b) $-2x$ ; c) $12x^2$ ; d) $-4x + 5$ ; e) $3x^2 + 3x$.

</details>

### Exercice 2 · ★☆☆☆☆ — Développer

Développer.

- a) $5(x + 4)$
- b) $3(2x - 7)$
- c) $-2(x - 6)$
- d) $x(x + 9)$

<details><summary>Corrigé</summary>

a) $5x + 20$ ; b) $6x - 21$ ; c) $-2x + 12$ ; d) $x^2 + 9x$.

</details>

### Exercice 3 · ★★☆☆☆ — Factoriser

Factoriser.

- a) $4x + 12$
- b) $10x - 25$
- c) $x^2 + 6x$
- d) $9x^2 - 3x$

<details><summary>Corrigé</summary>

a) $4(x + 3)$ ; b) $5(2x - 5)$ ; c) $x(x + 6)$ ; d) $3x(3x - 1)$.

</details>

### Exercice 4 · ★★☆☆☆ — Résoudre

Résoudre chaque équation et vérifier.

- a) $4x + 9 = 1$
- b) $5 - 2x = 11$
- c) $6x - 7 = 2x + 5$
- d) $3(x - 2) = 9$

<details><summary>Corrigé</summary>

a) $4x = -8$, donc $x = -2$.

b) $-2x = 6$, donc $x = -3$. Vérification : $5 + 6 = 11$.

c) $4x = 12$, donc $x = 3$. Vérification : $11$ et $11$.

d) $x - 2 = 3$, donc $x = 5$.

</details>

### Exercice 5 · ★★☆☆☆ — Tester une égalité

L'égalité $x^2 + 6 = 5x$ est-elle vraie pour $x = 2$ ? pour $x = 3$ ? pour $x = 4$ ?

<details><summary>Corrigé</summary>

$x = 2$ : $10$ et $10$, vraie. $x = 3$ : $15$ et $15$, vraie. $x = 4$ : $22$ et $20$, fausse.

L'égalité n'est donc pas vraie pour tous les nombres.

</details>

### Exercice 6 · ★★★☆☆ — Développer et réduire

Développer et réduire.

1. $A = 3(x + 5) + 2(4x - 1)$
2. $B = 7 - (2x - 3)$
3. $C = 5(x - 2) - 3(x - 4)$

<details><summary>Corrigé</summary>

1. $A = 3x + 15 + 8x - 2 = 11x + 13$.
2. $B = 7 - 2x + 3 = -2x + 10$.
3. $C = 5x - 10 - 3x + 12 = 2x + 2$.

</details>

### Exercice 7 · ★★★☆☆ — Rectangle et triangle

Un rectangle a pour largeur $x$ et pour longueur $x + 5$ (en cm).

1. Exprimer son périmètre en fonction de $x$, sous forme réduite.
2. Exprimer son aire sous forme développée.
3. Pour quelle valeur de $x$ son périmètre est-il égal à celui d'un triangle équilatéral de côté $12$ cm ?

<details><summary>Corrigé</summary>

1. $2(x + x + 5) = 2(2x + 5) = 4x + 10$.
2. $x(x + 5) = x^2 + 5x$.
3. Le périmètre du triangle est $36$ cm. $4x + 10 = 36$ donne $4x = 26$, donc $x = 6{,}5$ cm.

</details>

### Exercice 8 · ★★★☆☆ — Les âges

Aujourd'hui, Karim a $13$ ans et sa mère a $41$ ans. Dans combien d'années l'âge de sa mère sera-t-il le double du sien ?

<details><summary>Corrigé</summary>

On note $x$ le nombre d'années cherché. Dans $x$ années, Karim aura $13 + x$ ans et sa mère $41 + x$ ans.

$41 + x = 2(13 + x)$, soit $41 + x = 26 + 2x$, donc $x = 15$.

Dans $15$ ans, Karim aura $28$ ans et sa mère $56$ ans : c'est bien le double.

</details>

### Exercice 9 · ★★★★☆ — Un tour de magie

- Choisir un nombre.
- Lui ajouter $3$.
- Multiplier le résultat par $4$.
- Soustraire le quadruple du nombre de départ.

1. Tester avec $2$ et avec $-5$.
2. Quelle conjecture peut-on faire ? La démontrer.

<details><summary>Corrigé</summary>

1. Avec $2$ : $5$, $20$, puis $20 - 8 = 12$. Avec $-5$ : $-2$, $-8$, puis $-8 - (-20) = 12$.
2. Il semble que le résultat soit toujours $12$. Avec un nombre $x$ quelconque : $4(x + 3) - 4x = 4x + 12 - 4x = 12$. La conjecture est démontrée.

</details>

### Exercice 10 · ★★★★☆ — Pairs et impairs

1. Démontrer que la somme d'un nombre pair et d'un nombre impair est impaire.
2. Démontrer que la somme de deux entiers consécutifs est impaire.
3. « La somme de quatre entiers consécutifs est un multiple de $4$. » Vrai ou faux ?

<details><summary>Corrigé</summary>

1. On les écrit $2n$ et $2p + 1$, avec $n$ et $p$ entiers. La somme est $2(n + p) + 1$ : elle est impaire.
2. $n + (n + 1) = 2n + 1$ : c'est un nombre impair.
3. Faux. Contre-exemple : $1 + 2 + 3 + 4 = 10$, qui n'est pas un multiple de $4$. (En fait, la somme vaut $4n + 6$ : elle n'est jamais multiple de $4$.)

</details>

### Exercice 11 · ★★★★☆ — Chercher avec un tableur

On cherche un nombre $x$ tel que $x^2 + x = 50$.

| $x$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|
| $x^2 + x$ | $30$ | $42$ | $56$ | $72$ |

1. Entre quels entiers semble se trouver une solution ?
2. Calculer $x^2 + x$ pour $x = 6{,}5$ et $x = 6{,}6$. Conclure.

<details><summary>Corrigé</summary>

1. $42 < 50 < 56$ : entre $6$ et $7$.
2. $6{,}5^2 + 6{,}5 = 48{,}75$ et $6{,}6^2 + 6{,}6 = 50{,}16$ : une solution est comprise entre $6{,}5$ et $6{,}6$.

</details>

### Exercice 12 · ★★★★★ — Nombres à deux chiffres retournés

On choisit un nombre à deux chiffres, puis on échange ses chiffres (par exemple $73$ et $37$).

1. Calculer la somme des deux nombres pour $73$, puis pour $52$. Par quel nombre ces sommes sont-elles divisibles ?
2. Un nombre a pour chiffre des dizaines $d$ et pour chiffre des unités $u$. L'écrire en fonction de $d$ et $u$.
3. Démontrer la conjecture.
4. Que peut-on dire de la différence des deux nombres ?

<details><summary>Corrigé</summary>

1. $73 + 37 = 110 = 11 \times 10$ et $52 + 25 = 77 = 11 \times 7$ : elles sont divisibles par $11$.
2. $10d + u$.
3. Le nombre retourné est $10u + d$. La somme est $10d + u + 10u + d = 11d + 11u = 11(d + u)$ : c'est un multiple de $11$.
4. $(10d + u) - (10u + d) = 9d - 9u = 9(d - u)$ : c'est un multiple de $9$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Réduire $3x + 2x$ <details><summary>Réponse</summary>$5x$</details>
2. $3x \times 2x$ <details><summary>Réponse</summary>$6x^2$</details>
3. Réduire $x + x$ <details><summary>Réponse</summary>$2x$</details>
4. Développer $6(x + 2)$ <details><summary>Réponse</summary>$6x + 12$</details>
5. Développer $-(x - 4)$ <details><summary>Réponse</summary>$-x + 4$</details>
6. Factoriser $5x + 20$ <details><summary>Réponse</summary>$5(x + 4)$</details>
7. Factoriser $x^2 + 3x$ <details><summary>Réponse</summary>$x(x + 3)$</details>
8. Résoudre $4x = 28$ <details><summary>Réponse</summary>$x = 7$</details>
9. Résoudre $x + 9 = 2$ <details><summary>Réponse</summary>$x = -7$</details>
10. Résoudre $2x + 1 = 11$ <details><summary>Réponse</summary>$x = 5$</details>
11. Valeur de $x^2 - 1$ pour $x = -4$ <details><summary>Réponse</summary>$15$</details>
12. Successeur de $n + 1$ <details><summary>Réponse</summary>$n + 2$</details>
13. Le triple de $x$, augmenté de $5$ <details><summary>Réponse</summary>$3x + 5$</details>
14. $2$ est-il solution de $5x - 4 = 3x$ ? <details><summary>Réponse</summary>Oui : $6 = 6$.</details>
15. Écriture d'un nombre impair <details><summary>Réponse</summary>$2n + 1$, avec $n$ entier</details>

# Fiches méthodes

## Développer et réduire

1. Multiplier le facteur par **chaque** terme de la parenthèse, en respectant les signes.
2. Regrouper les termes en $x^2$, les termes en $x$ et les nombres.
3. Contrôler avec une valeur : les deux écritures doivent donner le même résultat.

**Exemple.** $2(3x - 1) - 4x = 6x - 2 - 4x = 2x - 2$. Pour $x = 1$ : $2 \times 2 - 4 = 0$ et $2 - 2 = 0$.

## Factoriser avec un facteur commun

1. Écrire chaque terme comme un produit et repérer le facteur commun.
2. Le mettre devant une parenthèse, et y écrire ce qui reste de chaque terme (il reste $1$ si le terme est le facteur lui-même).
3. Contrôler en développant.

**Exemple.** $8x + 4 = 4 \times 2x + 4 \times 1 = 4(2x + 1)$.

## Résoudre une équation du premier degré

1. Développer et réduire chaque membre si besoin.
2. Regrouper les termes en $x$ dans un membre, puis les nombres dans l'autre.
3. Diviser par le nombre qui multiplie $x$.
4. Vérifier en remplaçant $x$ dans l'équation de départ.

**Exemple.** $2x + 9 = 5x - 3$ donne $9 = 3x - 3$, puis $12 = 3x$ et $x = 4$. Vérification : $17$ et $17$.

## Démontrer une propriété avec des lettres

1. Choisir une lettre et préciser ce qu'elle représente (« $n$ est un entier »).
2. Traduire la situation par une expression.
3. Développer, réduire ou factoriser pour obtenir la forme voulue : $2 \times \dots$ pour un nombre pair, $3 \times \dots$ pour un multiple de $3$.

**Exemple.** Double de $n$ plus double de $n + 1$ : $2n + 2(n + 1) = 4n + 2 = 2(2n + 1)$, toujours pair.

## Mettre un problème en équation

1. Lire la question et nommer $x$ ce qu'on cherche.
2. Exprimer les autres quantités en fonction de $x$.
3. Chercher deux quantités égales : elles donnent l'équation.
4. Résoudre, vérifier avec l'énoncé et répondre par une phrase.
