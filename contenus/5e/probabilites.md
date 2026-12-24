# Cours

## 1. Expérience aléatoire

**Définitions.**

- Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles, sans pouvoir prévoir lequel se produira.
- Chaque résultat possible est une **issue**.
- Un **évènement** est formé d'une ou de plusieurs issues.

> **Exemple.** On lance un dé à six faces. Les issues sont $1$, $2$, $3$, $4$, $5$ et $6$. « Obtenir un nombre pair » est un évènement, formé des issues $2$, $4$ et $6$.

On dit que l'évènement est **réalisé** quand l'issue obtenue en fait partie.

## 2. Probabilité d'un évènement

La **probabilité** d'un évènement est un nombre compris entre $0$ et $1$ qui mesure sa chance de se réaliser.

- Un évènement **impossible** a pour probabilité $0$.
- Un évènement **certain** a pour probabilité $1$.
- Plus la probabilité est proche de $1$, plus l'évènement a de chances de se réaliser.

**Échelle de probabilité.**

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 440 74" width="440" height="74" role="img" aria-label="Échelle de probabilité de 0 à 1" style="max-width:100%;min-width:430px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="8" y1="40" x2="428" y2="40" stroke="#1e2333" stroke-width="1.5" /><polygon points="434,40 424,35.5 424,44.5" fill="#1e2333"/><line x1="22" y1="35" x2="22" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="119.5" y1="35" x2="119.5" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="217" y1="35" x2="217" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="314.5" y1="35" x2="314.5" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="412" y1="35" x2="412" y2="45" stroke="#1e2333" stroke-width="1.3" /><line x1="22" y1="32" x2="22" y2="48" stroke="#1e2333" stroke-width="2" /><text x="22" y="63" fill="#1e2333" text-anchor="middle" >0</text><line x1="217" y1="32" x2="217" y2="48" stroke="#1e2333" stroke-width="2" /><text x="217" y="63" fill="#1e2333" text-anchor="middle" >0,5</text><line x1="412" y1="32" x2="412" y2="48" stroke="#1e2333" stroke-width="2" /><text x="412" y="63" fill="#1e2333" text-anchor="middle" >1</text><circle cx="22" cy="40" r="4" fill="#b3261e"/><text x="6" y="24" fill="#b3261e" text-anchor="start" font-weight="bold">impossible</text><circle cx="217" cy="40" r="4" fill="#b3261e"/><text x="217" y="24" fill="#b3261e" text-anchor="middle" font-weight="bold">pile</text><circle cx="412" cy="40" r="4" fill="#b3261e"/><text x="412" y="24" fill="#b3261e" text-anchor="middle" font-weight="bold">certain</text></svg></div>

Une probabilité s'écrit sous forme de fraction, de nombre décimal ou de pourcentage.

> **Exemple.** « Une chance sur quatre » : la probabilité est $\dfrac{1}{4} = 0{,}25 = 25\,\%$.

## 3. Équiprobabilité

**Définition.** Quand toutes les issues ont la même chance de se produire, on dit qu'il y a **équiprobabilité**. C'est le cas avec une pièce ou un dé **équilibrés**, ou avec un tirage au hasard de boules identiques au toucher.

**Propriété.** S'il y a équiprobabilité, la probabilité d'un évènement est :
$$\frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}.$$

On note $P(A)$ la probabilité de l'évènement $A$.

> **Exemple.** Dé équilibré : la probabilité d'obtenir $5$ est $\dfrac{1}{6}$. La probabilité d'obtenir un nombre pair est $\dfrac{3}{6} = \dfrac{1}{2}$.

> **Exemple.** Une urne contient $3$ boules rouges, $5$ vertes et $2$ bleues. La probabilité de tirer une verte est $\dfrac{5}{10} = 0{,}5$.

> **Attention.** On compte les **boules**, pas les couleurs. Il y a trois couleurs, mais la probabilité de tirer une rouge n'est pas $\dfrac{1}{3}$.

## 4. Évènement contraire

L'évènement contraire de $A$ est réalisé quand $A$ ne l'est pas. La somme de leurs probabilités est $1$.

> **Exemple.** La probabilité d'obtenir $6$ avec un dé est $\dfrac{1}{6}$. La probabilité de ne pas obtenir $6$ est $1 - \dfrac{1}{6} = \dfrac{5}{6}$.

## 5. Répéter une expérience : les fréquences

Quand on répète une expérience, on note les résultats dans un tableau d'effectifs, puis on calcule les **fréquences**.

> **Exemple.** On lance $50$ fois une pièce.
>
> | Issue | Pile | Face |
> |---|---|---|
> | Effectif | $27$ | $23$ |
> | Fréquence | $0{,}54$ | $0{,}46$ |

La fréquence observée n'est pas égale à la probabilité, mais quand on répète un **grand nombre** de fois l'expérience, elle s'en rapproche en général.

> **Attention.** Le hasard n'a pas de mémoire. Après cinq « pile » de suite, la probabilité d'obtenir « pile » au lancer suivant est toujours $\dfrac{1}{2}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Le vocabulaire

On fait tourner une roue partagée en $8$ secteurs égaux numérotés de $1$ à $8$.

1. Quelles sont les issues de cette expérience ?
2. Quelles issues réalisent l'évènement « obtenir un multiple de $3$ » ?
3. Donner un évènement impossible et un évènement certain.

<details><summary>Corrigé</summary>

1. $1$, $2$, $3$, $4$, $5$, $6$, $7$ et $8$.
2. $3$ et $6$.
3. Par exemple, « obtenir $10$ » est impossible et « obtenir un nombre inférieur à $9$ » est certain.

</details>

### Exercice 2 · ★☆☆☆☆ — Sur l'échelle

Ranger ces évènements du moins probable au plus probable.

- A : obtenir « face » avec une pièce équilibrée.
- B : obtenir un $7$ avec un dé à six faces.
- C : ne pas gagner le gros lot du loto.
- D : obtenir $3$ avec un dé équilibré.
- E : obtenir dix fois de suite $1$ avec un dé équilibré.

<details><summary>Corrigé</summary>

B (impossible, $0$), E (presque impossible), D ($\dfrac{1}{6}$), A ($\dfrac{1}{2}$), C (presque certain).

</details>

### Exercice 3 · ★★☆☆☆ — Un tirage dans une urne

Une urne contient $4$ boules noires, $7$ blanches et $9$ jaunes. On tire une boule au hasard. Donner, sous forme de fraction, de nombre décimal et de pourcentage, la probabilité de tirer :

1. une boule noire ;
2. une boule blanche ;
3. une boule qui n'est pas jaune.

<details><summary>Corrigé</summary>

Il y a $20$ boules.

1. $\dfrac{4}{20} = 0{,}2 = 20\,\%$.
2. $\dfrac{7}{20} = 0{,}35 = 35\,\%$.
3. $\dfrac{11}{20} = 0{,}55 = 55\,\%$.

</details>

### Exercice 4 · ★★☆☆☆ — Un dé à douze faces

On lance un dé équilibré à $12$ faces numérotées de $1$ à $12$. Calculer la probabilité d'obtenir :

1. $8$ ;
2. un multiple de $4$ ;
3. un nombre strictement supérieur à $9$ ;
4. un nombre qui n'est pas un multiple de $4$.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{12}$.
2. $4$, $8$ et $12$ : $\dfrac{3}{12} = \dfrac{1}{4}$.
3. $10$, $11$ et $12$ : $\dfrac{3}{12} = \dfrac{1}{4}$.
4. $1 - \dfrac{1}{4} = \dfrac{3}{4}$.

</details>

### Exercice 5 · ★★☆☆☆ — Un jeu de cartes

On tire au hasard une carte dans un jeu de $32$ cartes ($8$ cartes par couleur : cœur, carreau, trèfle, pique ; il y a $4$ rois, un par couleur). Quelle est la probabilité de tirer :

1. un cœur ?
2. un roi ?
3. le roi de cœur ?

<details><summary>Corrigé</summary>

1. $\dfrac{8}{32} = \dfrac{1}{4}$.
2. $\dfrac{4}{32} = \dfrac{1}{8}$.
3. $\dfrac{1}{32}$.

</details>

### Exercice 6 · ★★★☆☆ — Quelle urne choisir ?

On gagne si l'on tire une boule rouge. L'urne A contient $3$ rouges et $5$ noires. L'urne B contient $4$ rouges et $8$ noires. Laquelle choisir ?

<details><summary>Corrigé</summary>

Urne A : $\dfrac{3}{8} = 0{,}375$. Urne B : $\dfrac{4}{12} = \dfrac{1}{3} \approx 0{,}333$. On choisit l'urne A, même si elle contient moins de boules rouges.

</details>

### Exercice 7 · ★★★☆☆ — Lancers et fréquences

On lance $200$ fois un dé.

| Face | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| Effectif | $30$ | $36$ | $32$ | $34$ | $28$ | $40$ |

1. Vérifier l'effectif total.
2. Calculer la fréquence de la face $6$, puis celle de l'évènement « nombre pair ».
3. Comparer avec les probabilités pour un dé équilibré. Peut-on affirmer que le dé est truqué ?

<details><summary>Corrigé</summary>

1. $30 + 36 + 32$ $+\ 34 + 28 + 40 = 200$.
2. Face $6$ : $\dfrac{40}{200} = 0{,}2$. Nombre pair : $\dfrac{36 + 34 + 40}{200} = \dfrac{110}{200} = 0{,}55$.
3. Les probabilités sont $\dfrac{1}{6} \approx 0{,}17$ et $0{,}5$. Les écarts sont faibles : ils peuvent venir du hasard. On ne peut pas affirmer que le dé est truqué ; il faudrait faire beaucoup plus de lancers.

</details>

### Exercice 8 · ★★★☆☆ — Composer une urne

Une urne contient des boules rouges et des boules bleues, $24$ en tout. La probabilité de tirer une boule rouge est $\dfrac{3}{8}$.

1. Combien y a-t-il de boules rouges ? de boules bleues ?
2. Quelle est la probabilité de tirer une boule bleue ?

<details><summary>Corrigé</summary>

1. $24 \div 8 \times 3 = 9$ rouges et $15$ bleues.
2. $\dfrac{15}{24} = \dfrac{5}{8}$, ou bien $1 - \dfrac{3}{8} = \dfrac{5}{8}$.

</details>

### Exercice 9 · ★★★★☆ — Des lettres dans un sac

Dans un sac, on met des papiers portant chacun une lettre du mot MATHEMATIQUES. On tire un papier au hasard.

1. Combien y a-t-il de papiers ?
2. Quelle est la probabilité d'obtenir la lettre M ?
3. Quelle est la probabilité d'obtenir une voyelle ?
4. Quelles autres lettres ont la même probabilité que M d'être tirées ?

<details><summary>Corrigé</summary>

1. $13$ papiers.
2. Deux M : $\dfrac{2}{13}$.
3. A, E, A, I, U, E : $6$ voyelles, soit $\dfrac{6}{13}$.
4. A, T et E, qui apparaissent aussi deux fois.

</details>

### Exercice 10 · ★★★★☆ — Deux pièces

On lance deux pièces équilibrées, une rouge et une bleue.

1. Écrire toutes les issues possibles, par exemple « pile, face ».
2. Quelle est la probabilité d'obtenir deux fois « pile » ?
3. Alex dit : « Il y a trois possibilités : deux piles, deux faces, ou un de chaque. La probabilité d'avoir un de chaque est donc $\dfrac{1}{3}$. » A-t-il raison ?

<details><summary>Corrigé</summary>

1. (pile, pile), (pile, face), (face, pile) et (face, face) : $4$ issues équiprobables.
2. $\dfrac{1}{4}$.
3. Non : « un de chaque » correspond à deux issues, (pile, face) et (face, pile). La probabilité est $\dfrac{2}{4} = \dfrac{1}{2}$.

</details>

### Exercice 11 · ★★★★★ — La somme de deux dés

On lance deux dés équilibrés à six faces, un rouge et un vert, et on additionne les deux nombres.

1. Construire un tableau à double entrée des sommes. Combien a-t-il de cases ?
2. Quelle est la probabilité d'obtenir $2$ ? d'obtenir $7$ ?
3. Quelle somme a la plus grande probabilité ?
4. Quelle est la probabilité d'obtenir une somme supérieure ou égale à $10$ ?

<details><summary>Corrigé</summary>

1. $6 \times 6 = 36$ cases, toutes équiprobables.
2. Somme $2$ : une seule case, $\dfrac{1}{36}$. Somme $7$ : $6$ cases, $\dfrac{6}{36} = \dfrac{1}{6}$.
3. $7$.
4. Somme $10$ : $3$ cases ; $11$ : $2$ cases ; $12$ : $1$ case. En tout $6$ cases : $\dfrac{1}{6}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Probabilité d'un évènement certain <details><summary>Réponse</summary>$1$</details>
2. Probabilité d'un évènement impossible <details><summary>Réponse</summary>$0$</details>
3. Probabilité d'obtenir « pile » avec une pièce équilibrée <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
4. Probabilité d'obtenir $4$ avec un dé équilibré <details><summary>Réponse</summary>$\dfrac{1}{6}$</details>
5. Une chance sur cinq, en pourcentage <details><summary>Réponse</summary>$20\,\%$</details>
6. Probabilité d'obtenir un nombre impair avec un dé <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
7. Urne de $2$ rouges et $3$ noires : probabilité d'une rouge <details><summary>Réponse</summary>$\dfrac{2}{5}$</details>
8. $\dfrac{3}{4}$ en pourcentage <details><summary>Réponse</summary>$75\,\%$</details>
9. $P(A) = 0{,}3$ : probabilité du contraire <details><summary>Réponse</summary>$0{,}7$</details>
10. Une probabilité peut-elle valoir $1{,}2$ ? <details><summary>Réponse</summary>Non</details>
11. Résultat possible d'une expérience aléatoire <details><summary>Réponse</summary>Une issue</details>
12. $18$ fois « pile » sur $40$ lancers : fréquence <details><summary>Réponse</summary>$0{,}45$</details>
13. Ne pas gagner au loto : plutôt $0$, $0{,}5$ ou $1$ ? <details><summary>Réponse</summary>Proche de $1$</details>
14. Lettre au hasard dans PAPA : probabilité d'un A <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
15. Probabilité $\dfrac{1}{10}$ ou $\dfrac{1}{8}$ : la plus grande ? <details><summary>Réponse</summary>$\dfrac{1}{8}$</details>

# Fiches méthodes

## Calculer une probabilité

1. Vérifier que les issues sont équiprobables (« au hasard », « équilibré », « indiscernables au toucher »).
2. Compter toutes les issues.
3. Compter les issues favorables.
4. Écrire le quotient et simplifier.

**Exemple.** Un carton parmi $15$ cartons numérotés de $1$ à $15$ ; multiples de $5$ : $5$, $10$, $15$. Probabilité : $\dfrac{3}{15} = \dfrac{1}{5}$.

## Écrire une probabilité sous plusieurs formes

1. Fraction vers décimal : diviser le numérateur par le dénominateur.
2. Décimal vers pourcentage : multiplier par $100$.
3. « $a$ chances sur $b$ » s'écrit $\dfrac{a}{b}$.

**Exemple.** $3$ chances sur $5$ : $\dfrac{3}{5} = 0{,}6 = 60\,\%$.

## Utiliser l'évènement contraire

1. Repérer les mots « ne pas » ou « au moins ».
2. Calculer la probabilité de l'évènement contraire s'il est plus simple.
3. Soustraire de $1$.

## Comparer fréquence et probabilité

1. Répéter l'expérience et noter les effectifs dans un tableau.
2. Calculer les fréquences : effectif divisé par nombre d'essais.
3. Comparer à la probabilité théorique, en se rappelant que l'écart diminue en général quand le nombre d'essais augmente.
