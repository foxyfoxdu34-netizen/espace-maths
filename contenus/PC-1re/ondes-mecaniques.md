# Cours

## 1. Onde mécanique progressive

Une **onde mécanique progressive** est la propagation d'une **perturbation** dans un **milieu matériel**, **sans transport de matière** mais avec **transport d'énergie**.

- Exemples : la houle à la surface de la mer, une onde le long d'une corde ou d'un ressort, une onde sonore dans l'air, une onde sismique dans le sol.
- **Modèle qualitatif** : chaque portion du milieu, mise en mouvement, entraîne la portion voisine (liaisons élastiques, chocs entre molécules). La perturbation se transmet de proche en proche, puis chaque point revient à sa position d'équilibre.
- Une onde mécanique **ne se propage pas dans le vide** (pas de matière à perturber).

Grandeurs physiques associées : le déplacement d'un point du milieu (corde, surface de l'eau), la **pression** (onde sonore), l'**amplitude** de la perturbation, sa **durée**, sa **célérité**.

> **Exemple.** Un bouchon posé sur l'eau monte puis redescend au passage d'une vague, mais ne se déplace pas avec elle : la matière n'est pas transportée, l'énergie l'est.

## 2. Célérité et retard

La **célérité** $v$ d'une onde est la vitesse de propagation de la perturbation :

$$v = \frac{d}{\Delta t}$$

avec $d$ la distance parcourue (en m) pendant la durée $\Delta t$ (en s).

Un point $M$ situé à la distance $d$ de la source reproduit le mouvement de la source avec un **retard** $\tau = \dfrac{d}{v}$.

La célérité **dépend du milieu** (nature, température, tension d'une corde…) mais pas de la forme ni de l'amplitude de la perturbation. Ordres de grandeur pour le son : $340\ \mathrm{m\cdot s^{-1}}$ dans l'air à $20\ \mathrm{^\circ C}$, $1500\ \mathrm{m\cdot s^{-1}}$ dans l'eau, environ $5000\ \mathrm{m\cdot s^{-1}}$ dans l'acier.

> **Exemple.** On entend le tonnerre $3{,}0\ \mathrm{s}$ après avoir vu l'éclair (la lumière arrive quasi instantanément). L'orage est à $d = v\,\Delta t = 340 \times 3{,}0 \approx 1{,}0 \times 10^3\ \mathrm{m}$.

**Localiser une source** : si deux ondes de célérités $v_1 > v_2$ partent en même temps de la source (ondes sismiques P et S), l'écart entre leurs dates d'arrivée vaut $\Delta t = \dfrac{d}{v_2} - \dfrac{d}{v_1}$, ce qui donne $d$.

## 3. Ondes périodiques

Une onde est **périodique** si la perturbation se répète identique à elle-même à intervalles de temps réguliers.

- La **période** $T$ (en s) est la plus petite durée au bout de laquelle un point du milieu retrouve le même état de vibration.
- La **fréquence** $f = \dfrac{1}{T}$ (en Hz) est le nombre de périodes par seconde.

Une onde **sinusoïdale** est une onde périodique dont la perturbation en un point est une fonction sinus (ou cosinus) du temps, par exemple $y(t) = A\cos\left(\dfrac{2\pi}{T}t\right)$, d'**amplitude** $A$.

## 4. Longueur d'onde et double périodicité

Une onde périodique possède une **double périodicité** :

- **périodicité temporelle** : en un point donné, le signal se répète toutes les périodes $T$ (représentation $y = f(t)$) ;
- **périodicité spatiale** : à un instant donné, l'aspect du milieu se répète tous les $\lambda$ (représentation $y = f(x)$).

La **longueur d'onde** $\lambda$ (en m) est la plus petite distance séparant deux points du milieu qui vibrent **en phase**. C'est aussi la distance parcourue par l'onde pendant une période :

$$\lambda = v\,T = \frac{v}{f}$$

La période (ou la fréquence) est imposée par la **source** ; la célérité dépend du **milieu** ; la longueur d'onde dépend donc **des deux**. Deux points distants de $\dfrac{\lambda}{2}$ vibrent en **opposition de phase**.

> **Exemple.** Un diapason émet un la à $440\ \mathrm{Hz}$ dans l'air : $\lambda = \dfrac{340}{440} \approx 0{,}77\ \mathrm{m}$. Dans l'eau, la même source donne $\lambda = \dfrac{1500}{440} \approx 3{,}4\ \mathrm{m}$.

## 5. Simuler une onde avec Python

Un point d'abscisse $x$ reproduit le mouvement de la source avec le retard $\dfrac{x}{v}$ : $y(x, t) = A\cos\left(\dfrac{2\pi}{T}\left(t - \dfrac{x}{v}\right)\right)$. On trace l'aspect de la corde à plusieurs instants pour visualiser la propagation.

```python
import numpy as np
import matplotlib.pyplot as plt

A, T, v = 0.02, 0.50, 2.0
x = np.linspace(0, 3, 300)
for t in [1.0, 1.1, 1.2]:
    y = A * np.cos(2 * np.pi / T * (t - x / v))
    y[x > v * t] = 0
    plt.plot(x, y, label="t = " + str(t) + " s")
plt.xlabel("x (m)")
plt.ylabel("y (m)")
plt.legend()
plt.show()
```

La ligne `y[x > v * t] = 0` traduit le fait que les points non encore atteints sont au repos. On observe un motif de période spatiale $\lambda = vT = 1{,}0\ \mathrm{m}$ qui se décale de $v \times 0{,}1 = 0{,}2\ \mathrm{m}$ entre deux tracés. Modifier $A$ change la hauteur des oscillations ; modifier $T$ change $\lambda$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Un sonar émet une salve d'ultrasons vers le fond marin et reçoit l'écho $0{,}40\ \mathrm{s}$ plus tard. La célérité des ultrasons dans l'eau de mer vaut $1500\ \mathrm{m\cdot s^{-1}}$. Calculer la profondeur.

<details><summary>Corrigé</summary>

L'onde fait l'aller-retour : $2d = v\,\Delta t$, donc $d = \dfrac{1500 \times 0{,}40}{2} = 300\ \mathrm{m}$.

</details>

### Exercice 2 · ★★☆☆☆

Une perturbation créée à l'extrémité $S$ d'une corde à la date $t = 0$ atteint le point $M$, situé à $2{,}4\ \mathrm{m}$ de $S$, à la date $0{,}60\ \mathrm{s}$.

1. Calculer la célérité de l'onde.
2. À quelle date atteint-elle le point $N$ situé à $3{,}6\ \mathrm{m}$ de $S$ ?
3. Le point $M$ se déplace-t-il vers $N$ ?

<details><summary>Corrigé</summary>

1. $v = \dfrac{d}{\Delta t} = \dfrac{2{,}4}{0{,}60} = 4{,}0\ \mathrm{m\cdot s^{-1}}$.

2. $t_N = \dfrac{3{,}6}{4{,}0} = 0{,}90\ \mathrm{s}$.

3. Non : $M$ se soulève puis revient à sa position d'équilibre. Seule la perturbation se propage, pas la matière.

</details>

### Exercice 3 · ★★☆☆☆

Au large, une houle a une période de $8{,}0\ \mathrm{s}$ et une longueur d'onde de $100\ \mathrm{m}$. Calculer sa fréquence et sa célérité.

<details><summary>Corrigé</summary>

$f = \dfrac{1}{T} = \dfrac{1}{8{,}0} \approx 0{,}13\ \mathrm{Hz}$ ; $v = \dfrac{\lambda}{T} = \dfrac{100}{8{,}0} \approx 13\ \mathrm{m\cdot s^{-1}}$ (soit $12{,}5\ \mathrm{m\cdot s^{-1}}$ avant arrondi).

</details>

### Exercice 4 · ★★★☆☆

Un émetteur d'ultrasons de fréquence $40{,}0\ \mathrm{kHz}$ alimente deux récepteurs dont les signaux sont visualisés sur un oscilloscope. Au départ, les deux récepteurs sont côte à côte et les signaux sont en phase. On éloigne l'un des récepteurs : les signaux se retrouvent en phase pour la dixième fois après un déplacement de $8{,}5\ \mathrm{cm}$.

1. Calculer la longueur d'onde. Pourquoi compter dix coïncidences plutôt qu'une ?
2. En déduire la célérité des ultrasons dans l'air.

<details><summary>Corrigé</summary>

1. Entre deux coïncidences successives, le récepteur s'est déplacé de $\lambda$ : $10\lambda = 8{,}5\ \mathrm{cm}$, donc $\lambda = 0{,}85\ \mathrm{cm} = 8{,}5 \times 10^{-3}\ \mathrm{m}$. Mesurer dix longueurs d'onde divise l'incertitude relative sur $\lambda$ par dix environ.

2. $v = \lambda f = 8{,}5 \times 10^{-3} \times 40{,}0 \times 10^3 = 340\ \mathrm{m\cdot s^{-1}}$.

</details>

### Exercice 5 · ★★★☆☆

Pour une onde sonore sinusoïdale, on dispose de deux représentations :

- l'enregistrement de la surpression en un point en fonction du temps montre $5$ périodes en $20{,}0\ \mathrm{ms}$ ;
- un « instantané » de la surpression le long de l'axe de propagation montre $3$ longueurs d'onde sur $4{,}08\ \mathrm{m}$.

1. Quelle représentation traduit la périodicité temporelle ? spatiale ?
2. Déterminer $T$, $f$, $\lambda$, puis la célérité.

<details><summary>Corrigé</summary>

1. La représentation en fonction du temps traduit la périodicité **temporelle** ; l'instantané le long de l'axe traduit la périodicité **spatiale**.

2. $T = \dfrac{20{,}0}{5} = 4{,}00\ \mathrm{ms}$, $f = \dfrac{1}{T} = 250\ \mathrm{Hz}$ ; $\lambda = \dfrac{4{,}08}{3} = 1{,}36\ \mathrm{m}$ ; $v = \dfrac{\lambda}{T} = \dfrac{1{,}36}{4{,}00 \times 10^{-3}} = 340\ \mathrm{m\cdot s^{-1}}$.

</details>

### Exercice 6 · ★★★★☆

Lors d'un séisme, deux types d'ondes partent simultanément du foyer : les ondes P ($v_P = 6{,}0\ \mathrm{km\cdot s^{-1}}$) et les ondes S ($v_S = 3{,}5\ \mathrm{km\cdot s^{-1}}$). Une station enregistre les ondes P à $10\ \mathrm{h}\ 00\ \mathrm{min}\ 35\ \mathrm{s}$ et les ondes S $25\ \mathrm{s}$ plus tard.

1. Montrer que la distance station-foyer vérifie $d = \dfrac{\Delta t}{\dfrac{1}{v_S} - \dfrac{1}{v_P}}$, et la calculer.
2. À quelle heure le séisme s'est-il produit ?
3. Combien de stations faut-il au minimum pour localiser l'épicentre à la surface de la Terre ?

<details><summary>Corrigé</summary>

1. $t_P = \dfrac{d}{v_P}$ et $t_S = \dfrac{d}{v_S}$ (dates comptées depuis le séisme), donc $\Delta t = t_S - t_P = d\left(\dfrac{1}{v_S} - \dfrac{1}{v_P}\right)$. Ainsi $d = \dfrac{25}{\dfrac{1}{3{,}5} - \dfrac{1}{6{,}0}} \approx 2{,}1 \times 10^2\ \mathrm{km}$ ($210\ \mathrm{km}$).

2. Durée de trajet des ondes P : $\dfrac{210}{6{,}0} = 35\ \mathrm{s}$. Le séisme a eu lieu à $10\ \mathrm{h}\ 00\ \mathrm{min}\ 00\ \mathrm{s}$.

3. Chaque station donne un cercle de rayon $d$ autour d'elle ; deux cercles se coupent en deux points, il faut donc **trois** stations pour lever l'ambiguïté.

</details>

### Exercice 7 · ★★★★★

Une corde est mise en vibration sinusoïdale par une source $S$ en $x = 0$, de période $T = 0{,}50\ \mathrm{s}$ et d'amplitude $2{,}0\ \mathrm{cm}$. L'onde se propage à $v = 2{,}0\ \mathrm{m\cdot s^{-1}}$. On utilise le programme Python de la partie 5 du cours.

1. Calculer la longueur d'onde.
2. Comparer les mouvements des points d'abscisses $x_1 = 0{,}50\ \mathrm{m}$, $x_2 = 1{,}0\ \mathrm{m}$ et $x_3 = 1{,}5\ \mathrm{m}$ avec celui de $S$ (une fois atteints par l'onde).
3. On double la fréquence de la source sans changer de corde. Que deviennent $v$ et $\lambda$ ? Quelle ligne du programme modifier ?
4. Écrire l'instruction qui calcule le retard du point d'abscisse $x_3$ et donner sa valeur.

<details><summary>Corrigé</summary>

1. $\lambda = vT = 2{,}0 \times 0{,}50 = 1{,}0\ \mathrm{m}$.

2. $x_1 = \dfrac{\lambda}{2}$ : $M_1$ vibre en **opposition de phase** avec $S$. $x_2 = \lambda$ : **en phase**. $x_3 = \dfrac{3\lambda}{2}$ : **opposition de phase**.

3. La célérité dépend du milieu (la corde) : $v$ reste $2{,}0\ \mathrm{m\cdot s^{-1}}$. La période est divisée par deux, donc $\lambda = vT$ aussi : $\lambda = 0{,}50\ \mathrm{m}$. Il faut modifier la ligne `A, T, v = 0.02, 0.50, 2.0` en `A, T, v = 0.02, 0.25, 2.0`.

4. `tau = 1.5 / v`, soit $\tau = \dfrac{1{,}5}{2{,}0} = 0{,}75\ \mathrm{s}$ ($1{,}5$ période, cohérent avec l'opposition de phase).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Une onde mécanique transporte-t-elle de la matière ? <details><summary>Réponse</summary>Non, elle transporte de l'énergie</details>
2. Une onde mécanique peut-elle se propager dans le vide ? <details><summary>Réponse</summary>Non, il faut un milieu matériel</details>
3. Expression de la célérité <details><summary>Réponse</summary>$v = d / \Delta t$</details>
4. Retard d'un point situé à la distance $d$ de la source <details><summary>Réponse</summary>$\tau = d / v$</details>
5. Célérité du son dans l'air <details><summary>Réponse</summary>Environ $340\ \mathrm{m\cdot s^{-1}}$</details>
6. Relation entre $f$ et $T$ <details><summary>Réponse</summary>$f = 1/T$</details>
7. Relation entre $\lambda$, $v$ et $T$ <details><summary>Réponse</summary>$\lambda = vT = v/f$</details>
8. De quoi dépend la célérité ? la période ? <details><summary>Réponse</summary>Du milieu ; de la source</details>
9. Deux points distants de $\lambda$ vibrent… <details><summary>Réponse</summary>en phase</details>
10. Deux points distants de $\lambda/2$ vibrent… <details><summary>Réponse</summary>en opposition de phase</details>
11. $v = 340\ \mathrm{m\cdot s^{-1}}$ et $f = 340\ \mathrm{Hz}$ : $\lambda$ ? <details><summary>Réponse</summary>$1{,}0\ \mathrm{m}$</details>
12. Représentation $y = f(x)$ à $t$ fixé : quelle périodicité ? <details><summary>Réponse</summary>Spatiale (lecture de $\lambda$)</details>
13. Écho reçu $2{,}0\ \mathrm{s}$ après un cri, distance de la paroi ? <details><summary>Réponse</summary>$340\ \mathrm{m}$ (aller-retour)</details>

# Fiches méthodes

## Exploiter un retard pour mesurer une distance

1. Identifier l'événement de départ et celui d'arrivée, et le trajet réellement parcouru (aller simple ou **aller-retour** pour un écho).
2. Écrire $d = v\,\Delta t$ (ou $2d = v\,\Delta t$ pour un écho), unités SI.
3. Si deux ondes de célérités différentes partent ensemble, écrire $\Delta t = \dfrac{d}{v_2} - \dfrac{d}{v_1}$ et isoler $d$.

**Exemple d'application.** Échographie : écho reçu $65\ \mathrm{\mu s}$ après l'émission, $v = 1540\ \mathrm{m\cdot s^{-1}}$ dans les tissus : $d = \dfrac{1540 \times 65 \times 10^{-6}}{2} \approx 5{,}0 \times 10^{-2}\ \mathrm{m}$, soit $5{,}0\ \mathrm{cm}$.

## Lire une représentation temporelle ou spatiale

1. Regarder l'axe des abscisses : **temps** → on lit une période $T$ ; **position** → on lit une longueur d'onde $\lambda$.
2. Mesurer **plusieurs** motifs consécutifs et diviser par leur nombre pour gagner en précision.
3. L'amplitude se lit sur l'axe des ordonnées (écart maximal à la position d'équilibre).
4. Combiner avec $\lambda = vT$ pour trouver la grandeur manquante.

**Exemple d'application.** Une vue d'une corde montre $4$ motifs sur $2{,}0\ \mathrm{m}$ et l'enregistrement d'un point montre $T = 0{,}25\ \mathrm{s}$ : $\lambda = 0{,}50\ \mathrm{m}$, $v = \dfrac{0{,}50}{0{,}25} = 2{,}0\ \mathrm{m\cdot s^{-1}}$.

## Mesurer une longueur d'onde avec deux récepteurs

1. Placer les deux récepteurs côte à côte : signaux en phase.
2. Éloigner un récepteur en comptant $n$ retours successifs à la situation « en phase ».
3. Mesurer le déplacement $D$ : $\lambda = \dfrac{D}{n}$.
4. Calculer $v = \lambda f$ avec la fréquence lue sur l'émetteur ou l'oscilloscope.

**Exemple d'application.** $n = 5$, $D = 4{,}3\ \mathrm{cm}$, $f = 40\ \mathrm{kHz}$ : $\lambda = 0{,}86\ \mathrm{cm}$ et $v = 8{,}6 \times 10^{-3} \times 40 \times 10^3 \approx 3{,}4 \times 10^2\ \mathrm{m\cdot s^{-1}}$.
