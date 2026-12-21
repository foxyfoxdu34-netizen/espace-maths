# Cours

## 1. Expérience aléatoire et univers

**Définitions.** Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles, sans pouvoir prévoir lequel se produira. Chaque résultat possible est une **issue**. L'ensemble de toutes les issues est l'**univers**, noté $\Omega$. Dans ce chapitre, $\Omega$ est un ensemble **fini**.

> **Exemple.** Lancer un dé à six faces : $\Omega = \{1\,;2\,;3\,;4\,;5\,;6\}$. Lancer une pièce deux fois : $\Omega = \{PP\,;PF\,;FP\,;FF\}$ ($P$ pour pile, $F$ pour face).

## 2. Événements : réunion, intersection, contraire

**Définitions.** Un **événement** est une partie de $\Omega$. Un événement formé d'une seule issue est **élémentaire** ; $\varnothing$ est l'événement **impossible** ; $\Omega$ est l'événement **certain**. Pour deux événements $A$ et $B$ :

- la **réunion** $A \cup B$ (« $A$ ou $B$ ») est formée des issues qui sont dans $A$, dans $B$, ou dans les deux ;
- l'**intersection** $A \cap B$ (« $A$ et $B$ ») est formée des issues qui sont à la fois dans $A$ et dans $B$ ;
- le **contraire** (ou complémentaire) $\overline{A}$ est formé des issues de $\Omega$ qui ne sont pas dans $A$ ;
- $A$ et $B$ sont **incompatibles** si $A \cap B = \varnothing$.

> **Exemple.** Dé à six faces, $A$ : « obtenir un nombre pair » $= \{2\,;4\,;6\}$ et $B$ : « obtenir au moins $4$ » $= \{4\,;5\,;6\}$. Alors $A \cap B = \{4\,;6\}$, $A \cup B = \{2\,;4\,;5\,;6\}$ et $\overline{A} = \{1\,;3\,;5\}$.

## 3. Loi de probabilité

**Définition.** Soit $\Omega = \{x_1\,;x_2\,;\dots\,;x_n\}$. Définir une **loi de probabilité** (ou distribution) sur $\Omega$, c'est associer à chaque issue $x_i$ un nombre $p_i$ tel que :
$$0 \leq p_i \leq 1 \qquad \text{et} \qquad p_1 + p_2 + \cdots + p_n = 1.$$
La **probabilité d'un événement** $A$, notée $P(A)$, est la **somme des probabilités des issues** qui le composent. En particulier $P(\varnothing) = 0$, $P(\Omega) = 1$ et $0 \leq P(A) \leq 1$.

> **Exemple.** Un dé truqué vérifie $P(\{6\}) = 0{,}3$ et les cinq autres faces ont la même probabilité $\dfrac{1 - 0{,}3}{5} = 0{,}14$. Alors $P(\text{pair}) = 0{,}14 + 0{,}14 + 0{,}3 = 0{,}58$.

**Modèle et réalité.** La loi de probabilité est une **hypothèse du modèle** choisi ; elle ne se démontre pas.

- On utilise des **modèles de référence** : dé ou pièce « équilibrés », tirage « au hasard » dans une population. Les probabilités y sont fixées *a priori*.
- On peut aussi **construire un modèle à partir de fréquences observées** sur un grand nombre d'expériences (lancer de punaise, sexe d'un enfant à la naissance…) : on choisit des probabilités proches des fréquences. Le modèle reste une idéalisation de la réalité.

## 4. Équiprobabilité

**Définition.** Si toutes les issues ont la même probabilité, on dit qu'il y a **équiprobabilité** ; chaque issue a alors pour probabilité $\dfrac{1}{n}$ où $n$ est le nombre d'issues, et :
$$P(A) = \frac{\text{nombre d'issues de } A}{\text{nombre d'issues de } \Omega}.$$

> **Exemple.** On tire au hasard une carte dans un jeu de $32$ cartes. $P(\text{as}) = \dfrac{4}{32} = \dfrac{1}{8}$ ; $P(\text{carte rouge}) = \dfrac{16}{32} = \dfrac{1}{2}$.

## 5. Contraire et réunion : formules

**Propriété (événement contraire).** $P(\overline{A}) = 1 - P(A)$.

*Justification.* Chaque issue de $\Omega$ est dans $A$ ou dans $\overline{A}$, et pas dans les deux : $P(A) + P(\overline{A}) = P(\Omega) = 1$.

**Propriété (réunion et intersection).** Pour tous événements $A$ et $B$ :
$$P(A \cup B) + P(A \cap B) = P(A) + P(B), \qquad \text{soit} \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
Si $A$ et $B$ sont incompatibles : $P(A \cup B) = P(A) + P(B)$.

*Démonstration.* $P(A) + P(B)$ est la somme des probabilités des issues de $A$ et de celles de $B$. Une issue qui est dans $A$ seulement ou dans $B$ seulement est comptée une fois ; une issue de $A \cap B$ est comptée deux fois. Dans $P(A \cup B) + P(A \cap B)$, une issue de $A$ seulement ou de $B$ seulement est comptée une fois (dans $P(A \cup B)$) et une issue de $A \cap B$ deux fois (une fois dans chaque terme). Les deux sommes sont donc égales.

> **Exemple.** Avec le dé équilibré du §2 : $P(A) + P(B) - P(A \cap B) = \dfrac{3}{6} + \dfrac{3}{6} - \dfrac{2}{6} = \dfrac{4}{6} = \dfrac{2}{3}$, ce qui est bien $P(A \cup B)$ ($4$ issues sur $6$).

## 6. Dénombrer avec un tableau

Pour une expérience à **deux épreuves**, un **tableau à double entrée** permet de lister toutes les issues.

> **Exemple.** On lance deux dés équilibrés et on note la somme. Le tableau a $6 \times 6 = 36$ cases équiprobables :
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
> En notant $S$ la somme, $S = 7$ dans $6$ cases : $P(S = 7) = \dfrac{6}{36} = \dfrac{1}{6}$.

Un tableau sert aussi à répartir une **population** selon deux critères (tableau croisé d'effectifs) : en cas de tirage au hasard, $P(A) = \dfrac{\text{effectif de } A}{\text{effectif total}}$.

## 7. Dénombrer avec un arbre

Pour une expérience à **deux ou trois épreuves**, un **arbre** liste toutes les issues : chaque chemin, de la racine à une extrémité, est une issue.

> **Exemple.** On lance trois fois une pièce équilibrée. L'arbre a $2 \times 2 \times 2 = 8$ chemins équiprobables : $PPP$, $PPF$, $PFP$, $PFF$, $FPP$, $FPF$, $FFP$, $FFF$. « Obtenir exactement deux piles » $= \{PPF\,;PFP\,;FPP\}$, de probabilité $\dfrac{3}{8}$.

> **Exemple (tirage sans remise).** Une urne contient $3$ boules rouges $R_1, R_2, R_3$ et $2$ bleues $B_1, B_2$. On tire successivement deux boules **sans remise**. L'arbre a $5 \times 4 = 20$ chemins équiprobables. Tirer deux rouges : $3 \times 2 = 6$ chemins, donc probabilité $\dfrac{6}{20} = \dfrac{3}{10}$. Avec remise, il y aurait $5 \times 5 = 25$ chemins.

**Histoire.** Les probabilités sont nées de questions sur les jeux de hasard, notamment le **problème des partis** posé par le chevalier de Méré et résolu dans la correspondance entre Pascal et Fermat (1654), prolongée par Huygens.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Événements avec un dé

On lance un dé équilibré à six faces. On note $A$ : « obtenir un multiple de $3$ » et $B$ : « obtenir un nombre impair ».

1. Écrire $\Omega$, $A$, $B$, $A \cap B$, $A \cup B$ et $\overline{B}$ sous forme d'ensembles.
2. Calculer $P(A)$, $P(B)$, $P(A \cap B)$ et $P(A \cup B)$. Vérifier la formule $P(A \cup B) + P(A \cap B) = P(A) + P(B)$.

<details><summary>Corrigé</summary>

1. $\Omega = \{1\,;2\,;3\,;4\,;5\,;6\}$, $A = \{3\,;6\}$, $B = \{1\,;3\,;5\}$, $A \cap B = \{3\}$, $A \cup B = \{1\,;3\,;5\,;6\}$, $\overline{B} = \{2\,;4\,;6\}$.
2. Équiprobabilité : $P(A) = \dfrac{2}{6} = \dfrac{1}{3}$, $P(B) = \dfrac{1}{2}$, $P(A \cap B) = \dfrac{1}{6}$, $P(A \cup B) = \dfrac{4}{6} = \dfrac{2}{3}$. Vérification : $\dfrac{4}{6} + \dfrac{1}{6} = \dfrac{5}{6}$ et $\dfrac{2}{6} + \dfrac{3}{6} = \dfrac{5}{6}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Jeu de 32 cartes

On tire au hasard une carte d'un jeu de $32$ cartes ($4$ couleurs de $8$ cartes : 7, 8, 9, 10, valet, dame, roi, as). On note $C$ : « la carte est un cœur » et $R$ : « la carte est un roi ».

Calculer $P(C)$, $P(R)$, $P(C \cap R)$, $P(C \cup R)$ et $P(\overline{C})$.

<details><summary>Corrigé</summary>

$P(C) = \dfrac{8}{32} = \dfrac{1}{4}$ ; $P(R) = \dfrac{4}{32} = \dfrac{1}{8}$ ; $C \cap R$ est le roi de cœur : $P(C \cap R) = \dfrac{1}{32}$.

$P(C \cup R) = \dfrac{8}{32} + \dfrac{4}{32} - \dfrac{1}{32} = \dfrac{11}{32}$ ; $P(\overline{C}) = 1 - \dfrac{1}{4} = \dfrac{3}{4}$.

</details>

### Exercice 3 · ★★☆☆☆ — Compléter une loi de probabilité

Une roue de loterie comporte $4$ secteurs numérotés de $1$ à $4$. La loi de probabilité est donnée par :

| Issue | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| Probabilité | $0{,}1$ | $0{,}3$ | $0{,}25$ | $p$ |

1. Déterminer $p$.
2. Calculer la probabilité d'obtenir un numéro pair, puis celle d'obtenir un numéro au moins égal à $2$.
3. Y a-t-il équiprobabilité ?

<details><summary>Corrigé</summary>

1. La somme vaut $1$ : $p = 1 - (0{,}1 + 0{,}3 + 0{,}25) = 1 - 0{,}65 = 0{,}35$.
2. $P(\{2\,;4\}) = 0{,}3 + 0{,}35 = 0{,}65$. « Au moins $2$ » est le contraire de « obtenir $1$ » : $1 - 0{,}1 = 0{,}9$.
3. Non : les quatre probabilités ne sont pas toutes égales à $0{,}25$.

</details>

### Exercice 4 · ★★☆☆☆ — Tableau croisé d'effectifs

Un lycée compte $400$ élèves répartis ainsi :

| | Demi-pensionnaire | Externe | Total |
|---|---|---|---|
| Fille | $150$ | $70$ | $220$ |
| Garçon | $110$ | $70$ | $180$ |
| Total | $260$ | $140$ | $400$ |

On choisit un élève au hasard. On note $F$ : « l'élève est une fille » et $D$ : « l'élève est demi-pensionnaire ».

1. Calculer $P(F)$, $P(D)$ et $P(F \cap D)$.
2. En déduire $P(F \cup D)$, puis retrouver ce résultat directement à l'aide du tableau.
3. Décrire par une phrase l'événement $\overline{F \cup D}$ et donner sa probabilité.

<details><summary>Corrigé</summary>

1. $P(F) = \dfrac{220}{400} = 0{,}55$ ; $P(D) = \dfrac{260}{400} = 0{,}65$ ; $P(F \cap D) = \dfrac{150}{400} = 0{,}375$.
2. $P(F \cup D) = 0{,}55 + 0{,}65 - 0{,}375 = 0{,}825$. Directement : tous les élèves sauf les garçons externes, soit $400 - 70 = 330$ élèves, et $\dfrac{330}{400} = 0{,}825$.
3. $\overline{F \cup D}$ : « l'élève est un garçon externe ». $P = 1 - 0{,}825 = 0{,}175 = \dfrac{70}{400}$.

</details>

### Exercice 5 · ★★☆☆☆ — Somme de deux dés

On lance deux dés équilibrés et on considère la somme des deux faces (voir le tableau du cours).

1. Calculer la probabilité que la somme soit égale à $8$.
2. Calculer la probabilité que la somme soit au moins égale à $10$.
3. Calculer la probabilité d'obtenir un double, puis une somme paire.

<details><summary>Corrigé</summary>

1. Somme $8$ : $(2,6)$, $(3,5)$, $(4,4)$, $(5,3)$, $(6,2)$, soit $5$ cases : $P = \dfrac{5}{36}$.
2. Somme $10$ : $3$ cases ; $11$ : $2$ cases ; $12$ : $1$ case. $P = \dfrac{6}{36} = \dfrac{1}{6}$.
3. Doubles : $6$ cases, $P = \dfrac{6}{36} = \dfrac{1}{6}$. Somme paire : les deux dés sont de même parité, $3 \times 3 + 3 \times 3 = 18$ cases, $P = \dfrac{18}{36} = \dfrac{1}{2}$.

</details>

### Exercice 6 · ★★★☆☆ — Trois lancers de pièce

On lance trois fois une pièce équilibrée.

1. Construire l'arbre et donner le nombre d'issues.
2. Calculer la probabilité d'obtenir trois fois face.
3. Calculer la probabilité d'obtenir au moins un pile.
4. Calculer la probabilité d'obtenir exactement un pile.

<details><summary>Corrigé</summary>

1. Chaque lancer donne $2$ branches : $2 \times 2 \times 2 = 8$ issues équiprobables ($PPP$, $PPF$, $PFP$, $PFF$, $FPP$, $FPF$, $FFP$, $FFF$).
2. $P(\{FFF\}) = \dfrac{1}{8}$.
3. C'est le contraire de « trois faces » : $1 - \dfrac{1}{8} = \dfrac{7}{8}$.
4. $\{PFF\,;FPF\,;FFP\}$ : $P = \dfrac{3}{8}$.

</details>

### Exercice 7 · ★★★☆☆ — Tirages avec ou sans remise

Une urne contient $4$ boules : $2$ rouges $R_1$, $R_2$, une verte $V$ et une bleue $B$. On tire successivement deux boules.

1. Tirage **sans remise** : combien y a-t-il d'issues ? Calculer la probabilité de tirer deux boules rouges, puis celle de tirer au moins une boule rouge.
2. Tirage **avec remise** : reprendre les mêmes questions.

<details><summary>Corrigé</summary>

1. Sans remise : $4$ choix puis $3$ choix, soit $4 \times 3 = 12$ issues équiprobables. Deux rouges : $(R_1, R_2)$ et $(R_2, R_1)$, $P = \dfrac{2}{12} = \dfrac{1}{6}$. Aucune rouge : $(V, B)$ et $(B, V)$, donc $P(\text{au moins une rouge}) = 1 - \dfrac{2}{12} = \dfrac{5}{6}$.
2. Avec remise : $4 \times 4 = 16$ issues. Deux rouges : $2 \times 2 = 4$ issues, $P = \dfrac{4}{16} = \dfrac{1}{4}$. Aucune rouge : $2 \times 2 = 4$ issues, donc $P(\text{au moins une rouge}) = 1 - \dfrac{4}{16} = \dfrac{3}{4}$.

</details>

### Exercice 8 · ★★★☆☆ — Construire un modèle à partir de fréquences

On lance $500$ fois un dé que l'on soupçonne d'être truqué. Résultats :

| Face | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| Effectif | $80$ | $79$ | $81$ | $82$ | $78$ | $100$ |

1. Calculer les fréquences observées.
2. Proposer une loi de probabilité pour modéliser ce dé, où les faces $1$ à $5$ ont la même probabilité.
3. Avec ce modèle, calculer la probabilité d'obtenir un nombre pair.
4. Ce modèle est-il « la vérité » sur le dé ?

<details><summary>Corrigé</summary>

1. Fréquences : $0{,}16$ ; $0{,}158$ ; $0{,}162$ ; $0{,}164$ ; $0{,}156$ ; $0{,}2$.
2. On choisit $P(\{6\}) = 0{,}2$ et, pour les autres faces, $\dfrac{1 - 0{,}2}{5} = 0{,}16$. La somme vaut bien $5 \times 0{,}16 + 0{,}2 = 1$.
3. $P(\{2\,;4\,;6\}) = 0{,}16 + 0{,}16 + 0{,}2 = 0{,}52$.
4. Non : c'est un **modèle** choisi à partir de fréquences observées, qui fluctuent d'une série de lancers à l'autre. Il est raisonnable car $500$ lancers est un nombre assez grand, mais il reste une hypothèse ; on distingue le modèle (probabilités) de la réalité (fréquences).

</details>

### Exercice 9 · ★★★★☆ — Calculs avec la formule de la réunion

$A$ et $B$ sont deux événements tels que $P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cup B) = 0{,}7$.

1. Calculer $P(A \cap B)$. Les événements $A$ et $B$ sont-ils incompatibles ?
2. Calculer la probabilité qu'aucun des deux événements ne se réalise.
3. Calculer la probabilité que $A$ se réalise mais pas $B$.

<details><summary>Corrigé</summary>

1. $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}5 + 0{,}4 - 0{,}7 = 0{,}2$. Comme $P(A \cap B) \neq 0$, ils ne sont pas incompatibles.
2. « Ni $A$ ni $B$ » est le contraire de $A \cup B$ : $1 - 0{,}7 = 0{,}3$.
3. Les issues de $A$ se répartissent entre $A \cap B$ et « $A$ sans $B$ » : $P = 0{,}5 - 0{,}2 = 0{,}3$.

</details>

### Exercice 10 · ★★★★☆ — Sports pratiqués

Dans un groupe de $120$ élèves, $70$ pratiquent le football, $50$ le tennis et $30$ pratiquent les deux. On choisit un élève au hasard.

1. Calculer la probabilité qu'il pratique au moins un des deux sports.
2. Calculer la probabilité qu'il n'en pratique aucun.
3. Calculer la probabilité qu'il pratique exactement un des deux sports.

<details><summary>Corrigé</summary>

On note $F$ et $T$ les événements « football » et « tennis ».

1. $P(F \cup T) = \dfrac{70}{120} + \dfrac{50}{120} - \dfrac{30}{120} = \dfrac{90}{120} = \dfrac{3}{4}$.
2. $P(\overline{F \cup T}) = 1 - \dfrac{3}{4} = \dfrac{1}{4}$ (soit $30$ élèves).
3. Exactement un sport : $F \cup T$ privé de $F \cap T$, soit $90 - 30 = 60$ élèves : $P = \dfrac{60}{120} = \dfrac{1}{2}$.

</details>

### Exercice 11 · ★★★★☆ — Un code à trois chiffres

Un cadenas a un code de $3$ chiffres, chacun choisi parmi $1$, $2$, $3$ (les répétitions sont permises). Un code est choisi au hasard.

1. À l'aide d'un arbre, déterminer le nombre de codes possibles.
2. Calculer la probabilité que les trois chiffres soient différents.
3. Calculer la probabilité qu'au moins deux chiffres soient identiques.
4. Calculer la probabilité que le code contienne au moins un $1$.

<details><summary>Corrigé</summary>

1. $3 \times 3 \times 3 = 27$ codes équiprobables.
2. $3$ choix pour le premier, $2$ pour le deuxième, $1$ pour le troisième : $6$ codes. $P = \dfrac{6}{27} = \dfrac{2}{9}$.
3. C'est le contraire : $1 - \dfrac{2}{9} = \dfrac{7}{9}$.
4. Contraire : « aucun $1$ », soit $2 \times 2 \times 2 = 8$ codes. $P = 1 - \dfrac{8}{27} = \dfrac{19}{27}$.

</details>

### Exercice 12 · ★★★★★ — Le problème du chevalier de Méré

Au XVIIᵉ siècle, le chevalier de Méré pariait qu'en lançant $4$ fois un dé on obtient au moins un $6$, et qu'en lançant $24$ fois deux dés on obtient au moins un double six. Il gagnait au premier jeu et perdait au second. Les dés sont équilibrés.

1. Lancer $4$ fois un dé : combien y a-t-il d'issues ? Combien ne contiennent aucun $6$ ? En déduire la probabilité $p_1$ d'obtenir au moins un $6$ (valeur exacte et arrondi au millième).
2. Lancer une fois deux dés : combien d'issues ne sont pas un double six ? Par le même raisonnement, exprimer la probabilité $p_2$ d'obtenir au moins un double six en $24$ lancers, puis en donner un arrondi au millième à la calculatrice.
3. Expliquer l'expérience du chevalier.

<details><summary>Corrigé</summary>

1. Chaque lancer a $6$ issues : $6^4 = 1\,296$ issues équiprobables. Sans $6$ : $5^4 = 625$ issues. Donc
$$p_1 = 1 - \frac{625}{1\,296} = \frac{671}{1\,296} \approx 0{,}518.$$
2. Un lancer de deux dés a $36$ issues, dont $35$ ne sont pas un double six. Sur $24$ lancers : $36^{24}$ issues, dont $35^{24}$ sans double six. Donc
$$p_2 = 1 - \frac{35^{24} }{36^{24} } = 1 - \left(\frac{35}{36}\right)^{24} \approx 0{,}491.$$
3. $p_1 > 0{,}5$ : le premier pari est (légèrement) favorable, et sur un grand nombre de parties le chevalier gagne plus souvent qu'il ne perd. $p_2 < 0{,}5$ : le second pari est défavorable. L'intuition « $24$ lancers à $36$ issues, c'est comme $4$ lancers à $6$ issues » est fausse.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Probabilité d'obtenir $5$ avec un dé équilibré <details><summary>Réponse</summary>$\dfrac{1}{6}$</details>
2. $P(A) = 0{,}3$ : que vaut $P(\overline{A})$ ? <details><summary>Réponse</summary>$0{,}7$</details>
3. Nombre d'issues quand on lance deux pièces <details><summary>Réponse</summary>$4$</details>
4. Probabilité d'obtenir deux faces en lançant deux pièces équilibrées <details><summary>Réponse</summary>$\dfrac{1}{4}$</details>
5. $P(A) = 0{,}4$, $P(B) = 0{,}5$, $P(A \cap B) = 0{,}1$ : $P(A \cup B)$ ? <details><summary>Réponse</summary>$0{,}4 + 0{,}5 - 0{,}1 = 0{,}8$</details>
6. $A$ et $B$ incompatibles, $P(A) = 0{,}2$ et $P(B) = 0{,}35$ : $P(A \cup B)$ ? <details><summary>Réponse</summary>$0{,}55$</details>
7. Nombre d'issues quand on lance trois pièces <details><summary>Réponse</summary>$8$</details>
8. Une urne contient $3$ boules rouges et $7$ noires : probabilité de tirer une rouge ? <details><summary>Réponse</summary>$0{,}3$</details>
9. Que vaut la somme des probabilités de toutes les issues ? <details><summary>Réponse</summary>$1$</details>
10. Une probabilité peut-elle valoir $1{,}2$ ? <details><summary>Réponse</summary>Non, elle est toujours entre $0$ et $1$</details>
11. Nombre d'issues quand on lance deux dés à six faces <details><summary>Réponse</summary>$36$</details>
12. Probabilité d'un double six avec deux dés <details><summary>Réponse</summary>$\dfrac{1}{36}$</details>
13. Probabilité de tirer un as dans un jeu de $32$ cartes <details><summary>Réponse</summary>$\dfrac{4}{32} = \dfrac{1}{8}$</details>
14. Dé équilibré : probabilité d'obtenir un nombre premier <details><summary>Réponse</summary>$\{2\,;3\,;5\}$ : $\dfrac{1}{2}$</details>
15. Deux boules tirées sans remise parmi $5$ : nombre de tirages ordonnés ? <details><summary>Réponse</summary>$5 \times 4 = 20$</details>

# Fiches méthodes

## Modéliser une expérience aléatoire

1. Décrire l'univers $\Omega$ : la liste de toutes les issues.
2. Choisir une loi de probabilité : équiprobabilité si l'énoncé le justifie (dé équilibré, tirage au hasard…), sinon probabilités données ou estimées par des fréquences.
3. Vérifier que chaque probabilité est entre $0$ et $1$ et que leur somme vaut $1$.
4. Calculer $P(A)$ en additionnant les probabilités des issues de $A$.

**Exemple.** Pièce truquée avec $P(P) = 0{,}6$ : alors $P(F) = 1 - 0{,}6 = 0{,}4$.

## Utiliser le contraire ou la formule de la réunion

1. Traduire l'énoncé : « ou » $\to$ réunion, « et » $\to$ intersection, « ne … pas », « aucun » $\to$ contraire.
2. Pour « au moins un », penser au contraire « aucun » : $P(A) = 1 - P(\overline{A})$.
3. Pour une réunion : $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
4. Contrôler que le résultat est entre $0$ et $1$.

**Exemple.** $P(A) = 0{,}6$, $P(B) = 0{,}3$, $P(A \cap B) = 0{,}2$ : $P(A \cup B) = 0{,}7$ et $P(\overline{A \cup B}) = 0{,}3$.

## Dénombrer à l'aide d'un tableau

1. Pour deux épreuves, placer les issues de la première en lignes, celles de la seconde en colonnes.
2. Remplir chaque case avec le résultat étudié (somme, couple, produit…).
3. Si les cases sont équiprobables, compter les cases favorables et diviser par le nombre total de cases.

**Exemple.** Deux dés : la somme vaut $4$ dans $3$ cases sur $36$, donc $P = \dfrac{3}{36} = \dfrac{1}{12}$.

## Dénombrer à l'aide d'un arbre

1. Dessiner une branche par issue de la première épreuve, puis, au bout de chacune, une branche par issue de l'épreuve suivante.
2. Attention au tirage **sans remise** : le nombre de branches diminue d'une épreuve à l'autre.
3. Chaque chemin complet est une issue ; si elles sont équiprobables, compter les chemins favorables.

**Exemple.** Deux lancers de pièce : $4$ chemins ; « au moins un pile » correspond à $3$ chemins, $P = \dfrac{3}{4}$.
