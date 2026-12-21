# Cours

## 1. Position et vitesse

On étudie le mouvement d'un **système modélisé par un point matériel** $M$ dans un **référentiel** choisi (souvent terrestre). Une **chronophotographie** ou une vidéo donne les positions successives $M_0, M_1, M_2, \ldots$ à intervalles de temps réguliers $\Delta t$.

Le **vecteur vitesse** au point $M_i$ est estimé par :

$$\vec{v}_i \approx \frac{\overrightarrow{M_i M_{i+1}}}{\Delta t}$$

Il est tangent à la trajectoire, dans le sens du mouvement, de valeur $v_i = \dfrac{M_i M_{i+1}}{\Delta t}$ (en $\mathrm{m\cdot s^{-1}}$).

> **Exemple.** Deux positions successives distantes de $3{,}0\ \mathrm{cm}$, avec $\Delta t = 40\ \mathrm{ms}$ : $v = \dfrac{0{,}030}{0{,}040} = 0{,}75\ \mathrm{m\cdot s^{-1}}$.

## 2. Vecteur variation de vitesse

Le **vecteur variation de vitesse** entre deux instants voisins est :

$$\Delta\vec{v}_i = \vec{v}_{i+1} - \vec{v}_i$$

**Construction** : on trace $\vec{v}_{i+1}$ et $-\vec{v}_i$ à partir d'un même point, puis on les additionne bout à bout ; on représente $\Delta\vec{v}_i$ au point $M_i$ (ou entre $M_i$ et $M_{i+1}$).

- Mouvement **rectiligne uniforme** : $\Delta\vec{v} = \vec{0}$.
- Mouvement rectiligne **accéléré** : $\Delta\vec{v}$ dans le sens du mouvement ; **ralenti** : en sens inverse.
- Mouvement **circulaire uniforme** : la valeur de la vitesse est constante, mais pas sa direction ; $\Delta\vec{v}$ est dirigé **vers le centre**.

En coordonnées : $\Delta v_x = v_{x,i+1} - v_{x,i}$ et $\Delta v_y = v_{y,i+1} - v_{y,i}$.

## 3. Relation approchée entre forces et variation de vitesse

Pour un système de masse $m$ constante, entre deux instants voisins séparés de $\Delta t$ :

$$m\,\frac{\Delta \vec{v}}{\Delta t} \approx \sum \vec{F}$$

C'est une **forme approchée de la deuxième loi de Newton**. Conséquences :

- $\Delta\vec{v}$ a **même direction et même sens** que la somme des forces $\sum\vec{F}$ ;
- si $\sum\vec{F} = \vec{0}$, alors $\Delta\vec{v} = \vec{0}$ : on retrouve le **principe d'inertie** ;
- plus $\Delta t$ est petit, meilleure est l'approximation.

> **Exemple.** Une voiture de $1200\ \mathrm{kg}$ soumise à une force résultante de $3000\ \mathrm{N}$ vers l'avant pendant $\Delta t = 0{,}50\ \mathrm{s}$ : $\Delta v = \dfrac{\sum F \times \Delta t}{m} = \dfrac{3000 \times 0{,}50}{1200} = 1{,}25\ \mathrm{m\cdot s^{-1}}$.

## 4. Rôle de la masse

Pour une même force appliquée pendant la même durée :

$$\Delta v = \frac{\sum F \times \Delta t}{m}$$

La variation de vitesse est **inversement proportionnelle à la masse**. La masse traduit l'**inertie** du système, sa « résistance » à la modification de son mouvement : il est plus difficile de mettre en mouvement (ou d'arrêter) un camion qu'un vélo.

## 5. Exploiter une chronophotographie

La relation approchée s'utilise dans **deux sens** :

1. **Forces connues → mouvement** : on estime $\Delta\vec{v} = \dfrac{\sum\vec{F}}{m}\,\Delta t$, puis la vitesse suivante $\vec{v}_{i+1} = \vec{v}_i + \Delta\vec{v}$.
2. **Mouvement connu → forces** : on mesure $\Delta\vec{v}$ sur la chronophotographie et on en déduit $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$.

> **Exemple.** Une balle en chute verticale passe de $2{,}00\ \mathrm{m\cdot s^{-1}}$ à $2{,}49\ \mathrm{m\cdot s^{-1}}$ en $\Delta t = 0{,}050\ \mathrm{s}$ : $\dfrac{\Delta v}{\Delta t} = \dfrac{0{,}49}{0{,}050} \approx 9{,}8\ \mathrm{m\cdot s^{-1}}$ par seconde, vers le bas. Donc $\sum\vec{F} \approx m\vec{g}$ : seul le poids agit, c'est une **chute libre**.

## 6. Simulation avec Python

En répétant le calcul pas à pas, on **simule** un mouvement : à chaque pas, on calcule les forces, on met à jour la vitesse ($v \leftarrow v + \dfrac{\sum F}{m}\Delta t$), puis la position ($x \leftarrow x + v\,\Delta t$).

```python
m, g, k = 80, 9.81, 0.25
dt = 0.01
v, z = 0, 0
for i in range(3000):
    F = m * g - k * v**2
    v = v + F / m * dt
    z = z + v * dt
print(v)
```

Ce programme simule la chute verticale d'un parachutiste (axe vers le bas) soumis à son poids et à une force de frottement $k v^2$. Plus le pas `dt` est petit, plus la simulation est précise.

# Exercices

### Exercice 1 · ★☆☆☆☆

Un chariot de masse $m = 0{,}50\ \mathrm{kg}$ se déplace en ligne droite. Sa vitesse passe de $3{,}0\ \mathrm{m\cdot s^{-1}}$ à $4{,}5\ \mathrm{m\cdot s^{-1}}$ en $\Delta t = 0{,}10\ \mathrm{s}$. Estimer la somme des forces qu'il subit.

<details><summary>Corrigé</summary>

$\Delta v = 4{,}5 - 3{,}0 = 1{,}5\ \mathrm{m\cdot s^{-1}}$, dans le sens du mouvement. $\sum F \approx m\,\dfrac{\Delta v}{\Delta t} = 0{,}50 \times \dfrac{1{,}5}{0{,}10} = 7{,}5\ \mathrm{N}$, dans le sens du mouvement.

</details>

### Exercice 2 · ★★☆☆☆

Un ballon de masse $m = 0{,}20\ \mathrm{kg}$ est lancé. Dans un repère $(Ox$ horizontal, $Oy$ vertical vers le haut$)$, on mesure $\vec{v}_1 = (3{,}0\ ;\ 2{,}00)$ puis, $0{,}10\ \mathrm{s}$ plus tard, $\vec{v}_2 = (3{,}0\ ;\ 1{,}02)$ (en $\mathrm{m\cdot s^{-1}}$).

1. Calculer les coordonnées de $\Delta\vec{v}$.
2. En déduire la somme des forces. Quelle force est-ce vraisemblablement ?

<details><summary>Corrigé</summary>

1. $\Delta v_x = 3{,}0 - 3{,}0 = 0$ ; $\Delta v_y = 1{,}02 - 2{,}00 = -0{,}98\ \mathrm{m\cdot s^{-1}}$ : $\Delta\vec{v}$ est vertical, vers le bas.

2. $\sum F \approx 0{,}20 \times \dfrac{0{,}98}{0{,}10} \approx 1{,}96\ \mathrm{N}$, verticale vers le bas. C'est le poids : $P = mg = 0{,}20 \times 9{,}81 \approx 1{,}96\ \mathrm{N}$. Les frottements de l'air sont négligeables.

</details>

### Exercice 3 · ★★☆☆☆

On pousse successivement un chariot vide ($20\ \mathrm{kg}$) puis chargé ($80\ \mathrm{kg}$), initialement immobiles, avec la même force horizontale résultante de $200\ \mathrm{N}$ pendant $0{,}50\ \mathrm{s}$. Calculer la vitesse atteinte dans chaque cas et conclure sur le rôle de la masse.

<details><summary>Corrigé</summary>

$\Delta v = \dfrac{\sum F \,\Delta t}{m}$ : vide, $\Delta v = \dfrac{200 \times 0{,}50}{20} = 5{,}0\ \mathrm{m\cdot s^{-1}}$ ; chargé, $\Delta v = \dfrac{200 \times 0{,}50}{80} = 1{,}25\ \mathrm{m\cdot s^{-1}}$.
La masse est 4 fois plus grande, la variation de vitesse est 4 fois plus petite : la masse mesure l'inertie.

</details>

### Exercice 4 · ★★★☆☆

Un palet de masse $0{,}30\ \mathrm{kg}$ glisse sur une table horizontale. Chronophotographie ($\Delta t = 40\ \mathrm{ms}$), positions le long de l'axe du mouvement :

| Point | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ |
|---|---|---|---|---|---|
| $x$ (cm) | 0 | 4,0 | 7,6 | 10,8 | 13,6 |

1. Calculer $v_0$, $v_1$, $v_2$, $v_3$ avec $v_i = \dfrac{M_i M_{i+1}}{\Delta t}$.
2. Calculer les variations de vitesse. Que constate-t-on ?
3. En déduire la force de frottement exercée par la table (le poids et la réaction normale se compensent).

<details><summary>Corrigé</summary>

1. $v_0 = \dfrac{0{,}040}{0{,}040} = 1{,}00\ \mathrm{m\cdot s^{-1}}$ ; $v_1 = \dfrac{0{,}036}{0{,}040} = 0{,}90$ ; $v_2 = 0{,}80$ ; $v_3 = 0{,}70\ \mathrm{m\cdot s^{-1}}$.

2. $\Delta v = -0{,}10\ \mathrm{m\cdot s^{-1}}$ à chaque intervalle : $\Delta\vec{v}$ est constant, opposé au mouvement (mouvement ralenti).

3. $f \approx m\,\dfrac{|\Delta v|}{\Delta t} = 0{,}30 \times \dfrac{0{,}10}{0{,}040} = 0{,}75\ \mathrm{N}$, horizontale, opposée au mouvement.

</details>

### Exercice 5 · ★★★☆☆

Une cabine d'ascenseur de masse $800\ \mathrm{kg}$ démarre vers le haut : sa vitesse passe de $0$ à $1{,}5\ \mathrm{m\cdot s^{-1}}$ en $2{,}0\ \mathrm{s}$, de façon régulière. Elle est soumise à son poids et à la tension $\vec{T}$ du câble ($g = 9{,}81\ \mathrm{N\cdot kg^{-1}}$).

1. Quel est le sens de $\sum\vec{F}$ ? Comparer $T$ et $P$.
2. Calculer $T$.

<details><summary>Corrigé</summary>

1. $\Delta\vec{v}$ est vers le haut, donc $\sum\vec{F} = \vec{T} + \vec{P}$ aussi : $T > P$.

2. Axe vertical vers le haut : $T - mg = m\,\dfrac{\Delta v}{\Delta t}$, donc $T = 800 \times \left(\dfrac{1{,}5}{2{,}0} + 9{,}81\right) \approx 8{,}4 \times 10^{3}\ \mathrm{N}$ (contre $P \approx 7{,}8 \times 10^{3}\ \mathrm{N}$).

</details>

### Exercice 6 · ★★★★☆

Une balle de $0{,}10\ \mathrm{kg}$, attachée à un fil, tourne sur un cercle horizontal de rayon $0{,}50\ \mathrm{m}$ à la vitesse constante $v = 2{,}0\ \mathrm{m\cdot s^{-1}}$. Entre deux instants séparés de $\Delta t = 0{,}10\ \mathrm{s}$, le vecteur vitesse tourne d'un angle $\alpha = 0{,}40\ \mathrm{rad}$ (environ $23°$).

1. Le mouvement est uniforme : la somme des forces est-elle nulle ? Justifier.
2. Construire $\Delta\vec{v}$ et montrer que sa valeur vaut $2v\sin(\alpha/2)$. La calculer.
3. Estimer la valeur et la direction de la force exercée par le fil (on néglige le poids devant elle).

<details><summary>Corrigé</summary>

1. Non : la direction de $\vec{v}$ change, donc $\Delta\vec{v} \neq \vec{0}$ et $\sum\vec{F} \neq \vec{0}$.

2. $\vec{v}_1$ et $\vec{v}_2$ ont même valeur $v$ et font l'angle $\alpha$ : le triangle formé par $\vec{v}_1$, $\vec{v}_2$ et $\Delta\vec{v}$ est isocèle, de base $\Delta v = 2v\sin(\alpha/2) = 2 \times 2{,}0 \times \sin(0{,}20) \approx 0{,}79\ \mathrm{m\cdot s^{-1}}$. $\Delta\vec{v}$ est dirigé vers le centre du cercle.

3. $F \approx m\,\dfrac{\Delta v}{\Delta t} = 0{,}10 \times \dfrac{0{,}79}{0{,}10} \approx 0{,}79\ \mathrm{N}$, dirigée vers le centre : le fil « tire » la balle vers le centre.

</details>

### Exercice 7 · ★★★★★

On utilise le programme Python de la partie 6 du cours (parachutiste de $80\ \mathrm{kg}$, axe vertical vers le bas, frottement $k v^2$ avec $k = 0{,}25\ \mathrm{kg\cdot m^{-1}}$).

1. Que représentent les lignes `F = m * g - k * v**2` et `v = v + F / m * dt` ?
2. Quelle durée de chute est simulée ?
3. Au bout d'un certain temps, la vitesse affichée n'évolue plus. Expliquer, puis calculer cette vitesse limite.
4. Comment modifier le programme pour afficher aussi la distance parcourue ?

<details><summary>Corrigé</summary>

1. La première calcule la somme des forces (poids vers le bas moins frottement vers le haut). La seconde applique la relation approchée : $\Delta v = \dfrac{\sum F}{m}\,\Delta t$, ajoutée à la vitesse précédente.

2. $3000$ pas de $0{,}01\ \mathrm{s}$ : $30\ \mathrm{s}$.

3. Quand $k v^2 = mg$, la somme des forces est nulle, donc $\Delta v = 0$ : la vitesse reste constante. $v_{\lim} = \sqrt{\dfrac{mg}{k}} = \sqrt{\dfrac{80 \times 9{,}81}{0{,}25}} \approx 56\ \mathrm{m\cdot s^{-1}}$ (environ $200\ \mathrm{km\cdot h^{-1}}$). La simulation donne bien $\approx 56\ \mathrm{m\cdot s^{-1}}$.

4. La variable `z` contient déjà la distance parcourue : il suffit d'ajouter `print(z)` à la fin.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Estimation du vecteur vitesse en $M_i$ <details><summary>Réponse</summary>$\vec{v}_i \approx \overrightarrow{M_i M_{i+1}} / \Delta t$</details>
2. Définition du vecteur variation de vitesse <details><summary>Réponse</summary>$\Delta\vec{v}_i = \vec{v}_{i+1} - \vec{v}_i$</details>
3. Relation approchée entre forces et vitesse <details><summary>Réponse</summary>$m\,\Delta\vec{v}/\Delta t \approx \sum\vec{F}$</details>
4. Sens de $\Delta\vec{v}$ par rapport à $\sum\vec{F}$ <details><summary>Réponse</summary>Même direction, même sens</details>
5. $\Delta\vec{v}$ pour un mouvement rectiligne uniforme <details><summary>Réponse</summary>$\vec{0}$</details>
6. Si $\sum\vec{F} = \vec{0}$, on retrouve… <details><summary>Réponse</summary>Le principe d'inertie</details>
7. Mouvement rectiligne ralenti : sens de $\Delta\vec{v}$ <details><summary>Réponse</summary>Opposé au mouvement</details>
8. Mouvement circulaire uniforme : direction de $\Delta\vec{v}$ <details><summary>Réponse</summary>Vers le centre du cercle</details>
9. Même force, masse doublée : $\Delta v$ est… <details><summary>Réponse</summary>divisé par 2</details>
10. $m = 2{,}0\ \mathrm{kg}$, $\sum F = 10\ \mathrm{N}$, $\Delta t = 0{,}10\ \mathrm{s}$ : $\Delta v$ ? <details><summary>Réponse</summary>$0{,}50\ \mathrm{m\cdot s^{-1}}$</details>
11. En chute libre, $\Delta v / \Delta t$ vaut… <details><summary>Réponse</summary>$g \approx 9{,}81\ \mathrm{m\cdot s^{-1}}$ par seconde, vers le bas</details>
12. Grandeur qui mesure l'inertie d'un système <details><summary>Réponse</summary>Sa masse</details>

# Fiches méthodes

## Construire un vecteur variation de vitesse

1. Calculer $v_i = \dfrac{M_i M_{i+1}}{\Delta t}$ et $v_{i+1} = \dfrac{M_{i+1} M_{i+2}}{\Delta t}$ (distances mesurées, converties avec l'échelle).
2. Tracer $\vec{v}_i$ et $\vec{v}_{i+1}$ tangents à la trajectoire, avec une échelle de vitesse choisie.
3. Depuis un même point, tracer $\vec{v}_{i+1}$ puis, à son extrémité, $-\vec{v}_i$ : le vecteur somme est $\Delta\vec{v}_i$.
4. Mesurer sa longueur et la convertir avec l'échelle des vitesses.

> **Exemple.** Avec l'échelle $1\ \mathrm{cm} \leftrightarrow 0{,}5\ \mathrm{m\cdot s^{-1}}$, un $\Delta\vec{v}$ de $1{,}2\ \mathrm{cm}$ représente $0{,}6\ \mathrm{m\cdot s^{-1}}$.

## Utiliser la relation approchée de Newton

1. Définir le **système**, le **référentiel**, faire l'**inventaire des forces**.
2. Choisir un axe (orienté dans le sens du mouvement ou vers le haut).
3. **Forces connues** : $\Delta v = \dfrac{\sum F}{m}\,\Delta t$, puis $v_{i+1} = v_i + \Delta v$.
4. **Mouvement connu** : $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$, puis en déduire la force inconnue.
5. Vérifier que $\Delta\vec{v}$ et $\sum\vec{F}$ ont le même sens.

> **Exemple.** Une balle de $0{,}50\ \mathrm{kg}$ en chute libre pendant $0{,}10\ \mathrm{s}$ : $\Delta v = \dfrac{0{,}50 \times 9{,}81}{0{,}50} \times 0{,}10 \approx 0{,}98\ \mathrm{m\cdot s^{-1}}$, vers le bas.

## Simuler un mouvement avec Python

1. Initialiser les constantes ($m$, $g$…), le pas de temps `dt` et les conditions initiales (`v`, `z`).
2. Dans une boucle : calculer la somme des forces `F` à partir de l'état actuel.
3. Mettre à jour la vitesse : `v = v + F / m * dt`.
4. Mettre à jour la position : `z = z + v * dt`.
5. Afficher ou stocker les valeurs (listes) pour tracer $v(t)$ ; réduire `dt` pour vérifier que le résultat ne change plus.

> **Exemple.** Sans frottement (`k = 0`), la vitesse affichée après $1{,}0\ \mathrm{s}$ (100 pas de $0{,}01\ \mathrm{s}$) vaut $9{,}81\ \mathrm{m\cdot s^{-1}}$ : on retrouve $\Delta v = g\,\Delta t$.
