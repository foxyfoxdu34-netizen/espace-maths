# Cours

## 1. Expériences liées au hasard

Quand on lance un dé, on connaît tous les résultats possibles, mais on ne peut pas prévoir lequel sortira : c'est une **expérience aléatoire**. Chaque résultat possible s'appelle une **issue**.

> **Exemple.** En lançant une pièce, il y a deux issues : pile et face. En lançant un dé, il y en a six : $1$, $2$, $3$, $4$, $5$ et $6$.

Un **évènement** peut être :

- **impossible** : obtenir $8$ avec un dé ordinaire ;
- **certain** : obtenir un nombre plus petit que $7$ avec ce dé ;
- **possible**, plus ou moins probable.

## 2. La probabilité est un nombre

**Définition.** La **probabilité** d'un évènement est un nombre compris entre $0$ et $1$ qui mesure ses chances de se réaliser.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 440 74" width="440" height="74" role="img" aria-label="Échelle de probabilité de 0 à 1" style="max-width:100%;min-width:430px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="8" y1="40" x2="428" y2="40" stroke="#1e2333" stroke-width="1.5" /><polygon points="434,40 424,35.5 424,44.5" fill="#1e2333"/><line x1="22" y1="35" x2="22" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="119.5" y1="35" x2="119.5" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="217" y1="35" x2="217" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="314.5" y1="35" x2="314.5" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="412" y1="35" x2="412" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="22" y1="32" x2="22" y2="48" stroke="#1e2333" stroke-width="2" /><text x="22" y="63" fill="#1e2333" text-anchor="middle" >0</text><line x1="217" y1="32" x2="217" y2="48" stroke="#1e2333" stroke-width="2" /><text x="217" y="63" fill="#1e2333" text-anchor="middle" >0,5</text><line x1="412" y1="32" x2="412" y2="48" stroke="#1e2333" stroke-width="2" /><text x="412" y="63" fill="#1e2333" text-anchor="middle" >1</text><circle cx="22" cy="40" r="4" fill="#b3261e"/><text x="6" y="24" fill="#b3261e" text-anchor="start" font-weight="bold">impossible</text><circle cx="217" cy="40" r="4" fill="#b3261e"/><text x="217" y="24" fill="#b3261e" text-anchor="middle" font-weight="bold">pile</text><circle cx="412" cy="40" r="4" fill="#b3261e"/><text x="412" y="24" fill="#b3261e" text-anchor="middle" font-weight="bold">certain</text></svg></div>

- Probabilité $0$ : l'évènement est impossible.
- Probabilité $1$ : l'évènement est certain.
- Probabilité $\dfrac{1}{2}$ : il a autant de chances de se réaliser que de ne pas se réaliser.

« Une chance sur quatre » se traduit par la probabilité $\dfrac{1}{4}$, que l'on peut aussi écrire $0{,}25$ ou $25\,\%$.

> **Attention.** Une probabilité ne peut jamais être plus grande que $1$, ni dépasser $100\,\%$.

## 3. Calculer une probabilité

Quand toutes les issues ont **la même chance** de se produire :
$$\text{probabilité} = \frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}.$$

> **Exemple.** Avec un dé équilibré, la probabilité d'obtenir $3$ est $\dfrac{1}{6}$. La probabilité d'obtenir un nombre pair est $\dfrac{3}{6} = \dfrac{1}{2}$, car $2$, $4$ et $6$ conviennent.

> **Exemple.** Un sac contient $2$ billes rouges et $8$ billes bleues, identiques au toucher. La probabilité de tirer une rouge est $\dfrac{2}{10} = 0{,}2 = 20\,\%$.

> **Attention.** Avec ce sac, il y a deux couleurs, mais on n'a pas une chance sur deux de tirer une rouge : on compte les **billes**, pas les couleurs.

**Deux épreuves à la suite.** Pour trouver toutes les issues, on fait un tableau ou un arbre. En lançant deux fois une pièce, il y a quatre issues : pile-pile, pile-face, face-pile et face-face. La probabilité d'obtenir deux fois pile est $\dfrac{1}{4}$.

## 4. Répéter une expérience

Quand on répète une expérience, on compare le résultat observé au résultat attendu.

> **Exemple.** On lance une pièce équilibrée. La probabilité d'obtenir pile est $0{,}5$.
>
> | Nombre de lancers | $10$ | $100$ | $1\,000$ |
> |---|---|---|---|
> | Nombre de piles observé | $7$ | $54$ | $508$ |
> | Proportion de piles | $0{,}7$ | $0{,}54$ | $0{,}508$ |

Avec peu de lancers, la proportion observée peut être loin de la probabilité. Avec un **grand nombre** de lancers, elle s'en rapproche en général.

**Le hasard n'a pas de mémoire.** Si on a obtenu quatre fois « pile » de suite, la probabilité d'obtenir « pile » au lancer suivant est toujours $\dfrac{1}{2}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Possible, impossible, certain

On lance un dé ordinaire. Dire si l'évènement est impossible, certain ou possible sans être certain.

1. Obtenir $6$.
2. Obtenir $0$.
3. Obtenir un nombre inférieur ou égal à $6$.
4. Obtenir un nombre impair.

<details><summary>Corrigé</summary>

1. Possible ; 2. impossible ; 3. certain ; 4. possible.

</details>

### Exercice 2 · ★☆☆☆☆ — Traduire

Écrire chaque probabilité sous forme de fraction, puis de pourcentage.

1. Une chance sur deux.
2. Trois chances sur quatre.
3. Une chance sur dix.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{2} = 50\,\%$ ; 2. $\dfrac{3}{4} = 75\,\%$ ; 3. $\dfrac{1}{10} = 10\,\%$.

</details>

### Exercice 3 · ★★☆☆☆ — Une roue

Une roue est partagée en $8$ secteurs égaux : $3$ rouges, $4$ bleus et $1$ vert. On fait tourner la roue.

1. Quelle est la probabilité d'obtenir le vert ? le rouge ?
2. Quelle couleur a une chance sur deux de sortir ?
3. Quelle est la probabilité de ne pas obtenir le vert ?

<details><summary>Corrigé</summary>

1. $\dfrac{1}{8}$ ; $\dfrac{3}{8}$.
2. Le bleu : $\dfrac{4}{8} = \dfrac{1}{2}$.
3. $3 + 4 = 7$ secteurs conviennent : $\dfrac{7}{8}$.

</details>

### Exercice 4 · ★★☆☆☆ — Les lettres d'un mot

On écrit chaque lettre du mot BANANE sur un papier, puis on tire un papier au hasard. Quelle est la probabilité de tirer :

1. la lettre B ;
2. la lettre N ;
3. une voyelle ;
4. la lettre Z ?

<details><summary>Corrigé</summary>

Il y a $6$ papiers.

1. $\dfrac{1}{6}$.
2. $\dfrac{2}{6} = \dfrac{1}{3}$.
3. A, A et E : $\dfrac{3}{6} = \dfrac{1}{2}$.
4. $0$.

</details>

### Exercice 5 · ★★★☆☆ — Quel sac choisir ?

On gagne en tirant une boule dorée. Le sac A contient $3$ dorées sur $10$ boules. Le sac B contient $5$ dorées sur $20$ boules. Quel sac faut-il choisir ?

<details><summary>Corrigé</summary>

Sac A : $\dfrac{3}{10} = 0{,}3$. Sac B : $\dfrac{5}{20} = 0{,}25$. Il vaut mieux choisir le sac A, même s'il contient moins de boules dorées.

</details>

### Exercice 6 · ★★★☆☆ — Deux lancers

On lance deux fois de suite une pièce équilibrée.

1. Écrire toutes les issues possibles.
2. Quelle est la probabilité d'obtenir une fois pile et une fois face, dans n'importe quel ordre ?
3. Quelle est la probabilité d'obtenir au moins une fois pile ?

<details><summary>Corrigé</summary>

1. PP, PF, FP et FF.
2. PF et FP : $\dfrac{2}{4} = \dfrac{1}{2}$.
3. PP, PF et FP : $\dfrac{3}{4}$.

</details>

### Exercice 7 · ★★★☆☆ — Des lancers de dé

Mia a lancé un dé $60$ fois.

| Face | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| Effectif | $9$ | $12$ | $8$ | $11$ | $7$ | $13$ |

1. Si le dé est équilibré, combien de fois environ peut-on s'attendre à obtenir chaque face ?
2. Mia dit : « Le $6$ est sorti $13$ fois, donc le dé est truqué. » A-t-elle raison ?
3. Comment pourrait-elle mieux vérifier ?

<details><summary>Corrigé</summary>

1. $\dfrac{1}{6} \times 60 = 10$ fois environ.
2. Non : des écarts comme $7$ ou $13$ sont normaux avec $60$ lancers.
3. En lançant le dé un très grand nombre de fois et en regardant si chaque proportion s'approche de $\dfrac{1}{6}$.

</details>

### Exercice 8 · ★★★★☆ — Remplir un sac

Un sac contient $20$ jetons rouges, verts ou jaunes. La probabilité de tirer un rouge est $\dfrac{1}{4}$ et celle de tirer un vert est $0{,}4$.

1. Combien y a-t-il de jetons de chaque couleur ?
2. Quelle est la probabilité de tirer un jaune ?

<details><summary>Corrigé</summary>

1. Rouges : $\dfrac{1}{4} \times 20 = 5$. Verts : $0{,}4 \times 20 = 8$. Jaunes : $20 - 5 - 8 = 7$.
2. $\dfrac{7}{20} = 0{,}35$.

</details>

### Exercice 9 · ★★★★★ — La somme de deux dés

On lance deux dés équilibrés à $4$ faces, numérotées de $1$ à $4$, et on ajoute les deux nombres.

1. Faire un tableau à double entrée de toutes les sommes.
2. Quelle somme a la plus grande probabilité ? Combien vaut cette probabilité ?
3. Quelle est la probabilité d'obtenir une somme égale à $8$ ?

<details><summary>Corrigé</summary>

1.

| $+$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $1$ | $2$ | $3$ | $4$ | $5$ |
| $2$ | $3$ | $4$ | $5$ | $6$ |
| $3$ | $4$ | $5$ | $6$ | $7$ |
| $4$ | $5$ | $6$ | $7$ | $8$ |

2. La somme $5$, qui apparaît $4$ fois sur $16$ : $\dfrac{4}{16} = \dfrac{1}{4}$.
3. Une seule case : $\dfrac{1}{16}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Probabilité d'un évènement certain <details><summary>Réponse</summary>$1$</details>
2. Probabilité d'un évènement impossible <details><summary>Réponse</summary>$0$</details>
3. Probabilité d'obtenir pile avec une pièce équilibrée <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
4. Probabilité d'obtenir $4$ avec un dé équilibré <details><summary>Réponse</summary>$\dfrac{1}{6}$</details>
5. « Trois chances sur dix » en nombre décimal <details><summary>Réponse</summary>$0{,}3$</details>
6. « Une chance sur quatre » en pourcentage <details><summary>Réponse</summary>$25\,\%$</details>
7. $1{,}2$ peut-il être une probabilité ? <details><summary>Réponse</summary>Non</details>
8. $3$ billes noires sur $5$ billes : probabilité de tirer une noire <details><summary>Réponse</summary>$\dfrac{3}{5}$</details>
9. Le plus probable : $\dfrac{1}{3}$ ou $\dfrac{1}{2}$ <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
10. Nombre d'issues quand on lance deux fois une pièce <details><summary>Réponse</summary>$4$</details>
11. Trois « face » de suite : probabilité d'obtenir « face » ensuite <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
12. $100$ lancers d'une pièce : nombre de piles attendu, environ <details><summary>Réponse</summary>$50$</details>

# Fiches méthodes

## Calculer une probabilité simple

1. Vérifier que toutes les issues ont la même chance de se produire.
2. Compter toutes les issues : c'est le dénominateur.
3. Compter les issues favorables : c'est le numérateur.
4. Écrire la fraction, la simplifier si possible, et vérifier que le résultat est entre $0$ et $1$.

## Comparer deux probabilités

1. Calculer chaque probabilité sous forme de fraction.
2. Écrire les deux fractions avec le même dénominateur, ou les transformer en nombres décimaux.
3. Comparer : la plus grande probabilité correspond à l'évènement qui a le plus de chances de se réaliser.

## Trouver toutes les issues de deux épreuves

1. Faire un tableau à double entrée : première épreuve en lignes, seconde en colonnes.
2. Remplir toutes les cases. Le nombre de cases est le nombre d'issues.
3. Entourer les cases favorables et les compter.

## Comparer une expérience répétée à une probabilité

1. Calculer la probabilité.
2. La multiplier par le nombre d'essais pour trouver l'effectif attendu.
3. Comparer avec l'effectif observé : un écart est normal, surtout avec peu d'essais.
