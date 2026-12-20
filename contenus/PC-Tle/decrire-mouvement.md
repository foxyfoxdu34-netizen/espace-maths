# Cours

## 1. Vecteur position, vitesse, accélération

On étudie le mouvement d'un point $M$ dans un **référentiel** muni d'un repère $(O\,;\vec{i},\vec{j},\vec{k})$.

- **Vecteur position** : $\overrightarrow{OM}(t) = x(t)\,\vec{i} + y(t)\,\vec{j} + z(t)\,\vec{k}$.
- **Vecteur vitesse** : dérivée du vecteur position par rapport au temps,
$$\vec{v}(t) = \frac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t} \qquad v_x = \frac{\mathrm{d}x}{\mathrm{d}t} = \dot{x},\ v_y = \dot{y},\ v_z = \dot{z}$$
Il est **tangent à la trajectoire**, dans le sens du mouvement. Unité : $\mathrm{m\cdot s^{-1}}$.
- **Vecteur accélération** : dérivée du vecteur vitesse par rapport au temps,
$$\vec{a}(t) = \frac{\mathrm{d}\vec{v}}{\mathrm{d}t} \qquad a_x = \frac{\mathrm{d}v_x}{\mathrm{d}t} = \ddot{x}, \ldots$$
Unité : $\mathrm{m\cdot s^{-2}}$.

> **Exemple.** $x(t) = 2t^2 + 1$ et $y(t) = 3t$ (SI) : $\vec{v} = (4t\ ;\ 3)$ et $\vec{a} = (4\ ;\ 0)$. À $t = 1\ \mathrm{s}$ : $v = \sqrt{4^2 + 3^2} = 5\ \mathrm{m\cdot s^{-1}}$.

**Attention :** dans la vie courante, « accélérer » veut dire aller plus vite. En physique, $\vec{a} \neq \vec{0}$ dès que le vecteur vitesse **change**, en norme **ou en direction** (un virage à vitesse constante est accéléré).

## 2. Approche expérimentale

À partir d'une chronophotographie ou d'une vidéo (positions $M_i$ séparées de $\tau$) :

$$\vec{v}_i \approx \frac{\overrightarrow{M_iM_{i+1}}}{\tau} \qquad \vec{a}_i \approx \frac{\vec{v}_{i+1} - \vec{v}_i}{\tau}$$

## 3. Mouvements rectilignes

- **Rectiligne uniforme** : $\vec{v}$ constant, $\vec{a} = \vec{0}$.
- **Rectiligne uniformément accéléré** : $\vec{a}$ constant, colinéaire à la trajectoire. Sur un axe $Ox$ :
$$a_x = a,\quad v_x(t) = at + v_0,\quad x(t) = \tfrac{1}{2}at^2 + v_0 t + x_0$$
(on obtient $v_x$ puis $x$ par **primitives** successives, les constantes étant fixées par les conditions initiales).
- Si $\vec{a}$ et $\vec{v}$ sont de **même sens**, le mouvement est accéléré ; de **sens contraires**, il est ralenti (décéléré). La coordonnée $a_x$ est **algébrique**.

## 4. Mouvement circulaire et repère de Frenet

Pour un mouvement circulaire de rayon $R$, on utilise le **repère de Frenet** $(M\,;\vec{u}_t,\vec{u}_n)$ : $\vec{u}_t$ tangent à la trajectoire dans le sens du mouvement, $\vec{u}_n$ dirigé **vers le centre**.

$$\vec{v} = v\,\vec{u}_t \qquad \vec{a} = \frac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_t + \frac{v^2}{R}\,\vec{u}_n$$

**Circulaire uniforme** ($v$ constante) : $\vec{a} = \dfrac{v^2}{R}\,\vec{u}_n$, accélération **centripète**, de norme constante $\dfrac{v^2}{R}$. Période : $T = \dfrac{2\pi R}{v}$.

> **Exemple.** Un manège de rayon $4{,}0\ \mathrm{m}$ fait un tour en $10\ \mathrm{s}$ : $v = \dfrac{2\pi \times 4{,}0}{10} \approx 2{,}5\ \mathrm{m\cdot s^{-1}}$ et $a = \dfrac{v^2}{R} \approx 1{,}6\ \mathrm{m\cdot s^{-2}}$, dirigée vers le centre.

# Exercices

### Exercice 1 · ★☆☆☆☆

Le vecteur position d'un point est $\overrightarrow{OM}(t) = 5t\,\vec{i} + (-4{,}9t^2 + 2t + 1)\,\vec{j}$ (SI). Déterminer $\vec{v}(t)$ et $\vec{a}(t)$.

<details><summary>Corrigé</summary>

$\vec{v}(t) = 5\,\vec{i} + (-9{,}8t + 2)\,\vec{j}$ et $\vec{a}(t) = -9{,}8\,\vec{j}$ (constant).

</details>

### Exercice 2 · ★★☆☆☆

Une voiture passe de $0$ à $100\ \mathrm{km\cdot h^{-1}}$ en $8{,}0\ \mathrm{s}$ en ligne droite, avec une accélération constante.

1. Calculer son accélération.
2. Quelle distance parcourt-elle pendant ces $8{,}0\ \mathrm{s}$ ?

<details><summary>Corrigé</summary>

1. $v = \dfrac{100}{3{,}6} \approx 27{,}8\ \mathrm{m\cdot s^{-1}}$, $a = \dfrac{27{,}8}{8{,}0} \approx 3{,}5\ \mathrm{m\cdot s^{-2}}$.

2. $x = \dfrac{1}{2}at^2 \approx \dfrac{1}{2} \times 3{,}47 \times 64 \approx 111\ \mathrm{m}$.

</details>

### Exercice 3 · ★★☆☆☆

Caractériser le vecteur accélération (direction, sens, norme) pour : a) un mobile en mouvement rectiligne uniforme ; b) un point d'une roue de rayon $0{,}50\ \mathrm{m}$ tournant uniformément à $3{,}0\ \mathrm{m\cdot s^{-1}}$.

<details><summary>Corrigé</summary>

a) $\vec{a} = \vec{0}$.

b) Accélération centripète : dirigée vers le centre de la roue, de norme $\dfrac{v^2}{R} = \dfrac{9{,}0}{0{,}50} = 18\ \mathrm{m\cdot s^{-2}}$.

</details>

### Exercice 4 · ★★★☆☆

Un véhicule roulant à $90\ \mathrm{km\cdot h^{-1}}$ freine uniformément et s'arrête sur $50\ \mathrm{m}$.

1. Établir $v_x(t)$ et $x(t)$ avec $a_x = -a$ ($a > 0$).
2. En déduire $a$ et la durée du freinage.

<details><summary>Corrigé</summary>

1. $v_x = -at + v_0$ et $x = -\dfrac{1}{2}at^2 + v_0 t$ avec $v_0 = 25\ \mathrm{m\cdot s^{-1}}$.

2. Arrêt à $t_f = \dfrac{v_0}{a}$ ; alors $x(t_f) = \dfrac{v_0^2}{2a} = 50$, donc $a = \dfrac{625}{100} = 6{,}25\ \mathrm{m\cdot s^{-2}}$ et $t_f = \dfrac{25}{6{,}25} = 4{,}0\ \mathrm{s}$.

</details>

### Exercice 5 · ★★★☆☆

Sur une chronophotographie ($\tau = 40\ \mathrm{ms}$), on mesure $M_3M_4 = 2{,}0\ \mathrm{cm}$ et $M_4M_5 = 2{,}4\ \mathrm{cm}$ (mouvement rectiligne). Estimer $v_3$, $v_4$ puis l'accélération $a_3$.

<details><summary>Corrigé</summary>

$v_3 \approx \dfrac{0{,}020}{0{,}040} = 0{,}50\ \mathrm{m\cdot s^{-1}}$, $v_4 \approx \dfrac{0{,}024}{0{,}040} = 0{,}60\ \mathrm{m\cdot s^{-1}}$, $a_3 \approx \dfrac{0{,}60 - 0{,}50}{0{,}040} = 2{,}5\ \mathrm{m\cdot s^{-2}}$.

</details>

### Exercice 6 · ★★★★☆

Un point décrit un cercle de rayon $R = 2{,}0\ \mathrm{m}$ avec $v(t) = 3t$ (SI). Déterminer les coordonnées de $\vec{a}$ dans le repère de Frenet à $t = 1{,}0\ \mathrm{s}$, puis sa norme.

<details><summary>Corrigé</summary>

$a_t = \dfrac{\mathrm{d}v}{\mathrm{d}t} = 3\ \mathrm{m\cdot s^{-2}}$ ; $a_n = \dfrac{v^2}{R} = \dfrac{9}{2{,}0} = 4{,}5\ \mathrm{m\cdot s^{-2}}$. Norme : $\sqrt{3^2 + 4{,}5^2} \approx 5{,}4\ \mathrm{m\cdot s^{-2}}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Définition du vecteur vitesse <details><summary>Réponse</summary>$\vec{v} = \dfrac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t}$</details>
2. Définition du vecteur accélération <details><summary>Réponse</summary>$\vec{a} = \dfrac{\mathrm{d}\vec{v}}{\mathrm{d}t}$</details>
3. Unité de l'accélération <details><summary>Réponse</summary>$\mathrm{m\cdot s^{-2}}$</details>
4. $x(t) = 3t^2$ : $a_x$ <details><summary>Réponse</summary>$6\ \mathrm{m\cdot s^{-2}}$</details>
5. Accélération d'un mouvement rectiligne uniforme <details><summary>Réponse</summary>$\vec{0}$</details>
6. Direction de $\vec{a}$ en mouvement circulaire uniforme <details><summary>Réponse</summary>Vers le centre (centripète)</details>
7. Norme de $\vec{a}$ en mouvement circulaire uniforme <details><summary>Réponse</summary>$\dfrac{v^2}{R}$</details>
8. $\vec{a}$ et $\vec{v}$ de sens contraires : le mouvement est… <details><summary>Réponse</summary>ralenti</details>
9. $36\ \mathrm{km\cdot h^{-1}}$ en $\mathrm{m\cdot s^{-1}}$ <details><summary>Réponse</summary>$10\ \mathrm{m\cdot s^{-1}}$</details>
10. Coordonnée tangentielle de $\vec{a}$ dans Frenet <details><summary>Réponse</summary>$\dfrac{\mathrm{d}v}{\mathrm{d}t}$</details>
11. Un virage à vitesse constante est-il accéléré ? <details><summary>Réponse</summary>Oui, $\vec{v}$ change de direction</details>

# Fiches méthodes

## Passer de la position à l'accélération (et inversement)

- **Dériver** chaque coordonnée : $x \to v_x = \dot{x} \to a_x = \dot{v}_x$.
- **Primitiver** dans l'autre sens : $a_x \to v_x \to x$, en fixant chaque constante par les **conditions initiales** ($v_x(0)$, $x(0)$).

## Caractériser un mouvement

1. Trajectoire : droite, cercle, parabole ?
2. Vitesse : norme constante ou non ?
3. En déduire $\vec{a}$ : nul (rectiligne uniforme), constant et colinéaire (uniformément varié), centripète (circulaire uniforme), avec composante tangentielle si $v$ varie sur un cercle.

## Exploiter une chronophotographie

1. Mesurer les distances sur le document, convertir avec l'**échelle**.
2. $v_i \approx \dfrac{M_iM_{i+1}}{\tau}$, puis $a_i \approx \dfrac{\Delta v}{\tau}$.
3. Représenter les vecteurs avec une échelle choisie.
