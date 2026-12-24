# Cours

## 1. Expérience aléatoire et évènement

**Vocabulaire.**

- Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles, sans savoir lequel va se produire.
- Un résultat possible s'appelle une **issue**.
- L'**univers**, noté $\Omega$, est l'ensemble de toutes les issues.
- Un **évènement** est un ensemble d'issues, c'est-à-dire une partie de $\Omega$. Il est **réalisé** si l'issue obtenue lui appartient.

**Notation.** On écrit la liste des issues entre accolades.

> **Exemple.** On lance un dé à six faces. $\Omega = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6\}$. L'évènement $A$ « obtenir un nombre pair » s'écrit $A = \{2 \,;\, 4 \,;\, 6\}$. L'issue $4$ appartient à $A$ : on note $4 \in A$.

## 2. Contraire, intersection, réunion

On garde le même dé, avec $A = \{2 \,;\, 4 \,;\, 6\}$ et $B = \{4 \,;\, 5 \,;\, 6\}$ « obtenir au moins $4$ ».

| Évènement | Notation | Signification | Exemple |
|---|---|---|---|
| Contraire (complémentaire) de $A$ | $\overline{A}$ | $A$ n'est pas réalisé | $\{1 \,;\, 3 \,;\, 5\}$ |
| Intersection | $A \cap B$ | $A$ **et** $B$ sont réalisés | $\{4 \,;\, 6\}$ |
| Réunion | $A \cup B$ | $A$ **ou** $B$ est réalisé (ou les deux) | $\{2 \,;\, 4 \,;\, 5 \,;\, 6\}$ |

L'**évènement impossible** ne contient aucune issue : c'est l'**ensemble vide**, noté $\varnothing$. L'**évènement certain** est $\Omega$.

> **Exemple.** « Obtenir $7$ » avec ce dé est l'évènement impossible $\varnothing$.

## 3. Probabilité d'un évènement

**Propriétés.** La probabilité $P(A)$ d'un évènement $A$ est un nombre compris entre $0$ et $1$.

- $P(\varnothing) = 0$ et $P(\Omega) = 1$.
- La somme des probabilités de toutes les issues est égale à $1$.
- La probabilité d'un évènement est la somme des probabilités de ses issues.

**Équiprobabilité.** Quand toutes les issues ont la même probabilité :
$$P(A) = \frac{\text{nombre d'issues de } A}{\text{nombre total d'issues}}.$$

> **Exemple.** Avec le dé équilibré, $P(A) = \dfrac{3}{6} = \dfrac{1}{2}$ et $P(A \cup B) = \dfrac{4}{6} = \dfrac{2}{3}$.

> **Attention.** Cette formule n'est valable que s'il y a équiprobabilité (dé équilibré, boules indiscernables au toucher…).

## 4. Probabilité de l'évènement contraire

**Propriété.** Pour tout évènement $A$ :
$$P\left(\overline{A}\right) = 1 - P(A).$$

*Démonstration.* Chaque issue est soit dans $A$, soit dans $\overline{A}$. La somme des probabilités de toutes les issues est $1$, donc $P(A) + P\left(\overline{A}\right) = 1$.

> **Exemple.** La probabilité qu'il pleuve demain est $0{,}35$. La probabilité qu'il ne pleuve pas est $1 - 0{,}35 = 0{,}65$.

## 5. Expériences à deux épreuves

On fait deux épreuves à la suite et on note les deux résultats **dans l'ordre**. Pour ne rien oublier, on utilise un **tableau à double entrée** ou un **arbre**.

> **Exemple.** On lance deux pièces équilibrées. Les issues sont PP, PF, FP et FF : quatre issues équiprobables. La probabilité d'obtenir deux fois pile est $\dfrac{1}{4}$ ; celle d'obtenir une fois pile et une fois face est $\dfrac{2}{4} = \dfrac{1}{2}$.

> **Exemple.** On lance deux dés équilibrés et on additionne les résultats.
>
> | $+$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
> |---|---|---|---|---|---|---|
> | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
> | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
> | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
> | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
> | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
> | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
>
> Les $36$ cases sont équiprobables. La somme $7$ apparaît $6$ fois : sa probabilité est $\dfrac{6}{36} = \dfrac{1}{6}$. La somme $2$ n'apparaît qu'une fois : $\dfrac{1}{36}$.

> **Attention.** Les $11$ sommes possibles, de $2$ à $12$, ne sont **pas** équiprobables.

## 6. Fréquences et probabilités

Quand on répète une expérience, la **fréquence** observée d'un évènement est le nombre de fois où il se réalise divisé par le nombre de répétitions.

- D'une série à l'autre, les fréquences changent : c'est la **fluctuation**.
- Quand le nombre de répétitions est grand, la fréquence est en général proche de la probabilité.

> **Exemple.** On simule $600$ lancers d'un dé équilibré avec un tableur.
>
> | Face | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
> |---|---|---|---|---|---|---|
> | Effectif | $94$ | $107$ | $98$ | $103$ | $91$ | $107$ |
>
> La fréquence de la face $6$ est $\dfrac{107}{600} \approx 0{,}178$. La probabilité est $\dfrac{1}{6} \approx 0{,}167$. L'écart est petit : ces résultats sont compatibles avec un dé équilibré.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Écrire des évènements

On tire au hasard une carte parmi dix cartes numérotées de $1$ à $10$. Écrire entre accolades :

1. l'univers $\Omega$ ;
2. l'évènement $A$ « le nombre est un multiple de $3$ » ;
3. l'évènement $B$ « le nombre est inférieur ou égal à $4$ » ;
4. les évènements $\overline{B}$, $A \cap B$ et $A \cup B$.

<details><summary>Corrigé</summary>

1. $\Omega = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6 \,;\, 7 \,;\, 8 \,;\, 9 \,;\, 10\}$.
2. $A = \{3 \,;\, 6 \,;\, 9\}$.
3. $B = \{1 \,;\, 2 \,;\, 3 \,;\, 4\}$.
4. $\overline{B} = \{5 \,;\, 6 \,;\, 7 \,;\, 8 \,;\, 9 \,;\, 10\}$ ; $A \cap B = \{3\}$ ; $A \cup B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 6 \,;\, 9\}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Une urne

Une urne contient $5$ boules rouges, $3$ vertes et $2$ bleues, indiscernables au toucher. On en tire une au hasard.

1. Quelle est la probabilité de tirer une boule rouge ? une boule verte ?
2. Quelle est la probabilité de ne pas tirer une boule bleue ?

<details><summary>Corrigé</summary>

1. Il y a $10$ boules : $\dfrac{5}{10} = \dfrac{1}{2}$ pour une rouge et $\dfrac{3}{10}$ pour une verte.
2. $1 - \dfrac{2}{10} = \dfrac{8}{10} = \dfrac{4}{5}$.

</details>

### Exercice 3 · ★★☆☆☆ — Le contraire

Donner l'évènement contraire de chaque évènement.

1. Obtenir pile en lançant une pièce.
2. Obtenir un nombre strictement supérieur à $4$ avec un dé.
3. Obtenir au moins une fois pile en lançant deux pièces.

<details><summary>Corrigé</summary>

1. Obtenir face.
2. Obtenir un nombre inférieur ou égal à $4$.
3. N'obtenir aucune fois pile, c'est-à-dire deux fois face.

</details>

### Exercice 4 · ★★☆☆☆ — Une issue manquante

Une roue s'arrête sur l'une des quatre couleurs. $P(\text{rouge}) = 0{,}4$ ; $P(\text{bleu}) = 0{,}25$ ; $P(\text{vert}) = 0{,}2$.

1. Calculer la probabilité de la quatrième couleur, le jaune.
2. Les quatre issues sont-elles équiprobables ?
3. Calculer la probabilité de l'évènement « rouge ou vert ».

<details><summary>Corrigé</summary>

1. $1 - 0{,}4 - 0{,}25 - 0{,}2 = 0{,}15$.
2. Non, les probabilités sont différentes.
3. $0{,}4 + 0{,}2 = 0{,}6$.

</details>

### Exercice 5 · ★★☆☆☆ — Une pièce et un dé

On lance une pièce équilibrée, puis un dé équilibré à six faces.

1. Combien y a-t-il d'issues ?
2. Quelle est la probabilité d'obtenir pile et un $6$ ?
3. Quelle est la probabilité d'obtenir face et un nombre pair ?

<details><summary>Corrigé</summary>

1. $2 \times 6 = 12$ issues équiprobables.
2. Une seule issue convient : $\dfrac{1}{12}$.
3. Trois issues conviennent : $\dfrac{3}{12} = \dfrac{1}{4}$.

</details>

### Exercice 6 · ★★★☆☆ — La somme de deux dés

On lance deux dés équilibrés et on additionne les résultats. Utiliser le tableau du cours.

1. Quelle est la probabilité d'obtenir $9$ ?
2. Quelle est la probabilité d'obtenir au moins $10$ ?
3. Quelle est la probabilité d'obtenir une somme inférieure ou égale à $9$ ?

<details><summary>Corrigé</summary>

1. $4$ cases sur $36$ : $\dfrac{4}{36} = \dfrac{1}{9}$.
2. $10$ apparaît $3$ fois, $11$ deux fois et $12$ une fois : $\dfrac{6}{36} = \dfrac{1}{6}$.
3. C'est l'évènement contraire du précédent : $1 - \dfrac{1}{6} = \dfrac{5}{6}$.

</details>

### Exercice 7 · ★★★☆☆ — Sport et musique

Dans une classe de $30$ élèves, $18$ font du sport en club ($S$), $12$ jouent d'un instrument ($M$) et $5$ font les deux. On choisit un élève au hasard.

1. Combien d'élèves font du sport sans jouer d'un instrument ? Combien jouent d'un instrument sans faire de sport ?
2. Calculer $P(S \cap M)$ et $P(S \cup M)$.
3. Quelle est la probabilité que l'élève ne fasse ni sport ni musique ?

<details><summary>Corrigé</summary>

1. $18 - 5 = 13$ et $12 - 5 = 7$.
2. $P(S \cap M) = \dfrac{5}{30} = \dfrac{1}{6}$. La réunion contient $13 + 5 + 7 = 25$ élèves : $P(S \cup M) = \dfrac{25}{30} = \dfrac{5}{6}$.
3. $1 - \dfrac{5}{6} = \dfrac{1}{6}$.

</details>

### Exercice 8 · ★★★☆☆ — Un dé équilibré ?

Paul lance un dé $20$ fois et obtient $6$ fois la face $1$. Il affirme que le dé est truqué.

1. Quelle est la fréquence de la face $1$ ? La comparer à $\dfrac{1}{6}$.
2. Paul a-t-il raison ?
3. Il lance ensuite le dé $3\,000$ fois et obtient $912$ fois la face $1$. Que penser maintenant ?

<details><summary>Corrigé</summary>

1. $\dfrac{6}{20} = 0{,}3$, alors que $\dfrac{1}{6} \approx 0{,}17$.
2. On ne peut pas conclure : avec seulement $20$ lancers, les fréquences fluctuent beaucoup.
3. $\dfrac{912}{3\,000} = 0{,}304$. Sur un grand nombre de lancers, la fréquence devrait être proche de $0{,}17$ : le dé semble bien truqué.

</details>

### Exercice 9 · ★★★★☆ — Deux tirages

Un sac contient trois jetons numérotés $1$, $2$ et $3$. On tire un jeton, on note son numéro, on le **remet**, puis on en tire un second.

1. Lister toutes les issues sous la forme d'un nombre à deux chiffres.
2. Quelle est la probabilité que le nombre soit pair ?
3. Quelle est la probabilité que les deux chiffres soient différents ?
4. Que devient la réponse à la question 2 si on ne remet pas le premier jeton ?

<details><summary>Corrigé</summary>

1. $11$, $12$, $13$, $21$, $22$, $23$, $31$, $32$, $33$ : $9$ issues équiprobables.
2. $12$, $22$ et $32$ : $\dfrac{3}{9} = \dfrac{1}{3}$.
3. L'évènement contraire est $\{11 \,;\, 22 \,;\, 33\}$ : $1 - \dfrac{3}{9} = \dfrac{2}{3}$.
4. Il reste $12$, $13$, $21$, $23$, $31$, $32$ : $6$ issues équiprobables. $12$ et $32$ sont pairs : $\dfrac{2}{6} = \dfrac{1}{3}$. La probabilité ne change pas.

</details>

### Exercice 10 · ★★★★☆ — Au moins une fois

On lance deux dés équilibrés à six faces.

1. Quel est le contraire de l'évènement « obtenir au moins un $6$ » ?
2. Combien d'issues contient cet évènement contraire ?
3. En déduire la probabilité d'obtenir au moins un $6$.

<details><summary>Corrigé</summary>

1. « N'obtenir aucun $6$ ».
2. Le premier dé a $5$ possibilités et le second aussi : $5 \times 5 = 25$ issues.
3. $1 - \dfrac{25}{36} = \dfrac{11}{36}$.

</details>

### Exercice 11 · ★★★★★ — Un jeu équitable ?

Deux joueurs lancent chacun un dé équilibré. Anna gagne si le **produit** des deux nombres est pair, Bilal gagne s'il est impair.

1. À quelle condition le produit est-il impair ?
2. Calculer la probabilité que Bilal gagne, puis celle d'Anna.
3. Pour rendre le jeu équitable, on propose de regarder la **somme** au lieu du produit. Est-ce une bonne idée ?

<details><summary>Corrigé</summary>

1. Il est impair quand les deux nombres sont impairs. Dès qu'un des deux est pair, le produit est pair.
2. $3 \times 3 = 9$ issues sur $36$ : Bilal gagne avec la probabilité $\dfrac{9}{36} = \dfrac{1}{4}$, Anna avec la probabilité $\dfrac{3}{4}$. Le jeu n'est pas équitable.
3. La somme est paire quand les deux nombres ont la même parité : $3 \times 3 + 3 \times 3 = 18$ issues sur $36$. Chacun gagne avec la probabilité $\dfrac{1}{2}$ : le jeu devient équitable.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Probabilité de l'évènement certain <details><summary>Réponse</summary>$1$</details>
2. Probabilité de l'évènement impossible <details><summary>Réponse</summary>$0$</details>
3. Obtenir pile avec une pièce équilibrée <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
4. Obtenir $5$ avec un dé équilibré <details><summary>Réponse</summary>$\dfrac{1}{6}$</details>
5. $P(A) = 0{,}7$ : $P\left(\overline{A}\right)$ ? <details><summary>Réponse</summary>$0{,}3$</details>
6. $P(A) = \dfrac{2}{5}$ : $P\left(\overline{A}\right)$ ? <details><summary>Réponse</summary>$\dfrac{3}{5}$</details>
7. Une chance sur quatre, en pourcentage <details><summary>Réponse</summary>$25\,\%$</details>
8. Une probabilité peut-elle valoir $1{,}2$ ? <details><summary>Réponse</summary>Non</details>
9. Notation de l'ensemble vide <details><summary>Réponse</summary>$\varnothing$</details>
10. $\{1 \,;\, 2 \,;\, 3\} \cap \{2 \,;\, 3 \,;\, 4\}$ <details><summary>Réponse</summary>$\{2 \,;\, 3\}$</details>
11. $\{1 \,;\, 2\} \cup \{2 \,;\, 5\}$ <details><summary>Réponse</summary>$\{1 \,;\, 2 \,;\, 5\}$</details>
12. Nombre d'issues pour deux pièces <details><summary>Réponse</summary>$4$</details>
13. Nombre d'issues pour deux dés <details><summary>Réponse</summary>$36$</details>
14. Deux pièces : probabilité d'obtenir deux fois face <details><summary>Réponse</summary>$\dfrac{1}{4}$</details>
15. $4$ boules noires sur $20$ : probabilité d'une noire <details><summary>Réponse</summary>$\dfrac{1}{5}$</details>

# Fiches méthodes

## Calculer une probabilité

1. Écrire la liste des issues et vérifier l'équiprobabilité.
2. Compter les issues qui réalisent l'évènement.
3. Diviser par le nombre total d'issues et simplifier.
4. Contrôler : le résultat est compris entre $0$ et $1$.

**Exemple.** Tirer une lettre voyelle dans le mot MATHS : une issue sur cinq, la probabilité est $\dfrac{1}{5}$.

## Utiliser l'évènement contraire

1. Écrire l'évènement contraire en français.
2. S'il est plus simple, calculer sa probabilité.
3. Soustraire à $1$.

« Au moins un » a pour contraire « aucun ».

**Exemple.** Deux pièces : au moins un pile. Contraire : deux fois face, $\dfrac{1}{4}$. Probabilité cherchée : $\dfrac{3}{4}$.

## Traiter une expérience à deux épreuves

1. Faire un tableau : résultats de la première épreuve en lignes, de la seconde en colonnes.
2. Remplir les cases selon la question (couple, somme, produit…).
3. Compter les cases favorables et diviser par le nombre de cases.

## Lire une écriture ensembliste

- $\overline{A}$ : tout ce qui n'est **pas** dans $A$.
- $A \cap B$ : ce qui est dans $A$ **et** dans $B$ (les éléments communs).
- $A \cup B$ : ce qui est dans $A$ **ou** dans $B$, sans répéter les éléments communs.
