# Cours

## 1. Rappels : espérance, variance, écart type

Soit $X$ une variable aléatoire prenant les valeurs $x_1, \dots, x_k$ avec les probabilités $p_1, \dots, p_k$.

- **Espérance** : $E(X) = \sum p_i\,x_i$ (valeur moyenne).
- **Variance** : $V(X) = \sum p_i\,\big(x_i - E(X)\big)^2 = E(X^2) - E(X)^2$.
- **Écart type** : $\sigma(X) = \sqrt{V(X)}$ (même unité que $X$).

> **Exemple.** Un jeu fait gagner $-2$, $1$ ou $5$ euros avec les probabilités $0{,}5$ ; $0{,}3$ ; $0{,}2$.
> $E(X) = -1 + 0{,}3 + 1 = 0{,}3$ ; $E(X^2) = 2 + 0{,}3 + 5 = 7{,}3$ ; $V(X) = 7{,}3 - 0{,}3^2 = 7{,}21$.

## 2. Transformation affine

**Propriété.** Pour tous réels $a$ et $b$ :

$$E(aX + b) = a\,E(X) + b \qquad V(aX + b) = a^2\,V(X) \qquad \sigma(aX + b) = |a|\,\sigma(X)$$

Ajouter une constante **décale** les valeurs sans changer leur dispersion ; multiplier par $a$ multiplie les écarts par $|a|$, donc la variance par $a^2$.

> **Exemple.** Avec le jeu précédent, $Y = 3X + 2$ : $E(Y) = 3 \times 0{,}3 + 2 = 2{,}9$ et $V(Y) = 9 \times 7{,}21 = 64{,}89$.

## 3. Somme de deux variables aléatoires

**Linéarité de l'espérance** (toujours vraie) : $E(X + Y) = E(X) + E(Y)$.

**Additivité de la variance** (si $X$ et $Y$ sont **indépendantes**, par exemple issues d'épreuves indépendantes) : $V(X + Y) = V(X) + V(Y)$. *(Admis.)*

**Attention.**
- Sans indépendance, l'additivité de la variance est fausse : avec $Y = X$, $V(X + X) = V(2X) = 4V(X) \neq 2V(X)$.
- $V(X - Y) = V(X) + V(-Y) = V(X) + V(Y)$ : les variances **s'ajoutent** aussi pour une différence.
- Les **écarts types ne s'ajoutent pas** : $\sigma(X + Y) = \sqrt{V(X) + V(Y)}$.

> **Exemple.** On lance deux dés équilibrés ; $S = D_1 + D_2$. Pour un dé, $E(D) = 3{,}5$ et $V(D) = \dfrac{35}{12}$. Donc $E(S) = 7$ et $V(S) = \dfrac{35}{6} \approx 5{,}83$.

## 4. Application à la loi binomiale

Si $X$ suit $\mathcal{B}(n, p)$, on écrit $X = X_1 + \dots + X_n$, où $X_i$ vaut $1$ si la $i$-ème épreuve est un succès, $0$ sinon. Les $X_i$ sont indépendantes et suivent la loi de Bernoulli de paramètre $p$.

**Théorème.** $E(X) = np \qquad V(X) = np(1 - p) \qquad \sigma(X) = \sqrt{np(1 - p)}$

*Démonstration.* $E(X_i) = 1 \times p + 0 \times (1 - p) = p$ et $V(X_i) = E(X_i^2) - p^2 = p - p^2 = p(1 - p)$ car $X_i^2 = X_i$. Par linéarité, $E(X) = np$ ; par indépendance, $V(X) = np(1 - p)$.

> **Exemple.** $X \sim \mathcal{B}(50\,;0{,}2)$ : $E(X) = 10$, $V(X) = 8$, $\sigma(X) = \sqrt{8} \approx 2{,}83$.

## 5. Échantillon, somme et moyenne

Un **échantillon de taille $n$** d'une loi est une liste $(X_1, \dots, X_n)$ de variables **indépendantes** suivant **toutes cette loi**, d'espérance $\mu$ et de variance $V$. On pose $S_n = X_1 + \dots + X_n$ et $M_n = \dfrac{S_n}{n}$.

| | Espérance | Variance | Écart type |
|---|---|---|---|
| $S_n$ | $n\mu$ | $nV$ | $\sqrt{n}\,\sigma$ |
| $M_n$ | $\mu$ | $\dfrac{V}{n}$ | $\dfrac{\sigma}{\sqrt{n}}$ |

La moyenne d'un échantillon a la **même espérance** que $X$ mais elle est **moins dispersée** : son écart type est divisé par $\sqrt{n}$.

> **Exemple.** $E(X) = 3$, $V(X) = 4$, $n = 100$ : $E(S_{100}) = 300$, $\sigma(S_{100}) = 20$ ; $E(M_{100}) = 3$, $\sigma(M_{100}) = \dfrac{2}{10} = 0{,}2$.

```python
from random import randint

def moyenne_echantillon(n):        # moyenne de n lancers de dé
    return sum(randint(1, 6) for _ in range(n)) / n

print([moyenne_echantillon(1000) for _ in range(5)])   # valeurs proches de 3,5
```

# Exercices

### Exercice 1 · ★☆☆☆☆

$X$ est une variable aléatoire telle que $E(X) = 4$ et $V(X) = 9$. Calculer $E(2X - 3)$, $V(2X - 3)$ et $\sigma(2X - 3)$.

<details><summary>Corrigé</summary>

$E(2X - 3) = 2 \times 4 - 3 = 5$ ; $V(2X - 3) = 2^2 \times 9 = 36$ ; $\sigma(2X - 3) = 6$.

</details>

### Exercice 2 · ★★☆☆☆

$X$ et $Y$ sont deux variables indépendantes avec $E(X) = 2$, $V(X) = 1$, $E(Y) = -1$, $V(Y) = 4$.

Calculer l'espérance et la variance de $X + Y$, puis de $X - Y$.

<details><summary>Corrigé</summary>

$E(X + Y) = 2 - 1 = 1$ et $V(X + Y) = 1 + 4 = 5$.

$E(X - Y) = 2 + 1 = 3$ et $V(X - Y) = V(X) + (-1)^2V(Y) = 5$.

</details>

### Exercice 3 · ★★☆☆☆

Un joueur mise $4$ € puis lance un dé équilibré ; il reçoit en euros le numéro obtenu. $G$ est son gain algébrique.

1. Calculer $E(G)$ et $V(G)$.
2. Il joue $10$ parties indépendantes ; $T$ est son gain total. Calculer $E(T)$ et $\sigma(T)$.

<details><summary>Corrigé</summary>

1. $G = D - 4$ où $D$ est le numéro : $E(G) = 3{,}5 - 4 = -0{,}5$ et $V(G) = V(D) = \dfrac{35}{12} \approx 2{,}92$.
2. $T = G_1 + \dots + G_{10}$ (échantillon) : $E(T) = 10 \times (-0{,}5) = -5$ et $V(T) = \dfrac{350}{12} \approx 29{,}17$, donc $\sigma(T) \approx 5{,}40$.

</details>

### Exercice 4 · ★★★☆☆

Un QCM comporte $20$ questions à $4$ réponses dont une seule juste. Une bonne réponse rapporte $1$ point, une mauvaise en retire $\dfrac{1}{3}$. Un élève répond entièrement au hasard ; $X$ est le nombre de bonnes réponses et $N$ sa note.

1. Exprimer $N$ en fonction de $X$.
2. Calculer $E(N)$ et $\sigma(N)$. Commenter.

<details><summary>Corrigé</summary>

1. $N = X - \dfrac{1}{3}(20 - X) = \dfrac{4X - 20}{3}$.
2. $X \sim \mathcal{B}(20\,;0{,}25)$ : $E(X) = 5$, $V(X) = 20 \times 0{,}25 \times 0{,}75 = 3{,}75$.

   $E(N) = \dfrac{4 \times 5 - 20}{3} = 0$ et $V(N) = \dfrac{16}{9} \times 3{,}75 \approx 6{,}67$, d'où $\sigma(N) \approx 2{,}58$.

   En moyenne, répondre au hasard ne rapporte rien : la pénalité de $\frac{1}{3}$ est choisie pour cela.

</details>

### Exercice 5 · ★★★★☆

La masse (en g) d'un paquet de sucre est une variable aléatoire d'espérance $1000$ et d'écart type $5$. Un carton contient $20$ paquets ; le carton vide a une masse d'espérance $500$ g et d'écart type $10$ g. Toutes ces masses sont indépendantes.

1. Calculer l'espérance et l'écart type de la masse totale $T$ d'un carton plein.
2. Calculer l'écart type de la masse moyenne $M_{20}$ des $20$ paquets.

<details><summary>Corrigé</summary>

1. $T = X_1 + \dots + X_{20} + C$. $E(T) = 20 \times 1000 + 500 = 20\,500$ g. $V(T) = 20 \times 25 + 100 = 600$, donc $\sigma(T) = \sqrt{600} \approx 24{,}5$ g.
2. $\sigma(M_{20}) = \dfrac{5}{\sqrt{20}} \approx 1{,}12$ g.

</details>

### Exercice 6 · ★★★★★

$D$ est le résultat d'un lancer de dé équilibré.

1. Montrer sur cet exemple que $V(D + D) \neq V(D) + V(D)$. Pourquoi l'additivité ne s'applique-t-elle pas ?
2. On lance le dé $n$ fois et on note $M_n$ la moyenne des résultats. Déterminer le plus petit $n$ tel que $\sigma(M_n) \leq 0{,}1$.

<details><summary>Corrigé</summary>

1. $V(D + D) = V(2D) = 4 \times \dfrac{35}{12} = \dfrac{35}{3}$, alors que $2V(D) = \dfrac{35}{6}$. $D$ n'est pas indépendante d'elle-même : l'additivité suppose deux lancers **distincts** et indépendants.
2. $\sigma(M_n) = \dfrac{\sigma(D)}{\sqrt{n}} \leq 0{,}1 \iff n \geq \dfrac{V(D)}{0{,}01} = \dfrac{3500}{12} \approx 291{,}7$. Donc $n = 292$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $E(X) = 5$ : $E(X + 3)$ ? <details><summary>Réponse</summary>$8$</details>
2. $V(X) = 5$ : $V(X + 3)$ ? <details><summary>Réponse</summary>$5$</details>
3. $V(X) = 2$ : $V(-3X)$ ? <details><summary>Réponse</summary>$18$</details>
4. $\sigma(X) = 4$ : $\sigma(-2X + 1)$ ? <details><summary>Réponse</summary>$8$</details>
5. $E(X) = 2$, $E(Y) = 7$ : $E(X - Y)$ ? <details><summary>Réponse</summary>$-5$</details>
6. $X$, $Y$ indépendantes, $V(X) = 3$, $V(Y) = 1$ : $V(X - Y)$ ? <details><summary>Réponse</summary>$4$</details>
7. $X \sim \mathcal{B}(40\,;0{,}5)$ : $E(X)$ et $V(X)$ ? <details><summary>Réponse</summary>$20$ et $10$</details>
8. $X \sim \mathcal{B}(100\,;0{,}1)$ : $\sigma(X)$ ? <details><summary>Réponse</summary>$3$</details>
9. Loi de Bernoulli de paramètre $p$ : variance ? <details><summary>Réponse</summary>$p(1 - p)$</details>
10. $V(X) = 9$, $n = 25$ : $V(M_n)$ ? <details><summary>Réponse</summary>$0{,}36$</details>
11. $\sigma(X) = 6$, $n = 36$ : $\sigma(M_n)$ ? <details><summary>Réponse</summary>$1$</details>
12. $E(X) = 2$, $n = 50$ : $E(S_n)$ ? <details><summary>Réponse</summary>$100$</details>

# Fiches méthodes

## Calculer une espérance par linéarité

1. **Décomposer** la variable étudiée en somme de variables simples ($X = X_1 + \dots + X_n$, ou $aX + b$).
2. Calculer l'espérance de chaque morceau.
3. Additionner : la linéarité ne demande **aucune** hypothèse d'indépendance.

## Calculer une variance

- Transformation affine : $V(aX + b) = a^2V(X)$ (la constante $b$ disparaît, le coefficient passe au carré).
- Somme : vérifier que les variables proviennent d'**épreuves indépendantes**, puis additionner les variances.
- Ne jamais additionner des écarts types : passer par les variances, puis prendre la racine.

## Échantillon et moyenne

Pour un échantillon de taille $n$ d'une loi d'espérance $\mu$ et d'écart type $\sigma$ :
- somme : espérance $n\mu$, écart type $\sigma\sqrt{n}$ ;
- moyenne : espérance $\mu$, écart type $\dfrac{\sigma}{\sqrt{n}}$.

Pour une précision imposée ($\sigma(M_n) \leq \varepsilon$), résoudre $\dfrac{\sigma}{\sqrt{n}} \leq \varepsilon \iff n \geq \dfrac{\sigma^2}{\varepsilon^2}$.
