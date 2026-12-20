# Cours

## 1. Le phénomène d'interférences

Quand deux ondes de **même nature** se superposent en un point, leurs perturbations s'**additionnent**. On observe des **interférences** stables si les deux sources sont **cohérentes** : même fréquence et déphasage constant (en pratique, deux sources issues d'une même source primaire, ou deux haut-parleurs alimentés par le même générateur).

- **Interférences constructives** : les ondes arrivent **en phase**, l'amplitude résultante est **maximale**.
- **Interférences destructives** : les ondes arrivent **en opposition de phase**, l'amplitude résultante est **minimale** (nulle si les amplitudes sont égales).

Conséquences concrètes : franges à la surface de l'eau, irisations des bulles de savon et des ailes de papillon, casques à réduction active de bruit, couches antireflet.

## 2. Conditions d'interférences pour deux sources en phase

Deux sources ponctuelles $S_1$ et $S_2$ **en phase** émettent des ondes de longueur d'onde $\lambda$ dans un milieu homogène. En un point $M$, la **différence de marche** (ou de chemin) est :

$$\delta = S_2M - S_1M$$

L'onde issue de $S_2$ a un **retard** $\tau = \dfrac{\delta}{v}$ sur celle de $S_1$.

- **Constructives** si $\delta = k\lambda$ ($k$ entier relatif) : le retard est un nombre entier de périodes.
- **Destructives** si $\delta = \left(k + \dfrac{1}{2}\right)\lambda$ : le retard est un nombre demi-entier de périodes.

> **Exemple.** À la surface de l'eau, $f = 20\ \mathrm{Hz}$ et $v = 0{,}30\ \mathrm{m\cdot s^{-1}}$ : $\lambda = 1{,}5\ \mathrm{cm}$. Un point à $6{,}0\ \mathrm{cm}$ de $S_1$ et $8{,}25\ \mathrm{cm}$ de $S_2$ a $\delta = 2{,}25\ \mathrm{cm} = 1{,}5\,\lambda$ : interférences destructives, la surface y reste immobile.

## 3. Interférences lumineuses : trous (fentes) d'Young

Deux fentes fines parallèles séparées de $b$, éclairées par un laser, se comportent comme deux sources cohérentes en phase. Sur un écran à la distance $D \gg b$, on observe des **franges** alternativement brillantes et sombres, régulièrement espacées.

Pour un point d'abscisse $x$ sur l'écran, la différence de chemin optique (expression **linéarisée**, donnée) vaut :

$$\delta = \frac{b\,x}{D}$$

- Franges **brillantes** : $\delta = k\lambda \iff x_k = k\dfrac{\lambda D}{b}$.
- Franges **sombres** : $\delta = \left(k + \frac{1}{2}\right)\lambda$.

L'**interfrange** $i$ est la distance entre deux franges brillantes (ou sombres) consécutives :

$$i = x_{k+1} - x_k = \frac{\lambda D}{b}$$

> **Exemple.** $\lambda = 632{,}8\ \mathrm{nm}$, $b = 0{,}50\ \mathrm{mm}$, $D = 1{,}5\ \mathrm{m}$ : $i \approx 1{,}9\ \mathrm{mm}$.

**Mesure précise** : on mesure la longueur occupée par plusieurs interfranges (par exemple 10) et on divise.

## 4. Somme de deux signaux sinusoïdaux

Deux signaux $s_1(t) = A\cos(\omega t)$ et $s_2(t) = A\cos(\omega t + \varphi)$ de même fréquence ont pour somme un signal **de même fréquence** dont l'amplitude dépend du déphasage $\varphi$ : maximale ($2A$) si $\varphi = 0$ (en phase), nulle si $\varphi = \pi$ (opposition de phase).

# Exercices

### Exercice 1 · ★☆☆☆☆

Deux sources en phase émettent des ondes de longueur d'onde $\lambda = 2{,}0\ \mathrm{cm}$. Nature des interférences en un point où : a) $\delta = 6{,}0\ \mathrm{cm}$ ; b) $\delta = 5{,}0\ \mathrm{cm}$ ; c) $\delta = 0$.

<details><summary>Corrigé</summary>

a) $\delta = 3\lambda$ : constructives. b) $\delta = 2{,}5\lambda$ : destructives. c) $\delta = 0$ : constructives.

</details>

### Exercice 2 · ★★☆☆☆

Calculer l'interfrange pour $\lambda = 632{,}8\ \mathrm{nm}$, $b = 0{,}50\ \mathrm{mm}$ et $D = 1{,}5\ \mathrm{m}$. Comment varie-t-elle si on rapproche les fentes ?

<details><summary>Corrigé</summary>

$i = \dfrac{\lambda D}{b} = \dfrac{632{,}8 \times 10^{-9} \times 1{,}5}{0{,}50 \times 10^{-3}} \approx 1{,}9 \times 10^{-3}\ \mathrm{m}$. Si $b$ diminue, $i$ augmente : les franges s'écartent.

</details>

### Exercice 3 · ★★☆☆☆

Sur une cuve à ondes, $f = 20\ \mathrm{Hz}$ et $v = 0{,}30\ \mathrm{m\cdot s^{-1}}$. Un point $M$ est à $6{,}0\ \mathrm{cm}$ de $S_1$ et $9{,}0\ \mathrm{cm}$ de $S_2$ (sources en phase). Que se passe-t-il en $M$ ?

<details><summary>Corrigé</summary>

$\lambda = \dfrac{v}{f} = 1{,}5\ \mathrm{cm}$, $\delta = 3{,}0\ \mathrm{cm} = 2\lambda$ : interférences constructives, amplitude maximale.

</details>

### Exercice 4 · ★★★☆☆

À partir de $\delta = \dfrac{bx}{D}$, établir les positions des franges brillantes et l'expression de l'interfrange.

<details><summary>Corrigé</summary>

Frange brillante : $\delta = k\lambda \iff \dfrac{bx}{D} = k\lambda \iff x_k = \dfrac{k\lambda D}{b}$. Interfrange : $i = x_{k+1} - x_k = \dfrac{\lambda D}{b}$.

</details>

### Exercice 5 · ★★★☆☆

Avec des fentes d'Young séparées de $b = 0{,}30\ \mathrm{mm}$ et un écran à $D = 0{,}60\ \mathrm{m}$, on mesure $11{,}0\ \mathrm{mm}$ pour 10 interfranges. Calculer $\lambda$. Pourquoi mesurer 10 interfranges ?

<details><summary>Corrigé</summary>

$i = 1{,}10\ \mathrm{mm}$, $\lambda = \dfrac{ib}{D} = \dfrac{1{,}10 \times 10^{-3} \times 0{,}30 \times 10^{-3}}{0{,}60} = 5{,}5 \times 10^{-7}\ \mathrm{m} = 550\ \mathrm{nm}$ (vert). Mesurer plusieurs interfranges réduit l'incertitude relative.

</details>

### Exercice 6 · ★★★★☆

Deux haut-parleurs côte à côte, alimentés par le même générateur ($f = 1700\ \mathrm{Hz}$, $v = 340\ \mathrm{m\cdot s^{-1}}$), émettent en phase. Un micro est placé à égale distance des deux. On éloigne lentement l'un des haut-parleurs vers l'arrière.

1. Qu'enregistre le micro au départ ?
2. De quelle distance faut-il reculer le haut-parleur pour obtenir le premier minimum ? le maximum suivant ?

<details><summary>Corrigé</summary>

1. $\delta = 0$ : interférences constructives, signal d'amplitude maximale.

2. $\lambda = \dfrac{340}{1700} = 0{,}20\ \mathrm{m}$. Premier minimum pour $\delta = \dfrac{\lambda}{2} = 10\ \mathrm{cm}$ ; maximum suivant pour $\delta = \lambda = 20\ \mathrm{cm}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Condition d'interférences stables <details><summary>Réponse</summary>Sources cohérentes : même fréquence, déphasage constant</details>
2. Condition d'interférences constructives <details><summary>Réponse</summary>$\delta = k\lambda$</details>
3. Condition d'interférences destructives <details><summary>Réponse</summary>$\delta = (k + \frac{1}{2})\lambda$</details>
4. Expression de l'interfrange <details><summary>Réponse</summary>$i = \dfrac{\lambda D}{b}$</details>
5. Écran plus éloigné : l'interfrange… <details><summary>Réponse</summary>augmente</details>
6. $\lambda = 2\ \mathrm{cm}$, $\delta = 3\ \mathrm{cm}$ <details><summary>Réponse</summary>Destructives</details>
7. Amplitude de la somme de deux signaux en opposition de phase et de même amplitude <details><summary>Réponse</summary>Nulle</details>
8. Différence de marche aux fentes d'Young <details><summary>Réponse</summary>$\delta = \dfrac{bx}{D}$</details>
9. Un exemple d'application des interférences <details><summary>Réponse</summary>Casque antibruit, couche antireflet, irisations…</details>
10. Pourquoi deux lampes distinctes n'interfèrent-elles pas ? <details><summary>Réponse</summary>Elles ne sont pas cohérentes</details>

# Fiches méthodes

## Déterminer la nature des interférences en un point

1. Calculer $\lambda = \dfrac{v}{f}$.
2. Calculer la différence de marche $\delta = S_2M - S_1M$.
3. Calculer $\dfrac{\delta}{\lambda}$ : **entier** $\Rightarrow$ constructives ; **demi-entier** $\Rightarrow$ destructives ; sinon intermédiaire.

## Exploiter une figure d'interférences lumineuses

1. Mesurer la distance couvrant **plusieurs** interfranges et diviser pour obtenir $i$.
2. Appliquer $i = \dfrac{\lambda D}{b}$ pour l'inconnue.
3. Unités : tout en mètres ($\mathrm{mm} = 10^{-3}$, $\mathrm{\mu m} = 10^{-6}$, $\mathrm{nm} = 10^{-9}$).
4. Distinguer de la diffraction : franges **toutes de même largeur** (interférences) contre tache centrale **deux fois plus large** (diffraction).
