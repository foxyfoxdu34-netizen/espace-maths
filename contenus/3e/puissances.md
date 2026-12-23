# Cours

## 1. Puissances d'exposant positif

**Définition.** Soit $a$ un nombre et $n$ un entier supérieur ou égal à $1$. Le nombre $a^n$ (« $a$ puissance $n$ » ou « $a$ exposant $n$ ») est le produit de $n$ facteurs égaux à $a$ :
$$a^n = \underbrace{a \times a \times \dots \times a}_{n \text{ facteurs}}.$$
Par convention, $a^0 = 1$ pour $a \neq 0$. On a aussi $a^1 = a$.

> **Exemple.** $3^4 = 3 \times 3 \times 3 \times 3 = 81$ ; $(-2)^3 = (-2) \times (-2) \times (-2) = -8$ ; $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$.

> **Attention aux parenthèses.** $(-5)^2 = 25$, mais $-5^2 = -25$ : sans parenthèses, l'exposant ne porte que sur $5$.

**Signe.** Une puissance d'un nombre négatif est positive si l'exposant est pair, négative si l'exposant est impair.

## 2. Puissances d'exposant négatif

**Définition.** Pour $a \neq 0$ et $n$ entier positif, $a^{-n}$ est l'**inverse** de $a^n$ :
$$a^{-n} = \frac{1}{a^n}.$$
En particulier, $a^{-1} = \dfrac{1}{a}$ est l'inverse de $a$.

> **Exemple.** $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8} = 0{,}125$ ; $10^{-4} = \dfrac{1}{10\,000} = 0{,}0001$ ; $\left(\dfrac{2}{5}\right)^{-1} = \dfrac{5}{2}$.

> **Attention.** Un exposant négatif ne rend pas le nombre négatif : $2^{-3}$ est positif.

**Pourquoi cette définition ?** De $2^3 = 8$ à $2^2 = 4$, à $2^1 = 2$, puis à $2^0 = 1$, on divise par $2$ à chaque étape. En continuant, on obtient $2^{-1} = \dfrac{1}{2}$, puis $2^{-2} = \dfrac{1}{4}$.

## 3. Multiplier et diviser des puissances

Pour $a$ et $b$ non nuls, $n$ et $m$ entiers relatifs :

| Règle | Exemple |
|---|---|
| $a^n \times a^m = a^{n + m}$ | $5^3 \times 5^4 = 5^7$ |
| $\dfrac{a^n}{a^m} = a^{n - m}$ | $\dfrac{7^5}{7^2} = 7^3$ |
| $(a^n)^m = a^{n \times m}$ | $(2^3)^4 = 2^{12}$ |
| $a^n \times b^n = (a \times b)^n$ | $2^4 \times 5^4 = 10^4$ |

*Preuve sur un exemple générique.* $5^3 \times 5^4 = (5 \times 5 \times 5) \times (5 \times 5 \times 5 \times 5)$ : il y a $3 + 4 = 7$ facteurs égaux à $5$, donc le produit vaut $5^7$. Le raisonnement est le même avec d'autres exposants positifs.

> **Exemple.** $\dfrac{3^4 \times 3^{-6}}{3^{-5}} = \dfrac{3^{-2}}{3^{-5}} = 3^{-2 - (-5)} = 3^3 = 27$.

> **Attention.** Il n'existe pas de règle pour une **somme** : $2^3 + 2^2 = 8 + 4 = 12$, ce qui n'est pas $2^5 = 32$.

## 4. Puissances de 10 et préfixes

Pour $n$ entier positif, $10^n = 1\,0\dots0$ ($n$ zéros) et $10^{-n} = 0{,}0\dots01$ (le chiffre $1$ est à la $n$-ième place après la virgule).

| Préfixe | giga | méga | kilo | milli | micro | nano |
|---|---|---|---|---|---|---|
| Symbole | G | M | k | m | µ | n |
| Facteur | $10^9$ | $10^6$ | $10^3$ | $10^{-3}$ | $10^{-6}$ | $10^{-9}$ |

> **Exemple.** $5$ Go $= 5 \times 10^9$ octets ; $80$ nm $= 80 \times 10^{-9}$ m $= 8 \times 10^{-8}$ m.

## 5. Notation scientifique

**Définition.** La **notation scientifique** d'un nombre décimal non nul est son écriture sous la forme $a \times 10^n$, où $n$ est un entier relatif et $a$ un nombre décimal ayant **un seul chiffre non nul avant la virgule** (pour un nombre positif : $1 \leq a < 10$).

> **Exemple.** $45\,300 = 4{,}53 \times 10^4$ ; $0{,}00072 = 7{,}2 \times 10^{-4}$ ; $385 \times 10^6 = 3{,}85 \times 10^8$.

**À quoi ça sert ?**

- Comparer : on compare d'abord les exposants, puis les nombres placés devant. $9{,}1 \times 10^5 < 1{,}2 \times 10^6$.
- Donner un **ordre de grandeur** : $5{,}97 \times 10^{24} \approx 6 \times 10^{24}$.
- Calculer avec de très grands ou de très petits nombres : on regroupe les nombres d'un côté et les puissances de $10$ de l'autre.

> **Exemple.** $(6 \times 10^5) \times (4 \times 10^{-8}) = 24 \times 10^{-3} = 2{,}4 \times 10^{-2}$.

**Pour aller plus loin : l'échiquier de Sissa.** On pose $1$ grain de riz sur la première case d'un échiquier, $2$ sur la deuxième, $4$ sur la troisième, et on double ainsi à chaque case. Sur la $64$ᵉ case, il y a $2^{63}$ grains, soit environ $9{,}2 \times 10^{18}$ grains.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Calculer des puissances

Calculer : $2^5$ ; $(-3)^4$ ; $-3^4$ ; $(-1)^{15}$ ; $7^0$ ; $\left(\dfrac{1}{2}\right)^3$.

<details><summary>Corrigé</summary>

$2^5 = 32$ ; $(-3)^4 = 81$ ; $-3^4 = -81$ ; $(-1)^{15} = -1$ (exposant impair) ; $7^0 = 1$ ; $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Exposants négatifs

Donner l'écriture fractionnaire, puis l'écriture décimale : $2^{-2}$ ; $5^{-1}$ ; $10^{-3}$ ; $4^{-2}$.

<details><summary>Corrigé</summary>

- $2^{-2} = \dfrac{1}{4} = 0{,}25$
- $5^{-1} = \dfrac{1}{5} = 0{,}2$
- $10^{-3} = \dfrac{1}{1\,000} = 0{,}001$
- $4^{-2} = \dfrac{1}{16} = 0{,}0625$

</details>

### Exercice 3 · ★★☆☆☆ — Une seule puissance

Écrire sous la forme d'une seule puissance.

- a) $6^3 \times 6^5$
- b) $\dfrac{8^7}{8^{10}}$
- c) $(3^2)^5$
- d) $4^{-3} \times 4^{9}$
- e) $2^6 \times 7^6$
- f) $\dfrac{5^{-2}}{5^{-6}}$

<details><summary>Corrigé</summary>

a) $6^{3 + 5} = 6^8$.

b) $8^{7 - 10} = 8^{-3}$.

c) $3^{2 \times 5} = 3^{10}$.

d) $4^{-3 + 9} = 4^6$.

e) $(2 \times 7)^6 = 14^6$.

f) $5^{-2 - (-6)} = 5^4$.

</details>

### Exercice 4 · ★★☆☆☆ — Notation scientifique

Écrire en notation scientifique : $6\,250\,000$ ; $0{,}0038$ ; $472 \times 10^5$ ; $0{,}091 \times 10^{-3}$.

<details><summary>Corrigé</summary>

- $6\,250\,000 = 6{,}25 \times 10^6$
- $0{,}0038 = 3{,}8 \times 10^{-3}$
- $472 \times 10^5 = 4{,}72 \times 10^2 \times 10^5 = 4{,}72 \times 10^7$
- $0{,}091 \times 10^{-3} = 9{,}1 \times 10^{-2} \times 10^{-3} = 9{,}1 \times 10^{-5}$

</details>

### Exercice 5 · ★★☆☆☆ — Ranger

Ranger dans l'ordre croissant : $3{,}2 \times 10^{-4}$ ; $0{,}0045$ ; $28 \times 10^{-5}$ ; $5 \times 10^{-3}$.

<details><summary>Corrigé</summary>

En notation scientifique : $3{,}2 \times 10^{-4}$ ; $4{,}5 \times 10^{-3}$ ; $2{,}8 \times 10^{-4}$ ; $5 \times 10^{-3}$. Donc
$$28 \times 10^{-5} < 3{,}2 \times 10^{-4} < 0{,}0045 < 5 \times 10^{-3}.$$

</details>

### Exercice 6 · ★★★☆☆ — Calculs avec des puissances de 10

Calculer et donner le résultat en notation scientifique.

- a) $A = \dfrac{12 \times 10^7 \times 5 \times 10^{-3}}{4 \times 10^2}$
- b) $B = \dfrac{7 \times 10^{-5} \times 9 \times 10^{8}}{6 \times (10^2)^3}$

<details><summary>Corrigé</summary>

a) $A = \dfrac{12 \times 5}{4} \times \dfrac{10^{7 - 3}}{10^2} = 15 \times 10^{2} = 1{,}5 \times 10^3$.

b) $B = \dfrac{7 \times 9}{6} \times \dfrac{10^{3}}{10^6} = 10{,}5 \times 10^{-3} = 1{,}05 \times 10^{-2}$.

</details>

### Exercice 7 · ★★★☆☆ — La lumière du Soleil

La lumière se propage à environ $3 \times 10^8$ m/s. La distance de la Terre au Soleil est d'environ $1{,}5 \times 10^{11}$ m.

1. Combien de temps la lumière du Soleil met-elle à nous parvenir ? Donner le résultat en secondes, puis en minutes et secondes.
2. Une année-lumière est la distance parcourue par la lumière en un an. La calculer en mètres (prendre $365$ jours) et donner le résultat en notation scientifique, en arrondissant à deux chiffres après la virgule.

<details><summary>Corrigé</summary>

1. $t = \dfrac{1{,}5 \times 10^{11}}{3 \times 10^8} = 0{,}5 \times 10^3 = 500$ s. Comme $500 = 8 \times 60 + 20$, elle met environ $8$ min $20$ s.
2. Une année compte $365 \times 24 \times 3\,600 = 31\,536\,000$ s. La distance est $3 \times 10^8 \times 3{,}1536 \times 10^7 = 9{,}4608 \times 10^{15}$, soit environ $9{,}46 \times 10^{15}$ m.

</details>

### Exercice 8 · ★★★☆☆ — Des bactéries

Une population de bactéries double toutes les $20$ minutes. Au départ, il y a $1\,000$ bactéries.

1. Combien y en a-t-il au bout d'une heure ?
2. Combien de fois la population a-t-elle doublé au bout de $5$ heures ? Exprimer le nombre de bactéries à l'aide d'une puissance de $2$, puis en donner la notation scientifique, arrondie à un chiffre après la virgule.

<details><summary>Corrigé</summary>

1. En une heure, il y a $3$ doublements : $1\,000 \times 2^3 = 8\,000$ bactéries.
2. En $5$ heures, il y a $5 \times 3 = 15$ doublements : $1\,000 \times 2^{15} = 32\,768\,000$, soit environ $3{,}3 \times 10^7$ bactéries.

</details>

### Exercice 9 · ★★★★☆ — Atomes et masse

La masse d'un atome de carbone est d'environ $2 \times 10^{-26}$ kg. Une mine de crayon contient $0{,}5$ g de carbone.

1. Combien d'atomes de carbone contient cette mine ?
2. Si on alignait ces atomes, de diamètre $1{,}5 \times 10^{-10}$ m, quelle longueur obtiendrait-on ? La comparer à la distance de la Terre au Soleil ($1{,}5 \times 10^{11}$ m).

<details><summary>Corrigé</summary>

1. $0{,}5$ g $= 5 \times 10^{-4}$ kg. Nombre d'atomes : $\dfrac{5 \times 10^{-4}}{2 \times 10^{-26}} = 2{,}5 \times 10^{22}$.
2. $2{,}5 \times 10^{22} \times 1{,}5 \times 10^{-10} = 3{,}75 \times 10^{12}$ m. Or $\dfrac{3{,}75 \times 10^{12}}{1{,}5 \times 10^{11}} = 25$ : c'est $25$ fois la distance de la Terre au Soleil.

</details>

### Exercice 10 · ★★★★☆ — Vrai ou faux

Justifier chaque réponse.

- a) $2^{10} + 2^{10} = 2^{11}$
- b) Le double de $3^5$ est $6^5$.
- c) La moitié de $2^{50}$ est $2^{25}$.
- d) $9^4 = 3^8$

<details><summary>Corrigé</summary>

a) Vrai : $2^{10} + 2^{10} = 2 \times 2^{10} = 2^{11}$.

b) Faux : le double de $3^5$ est $2 \times 243 = 486$, alors que $6^5 = 7\,776$.

c) Faux : la moitié de $2^{50}$ est $\dfrac{2^{50}}{2} = 2^{49}$.

d) Vrai : $9^4 = (3^2)^4 = 3^8$.

</details>

### Exercice 11 · ★★★★★ — L'échiquier de Sissa

On place $1$ grain de blé sur la première case d'un échiquier, $2$ sur la deuxième, $4$ sur la troisième, et ainsi de suite en doublant, jusqu'à la $64$ᵉ case.

1. Combien de grains y a-t-il sur la $n$-ième case ?
2. On note $S = 1 + 2 + 2^2 + \dots + 2^{63}$ le nombre total de grains. Calculer $2S - S$ et en déduire que $S = 2^{64} - 1$.
3. On donne $2^{64} \approx 1{,}8 \times 10^{19}$. Un grain de blé pèse environ $0{,}05$ g. Calculer la masse totale en tonnes. La production mondiale annuelle de blé est de l'ordre de $8 \times 10^8$ tonnes : combien d'années de production cela représente-t-il ?

<details><summary>Corrigé</summary>

1. Sur la $n$-ième case, on a doublé $n - 1$ fois : il y a $2^{n - 1}$ grains.
2. $2S = 2 + 2^2 + \dots + 2^{63} + 2^{64}$. En soustrayant $S$, tous les termes communs disparaissent : $2S - S = 2^{64} - 1$, donc $S = 2^{64} - 1$.
3. Masse : $1{,}8 \times 10^{19} \times 5 \times 10^{-2} = 9 \times 10^{17}$ g. Une tonne vaut $10^6$ g, donc la masse est d'environ $9 \times 10^{11}$ tonnes. Cela représente $\dfrac{9 \times 10^{11}}{8 \times 10^8} = 1{,}125 \times 10^3$, soit plus de $1\,000$ ans de production.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $2^4$ <details><summary>Réponse</summary>$16$</details>
2. $(-1)^{10}$ <details><summary>Réponse</summary>$1$</details>
3. $10^{-2}$ en écriture décimale <details><summary>Réponse</summary>$0{,}01$</details>
4. $3^{-1}$ <details><summary>Réponse</summary>$\dfrac{1}{3}$</details>
5. $7^2 \times 7^6$ en une seule puissance <details><summary>Réponse</summary>$7^8$</details>
6. $\dfrac{10^8}{10^3}$ <details><summary>Réponse</summary>$10^5$</details>
7. $(10^3)^2$ <details><summary>Réponse</summary>$10^6$</details>
8. $2^3 \times 5^3$ <details><summary>Réponse</summary>$10^3 = 1\,000$</details>
9. Notation scientifique de $54\,000$ <details><summary>Réponse</summary>$5{,}4 \times 10^4$</details>
10. Notation scientifique de $0{,}006$ <details><summary>Réponse</summary>$6 \times 10^{-3}$</details>
11. Écriture décimale de $2{,}5 \times 10^3$ <details><summary>Réponse</summary>$2\,500$</details>
12. $(-4)^2$ et $-4^2$ <details><summary>Réponse</summary>$16$ et $-16$</details>
13. Combien de mètres dans $1$ nanomètre ? <details><summary>Réponse</summary>$10^{-9}$ m</details>
14. $5^0 + 5^1$ <details><summary>Réponse</summary>$1 + 5 = 6$</details>
15. $4 \times 10^2 \times 2 \times 10^{-5}$ <details><summary>Réponse</summary>$8 \times 10^{-3}$</details>

# Fiches méthodes

## Calculer avec les règles sur les puissances

1. Vérifier que les puissances ont le même nombre de base (ou le même exposant).
2. Même base : ajouter les exposants pour un produit, les soustraire pour un quotient. Même exposant : multiplier les bases.
3. Pour une somme ou une différence, calculer chaque puissance séparément.

**Exemple.** $\dfrac{2^7 \times 2^{-3}}{2^2} = 2^{7 - 3 - 2} = 2^2 = 4$.

## Écrire un nombre en notation scientifique

1. Placer la virgule juste après le premier chiffre non nul : on obtient $a$.
2. Compter les rangs dont la virgule s'est déplacée : c'est l'exposant.
3. Exposant positif si le nombre est supérieur ou égal à $10$, négatif s'il est inférieur à $1$.

**Exemple.** $0{,}000815 = 8{,}15 \times 10^{-4}$ : la virgule s'est déplacée de $4$ rangs.

## Calculer un produit ou un quotient en notation scientifique

1. Regrouper les nombres décimaux d'un côté, les puissances de $10$ de l'autre.
2. Calculer chaque groupe séparément.
3. Si le nombre devant n'est pas compris entre $1$ et $10$, le réécrire en notation scientifique et ajuster l'exposant.

**Exemple.** $\dfrac{3 \times 10^4}{6 \times 10^{-2}} = 0{,}5 \times 10^6 = 5 \times 10^5$.

## Trouver un ordre de grandeur

1. Écrire chaque nombre en notation scientifique.
2. Arrondir le nombre placé devant la puissance de $10$ à l'unité.
3. Calculer avec ces valeurs arrondies pour contrôler un résultat.

**Exemple.** $4\,120 \times 0{,}00295$ : on calcule $4 \times 10^3 \times 3 \times 10^{-3} = 12$. Le résultat exact, $12{,}154$, est cohérent.
