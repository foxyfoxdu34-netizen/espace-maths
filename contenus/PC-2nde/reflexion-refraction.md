# Cours

## 1. Vocabulaire : dioptre, normale, angles

Un **dioptre** est la surface de séparation entre deux milieux transparents (air et eau, air et verre…). Lorsqu'un rayon lumineux, appelé **rayon incident**, arrive sur un dioptre au **point d'incidence** $I$ :

- une partie de la lumière revient dans le premier milieu : c'est le **rayon réfléchi** ;
- une partie traverse le dioptre en changeant de direction : c'est le **rayon réfracté**.

La **normale** est la droite perpendiculaire au dioptre au point d'incidence. Tous les angles sont mesurés **par rapport à la normale**, jamais par rapport à la surface :

- $i_1$ : **angle d'incidence**, entre le rayon incident et la normale ;
- $r$ : **angle de réflexion**, entre le rayon réfléchi et la normale ;
- $i_2$ : **angle de réfraction**, entre le rayon réfracté et la normale.

Le **plan d'incidence** est le plan qui contient le rayon incident et la normale.

> **Exemple.** Un rayon arrive sur la surface de l'eau en faisant un angle de $30^\circ$ avec la surface. L'angle d'incidence vaut $i_1 = 90^\circ - 30^\circ = 60^\circ$.

## 2. Lois de Snell-Descartes pour la réflexion

1. Le rayon réfléchi est dans le **plan d'incidence**.
2. L'angle de réflexion est **égal** à l'angle d'incidence :

$$r = i_1$$

Le rayon réfléchi est symétrique du rayon incident par rapport à la normale. Ces lois s'appliquent à un miroir comme à la surface de l'eau ou d'une vitre.

> **Exemple.** Un rayon arrive sur un miroir plan avec $i_1 = 35^\circ$ : il est réfléchi avec $r = 35^\circ$, de l'autre côté de la normale. L'angle entre rayon incident et rayon réfléchi vaut $2 \times 35^\circ = 70^\circ$.

## 3. Indice optique d'un milieu

La lumière se propage moins vite dans un milieu matériel transparent que dans le vide. L'**indice optique** (ou **indice de réfraction**) $n$ d'un milieu est :

$$n = \frac{c}{v}$$

avec $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$ la vitesse de la lumière dans le vide et $v$ sa vitesse dans le milieu. $n$ n'a **pas d'unité** et vérifie $n \geq 1$ : plus $n$ est grand, plus la lumière est lente dans le milieu.

| Milieu | vide | air | eau | plexiglas | verre courant | diamant |
|---|---|---|---|---|---|---|
| $n$ | $1$ | $1{,}00$ | $1{,}33$ | $1{,}49$ | $1{,}50$ | $2{,}42$ |

> **Exemple.** Dans l'eau : $v = \dfrac{c}{n} = \dfrac{3{,}00 \times 10^8}{1{,}33} \approx 2{,}26 \times 10^8\ \mathrm{m\cdot s^{-1}}$. Dans le verre : $v = \dfrac{3{,}00 \times 10^8}{1{,}50} = 2{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$.

## 4. Lois de Snell-Descartes pour la réfraction

1. Le rayon réfracté est dans le **plan d'incidence**.
2. Les angles d'incidence $i_1$ (dans le milieu d'indice $n_1$) et de réfraction $i_2$ (dans le milieu d'indice $n_2$) vérifient :

$$n_1 \sin i_1 = n_2 \sin i_2$$

Conséquences :

- si $n_2 > n_1$ (par exemple de l'air vers l'eau), $\sin i_2 < \sin i_1$ : le rayon réfracté se **rapproche de la normale** ;
- si $n_2 < n_1$ (de l'eau vers l'air), le rayon réfracté **s'écarte de la normale** ;
- en incidence normale ($i_1 = 0^\circ$), le rayon traverse **sans être dévié**.

Pour calculer $i_2$ : $\sin i_2 = \dfrac{n_1 \sin i_1}{n_2}$, puis on utilise la touche $\sin^{-1}$ (ou arcsin) de la calculatrice, réglée en **degrés**.

> **Exemple.** De l'air ($n_1 = 1{,}00$) vers l'eau ($n_2 = 1{,}33$) avec $i_1 = 40^\circ$ : $\sin i_2 = \dfrac{1{,}00 \times \sin 40^\circ}{1{,}33} \approx 0{,}483$, donc $i_2 \approx 28{,}9^\circ$. Le rayon s'est rapproché de la normale.

**Remarque (réflexion totale).** Quand la lumière passe d'un milieu plus réfringent à un milieu moins réfringent (eau vers air), le calcul peut donner $\sin i_2 > 1$ : il n'y a alors pas de rayon réfracté, toute la lumière est réfléchie. C'est la **réflexion totale**, utilisée dans les fibres optiques. Pour l'eau, cela se produit au-delà d'environ $49^\circ$.

## 5. Déterminer un indice à partir de mesures (avec Python)

Avec un demi-cylindre de plexiglas posé sur un disque gradué, on envoie un rayon depuis l'air et on mesure $i_2$ pour plusieurs valeurs de $i_1$. D'après la loi de la réfraction avec $n_1 = 1{,}00$ :

$$\sin i_1 = n_2 \sin i_2$$

Si la loi est vérifiée, le graphe de $\sin i_1$ en fonction de $\sin i_2$ est une **droite passant par l'origine** dont le **coefficient directeur** est $n_2$.

```python
import numpy as np
import matplotlib.pyplot as plt

i1 = np.array([10, 20, 30, 40, 50, 60, 70])               # degrés
i2 = np.array([6.5, 13.0, 19.5, 25.5, 30.5, 35.5, 39.0])  # degrés
x = np.sin(np.radians(i2))     # np.sin attend des radians
y = np.sin(np.radians(i1))
a, b = np.polyfit(x, y, 1)     # modélisation par une droite y = a x + b
print("coefficient directeur :", round(a, 2), "; ordonnée à l'origine :", round(b, 3))
plt.plot(x, y, "+", label="mesures")
plt.plot(x, a * x + b, label="modèle")
plt.xlabel("sin i2")
plt.ylabel("sin i1")
plt.legend()
plt.show()
```

Le programme affiche un coefficient directeur d'environ $1{,}48$ et une ordonnée à l'origine d'environ $0{,}006$, quasi nulle : les points sont alignés sur une droite passant presque par l'origine, la loi de Snell-Descartes est vérifiée et $n_2 \approx 1{,}5$, valeur compatible avec l'indice du plexiglas ($1{,}49$).

## 6. Dispersion de la lumière par un prisme

L'indice d'un milieu transparent comme le verre **dépend légèrement de la longueur d'onde** de la radiation : il est plus grand pour le violet que pour le rouge. Le verre est un **milieu dispersif**.

D'après $n_1 \sin i_1 = n_2 \sin i_2$, pour un même angle d'incidence, chaque radiation est réfractée avec un angle différent : le violet (indice plus grand) est **plus dévié** que le rouge. Au passage dans un prisme, qui comporte deux réfractions successives, cet écart est accentué : la lumière blanche est **décomposée** en un spectre. C'est l'explication du phénomène de **dispersion**.

> **Exemple.** Pour un verre, $n = 1{,}514$ pour le rouge ($656\ \mathrm{nm}$) et $n = 1{,}530$ pour le violet ($405\ \mathrm{nm}$). Avec $i_1 = 60^\circ$ depuis l'air : $i_2 \approx 34{,}9^\circ$ pour le rouge et $i_2 \approx 34{,}5^\circ$ pour le violet, plus proche de la normale donc plus dévié.

# Exercices

### Exercice 1 · ★☆☆☆☆

Un rayon lumineux arrive sur un miroir plan en faisant un angle de $30^\circ$ avec la surface du miroir.

1. Quelle est la valeur de l'angle d'incidence ?
2. En déduire l'angle de réflexion et l'angle entre le rayon incident et le rayon réfléchi.

<details><summary>Corrigé</summary>

1. L'angle d'incidence se mesure par rapport à la normale : $i_1 = 90^\circ - 30^\circ = 60^\circ$.

2. $r = i_1 = 60^\circ$. L'angle entre les deux rayons vaut $60^\circ + 60^\circ = 120^\circ$.

</details>

### Exercice 2 · ★★☆☆☆

1. La lumière se propage à $2{,}0 \times 10^8\ \mathrm{m\cdot s^{-1}}$ dans un verre. Calculer son indice.
2. L'indice de l'éthanol vaut $1{,}36$. Calculer la vitesse de la lumière dans l'éthanol.
3. Dans quel milieu, verre ou éthanol, la lumière est-elle la plus rapide ?

<details><summary>Corrigé</summary>

1. $n = \dfrac{c}{v} = \dfrac{3{,}00 \times 10^8}{2{,}0 \times 10^8} = 1{,}5$.

2. $v = \dfrac{c}{n} = \dfrac{3{,}00 \times 10^8}{1{,}36} \approx 2{,}21 \times 10^8\ \mathrm{m\cdot s^{-1}}$.

3. Dans l'éthanol : son indice est plus petit, donc la lumière y est plus rapide.

</details>

### Exercice 3 · ★★☆☆☆

Un rayon passe de l'air ($n_1 = 1{,}00$) dans un bloc de verre ($n_2 = 1{,}50$) avec un angle d'incidence de $45^\circ$.

1. Calculer l'angle de réfraction.
2. Le rayon s'est-il rapproché ou écarté de la normale ? Était-ce prévisible sans calcul ?
3. Quel serait l'angle de réfraction pour un rayon arrivant perpendiculairement à la surface ?

<details><summary>Corrigé</summary>

1. $\sin i_2 = \dfrac{1{,}00 \times \sin 45^\circ}{1{,}50} \approx 0{,}471$, donc $i_2 \approx 28{,}1^\circ$.

2. Il s'est rapproché de la normale ($28{,}1^\circ < 45^\circ$). C'était prévisible : $n_2 > n_1$.

3. $i_1 = 0^\circ$ donne $\sin i_2 = 0$, donc $i_2 = 0^\circ$ : le rayon n'est pas dévié.

</details>

### Exercice 4 · ★★★☆☆

Un rayon laser passe de l'air dans un liquide inconnu. On mesure $i_1 = 50^\circ$ et $i_2 = 35^\circ$.

1. Calculer l'indice du liquide.
2. Parmi l'eau ($1{,}33$), l'éthanol ($1{,}36$) et la glycérine ($1{,}47$), lequel peut-il s'agir ?
3. Pourquoi une seule mesure ne suffit-elle pas pour conclure de façon fiable ?

<details><summary>Corrigé</summary>

1. $n_2 = \dfrac{n_1 \sin i_1}{\sin i_2} = \dfrac{1{,}00 \times \sin 50^\circ}{\sin 35^\circ} = \dfrac{0{,}766}{0{,}574} \approx 1{,}34$.

2. La valeur est proche de celle de l'eau ($1{,}33$), mais aussi de celle de l'éthanol ($1{,}36$). La glycérine est exclue.

3. La lecture des angles se fait à environ $1^\circ$ près : l'incertitude sur $n$ est de l'ordre de quelques centièmes. Il faut une série de mesures (et une modélisation graphique) pour obtenir une valeur plus fiable et départager eau et éthanol.

</details>

### Exercice 5 · ★★★☆☆

Un plongeur, sous l'eau ($n_1 = 1{,}33$), dirige le faisceau de sa lampe vers la surface. On prend $n_2 = 1{,}00$ pour l'air.

1. Pour un angle d'incidence de $30^\circ$, calculer l'angle de réfraction dans l'air. Le rayon se rapproche-t-il ou s'écarte-t-il de la normale ?
2. Il incline sa lampe jusqu'à $i_1 = 60^\circ$. Calculer $n_1 \sin i_1$. Que constate-t-on ? Que devient la lumière ?
3. Quel que soit l'angle, une partie de la lumière est-elle réfléchie à la surface ? Donner l'angle de réflexion pour $i_1 = 30^\circ$.

<details><summary>Corrigé</summary>

1. $\sin i_2 = \dfrac{1{,}33 \times \sin 30^\circ}{1{,}00} = 0{,}665$, donc $i_2 \approx 41{,}7^\circ$ : le rayon s'écarte de la normale (passage vers un milieu moins réfringent).

2. $1{,}33 \times \sin 60^\circ \approx 1{,}15$. Il faudrait $\sin i_2 \approx 1{,}15 > 1$, ce qui est impossible : il n'y a pas de rayon réfracté. Toute la lumière est réfléchie dans l'eau (réflexion totale).

3. Oui, il y a toujours un rayon réfléchi (faible tant qu'il existe un rayon réfracté). Pour $i_1 = 30^\circ$ : $r = 30^\circ$.

</details>

### Exercice 6 · ★★★★☆

Pour tester la loi de la réfraction, un groupe envoie un rayon de l'air dans un liquide et obtient :

| $i_1$ ($^\circ$) | $20$ | $40$ | $60$ | $80$ |
|---|---|---|---|---|
| $i_2$ ($^\circ$) | $15{,}0$ | $29{,}0$ | $40{,}5$ | $42{,}0$ |

1. Calculer $\dfrac{\sin i_1}{\sin i_2}$ pour chaque mesure (trois décimales).
2. Une mesure semble aberrante. Laquelle ? Proposer une erreur de lecture qui l'explique, et corriger la valeur.
3. Avec les mesures valables, estimer l'indice du liquide et l'identifier (eau $1{,}33$ ; glycérine $1{,}47$).
4. Proposer une méthode graphique plus rigoureuse pour tester la loi.

<details><summary>Corrigé</summary>

1. $\dfrac{\sin 20^\circ}{\sin 15{,}0^\circ} \approx 1{,}321$ ; $\dfrac{\sin 40^\circ}{\sin 29{,}0^\circ} \approx 1{,}326$ ; $\dfrac{\sin 60^\circ}{\sin 40{,}5^\circ} \approx 1{,}333$ ; $\dfrac{\sin 80^\circ}{\sin 42{,}0^\circ} \approx 1{,}472$.

2. La dernière : son rapport est très différent des trois autres. L'angle a probablement été mesuré par rapport à la surface au lieu de la normale : $90^\circ - 42{,}0^\circ = 48{,}0^\circ$. Avec $i_2 = 48{,}0^\circ$ : $\dfrac{\sin 80^\circ}{\sin 48{,}0^\circ} \approx 1{,}325$, cohérent.

3. Le rapport est quasi constant (loi vérifiée) : $n \approx 1{,}33$. Le liquide est de l'eau.

4. Tracer $\sin i_1$ en fonction de $\sin i_2$ (au tableur ou avec Python) : si les points sont alignés sur une droite passant par l'origine, la loi est vérifiée, et le coefficient directeur donne $n$.

</details>

### Exercice 7 · ★★★★★

Un faisceau de lumière blanche arrive depuis l'air sur la face d'un prisme de verre avec un angle d'incidence $i_1 = 60^\circ$. L'indice du verre vaut $n_R = 1{,}514$ pour la radiation rouge ($656\ \mathrm{nm}$) et $n_V = 1{,}530$ pour la radiation violette ($405\ \mathrm{nm}$).

1. Calculer la vitesse de chacune de ces radiations dans le verre. Laquelle est la plus rapide ?
2. Calculer l'angle de réfraction de chaque radiation à l'entrée du prisme (deux décimales).
3. Laquelle est la plus déviée ? En déduire l'origine de la dispersion de la lumière blanche.
4. Que verrait-on avec un faisceau laser rouge à la place de la lumière blanche ?
5. Pourquoi observe-t-on mieux la dispersion avec un prisme qu'avec une simple vitre à faces parallèles ?

<details><summary>Corrigé</summary>

1. $v_R = \dfrac{3{,}00 \times 10^8}{1{,}514} \approx 1{,}982 \times 10^8\ \mathrm{m\cdot s^{-1}}$ ; $v_V = \dfrac{3{,}00 \times 10^8}{1{,}530} \approx 1{,}961 \times 10^8\ \mathrm{m\cdot s^{-1}}$. Le rouge est (légèrement) plus rapide.

2. Rouge : $\sin i_2 = \dfrac{\sin 60^\circ}{1{,}514} \approx 0{,}5720$, $i_2 \approx 34{,}89^\circ$. Violet : $\sin i_2 = \dfrac{\sin 60^\circ}{1{,}530} \approx 0{,}5660$, $i_2 \approx 34{,}47^\circ$.

3. Le violet est réfracté plus près de la normale : il est plus dévié (déviation $60^\circ - 34{,}47^\circ \approx 25{,}53^\circ$ contre $60^\circ - 34{,}89^\circ \approx 25{,}11^\circ$ pour le rouge). L'indice du verre dépend de la longueur d'onde : chaque radiation de la lumière blanche est déviée différemment, les couleurs se séparent. C'est la dispersion.

4. Le laser est monochromatique : il serait dévié, mais pas décomposé ; on verrait une seule tache rouge.

5. Dans une vitre à faces parallèles, la seconde réfraction compense la première : les rayons ressortent parallèles au rayon incident et les couleurs se superposent à nouveau. Dans un prisme, les faces ne sont pas parallèles : la seconde réfraction accentue l'écart entre les couleurs.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Par rapport à quoi mesure-t-on les angles d'incidence et de réfraction ? <details><summary>Réponse</summary>Par rapport à la normale au dioptre</details>
2. Loi de la réflexion <details><summary>Réponse</summary>$r = i_1$, rayon réfléchi dans le plan d'incidence</details>
3. Loi de la réfraction <details><summary>Réponse</summary>$n_1 \sin i_1 = n_2 \sin i_2$</details>
4. Définition de l'indice optique <details><summary>Réponse</summary>$n = c / v$</details>
5. Unité de l'indice optique <details><summary>Réponse</summary>Aucune</details>
6. Indice de l'air, de l'eau <details><summary>Réponse</summary>$1{,}00$ ; $1{,}33$</details>
7. Un indice peut-il être inférieur à $1$ ? <details><summary>Réponse</summary>Non, car $v \leq c$</details>
8. Indice $2{,}0$ : vitesse de la lumière dans le milieu ? <details><summary>Réponse</summary>$1{,}5 \times 10^8\ \mathrm{m\cdot s^{-1}}$</details>
9. Rayon passant de l'air à l'eau : il se rapproche ou s'écarte de la normale ? <details><summary>Réponse</summary>Il se rapproche de la normale</details>
10. Rayon arrivant perpendiculairement à un dioptre <details><summary>Réponse</summary>Il n'est pas dévié</details>
11. Angle de $20^\circ$ avec la surface : angle d'incidence ? <details><summary>Réponse</summary>$70^\circ$</details>
12. Graphe à tracer pour tester la loi de la réfraction <details><summary>Réponse</summary>$\sin i_1$ en fonction de $\sin i_2$ : droite passant par l'origine</details>
13. Pourquoi un prisme disperse-t-il la lumière blanche ? <details><summary>Réponse</summary>L'indice du verre dépend de la longueur d'onde</details>
14. Quelle radiation a le plus grand indice dans le verre ? <details><summary>Réponse</summary>Le violet (le plus dévié)</details>

# Fiches méthodes

## Calculer un angle de réfraction

1. Faire un schéma : dioptre, normale en pointillés, rayon incident ; identifier $n_1$ (milieu d'incidence) et $n_2$.
2. Vérifier que $i_1$ est mesuré par rapport à la normale (sinon, prendre $90^\circ$ moins l'angle donné).
3. Calculer $\sin i_2 = \dfrac{n_1 \sin i_1}{n_2}$ avec la calculatrice en mode degrés.
4. Si $\sin i_2 \leq 1$, en déduire $i_2$ par $\sin^{-1}$ ; si $\sin i_2 > 1$, il n'y a pas de rayon réfracté (réflexion totale).
5. Contrôler : si $n_2 > n_1$, on doit trouver $i_2 < i_1$.

**Exemple d'application.** Air vers diamant ($n_2 = 2{,}42$), $i_1 = 30^\circ$ : $\sin i_2 = \dfrac{0{,}500}{2{,}42} \approx 0{,}207$, donc $i_2 \approx 11{,}9^\circ$, bien inférieur à $30^\circ$.

## Déterminer un indice de réfraction à partir de mesures

1. Mesurer $i_2$ pour au moins cinq valeurs de $i_1$ réparties entre $0^\circ$ et $80^\circ$.
2. Calculer $\sin i_1$ et $\sin i_2$ pour chaque mesure.
3. Tracer $\sin i_1$ en fonction de $\sin i_2$ (tableur ou Python) et modéliser par une droite.
4. Si les points sont alignés sur une droite passant par l'origine, la loi est vérifiée ; le coefficient directeur vaut $\dfrac{n_2}{n_1}$, soit $n_2$ si le premier milieu est l'air.
5. Comparer à des valeurs tabulées pour identifier le matériau.

**Exemple d'application.** Avec les mesures de la partie 5 du cours, le coefficient directeur vaut environ $1{,}48$ et l'ordonnée à l'origine est quasi nulle : $n \approx 1{,}5$, compatible avec le plexiglas.

## Passer de la vitesse à l'indice et inversement

1. Écrire $n = \dfrac{c}{v}$ avec $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$.
2. Pour trouver $v$ : $v = \dfrac{c}{n}$ ; pour trouver $n$ : diviser $c$ par $v$ exprimé en $\mathrm{m\cdot s^{-1}}$.
3. Contrôler : $n \geq 1$ et $v \leq c$.

**Exemple d'application.** Dans le plexiglas, $n = 1{,}49$ : $v = \dfrac{3{,}00 \times 10^8}{1{,}49} \approx 2{,}01 \times 10^8\ \mathrm{m\cdot s^{-1}}$.
