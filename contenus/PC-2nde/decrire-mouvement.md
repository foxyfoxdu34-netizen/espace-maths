# Cours

## 1. Système, échelles et référentiel

Le **système** est l'objet (ou l'ensemble d'objets) dont on étudie le mouvement : une balle, un cycliste, la Lune… Tout le reste constitue le **milieu extérieur**.

Avant toute étude, on identifie les **échelles caractéristiques** du mouvement :

- l'**échelle spatiale** : ordre de grandeur des distances parcourues (quelques mètres pour une balle, $10^{11}\ \mathrm{m}$ pour la Terre autour du Soleil) ;
- l'**échelle temporelle** : ordre de grandeur des durées (quelques secondes pour une chute, une année pour la révolution de la Terre).

Ces échelles guident le choix des instruments (règle ou GPS, chronomètre ou calendrier) et de la durée entre deux mesures.

Un **référentiel** est un objet de référence, muni d'un repère d'espace (une origine et des axes) et d'une horloge. On décrit toujours un mouvement **par rapport à** un référentiel :

- **référentiel terrestre** : le sol, un bâtiment, un arbre (mouvements à la surface de la Terre) ;
- **référentiel géocentrique** : le centre de la Terre et trois étoiles lointaines (mouvement de la Lune, des satellites) ;
- **référentiel héliocentrique** : le centre du Soleil et trois étoiles lointaines (mouvement des planètes).

> **Exemple.** Pour étudier un plongeon, on choisit le référentiel terrestre (la piscine) : échelle spatiale de quelques mètres, échelle temporelle d'environ une seconde, donc une vidéo à $25$ images par seconde convient.

## 2. Relativité du mouvement

Le mouvement d'un système **dépend du référentiel** choisi : un même objet peut être immobile dans un référentiel et en mouvement dans un autre. C'est la **relativité du mouvement**.

Dans le cas d'une **translation** (le référentiel 2 se déplace en ligne droite à vitesse constante par rapport au référentiel 1, sans tourner), si le système et le référentiel 2 se déplacent sur la même droite :

- même sens : les vitesses **s'ajoutent** ;
- sens contraires : les vitesses **se retranchent**.

La trajectoire elle-même dépend du référentiel.

> **Exemple.** Un train roule à $30\ \mathrm{m\cdot s^{-1}}$ par rapport au quai. Un passager marche vers l'avant du train à $1{,}5\ \mathrm{m\cdot s^{-1}}$ par rapport au wagon. Par rapport au quai, sa vitesse vaut $30 + 1{,}5 = 31{,}5\ \mathrm{m\cdot s^{-1}}$. S'il marche vers l'arrière : $30 - 1{,}5 = 28{,}5\ \mathrm{m\cdot s^{-1}}$. Un passager assis est immobile dans le référentiel du train mais en mouvement dans le référentiel terrestre.

## 3. Modèle du point et trajectoire

On **modélise** souvent le système par **un seul point** (en général son centre). Cette modélisation simplifie l'étude mais entraîne une **perte d'informations** : on ne décrit plus la rotation du système sur lui-même, ni sa forme, ni le mouvement de ses différentes parties.

La **position** du point $M$ à la date $t$ est repérée par ses coordonnées dans le repère du référentiel, par exemple $x(t)$ et $y(t)$.

La **trajectoire** est l'ensemble des positions successives occupées par le point au cours du mouvement. Elle peut être :

- **rectiligne** (portion de droite) ;
- **circulaire** (portion de cercle) ;
- **curviligne** (courbe quelconque, par exemple une parabole pour un ballon lancé).

> **Exemple.** La valve d'une roue de vélo décrit un **cercle** dans le référentiel du vélo, mais une courbe en arches (une cycloïde) dans le référentiel terrestre. Si l'on modélise tout le vélo par un point, on obtient une trajectoire rectiligne sur une route droite, et on perd l'information sur la rotation des roues.

## 4. Vecteur déplacement et vecteur vitesse moyenne

Entre deux dates $t$ et $t'$, le point passe de la position $M$ à la position $M'$. Le **vecteur déplacement** est $\overrightarrow{MM'}$ : il va de la position de départ à la position d'arrivée.

Le **vecteur vitesse moyenne** entre ces deux dates est :

$$\vec{v}_{\text{moy}} = \frac{\overrightarrow{MM'}}{\Delta t} \quad \text{avec } \Delta t = t' - t$$

Il a la même direction et le même sens que $\overrightarrow{MM'}$, et pour norme $\dfrac{MM'}{\Delta t}$ (en $\mathrm{m\cdot s^{-1}}$).

On utilise aussi la **vitesse moyenne** (scalaire) $v = \dfrac{d}{\Delta t}$, où $d$ est la distance parcourue sur la trajectoire. Conversion : $1\ \mathrm{m\cdot s^{-1}} = 3{,}6\ \mathrm{km\cdot h^{-1}}$.

> **Exemple.** Un sprinteur parcourt $100\ \mathrm{m}$ en ligne droite en $9{,}58\ \mathrm{s}$ : $v_{\text{moy}} = \dfrac{100}{9{,}58} \approx 10{,}4\ \mathrm{m\cdot s^{-1}}$, soit environ $37{,}6\ \mathrm{km\cdot h^{-1}}$.

## 5. Vecteur vitesse et chronophotographie

Une **chronophotographie** (ou une vidéo pointée image par image) donne les positions successives $M_0, M_1, M_2, \ldots$ du point à intervalles de temps réguliers $\tau$.

Si $\tau$ est **petit**, le vecteur vitesse au point $M_i$ est approché par :

$$\vec{v}_i \approx \frac{\overrightarrow{M_iM_{i+1}}}{\tau}$$

Le **vecteur vitesse** $\vec{v}_i$ a pour origine le point $M_i$, la direction et le sens du mouvement (il est tangent à la trajectoire), et une norme $v_i = \dfrac{M_iM_{i+1}}{\tau}$.

Pour le **représenter**, on choisit une échelle de vitesse, par exemple $1\ \mathrm{cm}$ pour $1\ \mathrm{m\cdot s^{-1}}$.

> **Exemple.** Sur une chronophotographie prise avec $\tau = 40\ \mathrm{ms}$, on mesure $M_3M_4 = 2{,}0\ \mathrm{cm}$ ; l'échelle du document est $1\ \mathrm{cm}$ sur la photo pour $10\ \mathrm{cm}$ en réalité. La distance réelle vaut $0{,}20\ \mathrm{m}$, donc $v_3 \approx \dfrac{0{,}20}{0{,}040} = 5{,}0\ \mathrm{m\cdot s^{-1}}$. Avec l'échelle $1\ \mathrm{cm}$ pour $1\ \mathrm{m\cdot s^{-1}}$, on trace en $M_3$ une flèche de $5{,}0\ \mathrm{cm}$ dirigée vers $M_4$.

## 6. Mouvement rectiligne uniforme ou non

Un mouvement est :

- **rectiligne** si la trajectoire est une droite : le vecteur vitesse garde **la même direction** ;
- **uniforme** si la **norme** de la vitesse est constante ;
- **rectiligne uniforme** si le **vecteur vitesse est constant** (même direction, même sens, même norme). Sur une chronophotographie, les points sont alignés et équidistants.

Un mouvement rectiligne est **accéléré** si les points s'écartent (la norme de $\vec{v}$ augmente) et **ralenti** s'ils se rapprochent. Le vecteur vitesse peut aussi varier en **direction** seulement : un mouvement circulaire uniforme n'est pas un mouvement à vecteur vitesse constant.

Sur un axe $(Ox)$, on utilise des **grandeurs algébriques** : la coordonnée $v_x = \dfrac{x_{i+1} - x_i}{\tau}$ est positive si le point se déplace dans le sens de l'axe, négative sinon.

> **Exemple.** Un palet occupe les abscisses $0$ ; $3{,}0$ ; $6{,}0$ ; $9{,}0$ ; $12{,}0\ \mathrm{cm}$ toutes les $50\ \mathrm{ms}$ : $v_x = \dfrac{0{,}030}{0{,}050} = 0{,}60\ \mathrm{m\cdot s^{-1}}$ à chaque intervalle, le mouvement est rectiligne uniforme.

## 7. Représenter positions et vitesses avec Python

À partir des coordonnées relevées sur une chronophotographie, un programme trace les positions successives et les vecteurs vitesse $\vec{v}_i \approx \dfrac{\overrightarrow{M_iM_{i+1}}}{\tau}$.

```python
import matplotlib.pyplot as plt

tau = 0.10                              # durée entre deux images (s)
x = [0.50, 0.80, 1.10, 1.40, 1.70]      # abscisses (m)
y = [1.20, 1.35, 1.40, 1.35, 1.20]      # ordonnées (m)

plt.plot(x, y, "o")                     # positions successives
for i in range(len(x) - 1):
    vx = (x[i+1] - x[i]) / tau
    vy = (y[i+1] - y[i]) / tau
    plt.quiver(x[i], y[i], vx, vy, angles="xy", scale_units="xy", scale=10)
plt.xlabel("x (m)")
plt.ylabel("y (m)")
plt.axis("equal")
plt.show()
```

Le paramètre `scale=10` fixe l'échelle : $1\ \mathrm{m\cdot s^{-1}}$ est représenté par $0{,}1\ \mathrm{m}$. Ici $v_x = 3{,}0\ \mathrm{m\cdot s^{-1}}$ à chaque intervalle, tandis que $v_y$ prend les valeurs $1{,}5$ ; $0{,}5$ ; $-0{,}5$ ; $-1{,}5\ \mathrm{m\cdot s^{-1}}$ : le vecteur vitesse change de direction et de norme (trajectoire courbe d'un ballon lancé).

# Exercices

### Exercice 1 · ★☆☆☆☆

Un passager est assis dans un TGV qui roule en ligne droite à $300\ \mathrm{km\cdot h^{-1}}$.

1. Décrire le mouvement du passager dans le référentiel du train, puis dans le référentiel terrestre.
2. Convertir la vitesse du train en $\mathrm{m\cdot s^{-1}}$.

<details><summary>Corrigé</summary>

1. Dans le référentiel du train, le passager est **immobile**. Dans le référentiel terrestre, il a un mouvement **rectiligne** à la vitesse du train : le mouvement dépend du référentiel.

2. $v = \dfrac{300}{3{,}6} \approx 83{,}3\ \mathrm{m\cdot s^{-1}}$.

</details>

### Exercice 2 · ★★☆☆☆

Lors d'une étape, un cycliste parcourt $42{,}0\ \mathrm{km}$ en $1\ \mathrm{h}\ 10\ \mathrm{min}$. Calculer sa vitesse moyenne en $\mathrm{km\cdot h^{-1}}$ puis en $\mathrm{m\cdot s^{-1}}$.

<details><summary>Corrigé</summary>

$\Delta t = 1\ \mathrm{h}\ 10\ \mathrm{min} = \dfrac{70}{60}\ \mathrm{h} \approx 1{,}167\ \mathrm{h}$.
$v = \dfrac{42{,}0}{70/60} = 36{,}0\ \mathrm{km\cdot h^{-1}}$, soit $\dfrac{36{,}0}{3{,}6} = 10{,}0\ \mathrm{m\cdot s^{-1}}$.

</details>

### Exercice 3 · ★★☆☆☆

1. Proposer un référentiel et des échelles spatiale et temporelle adaptés pour étudier : a) la chute d'une bille lâchée du haut d'une table ; b) le mouvement de la Terre autour du Soleil.
2. Dans le cas b), on modélise la Terre par un point. Quelle information perd-on ?

<details><summary>Corrigé</summary>

1. a) Référentiel terrestre ; distances de l'ordre du mètre, durées de l'ordre de la demi-seconde.
b) Référentiel héliocentrique ; distances de l'ordre de $10^{11}\ \mathrm{m}$, durée de l'ordre de l'année.

2. On perd la rotation de la Terre sur elle-même (alternance jour-nuit), sa forme et son inclinaison : on ne décrit que le mouvement de son centre.

</details>

### Exercice 4 · ★★★☆☆

Dans un aéroport, un tapis roulant de $60\ \mathrm{m}$ de long avance à $0{,}75\ \mathrm{m\cdot s^{-1}}$ par rapport au sol. Un voyageur marche sur le tapis à $1{,}25\ \mathrm{m\cdot s^{-1}}$ par rapport au tapis.

1. Quelle est sa vitesse par rapport au sol s'il marche dans le sens du tapis ? Combien de temps met-il pour le parcourir ?
2. Même question s'il marche (par jeu) en sens contraire du tapis.

<details><summary>Corrigé</summary>

1. Les vitesses s'ajoutent : $v = 0{,}75 + 1{,}25 = 2{,}00\ \mathrm{m\cdot s^{-1}}$ ; $\Delta t = \dfrac{60}{2{,}00} = 30\ \mathrm{s}$.

2. Les vitesses se retranchent : $v = 1{,}25 - 0{,}75 = 0{,}50\ \mathrm{m\cdot s^{-1}}$ (dans le sens de sa marche) ; $\Delta t = \dfrac{60}{0{,}50} = 120\ \mathrm{s}$, soit $2\ \mathrm{min}$.

</details>

### Exercice 5 · ★★★☆☆

Un palet glisse en ligne droite sur une table. Une chronophotographie ($\tau = 50\ \mathrm{ms}$) donne ses abscisses réelles :

| Point | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ | $M_6$ | $M_7$ |
|---|---|---|---|---|---|---|---|---|
| $x$ ($\mathrm{cm}$) | $0$ | $3{,}0$ | $6{,}0$ | $9{,}0$ | $12{,}0$ | $14{,}5$ | $16{,}5$ | $18{,}0$ |

1. Calculer la vitesse approchée en $M_0$, $M_3$, $M_4$, $M_5$ et $M_6$.
2. Décrire le mouvement en deux phases.
3. Avec l'échelle $1\ \mathrm{cm}$ pour $0{,}2\ \mathrm{m\cdot s^{-1}}$, quelle longueur donner au vecteur $\vec{v}_5$ ?

<details><summary>Corrigé</summary>

1. $v_i \approx \dfrac{x_{i+1} - x_i}{\tau}$ : $v_0 = v_3 = \dfrac{0{,}030}{0{,}050} = 0{,}60\ \mathrm{m\cdot s^{-1}}$ ; $v_4 = \dfrac{0{,}025}{0{,}050} = 0{,}50\ \mathrm{m\cdot s^{-1}}$ ; $v_5 = \dfrac{0{,}020}{0{,}050} = 0{,}40\ \mathrm{m\cdot s^{-1}}$ ; $v_6 = \dfrac{0{,}015}{0{,}050} = 0{,}30\ \mathrm{m\cdot s^{-1}}$.

2. De $M_0$ à $M_4$ : points équidistants, mouvement **rectiligne uniforme**. Ensuite : écarts décroissants, mouvement **rectiligne ralenti**.

3. $\dfrac{0{,}40}{0{,}2} = 2{,}0\ \mathrm{cm}$, flèche horizontale dans le sens du mouvement, d'origine $M_5$.

</details>

### Exercice 6 · ★★★★☆

Un ballon lancé est pointé sur une vidéo toutes les $\tau = 0{,}10\ \mathrm{s}$. Coordonnées (en $\mathrm{m}$) : $M_1(0{,}50\ ;\ 1{,}20)$, $M_2(0{,}80\ ;\ 1{,}35)$, $M_3(1{,}10\ ;\ 1{,}40)$, $M_4(1{,}40\ ;\ 1{,}35)$.

1. Donner les coordonnées du vecteur déplacement $\overrightarrow{M_1M_2}$.
2. Calculer les coordonnées et la norme des vecteurs vitesse $\vec{v}_1$, $\vec{v}_2$ et $\vec{v}_3$.
3. Décrire la variation du vecteur vitesse. Le mouvement est-il rectiligne ? uniforme ?

<details><summary>Corrigé</summary>

1. $\overrightarrow{M_1M_2} = (0{,}80 - 0{,}50\ ;\ 1{,}35 - 1{,}20) = (0{,}30\ ;\ 0{,}15)$ en $\mathrm{m}$.

2. $\vec{v}_1 \approx \dfrac{\overrightarrow{M_1M_2}}{\tau} = (3{,}0\ ;\ 1{,}5)\ \mathrm{m\cdot s^{-1}}$, norme $\sqrt{3{,}0^2 + 1{,}5^2} \approx 3{,}4\ \mathrm{m\cdot s^{-1}}$.
$\vec{v}_2 \approx (3{,}0\ ;\ 0{,}5)$, norme $\approx 3{,}0\ \mathrm{m\cdot s^{-1}}$.
$\vec{v}_3 \approx (3{,}0\ ;\ -0{,}5)$, norme $\approx 3{,}0\ \mathrm{m\cdot s^{-1}}$.

3. La coordonnée horizontale reste constante ($3{,}0\ \mathrm{m\cdot s^{-1}}$) tandis que la coordonnée verticale diminue de $1{,}0\ \mathrm{m\cdot s^{-1}}$ à chaque intervalle : le vecteur vitesse **change de direction** (le ballon monte puis descend) et de norme. Le mouvement n'est **ni rectiligne ni uniforme** (trajectoire courbe).

</details>

### Exercice 7 · ★★★★★

Une nacelle de manège décrit un cercle de rayon $R = 2{,}0\ \mathrm{m}$. Elle est repérée toutes les $\tau = 0{,}50\ \mathrm{s}$ et tourne de $30^\circ$ entre deux positions. On adapte le programme de la partie 7 du cours avec les listes :

```python
from math import cos, sin, radians
tau = 0.50
x = [2.0 * cos(radians(30 * i)) for i in range(12)]
y = [2.0 * sin(radians(30 * i)) for i in range(12)]
```

1. Quelle est la trajectoire de la nacelle dans le référentiel terrestre ?
2. La distance entre deux positions successives vaut $M_iM_{i+1} = 2R\sin(15^\circ)$. Calculer la norme des vecteurs vitesse approchés.
3. Le mouvement est-il uniforme ? Le vecteur vitesse est-il constant ?
4. La vitesse exacte vaut $\dfrac{2\pi R}{T}$ où $T$ est la durée d'un tour. Calculer $T$ et cette vitesse, puis comparer. Comment améliorer l'approximation ?

<details><summary>Corrigé</summary>

1. Un **cercle** de rayon $2{,}0\ \mathrm{m}$ (centré sur l'origine).

2. $M_iM_{i+1} = 2 \times 2{,}0 \times \sin(15^\circ) \approx 1{,}04\ \mathrm{m}$, donc $v \approx \dfrac{1{,}04}{0{,}50} \approx 2{,}07\ \mathrm{m\cdot s^{-1}}$, la même pour tous les points.

3. La norme est constante : le mouvement est **uniforme** (circulaire uniforme). Mais la **direction** du vecteur vitesse change à chaque instant : le vecteur vitesse n'est **pas** constant.

4. Un tour correspond à $12$ intervalles : $T = 12 \times 0{,}50 = 6{,}0\ \mathrm{s}$, et $v = \dfrac{2\pi \times 2{,}0}{6{,}0} \approx 2{,}09\ \mathrm{m\cdot s^{-1}}$. L'écart est d'environ $1\ \%$ car la corde $M_iM_{i+1}$ est un peu plus courte que l'arc. Pour améliorer l'approximation, on réduit $\tau$ (positions plus rapprochées).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Qu'est-ce qu'un référentiel ? <details><summary>Réponse</summary>Un objet de référence muni d'un repère d'espace et d'une horloge</details>
2. Référentiel adapté à l'étude d'un satellite de la Terre <details><summary>Réponse</summary>Le référentiel géocentrique</details>
3. Un passager assis dans un bus en marche est-il immobile ? <details><summary>Réponse</summary>Oui dans le référentiel du bus, non dans le référentiel terrestre</details>
4. Que perd-on en modélisant un système par un point ? <details><summary>Réponse</summary>Sa rotation propre, sa forme, le mouvement de ses différentes parties</details>
5. Trois types de trajectoires <details><summary>Réponse</summary>Rectiligne, circulaire, curviligne</details>
6. Expression du vecteur vitesse moyenne entre $M$ et $M'$ <details><summary>Réponse</summary>$\vec{v}_{\text{moy}} = \overrightarrow{MM'} / \Delta t$</details>
7. Convertir $72\ \mathrm{km\cdot h^{-1}}$ en $\mathrm{m\cdot s^{-1}}$ <details><summary>Réponse</summary>$20\ \mathrm{m\cdot s^{-1}}$</details>
8. Convertir $15\ \mathrm{m\cdot s^{-1}}$ en $\mathrm{km\cdot h^{-1}}$ <details><summary>Réponse</summary>$54\ \mathrm{km\cdot h^{-1}}$</details>
9. $M_iM_{i+1} = 6{,}0\ \mathrm{cm}$ (réels) et $\tau = 20\ \mathrm{ms}$ : $v_i$ ? <details><summary>Réponse</summary>$3{,}0\ \mathrm{m\cdot s^{-1}}$</details>
10. Où commence le vecteur $\vec{v}_i$ et vers où pointe-t-il ? <details><summary>Réponse</summary>Il part de $M_i$ et pointe vers $M_{i+1}$ (tangent à la trajectoire)</details>
11. Aspect d'une chronophotographie d'un mouvement rectiligne uniforme <details><summary>Réponse</summary>Points alignés et équidistants</details>
12. Points alignés de plus en plus rapprochés : mouvement ? <details><summary>Réponse</summary>Rectiligne ralenti</details>
13. Un mouvement circulaire uniforme a-t-il un vecteur vitesse constant ? <details><summary>Réponse</summary>Non, sa direction change en permanence</details>
14. Un point se déplace dans le sens contraire de l'axe $(Ox)$ : signe de $v_x$ ? <details><summary>Réponse</summary>Négatif</details>

# Fiches méthodes

## Décrire un mouvement

1. Définir le **système** et le modéliser éventuellement par un point (préciser ce qu'on perd).
2. Choisir le **référentiel** adapté (terrestre, géocentrique, héliocentrique) et repérer les échelles de longueur et de durée.
3. Caractériser la **trajectoire** : rectiligne, circulaire ou curviligne.
4. Caractériser l'évolution de la **vitesse** : uniforme, accéléré ou ralenti.

**Exemple d'application.** Une skieuse descend une piste droite de plus en plus vite : système = skieuse modélisée par un point ; référentiel terrestre ; trajectoire rectiligne ; mouvement rectiligne accéléré.

## Construire un vecteur vitesse sur une chronophotographie

1. Relever la durée $\tau$ entre deux images et l'échelle des distances du document.
2. Mesurer $M_iM_{i+1}$ sur le document, puis convertir en distance réelle (en $\mathrm{m}$).
3. Calculer $v_i = \dfrac{M_iM_{i+1}}{\tau}$.
4. Choisir une échelle de vitesse et tracer en $M_i$ une flèche dirigée vers $M_{i+1}$, de longueur proportionnelle à $v_i$.

**Exemple d'application.** $\tau = 0{,}10\ \mathrm{s}$, $M_2M_3 = 1{,}5\ \mathrm{cm}$ sur la photo, échelle $1\ \mathrm{cm}$ pour $20\ \mathrm{cm}$ réels : distance réelle $0{,}30\ \mathrm{m}$, $v_2 = 3{,}0\ \mathrm{m\cdot s^{-1}}$ ; avec $1\ \mathrm{cm}$ pour $1\ \mathrm{m\cdot s^{-1}}$, la flèche mesure $3{,}0\ \mathrm{cm}$.

## Composer des vitesses dans deux référentiels en translation

1. Identifier les deux référentiels (par exemple le sol et le véhicule) et vérifier que les mouvements se font sur une même droite.
2. Noter la vitesse du système par rapport au véhicule et celle du véhicule par rapport au sol.
3. Même sens : additionner ; sens contraires : soustraire.
4. Conclure avec le sens du mouvement par rapport au sol.

**Exemple d'application.** Un bateau avance à $5{,}0\ \mathrm{m\cdot s^{-1}}$ par rapport à l'eau en remontant un courant de $2{,}0\ \mathrm{m\cdot s^{-1}}$ : sa vitesse par rapport à la rive vaut $5{,}0 - 2{,}0 = 3{,}0\ \mathrm{m\cdot s^{-1}}$ vers l'amont.
