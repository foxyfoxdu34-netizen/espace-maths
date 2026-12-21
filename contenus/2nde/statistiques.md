# Cours

## 1. Proportions et pourcentages

**Définition.** Soit $E$ une population d'effectif $n_E$ et $A$ une sous-population de $E$ d'effectif $n_A$. La **proportion** (ou **fréquence**) de $A$ dans $E$ est le nombre
$$p = \frac{n_A}{n_E}, \qquad \text{d'où} \qquad n_A = p \times n_E \quad \text{et} \quad n_E = \frac{n_A}{p}.$$
On a toujours $0 \leq p \leq 1$. Une proportion s'exprime souvent en **pourcentage** : $p = \dfrac{t}{100}$ s'écrit $t\,\%$.

> **Exemple.** Dans une classe de $30$ élèves, $12$ font du latin : $p = \dfrac{12}{30} = 0{,}4$, soit $40\,\%$. Dans un lycée de $1\,200$ élèves dont $45\,\%$ sont en seconde, il y a $0{,}45 \times 1\,200 = 540$ élèves de seconde.

## 2. Pourcentage de pourcentage

**Propriété.** Si $A \subset B \subset E$, si $p_1$ est la proportion de $B$ dans $E$ et $p_2$ la proportion de $A$ dans $B$, alors la proportion de $A$ dans $E$ est
$$p = p_1 \times p_2.$$

*Justification.* $\dfrac{n_A}{n_E} = \dfrac{n_A}{n_B} \times \dfrac{n_B}{n_E} = p_2 \times p_1$.

> **Exemple.** Dans un lycée, $60\,\%$ des élèves sont des filles et $25\,\%$ des filles pratiquent un sport en club. La proportion d'élèves du lycée qui sont des filles pratiquant un sport en club est $0{,}6 \times 0{,}25 = 0{,}15$, soit $15\,\%$.

## 3. Évolutions : variation absolue, taux, coefficient multiplicateur

**Définitions.** Une grandeur passe d'une valeur $V_0 > 0$ à une valeur $V_1$.

- La **variation absolue** est $V_1 - V_0$ (dans l'unité de la grandeur).
- La **variation relative**, ou **taux d'évolution**, est $t = \dfrac{V_1 - V_0}{V_0}$ (sans unité, souvent en %).
- Le **coefficient multiplicateur** est $CM = \dfrac{V_1}{V_0} = 1 + t$, de sorte que $V_1 = (1 + t) \times V_0$.

Une hausse de $t\,\%$ correspond à $CM = 1 + \dfrac{t}{100} > 1$ ; une baisse de $t\,\%$ à $CM = 1 - \dfrac{t}{100} < 1$.

> **Exemple.** Un prix passe de $80$ € à $92$ € : variation absolue $12$ €, taux $t = \dfrac{12}{80} = 0{,}15$, soit une hausse de $15\,\%$, et $CM = 1{,}15$. Un article à $60$ € baisse de $20\,\%$ : $CM = 0{,}8$ et le nouveau prix est $0{,}8 \times 60 = 48$ €.

**Attention : proportion ou évolution ?** Un pourcentage peut exprimer une proportion (« $8\,\%$ des actifs sont au chômage ») ou une évolution (« le chômage a augmenté de $8\,\%$ »). Si une proportion passe de $8\,\%$ à $10\,\%$, elle augmente de $2$ **points de pourcentage**, ce qui représente une hausse de $\dfrac{2}{8} = 25\,\%$.

## 4. Évolutions successives et évolution réciproque

**Propriété (évolutions successives).** Si une grandeur subit des évolutions successives de coefficients multiplicateurs $CM_1$, $CM_2$, …, $CM_k$, le coefficient multiplicateur global est le **produit** :
$$CM_{\text{global}} = CM_1 \times CM_2 \times \cdots \times CM_k, \qquad t_{\text{global}} = CM_{\text{global}} - 1.$$

*Justification (deux évolutions).* $V_1 = CM_1 \times V_0$ et $V_2 = CM_2 \times V_1$, donc $V_2 = (CM_1 \times CM_2) \times V_0$.

> **Exemple.** Une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ : $CM = 1{,}2 \times 0{,}8 = 0{,}96$, soit une **baisse** globale de $4\,\%$. Les taux ne s'additionnent pas !

**Propriété (évolution réciproque).** L'évolution qui ramène $V_1$ à $V_0$ a pour coefficient multiplicateur l'**inverse** :
$$CM' = \frac{V_0}{V_1} = \frac{1}{CM}.$$

> **Exemple.** Après une hausse de $25\,\%$, pour revenir au prix initial il faut appliquer $CM' = \dfrac{1}{1{,}25} = 0{,}8$, soit une baisse de $20\,\%$ (et non de $25\,\%$).

## 5. Moyenne pondérée et linéarité

**Définition.** Pour une série de valeurs $x_1, \dots, x_k$ d'effectifs $n_1, \dots, n_k$ (effectif total $N = n_1 + \cdots + n_k$), la **moyenne** est
$$\overline{x} = \frac{n_1 x_1 + n_2 x_2 + \cdots + n_k x_k}{N} = f_1 x_1 + f_2 x_2 + \cdots + f_k x_k,$$
où $f_i = \dfrac{n_i}{N}$ est la fréquence de $x_i$. Les effectifs (ou les coefficients) jouent le rôle de **poids**.

> **Exemple.** Notes $10$ (coefficient $2$), $14$ (coefficient $3$) et $16$ (coefficient $1$) : $\overline{x} = \dfrac{2 \times 10 + 3 \times 14 + 1 \times 16}{6} = \dfrac{78}{6} = 13$.

**Propriété (linéarité de la moyenne).** Si on transforme chaque valeur par $y_i = a x_i + b$ ($a$, $b$ réels), alors
$$\overline{y} = a\,\overline{x} + b.$$

*Démonstration.* $\overline{y} = \dfrac{1}{N}\sum n_i (a x_i + b) = a \times \dfrac{1}{N}\sum n_i x_i + b \times \dfrac{1}{N}\sum n_i = a\,\overline{x} + b$, car $\sum n_i = N$.

> **Exemple.** Une série de températures a pour moyenne $20$ °C. En degrés Fahrenheit ($y = 1{,}8x + 32$), la moyenne est $1{,}8 \times 20 + 32 = 68$ °F.

## 6. Médiane, quartiles, écart interquartile

On range les $N$ valeurs de la série dans l'ordre croissant.

- La **médiane** $Me$ partage la série en deux parties de même effectif : si $N$ est impair, c'est la valeur de rang $\dfrac{N + 1}{2}$ ; si $N$ est pair, c'est la moyenne des valeurs de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.
- Le **premier quartile** $Q_1$ est la plus petite valeur de la série telle qu'au moins $25\,\%$ des valeurs lui soient inférieures ou égales : c'est la valeur de rang $\dfrac{N}{4}$ arrondi à l'entier supérieur.
- Le **troisième quartile** $Q_3$ est la plus petite valeur telle qu'au moins $75\,\%$ des valeurs lui soient inférieures ou égales : rang $\dfrac{3N}{4}$ arrondi à l'entier supérieur.
- L'**écart interquartile** est $Q_3 - Q_1$ : c'est un **indicateur de dispersion** ; environ la moitié des valeurs sont dans $[Q_1\,;Q_3]$.

> **Exemple.** Série : $3$ ; $5$ ; $7$ ; $8$ ; $9$ ; $11$ ; $12$ ; $14$ ; $15$ ; $20$ ($N = 10$). $Me = \dfrac{9 + 11}{2} = 10$. $\dfrac{N}{4} = 2{,}5$ donc $Q_1$ est la $3^\text{e}$ valeur : $Q_1 = 7$. $\dfrac{3N}{4} = 7{,}5$ donc $Q_3$ est la $8^\text{e}$ valeur : $Q_3 = 14$. Écart interquartile : $14 - 7 = 7$.

La médiane et l'écart interquartile sont peu sensibles aux valeurs extrêmes, contrairement à la moyenne et à l'écart type.

## 7. Écart type

**Définition.** L'**écart type** d'une série de moyenne $\overline{x}$ est
$$s = \sqrt{\frac{n_1 (x_1 - \overline{x})^2 + n_2 (x_2 - \overline{x})^2 + \cdots + n_k (x_k - \overline{x})^2}{N}}.$$
C'est la racine carrée de la moyenne des carrés des écarts à la moyenne (cette moyenne s'appelle la **variance**). Il mesure la dispersion des valeurs **autour de la moyenne** et s'exprime dans la même unité que les valeurs. Plus $s$ est grand, plus la série est dispersée ; $s = 0$ signifie que toutes les valeurs sont égales.

> **Exemple.** Série : $2$ ; $4$ ; $4$ ; $4$ ; $5$ ; $5$ ; $7$ ; $9$. Moyenne $\overline{x} = \dfrac{40}{8} = 5$. Carrés des écarts : $9$ ; $1$ ; $1$ ; $1$ ; $0$ ; $0$ ; $4$ ; $16$, de somme $32$. Variance $\dfrac{32}{8} = 4$, donc $s = 2$.

**Comparer deux séries.** On décrit en phrases : la tendance centrale (moyenne, médiane : laquelle est la plus élevée ?) puis la dispersion (écart type, écart interquartile, étendue : laquelle est la plus homogène ?), en s'appuyant sur les indicateurs ou sur des diagrammes en boîte.

## 8. Algorithme : moyenne, écart type et intervalle $[m - 2s\,;m + 2s]$

La fonction suivante reçoit une liste de valeurs (données réelles ou issues d'une simulation) et renvoie la moyenne $m$, l'écart type $s$ et la proportion de valeurs appartenant à $[m - 2s\,;m + 2s]$.

```python
from math import sqrt

def indicateurs(L):
    N = len(L)
    m = sum(L) / N
    s = sqrt(sum((x - m)**2 for x in L) / N)
    compteur = 0
    for x in L:
        if m - 2*s <= x <= m + 2*s:
            compteur = compteur + 1
    return m, s, compteur / N

print(indicateurs([2, 4, 4, 4, 5, 5, 7, 9]))   # (5.0, 2.0, 1.0)
```

Pour de nombreuses séries « en cloche », on observe qu'environ $95\,\%$ des valeurs sont dans $[m - 2s\,;m + 2s]$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Effectifs et proportions

1. Une classe de $35$ élèves compte $14$ élèves demi-pensionnaires. Quelle est la proportion de demi-pensionnaires, en pourcentage ?
2. Une ville de $24\,000$ habitants compte $15\,\%$ de moins de $10$ ans. Combien d'habitants ont moins de $10$ ans ?
3. Dans une association, $63$ adhérents, soit $18\,\%$ des adhérents, sont mineurs. Combien l'association a-t-elle d'adhérents ?

<details><summary>Corrigé</summary>

1. $p = \dfrac{14}{35} = 0{,}4$, soit $40\,\%$.
2. $n_A = 0{,}15 \times 24\,000 = 3\,600$ habitants.
3. $n_E = \dfrac{n_A}{p} = \dfrac{63}{0{,}18} = 350$ adhérents.

</details>

### Exercice 2 · ★☆☆☆☆ — Taux d'évolution

1. Un loyer passe de $150$ € à $168$ €. Calculer la variation absolue et le taux d'évolution.
2. Un article coûte $80$ €. Il baisse de $15\,\%$. Quel est son nouveau prix ?
3. Après une hausse de $8\,\%$, un livre coûte $54$ €. Quel était son prix initial ?

<details><summary>Corrigé</summary>

1. Variation absolue : $168 - 150 = 18$ €. Taux : $t = \dfrac{18}{150} = 0{,}12$, soit une hausse de $12\,\%$.
2. $CM = 1 - 0{,}15 = 0{,}85$ et $0{,}85 \times 80 = 68$ €.
3. $V_1 = 1{,}08 \times V_0$, donc $V_0 = \dfrac{54}{1{,}08} = 50$ €.

</details>

### Exercice 3 · ★★☆☆☆ — Pourcentages de pourcentages

1. Une entreprise de $750$ salariés compte $52\,\%$ de femmes ; $30\,\%$ des femmes sont cadres. Quelle proportion des salariés sont des femmes cadres ? Combien sont-elles ?
2. Dans une commune, $35\,\%$ des habitants ont moins de $25$ ans, et parmi eux $20\,\%$ sont étudiants. Quelle est la proportion d'étudiants de moins de $25$ ans dans la commune ?

<details><summary>Corrigé</summary>

1. $p = 0{,}52 \times 0{,}3 = 0{,}156$, soit $15{,}6\,\%$ des salariés. Effectif : $0{,}156 \times 750 = 117$ femmes cadres.
2. $p = 0{,}35 \times 0{,}2 = 0{,}07$, soit $7\,\%$ des habitants.

</details>

### Exercice 4 · ★★☆☆☆ — Évolutions successives

Déterminer le taux d'évolution global dans chaque cas.

- a) Deux hausses successives de $10\,\%$.
- b) Une baisse de $30\,\%$ suivie d'une hausse de $30\,\%$.
- c) Une hausse de $5\,\%$, puis une baisse de $10\,\%$, puis une hausse de $20\,\%$.

<details><summary>Corrigé</summary>

a) $CM = 1{,}1 \times 1{,}1 = 1{,}21$ : hausse globale de $21\,\%$ (et non $20\,\%$).

b) $CM = 0{,}7 \times 1{,}3 = 0{,}91$ : baisse globale de $9\,\%$.

c) $CM = 1{,}05 \times 0{,}9 \times 1{,}2 = 1{,}134$ : hausse globale de $13{,}4\,\%$.

</details>

### Exercice 5 · ★★☆☆☆ — Évolution réciproque

1. Après une hausse de $60\,\%$, un prix vaut $400$ €. Quel était le prix initial ? Quel taux d'évolution permet de revenir au prix initial ?
2. Un salaire a baissé de $20\,\%$. De quel pourcentage doit-il augmenter pour retrouver sa valeur initiale ?

<details><summary>Corrigé</summary>

1. $V_0 = \dfrac{400}{1{,}6} = 250$ €. $CM' = \dfrac{1}{1{,}6} = 0{,}625$, soit une baisse de $37{,}5\,\%$ (vérification : $0{,}625 \times 400 = 250$).
2. $CM' = \dfrac{1}{0{,}8} = 1{,}25$ : il faut une hausse de $25\,\%$.

</details>

### Exercice 6 · ★★★☆☆ — Série donnée par un tableau d'effectifs

Notes obtenues par $20$ élèves à un devoir :

| Note | $8$ | $10$ | $12$ | $14$ | $16$ |
|---|---|---|---|---|---|
| Effectif | $3$ | $5$ | $6$ | $4$ | $2$ |

1. Calculer la moyenne de la série.
2. Déterminer la médiane, les quartiles et l'écart interquartile.

<details><summary>Corrigé</summary>

1. $\overline{x} = \dfrac{3 \times 8 + 5 \times 10 + 6 \times 12 + 4 \times 14 + 2 \times 16}{20} = \dfrac{24 + 50 + 72 + 56 + 32}{20} = \dfrac{234}{20} = 11{,}7$.
2. Effectifs cumulés croissants : $3$ ; $8$ ; $14$ ; $18$ ; $20$.
   - $N = 20$ est pair : la médiane est la moyenne des $10^\text{e}$ et $11^\text{e}$ valeurs, qui valent toutes deux $12$ : $Me = 12$.
   - $\dfrac{N}{4} = 5$ : $Q_1$ est la $5^\text{e}$ valeur, $Q_1 = 10$.
   - $\dfrac{3N}{4} = 15$ : $Q_3$ est la $15^\text{e}$ valeur, $Q_3 = 14$.
   - Écart interquartile : $14 - 10 = 4$.

</details>

### Exercice 7 · ★★★☆☆ — Linéarité de la moyenne et regroupement

1. Le salaire mensuel moyen dans une entreprise est de $1\,800$ €. Chaque salaire est augmenté de $3\,\%$, puis chaque salarié reçoit une prime mensuelle de $50$ €. Quel est le nouveau salaire moyen ?
2. Un groupe A de $12$ élèves a une moyenne de $11$, un groupe B de $18$ élèves une moyenne de $13$. Quelle est la moyenne des $30$ élèves ? Pourquoi n'est-ce pas $12$ ?

<details><summary>Corrigé</summary>

1. Chaque salaire $x$ devient $y = 1{,}03x + 50$. Par linéarité : $\overline{y} = 1{,}03 \times 1\,800 + 50 = 1\,854 + 50 = 1\,904$ €.
2. Somme des notes : $12 \times 11 + 18 \times 13 = 132 + 234 = 366$, donc moyenne $\dfrac{366}{30} = 12{,}2$. Ce n'est pas $\dfrac{11 + 13}{2} = 12$ car les groupes n'ont pas le même effectif : c'est une moyenne **pondérée**, plus proche de la moyenne du groupe le plus nombreux.

</details>

### Exercice 8 · ★★★☆☆ — Calcul d'écarts types

1. Calculer la moyenne et l'écart type de la série A : $6$ ; $8$ ; $10$ ; $12$ ; $14$.
2. Même question pour la série B : $2$ ; $6$ ; $10$ ; $14$ ; $18$.
3. Comparer les deux séries.

<details><summary>Corrigé</summary>

1. $\overline{x}_A = \dfrac{50}{5} = 10$. Carrés des écarts : $16$ ; $4$ ; $0$ ; $4$ ; $16$, de somme $40$. Variance $\dfrac{40}{5} = 8$, $s_A = \sqrt{8} = 2\sqrt{2} \approx 2{,}83$.
2. $\overline{x}_B = \dfrac{50}{5} = 10$. Carrés des écarts : $64$ ; $16$ ; $0$ ; $16$ ; $64$, de somme $160$. Variance $32$, $s_B = \sqrt{32} = 4\sqrt{2} \approx 5{,}66$.
3. Même moyenne $10$ (et même médiane $10$), mais la série B est deux fois plus dispersée : $s_B = 2 s_A$. En effet, les écarts à la moyenne de B sont le double de ceux de A.

</details>

### Exercice 9 · ★★★☆☆ — Décrire les différences entre deux séries

Deux classes ont passé le même contrôle. Voici les indicateurs de leurs notes :

| | Moyenne | Médiane | $Q_1$ | $Q_3$ | Écart type |
|---|---|---|---|---|---|
| Classe A | $11{,}2$ | $11$ | $9$ | $13$ | $2{,}1$ |
| Classe B | $11{,}4$ | $12$ | $7$ | $15$ | $4{,}3$ |

Rédiger une comparaison des résultats des deux classes.

<details><summary>Corrigé</summary>

**Tendance centrale.** Les moyennes sont très proches ($11{,}2$ et $11{,}4$). La médiane de B est plus élevée : au moins la moitié des élèves de B ont $12$ ou plus, contre $11$ ou plus en A.

**Dispersion.** L'écart interquartile vaut $13 - 9 = 4$ en A et $15 - 7 = 8$ en B ; l'écart type de B ($4{,}3$) est environ le double de celui de A ($2{,}1$). La classe A est donc beaucoup plus **homogène** ; la classe B a à la fois plus de notes faibles (un quart des élèves ont $7$ ou moins) et plus de très bonnes notes (un quart ont $15$ ou plus).

</details>

### Exercice 10 · ★★★★☆ — Points de pourcentage et évolutions répétées

1. Le taux de chômage d'une région passe de $8\,\%$ à $10\,\%$. Un journal titre « le chômage augmente de $2\,\%$ ». Corriger ce titre.
2. Un loyer augmente de $4\,\%$ par an pendant $3$ ans. Quel est le taux d'évolution global ?
3. Quel taux d'évolution unique ramènerait ce loyer à sa valeur de départ ? (Arrondir à $0{,}1\,\%$.)

<details><summary>Corrigé</summary>

1. Le taux de chômage augmente de $2$ **points**. En pourcentage, l'évolution est $\dfrac{10 - 8}{8} = 0{,}25$, soit une hausse de $25\,\%$ du nombre de chômeurs (à population active constante).
2. $CM = 1{,}04^3 = 1{,}124864$ : hausse globale d'environ $12{,}49\,\%$ (et non $12\,\%$).
3. $CM' = \dfrac{1}{1{,}124864} \approx 0{,}889$ : baisse d'environ $11{,}1\,\%$.

</details>

### Exercice 11 · ★★★★☆ — Soldes cumulées

Un magasin affiche « $-30\,\%$ » sur un manteau à $120$ €, puis, en caisse, une remise supplémentaire de $20\,\%$ sur le prix soldé. Un client pense obtenir $50\,\%$ de réduction.

1. Calculer le prix payé et le taux de réduction global. Le client a-t-il raison ?
2. Quelle remise supplémentaire (au lieu de $20\,\%$) aurait donné une réduction globale de $50\,\%$ ? (Arrondir à $0{,}01\,\%$.)

<details><summary>Corrigé</summary>

1. $CM = 0{,}7 \times 0{,}8 = 0{,}56$. Prix payé : $0{,}56 \times 120 = 67{,}20$ €. La réduction globale est de $44\,\%$ : le client a tort, les taux ne s'additionnent pas.
2. On cherche $CM_2$ tel que $0{,}7 \times CM_2 = 0{,}5$ : $CM_2 = \dfrac{0{,}5}{0{,}7} = \dfrac{5}{7} \approx 0{,}7143$, soit une remise d'environ $28{,}57\,\%$.

</details>

### Exercice 12 · ★★★★☆ — Lire une fonction Python

On considère la fonction `indicateurs(L)` de la section 8 du cours, appliquée à la liste des durées (en minutes) de trajet de $10$ élèves :

`L = [10, 12, 9, 11, 10, 12, 11, 10, 9, 26]`

1. Que contient la variable `compteur` à la fin de la boucle ?
2. Calculer à la main la moyenne $m$ et l'écart type $s$ (arrondi au centième).
3. Quelle valeur renvoie la fonction ? Interpréter.

<details><summary>Corrigé</summary>

1. `compteur` contient le nombre de valeurs de la liste comprises entre $m - 2s$ et $m + 2s$.
2. $m = \dfrac{120}{10} = 12$. Carrés des écarts : $4$ ; $0$ ; $9$ ; $1$ ; $4$ ; $0$ ; $1$ ; $4$ ; $9$ ; $196$, de somme $228$. Variance $22{,}8$ et $s = \sqrt{22{,}8} \approx 4{,}77$.
3. $[m - 2s\,;m + 2s] \approx [2{,}45\,;21{,}55]$. Toutes les valeurs y sont sauf $26$ : la fonction renvoie $(12.0,\ 4.77\ldots,\ 0.9)$. La valeur $26$ est atypique ; elle tire la moyenne vers le haut ($12$ alors que la médiane vaut $10{,}5$) et gonfle l'écart type.

</details>

### Exercice 13 · ★★★★★ — Effet d'une transformation affine sur l'écart type

Une série $x_1, \dots, x_N$ a pour moyenne $\overline{x} = 12$ et pour écart type $s_x = 3$. On pose $y_i = 2x_i - 5$ pour tout $i$.

1. Calculer la moyenne $\overline{y}$.
2. Exprimer $y_i - \overline{y}$ en fonction de $x_i - \overline{x}$. En déduire que $s_y = 2 s_x$, puis la valeur de $s_y$.
3. Plus généralement, si $y_i = a x_i + b$, que vaut $s_y$ ? Que devient l'écart type quand on ajoute une même constante à toutes les valeurs ?

<details><summary>Corrigé</summary>

1. Par linéarité : $\overline{y} = 2 \times 12 - 5 = 19$.
2. $y_i - \overline{y} = (2x_i - 5) - (2\overline{x} - 5) = 2(x_i - \overline{x})$. Donc $(y_i - \overline{y})^2 = 4(x_i - \overline{x})^2$ et
$$s_y^2 = \frac{1}{N}\sum (y_i - \overline{y})^2 = 4 \times \frac{1}{N}\sum (x_i - \overline{x})^2 = 4 s_x^2.$$
Comme un écart type est positif, $s_y = 2 s_x = 6$.
3. De même $y_i - \overline{y} = a(x_i - \overline{x})$, d'où $s_y^2 = a^2 s_x^2$ et $s_y = |a|\, s_x$. Ajouter une constante ($a = 1$) ne change pas l'écart type : la série est simplement décalée, sa dispersion est la même.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $25\,\%$ de $80$ <details><summary>Réponse</summary>$20$</details>
2. $12$ élèves sur $48$, en pourcentage <details><summary>Réponse</summary>$25\,\%$</details>
3. Coefficient multiplicateur d'une hausse de $7\,\%$ <details><summary>Réponse</summary>$1{,}07$</details>
4. Coefficient multiplicateur d'une baisse de $15\,\%$ <details><summary>Réponse</summary>$0{,}85$</details>
5. $200$ augmenté de $10\,\%$ <details><summary>Réponse</summary>$220$</details>
6. Taux d'évolution de $40$ à $30$ <details><summary>Réponse</summary>$-25\,\%$ (car $\dfrac{-10}{40} = -0{,}25$)</details>
7. Une hausse de $50\,\%$ puis une baisse de $50\,\%$ : évolution globale ? <details><summary>Réponse</summary>$1{,}5 \times 0{,}5 = 0{,}75$ : baisse de $25\,\%$</details>
8. Évolution réciproque d'une hausse de $100\,\%$ <details><summary>Réponse</summary>Baisse de $50\,\%$ (coefficient $\dfrac{1}{2}$)</details>
9. $50\,\%$ de $40\,\%$ <details><summary>Réponse</summary>$20\,\%$</details>
10. Moyenne de $4$ ; $8$ ; $12$ <details><summary>Réponse</summary>$8$</details>
11. Médiane de $3$ ; $1$ ; $7$ ; $5$ ; $9$ <details><summary>Réponse</summary>$5$ (série ordonnée : $1$ ; $3$ ; $5$ ; $7$ ; $9$)</details>
12. Une série a pour moyenne $10$ et écart type $3$. On ajoute $2$ à chaque valeur : nouvelle moyenne et nouvel écart type ? <details><summary>Réponse</summary>Moyenne $12$, écart type inchangé : $3$</details>
13. Écart type de la série $5$ ; $5$ ; $5$ ; $5$ <details><summary>Réponse</summary>$0$</details>
14. Un taux passe de $5\,\%$ à $6\,\%$ : en points ? en pourcentage ? <details><summary>Réponse</summary>$+1$ point, soit une hausse de $20\,\%$</details>
15. $Q_1 = 8$ et $Q_3 = 15$ : écart interquartile ? <details><summary>Réponse</summary>$7$</details>

# Fiches méthodes

## Calculer un taux d'évolution

1. Identifier la valeur de départ $V_0$ et la valeur d'arrivée $V_1$.
2. Calculer $t = \dfrac{V_1 - V_0}{V_0}$ (ou $CM = \dfrac{V_1}{V_0}$, puis $t = CM - 1$).
3. Convertir en pourcentage et conclure : hausse si $t > 0$, baisse si $t < 0$.
4. Pour retrouver une valeur : $V_1 = CM \times V_0$ ou $V_0 = \dfrac{V_1}{CM}$.

**Exemple.** De $250$ à $215$ : $t = \dfrac{-35}{250} = -0{,}14$, baisse de $14\,\%$.

## Enchaîner des évolutions ou revenir en arrière

1. Traduire chaque taux en coefficient multiplicateur : $CM = 1 + t$.
2. Évolutions successives : **multiplier** les coefficients.
3. Évolution réciproque : prendre l'**inverse** du coefficient.
4. Revenir au taux : $t = CM - 1$, en pourcentage. Ne jamais additionner les taux.

**Exemple.** $+10\,\%$ puis $-10\,\%$ : $1{,}1 \times 0{,}9 = 0{,}99$, baisse de $1\,\%$. Réciproque de $-10\,\%$ : $\dfrac{1}{0{,}9} \approx 1{,}111$, hausse d'environ $11{,}1\,\%$.

## Déterminer médiane et quartiles

1. Ranger les valeurs dans l'ordre croissant (ou calculer les effectifs cumulés croissants).
2. Médiane : valeur de rang $\dfrac{N + 1}{2}$ si $N$ impair, moyenne des valeurs de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$ si $N$ pair.
3. $Q_1$ : valeur de rang $\dfrac{N}{4}$ arrondi à l'entier supérieur ; $Q_3$ : rang $\dfrac{3N}{4}$ arrondi à l'entier supérieur.
4. Écart interquartile : $Q_3 - Q_1$.

**Exemple.** $N = 15$ valeurs : médiane au rang $8$, $Q_1$ au rang $4$ ($3{,}75 \to 4$), $Q_3$ au rang $12$ ($11{,}25 \to 12$).

## Calculer une moyenne et un écart type

1. Moyenne : $\overline{x} = \dfrac{\sum n_i x_i}{N}$ (penser aux effectifs ou coefficients).
2. Calculer chaque écart $x_i - \overline{x}$, puis son carré.
3. Faire la moyenne (pondérée) de ces carrés : c'est la variance.
4. Écart type : racine carrée de la variance. Contrôler avec la calculatrice (mode statistiques) ou un programme Python.

**Exemple.** Série $1$ ; $3$ ; $5$ : $\overline{x} = 3$, carrés des écarts $4$ ; $0$ ; $4$, variance $\dfrac{8}{3}$, $s = \sqrt{\dfrac{8}{3}} \approx 1{,}63$.
