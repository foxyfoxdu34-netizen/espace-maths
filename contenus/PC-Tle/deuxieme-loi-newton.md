# Cours

## 1. Système et centre de masse

On modélise un système par son **centre de masse** $G$ (ou centre d'inertie) : c'est le seul point dont le mouvement est simple quand le système tourne sur lui-même. Pour un objet homogène possédant des éléments de symétrie, $G$ est sur ces éléments (centre d'une sphère, milieu d'une tige). $G$ est plus proche des zones où la masse est concentrée ; il peut être **hors de la matière** (anneau, boomerang).

## 2. Référentiel galiléen

Un **référentiel galiléen** est un référentiel dans lequel le **principe d'inertie** est vérifié : un système isolé ou pseudo-isolé y est immobile ou en mouvement rectiligne uniforme.

- Le **référentiel terrestre** peut être considéré comme galiléen pour des mouvements courts (quelques minutes) et de faible étendue.
- Le **référentiel géocentrique** convient pour les satellites ; le **référentiel héliocentrique** pour les planètes.
- Un référentiel en mouvement rectiligne uniforme par rapport à un référentiel galiléen est galiléen ; un référentiel accéléré (voiture qui freine, manège) ne l'est pas.

## 3. Deuxième loi de Newton

Dans un référentiel galiléen, pour un système de masse $m$ constante :

$$\sum \vec{F}_{\text{ext}} = m\,\vec{a}_G$$

avec les forces en newtons ($\mathrm{N}$), $m$ en $\mathrm{kg}$ et $\vec{a}_G$ en $\mathrm{m\cdot s^{-2}}$.

Elle s'utilise dans les **deux sens** :

- forces connues $\Rightarrow$ on en déduit $\vec{a}_G$, puis le mouvement ;
- mouvement connu ($\vec{a}_G$) $\Rightarrow$ on en déduit la somme des forces (ou une force inconnue).

**Cas particulier : équilibre.** Si $G$ est immobile ou en mouvement rectiligne uniforme, $\vec{a}_G = \vec{0}$ et $\sum \vec{F}_{\text{ext}} = \vec{0}$ (on retrouve le principe d'inertie).

## 4. Forces usuelles

- **Poids** : $\vec{P} = m\,\vec{g}$, vertical vers le bas, $g \approx 9{,}81\ \mathrm{N\cdot kg^{-1}}$ à la surface de la Terre.
- **Réaction d'un support** $\vec{R}$ : perpendiculaire au support sans frottement (réaction normale $\vec{N}$) ; avec frottement, une composante tangentielle $\vec{f}$ s'oppose au glissement.
- **Tension d'un fil** $\vec{T}$ : le long du fil, du système vers le point d'attache.
- **Frottements fluides** : opposés à la vitesse.
- **Poussée d'Archimède** : verticale vers le haut (voir « Écoulement d'un fluide »).

> **Exemple.** Un skieur descend une piste inclinée de $\alpha = 20°$ sans frottement. Sur l'axe de la pente (vers le bas) : $m g\sin\alpha = m a$, donc $a = g\sin\alpha \approx 3{,}4\ \mathrm{m\cdot s^{-2}}$, indépendante de la masse.

# Exercices

### Exercice 1 · ★☆☆☆☆

Une caisse de $10\ \mathrm{kg}$ est tirée horizontalement par une force de $50\ \mathrm{N}$ ; les frottements valent $20\ \mathrm{N}$. Calculer son accélération (référentiel terrestre galiléen).

<details><summary>Corrigé</summary>

Sur l'axe horizontal : $50 - 20 = 10\,a$, donc $a = 3{,}0\ \mathrm{m\cdot s^{-2}}$. Verticalement, poids et réaction se compensent.

</details>

### Exercice 2 · ★★☆☆☆

Une voiture de $1200\ \mathrm{kg}$ a une accélération de $3{,}5\ \mathrm{m\cdot s^{-2}}$ sur une route horizontale. Quelle est la somme des forces horizontales qui s'exercent sur elle ?

<details><summary>Corrigé</summary>

$\sum F = m a = 1200 \times 3{,}5 = 4{,}2 \times 10^3\ \mathrm{N}$, dans le sens du mouvement.

</details>

### Exercice 3 · ★★☆☆☆

Le référentiel lié à un bus qui freine est-il galiléen ? Et celui lié à un train qui roule en ligne droite à vitesse constante ? Justifier.

<details><summary>Corrigé</summary>

Le bus qui freine a une accélération non nulle par rapport au sol : son référentiel n'est pas galiléen (un objet posé sur le sol du bus glisse vers l'avant sans force motrice). Le train en mouvement rectiligne uniforme par rapport au sol (galiléen) définit un référentiel galiléen.

</details>

### Exercice 4 · ★★★☆☆

Une personne de $70\ \mathrm{kg}$ se tient sur un pèse-personne dans un ascenseur. Calculer la force exercée par le plateau quand l'ascenseur a une accélération de $1{,}5\ \mathrm{m\cdot s^{-2}}$ : a) vers le haut ; b) vers le bas. ($g = 9{,}81\ \mathrm{N\cdot kg^{-1}}$)

<details><summary>Corrigé</summary>

Axe vertical vers le haut : $N - mg = m a_z$, donc $N = m(g + a_z)$.
a) $a_z = +1{,}5$ : $N = 70 \times 11{,}31 \approx 792\ \mathrm{N}$.
b) $a_z = -1{,}5$ : $N = 70 \times 8{,}31 \approx 582\ \mathrm{N}$.

</details>

### Exercice 5 · ★★★☆☆

Un skieur de $80\ \mathrm{kg}$ descend une pente inclinée de $20°$. Les frottements ont une valeur constante de $50\ \mathrm{N}$.

1. Faire le bilan des forces.
2. Calculer son accélération et la réaction normale de la piste.

<details><summary>Corrigé</summary>

1. Poids $\vec{P}$, réaction normale $\vec{N}$, frottements $\vec{f}$ (opposés au mouvement).

2. Axe de la pente vers le bas : $mg\sin 20° - f = ma$, $a = 9{,}81 \sin 20° - \dfrac{50}{80} \approx 3{,}36 - 0{,}63 \approx 2{,}7\ \mathrm{m\cdot s^{-2}}$.
Axe perpendiculaire : $N = mg\cos 20° \approx 737\ \mathrm{N}$.

</details>

### Exercice 6 · ★★★★☆

Un parachutiste ($m = 90\ \mathrm{kg}$, équipement compris) tombe verticalement. La force de frottement de l'air vaut $f = k v^2$ avec $k = 0{,}25\ \mathrm{kg\cdot m^{-1}}$.

1. Écrire la deuxième loi de Newton en projection sur un axe vertical vers le bas.
2. Montrer qu'il atteint une vitesse limite et la calculer.

<details><summary>Corrigé</summary>

1. $mg - kv^2 = m\,\dfrac{\mathrm{d}v}{\mathrm{d}t}$.

2. Quand $v$ augmente, $kv^2$ augmente et l'accélération diminue jusqu'à s'annuler : $v_{\lim} = \sqrt{\dfrac{mg}{k}} = \sqrt{\dfrac{90 \times 9{,}81}{0{,}25}} \approx 59\ \mathrm{m\cdot s^{-1}}$ (environ $214\ \mathrm{km\cdot h^{-1}}$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Énoncé de la deuxième loi de Newton <details><summary>Réponse</summary>$\sum \vec{F}_{\text{ext}} = m\,\vec{a}_G$, référentiel galiléen</details>
2. $\sum \vec{F} = \vec{0}$ : mouvement de $G$ <details><summary>Réponse</summary>Immobile ou rectiligne uniforme</details>
3. Référentiel adapté à l'étude d'un satellite terrestre <details><summary>Réponse</summary>Géocentrique</details>
4. Direction de la réaction d'un support sans frottement <details><summary>Réponse</summary>Perpendiculaire au support</details>
5. $m = 2\ \mathrm{kg}$, $\sum F = 10\ \mathrm{N}$ : $a$ <details><summary>Réponse</summary>$5\ \mathrm{m\cdot s^{-2}}$</details>
6. Poids d'un objet de $5\ \mathrm{kg}$ ($g = 9{,}8$) <details><summary>Réponse</summary>$49\ \mathrm{N}$</details>
7. Accélération sur un plan incliné d'angle $\alpha$ sans frottement <details><summary>Réponse</summary>$g\sin\alpha$</details>
8. Le centre de masse est-il toujours dans la matière ? <details><summary>Réponse</summary>Non (anneau, boomerang)</details>
9. Unité de la force <details><summary>Réponse</summary>Le newton ($\mathrm{N}$)</details>
10. Sens de $\sum \vec{F}$ par rapport à $\vec{a}_G$ <details><summary>Réponse</summary>Même direction, même sens</details>

# Fiches méthodes

## Appliquer la deuxième loi de Newton

1. **Définir le système** et le **référentiel** (supposé galiléen).
2. Faire le **bilan des forces** et les représenter sur un schéma.
3. Choisir un **repère** adapté (un axe dans le sens du mouvement).
4. Écrire $\sum \vec{F} = m\vec{a}_G$ puis **projeter** sur chaque axe, avec les signes.
5. Résoudre : accélération, force inconnue, puis équations horaires si demandé.

## Projeter une force sur des axes inclinés

Sur un plan incliné d'angle $\alpha$ (axe $x$ le long de la pente vers le bas, axe $y$ perpendiculaire vers le haut) :
$P_x = mg\sin\alpha$, $\;P_y = -mg\cos\alpha$ ; $\;N_x = 0$, $\;N_y = N$ ; $\;f_x = -f$.
