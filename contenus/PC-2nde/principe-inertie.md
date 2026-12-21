# Cours

## 1. Modèle du point matériel et bilan des forces

Pour étudier le mouvement d'ensemble d'un système, on le modélise par un **point matériel** : un point auquel on attribue toute la masse du système (en général son centre). On ne décrit alors ni sa rotation propre ni ses déformations.

Les actions exercées par le **milieu extérieur** sur le système sont modélisées par des **forces** (poids, réaction d'un support, tension d'un fil, frottements…). Pour un point matériel, toutes ces forces sont représentées à partir de ce point.

On s'intéresse à leur **somme vectorielle** $\sum \vec{F} = \vec{F}_1 + \vec{F}_2 + \ldots$ Deux forces **se compensent** si leur somme est nulle : même direction, même norme, sens opposés.

L'étude se fait dans le **référentiel terrestre**, considéré comme valable pour les mouvements de courte durée à la surface de la Terre.

> **Exemple.** Une valise de $15\ \mathrm{kg}$ posée sur le sol subit son poids ($P = 15 \times 9{,}8 \approx 1{,}5 \times 10^{2}\ \mathrm{N}$, vers le bas) et la réaction du sol (vers le haut). Si ces deux forces ont la même norme, leur somme est le vecteur nul.

## 2. Le principe d'inertie

**Principe d'inertie** (première loi de Newton) : dans le référentiel terrestre, si les forces qui s'exercent sur un système modélisé par un point matériel **se compensent** ($\sum \vec{F} = \vec{0}$), alors ce système est **immobile** ou en **mouvement rectiligne uniforme**, et réciproquement.

$$\sum \vec{F} = \vec{0} \iff \vec{v} \text{ constant}$$

Un système isolé (soumis à aucune force) ou pseudo-isolé (forces qui se compensent) **conserve son vecteur vitesse** : il ne s'arrête pas « tout seul ». S'il ralentit, c'est qu'une force (souvent des frottements) agit sur lui.

> **Exemple.** Un palet de hockey glisse sur la glace : son poids et la réaction de la glace se compensent, et les frottements sont très faibles. Sa vitesse reste quasi constante, par exemple $8{,}0\ \mathrm{m\cdot s^{-1}}$ : il parcourt $8{,}0 \times 2{,}5 = 20\ \mathrm{m}$ en $2{,}5\ \mathrm{s}$ en ligne droite.

## 3. Du mouvement aux forces

Si l'on **observe** qu'un système est immobile ou en mouvement rectiligne uniforme, on en **déduit** que les forces qui s'exercent sur lui se compensent. Cela permet de déterminer une force inconnue.

> **Exemple.** Un parachutiste de masse totale $80\ \mathrm{kg}$ descend verticalement à vitesse constante, parachute ouvert. Son mouvement est rectiligne uniforme : la force de frottement de l'air compense le poids. Elle est verticale, vers le haut, de norme $F = P = 80 \times 9{,}8 \approx 7{,}8 \times 10^{2}\ \mathrm{N}$.

## 4. Contraposée : forces et variation de la vitesse

**Contraposée du principe d'inertie** : si le vecteur vitesse d'un système **varie** (en norme, en direction ou les deux), alors les forces qui s'exercent sur lui **ne se compensent pas** : $\sum \vec{F} \neq \vec{0}$. Et inversement.

Entre deux instants voisins, la **variation du vecteur vitesse** $\Delta \vec{v} = \vec{v}_{i+1} - \vec{v}_i$ est liée à la somme des forces : $\Delta \vec{v}$ a **la même direction et le même sens** que $\sum \vec{F}$.

- La somme des forces est dans le sens du mouvement : le système **accélère**.
- Elle est dans le sens opposé : il **ralentit**.
- Elle est perpendiculaire à la vitesse : la **direction** du mouvement change (virage).

> **Exemple.** Une voiture qui roule à $90\ \mathrm{km\cdot h^{-1}}$ ($25\ \mathrm{m\cdot s^{-1}}$) en ligne droite freine : la norme de sa vitesse diminue, donc $\Delta \vec{v}$ est orientée vers l'arrière. La somme des forces est non nulle et dirigée vers l'arrière de la voiture.

## 5. La chute libre à une dimension

Un système est en **chute libre** lorsqu'il n'est soumis qu'à son **poids** (les frottements de l'air et la poussée d'Archimède sont négligeables). La somme des forces vaut $\vec{P}$ : elle n'est **jamais nulle**, donc le vecteur vitesse varie en permanence, avec $\Delta \vec{v}$ **vertical et vers le bas**.

- **Sans vitesse initiale** (objet lâché) : le mouvement est rectiligne vertical vers le bas, **accéléré** ; la vitesse augmente régulièrement.
- **Avec une vitesse initiale verticale vers le bas** : même chose, la vitesse augmente.
- **Avec une vitesse initiale verticale vers le haut** : l'objet monte en **ralentissant**, s'arrête un instant au sommet, puis redescend en accélérant. Au sommet, $\vec{v} = \vec{0}$ mais la somme des forces vaut toujours $\vec{P} \neq \vec{0}$.

> **Exemple.** Une bille lâchée est photographiée toutes les $50\ \mathrm{ms}$ ; ses positions sous le point de départ sont $0$ ; $1{,}2$ ; $4{,}9$ ; $11{,}0$ ; $19{,}6$ ; $30{,}6\ \mathrm{cm}$. Vitesses approchées : $0{,}24$ ; $0{,}74$ ; $1{,}22$ ; $1{,}72$ ; $2{,}20\ \mathrm{m\cdot s^{-1}}$. La vitesse augmente d'environ $0{,}5\ \mathrm{m\cdot s^{-1}}$ à chaque intervalle : $\Delta \vec{v}$ est vertical, vers le bas, comme le poids.

## 6. Idées fausses à éviter

- « Il faut une force pour entretenir un mouvement » : **faux**. Un mouvement rectiligne uniforme se maintient sans force résultante ; c'est la **variation** de la vitesse qui nécessite une force résultante.
- « La force est toujours dans le sens du mouvement » : **faux**. Lors d'un lancer vers le haut, la balle monte alors que la seule force (le poids) est dirigée vers le bas.
- « Au sommet de la trajectoire, aucune force ne s'exerce » : **faux**, le poids s'exerce toujours.
- « Un objet en mouvement circulaire uniforme subit des forces qui se compensent » : **faux**, son vecteur vitesse change de direction.

> **Exemple.** Une voiture roule à $25\ \mathrm{m\cdot s^{-1}}$ constants sur une route droite : la force motrice compense exactement les frottements ; la somme des forces est nulle, bien que la voiture avance.

# Exercices

### Exercice 1 · ★☆☆☆☆

Un livre de masse $0{,}80\ \mathrm{kg}$ est posé immobile sur une table horizontale ($g = 9{,}8\ \mathrm{N\cdot kg^{-1}}$).

1. Faire le bilan des forces qui s'exercent sur le livre.
2. Que peut-on dire de ces forces d'après le principe d'inertie ? En déduire la norme de la réaction de la table.

<details><summary>Corrigé</summary>

1. Le poids $\vec{P}$ (vertical, vers le bas) et la réaction de la table $\vec{R}$ (verticale, vers le haut).

2. Le livre est immobile dans le référentiel terrestre : d'après le principe d'inertie, les forces se compensent, $\vec{P} + \vec{R} = \vec{0}$. Donc $R = P = 0{,}80 \times 9{,}8 \approx 7{,}8\ \mathrm{N}$.

</details>

### Exercice 2 · ★★☆☆☆

Une voiture roule à $90\ \mathrm{km\cdot h^{-1}}$ sur une autoroute.

1. Sur une portion rectiligne, sa vitesse reste constante. Que peut-on dire des forces qui s'exercent sur elle ?
2. Elle aborde ensuite un virage à vitesse de même valeur. Les forces se compensent-elles ? Justifier.

<details><summary>Corrigé</summary>

1. Mouvement rectiligne uniforme : d'après le principe d'inertie, les forces se compensent ($\sum \vec{F} = \vec{0}$).

2. Dans le virage, la **direction** du vecteur vitesse change, même si sa norme est constante. D'après la contraposée du principe d'inertie, les forces **ne se compensent pas**.

</details>

### Exercice 3 · ★★☆☆☆

Un palet de curling est lancé sur la glace. Il glisse en ligne droite en ralentissant très lentement, puis s'arrête.

1. Pourquoi le mouvement est-il presque rectiligne uniforme juste après le lancer ?
2. Que peut-on dire de la somme des forces pendant le ralentissement ? Quelle force en est responsable, et quel est son sens ?

<details><summary>Corrigé</summary>

1. Le poids et la réaction de la glace se compensent, et les frottements sont très faibles : les forces se compensent presque, donc le vecteur vitesse est presque constant.

2. Le vecteur vitesse diminue en norme : la somme des forces n'est pas nulle (contraposée du principe d'inertie). Elle est due aux **frottements**, de sens **opposé** au mouvement, comme $\Delta \vec{v}$.

</details>

### Exercice 4 · ★★★☆☆

Un parachutiste de masse totale $95\ \mathrm{kg}$ saute d'un avion. On distingue trois phases verticales :

- phase 1 : sa vitesse augmente ;
- phase 2 : il chute à vitesse constante ($55\ \mathrm{m\cdot s^{-1}}$) ;
- phase 3 : après ouverture du parachute, il descend à $5{,}0\ \mathrm{m\cdot s^{-1}}$ constants.

1. Comparer, dans chaque phase, la norme de la force de frottement de l'air $F$ à celle du poids $P$.
2. Calculer $F$ pendant la phase 3 ($g = 9{,}8\ \mathrm{N\cdot kg^{-1}}$).

<details><summary>Corrigé</summary>

1. Phase 1 : la vitesse augmente vers le bas, $\Delta \vec{v}$ est vers le bas donc la somme des forces aussi : $F < P$.
Phases 2 et 3 : mouvement rectiligne uniforme, les forces se compensent : $F = P$.

2. $F = P = 95 \times 9{,}8 \approx 9{,}3 \times 10^{2}\ \mathrm{N}$. (La force a la même valeur qu'en phase 2, mais elle est obtenue à une vitesse bien plus faible grâce à la grande surface du parachute.)

</details>

### Exercice 5 · ★★★☆☆

Une balle est lâchée sans vitesse initiale. Une vidéo ($\tau = 40\ \mathrm{ms}$) donne ses positions successives sous le point de lâcher :

| Point | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ | $M_6$ |
|---|---|---|---|---|---|---|---|
| $y$ ($\mathrm{mm}$) | $0$ | $7{,}8$ | $31{,}4$ | $70{,}6$ | $125{,}4$ | $196{,}0$ | $282{,}2$ |

1. Calculer les vitesses approchées $v_0$ à $v_5$.
2. Calculer les variations de vitesse entre deux points successifs. Que constate-t-on ?
3. Donner la direction et le sens de $\Delta \vec{v}$. Relier ce résultat aux forces exercées sur la balle, supposée en chute libre.

<details><summary>Corrigé</summary>

1. $v_i \approx \dfrac{y_{i+1} - y_i}{\tau}$ : $v_0 = \dfrac{7{,}8 \times 10^{-3}}{0{,}040} \approx 0{,}20\ \mathrm{m\cdot s^{-1}}$, puis $v_1 \approx 0{,}59$ ; $v_2 \approx 0{,}98$ ; $v_3 \approx 1{,}37$ ; $v_4 \approx 1{,}77$ ; $v_5 \approx 2{,}16\ \mathrm{m\cdot s^{-1}}$.

2. Les écarts valent environ $0{,}39\ \mathrm{m\cdot s^{-1}}$ à chaque intervalle : la vitesse augmente **régulièrement**, le mouvement est rectiligne accéléré.

3. $\Delta \vec{v}$ est **vertical, vers le bas**. La balle n'est soumise qu'à son poids, vertical vers le bas : la somme des forces est non nulle et a même direction et même sens que $\Delta \vec{v}$, conformément à la contraposée du principe d'inertie.

</details>

### Exercice 6 · ★★★★☆

Une balle est lancée verticalement vers le haut. On pointe ses positions (hauteur au-dessus du point de lancer) toutes les $\tau = 0{,}10\ \mathrm{s}$ :

| Point | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ | $M_6$ | $M_7$ |
|---|---|---|---|---|---|---|---|---|
| $z$ ($\mathrm{cm}$) | $0$ | $35{,}1$ | $60{,}4$ | $75{,}9$ | $81{,}6$ | $77{,}5$ | $63{,}6$ | $39{,}9$ |

L'axe $(Oz)$ est vertical, orienté vers le haut. On néglige l'action de l'air.

1. Calculer les coordonnées $v_z$ approchées de $M_0$ à $M_6$. Interpréter leur signe.
2. Calculer $\Delta v_z$ entre deux points successifs. Conclure sur la direction et le sens de $\Delta \vec{v}$.
3. Un élève affirme : « au sommet, la vitesse est nulle donc aucune force ne s'exerce ». Le réfuter.

<details><summary>Corrigé</summary>

1. $v_z \approx \dfrac{z_{i+1} - z_i}{\tau}$ : $3{,}51$ ; $2{,}53$ ; $1{,}55$ ; $0{,}57$ ; $-0{,}41$ ; $-1{,}39$ ; $-2{,}37\ \mathrm{m\cdot s^{-1}}$. Positif : la balle monte ; négatif : elle descend. Elle atteint son sommet entre $M_3$ et $M_5$.

2. $\Delta v_z = -0{,}98\ \mathrm{m\cdot s^{-1}}$ à chaque intervalle, à la montée comme à la descente. $\Delta \vec{v}$ est donc toujours **vertical, vers le bas** : la balle ralentit en montant et accélère en descendant.

3. Le poids s'exerce en permanence, y compris au sommet. La somme des forces vaut $\vec{P} \neq \vec{0}$ : c'est pourquoi la vitesse continue de varier et que la balle redescend au lieu de rester immobile.

</details>

### Exercice 7 · ★★★★★

Un satellite géostationnaire de masse $2{,}0 \times 10^{3}\ \mathrm{kg}$ décrit, dans le référentiel géocentrique, un cercle de rayon $r = 4{,}22 \times 10^{7}\ \mathrm{m}$ centré sur la Terre, à vitesse de valeur constante, en $T = 86\,164\ \mathrm{s}$ (un jour sidéral). Le référentiel géocentrique (centre de la Terre et trois étoiles lointaines) est adapté à l'étude des satellites ; on admet que le principe d'inertie et sa contraposée s'y appliquent. Données : $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$ ; $G = 6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$.

1. Calculer la valeur de sa vitesse.
2. Les forces qui s'exercent sur le satellite se compensent-elles ? Justifier.
3. Représenter $\vec{v}$ en deux positions voisines $M_1$ et $M_2$, puis construire $\Delta \vec{v} = \vec{v}_2 - \vec{v}_1$ en $M_1$. Vers où pointe-t-il approximativement ?
4. Le satellite n'est soumis qu'à l'attraction de la Terre. Calculer sa norme et vérifier la cohérence de sa direction avec la question 3.

<details><summary>Corrigé</summary>

1. $v = \dfrac{2\pi r}{T} = \dfrac{2\pi \times 4{,}22 \times 10^{7}}{86\,164} \approx 3{,}08 \times 10^{3}\ \mathrm{m\cdot s^{-1}}$.

2. Non : la valeur de la vitesse est constante, mais sa **direction** change (trajectoire circulaire). D'après la contraposée du principe d'inertie, la somme des forces est non nulle.

3. Les vecteurs vitesse sont tangents au cercle, de même longueur. En reportant $\vec{v}_2$ à partir de $M_1$ et en construisant $\vec{v}_2 - \vec{v}_1$, on obtient un vecteur dirigé approximativement **vers le centre de la Terre**.

4. $F = G\,\dfrac{M_T\, m}{r^2} = 6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24} \times 2{,}0 \times 10^{3}}{(4{,}22 \times 10^{7})^2} \approx 4{,}5 \times 10^{2}\ \mathrm{N}$. Cette force est dirigée vers le centre de la Terre, comme $\Delta \vec{v}$ : c'est cohérent.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Énoncer le principe d'inertie <details><summary>Réponse</summary>Si les forces se compensent, le système est immobile ou en mouvement rectiligne uniforme, et réciproquement</details>
2. Que signifie « deux forces se compensent » ? <details><summary>Réponse</summary>Leur somme est nulle : même direction, même norme, sens opposés</details>
3. Un objet est immobile. Que dire des forces ? <details><summary>Réponse</summary>Elles se compensent</details>
4. Un objet ralentit en ligne droite. Les forces se compensent-elles ? <details><summary>Réponse</summary>Non (contraposée du principe d'inertie)</details>
5. Faut-il une force pour maintenir un mouvement rectiligne uniforme ? <details><summary>Réponse</summary>Non, la somme des forces y est nulle</details>
6. Sens de $\Delta \vec{v}$ par rapport à $\sum \vec{F}$ <details><summary>Réponse</summary>Même direction et même sens</details>
7. Définition de la chute libre <details><summary>Réponse</summary>Mouvement d'un système soumis uniquement à son poids</details>
8. Direction et sens de $\Delta \vec{v}$ en chute libre <details><summary>Réponse</summary>Vertical, vers le bas</details>
9. Balle lancée vers le haut : forces au sommet ? <details><summary>Réponse</summary>Le poids seul, non nul</details>
10. Mouvement circulaire uniforme : forces compensées ? <details><summary>Réponse</summary>Non, la direction de la vitesse change</details>
11. Parachutiste de $70\ \mathrm{kg}$ à vitesse constante : norme des frottements ? <details><summary>Réponse</summary>$70 \times 9{,}8 \approx 6{,}9 \times 10^{2}\ \mathrm{N}$</details>
12. Voiture à vitesse constante en ligne droite : force motrice et frottements ? <details><summary>Réponse</summary>Ils se compensent (même norme, sens opposés)</details>
13. Pourquoi un palet finit-il par s'arrêter sur la glace ? <details><summary>Réponse</summary>À cause des frottements, opposés au mouvement</details>

# Fiches méthodes

## Déduire les forces du mouvement

1. Définir le système, le modéliser par un point matériel, préciser le référentiel (terrestre).
2. Décrire le mouvement : immobile, rectiligne uniforme, ou vecteur vitesse variable.
3. Si immobile ou rectiligne uniforme : écrire $\sum \vec{F} = \vec{0}$ et en déduire la force inconnue (même direction, même norme, sens opposé à la résultante des autres).
4. Sinon : conclure $\sum \vec{F} \neq \vec{0}$, de même sens que $\Delta \vec{v}$.

**Exemple d'application.** Une caisse de $40\ \mathrm{kg}$ montée à vitesse constante par une grue, câble vertical : mouvement rectiligne uniforme, donc $T = P = 40 \times 9{,}8 \approx 3{,}9 \times 10^{2}\ \mathrm{N}$.

## Prévoir le mouvement à partir des forces

1. Faire le bilan des forces et construire leur somme.
2. Si la somme est nulle : le vecteur vitesse est conservé (immobile reste immobile, mouvement rectiligne uniforme continue).
3. Si elle n'est pas nulle : le vecteur vitesse varie, $\Delta \vec{v}$ a le sens de $\sum \vec{F}$.
4. Comparer le sens de $\sum \vec{F}$ à celui de $\vec{v}$ : même sens → accélération ; sens opposé → ralentissement ; perpendiculaire → changement de direction.

**Exemple d'application.** Une balle lancée vers le haut n'est soumise qu'à son poids : $\sum \vec{F}$ vers le bas, opposée à $\vec{v}$, donc la balle ralentit en montant.

## Construire et interpréter $\Delta \vec{v}$ sur une chronophotographie

1. Calculer $\vec{v}_i \approx \dfrac{\overrightarrow{M_iM_{i+1}}}{\tau}$ en deux points voisins $M_i$ et $M_{i+1}$.
2. Reporter $\vec{v}_{i+1}$ à partir de $M_i$ et tracer $\Delta \vec{v} = \vec{v}_{i+1} - \vec{v}_i$ (de l'extrémité de $\vec{v}_i$ à celle de $\vec{v}_{i+1}$).
3. Si $\Delta \vec{v} = \vec{0}$ : les forces se compensent ; sinon $\sum \vec{F}$ a la direction et le sens de $\Delta \vec{v}$.

**Exemple d'application.** Sur un axe vertical, $v_3 = 1{,}20\ \mathrm{m\cdot s^{-1}}$ et $v_4 = 1{,}60\ \mathrm{m\cdot s^{-1}}$ vers le bas : $\Delta v = 0{,}40\ \mathrm{m\cdot s^{-1}}$ vers le bas, la somme des forces est dirigée vers le bas.
