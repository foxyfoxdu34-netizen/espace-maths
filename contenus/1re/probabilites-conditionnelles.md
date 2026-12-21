# Cours

## 1. Probabilité conditionnelle

On considère une expérience aléatoire d'univers fini $\Omega$, muni d'une probabilité $P$. Soient $A$ et $B$ deux événements, avec $P(A) \neq 0$.

**Définition.** La **probabilité de $B$ sachant $A$** est le nombre

$$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$

C'est la probabilité que $B$ soit réalisé **lorsqu'on sait que** $A$ est réalisé : on restreint l'univers à $A$.

**Propriétés.** Si $P(A) \neq 0$ :
- $0 \leq P_A(B) \leq 1$ et $P_A(B) + P_A(\overline{B}) = 1$ ;
- **règle du produit** : $P(A \cap B) = P(A) \times P_A(B)$.

> **Exemple.** On lance un dé équilibré à six faces. $A$ : « le résultat est pair » $= \{2, 4, 6\}$ et $B$ : « le résultat est supérieur ou égal à $4$ » $= \{4, 5, 6\}$. Alors $A \cap B = \{4, 6\}$ et $P_A(B) = \dfrac{2/6}{3/6} = \dfrac{2}{3}$, alors que $P(B) = \dfrac{1}{2}$.

**Attention.** En général $P_A(B) \neq P_B(A)$ : « la probabilité d'être malade sachant que le test est positif » n'est pas « la probabilité d'avoir un test positif sachant qu'on est malade ».

## 2. Tableau croisé d'effectifs

On tire au sort, avec équiprobabilité, un individu dans une population. La probabilité d'un événement est alors la **proportion** des individus concernés, et une probabilité conditionnelle se lit en se restreignant à une **ligne** ou à une **colonne** du tableau.

> **Exemple.** On interroge les $250$ élèves de Première d'un lycée.
>
> | | Fait du sport ($S$) | N'en fait pas ($\overline{S}$) | Total |
> |---|---|---|---|
> | Fille ($F$) | $60$ | $70$ | $130$ |
> | Garçon ($\overline{F}$) | $75$ | $45$ | $120$ |
> | Total | $135$ | $115$ | $250$ |
>
> On choisit un élève au hasard. $P(S) = \dfrac{135}{250} = 0{,}54$ ; $P_F(S) = \dfrac{60}{130} = \dfrac{6}{13} \approx 0{,}46$ (parmi les filles) ; $P_S(F) = \dfrac{60}{135} = \dfrac{4}{9} \approx 0{,}44$ (parmi les sportifs).

## 3. Arbres pondérés

Un **arbre pondéré** représente une expérience en plusieurs étapes. Sur les branches du premier niveau on inscrit $P(A)$ et $P(\overline{A})$ ; sur celles du second niveau, les probabilités **conditionnelles** $P_A(B)$, $P_A(\overline{B})$, $P_{\overline{A} }(B)$, $P_{\overline{A} }(\overline{B})$.

**Règles.**
- **Nœud** : la somme des probabilités des branches issues d'un même nœud vaut $1$.
- **Produit** : la probabilité d'un chemin est le produit des probabilités de ses branches, par exemple $P(A \cap B) = P(A) \times P_A(B)$.
- **Somme** : la probabilité d'un événement est la somme des probabilités des chemins qui y mènent.

```
            P_A(B)     B    →  P(A ∩ B) = P(A) × P_A(B)
     P(A)  A
            P_A(B̄)     B̄    →  P(A ∩ B̄)
  •
            P_Ā(B)     B    →  P(Ā ∩ B)
     P(Ā)  Ā
            P_Ā(B̄)     B̄    →  P(Ā ∩ B̄)
```

## 4. Partition et formule des probabilités totales

**Définition.** Des événements $A_1, A_2, \dots, A_n$ forment une **partition** de $\Omega$ (système complet d'événements) s'ils sont de probabilités non nulles, deux à deux incompatibles, et si leur réunion est $\Omega$. Pour tout $A$ avec $0 < P(A) < 1$, $A$ et $\overline{A}$ forment une partition.

**Théorème (formule des probabilités totales).** Si $A_1, \dots, A_n$ forment une partition de $\Omega$, alors pour tout événement $B$ :

$$P(B) = P(A_1 \cap B) + \dots + P(A_n \cap B) = P(A_1)P_{A_1}(B) + \dots + P(A_n)P_{A_n}(B).$$

*Démonstration.* Les événements $A_1 \cap B, \dots, A_n \cap B$ sont deux à deux incompatibles et leur réunion est $B$ (tout résultat de $B$ est dans exactement un $A_i$). Donc $P(B)$ est la somme de leurs probabilités, et chacune s'écrit $P(A_i) \times P_{A_i}(B)$ par la règle du produit.

> **Exemple (faux positifs).** Une maladie touche $1\,\%$ d'une population. Un test est positif chez $99\,\%$ des malades et chez $2\,\%$ des personnes saines. Avec $M$ : « être malade » et $T$ : « test positif » :
> $P(T) = P(M)P_M(T) + P(\overline{M})P_{\overline{M} }(T) = 0{,}01 \times 0{,}99 + 0{,}99 \times 0{,}02 = 0{,}0099 + 0{,}0198 = 0{,}0297$.
> Alors $P_T(M) = \dfrac{P(M \cap T)}{P(T)} = \dfrac{0{,}0099}{0{,}0297} = \dfrac{1}{3}$ : seul **un positif sur trois** est malade, alors que $P_M(T) = 0{,}99$. C'est l'**inversion du conditionnement**.

## 5. Indépendance de deux événements

**Définition.** Deux événements $A$ et $B$ sont **indépendants** si $P(A \cap B) = P(A) \times P(B)$.

**Propriété.** Si $P(A) \neq 0$ : $A$ et $B$ sont indépendants si et seulement si $P_A(B) = P(B)$ (savoir que $A$ est réalisé ne change pas la probabilité de $B$).

**Théorème.** Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants.

*Démonstration.* $A$ est la réunion des événements incompatibles $A \cap B$ et $A \cap \overline{B}$, donc
$P(A \cap \overline{B}) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)\big(1 - P(B)\big) = P(A)P(\overline{B})$.

> **Exemple.** Avec un dé équilibré, $A = \{2, 4, 6\}$ et $C = \{1, 2\}$ : $P(A \cap C) = P(\{2\}) = \dfrac{1}{6}$ et $P(A) \times P(C) = \dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{6}$. Les événements sont indépendants.

**Attention.** Ne pas confondre **indépendants** et **incompatibles** ($A \cap B = \varnothing$) : deux événements incompatibles de probabilités non nulles ne sont jamais indépendants, car $P(A \cap B) = 0 \neq P(A)P(B)$.

## 6. Succession de deux épreuves indépendantes

Lorsqu'on enchaîne deux expériences dont la seconde ne dépend pas du résultat de la première (deux lancers, tirages **avec remise**…), la probabilité d'un couple de résultats $(x\,;y)$ est le **produit** des probabilités : $P\big((x\,;y)\big) = p(x) \times p(y)$. On la représente par un arbre (les mêmes probabilités se répètent au second niveau) ou par un tableau à double entrée.

> **Exemple.** Une urne contient $3$ boules rouges et $2$ bleues. On tire une boule, on la remet, on en tire une seconde. $P(RR) = \dfrac{3}{5} \times \dfrac{3}{5} = \dfrac{9}{25}$ ; « une boule de chaque couleur » : $P(RB) + P(BR) = 2 \times \dfrac{3}{5} \times \dfrac{2}{5} = \dfrac{12}{25}$.

## 7. Algorithme : méthode de Monte-Carlo

On tire au hasard un point $M(x\,;y)$ dans le carré $[0\,;1] \times [0\,;1]$. La probabilité qu'il soit dans le quart de disque $x^2 + y^2 \leq 1$ est égale à l'aire de ce quart de disque, $\dfrac{\pi}{4}$. La fréquence observée sur un grand nombre de tirages, multipliée par $4$, fournit une estimation de $\pi$.

```python
from random import random

def estimation_pi(n):
    compteur = 0
    for k in range(n):
        x, y = random(), random()
        if x**2 + y**2 <= 1:
            compteur = compteur + 1
    return 4 * compteur / n

print(estimation_pi(100000))   # environ 3,14 (varie d'une exécution à l'autre)
```

# Exercices

### Exercice 1 · ★☆☆☆☆

On reprend le tableau du cours ($250$ élèves, sport et sexe). On choisit un élève au hasard. Calculer :

- a) $P(\overline{F})$
- b) $P(F \cap \overline{S})$
- c) $P_{\overline{F} }(S)$
- d) $P_{\overline{S} }(\overline{F})$

<details><summary>Corrigé</summary>

a) $P(\overline{F}) = \dfrac{120}{250} = 0{,}48$.

b) $P(F \cap \overline{S}) = \dfrac{70}{250} = 0{,}28$.

c) Parmi les $120$ garçons, $75$ font du sport : $P_{\overline{F} }(S) = \dfrac{75}{120} = 0{,}625$.

d) Parmi les $115$ non sportifs, $45$ sont des garçons : $P_{\overline{S} }(\overline{F}) = \dfrac{45}{115} = \dfrac{9}{23} \approx 0{,}39$.

</details>

### Exercice 2 · ★★☆☆☆

On donne $P(A) = 0{,}4$, $P_A(B) = 0{,}3$ et $P_{\overline{A} }(B) = 0{,}6$.

1. Construire l'arbre pondéré correspondant.
2. Calculer $P(A \cap B)$, puis $P(B)$.
3. Calculer $P_B(A)$.

<details><summary>Corrigé</summary>

1. Premier niveau : $A$ ($0{,}4$) et $\overline{A}$ ($0{,}6$). Après $A$ : $B$ ($0{,}3$) et $\overline{B}$ ($0{,}7$). Après $\overline{A}$ : $B$ ($0{,}6$) et $\overline{B}$ ($0{,}4$).
2. $P(A \cap B) = 0{,}4 \times 0{,}3 = 0{,}12$. Formule des probabilités totales : $P(B) = 0{,}12 + 0{,}6 \times 0{,}6 = 0{,}12 + 0{,}36 = 0{,}48$.
3. $P_B(A) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{0{,}12}{0{,}48} = 0{,}25$.

</details>

### Exercice 3 · ★★☆☆☆

1. On donne $P(A) = 0{,}5$, $P(B) = 0{,}3$ et $P(A \cup B) = 0{,}65$. Les événements $A$ et $B$ sont-ils indépendants ?
2. $C$ et $D$ sont indépendants, avec $P(C) = 0{,}3$ et $P(C \cup D) = 0{,}58$. Calculer $P(D)$.

<details><summary>Corrigé</summary>

1. $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}5 + 0{,}3 - 0{,}65 = 0{,}15$ et $P(A) \times P(B) = 0{,}15$. Ils sont **indépendants**.
2. On pose $p = P(D)$. Par indépendance $P(C \cap D) = 0{,}3p$, donc $P(C \cup D) = 0{,}3 + p - 0{,}3p = 0{,}3 + 0{,}7p$. L'équation $0{,}3 + 0{,}7p = 0{,}58$ donne $0{,}7p = 0{,}28$, soit $p = 0{,}4$.

</details>

### Exercice 4 · ★★★☆☆

Une usine fabrique des pièces sur trois machines : $M_1$ produit $50\,\%$ des pièces, $M_2$ en produit $30\,\%$ et $M_3$ $20\,\%$. Les taux de pièces défectueuses sont respectivement $2\,\%$, $3\,\%$ et $5\,\%$. On prélève une pièce au hasard ; $D$ : « la pièce est défectueuse ».

1. Calculer $P(D)$.
2. La pièce est défectueuse. Quelle est la probabilité qu'elle vienne de $M_3$ ?

<details><summary>Corrigé</summary>

1. $M_1$, $M_2$, $M_3$ forment une partition. Formule des probabilités totales :
   $P(D) = 0{,}5 \times 0{,}02 + 0{,}3 \times 0{,}03 + 0{,}2 \times 0{,}05 = 0{,}01 + 0{,}009 + 0{,}01 = 0{,}029$.
2. $P_D(M_3) = \dfrac{P(M_3 \cap D)}{P(D)} = \dfrac{0{,}01}{0{,}029} = \dfrac{10}{29} \approx 0{,}345$.

</details>

### Exercice 5 · ★★★☆☆

Une urne contient $4$ boules rouges et $6$ boules blanches. On tire successivement deux boules.

1. Les tirages se font **avec remise**. Calculer la probabilité d'obtenir deux boules de la même couleur.
2. Même question **sans remise**.
3. Sans remise, on note $R_1$ : « la première boule est rouge » et $R_2$ : « la seconde est rouge ». Calculer $P(R_2)$. Les événements $R_1$ et $R_2$ sont-ils indépendants ?

<details><summary>Corrigé</summary>

1. Épreuves indépendantes : $P = 0{,}4 \times 0{,}4 + 0{,}6 \times 0{,}6 = 0{,}16 + 0{,}36 = 0{,}52$.
2. Après un premier tirage rouge, il reste $3$ rouges sur $9$ boules : $P = \dfrac{4}{10} \times \dfrac{3}{9} + \dfrac{6}{10} \times \dfrac{5}{9} = \dfrac{12}{90} + \dfrac{30}{90} = \dfrac{42}{90} = \dfrac{7}{15} \approx 0{,}467$.
3. Probabilités totales : $P(R_2) = \dfrac{4}{10} \times \dfrac{3}{9} + \dfrac{6}{10} \times \dfrac{4}{9} = \dfrac{12}{90} + \dfrac{24}{90} = \dfrac{36}{90} = 0{,}4$.
   Or $P(R_1 \cap R_2) = \dfrac{12}{90} = \dfrac{2}{15} \approx 0{,}133$ et $P(R_1) \times P(R_2) = 0{,}4 \times 0{,}4 = 0{,}16$. Ils ne sont **pas indépendants**.

</details>

### Exercice 6 · ★★★★☆

Un test de dépistage est positif chez $95\,\%$ des malades et négatif chez $90\,\%$ des personnes saines. On note $p$ la proportion de malades dans la population, $M$ : « être malade », $T$ : « test positif ».

1. Dans cette question $p = 0{,}1$. Calculer $P(T)$, puis $P_T(M)$.
2. Exprimer $P_T(M)$ en fonction de $p$.
3. À partir de quelle proportion $p$ de malades a-t-on $P_T(M) \geq 0{,}9$ ?

<details><summary>Corrigé</summary>

1. $P_{\overline{M} }(T) = 1 - 0{,}9 = 0{,}1$. Donc $P(T) = 0{,}1 \times 0{,}95 + 0{,}9 \times 0{,}1 = 0{,}095 + 0{,}09 = 0{,}185$ et $P_T(M) = \dfrac{0{,}095}{0{,}185} = \dfrac{19}{37} \approx 0{,}514$. À peine un positif sur deux est malade.
2. $P(T) = 0{,}95p + 0{,}1(1 - p) = 0{,}85p + 0{,}1$, donc $P_T(M) = \dfrac{0{,}95p}{0{,}85p + 0{,}1}$.
3. Le dénominateur est positif, donc $P_T(M) \geq 0{,}9 \iff 0{,}95p \geq 0{,}9(0{,}85p + 0{,}1) \iff 0{,}95p \geq 0{,}765p + 0{,}09 \iff 0{,}185p \geq 0{,}09 \iff p \geq \dfrac{18}{37}$.
   Il faut donc que près de $48{,}6\,\%$ de la population soit malade : un test seul est peu fiable pour une maladie rare.

</details>

### Exercice 7 · ★★★★★

Dans une ville, s'il pleut un jour, il pleut le lendemain avec probabilité $0{,}7$ ; s'il ne pleut pas un jour, il pleut le lendemain avec probabilité $0{,}2$. Il pleut lundi avec probabilité $0{,}5$. On note $L$, $M$, $W$ les événements « il pleut lundi », « mardi », « mercredi ».

1. Calculer $P(M)$.
2. Calculer $P(W)$.
3. Il pleut mercredi. Quelle est la probabilité qu'il ait plu mardi ?
4. Les événements $M$ et $W$ sont-ils indépendants ?

<details><summary>Corrigé</summary>

1. $P(M) = 0{,}5 \times 0{,}7 + 0{,}5 \times 0{,}2 = 0{,}35 + 0{,}1 = 0{,}45$.
2. On applique la même formule un jour plus tard, avec la partition $M$, $\overline{M}$ : $P(W) = 0{,}45 \times 0{,}7 + 0{,}55 \times 0{,}2 = 0{,}315 + 0{,}11 = 0{,}425$.
3. $P_W(M) = \dfrac{P(M \cap W)}{P(W)} = \dfrac{0{,}315}{0{,}425} = \dfrac{63}{85} \approx 0{,}741$.
4. $P_M(W) = 0{,}7 \neq P(W) = 0{,}425$ : $M$ et $W$ ne sont **pas indépendants** (la pluie de mardi influe sur celle de mercredi).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $P(A) = 0{,}5$ et $P(A \cap B) = 0{,}2$ : $P_A(B)$ ? <details><summary>Réponse</summary>$0{,}4$</details>
2. $P_A(B) = 0{,}3$ : $P_A(\overline{B})$ ? <details><summary>Réponse</summary>$0{,}7$</details>
3. $P(A) = 0{,}6$ et $P_A(B) = 0{,}5$ : $P(A \cap B)$ ? <details><summary>Réponse</summary>$0{,}3$</details>
4. Somme des probabilités des branches issues d'un même nœud ? <details><summary>Réponse</summary>$1$</details>
5. $P(A \cap B) = 0{,}12$ et $P(\overline{A} \cap B) = 0{,}18$ : $P(B)$ ? <details><summary>Réponse</summary>$0{,}3$</details>
6. $A$ et $B$ indépendants, $P(A) = 0{,}2$, $P(B) = 0{,}5$ : $P(A \cap B)$ ? <details><summary>Réponse</summary>$0{,}1$</details>
7. $A$ et $B$ indépendants, $P(B) = 0{,}7$ : $P_A(B)$ ? <details><summary>Réponse</summary>$0{,}7$</details>
8. Deux événements incompatibles de probabilités non nulles peuvent-ils être indépendants ? <details><summary>Réponse</summary>Non, car $P(A \cap B) = 0 \neq P(A)P(B)$.</details>
9. On lance deux fois une pièce équilibrée : probabilité d'obtenir deux fois Pile ? <details><summary>Réponse</summary>$\dfrac{1}{4}$</details>
10. $A$ et $B$ indépendants, $P(A) = 0{,}4$, $P(B) = 0{,}5$ : $P(A \cap \overline{B})$ ? <details><summary>Réponse</summary>$0{,}2$</details>
11. Dans un tableau, $30$ filles dont $12$ internes : probabilité qu'un élève soit interne sachant que c'est une fille ? <details><summary>Réponse</summary>$\dfrac{12}{30} = 0{,}4$</details>
12. Traduire « la probabilité que le test soit positif sachant que la personne est malade » <details><summary>Réponse</summary>$P_M(T)$</details>

# Fiches méthodes

## Construire et exploiter un arbre pondéré

1. Repérer dans l'énoncé l'événement du **premier niveau** (celui dont on connaît la probabilité « tout court ») et celui du second niveau.
2. Traduire chaque pourcentage : « parmi les $A$, $30\,\%$ ont $B$ » se traduit par $P_A(B) = 0{,}3$.
3. Compléter les branches manquantes : la somme des branches issues d'un nœud vaut $1$.
4. Pour un chemin, **multiplier** ; pour un événement atteint par plusieurs chemins, **additionner**.

## Calculer une probabilité « inversée » $P_B(A)$

1. Calculer $P(A \cap B) = P(A) \times P_A(B)$ (un chemin de l'arbre).
2. Calculer $P(B)$ par la formule des probabilités totales (somme de tous les chemins menant à $B$).
3. Conclure : $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$.

## Lire une probabilité dans un tableau croisé

1. Vérifier les totaux des lignes et des colonnes.
2. Pour $P(A)$ ou $P(A \cap B)$ : diviser l'effectif concerné par l'**effectif total**.
3. Pour $P_A(B)$ : diviser l'effectif de $A \cap B$ par l'**effectif de $A$** (total de la ligne ou de la colonne de $A$).

## Démontrer que deux événements sont (ou non) indépendants

1. Calculer $P(A \cap B)$ (souvent avec la règle du produit ou $P(A) + P(B) - P(A \cup B)$).
2. Calculer le produit $P(A) \times P(B)$.
3. Comparer : égalité → indépendants ; sinon non. On peut aussi comparer $P_A(B)$ et $P(B)$.
4. Ne pas confondre avec « incompatibles », qui se vérifie par $A \cap B = \varnothing$.
