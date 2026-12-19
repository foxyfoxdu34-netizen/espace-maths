# Cours

## 1. Rappels de première

**Suite arithmétique** de raison $r$ : $u_{n+1} = u_n + r$, donc $u_n = u_0 + nr$.

**Suite géométrique** de raison $q$ : $u_{n+1} = q\,u_n$, donc $u_n = u_0\, q^n$.

**Sommes à connaître :**

$$1 + 2 + \dots + n = \frac{n(n+1)}{2} \qquad\qquad 1 + q + q^2 + \dots + q^n = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1)$$

> **Exemple.** $(u_n)$ est géométrique avec $u_0 = 3$ et $q = 2$. Alors $u_5 = 3 \times 2^5 = 96$ et $u_0 + u_1 + \dots + u_5 = 3 \times \dfrac{1 - 2^6}{1 - 2} = 3 \times 63 = 189$.

## 2. Le raisonnement par récurrence

On veut démontrer qu'une propriété $P(n)$ est vraie pour tout entier $n \geq n_0$.

**Principe.**
1. **Initialisation :** on vérifie que $P(n_0)$ est vraie.
2. **Hérédité :** on suppose $P(n)$ vraie pour un entier $n \geq n_0$ quelconque (c'est l'*hypothèse de récurrence*) et on démontre qu'alors $P(n+1)$ est vraie.
3. **Conclusion :** $P(n)$ est vraie pour tout $n \geq n_0$.

> **Exemple.** Soit $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. Montrons que pour tout $n \geq 0$, $u_n = 2^{n+1} - 1$.
>
> - *Initialisation :* $u_0 = 1$ et $2^{0+1} - 1 = 1$. La propriété est vraie au rang 0.
> - *Hérédité :* supposons $u_n = 2^{n+1} - 1$ pour un certain $n$. Alors $u_{n+1} = 2u_n + 1 = 2(2^{n+1} - 1) + 1 = 2^{n+2} - 1$. La propriété est vraie au rang $n+1$.
> - *Conclusion :* pour tout $n \geq 0$, $u_n = 2^{n+1} - 1$.

## 3. Suites majorées, minorées, bornées

- $(u_n)$ est **majorée** s'il existe un réel $M$ tel que $u_n \leq M$ pour tout $n$.
- $(u_n)$ est **minorée** s'il existe un réel $m$ tel que $u_n \geq m$ pour tout $n$.
- $(u_n)$ est **bornée** si elle est à la fois majorée et minorée.

> **Exemple.** $u_n = \dfrac{1}{n+1}$ : pour tout $n \geq 0$, $0 < u_n \leq 1$. La suite est bornée (minorée par 0, majorée par 1).

## 4. Limite infinie

**Définition.** La suite $(u_n)$ **tend vers $+\infty$** si tout intervalle $[A\,;+\infty[$ contient tous les termes $u_n$ à partir d'un certain rang. On note $\lim\limits_{n \to +\infty} u_n = +\infty$.

On définit de même $\lim u_n = -\infty$ avec les intervalles $]-\infty\,; A]$.

> **Exemple.** $u_n = n^2$. Pour $A > 0$, dès que $n \geq \sqrt{A}$ on a $n^2 \geq A$. Donc $\lim n^2 = +\infty$.

**Propriété (démontrée en cours).** Une suite **croissante et non majorée** tend vers $+\infty$.

*Démonstration.* Soit $A$ un réel. La suite n'étant pas majorée, il existe un rang $N$ tel que $u_N > A$. Comme elle est croissante, pour tout $n \geq N$, $u_n \geq u_N > A$. Donc tous les termes à partir du rang $N$ sont dans $[A\,;+\infty[$.

## 5. Limite finie : convergence

**Définition.** La suite $(u_n)$ **converge vers le réel $\ell$** si tout intervalle ouvert contenant $\ell$ contient tous les termes $u_n$ à partir d'un certain rang. On note $\lim\limits_{n \to +\infty} u_n = \ell$. Cette limite, si elle existe, est unique.

Une suite qui ne converge pas est dite **divergente** (elle tend vers $\pm\infty$, ou n'a pas de limite).

**Limites de référence :** $\dfrac{1}{n}$, $\dfrac{1}{n^2}$, $\dfrac{1}{\sqrt{n}}$ tendent vers $0$ ; $n$, $n^2$, $\sqrt{n}$ tendent vers $+\infty$.

> **Exemple.** $u_n = (-1)^n$ vaut alternativement $1$ et $-1$ : elle n'a pas de limite, elle diverge.

## 6. Opérations sur les limites

Dans les tableaux, $\ell$ et $\ell'$ sont des réels. « F.I. » signifie **forme indéterminée** : on ne peut pas conclure directement.

**Somme $u_n + v_n$**

| $\lim u_n$ | $\ell$ | $\ell$ | $\ell$ | $+\infty$ | $-\infty$ | $+\infty$ |
|---|---|---|---|---|---|---|
| $\lim v_n$ | $\ell'$ | $+\infty$ | $-\infty$ | $+\infty$ | $-\infty$ | $-\infty$ |
| $\lim (u_n + v_n)$ | $\ell + \ell'$ | $+\infty$ | $-\infty$ | $+\infty$ | $-\infty$ | **F.I.** |

**Produit $u_n \times v_n$**

| $\lim u_n$ | $\ell$ | $\ell \neq 0$ | $\infty$ | $0$ |
|---|---|---|---|---|
| $\lim v_n$ | $\ell'$ | $\infty$ | $\infty$ | $\infty$ |
| $\lim (u_n v_n)$ | $\ell\ell'$ | $\infty$ (règle des signes) | $\infty$ (règle des signes) | **F.I.** |

**Quotient $\dfrac{u_n}{v_n}$**

| $\lim u_n$ | $\ell$ | $\ell$ | $\ell \neq 0$ ou $\infty$ | $\infty$ | $0$ | $\infty$ |
|---|---|---|---|---|---|---|
| $\lim v_n$ | $\ell' \neq 0$ | $\infty$ | $0$ (signe constant) | $\ell'$ | $0$ | $\infty$ |
| $\lim \dfrac{u_n}{v_n}$ | $\dfrac{\ell}{\ell'}$ | $0$ | $\infty$ (règle des signes) | $\infty$ (règle des signes) | **F.I.** | **F.I.** |

Les quatre formes indéterminées : $\;\infty - \infty$, $\;0 \times \infty$, $\;\dfrac{\infty}{\infty}$, $\;\dfrac{0}{0}$.

> **Exemple.** $u_n = n^2 - 3n$ donne « $\infty - \infty$ ». On factorise par le terme dominant : $u_n = n^2\left(1 - \dfrac{3}{n}\right)$. Comme $\lim n^2 = +\infty$ et $\lim \left(1 - \dfrac{3}{n}\right) = 1$, par produit $\lim u_n = +\infty$.

> **Exemple.** $v_n = \dfrac{2n + 1}{n + 3} = \dfrac{n\left(2 + \frac{1}{n}\right)}{n\left(1 + \frac{3}{n}\right)} = \dfrac{2 + \frac{1}{n}}{1 + \frac{3}{n}}$, donc $\lim v_n = \dfrac{2}{1} = 2$.

## 7. Limites et comparaison

**Théorème de comparaison.** Si $u_n \geq v_n$ à partir d'un certain rang et $\lim v_n = +\infty$, alors $\lim u_n = +\infty$.
(De même : si $u_n \leq v_n$ et $\lim v_n = -\infty$, alors $\lim u_n = -\infty$.)

**Théorème des gendarmes.** Si $v_n \leq u_n \leq w_n$ à partir d'un certain rang et si $(v_n)$ et $(w_n)$ convergent vers la **même** limite $\ell$, alors $(u_n)$ converge vers $\ell$.

> **Exemple.** $u_n = n + \sin n$. Comme $\sin n \geq -1$, on a $u_n \geq n - 1$, et $\lim (n - 1) = +\infty$. Par comparaison, $\lim u_n = +\infty$.

> **Exemple.** $u_n = \dfrac{(-1)^n}{n}$ pour $n \geq 1$. On a $-\dfrac{1}{n} \leq u_n \leq \dfrac{1}{n}$ et les deux suites encadrantes tendent vers $0$. Par le théorème des gendarmes, $\lim u_n = 0$.

**Passage à la limite dans une inégalité.** Si $u_n \leq v_n$ à partir d'un certain rang, et si les deux suites convergent, alors $\lim u_n \leq \lim v_n$.

## 8. Limite d'une suite géométrique $(q^n)$

| Valeur de $q$ | $q \leq -1$ | $-1 < q < 1$ | $q = 1$ | $q > 1$ |
|---|---|---|---|---|
| $\lim q^n$ | pas de limite | $0$ | $1$ | $+\infty$ |

**Démonstration du cas $q > 1$.** On pose $q = 1 + a$ avec $a > 0$. L'**inégalité de Bernoulli** $(1+a)^n \geq 1 + na$ se démontre par récurrence (voir l'exercice 7). Comme $\lim (1 + na) = +\infty$, par comparaison $\lim q^n = +\infty$.

> **Exemple.** $\lim 0{,}8^n = 0$ car $-1 < 0{,}8 < 1$ ; donc $\lim (5 - 2 \times 0{,}8^n) = 5$.
> $\lim 1{,}05^n = +\infty$ car $1{,}05 > 1$.

## 9. Convergence des suites monotones

**Théorème (admis).** Toute suite **croissante et majorée** converge. Toute suite **décroissante et minorée** converge.

Attention : ce théorème dit que la limite existe, mais ne la donne pas. Si $(u_n)$ est croissante et majorée par $M$, sa limite $\ell$ vérifie seulement $\ell \leq M$.

> **Exemple.** $u_n = 1 - \dfrac{1}{n+1}$ est croissante et majorée par 1 : elle converge (ici vers 1).

**Pour trouver la limite** d'une suite $u_{n+1} = f(u_n)$ qui converge vers $\ell$, avec $f$ continue en $\ell$ : on passe à la limite dans la relation de récurrence, ce qui donne $\ell = f(\ell)$ (voir le chapitre sur la continuité).

# Exercices

### Exercice 1 · ★☆☆☆☆

Démontrer par récurrence que pour tout entier $n \geq 0$, $\;2^n \geq n + 1$.

<details><summary>Corrigé</summary>

- *Initialisation :* $2^0 = 1$ et $0 + 1 = 1$ : on a bien $1 \geq 1$.
- *Hérédité :* supposons $2^n \geq n + 1$. Alors $2^{n+1} = 2 \times 2^n \geq 2(n+1) = 2n + 2 \geq n + 2$, car $n \geq 0$. Donc $2^{n+1} \geq (n+1) + 1$.
- *Conclusion :* pour tout $n \geq 0$, $2^n \geq n + 1$.

</details>

### Exercice 2 · ★★☆☆☆

Déterminer la limite de chaque suite.

- a) $u_n = 3n^2 - 5n + 1$
- b) $v_n = \dfrac{2n + 1}{n + 3}$
- c) $w_n = 0{,}8^n + 4$
- d) $t_n = \dfrac{4}{\sqrt{n}} - 7$

<details><summary>Corrigé</summary>

a) Forme « $\infty - \infty$ ». On factorise : $u_n = n^2\left(3 - \dfrac{5}{n} + \dfrac{1}{n^2}\right)$. La parenthèse tend vers $3$ et $n^2 \to +\infty$, donc $\lim u_n = +\infty$.

b) $v_n = \dfrac{2 + \frac{1}{n}}{1 + \frac{3}{n}}$, donc $\lim v_n = 2$.

c) $-1 < 0{,}8 < 1$ donc $\lim 0{,}8^n = 0$ et $\lim w_n = 4$.

d) $\lim \sqrt{n} = +\infty$ donc $\lim \dfrac{4}{\sqrt{n}} = 0$ et $\lim t_n = -7$.

</details>

### Exercice 3 · ★★☆☆☆

Pour $n \geq 1$, on pose $u_n = \dfrac{n + \sin n}{n}$. Montrer que $(u_n)$ converge et donner sa limite.

<details><summary>Corrigé</summary>

Pour tout $n$, $-1 \leq \sin n \leq 1$, donc $n - 1 \leq n + \sin n \leq n + 1$, et en divisant par $n > 0$ :

$$1 - \frac{1}{n} \leq u_n \leq 1 + \frac{1}{n}.$$

Les deux suites encadrantes tendent vers $1$. D'après le théorème des gendarmes, $(u_n)$ converge vers $1$.

</details>

### Exercice 4 · ★★★☆☆

Soit $(u_n)$ définie par $u_0 = 10$ et $u_{n+1} = 0{,}5\,u_n + 3$. On pose $v_n = u_n - 6$.

1. Montrer que $(v_n)$ est géométrique.
2. En déduire $u_n$ en fonction de $n$, puis la limite de $(u_n)$.

<details><summary>Corrigé</summary>

1. $v_{n+1} = u_{n+1} - 6 = 0{,}5\,u_n + 3 - 6 = 0{,}5\,u_n - 3 = 0{,}5\,(u_n - 6) = 0{,}5\,v_n$. La suite $(v_n)$ est géométrique de raison $0{,}5$ et de premier terme $v_0 = 10 - 6 = 4$.
2. $v_n = 4 \times 0{,}5^n$, donc $u_n = 6 + 4 \times 0{,}5^n$. Comme $-1 < 0{,}5 < 1$, $\lim 0{,}5^n = 0$, donc $\lim u_n = 6$.

</details>

### Exercice 5 · ★★★☆☆

Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \sqrt{u_n + 2}$.

1. Démontrer par récurrence que pour tout $n$ : $\;0 \leq u_n \leq u_{n+1} \leq 2$.
2. En déduire que $(u_n)$ converge, puis déterminer sa limite.

<details><summary>Corrigé</summary>

1. On note $f(x) = \sqrt{x + 2}$, croissante sur $[-2\,;+\infty[$.
   - *Initialisation :* $u_0 = 1$ et $u_1 = \sqrt{3} \approx 1{,}73$, donc $0 \leq u_0 \leq u_1 \leq 2$.
   - *Hérédité :* si $0 \leq u_n \leq u_{n+1} \leq 2$, comme $f$ est croissante, $f(0) \leq f(u_n) \leq f(u_{n+1}) \leq f(2)$, c'est-à-dire $\sqrt{2} \leq u_{n+1} \leq u_{n+2} \leq 2$. A fortiori $0 \leq u_{n+1} \leq u_{n+2} \leq 2$.
   - *Conclusion :* la propriété est vraie pour tout $n$.
2. $(u_n)$ est croissante et majorée par 2 : elle converge vers un réel $\ell$ avec $0 \leq \ell \leq 2$. La fonction $f$ est continue, donc $\ell = \sqrt{\ell + 2}$, d'où $\ell^2 = \ell + 2$, soit $\ell^2 - \ell - 2 = 0$. Les solutions sont $-1$ et $2$ ; comme $\ell \geq 0$, $\ell = 2$.

</details>

### Exercice 6 · ★★★★☆

Une plateforme compte 2 000 abonnés au départ. Chaque mois, 10 % des abonnés se désabonnent et 300 nouveaux s'abonnent. On note $u_n$ le nombre d'abonnés après $n$ mois.

1. Justifier que $u_{n+1} = 0{,}9\,u_n + 300$.
2. On pose $v_n = u_n - 3000$. Montrer que $(v_n)$ est géométrique et exprimer $u_n$ en fonction de $n$.
3. Quelle est la limite de $(u_n)$ ? Interpréter.
4. À partir de quel mois le nombre d'abonnés dépasse-t-il 2 900 ? Écrire un algorithme en Python qui répond à cette question.

<details><summary>Corrigé</summary>

1. Il reste 90 % des abonnés, soit $0{,}9\,u_n$, auxquels s'ajoutent 300 nouveaux.
2. $v_{n+1} = 0{,}9\,u_n + 300 - 3000 = 0{,}9\,u_n - 2700 = 0{,}9\,(u_n - 3000) = 0{,}9\,v_n$. Géométrique de raison $0{,}9$, avec $v_0 = -1000$. Donc $u_n = 3000 - 1000 \times 0{,}9^n$.
3. $\lim 0{,}9^n = 0$, donc $\lim u_n = 3000$ : à long terme, le nombre d'abonnés se stabilise autour de 3 000.
4. $u_n > 2900 \iff 1000 \times 0{,}9^n < 100 \iff 0{,}9^n < 0{,}1 \iff n \ln(0{,}9) < \ln(0{,}1) \iff n > \dfrac{\ln(0{,}1)}{\ln(0{,}9)} \approx 21{,}85$ (on change le sens car $\ln(0{,}9) < 0$). C'est donc à partir du **22e mois**.

```python
u = 2000
n = 0
while u <= 2900:
    u = 0.9 * u + 300
    n = n + 1
print(n)   # affiche 22
```

</details>

### Exercice 7 · ★★★★☆

*Démonstration du cours.* Soit $a > 0$.

1. Démontrer par récurrence que pour tout entier $n \geq 0$ : $\;(1 + a)^n \geq 1 + na$ (inégalité de Bernoulli).
2. En déduire que si $q > 1$, alors $\lim q^n = +\infty$.

<details><summary>Corrigé</summary>

1. - *Initialisation :* $(1+a)^0 = 1$ et $1 + 0 \times a = 1$.
   - *Hérédité :* supposons $(1+a)^n \geq 1 + na$. Comme $1 + a > 0$, on multiplie : $(1+a)^{n+1} \geq (1 + na)(1 + a) = 1 + (n+1)a + na^2 \geq 1 + (n+1)a$, car $na^2 \geq 0$.
   - *Conclusion :* l'inégalité est vraie pour tout $n \geq 0$.
2. On pose $a = q - 1 > 0$. Alors $q^n = (1+a)^n \geq 1 + na$. Or $\lim (1 + na) = +\infty$ car $a > 0$. Par comparaison, $\lim q^n = +\infty$.

</details>

### Exercice 8 · ★★★★★

Soit $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = \dfrac{2u_n + 3}{u_n + 4}$.

1. Montrer par récurrence que pour tout $n$, $u_n \geq 0$ (la suite est donc bien définie).
2. On pose $v_n = \dfrac{u_n - 1}{u_n + 3}$. Montrer que $(v_n)$ est géométrique de raison $\dfrac{1}{5}$.
3. En déduire l'expression de $u_n$ en fonction de $n$, puis la limite de $(u_n)$.

<details><summary>Corrigé</summary>

1. $u_0 = 0 \geq 0$. Si $u_n \geq 0$, alors $2u_n + 3 > 0$ et $u_n + 4 > 0$, donc $u_{n+1} > 0$. Conclusion : $u_n \geq 0$ pour tout $n$, et $u_n + 4 \neq 0$.
2. On calcule $u_{n+1} - 1 = \dfrac{2u_n + 3 - u_n - 4}{u_n + 4} = \dfrac{u_n - 1}{u_n + 4}$ et $u_{n+1} + 3 = \dfrac{2u_n + 3 + 3u_n + 12}{u_n + 4} = \dfrac{5(u_n + 3)}{u_n + 4}$. Donc
$$v_{n+1} = \frac{u_n - 1}{5(u_n + 3)} = \frac{1}{5}\,v_n.$$
Premier terme : $v_0 = \dfrac{0 - 1}{0 + 3} = -\dfrac{1}{3}$.
3. $v_n = -\dfrac{1}{3}\left(\dfrac{1}{5}\right)^n$. De $v_n(u_n + 3) = u_n - 1$, on tire $u_n(1 - v_n) = 1 + 3v_n$, donc
$$u_n = \frac{1 + 3v_n}{1 - v_n}.$$
Comme $\lim v_n = 0$, on obtient $\lim u_n = \dfrac{1 + 0}{1 - 0} = 1$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\lim\limits_{n \to +\infty} 0{,}5^n$ <details><summary>Réponse</summary>$0$</details>
2. $\lim 1{,}01^n$ <details><summary>Réponse</summary>$+\infty$</details>
3. $\lim (-2)^n$ <details><summary>Réponse</summary>Pas de limite (les termes changent de signe et grandissent en valeur absolue).</details>
4. $\lim \left(3 - \dfrac{2}{n}\right)$ <details><summary>Réponse</summary>$3$</details>
5. $\lim (n^2 - n)$ <details><summary>Réponse</summary>$+\infty$ (factoriser par $n^2$)</details>
6. $\lim \dfrac{n + 1}{2n}$ <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
7. $\lim (-0{,}9)^n$ <details><summary>Réponse</summary>$0$ car $-1 < -0{,}9 < 1$</details>
8. $\lim 5 \times 1{,}2^n$ <details><summary>Réponse</summary>$+\infty$</details>
9. $\lim \dfrac{1}{\sqrt{n}}$ <details><summary>Réponse</summary>$0$</details>
10. $\lim \dfrac{n^2 + 1}{n^3}$ <details><summary>Réponse</summary>$0$ (c'est $\dfrac{1}{n} + \dfrac{1}{n^3}$)</details>
11. $\lim \mathrm{e}^{-n}$ <details><summary>Réponse</summary>$0$ (c'est $\left(\frac{1}{\mathrm{e}}\right)^n$ avec $0 < \frac{1}{\mathrm{e}} < 1$)</details>
12. $u_0 = 3$, $q = 2$ : $u_5 = ?$ <details><summary>Réponse</summary>$3 \times 2^5 = 96$</details>
13. $1 + 2 + \dots + 100 = ?$ <details><summary>Réponse</summary>$\dfrac{100 \times 101}{2} = 5050$</details>
14. $1 + 2 + 4 + \dots + 2^{9} = ?$ <details><summary>Réponse</summary>$\dfrac{1 - 2^{10}}{1 - 2} = 1023$</details>
15. Une suite décroissante et minorée par 0 est-elle forcément convergente ? <details><summary>Réponse</summary>Oui (théorème de convergence monotone), vers une limite $\ell \geq 0$.</details>
16. Une suite croissante tend-elle forcément vers $+\infty$ ? <details><summary>Réponse</summary>Non : si elle est majorée, elle converge (ex. $1 - \frac{1}{n}$).</details>

# Fiches méthodes

## Démontrer une propriété par récurrence

1. Écrire clairement la propriété $P(n)$.
2. **Initialisation** : vérifier $P(n_0)$ par un calcul direct.
3. **Hérédité** : écrire « Supposons $P(n)$ vraie pour un entier $n \geq n_0$ » puis partir de $u_{n+1}$ (ou du membre de gauche au rang $n+1$) et **faire apparaître** l'hypothèse de récurrence.
4. **Conclure** : « Par récurrence, $P(n)$ est vraie pour tout $n \geq n_0$ ».

*Piège :* ne jamais supposer $P(n+1)$ ; c'est ce qu'il faut démontrer.

## Étudier le sens de variation d'une suite

- **Signe de $u_{n+1} - u_n$** : positif → croissante ; négatif → décroissante.
- **Quotient $\dfrac{u_{n+1}}{u_n}$** (si $u_n > 0$) : $\geq 1$ → croissante ; $\leq 1$ → décroissante.
- **Si $u_n = f(n)$** : étudier les variations de $f$ sur $[0\,;+\infty[$.
- **Si $u_{n+1} = f(u_n)$** : raisonner par récurrence, en montrant $u_n \leq u_{n+1}$ et en utilisant que $f$ est croissante.

## Lever une forme indéterminée

- **Polynôme en $n$** : factoriser par le terme de plus haut degré.
- **Quotient de polynômes** : factoriser numérateur et dénominateur par leur terme de plus haut degré, puis simplifier.
- **Avec des racines carrées** ($\sqrt{n+1} - \sqrt{n}$) : multiplier par la quantité conjuguée.
- **Avec des puissances** ($3^n - 2^n$) : factoriser par la puissance de plus grande base, ici $3^n\left(1 - \left(\frac{2}{3}\right)^n\right)$.

## Utiliser un théorème de comparaison

1. Repérer une partie **bornée** de l'expression ($\sin n$, $\cos n$, $(-1)^n$…).
2. L'encadrer : par exemple $-1 \leq \sin n \leq 1$.
3. En déduire un encadrement (ou une minoration) de $u_n$ par des suites dont on connaît la limite.
4. Conclure par les **gendarmes** (même limite finie des deux côtés) ou par **comparaison** (minoration par une suite qui tend vers $+\infty$).

## Montrer qu'une suite converge et trouver sa limite

1. Montrer (souvent par récurrence) que la suite est **monotone** et **bornée** du bon côté : croissante majorée, ou décroissante minorée.
2. Conclure qu'elle **converge** vers un réel $\ell$ (théorème de convergence monotone).
3. Si $u_{n+1} = f(u_n)$ avec $f$ continue : résoudre $\ell = f(\ell)$ et garder la solution compatible avec les bornes.
4. Autre voie : introduire une **suite auxiliaire** géométrique ($v_n = u_n - \ell$ ou une fraction) pour obtenir $u_n$ en fonction de $n$.
