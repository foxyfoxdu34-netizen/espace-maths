# Cours

## 1. Ensembles de nombres

On utilise les ensembles suivants :

- $\mathbb{N}$ : les **entiers naturels** $0$, $1$, $2$, $3$… ;
- $\mathbb{Z}$ : les **entiers relatifs** $\dots, -2, -1, 0, 1, 2, \dots$ ;
- $\mathbb{D}$ : les **nombres décimaux**, qui s'écrivent $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$ ;
- $\mathbb{Q}$ : les **nombres rationnels**, qui s'écrivent $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}$, $q \neq 0$ ;
- $\mathbb{R}$ : les **nombres réels**, abscisses des points d'une droite graduée.

On a les inclusions $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$. On note $x \in \mathbb{Q}$ pour « $x$ appartient à $\mathbb{Q}$ » et $x \notin \mathbb{Q}$ pour le contraire.

**Droite numérique.** Sur une droite munie d'une origine $O$ et d'une unité, à chaque point $M$ correspond un **unique** réel, son abscisse, et réciproquement chaque réel est l'abscisse d'un unique point.

> **Exemple.** $-\dfrac{12}{4} = -3 \in \mathbb{Z}$ ; $\dfrac{7}{4} = 1{,}75 \in \mathbb{D}$ ; $\dfrac{2}{3} \in \mathbb{Q}$ mais $\dfrac{2}{3} \notin \mathbb{D}$ ; $\sqrt{2}$ et $\pi$ sont des réels non rationnels.

## 2. Nombres décimaux

**Formes à connaître.** $\dfrac{1}{2} = 0{,}5$ ; $\dfrac{1}{4} = 0{,}25$ ; $\dfrac{3}{4} = 0{,}75$ ; $\dfrac{1}{5} = 0{,}2$ ; $\dfrac{2}{5} = 0{,}4$ ; $\dfrac{3}{5} = 0{,}6$ ; $\dfrac{4}{5} = 0{,}8$. Arrondis au centième : $\dfrac{1}{3} \approx 0{,}33$ et $\dfrac{2}{3} \approx 0{,}67$.

**Propriété.** Le nombre rationnel $\dfrac{1}{3}$ n'est pas décimal.

*Démonstration (par l'absurde).* Supposons $\dfrac{1}{3} = \dfrac{a}{10^n}$ avec $a$ entier et $n$ entier naturel. Alors $10^n = 3a$, donc $10^n$ est un multiple de $3$. Or $10^n = \underbrace{99\dots9}_{n \text{ chiffres}} + 1$ et $99\dots9 = 9 \times 11\dots1$ est un multiple de $3$ : le reste de la division de $10^n$ par $3$ est donc $1$, et $10^n$ n'est pas un multiple de $3$. Contradiction : $\dfrac{1}{3}$ n'est pas décimal.

Une calculatrice affiche $0{,}333333333$ : c'est une **valeur approchée**. Les calculatrices et logiciels travaillent avec un nombre fini de chiffres et font donc en général des calculs approchés.

## 3. Rationnels et irrationnels

**Définition.** Un réel qui n'est pas rationnel est dit **irrationnel**. La géométrie en fournit : la diagonale d'un carré de côté $1$ mesure $\sqrt{2}$ ; le périmètre d'un cercle de diamètre $1$ vaut $\pi$.

**Propriété.** $\sqrt{2}$ est irrationnel.

*Démonstration (par l'absurde).* Supposons $\sqrt{2} = \dfrac{p}{q}$, fraction **irréductible** avec $p$, $q$ entiers naturels non nuls. Alors $p^2 = 2q^2$, donc $p^2$ est pair. Or le carré d'un nombre impair est impair ; donc $p$ est pair : $p = 2k$. Alors $4k^2 = 2q^2$, soit $q^2 = 2k^2$ : $q^2$ est pair, donc $q$ est pair. Ainsi $p$ et $q$ sont tous deux pairs, ce qui contredit l'irréductibilité de $\dfrac{p}{q}$. Donc $\sqrt{2}$ est irrationnel.

**Développement décimal.** Un rationnel a un développement décimal fini ou **périodique** : $\dfrac{3}{11} = 0{,}272727\dots$ Réciproquement, un développement périodique correspond à un rationnel. Un irrationnel a un développement illimité non périodique.

> **Exemple.** $x = 0{,}444\dots$ : $10x = 4{,}444\dots$, donc $10x - x = 4$, $9x = 4$ et $x = \dfrac{4}{9}$.

## 4. Intervalles

**Définition.** Pour $a < b$ réels, on définit :

| Inégalité | Intervalle | Inégalité | Intervalle |
|---|---|---|---|
| $a \leq x \leq b$ | $[a\,;b]$ | $x \geq a$ | $[a\,;+\infty[$ |
| $a < x < b$ | $]a\,;b[$ | $x > a$ | $]a\,;+\infty[$ |
| $a \leq x < b$ | $[a\,;b[$ | $x \leq b$ | $]-\infty\,;b]$ |
| $a < x \leq b$ | $]a\,;b]$ | $x < b$ | $]-\infty\,;b[$ |

Le crochet est **tourné vers le nombre** s'il est inclus, **tourné vers l'extérieur** sinon ; il est toujours ouvert du côté de $\pm\infty$. On a $\mathbb{R} = ]-\infty\,;+\infty[$.

**Intersection et réunion.** $I \cap J$ (« $I$ inter $J$ ») est l'ensemble des réels appartenant à $I$ **et** à $J$ ; $I \cup J$ (« $I$ union $J$ ») est l'ensemble des réels appartenant à $I$ **ou** à $J$.

> **Exemple.** $[-3\,;4] \cap ]1\,;7] = ]1\,;4]$ et $[-3\,;4] \cup ]1\,;7] = [-3\,;7]$. Le nombre $4$ appartient à $[-3\,;4]$ mais pas à $[-3\,;4[$.

## 5. Valeur absolue et distance

**Définition.** La **distance** entre deux réels $a$ et $b$ est la distance entre les points d'abscisses $a$ et $b$ sur la droite numérique. On la note $|a - b|$ : c'est $b - a$ si $b \geq a$, et $a - b$ sinon. En particulier $|a|$, **valeur absolue** de $a$, est la distance entre $a$ et $0$ : $|a| = a$ si $a \geq 0$ et $|a| = -a$ si $a < 0$.

> **Exemple.** $|-5| = 5$ ; $|3 - \pi| = \pi - 3$ ; la distance entre $-2$ et $6$ est $|6 - (-2)| = 8$.

**Propriété.** Pour $a$ réel et $r > 0$, l'intervalle $[a - r\,;a + r]$ est l'ensemble des réels dont la distance à $a$ est inférieure ou égale à $r$ :
$$x \in [a - r\,;a + r] \iff |x - a| \leq r.$$
$a$ est le **centre** de l'intervalle et $r$ son **rayon**. Pour l'intervalle $[b\,;c]$, le centre est $\dfrac{b + c}{2}$ et le rayon $\dfrac{c - b}{2}$.

> **Exemple.** $|x - 3| \leq 2 \iff x \in [1\,;5]$. Inversement, $[-4\,;2]$ a pour centre $-1$ et rayon $3$ : $x \in [-4\,;2] \iff |x + 1| \leq 3$.

## 6. Encadrements et arrondis

**Définition.** Un **encadrement décimal d'amplitude $10^{-n}$** d'un réel $x$ est un encadrement $a \leq x \leq a + 10^{-n}$ où $a$ est un décimal ayant $n$ chiffres après la virgule.

> **Exemple.** $\pi = 3{,}14159\dots$ donc $3{,}14 \leq \pi \leq 3{,}15$ (amplitude $10^{-2}$) et $3{,}141 \leq \pi \leq 3{,}142$ (amplitude $10^{-3}$).

**Chiffres significatifs.** Ce sont les chiffres d'une écriture décimale à partir du premier chiffre non nul. Dans un problème, on arrondit un résultat avec un nombre de chiffres significatifs **cohérent avec la précision des données**.

> **Exemple.** Un disque a un rayon de $2{,}4$ cm (deux chiffres significatifs). Son aire vaut $\pi \times 2{,}4^2 \approx 18{,}0956$ cm², qu'on donne avec deux chiffres significatifs : environ $18$ cm².

## 7. Algorithme : encadrer √2 par balayage

On part de $1$ (car $1^2 \leq 2$) et, pour chaque décimale, on avance d'un pas tant que le carré ne dépasse pas $2$.

```python
def encadrement_racine2(n):
    a = 1
    for k in range(1, n + 1):
        pas = 10**(-k)
        while (a + pas)**2 <= 2:
            a = a + pas
    return round(a, n), round(a + 10**(-n), n)

print(encadrement_racine2(3))   # (1.414, 1.415)
```

# Exercices

### Exercice 1 · ★☆☆☆☆ — Classer des nombres

Donner le plus petit ensemble parmi $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{D}$, $\mathbb{Q}$, $\mathbb{R}$ auquel appartient chaque nombre :
$-7$ ; $\dfrac{3}{4}$ ; $\sqrt{16}$ ; $\dfrac{2}{3}$ ; $-\sqrt{5}$ ; $\dfrac{22}{7}$ ; $\dfrac{12}{5}$ ; $\sqrt{\dfrac{9}{4}}$.

<details><summary>Corrigé</summary>

- $-7 \in \mathbb{Z}$ (pas dans $\mathbb{N}$).
- $\dfrac{3}{4} = 0{,}75 \in \mathbb{D}$.
- $\sqrt{16} = 4 \in \mathbb{N}$.
- $\dfrac{2}{3} \in \mathbb{Q}$ (non décimal, comme $\dfrac{1}{3}$).
- $-\sqrt{5} \in \mathbb{R}$ : il est irrationnel.
- $\dfrac{22}{7} \in \mathbb{Q}$ (son développement $3{,}142857142857\dots$ est périodique, non fini) ; ce n'est pas $\pi$ !
- $\dfrac{12}{5} = 2{,}4 \in \mathbb{D}$.
- $\sqrt{\dfrac{9}{4}} = \dfrac{3}{2} = 1{,}5 \in \mathbb{D}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Écrire un intervalle

Traduire chaque condition par un intervalle, puis le représenter sur une droite graduée.

- a) $-2 \leq x < 5$
- b) $x > 3$
- c) $x \leq -1$
- d) $0 < x \leq \dfrac{1}{2}$

<details><summary>Corrigé</summary>

a) $x \in [-2\,;5[$ : crochet fermé en $-2$ (inclus), ouvert en $5$ (exclu).

b) $x \in ]3\,;+\infty[$.

c) $x \in ]-\infty\,;-1]$.

d) $x \in \left]0\,;\dfrac{1}{2}\right]$, soit $]0\,;0{,}5]$.

Sur la droite, on hachure (ou on colore) la partie correspondante et on oriente les crochets comme dans l'écriture.

</details>

### Exercice 3 · ★★☆☆☆ — Appartenance

Dire si l'affirmation est vraie ou fausse, en justifiant.

- a) $2{,}99 \in [-1\,;3[$
- b) $3 \in [-1\,;3[$
- c) $-\sqrt{2} \in ]-1{,}5\,;0[$
- d) $\pi \in [3{,}14\,;3{,}15]$
- e) $\dfrac{10}{3} \in ]3{,}33\,;3{,}34[$

<details><summary>Corrigé</summary>

a) Vrai : $-1 \leq 2{,}99 < 3$.

b) Faux : $3$ est exclu (crochet ouvert).

c) Vrai : $\sqrt{2} \approx 1{,}414$ donc $-\sqrt{2} \approx -1{,}414$ et $-1{,}5 < -1{,}414 < 0$.

d) Vrai : $\pi \approx 3{,}14159$.

e) Vrai : $\dfrac{10}{3} = 3{,}333\dots$ et $3{,}33 < 3{,}333\dots < 3{,}34$.

</details>

### Exercice 4 · ★★☆☆☆ — Intersection et réunion

On donne $I = [-3\,;4]$, $J = ]1\,;7]$ et $K = ]-\infty\,;0[$. Déterminer $I \cap J$, $I \cup J$, $I \cap K$, $J \cap K$ et $I \cup K$.

<details><summary>Corrigé</summary>

On représente les trois intervalles sur une même droite.

- $I \cap J = ]1\,;4]$ : réels à la fois dans $[-3\,;4]$ et dans $]1\,;7]$.
- $I \cup J = [-3\,;7]$.
- $I \cap K = [-3\,;0[$.
- $J \cap K = \varnothing$ : aucun réel n'est à la fois strictement supérieur à $1$ et strictement négatif.
- $I \cup K = ]-\infty\,;4]$.

</details>

### Exercice 5 · ★★☆☆☆ — Valeurs absolues et distances

1. Calculer $|-7|$, $|3 - \pi|$, $|\sqrt{2} - 2|$ et $|1{,}5 - 0{,}2|$.
2. Calculer la distance entre $-3$ et $5$, puis entre $-4{,}5$ et $-1{,}2$.

<details><summary>Corrigé</summary>

1. $|-7| = 7$. Comme $\pi > 3$, $3 - \pi < 0$ donc $|3 - \pi| = \pi - 3$. Comme $\sqrt{2} < 2$, $|\sqrt{2} - 2| = 2 - \sqrt{2}$. $|1{,}5 - 0{,}2| = 1{,}3$.
2. $|5 - (-3)| = 8$ ; $|-1{,}2 - (-4{,}5)| = |3{,}3| = 3{,}3$.

</details>

### Exercice 6 · ★★★☆☆ — Centre et rayon

1. Écrire sous forme d'intervalle : a) $|x - 2| \leq 3$ ; b) $|x + 1| \leq 0{,}5$.
2. Caractériser par une condition $|x - a| \leq r$ : c) $x \in [4\,;10]$ ; d) $x \in [-6\,;1]$.

<details><summary>Corrigé</summary>

1. a) Centre $2$, rayon $3$ : $x \in [2 - 3\,;2 + 3] = [-1\,;5]$.
   b) $|x + 1| = |x - (-1)|$ : centre $-1$, rayon $0{,}5$, donc $x \in [-1{,}5\,;-0{,}5]$.
2. c) Centre $\dfrac{4 + 10}{2} = 7$, rayon $\dfrac{10 - 4}{2} = 3$ : $|x - 7| \leq 3$.
   d) Centre $\dfrac{-6 + 1}{2} = -2{,}5$, rayon $\dfrac{1 - (-6)}{2} = 3{,}5$ : $|x + 2{,}5| \leq 3{,}5$.

</details>

### Exercice 7 · ★★★☆☆ — Encadrements décimaux

1. Donner un encadrement de $\dfrac{13}{7}$ d'amplitude $10^{-2}$.
2. Donner un encadrement de $\sqrt{7}$ d'amplitude $10^{-3}$, en justifiant sans utiliser la touche racine.
3. Donner l'arrondi au centième de $\pi + \sqrt{2}$.

<details><summary>Corrigé</summary>

1. $\dfrac{13}{7} = 1{,}857142\dots$ donc $1{,}85 \leq \dfrac{13}{7} \leq 1{,}86$.
2. $2{,}645^2 = 6{,}996025$ et $2{,}646^2 = 7{,}001316$. Comme $2{,}645^2 < 7 < 2{,}646^2$ et que les nombres sont positifs, $2{,}645 < \sqrt{7} < 2{,}646$.
3. $\pi + \sqrt{2} \approx 3{,}14159 + 1{,}41421 = 4{,}55580$, arrondi au centième : $4{,}56$.

</details>

### Exercice 8 · ★★★☆☆ — Chiffres significatifs

1. Arrondir à trois chiffres significatifs : $0{,}0045678$ ; $123\,456$ ; $7{,}0710678$.
2. Un champ carré a une aire de $50$ m². Calculer la longueur de son côté puis la longueur de sa diagonale, arrondies au centimètre.

<details><summary>Corrigé</summary>

1. $0{,}0045678 \approx 0{,}00457$ (les zéros de tête ne comptent pas) ; $123\,456 \approx 123\,000$, soit $1{,}23 \times 10^5$ ; $7{,}0710678 \approx 7{,}07$.
2. Côté : $c = \sqrt{50} = 5\sqrt{2} \approx 7{,}07$ m. Diagonale : $c\sqrt{2} = \sqrt{50} \times \sqrt{2} = \sqrt{100} = 10$ m exactement. On voit l'intérêt de garder les valeurs exactes jusqu'au bout : arrondir d'abord donnerait $7{,}07 \times 1{,}41 \approx 9{,}97$ m.

</details>

### Exercice 9 · ★★★★☆ — Décimal ou pas ?

1. Montrer que $\dfrac{7}{40}$ est décimal.
2. Montrer, en s'inspirant de la démonstration du cours, que $\dfrac{2}{3}$ n'est pas décimal.
3. En déduire que $\dfrac{1}{6}$ n'est pas décimal.

<details><summary>Corrigé</summary>

1. $40 = 2^3 \times 5$, donc $\dfrac{7}{40} = \dfrac{7 \times 25}{40 \times 25} = \dfrac{175}{1000} = 0{,}175$.
2. Supposons $\dfrac{2}{3} = \dfrac{a}{10^n}$ avec $a$ entier. Alors $2 \times 10^n = 3a$ est multiple de $3$. Or $10^n = 3k + 1$ (avec $k$ entier, $3k = 99\dots9$), donc $2 \times 10^n = 3 \times 2k + 2$ : le reste de la division par $3$ est $2$, ce n'est pas un multiple de $3$. Contradiction.
3. Si $\dfrac{1}{6}$ était décimal, $4 \times \dfrac{1}{6} = \dfrac{2}{3}$ le serait aussi (le produit de deux décimaux est décimal). Ce n'est pas le cas, donc $\dfrac{1}{6}$ n'est pas décimal.

</details>

### Exercice 10 · ★★★★☆ — Développements périodiques

Écrire sous forme de fraction irréductible :

- a) $x = 0{,}272727\dots$
- b) $y = 1{,}2333\dots$
- c) $z = 0{,}999\dots$

<details><summary>Corrigé</summary>

a) La période a deux chiffres : $100x = 27{,}2727\dots$, donc $100x - x = 27$, $99x = 27$ et $x = \dfrac{27}{99} = \dfrac{3}{11}$.

b) $10y = 12{,}333\dots$ et $100y = 123{,}333\dots$, donc $100y - 10y = 111$, $90y = 111$ et $y = \dfrac{111}{90} = \dfrac{37}{30}$.

c) $10z = 9{,}999\dots$, donc $9z = 9$ et $z = 1$ : les écritures $0{,}999\dots$ et $1$ désignent le même réel.

</details>

### Exercice 11 · ★★★★☆ — Irrationnels construits à partir de √2

Démontrer que $1 + \sqrt{2}$ et $3\sqrt{2}$ sont irrationnels.

<details><summary>Corrigé</summary>

On raisonne par l'absurde, en utilisant que $\sqrt{2}$ est irrationnel et que sommes, différences, produits et quotients de rationnels (non nuls pour le quotient) sont rationnels.

- Si $1 + \sqrt{2} = r$ avec $r$ rationnel, alors $\sqrt{2} = r - 1$ serait rationnel. Contradiction.
- Si $3\sqrt{2} = r$ avec $r$ rationnel, alors $\sqrt{2} = \dfrac{r}{3}$ serait rationnel. Contradiction.

</details>

### Exercice 12 · ★★★★★ — √3 est irrationnel

1. Soit $p$ un entier. En écrivant $p = 3k$, $p = 3k + 1$ ou $p = 3k + 2$, montrer que si $p^2$ est multiple de $3$, alors $p$ est multiple de $3$.
2. En déduire que $\sqrt{3}$ est irrationnel.
3. L'argument s'applique-t-il à $\sqrt{4}$ ? Où échoue-t-il ?

<details><summary>Corrigé</summary>

1. Si $p = 3k + 1$ : $p^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, pas multiple de $3$. Si $p = 3k + 2$ : $p^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$, pas multiple de $3$. Donc si $p^2$ est multiple de $3$, le seul cas possible est $p = 3k$.
2. Supposons $\sqrt{3} = \dfrac{p}{q}$ irréductible. Alors $p^2 = 3q^2$ : $p^2$ est multiple de $3$, donc $p = 3k$. Alors $9k^2 = 3q^2$, soit $q^2 = 3k^2$ : $q$ est aussi multiple de $3$. Alors $\dfrac{p}{q}$ se simplifie par $3$ : contradiction. Donc $\sqrt{3}$ est irrationnel.
3. Non : $\sqrt{4} = 2$ est rationnel. L'argument échoue à l'étape 1 : « $p^2$ multiple de $4$ » n'entraîne pas « $p$ multiple de $4$ » (par exemple $p = 2$, $p^2 = 4$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Écriture décimale de $\dfrac{3}{4}$ <details><summary>Réponse</summary>$0{,}75$</details>
2. Écriture décimale de $\dfrac{2}{5}$ <details><summary>Réponse</summary>$0{,}4$</details>
3. Arrondi au centième de $\dfrac{2}{3}$ <details><summary>Réponse</summary>$0{,}67$</details>
4. Plus petit ensemble contenant $-\dfrac{12}{4}$ <details><summary>Réponse</summary>$\mathbb{Z}$ (c'est $-3$)</details>
5. $\sqrt{2}$ est-il rationnel ? <details><summary>Réponse</summary>Non, il est irrationnel.</details>
6. Intervalle correspondant à $-1 < x \leq 4$ <details><summary>Réponse</summary>$]-1\,;4]$</details>
7. $4 \in ]-1\,;4[$ ? <details><summary>Réponse</summary>Non, $4$ est exclu.</details>
8. $|-6{,}2|$ <details><summary>Réponse</summary>$6{,}2$</details>
9. Distance entre $-3$ et $7$ <details><summary>Réponse</summary>$10$</details>
10. $|x - 5| \leq 2$ équivaut à $x \in$ ? <details><summary>Réponse</summary>$[3\,;7]$</details>
11. Condition avec valeur absolue pour $x \in [1\,;9]$ <details><summary>Réponse</summary>$|x - 5| \leq 4$</details>
12. Encadrement de $\sqrt{5}$ d'amplitude $10^{-1}$ <details><summary>Réponse</summary>$2{,}2 \leq \sqrt{5} \leq 2{,}3$ (car $2{,}2^2 = 4{,}84$ et $2{,}3^2 = 5{,}29$)</details>
13. Arrondir $0{,}0045678$ à deux chiffres significatifs <details><summary>Réponse</summary>$0{,}0046$</details>
14. $[-2\,;3] \cap [1\,;5]$ <details><summary>Réponse</summary>$[1\,;3]$</details>
15. Fraction égale à $0{,}333\dots$ <details><summary>Réponse</summary>$\dfrac{1}{3}$</details>

# Fiches méthodes

## Représenter un intervalle et tester l'appartenance

1. Traduire la condition en inégalités ($\leq$ : borne incluse, $<$ : borne exclue).
2. Écrire l'intervalle : crochet tourné vers la borne si elle est incluse, vers l'extérieur sinon, toujours ouvert en $\pm\infty$.
3. Pour tester $x \in I$, comparer $x$ à chaque borne (avec une valeur approchée si besoin).

**Exemple.** $x \geq -2$ s'écrit $x \in [-2\,;+\infty[$ ; $-\sqrt{3} \approx -1{,}73 \geq -2$ donc $-\sqrt{3} \in [-2\,;+\infty[$.

## Passer de |x − a| ≤ r à un intervalle, et inversement

1. Repérer le centre $a$ (attention : $|x + 3| = |x - (-3)|$, le centre est $-3$) et le rayon $r$.
2. Écrire $x \in [a - r\,;a + r]$.
3. Inversement, pour $[b\,;c]$ : centre $\dfrac{b + c}{2}$, rayon $\dfrac{c - b}{2}$.

**Exemple.** $|x + 3| \leq 1 \iff x \in [-4\,;-2]$ ; $[0\,;8]$ correspond à $|x - 4| \leq 4$.

## Encadrer un réel à 10⁻ⁿ près

1. Obtenir une valeur approchée avec au moins $n + 1$ décimales (division posée, calculatrice).
2. Tronquer à $n$ décimales pour obtenir $a$, puis écrire $a \leq x \leq a + 10^{-n}$.
3. Pour une racine carrée, valider l'encadrement en comparant les carrés.

**Exemple.** $\sqrt{3} \approx 1{,}7320$ ; $1{,}73^2 = 2{,}9929 < 3 < 1{,}74^2 = 3{,}0276$, donc $1{,}73 \leq \sqrt{3} \leq 1{,}74$.

## Démontrer qu'un nombre est irrationnel

1. Supposer le contraire : le nombre s'écrit $\dfrac{p}{q}$ (fraction irréductible) ou est égal à un rationnel $r$.
2. Élever au carré ou isoler un irrationnel connu ($\sqrt{2}$…).
3. Aboutir à une contradiction (fraction simplifiable, irrationnel égal à un rationnel).
4. Conclure : l'hypothèse est fausse.

**Exemple.** Si $\sqrt{2} - 5 = r$ rationnel, alors $\sqrt{2} = r + 5$ serait rationnel : impossible.
