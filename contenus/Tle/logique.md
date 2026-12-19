# Cours

## 1. Ensembles

- $x \in E$ : $x$ **appartient** à $E$ ; $x \notin E$ : il n'y appartient pas.
- $A \subset E$ : $A$ est **inclus** dans $E$ (tout élément de $A$ est dans $E$) ; $A$ est un **sous-ensemble** (une partie) de $E$.
- **Intersection** $A \cap B$ : éléments qui sont dans $A$ **et** dans $B$.
- **Réunion** $A \cup B$ : éléments qui sont dans $A$ **ou** dans $B$ (ou dans les deux).
- **Complémentaire** de $A$ dans $E$ : $\overline{A}$ ou $E \setminus A$, éléments de $E$ qui ne sont pas dans $A$.
- **Ensembles de nombres** : $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$. **Intervalles** : $[a\,;b]$, $]a\,;b[$, $[a\,;+\infty[$…
- **Produit cartésien** $A \times B$ : ensemble des **couples** $(a, b)$ ; plus généralement des **$n$-uplets**. Par exemple $\mathbb{R}^3$ est l'ensemble des triplets de réels (coordonnées dans l'espace).

> **Exemple.** $A = [-2\,;3]$ et $B = \,]1\,;5]$ : $A \cap B = \,]1\,;3]$, $A \cup B = [-2\,;5]$, et dans $\mathbb{R}$, $\overline{A} = \,]-\infty\,;-2[\, \cup \,]3\,;+\infty[$.

## 2. Propositions et connecteurs

Une **proposition** est un énoncé qui est soit vrai, soit faux.

- « $P$ **et** $Q$ » est vraie quand les deux sont vraies.
- « $P$ **ou** $Q$ » est vraie quand au moins l'une est vraie (« ou » **inclusif**).
- La **négation** « non $P$ » est vraie quand $P$ est fausse.

**Négation de « et » et de « ou »** : non($P$ et $Q$) = (non $P$) ou (non $Q$) ; non($P$ ou $Q$) = (non $P$) et (non $Q$).

> **Exemple.** La négation de « $x > 0$ et $y > 0$ » est « $x \leq 0$ ou $y \leq 0$ ».

## 3. Quantificateurs

- **Universel** : « pour tout $x$ de $E$, $P(x)$ », noté $\forall x \in E,\ P(x)$.
- **Existentiel** : « il existe (au moins) un $x$ de $E$ tel que $P(x)$ », noté $\exists x \in E,\ P(x)$.

**Négation** : on échange « pour tout » et « il existe », et on nie la propriété.
- non($\forall x,\ P(x)$) = $\exists x,\ \text{non } P(x)$ : pour montrer qu'un « pour tout » est faux, il suffit d'un **contre-exemple**.
- non($\exists x,\ P(x)$) = $\forall x,\ \text{non } P(x)$.

> **Exemple.** « Pour tout réel $x$, $x^2 > x$ » est fausse : $x = \frac{1}{2}$ donne $\frac{1}{4} < \frac{1}{2}$.

## 4. Implication, équivalence

- **Implication** $P \Rightarrow Q$ : « si $P$ alors $Q$ ». Elle est fausse seulement quand $P$ est vraie et $Q$ fausse.
- **Réciproque** : $Q \Rightarrow P$ (elle peut être fausse même si l'implication est vraie).
- **Contraposée** : (non $Q$) $\Rightarrow$ (non $P$). Elle est **toujours équivalente** à l'implication.
- **Équivalence** $P \iff Q$ : l'implication et sa réciproque sont vraies (« si et seulement si »).

**Condition nécessaire, condition suffisante.** Si $P \Rightarrow Q$ : $P$ est une condition **suffisante** pour $Q$, et $Q$ est une condition **nécessaire** pour $P$.

> **Exemple.** « $x > 2 \Rightarrow x^2 > 4$ » est vraie : $x > 2$ est une condition suffisante pour $x^2 > 4$, mais pas nécessaire ($x = -3$). La réciproque « $x^2 > 4 \Rightarrow x > 2$ » est fausse.

## 5. Types de raisonnement

- **Contre-exemple** : pour réfuter une affirmation universelle.
- **Disjonction des cas** : on étudie séparément plusieurs cas qui recouvrent toutes les possibilités (par exemple $n$ pair / $n$ impair).
- **Contraposée** : pour montrer $P \Rightarrow Q$, on montre (non $Q$) $\Rightarrow$ (non $P$).
- **Par l'absurde** : on suppose le contraire de ce qu'on veut montrer et on aboutit à une contradiction.
- **Par équivalences** : on transforme une condition en conditions équivalentes (résolution d'équations).
- **Par récurrence** : pour une propriété $\mathcal{P}(n)$ portant sur un entier $n$ (voir le chapitre *Suites*).

# Exercices

### Exercice 1 · ★☆☆☆☆

On donne $A = [-2\,;3]$ et $B = \,]1\,;5]$. Déterminer $A \cap B$, $A \cup B$ et le complémentaire de $A$ dans $\mathbb{R}$. Le réel $1$ appartient-il à $A \cap B$ ?

<details><summary>Corrigé</summary>

$A \cap B = \,]1\,;3]$, $A \cup B = [-2\,;5]$, $\overline{A} = \,]-\infty\,;-2[\, \cup \,]3\,;+\infty[$.

$1 \notin B$ (borne exclue), donc $1 \notin A \cap B$.

</details>

### Exercice 2 · ★★☆☆☆

Écrire la négation de chacune des propositions suivantes.

1. « Tous les élèves de la classe ont la moyenne. »
2. « Pour tout réel $x$, $x^2 \geq 0$. »
3. « Il existe un entier naturel $n$ tel que $n^2 = 2$. »
4. « $x \geq 1$ ou $y < 0$. »

<details><summary>Corrigé</summary>

1. « Au moins un élève de la classe n'a pas la moyenne. »
2. « Il existe un réel $x$ tel que $x^2 < 0$. »
3. « Pour tout entier naturel $n$, $n^2 \neq 2$. »
4. « $x < 1$ et $y \geq 0$. »

</details>

### Exercice 3 · ★★☆☆☆

Dire si chaque affirmation est vraie ou fausse, en justifiant.

1. Pour tout réel $x$, $x^2 \geq x$.
2. Si $ab = 0$, alors $a = 0$.
3. « $x = 3$ » est une condition suffisante pour « $x^2 = 9$ ».
4. « $x = 3$ » est une condition nécessaire pour « $x^2 = 9$ ».

<details><summary>Corrigé</summary>

1. Faux : contre-exemple $x = \frac{1}{2}$, car $\frac{1}{4} < \frac{1}{2}$.
2. Faux : contre-exemple $a = 1$, $b = 0$.
3. Vrai : si $x = 3$ alors $x^2 = 9$.
4. Faux : $x = -3$ vérifie $x^2 = 9$ sans que $x = 3$.

</details>

### Exercice 4 · ★★★☆☆

Soit $n$ un entier.

1. Montrer que si $n$ est impair, alors $n^2$ est impair.
2. En déduire, par contraposée, que si $n^2$ est pair, alors $n$ est pair.
3. Énoncer la réciproque de la propriété du 2. Est-elle vraie ?

<details><summary>Corrigé</summary>

1. $n = 2k + 1$ donc $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ : impair.
2. La contraposée de « $n$ impair $\Rightarrow$ $n^2$ impair » est « $n^2$ pair $\Rightarrow$ $n$ pair ». Elle est vraie car équivalente.
3. Réciproque : « si $n$ est pair, alors $n^2$ est pair ». Vraie : $n = 2k$ donne $n^2 = 2(2k^2)$. On a donc l'équivalence : $n$ pair $\iff$ $n^2$ pair.

</details>

### Exercice 5 · ★★★★☆

Montrer par disjonction des cas que, pour tout entier naturel $n$ :

1. $n(n + 1)$ est pair ;
2. $n^2 + 3n + 5$ est impair.

<details><summary>Corrigé</summary>

1. Si $n$ est pair, $n(n + 1)$ est un multiple de $n$, donc pair. Si $n$ est impair, $n + 1$ est pair, donc $n(n + 1)$ est pair.
2. $n^2 + 3n = n(n + 3)$. Si $n$ est pair, ce produit est pair. Si $n$ est impair, $n + 3$ est pair, donc le produit est pair. Dans tous les cas $n^2 + 3n$ est pair, et $n^2 + 3n + 5$ = pair + impair est impair.

</details>

### Exercice 6 · ★★★★★

Démontrer **par l'absurde** que $\sqrt{2}$ est irrationnel. On pourra utiliser le résultat de l'exercice 4 : si $n^2$ est pair, alors $n$ est pair.

<details><summary>Corrigé</summary>

Supposons que $\sqrt{2}$ soit rationnel : $\sqrt{2} = \dfrac{p}{q}$ avec $p$, $q$ entiers naturels non nuls et la fraction **irréductible**.

Alors $p^2 = 2q^2$ : $p^2$ est pair, donc $p$ est pair. On écrit $p = 2k$, d'où $4k^2 = 2q^2$, soit $q^2 = 2k^2$ : $q^2$ est pair, donc $q$ est pair.

$p$ et $q$ sont tous deux pairs : la fraction $\dfrac{p}{q}$ se simplifie par $2$, ce qui contredit son irréductibilité. L'hypothèse est donc fausse : $\sqrt{2}$ est irrationnel.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $[0\,;2] \cap [1\,;5]$ <details><summary>Réponse</summary>$[1\,;2]$</details>
2. $[0\,;2] \cup [1\,;5]$ <details><summary>Réponse</summary>$[0\,;5]$</details>
3. $\sqrt{2} \in \mathbb{Q}$ ? <details><summary>Réponse</summary>Non</details>
4. $\mathbb{Z} \subset \mathbb{N}$ ? <details><summary>Réponse</summary>Non ($-1 \notin \mathbb{N}$)</details>
5. Négation de « $x < 3$ » <details><summary>Réponse</summary>« $x \geq 3$ »</details>
6. Négation de « $a = 0$ et $b = 0$ » <details><summary>Réponse</summary>« $a \neq 0$ ou $b \neq 0$ »</details>
7. Négation de « tous les nombres de la liste sont positifs » <details><summary>Réponse</summary>« au moins un nombre de la liste est strictement négatif »</details>
8. Contraposée de « s'il pleut, alors le sol est mouillé » <details><summary>Réponse</summary>« si le sol n'est pas mouillé, alors il ne pleut pas »</details>
9. Réciproque de « si $x = 2$ alors $x^2 = 4$ » ; est-elle vraie ? <details><summary>Réponse</summary>« si $x^2 = 4$ alors $x = 2$ » ; fausse ($x = -2$)</details>
10. Pour montrer qu'un « pour tout » est faux, il suffit… <details><summary>Réponse</summary>… d'un contre-exemple</details>
11. « Être divisible par $4$ » est-il nécessaire ou suffisant pour « être pair » ? <details><summary>Réponse</summary>Suffisant (mais pas nécessaire)</details>
12. Nombre d'éléments de $\{0\,;1\} \times \{a\,;b\,;c\}$ <details><summary>Réponse</summary>$6$</details>

# Fiches méthodes

## Écrire une négation

1. Remplacer « pour tout » par « il existe », et « il existe » par « pour tout ».
2. Remplacer « et » par « ou », et « ou » par « et ».
3. Nier la propriété finale : $<$ devient $\geq$, $=$ devient $\neq$, etc.

## Choisir un type de raisonnement

| Situation | Raisonnement |
|---|---|
| Montrer qu'une affirmation générale est **fausse** | contre-exemple |
| Parité, signe, valeur absolue : plusieurs cas naturels | disjonction des cas |
| La conclusion est une **négation** ou l'hypothèse est difficile à exploiter | contraposée ou absurde |
| Propriété dépendant d'un entier $n$, avec un lien de $n$ à $n + 1$ | récurrence |
| Résoudre une équation, caractériser un ensemble | équivalences |

## Distinguer condition nécessaire et suffisante

Écrire l'implication vraie $P \Rightarrow Q$ :
- $P$ **suffit** pour avoir $Q$ (condition suffisante) ;
- $Q$ est **indispensable** pour avoir $P$ (condition nécessaire) : sans $Q$, pas de $P$.

## Rédiger une démonstration par l'absurde

« Supposons que … (contraire de la conclusion). Alors … donc … ce qui est **impossible** car … L'hypothèse est donc fausse, et … »
