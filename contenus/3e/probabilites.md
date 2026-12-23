# Cours

## 1. Vocabulaire et équiprobabilité

**Définitions.**

- Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles, sans pouvoir prévoir lequel se produira.
- Une **issue** est un résultat possible. L'ensemble des issues est l'**univers**, noté $\Omega$.
- Un **événement** est un ensemble d'issues. Il est **réalisé** si l'issue obtenue lui appartient.

**Probabilité.** Une probabilité est un nombre compris entre $0$ et $1$. Un événement impossible a pour probabilité $0$, un événement certain a pour probabilité $1$. La probabilité d'un événement est la somme des probabilités de ses issues. La somme des probabilités de toutes les issues vaut $1$.

**Équiprobabilité.** Quand toutes les issues ont la même probabilité :
$$P(A) = \frac{\text{nombre d'issues favorables à } A}{\text{nombre total d'issues}}.$$

> **Exemple.** On lance un dé équilibré à six faces. L'événement $A$ : « obtenir un multiple de $3$ » est $A = \{3\,;\,6\}$, donc $P(A) = \dfrac{2}{6} = \dfrac{1}{3}$.

> **Attention.** Les issues ne sont pas toujours équiprobables. Si une urne contient $3$ boules rouges et $1$ verte indiscernables au toucher, la probabilité de tirer une rouge est $\dfrac{3}{4}$, pas $\dfrac{1}{2}$.

## 2. Événement contraire

**Définition.** L'événement **contraire** de $A$, noté $\overline{A}$, est réalisé exactement lorsque $A$ ne l'est pas.

**Propriété.** $P\left(\overline{A}\right) = 1 - P(A)$.

> **Exemple.** La probabilité qu'il pleuve demain est estimée à $0{,}3$. La probabilité qu'il ne pleuve pas est $1 - 0{,}3 = 0{,}7$.

Le contraire de « au moins un » est « aucun ». Le contraire de « obtenir plus de $4$ » est « obtenir $4$ ou moins ».

## 3. Réunion et intersection

**Définitions.** Soient $A$ et $B$ deux événements.

- L'**intersection** $A \cap B$ (« $A$ **et** $B$ ») est réalisée quand les deux événements le sont en même temps.
- La **réunion** $A \cup B$ (« $A$ **ou** $B$ ») est réalisée quand **au moins un** des deux l'est.

Si $A \cap B$ est vide, les deux événements ne peuvent pas se produire ensemble : on dit qu'ils sont **incompatibles**.

**Propriété.** Pour tous événements $A$ et $B$ :
$$P(A \cup B) + P(A \cap B) = P(A) + P(B).$$

*Explication.* Dans $P(A) + P(B)$, les issues qui sont à la fois dans $A$ et dans $B$ sont comptées deux fois : une fois dans la réunion et une fois de plus dans l'intersection.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 340 200" role="img" aria-label="Diagramme de deux événements A et B dans l’univers, avec leur intersection" style="width:100%;max-width:340px;height:auto" font-family="inherit">
<polygon points="8,8 332,8 332,192 8,192" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.5"/>
<ellipse cx="130" cy="102" rx="82" ry="66" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<ellipse cx="210" cy="102" rx="82" ry="66" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<text x="85" y="107" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">A</text>
<text x="255" y="107" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">B</text>
<text x="170" y="107" text-anchor="middle" fill="currentColor" font-size="13">A ∩ B</text>
<text x="24" y="30" text-anchor="middle" fill="currentColor" font-size="15">Ω</text>
</svg>
</div>

On l'utilise souvent sous la forme $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Si $A$ et $B$ sont incompatibles, $P(A \cup B) = P(A) + P(B)$.

> **Exemple.** On tire une carte au hasard dans un jeu de $32$ cartes. $A$ : « tirer un roi » et $B$ : « tirer un cœur ». $P(A) = \dfrac{4}{32}$, $P(B) = \dfrac{8}{32}$ et $P(A \cap B) = \dfrac{1}{32}$ (le roi de cœur). Donc $P(A \cup B) = \dfrac{4 + 8 - 1}{32} = \dfrac{11}{32}$.

## 4. Expériences à deux épreuves

Quand une expérience comporte deux étapes, on dénombre les issues avec un **tableau à double entrée** ou un **arbre**.

> **Exemple.** On lance deux dés équilibrés à six faces et on calcule la somme.

| + | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
| $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
| $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

Les $36$ cases sont équiprobables. La somme $7$ apparaît $6$ fois : $P(\text{somme } 7) = \dfrac{6}{36} = \dfrac{1}{6}$. La somme $12$ n'apparaît qu'une fois : $P(\text{somme } 12) = \dfrac{1}{36}$.

> **L'erreur de D'Alembert.** On lance deux pièces. Il n'y a pas trois issues équiprobables « deux piles, deux faces, une de chaque », mais **quatre** : PP, PF, FP et FF. La probabilité d'obtenir une pile et une face est $\dfrac{2}{4} = \dfrac{1}{2}$, et non $\dfrac{1}{3}$.

## 5. Fréquences et simulation

On répète $n$ fois une même expérience aléatoire, chaque répétition étant **indépendante** des autres. La **fréquence** d'un événement est $\dfrac{\text{nombre de réalisations}}{n}$.

- Pour un petit nombre de répétitions, la fréquence varie beaucoup d'une série à l'autre : c'est la **fluctuation**.
- Quand le nombre de répétitions augmente, la fréquence se **stabilise** autour de la probabilité.

> **Exemple.** On simule des lancers d'une pièce équilibrée. Un résultat possible :

| Nombre de lancers | $10$ | $100$ | $1\,000$ | $10\,000$ |
|---|---|---|---|---|
| Nombre de piles | $7$ | $56$ | $489$ | $5\,021$ |
| Fréquence de pile | $0{,}7$ | $0{,}56$ | $0{,}489$ | $0{,}5021$ |

**Simuler.** Le tableur et les logiciels de programmation donnent des nombres aléatoires. Dans un tableur, `=ALEA.ENTRE.BORNES(1;6)` simule un dé. On recopie la formule vers le bas pour répéter l'expérience, puis `=NB.SI(A1:A1000;6)/1000` donne la fréquence du $6$.

**Dans l'autre sens**, quand on ne connaît pas une probabilité (punaise qui tombe sur la pointe, par exemple), on l'**estime** par la fréquence observée sur un grand nombre d'essais.

> **Attention.** Le hasard n'a pas de mémoire : après cinq piles de suite, la probabilité d'obtenir pile avec une pièce équilibrée reste $\dfrac{1}{2}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — L'urne

Une urne contient $5$ boules rouges, $3$ boules bleues et $2$ boules vertes, indiscernables au toucher. On tire une boule au hasard.

1. Quelle est la probabilité de tirer une boule bleue ?
2. Quelle est la probabilité de ne pas tirer une boule verte ?
3. Quelle est la probabilité de tirer une boule jaune ?

<details><summary>Corrigé</summary>

Il y a $10$ boules équiprobables.

1. $\dfrac{3}{10}$.
2. $1 - \dfrac{2}{10} = \dfrac{8}{10} = \dfrac{4}{5}$.
3. $0$ : c'est un événement impossible.

</details>

### Exercice 2 · ★☆☆☆☆ — Le dé à vingt faces

On lance un dé équilibré à $20$ faces numérotées de $1$ à $20$. Donner la probabilité de chaque événement.

- a) $A$ : « obtenir un multiple de $5$ »
- b) $B$ : « obtenir un nombre premier »
- c) $C$ : « obtenir un nombre supérieur ou égal à $18$ »

<details><summary>Corrigé</summary>

a) $5, 10, 15, 20$ : $\dfrac{4}{20} = \dfrac{1}{5}$.

b) $2, 3, 5, 7, 11, 13, 17, 19$ : $\dfrac{8}{20} = \dfrac{2}{5}$.

c) $18, 19, 20$ : $\dfrac{3}{20}$.

</details>

### Exercice 3 · ★★☆☆☆ — Réunion et intersection

On lance un dé équilibré à six faces. $A$ : « obtenir un nombre pair » ; $B$ : « obtenir un nombre supérieur ou égal à $4$ ».

1. Écrire les issues de $A$, $B$, $A \cap B$ et $A \cup B$.
2. Calculer leurs probabilités et vérifier la relation du cours.

<details><summary>Corrigé</summary>

1. $A = \{2\,;\,4\,;\,6\}$ ; $B = \{4\,;\,5\,;\,6\}$ ; $A \cap B = \{4\,;\,6\}$ ; $A \cup B = \{2\,;\,4\,;\,5\,;\,6\}$.
2. $P(A) = \dfrac{3}{6}$, $P(B) = \dfrac{3}{6}$, $P(A \cap B) = \dfrac{2}{6}$ et $P(A \cup B) = \dfrac{4}{6}$. On a bien $\dfrac{4}{6} + \dfrac{2}{6} = \dfrac{3}{6} + \dfrac{3}{6}$.

</details>

### Exercice 4 · ★★☆☆☆ — Avec la formule

1. $P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cap B) = 0{,}2$. Calculer $P(A \cup B)$ et $P\left(\overline{A}\right)$.
2. $P(C) = 0{,}35$, $P(D) = 0{,}25$ et $P(C \cup D) = 0{,}6$. Que peut-on dire de $C$ et $D$ ?

<details><summary>Corrigé</summary>

1. $P(A \cup B) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$ et $P\left(\overline{A}\right) = 0{,}5$.
2. $P(C \cap D) = 0{,}35 + 0{,}25 - 0{,}6 = 0$ : la probabilité que les deux se réalisent ensemble est nulle. Dans une situation où toutes les issues sont possibles, ils sont incompatibles.

</details>

### Exercice 5 · ★★☆☆☆ — Deux pièces

On lance deux pièces équilibrées.

1. Écrire toutes les issues.
2. Quelle est la probabilité d'obtenir deux piles ? au moins une pile ?

<details><summary>Corrigé</summary>

1. PP, PF, FP, FF : quatre issues équiprobables.
2. Deux piles : $\dfrac{1}{4}$. « Au moins une pile » est le contraire de « aucune pile » (FF) : $1 - \dfrac{1}{4} = \dfrac{3}{4}$.

</details>

### Exercice 6 · ★★★☆☆ — Sport et musique

Dans un collège de $200$ élèves, $120$ pratiquent un sport, $70$ jouent d'un instrument et $40$ font les deux. On choisit un élève au hasard. On note $S$ : « l'élève pratique un sport » et $M$ : « l'élève joue d'un instrument ».

1. Compléter un tableau à double entrée avec les effectifs.
2. Calculer $P(S \cup M)$.
3. Quelle est la probabilité que l'élève ne fasse ni sport ni musique ?

<details><summary>Corrigé</summary>

1.

| | Sport | Pas de sport | Total |
|---|---|---|---|
| Instrument | $40$ | $30$ | $70$ |
| Pas d'instrument | $80$ | $50$ | $130$ |
| Total | $120$ | $80$ | $200$ |

2. $P(S \cup M) = \dfrac{120}{200} + \dfrac{70}{200} - \dfrac{40}{200} = \dfrac{150}{200} = 0{,}75$.
3. C'est l'événement contraire de $S \cup M$ : $1 - 0{,}75 = 0{,}25$. On retrouve $\dfrac{50}{200}$ dans le tableau.

</details>

### Exercice 7 · ★★★☆☆ — La somme de deux dés

On lance deux dés équilibrés à six faces et on s'intéresse à la somme.

1. Quelle est la probabilité d'obtenir une somme égale à $9$ ?
2. Quelle est la probabilité d'obtenir une somme supérieure ou égale à $10$ ?
3. Quelle est la probabilité d'obtenir un double ?

<details><summary>Corrigé</summary>

On utilise le tableau du cours, avec ses $36$ cases équiprobables.

1. $9$ apparaît $4$ fois : $\dfrac{4}{36} = \dfrac{1}{9}$.
2. $10$ apparaît $3$ fois, $11$ deux fois et $12$ une fois : $\dfrac{6}{36} = \dfrac{1}{6}$.
3. Il y a $6$ doubles : $\dfrac{6}{36} = \dfrac{1}{6}$.

</details>

### Exercice 8 · ★★★☆☆ — La roue

Une roue de loterie est partagée en secteurs rouge, bleu et vert, d'aires inégales. On l'a fait tourner $50$ fois, puis $2\,000$ fois.

| | Rouge | Bleu | Vert |
|---|---|---|---|
| $50$ essais | $28$ | $10$ | $12$ |
| $2\,000$ essais | $998$ | $603$ | $399$ |

1. Calculer les fréquences dans chaque cas.
2. Quelle série donne la meilleure estimation des probabilités ? Pourquoi ?
3. Proposer une valeur simple pour la probabilité de chaque couleur.

<details><summary>Corrigé</summary>

1. Pour $50$ essais : $0{,}56$ ; $0{,}20$ ; $0{,}24$. Pour $2\,000$ essais : $0{,}499$ ; $0{,}3015$ ; $0{,}1995$.
2. La seconde : la fréquence se stabilise autour de la probabilité quand le nombre d'essais augmente.
3. Rouge $0{,}5$ ; bleu $0{,}3$ ; vert $0{,}2$. La somme vaut bien $1$.

</details>

### Exercice 9 · ★★★★☆ — Deux tirages avec remise

Une urne contient $2$ boules blanches et $1$ boule noire. On tire une boule, on la remet dans l'urne, puis on en tire une seconde.

1. En numérotant les boules B1, B2 et N, dresser un tableau des $9$ issues équiprobables.
2. Calculer la probabilité d'obtenir deux boules blanches, puis celle d'obtenir deux boules de couleurs différentes.
3. Comment ces résultats changent-ils si on ne remet pas la première boule ?

<details><summary>Corrigé</summary>

1.

| 1ʳᵉ \ 2ᵉ | B1 | B2 | N |
|---|---|---|---|
| B1 | BB | BB | BN |
| B2 | BB | BB | BN |
| N | NB | NB | NN |

2. Deux blanches : $\dfrac{4}{9}$. Couleurs différentes : $\dfrac{4}{9}$.
3. Sans remise, les trois cases de la diagonale sont impossibles : il reste $6$ issues équiprobables. Deux blanches : $\dfrac{2}{6} = \dfrac{1}{3}$. Couleurs différentes : $\dfrac{4}{6} = \dfrac{2}{3}$.

</details>

### Exercice 10 · ★★★★☆ — Un jeu est-il équitable ?

On lance deux dés équilibrés à six faces et on calcule la **différence** entre le plus grand et le plus petit nombre (ou $0$ s'ils sont égaux). Alice gagne si la différence est $0$, $1$ ou $2$ ; Bilal gagne si elle est $3$, $4$ ou $5$.

1. Combien de cases du tableau donnent chacune des différences ?
2. Le jeu est-il équitable ? Sinon, proposer une règle équitable.

<details><summary>Corrigé</summary>

1. Différence $0$ : $6$ cases ; $1$ : $10$ cases ; $2$ : $8$ cases ; $3$ : $6$ cases ; $4$ : $4$ cases ; $5$ : $2$ cases. Total : $36$.
2. Alice gagne avec la probabilité $\dfrac{24}{36} = \dfrac{2}{3}$ et Bilal avec $\dfrac{1}{3}$ : le jeu n'est pas équitable. Règle équitable possible : Alice gagne pour $1$ ou $2$ ($18$ cases), Bilal pour les autres différences ($6 + 6 + 4 + 2 = 18$ cases).

</details>

### Exercice 11 · ★★★★★ — Le problème du chevalier de Méré

On lance un dé équilibré quatre fois de suite et on parie sur l'apparition d'**au moins un** $6$.

1. Combien y a-t-il de suites possibles de quatre résultats ?
2. Combien de ces suites ne contiennent aucun $6$ ?
3. En déduire la probabilité de gagner, arrondie au millième. Le pari est-il avantageux ?
4. On simule ce jeu $20$ fois et on gagne $8$ fois. Cela contredit-il le résultat ?

<details><summary>Corrigé</summary>

1. $6 \times 6 \times 6 \times 6 = 6^4 = 1\,296$ suites équiprobables.
2. À chaque lancer, $5$ résultats évitent le $6$ : $5^4 = 625$ suites.
3. Le contraire de « au moins un $6$ » est « aucun $6$ » : $1 - \dfrac{625}{1\,296} = \dfrac{671}{1\,296} \approx 0{,}518$. Le pari est légèrement avantageux, car la probabilité dépasse $0{,}5$.
4. Non. La fréquence $\dfrac{8}{20} = 0{,}4$ est calculée sur peu d'essais, où la fluctuation est importante. Il faudrait un grand nombre de répétitions pour voir la fréquence se stabiliser près de $0{,}518$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Probabilité d'obtenir $4$ avec un dé équilibré à six faces <details><summary>Réponse</summary>$\dfrac{1}{6}$</details>
2. Probabilité d'un événement certain <details><summary>Réponse</summary>$1$</details>
3. $P(A) = 0{,}35$ : $P\left(\overline{A}\right)$ <details><summary>Réponse</summary>$0{,}65$</details>
4. Une chance sur quatre, en pourcentage <details><summary>Réponse</summary>$25\,\%$</details>
5. Une probabilité peut-elle valoir $1{,}5$ ? <details><summary>Réponse</summary>Non</details>
6. Probabilité d'obtenir un nombre pair avec un dé équilibré à six faces <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
7. Nombre d'issues quand on lance deux dés à six faces <details><summary>Réponse</summary>$36$</details>
8. Nombre d'issues quand on lance une pièce et un dé à six faces <details><summary>Réponse</summary>$12$</details>
9. Probabilité de deux piles avec deux pièces équilibrées <details><summary>Réponse</summary>$\dfrac{1}{4}$</details>
10. $P(A) = 0{,}3$, $P(B) = 0{,}5$, $P(A \cap B) = 0{,}1$ : $P(A \cup B)$ <details><summary>Réponse</summary>$0{,}7$</details>
11. $A$ et $B$ incompatibles, $P(A) = 0{,}2$ et $P(B) = 0{,}3$ : $P(A \cup B)$ <details><summary>Réponse</summary>$0{,}5$</details>
12. Contraire de « au moins un gagnant » <details><summary>Réponse</summary>« Aucun gagnant »</details>
13. $30$ succès sur $120$ essais : fréquence <details><summary>Réponse</summary>$0{,}25$</details>
14. Urne de $4$ boules noires et $6$ blanches : probabilité de tirer une noire <details><summary>Réponse</summary>$\dfrac{4}{10} = \dfrac{2}{5}$</details>
15. Après trois « 6 » de suite, probabilité d'obtenir encore $6$ <details><summary>Réponse</summary>$\dfrac{1}{6}$</details>

# Fiches méthodes

## Calculer une probabilité en situation d'équiprobabilité

1. Justifier l'équiprobabilité (« dé équilibré », « boules indiscernables », « au hasard »).
2. Compter toutes les issues, puis les issues favorables.
3. Écrire le quotient, simplifier et vérifier qu'il est entre $0$ et $1$.

**Exemple.** Une lettre du mot MATHS est choisie au hasard : la probabilité d'obtenir une voyelle est $\dfrac{1}{5}$.

## Utiliser P(A ∪ B) + P(A ∩ B) = P(A) + P(B)

1. Traduire l'énoncé : « et » correspond à $\cap$, « ou » correspond à $\cup$.
2. Repérer les trois probabilités connues.
3. Remplacer dans la relation et calculer la quatrième.

**Exemple.** $P(A) = 0{,}6$, $P(B) = 0{,}3$ et $P(A \cup B) = 0{,}8$ : $P(A \cap B) = 0{,}6 + 0{,}3 - 0{,}8 = 0{,}1$.

## Dresser un tableau à double entrée

1. Mettre les résultats de la première épreuve en lignes, ceux de la seconde en colonnes.
2. Compléter chaque case avec le résultat étudié (somme, produit, couleur…).
3. Vérifier que les cases sont équiprobables, puis compter les cases favorables.

**Exemple.** Une pièce et un dé à six faces : $2 \times 6 = 12$ cases ; « pile et un nombre supérieur à $4$ » occupe $2$ cases, donc a pour probabilité $\dfrac{2}{12} = \dfrac{1}{6}$.

## Simuler une expérience et interpréter les fréquences

1. Choisir une formule qui reproduit une expérience, par exemple `=ALEA.ENTRE.BORNES(1;6)`.
2. La recopier un grand nombre de fois et compter les succès avec `NB.SI`.
3. Calculer la fréquence et la comparer à la probabilité. Un écart est normal ; il est en général plus petit quand le nombre d'essais est plus grand.

**Exemple.** Pour simuler un événement de probabilité $0{,}3$ : tirer un entier entre $1$ et $10$, et compter un succès s'il est inférieur ou égal à $3$.
