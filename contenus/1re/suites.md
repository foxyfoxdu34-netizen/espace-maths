# Cours

## 1. Modes de génération d'une suite

**Définition.** Une **suite numérique** $u$ associe à tout entier naturel $n$ (éventuellement à partir d'un rang $n_0$) un réel noté $u(n)$ ou $u_n$, appelé **terme de rang $n$**. La suite elle-même se note $(u_n)$ ou $(u(n))$.

Une suite peut être définie :

- **de façon explicite** : $u_n = f(n)$, on calcule directement n'importe quel terme ;
- **par une relation de récurrence** : on donne le premier terme et $u_{n+1} = f(u_n)$, chaque terme se calcule à partir du précédent ;
- **par un motif géométrique ou un dénombrement** (nombre d'allumettes, de points, de carrés dans la $n$-ième figure) ;
- **par un algorithme**.

> **Exemple.** $u_n = n^2 + 1$ est explicite : $u_{10} = 101$. Avec $v_0 = 2$ et $v_{n+1} = 3v_n - 1$ (récurrence) : $v_1 = 5$, $v_2 = 14$, $v_3 = 41$ ; pour obtenir $v_{10}$, il faut tous les termes précédents.

> **Exemple.** On aligne $n$ carrés côte à côte avec des allumettes. Le premier carré demande $4$ allumettes, chaque carré ajouté en demande $3$ de plus : $a_{n+1} = a_n + 3$ et, de façon explicite, $a_n = 3n + 1$.

**Représentation graphique.** On place les points de coordonnées $(n\,;u_n)$ : c'est un **nuage de points isolés**, pas une courbe.

## 2. Suites arithmétiques

**Définition.** $(u_n)$ est **arithmétique de raison $r$** si, pour tout $n$, $u_{n+1} = u_n + r$. On passe d'un terme au suivant en **ajoutant** toujours le même nombre : c'est le modèle des **accroissements constants**.

**Théorème (terme général).** Pour tout $n$ : $\quad u_n = u_0 + nr$, et plus généralement $u_n = u_p + (n - p)r$.

*Démonstration.* On écrit les égalités $u_1 - u_0 = r$, $u_2 - u_1 = r$, …, $u_n - u_{n-1} = r$ ($n$ égalités). En les additionnant, les termes intermédiaires se simplifient : $u_n - u_0 = nr$, d'où $u_n = u_0 + nr$.

Les points $(n\,;u_n)$ sont **alignés** sur la droite $y = rx + u_0$ : une suite arithmétique est la restriction aux entiers d'une **fonction affine**.

**Théorème.** Pour tout entier $n \geq 1$ : $\quad 1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$.

*Démonstration.* Notons $S = 1 + 2 + \dots + n$ et écrivons la somme dans les deux sens :
$$\begin{aligned} S &= 1 + 2 + \dots + (n - 1) + n \\ S &= n + (n - 1) + \dots + 2 + 1 \end{aligned}$$
En additionnant terme à terme, chaque colonne vaut $n + 1$ et il y a $n$ colonnes : $2S = n(n + 1)$, donc $S = \dfrac{n(n + 1)}{2}$.

**Somme de termes consécutifs.** Pour une suite arithmétique,
$$u_0 + u_1 + \dots + u_n = (n + 1) \times \frac{u_0 + u_n}{2} = \text{nombre de termes} \times \frac{\text{premier} + \text{dernier} }{2}.$$

> **Exemple.** $1 + 2 + \dots + 100 = \dfrac{100 \times 101}{2} = 5050$. Si $u_0 = 3$ et $r = 2$, alors $u_{20} = 43$ et $u_0 + \dots + u_{20} = 21 \times \dfrac{3 + 43}{2} = 483$.

## 3. Suites géométriques

**Définition.** $(u_n)$ est **géométrique de raison $q$** si, pour tout $n$, $u_{n+1} = q\,u_n$. On passe d'un terme au suivant en **multipliant** toujours par le même nombre.

**Évolution à taux constant.** Augmenter de $t\,\%$ revient à multiplier par $1 + \dfrac{t}{100}$ ; diminuer de $t\,\%$, à multiplier par $1 - \dfrac{t}{100}$. Une grandeur qui évolue chaque période au **même taux** est donc modélisée par une suite géométrique. Si les termes sont non nuls, $(u_n)$ est géométrique si et seulement si le **rapport** $\dfrac{u_{n+1} }{u_n}$ est constant.

**Théorème (terme général).** Pour tout $n$ : $\quad u_n = u_0 \times q^n$, et plus généralement $u_n = u_p \times q^{n - p}$.

*Démonstration.* Si $u_0 = 0$, tous les termes sont nuls et la formule est vraie. Sinon (avec $q \neq 0$), les termes sont non nuls et l'on multiplie les $n$ égalités $\dfrac{u_1}{u_0} = q$, $\dfrac{u_2}{u_1} = q$, …, $\dfrac{u_n}{u_{n-1} } = q$ : les termes intermédiaires se simplifient et $\dfrac{u_n}{u_0} = q^n$. (Si $q = 0$, $u_n = 0$ pour $n \geq 1$, ce que donne aussi la formule.)

> **Exemple.** Une ville de $50\,000$ habitants perd $2\,\%$ de sa population par an : $P_{n+1} = 0{,}98\,P_n$, donc $P_n = 50\,000 \times 0{,}98^n$ et $P_{10} \approx 40\,854$ habitants.

Les points $(n\,;u_0 q^n)$ ne sont pas alignés : la croissance est **exponentielle**. La suite géométrique est le pendant discret de la fonction exponentielle $x \mapsto \mathrm{e}^{kx}$ (voir ce chapitre).

**Théorème.** Pour $q \neq 1$ et tout entier $n$ : $\quad 1 + q + q^2 + \dots + q^n = \dfrac{1 - q^{n+1} }{1 - q}$.

*Démonstration.* Notons $S = 1 + q + \dots + q^n$. Alors $qS = q + q^2 + \dots + q^{n+1}$. Par différence, tous les termes se simplifient sauf deux : $S - qS = 1 - q^{n+1}$, soit $(1 - q)S = 1 - q^{n+1}$. Comme $q \neq 1$, on divise par $1 - q$.

**Somme de termes consécutifs.** $u_0 + u_1 + \dots + u_n = u_0 \times \dfrac{1 - q^{n+1} }{1 - q}$ : premier terme $\times \dfrac{1 - q^{\text{nombre de termes} } }{1 - q}$.

> **Exemple.** $1 + 2 + 4 + \dots + 2^{10} = \dfrac{1 - 2^{11} }{1 - 2} = 2047$.

## 4. Sens de variation

**Définition.** $(u_n)$ est **croissante** si $u_{n+1} \geq u_n$ pour tout $n$, **décroissante** si $u_{n+1} \leq u_n$ pour tout $n$ (strictement si inégalités strictes). Elle est **monotone** si elle est croissante ou décroissante.

**Méthodes.**
- Étudier le signe de $u_{n+1} - u_n$.
- Si $u_n = f(n)$ et $f$ est monotone sur $[0\,;+\infty[$, alors $(u_n)$ a le même sens de variation.
- Si tous les termes sont strictement positifs, comparer $\dfrac{u_{n+1} }{u_n}$ à $1$.

**Propriété.** Une suite arithmétique est croissante si $r > 0$, décroissante si $r < 0$, constante si $r = 0$. Pour une suite géométrique de premier terme $u_0 > 0$ : croissante si $q > 1$, décroissante si $0 < q < 1$, constante si $q = 1$ (et si $q < 0$, les signes alternent : elle n'est pas monotone).

> **Exemple.** $u_n = n^2 - 6n$ : $u_{n+1} - u_n = 2n - 5$, négatif pour $n \leq 2$ et positif pour $n \geq 3$. La suite décroît jusqu'à $u_3 = -9$ puis croît.

## 5. Notion intuitive de limite

On observe, à la calculatrice ou avec un programme, le comportement de $u_n$ quand $n$ devient très grand.

- Si les termes deviennent **aussi proches que l'on veut** d'un réel $\ell$, on dit que la suite **tend vers $\ell$** : $\lim\limits_{n \to +\infty} u_n = \ell$.
- Si les termes deviennent **aussi grands que l'on veut**, la suite **tend vers $+\infty$** (de même pour $-\infty$).
- Certaines suites n'ont pas de limite, comme $(-1)^n$.

> **Exemple.** $\dfrac{1}{n}$ tend vers $0$ ; $0{,}9^n$ tend vers $0$ ; $1{,}1^n$ tend vers $+\infty$ ; $3n - 2$ tend vers $+\infty$. Plus généralement, on conjecture que $q^n$ tend vers $0$ si $0 < q < 1$ et vers $+\infty$ si $q > 1$.

## 6. Algorithmes

```python
def terme(n):               # u0 = 2, u(n+1) = 3u(n) - 1
    u = 2
    for k in range(n):
        u = 3 * u - 1
    return u

def seuil(A):               # premier n tel que 2000 * 1.03**n >= A
    n, C = 0, 2000
    while C < A:
        n = n + 1
        C = C * 1.03
    return n

def factorielle(n):         # 1 x 2 x ... x n
    p = 1
    for k in range(1, n + 1):
        p = p * k
    return p

def fibonacci(n):           # liste des n premiers termes : 1, 1, 2, 3, 5, ...
    L = [1, 1]
    while len(L) < n:
        L.append(L[-1] + L[-2])
    return L

def syracuse(u):            # termes jusqu'à atteindre 1
    L = [u]
    while u != 1:
        if u % 2 == 0:
            u = u // 2
        else:
            u = 3 * u + 1
        L.append(u)
    return L

print(seuil(3000), factorielle(10))   # 14 3628800
print(fibonacci(8))   # [1, 1, 2, 3, 5, 8, 13, 21]
print(syracuse(6))    # [6, 3, 10, 5, 16, 8, 4, 2, 1]
```

La boucle `while` de `seuil` s'arrête dès que la condition `C < A` devient fausse : elle renvoie le **premier rang** où le seuil est atteint.

# Exercices

### Exercice 1 · ★☆☆☆☆

1. Soit $u_n = 3n - 2$. Calculer $u_0$, $u_1$ et $u_{10}$.
2. Soit $v_0 = 2$ et $v_{n+1} = 2v_n - 1$. Calculer $v_1$, $v_2$, $v_3$.

<details><summary>Corrigé</summary>

1. $u_0 = -2$, $u_1 = 1$, $u_{10} = 28$.
2. $v_1 = 2 \times 2 - 1 = 3$, $v_2 = 2 \times 3 - 1 = 5$, $v_3 = 2 \times 5 - 1 = 9$.

</details>

### Exercice 2 · ★★☆☆☆

$(u_n)$ est une suite arithmétique telle que $u_3 = 7$ et $u_8 = 22$.

1. Déterminer la raison $r$ et $u_0$, puis l'expression de $u_n$.
2. Calculer $u_{20}$ et $S = u_0 + u_1 + \dots + u_{20}$.

<details><summary>Corrigé</summary>

1. $u_8 = u_3 + 5r$, donc $22 = 7 + 5r$ et $r = 3$. Puis $u_0 = u_3 - 3r = 7 - 9 = -2$. Ainsi $u_n = -2 + 3n$.
2. $u_{20} = -2 + 60 = 58$. La somme compte $21$ termes : $S = 21 \times \dfrac{-2 + 58}{2} = 21 \times 28 = 588$.

</details>

### Exercice 3 · ★★☆☆☆

Un capital de $2000$ € est placé au taux annuel de $3\,\%$ à intérêts composés. On note $C_n$ le capital après $n$ années.

1. Justifier que $(C_n)$ est géométrique et exprimer $C_n$ en fonction de $n$.
2. Calculer le capital au bout de $5$ ans puis de $10$ ans (au centime).

<details><summary>Corrigé</summary>

1. Chaque année le capital augmente de $3\,\%$ : $C_{n+1} = 1{,}03\,C_n$. La suite est géométrique de raison $1{,}03$ et de premier terme $C_0 = 2000$, donc $C_n = 2000 \times 1{,}03^n$.
2. $C_5 = 2000 \times 1{,}03^5 \approx 2318{,}55$ € et $C_{10} = 2000 \times 1{,}03^{10} \approx 2687{,}83$ €.

</details>

### Exercice 4 · ★★★☆☆

Calculer les sommes suivantes.

- a) $A = 1 + 3 + 9 + \dots + 3^8$
- b) $B = u_0 + u_1 + \dots + u_6$ où $(u_n)$ est géométrique, $u_0 = 5$, $q = \dfrac{1}{2}$
- c) $C = 1 + 2 + 3 + \dots + 50$

<details><summary>Corrigé</summary>

a) $A = \dfrac{1 - 3^9}{1 - 3} = \dfrac{3^9 - 1}{2} = \dfrac{19\,682}{2} = 9841$.

b) Il y a $7$ termes : $B = 5 \times \dfrac{1 - (1/2)^7}{1 - 1/2} = 10 \times \dfrac{127}{128} = \dfrac{635}{64} = 9{,}921875$.

c) $C = \dfrac{50 \times 51}{2} = 1275$.

</details>

### Exercice 5 · ★★★★☆

On dispose des points en triangle : la figure $1$ a $1$ point, la figure $2$ en a $3$ (rangées de $1$ et $2$), la figure $3$ en a $6$, etc. On note $T_n$ le nombre de points de la figure $n$.

1. Exprimer $T_{n+1}$ en fonction de $T_n$.
2. En déduire une formule explicite de $T_n$.
3. Déterminer la plus petite figure contenant au moins $1000$ points.

<details><summary>Corrigé</summary>

1. On passe de la figure $n$ à la figure $n + 1$ en ajoutant une rangée de $n + 1$ points : $T_{n+1} = T_n + (n + 1)$.
2. $T_n = 1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$.
3. On cherche le plus petit $n$ tel que $n(n + 1) \geq 2000$. $T_{44} = \dfrac{44 \times 45}{2} = 990 < 1000$ et $T_{45} = \dfrac{45 \times 46}{2} = 1035 \geq 1000$. Comme $(T_n)$ est croissante, c'est la **figure 45**.

</details>

### Exercice 6 · ★★★★☆

Un étang contient $1000$ poissons. Chaque année, $10\,\%$ des poissons disparaissent et l'on en introduit $150$. On note $u_n$ le nombre de poissons après $n$ années : $u_0 = 1000$ et $u_{n+1} = 0{,}9\,u_n + 150$.

1. Calculer $u_1$ et $u_2$. La suite est-elle arithmétique ? géométrique ?
2. On pose $v_n = u_n - 1500$. Montrer que $(v_n)$ est géométrique ; en déduire $u_n$ en fonction de $n$.
3. Conjecturer la limite de $(u_n)$.
4. À partir de quelle année l'étang compte-t-il au moins $1400$ poissons ?

<details><summary>Corrigé</summary>

1. $u_1 = 900 + 150 = 1050$ et $u_2 = 945 + 150 = 1095$. $u_1 - u_0 = 50 \neq u_2 - u_1 = 45$ : pas arithmétique. $\dfrac{u_1}{u_0} = 1{,}05 \neq \dfrac{u_2}{u_1} \approx 1{,}043$ : pas géométrique.
2. $v_{n+1} = u_{n+1} - 1500 = 0{,}9\,u_n - 1350 = 0{,}9(u_n - 1500) = 0{,}9\,v_n$. Donc $(v_n)$ est géométrique de raison $0{,}9$ et $v_0 = -500$. Ainsi $v_n = -500 \times 0{,}9^n$ et $u_n = 1500 - 500 \times 0{,}9^n$.
3. $0{,}9^n$ se rapproche de $0$ quand $n$ devient grand, donc $u_n$ semble tendre vers $1500$.
4. $u_n \geq 1400 \iff 500 \times 0{,}9^n \leq 100 \iff 0{,}9^n \leq 0{,}2$. À la calculatrice (ou avec un algorithme de seuil) : $0{,}9^{15} \approx 0{,}206 > 0{,}2$ et $0{,}9^{16} \approx 0{,}185 \leq 0{,}2$. Ainsi $u_{15} \approx 1397$ et $u_{16} \approx 1407$ : c'est à partir de la **16ᵉ année**.

</details>

### Exercice 7 · ★★★★★

Une entreprise propose deux contrats. Contrat A : $24\,000$ € la première année, puis une augmentation de $600$ € par an. Contrat B : $22\,000$ € la première année, puis une augmentation de $4\,\%$ par an. On note $a_n$ et $b_n$ les salaires de l'année $n + 1$ (donc $a_0 = 24\,000$, $b_0 = 22\,000$).

1. Exprimer $a_n$ et $b_n$ en fonction de $n$.
2. À partir de quelle année le salaire B dépasse-t-il le salaire A ?
3. Calculer le total perçu sur $10$ ans avec chaque contrat. Lequel est le plus avantageux sur $10$ ans ? sur $12$ ans ?

<details><summary>Corrigé</summary>

1. $(a_n)$ est arithmétique de raison $600$ : $a_n = 24\,000 + 600n$. $(b_n)$ est géométrique de raison $1{,}04$ : $b_n = 22\,000 \times 1{,}04^n$.
2. On compare : $a_5 = 27\,000$ et $b_5 \approx 26\,766{,}36$ ; $a_6 = 27\,600$ et $b_6 \approx 27\,837{,}02$. Le salaire B dépasse le salaire A pour $n = 6$, c'est-à-dire la **7ᵉ année** (et ensuite toujours, la croissance exponentielle l'emportant).
3. Sur $10$ ans ($n$ de $0$ à $9$) :
   - A : $10 \times \dfrac{a_0 + a_9}{2} = 10 \times \dfrac{24\,000 + 29\,400}{2} = 267\,000$ € ;
   - B : $22\,000 \times \dfrac{1 - 1{,}04^{10} }{1 - 1{,}04} \approx 264\,134{,}36$ €.

   Le contrat A est plus avantageux sur $10$ ans. Sur $12$ ans : A donne $12 \times \dfrac{24\,000 + 30\,600}{2} = 327\,600$ € et B donne $22\,000 \times \dfrac{1{,}04^{12} - 1}{0{,}04} \approx 330\,567{,}72$ € : le contrat B devient plus avantageux.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $u_0 = 5$, $r = 3$ : $u_{10} = ?$ <details><summary>Réponse</summary>$5 + 30 = 35$</details>
2. $u_0 = 3$, $q = 2$ : $u_4 = ?$ <details><summary>Réponse</summary>$3 \times 16 = 48$</details>
3. $u_4 = 10$ et $u_6 = 16$, suite arithmétique : $r = ?$ <details><summary>Réponse</summary>$3$</details>
4. $1 + 2 + \dots + 20 = ?$ <details><summary>Réponse</summary>$\dfrac{20 \times 21}{2} = 210$</details>
5. $1 + 2 + 4 + \dots + 2^9 = ?$ <details><summary>Réponse</summary>$2^{10} - 1 = 1023$</details>
6. Baisse de $20\,\%$ par an : raison de la suite géométrique ? <details><summary>Réponse</summary>$0{,}8$</details>
7. $v_0 = 1$, $v_{n+1} = v_n^2 + 1$ : $v_2 = ?$ <details><summary>Réponse</summary>$v_1 = 2$, $v_2 = 5$</details>
8. $u_n = 7 - 4n$ : sens de variation ? <details><summary>Réponse</summary>Décroissante (arithmétique de raison $-4$).</details>
9. $u_n = 3 \times 1{,}5^n$ : sens de variation ? <details><summary>Réponse</summary>Croissante ($u_0 > 0$ et $q > 1$).</details>
10. Limite conjecturée de $0{,}5^n$ ? <details><summary>Réponse</summary>$0$</details>
11. Nombre de termes dans $u_3 + u_4 + \dots + u_{12}$ ? <details><summary>Réponse</summary>$12 - 3 + 1 = 10$</details>
12. $5! = ?$ <details><summary>Réponse</summary>$120$</details>

# Fiches méthodes

## Reconnaître une suite arithmétique ou géométrique

1. Calculer $u_{n+1} - u_n$ : si c'est une **constante** $r$ (indépendante de $n$), la suite est arithmétique de raison $r$.
2. Sinon (termes non nuls), calculer $\dfrac{u_{n+1} }{u_n}$ : si c'est une constante $q$, la suite est géométrique de raison $q$.
3. Dans un énoncé concret : « augmente de $50$ chaque année » → arithmétique ; « augmente de $5\,\%$ chaque année » → géométrique de raison $1{,}05$.
4. Pour montrer qu'une suite **n'est pas** arithmétique (ou géométrique), il suffit d'un contre-exemple sur les trois premiers termes.

## Calculer une somme de termes consécutifs

1. Identifier la nature de la suite et compter le **nombre de termes** : de $u_p$ à $u_n$, il y en a $n - p + 1$.
2. Suite arithmétique : $S = \text{nombre de termes} \times \dfrac{\text{premier} + \text{dernier} }{2}$.
3. Suite géométrique ($q \neq 1$) : $S = \text{premier} \times \dfrac{1 - q^{\text{nombre de termes} } }{1 - q}$.
4. Contrôler l'ordre de grandeur (ou calculer les premiers termes à la main).

## Étudier le sens de variation d'une suite

1. Calculer et simplifier $u_{n+1} - u_n$, puis étudier son signe selon $n$.
2. Si $u_n = f(n)$, on peut aussi étudier les variations de $f$ sur $[0\,;+\infty[$ (par exemple avec la dérivée).
3. Si tous les termes sont strictement positifs, on peut comparer $\dfrac{u_{n+1} }{u_n}$ à $1$.
4. Conclure : croissante, décroissante, ou monotone seulement à partir d'un certain rang.

## Déterminer un seuil avec un algorithme

1. Initialiser le rang `n` et le terme `u` avec les valeurs de départ.
2. Écrire une boucle `while` dont la condition est **le contraire** de ce que l'on cherche (par exemple `u < A` si l'on veut $u_n \geq A$).
3. Dans la boucle : augmenter `n` de $1$ et calculer le terme suivant.
4. Renvoyer `n` : c'est le premier rang où la condition souhaitée est réalisée. Vérifier à la calculatrice les termes de rang $n - 1$ et $n$.
