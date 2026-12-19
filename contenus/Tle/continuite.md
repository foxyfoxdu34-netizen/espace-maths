# Cours

## 1. Continuité en un point, sur un intervalle

**Définition.** $f$ est **continue en $a$** si $\lim\limits_{x \to a} f(x) = f(a)$. Elle est **continue sur un intervalle $I$** si elle est continue en tout point de $I$.

Graphiquement : la courbe se trace **sans lever le crayon**.

**À savoir :**
- Les fonctions de référence (polynômes, $\sqrt{\phantom{x}}$, $\exp$, $\ln$, $\sin$, $\cos$, fractions rationnelles) sont continues sur chaque intervalle de leur ensemble de définition.
- Sommes, produits, quotients et composées de fonctions continues sont continues (là où elles sont définies).
- **Toute fonction dérivable sur $I$ est continue sur $I$.** (La réciproque est fausse : $x \mapsto |x|$ est continue en $0$ mais pas dérivable en $0$.)

> **Exemple.** La fonction partie entière $x \mapsto \lfloor x \rfloor$ n'est pas continue en $1$ : à gauche de $1$ elle vaut $0$, en $1$ elle vaut $1$. Sa courbe « saute ».

> **Exemple.** $f(x) = x^2$ si $x \leq 1$ et $f(x) = 2x + k$ si $x > 1$. $f$ est continue en $1$ si la limite à droite $2 + k$ est égale à $f(1) = 1$, donc pour $k = -1$.

## 2. Image d'une suite convergente

**Théorème.** Si $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $\big(f(u_n)\big)$ converge vers $f(\ell)$.

**Conséquence (théorème du point fixe).** Si $u_{n+1} = f(u_n)$, si $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $\ell = f(\ell)$.

> **Exemple.** $u_0 = 0$, $u_{n+1} = \dfrac{1}{2}u_n + 1$. Si $(u_n)$ converge vers $\ell$, alors $\ell = \dfrac{1}{2}\ell + 1$, donc $\ell = 2$.

## 3. Théorème des valeurs intermédiaires (TVI)

**Théorème.** Si $f$ est **continue** sur $[a\,;b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet **au moins une** solution dans $[a\,;b]$.

> **Exemple.** $f(x) = x^3 + x - 1$ est continue sur $[0\,;1]$, $f(0) = -1$ et $f(1) = 1$. Comme $0$ est compris entre $-1$ et $1$, l'équation $f(x) = 0$ a au moins une solution dans $[0\,;1]$.

## 4. Cas des fonctions strictement monotones

**Corollaire.** Si $f$ est **continue et strictement monotone** sur $[a\,;b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une **unique** solution dans $[a\,;b]$.

Ce résultat s'étend aux intervalles ouverts ou infinis en remplaçant $f(a)$ et $f(b)$ par les limites aux bornes.

> **Exemple.** Avec $f(x) = x^3 + x - 1$ : $f'(x) = 3x^2 + 1 > 0$, donc $f$ est strictement croissante sur $\mathbb{R}$. De plus $\lim\limits_{-\infty} f = -\infty$ et $\lim\limits_{+\infty} f = +\infty$. L'équation $f(x) = 0$ a donc une **unique** solution $\alpha$ sur $\mathbb{R}$, et $\alpha \in [0\,;1]$.

## 5. Encadrer une solution : la dichotomie

Pour approcher $\alpha$, on coupe l'intervalle en deux et on garde la moitié où $f$ change de signe.

> **Exemple.** $f(0{,}5) = -0{,}375 < 0$ et $f(1) = 1 > 0$, donc $\alpha \in [0{,}5\,;1]$. $f(0{,}75) \approx 0{,}17 > 0$ donc $\alpha \in [0{,}5\,;0{,}75]$. En continuant : $\alpha \approx 0{,}682$.

```python
def dichotomie(f, a, b, precision):
    while b - a > precision:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return a, b

print(dichotomie(lambda x: x**3 + x - 1, 0, 1, 0.001))
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Soit $f$ définie sur $\mathbb{R}$ par $f(x) = 3x - 1$ si $x < 2$ et $f(x) = x^2 + 1$ si $x \geq 2$. $f$ est-elle continue en $2$ ?

<details><summary>Corrigé</summary>

À gauche de $2$ : $\lim\limits_{x \to 2^-} (3x - 1) = 5$. À droite et en $2$ : $f(2) = 2^2 + 1 = 5$ et $\lim\limits_{x \to 2^+} (x^2 + 1) = 5$. Les trois valeurs sont égales : $f$ est continue en $2$.

</details>

### Exercice 2 · ★★☆☆☆

Montrer que l'équation $x^3 - 3x + 1 = 0$ admet au moins une solution dans $[0\,;1]$.

<details><summary>Corrigé</summary>

$f(x) = x^3 - 3x + 1$ est un polynôme, donc continue sur $[0\,;1]$. $f(0) = 1 > 0$ et $f(1) = -1 < 0$. Comme $0$ est compris entre $f(0)$ et $f(1)$, d'après le TVI l'équation $f(x) = 0$ a au moins une solution dans $[0\,;1]$.

</details>

### Exercice 3 · ★★★☆☆

Soit $g(x) = \mathrm{e}^x + x$ sur $\mathbb{R}$.

1. Étudier les variations de $g$ et ses limites en $\pm\infty$.
2. Montrer que l'équation $g(x) = 0$ admet une unique solution $\alpha$ sur $\mathbb{R}$.
3. Donner un encadrement de $\alpha$ d'amplitude $0{,}1$.
4. En déduire le signe de $g(x)$ selon les valeurs de $x$.

<details><summary>Corrigé</summary>

1. $g'(x) = \mathrm{e}^x + 1 > 0$ : $g$ est strictement croissante. $\lim\limits_{-\infty} g = -\infty$ (car $\mathrm{e}^x \to 0$ et $x \to -\infty$) et $\lim\limits_{+\infty} g = +\infty$.
2. $g$ est continue, strictement croissante, et $0$ est compris entre $-\infty$ et $+\infty$ : par le corollaire du TVI, il existe une unique solution $\alpha$.
3. $g(-0{,}6) \approx -0{,}05 < 0$ et $g(-0{,}5) \approx 0{,}11 > 0$ donc $-0{,}6 < \alpha < -0{,}5$.
4. $g$ étant croissante : $g(x) < 0$ si $x < \alpha$, $g(\alpha) = 0$, $g(x) > 0$ si $x > \alpha$.

</details>

### Exercice 4 · ★★★☆☆

Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \sqrt{3u_n + 4}$. On admet que $(u_n)$ converge vers un réel $\ell \geq 0$. Déterminer $\ell$.

<details><summary>Corrigé</summary>

$f(x) = \sqrt{3x + 4}$ est continue sur $\left[-\frac{4}{3}\,;+\infty\right[$, donc en $\ell$. Par le théorème du point fixe, $\ell = \sqrt{3\ell + 4}$, d'où $\ell^2 = 3\ell + 4$, soit $\ell^2 - 3\ell - 4 = 0$, c'est-à-dire $(\ell - 4)(\ell + 1) = 0$. Comme $\ell \geq 0$, $\ell = 4$.

</details>

### Exercice 5 · ★★★★☆

Soit $f(x) = x^3 - 3x$ sur $\mathbb{R}$.

1. Dresser le tableau de variations de $f$ (avec les limites).
2. Combien l'équation $f(x) = 1$ a-t-elle de solutions ? Justifier.

<details><summary>Corrigé</summary>

1. $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. $f$ est croissante sur $]-\infty\,;-1]$, décroissante sur $[-1\,;1]$, croissante sur $[1\,;+\infty[$. $f(-1) = 2$, $f(1) = -2$, $\lim\limits_{-\infty} f = -\infty$, $\lim\limits_{+\infty} f = +\infty$.
2. On applique le corollaire du TVI sur chaque intervalle de monotonie :
   - sur $]-\infty\,;-1]$, $f$ croît de $-\infty$ à $2$ et $1 \in\, ]-\infty\,;2]$ : une solution ;
   - sur $[-1\,;1]$, $f$ décroît de $2$ à $-2$ et $1 \in [-2\,;2]$ : une solution ;
   - sur $[1\,;+\infty[$, $f$ croît de $-2$ à $+\infty$ : une solution.

   L'équation a donc **trois** solutions.

</details>

### Exercice 6 · ★★★★★

Soit $f(x) = \dfrac{1}{2}\left(x + \dfrac{2}{x}\right)$ sur $]0\,;+\infty[$ et $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = f(u_n)$ (méthode de Héron).

1. Montrer que $f$ est croissante sur $[\sqrt{2}\,;+\infty[$ et que $f(\sqrt{2}) = \sqrt{2}$.
2. Démontrer par récurrence que pour tout $n$ : $\sqrt{2} \leq u_{n+1} \leq u_n \leq 2$.
3. En déduire que $(u_n)$ converge et déterminer sa limite.
4. Calculer $u_1$, $u_2$, $u_3$. Que remarquez-vous ?

<details><summary>Corrigé</summary>

1. $f'(x) = \dfrac{1}{2}\left(1 - \dfrac{2}{x^2}\right) = \dfrac{x^2 - 2}{2x^2} \geq 0$ pour $x \geq \sqrt{2}$. Et $f(\sqrt{2}) = \dfrac{1}{2}\left(\sqrt{2} + \dfrac{2}{\sqrt{2}}\right) = \dfrac{1}{2}(2\sqrt{2}) = \sqrt{2}$.
2. *Initialisation :* $u_0 = 2$, $u_1 = \dfrac{1}{2}(2 + 1) = 1{,}5$ et $\sqrt{2} \approx 1{,}414$ : on a bien $\sqrt{2} \leq 1{,}5 \leq 2 \leq 2$.
   *Hérédité :* si $\sqrt{2} \leq u_{n+1} \leq u_n \leq 2$, comme $f$ est croissante sur $[\sqrt{2}\,;+\infty[$ : $f(\sqrt{2}) \leq f(u_{n+1}) \leq f(u_n) \leq f(2)$, soit $\sqrt{2} \leq u_{n+2} \leq u_{n+1} \leq 1{,}5 \leq 2$.
3. $(u_n)$ est décroissante et minorée par $\sqrt{2}$ : elle converge vers $\ell \geq \sqrt{2}$. $f$ est continue en $\ell$, donc $\ell = \dfrac{1}{2}\left(\ell + \dfrac{2}{\ell}\right)$, soit $\ell = \dfrac{2}{\ell}$, $\ell^2 = 2$, d'où $\ell = \sqrt{2}$.
4. $u_1 = 1{,}5$ ; $u_2 = \dfrac{1}{2}\left(1{,}5 + \dfrac{2}{1{,}5}\right) = \dfrac{17}{12} \approx 1{,}41667$ ; $u_3 = \dfrac{577}{408} \approx 1{,}414216$. Or $\sqrt{2} \approx 1{,}414214$ : la convergence est très rapide (le nombre de décimales exactes double environ à chaque étape).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Une fonction dérivable sur $I$ est-elle continue sur $I$ ? <details><summary>Réponse</summary>Oui.</details>
2. Une fonction continue est-elle forcément dérivable ? <details><summary>Réponse</summary>Non (ex. $|x|$ en $0$).</details>
3. $f$ continue sur $[1\,;3]$, $f(1) = -2$, $f(3) = 5$ : $f(x) = 0$ a-t-elle une solution dans $[1\,;3]$ ? <details><summary>Réponse</summary>Oui, au moins une (TVI).</details>
4. Que faut-il en plus pour avoir l'unicité ? <details><summary>Réponse</summary>Que $f$ soit strictement monotone sur $[1\,;3]$.</details>
5. $u_{n+1} = \dfrac{u_n}{3} + 4$ converge vers $\ell$ : $\ell = ?$ <details><summary>Réponse</summary>$\ell = \frac{\ell}{3} + 4$, donc $\ell = 6$.</details>
6. Si $u_n \to 2$, vers quoi tend $\mathrm{e}^{u_n}$ ? <details><summary>Réponse</summary>$\mathrm{e}^2$ (continuité de $\exp$).</details>
7. $f(0) = 3$ et $f(2) = 7$, $f$ continue : $f(x) = 10$ a-t-elle forcément une solution dans $[0\,;2]$ ? <details><summary>Réponse</summary>Non, $10$ n'est pas entre $3$ et $7$ (on ne peut pas conclure).</details>
8. Dichotomie sur $[0\,;1]$ : longueur de l'intervalle après 10 étapes ? <details><summary>Réponse</summary>$\dfrac{1}{2^{10}} = \dfrac{1}{1024} \approx 0{,}001$</details>
9. La partie entière est-elle continue en $2{,}5$ ? <details><summary>Réponse</summary>Oui (elle est constante égale à $2$ autour de $2{,}5$).</details>
10. $x \mapsto \dfrac{1}{x}$ est-elle continue sur $\mathbb{R}^*$ ? <details><summary>Réponse</summary>Oui, sur chacun des intervalles $]-\infty\,;0[$ et $]0\,;+\infty[$.</details>

# Fiches méthodes

## Prouver qu'une équation $f(x) = k$ a une unique solution

1. Étudier les **variations** de $f$ et calculer les valeurs (ou limites) aux bornes.
2. Sur l'intervalle choisi, vérifier les trois hypothèses : $f$ **continue**, $f$ **strictement monotone**, $k$ **compris** entre les valeurs aux bornes.
3. Conclure en citant le **corollaire du théorème des valeurs intermédiaires**.
4. Si on cherche le nombre total de solutions sur $\mathbb{R}$, appliquer le raisonnement sur **chaque** intervalle de monotonie.

## Encadrer une solution $\alpha$

- À la calculatrice : tableau de valeurs avec un pas de $0{,}1$, puis $0{,}01$, en repérant le changement de signe de $f(x) - k$.
- Par **dichotomie** : à chaque étape, l'amplitude est divisée par $2$.
- Rédaction : « $f(-0{,}6) < 0$ et $f(-0{,}5) > 0$, donc $-0{,}6 < \alpha < -0{,}5$ ».

## Utiliser $\alpha$ pour étudier un signe

Si $f$ est strictement croissante et $f(\alpha) = 0$ : $f(x) < 0$ pour $x < \alpha$, $f(x) > 0$ pour $x > \alpha$. Ce signe sert souvent ensuite comme **signe d'une dérivée**.

## Trouver la limite d'une suite $u_{n+1} = f(u_n)$

1. Prouver que $(u_n)$ **converge** (monotone et bornée, souvent par récurrence).
2. Vérifier que $f$ est **continue** en la limite $\ell$.
3. Résoudre $f(\ell) = \ell$ et choisir la solution compatible avec les bornes.
