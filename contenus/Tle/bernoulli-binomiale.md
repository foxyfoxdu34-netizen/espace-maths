# Cours

## 1. Succession d'épreuves indépendantes

On répète plusieurs épreuves aléatoires **indépendantes** (le résultat de l'une n'influence pas les autres). Une issue est une liste $(x_1, \dots, x_n)$ ; l'univers est un **produit cartésien**.

**Propriété.** La probabilité d'une issue est le **produit** des probabilités de ses composantes : $P\big((x_1, \dots, x_n)\big) = P(x_1) \times \dots \times P(x_n)$.

> **Exemple.** On lance une pièce équilibrée puis un dé équilibré. $P(\text{Pile et } 6) = \dfrac{1}{2} \times \dfrac{1}{6} = \dfrac{1}{12}$.

On représente souvent la situation par un **arbre pondéré** : on multiplie les probabilités le long d'un chemin, et on additionne les probabilités des chemins qui mènent à un même événement.

**Rappel : probabilités totales.** Si $A_1, \dots, A_k$ forment une partition de l'univers, $P(B) = P(A_1 \cap B) + \dots + P(A_k \cap B) = \sum P(A_i)\,P_{A_i}(B)$.

## 2. Épreuve et loi de Bernoulli

Une **épreuve de Bernoulli** a deux issues : **succès** ($S$), de probabilité $p$, et **échec** ($\overline{S}$), de probabilité $1 - p$.

La variable $X$ qui vaut $1$ en cas de succès et $0$ sinon suit la **loi de Bernoulli** de paramètre $p$ : $P(X = 1) = p$, $P(X = 0) = 1 - p$, $E(X) = p$, $V(X) = p(1 - p)$.

## 3. Schéma de Bernoulli et loi binomiale

Un **schéma de Bernoulli** est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**. La variable $X$ qui compte le **nombre de succès** suit la **loi binomiale** $\mathcal{B}(n, p)$.

**Coefficients binomiaux.** $\dbinom{n}{k}$ est le nombre de chemins de l'arbre réalisant exactement $k$ succès parmi $n$ épreuves : $\dbinom{n}{k} = \dfrac{n!}{k!\,(n - k)!}$.

**Théorème.** Si $X$ suit $\mathcal{B}(n, p)$, pour tout entier $k$ entre $0$ et $n$ :

$$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$$

*Démonstration.* Chaque chemin comportant $k$ succès et $n - k$ échecs a pour probabilité $p^k(1 - p)^{n-k}$ (épreuves indépendantes), et il y a $\dbinom{n}{k}$ tels chemins.

> **Exemple.** On lance $5$ fois un dé équilibré ; $X$ compte le nombre de 6. $X$ suit $\mathcal{B}\left(5, \frac{1}{6}\right)$ et $P(X = 2) = \dbinom{5}{2}\left(\dfrac{1}{6}\right)^2\left(\dfrac{5}{6}\right)^3 = 10 \times \dfrac{125}{7776} \approx 0{,}161$.

## 4. Calculs pratiques

- $P(X \leq k)$ : somme des $P(X = i)$ pour $i$ de $0$ à $k$ (calculatrice : fonction « binomFRép » ou « binomialcdf »).
- $P(X \geq k) = 1 - P(X \leq k - 1)$.
- $P(X \geq 1) = 1 - P(X = 0) = 1 - (1 - p)^n$.

> **Exemple.** $X \sim \mathcal{B}(10\,;0{,}3)$ : $P(X = 3) \approx 0{,}267$, $P(X \leq 2) \approx 0{,}383$, $P(X \geq 1) = 1 - 0{,}7^{10} \approx 0{,}972$.

## 5. Problèmes de seuil

> **Exemple.** Un tireur atteint sa cible avec une probabilité $0{,}05$ à chaque tir, indépendamment. Combien de tirs faut-il pour que la probabilité d'atteindre au moins une fois la cible dépasse $0{,}99$ ?
> $P(X \geq 1) = 1 - 0{,}95^n \geq 0{,}99 \iff 0{,}95^n \leq 0{,}01 \iff n \geq \dfrac{\ln 0{,}01}{\ln 0{,}95} \approx 89{,}8$. Il faut **90 tirs**.

```python
from math import comb

def P_inf(n, p, k):          # P(X <= k) pour X de loi B(n, p)
    return sum(comb(n, i) * p**i * (1 - p)**(n - i) for i in range(k + 1))

# plus petit k tel que P(X > k) <= alpha
def seuil(n, p, alpha):
    k = 0
    while 1 - P_inf(n, p, k) > alpha:
        k = k + 1
    return k
```

# Exercices

### Exercice 1 · ★☆☆☆☆

On lance $4$ fois une pièce équilibrée. Quelle est la probabilité d'obtenir exactement $2$ fois Pile ? Au moins une fois Pile ?

<details><summary>Corrigé</summary>

$X \sim \mathcal{B}(4\,;0{,}5)$. $P(X = 2) = \dbinom{4}{2}(0{,}5)^4 = \dfrac{6}{16} = 0{,}375$. $P(X \geq 1) = 1 - 0{,}5^4 = \dfrac{15}{16} = 0{,}9375$.

</details>

### Exercice 2 · ★★☆☆☆

Un QCM comporte $10$ questions ; chacune a $4$ réponses dont une seule juste. Un élève répond au hasard. $X$ est le nombre de bonnes réponses.

1. Justifier que $X$ suit une loi binomiale ; préciser ses paramètres.
2. Calculer $P(X = 0)$ et $P(X \geq 5)$ (arrondis à $10^{-3}$).

<details><summary>Corrigé</summary>

1. $10$ épreuves identiques et indépendantes à deux issues (juste avec probabilité $0{,}25$) : $X \sim \mathcal{B}(10\,;0{,}25)$.
2. $P(X = 0) = 0{,}75^{10} \approx 0{,}056$. $P(X \geq 5) = 1 - P(X \leq 4) \approx 1 - 0{,}922 = 0{,}078$.

</details>

### Exercice 3 · ★★☆☆☆

Dans une usine, $5\,\%$ des pièces sont défectueuses. On prélève $20$ pièces (tirage assimilé à un tirage avec remise).

Calculer la probabilité qu'aucune pièce ne soit défectueuse, puis qu'au plus une le soit.

<details><summary>Corrigé</summary>

$X \sim \mathcal{B}(20\,;0{,}05)$. $P(X = 0) = 0{,}95^{20} \approx 0{,}358$. $P(X \leq 1) = 0{,}95^{20} + 20 \times 0{,}05 \times 0{,}95^{19} \approx 0{,}736$.

</details>

### Exercice 4 · ★★★☆☆

Une urne contient $3$ boules rouges et $2$ vertes. On tire une boule, on note sa couleur, on la remet et on ajoute **une boule de la même couleur**. Puis on tire une seconde boule.

1. Représenter la situation par un arbre pondéré.
2. Calculer la probabilité que la seconde boule soit verte.
3. Les deux tirages sont-ils indépendants ?

<details><summary>Corrigé</summary>

1. Premier tirage : $R$ ($\frac{3}{5}$), $V$ ($\frac{2}{5}$). Après $R$ : $4R$, $2V$ donc $P_R(V_2) = \frac{2}{6}$. Après $V$ : $3R$, $3V$ donc $P_V(V_2) = \frac{3}{6}$.
2. $P(V_2) = \dfrac{3}{5} \times \dfrac{2}{6} + \dfrac{2}{5} \times \dfrac{3}{6} = \dfrac{6}{30} + \dfrac{6}{30} = \dfrac{2}{5}$.
3. $P(V_1 \cap V_2) = \dfrac{2}{5} \times \dfrac{1}{2} = \dfrac{1}{5}$ alors que $P(V_1) \times P(V_2) = \dfrac{4}{25}$. Non indépendants : ce n'est **pas** un schéma de Bernoulli.

</details>

### Exercice 5 · ★★★★☆

On lance $n$ fois un dé équilibré. Déterminer le plus petit $n$ pour lequel la probabilité d'obtenir au moins un $6$ dépasse $0{,}95$.

<details><summary>Corrigé</summary>

$P(X \geq 1) = 1 - \left(\dfrac{5}{6}\right)^n \geq 0{,}95 \iff \left(\dfrac{5}{6}\right)^n \leq 0{,}05 \iff n \geq \dfrac{\ln 0{,}05}{\ln(5/6)} \approx 16{,}4$. Donc $n = 17$.

</details>

### Exercice 6 · ★★★★★

*Surréservation.* Une compagnie aérienne dispose d'un avion de $100$ places. Chaque passager ayant réservé se présente avec une probabilité $0{,}9$, indépendamment des autres. La compagnie vend $n$ billets ($n \geq 100$) ; $X$ est le nombre de passagers qui se présentent.

1. Quelle est la loi de $X$ ?
2. Exprimer, en fonction de $n$, la probabilité que des passagers se présentant soient refusés.
3. La compagnie veut que ce risque reste inférieur à $5\,\%$. À l'aide d'un programme ou de la calculatrice, déterminer le nombre maximal de billets qu'elle peut vendre.

<details><summary>Corrigé</summary>

1. $X \sim \mathcal{B}(n\,;0{,}9)$.
2. Des passagers sont refusés si $X > 100$ : $P(X > 100) = 1 - P(X \leq 100) = \displaystyle\sum_{k=101}^{n} \binom{n}{k}0{,}9^k\,0{,}1^{n-k}$.
3. On calcule : $n = 105$ donne $P(X > 100) \approx 0{,}017$ ; $n = 106$ donne $\approx 0{,}040$ ; $n = 107$ donne $\approx 0{,}081$. La compagnie peut vendre au plus **106 billets**.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\dbinom{5}{2}$ <details><summary>Réponse</summary>$10$</details>
2. $\dbinom{n}{0}$ et $\dbinom{n}{n}$ <details><summary>Réponse</summary>$1$ et $1$</details>
3. $\dbinom{n}{1}$ <details><summary>Réponse</summary>$n$</details>
4. $\dbinom{6}{3}$ <details><summary>Réponse</summary>$20$</details>
5. $X \sim \mathcal{B}(3\,;0{,}5)$ : $P(X = 3)$ <details><summary>Réponse</summary>$0{,}125$</details>
6. $X \sim \mathcal{B}(n\,;p)$ : $P(X = 0)$ <details><summary>Réponse</summary>$(1 - p)^n$</details>
7. $P(X \geq 1)$ en fonction de $P(X = 0)$ <details><summary>Réponse</summary>$1 - P(X = 0)$</details>
8. Espérance d'une loi de Bernoulli de paramètre $0{,}3$ <details><summary>Réponse</summary>$0{,}3$</details>
9. Trois conditions d'un schéma de Bernoulli ? <details><summary>Réponse</summary>Épreuves à deux issues, identiques, indépendantes.</details>
10. Tirage sans remise dans une petite urne : binomiale ? <details><summary>Réponse</summary>Non, les tirages ne sont pas indépendants.</details>
11. $P(X \geq 3)$ avec $P(X \leq 2) = 0{,}4$ <details><summary>Réponse</summary>$0{,}6$</details>
12. Nombre de chemins à $2$ succès dans un arbre à $4$ épreuves <details><summary>Réponse</summary>$\dbinom{4}{2} = 6$</details>

# Fiches méthodes

## Justifier qu'une variable suit une loi binomiale

Rédaction type : « On répète **$n$ fois**, de façon **identique et indépendante**, une épreuve à **deux issues** : succès « … » de probabilité $p = \dots$ ; $X$ compte le **nombre de succès**, donc $X$ suit la loi binomiale $\mathcal{B}(n, p)$. »

## Calculer une probabilité binomiale

- $P(X = k)$ : formule avec $\dbinom{n}{k}$ ou calculatrice (« binomFdp », « binompdf »).
- $P(X \leq k)$ : calculatrice (« binomFRép », « binomcdf »).
- $P(X \geq k) = 1 - P(X \leq k - 1)$ ; $\;P(a \leq X \leq b) = P(X \leq b) - P(X \leq a - 1)$.
- « Au moins un » : passer par l'événement contraire, $1 - (1 - p)^n$.

## Résoudre un problème de seuil

1. Traduire la condition par une inéquation en $n$ (souvent $1 - q^n \geq \alpha$).
2. Isoler $q^n$ puis appliquer $\ln$ ; **attention**, $\ln q < 0$ si $q < 1$, l'inégalité change de sens.
3. Si l'inéquation ne se résout pas à la main (cas de $P(X > k)$), utiliser un **tableau de valeurs** ou une **boucle** en Python.
