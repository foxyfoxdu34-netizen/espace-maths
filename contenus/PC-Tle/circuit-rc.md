# Cours

## 1. Intensité d'un courant en régime variable

L'intensité du courant est le **débit de charges** électriques à travers une section du circuit. En régime variable :

$$i(t) = \frac{\mathrm{d}q}{\mathrm{d}t}$$

avec $q$ en coulombs ($\mathrm{C}$), $t$ en secondes et $i$ en ampères ($\mathrm{A}$). En régime continu, on retrouve $I = \dfrac{Q}{\Delta t}$.

## 2. Comportement capacitif et condensateur

Un **comportement capacitif** apparaît dès que des **charges de signes opposés s'accumulent sur deux surfaces conductrices en regard**, séparées par un isolant : armatures d'un condensateur, écran tactile et doigt, membrane d'une cellule, nuage et sol avant un éclair.

**Modèle du condensateur.** Deux armatures portent des charges $q$ et $-q$. La charge $q$ de l'armature A est proportionnelle à la tension $u_C = u_{AB}$ :

$$q = C\,u_C$$

$C$ est la **capacité**, en farads ($\mathrm{F}$). Ordres de grandeur usuels : du $\mathrm{pF}$ ($10^{-12}$) au $\mathrm{mF}$ ($10^{-3}$) pour les composants électroniques ; les supercondensateurs atteignent quelques milliers de farads.

**Géométrie.** Pour un condensateur plan : $C = \dfrac{\varepsilon S}{e}$ (expression donnée). La capacité augmente avec la **surface** $S$ des armatures et quand leur **écartement** $e$ diminue.

En convention récepteur, avec $q = Cu_C$ : $\;i = \dfrac{\mathrm{d}q}{\mathrm{d}t} = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$.

## 3. Charge d'un condensateur par une source idéale de tension

Circuit RC série alimenté par une source idéale de tension $E$ ; condensateur initialement déchargé ($u_C(0) = 0$).

**Loi des mailles** : $E = u_R + u_C = Ri + u_C$, et $i = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$, d'où l'**équation différentielle** :

$$RC\,\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = E \qquad\text{soit}\qquad \frac{\mathrm{d}u_C}{\mathrm{d}t} + \frac{1}{\tau}u_C = \frac{E}{\tau}$$

**Résolution** : solution particulière constante $u_C = E$ ; solutions de l'équation homogène $K\mathrm{e}^{-t/\tau}$ ; avec $u_C(0) = 0$, $K = -E$ :

$$u_C(t) = E\left(1 - \mathrm{e}^{-t/\tau}\right) \qquad \tau = RC$$

## 4. Décharge du condensateur

Le condensateur chargé sous $E$ se décharge dans la résistance (source retirée) : $Ri + u_C = 0$, d'où

$$RC\,\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = 0 \qquad\Longrightarrow\qquad u_C(t) = E\,\mathrm{e}^{-t/\tau}$$

## 5. Temps caractéristique, régimes

- $\tau = RC$ s'exprime en **secondes** (si $R$ en $\Omega$ et $C$ en $\mathrm{F}$).
- Charge : à $t = \tau$, $u_C = E(1 - \mathrm{e}^{-1}) \approx 0{,}63\,E$. Décharge : à $t = \tau$, $u_C \approx 0{,}37\,E$.
- La tangente à l'origine coupe l'asymptote à $t = \tau$.
- **Régime transitoire** pendant environ $5\tau$, puis **régime stationnaire** ($u_C$ constante, $i = 0$ : le condensateur se comporte comme un interrupteur ouvert).

> **Exemple.** $R = 10\ \mathrm{k\Omega}$ et $C = 100\ \mathrm{\mu F}$ : $\tau = 1{,}0\ \mathrm{s}$ ; avec $E = 5{,}0\ \mathrm{V}$, $u_C(1\ \mathrm{s}) \approx 3{,}2\ \mathrm{V}$ et la charge est pratiquement complète au bout de $5\ \mathrm{s}$.

## 6. Capteurs capacitifs

La grandeur à mesurer modifie la capacité ($S$, $e$ ou isolant), donc $\tau$ ou la charge, que l'électronique mesure.

- **Écran tactile** : le doigt modifie la capacité locale.
- **Accéléromètre** (MEMS des smartphones) : une armature mobile se déplace, $e$ varie.
- **Capteur de niveau** dans une cuve, **capteur d'humidité**, **capteur de proximité**.

# Exercices

### Exercice 1 · ★☆☆☆☆

Un condensateur de capacité $100\ \mathrm{\mu F}$ est chargé sous $5{,}0\ \mathrm{V}$. Calculer la charge portée par son armature positive.

<details><summary>Corrigé</summary>

$q = Cu_C = 100 \times 10^{-6} \times 5{,}0 = 5{,}0 \times 10^{-4}\ \mathrm{C}$.

</details>

### Exercice 2 · ★★☆☆☆

Calculer le temps caractéristique pour $R = 10\ \mathrm{k\Omega}$ et $C = 100\ \mathrm{\mu F}$. Au bout de combien de temps la charge est-elle pratiquement terminée ?

<details><summary>Corrigé</summary>

$\tau = RC = 10 \times 10^3 \times 100 \times 10^{-6} = 1{,}0\ \mathrm{s}$ ; charge pratiquement terminée après $5\tau = 5{,}0\ \mathrm{s}$.

</details>

### Exercice 3 · ★★☆☆☆

Avec $E = 5{,}0\ \mathrm{V}$ et $\tau = 1{,}0\ \mathrm{s}$ (charge depuis $u_C = 0$), calculer $u_C$ à $t = 1{,}0\ \mathrm{s}$ et $t = 2{,}0\ \mathrm{s}$, puis l'intensité à $t = 0$ si $R = 10\ \mathrm{k\Omega}$.

<details><summary>Corrigé</summary>

$u_C(1) = 5{,}0(1 - \mathrm{e}^{-1}) \approx 3{,}2\ \mathrm{V}$ ; $u_C(2) = 5{,}0(1 - \mathrm{e}^{-2}) \approx 4{,}3\ \mathrm{V}$.
À $t = 0$, $u_C = 0$ donc $i(0) = \dfrac{E}{R} = 5{,}0 \times 10^{-4}\ \mathrm{A} = 0{,}50\ \mathrm{mA}$.

</details>

### Exercice 4 · ★★★☆☆

Établir l'équation différentielle de la décharge d'un condensateur dans une résistance, la résoudre (condensateur initialement chargé sous $E$) et calculer la durée pour passer de $12\ \mathrm{V}$ à $3{,}0\ \mathrm{V}$ avec $\tau = 1{,}0\ \mathrm{s}$.

<details><summary>Corrigé</summary>

Loi des mailles : $Ri + u_C = 0$ avec $i = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$, donc $RC\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = 0$. Solutions $K\mathrm{e}^{-t/\tau}$, et $u_C(0) = E$ donne $u_C = E\mathrm{e}^{-t/\tau}$.
$3{,}0 = 12\,\mathrm{e}^{-t/\tau} \iff t = \tau\ln 4 \approx 1{,}4\ \mathrm{s}$.

</details>

### Exercice 5 · ★★★☆☆

Lors d'une charge sous $E = 5{,}0\ \mathrm{V}$ avec $\tau = 1{,}0\ \mathrm{s}$, au bout de combien de temps $u_C$ atteint-elle $4{,}0\ \mathrm{V}$ ? Décrire deux méthodes graphiques pour mesurer $\tau$ sur un enregistrement.

<details><summary>Corrigé</summary>

$4{,}0 = 5{,}0(1 - \mathrm{e}^{-t/\tau}) \iff \mathrm{e}^{-t/\tau} = 0{,}2 \iff t = \tau\ln 5 \approx 1{,}6\ \mathrm{s}$.
Méthodes : lire l'abscisse où $u_C = 0{,}63E$ ; ou tracer la tangente à l'origine et lire l'abscisse de son intersection avec l'asymptote $u_C = E$.

</details>

### Exercice 6 · ★★★★☆

Un capteur capacitif est un condensateur plan de capacité $C = \dfrac{\varepsilon S}{e}$ avec $\varepsilon = 8{,}85 \times 10^{-12}\ \mathrm{F\cdot m^{-1}}$, $S = 1{,}0\ \mathrm{cm^2}$, $e = 1{,}0\ \mathrm{mm}$.

1. Calculer $C$.
2. Une pression réduit l'écartement à $0{,}50\ \mathrm{mm}$. Comment varie le temps caractéristique du circuit RC associé ? Expliquer le principe du capteur.

<details><summary>Corrigé</summary>

1. $C = \dfrac{8{,}85 \times 10^{-12} \times 1{,}0 \times 10^{-4}}{1{,}0 \times 10^{-3}} \approx 8{,}9 \times 10^{-13}\ \mathrm{F} \approx 0{,}89\ \mathrm{pF}$.

2. $e$ divisé par 2 : $C$ double, donc $\tau = RC$ double. En mesurant $\tau$ (durée de charge), l'électronique en déduit l'écartement, donc la pression.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Relation entre intensité et charge <details><summary>Réponse</summary>$i = \dfrac{\mathrm{d}q}{\mathrm{d}t}$</details>
2. Relation charge-tension d'un condensateur <details><summary>Réponse</summary>$q = Cu_C$</details>
3. Unité de la capacité <details><summary>Réponse</summary>Le farad ($\mathrm{F}$)</details>
4. Intensité dans le condensateur en fonction de $u_C$ <details><summary>Réponse</summary>$i = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$</details>
5. Temps caractéristique d'un circuit RC <details><summary>Réponse</summary>$\tau = RC$</details>
6. $u_C(t)$ lors de la charge <details><summary>Réponse</summary>$E(1 - \mathrm{e}^{-t/\tau})$</details>
7. $u_C(t)$ lors de la décharge <details><summary>Réponse</summary>$E\,\mathrm{e}^{-t/\tau}$</details>
8. Pourcentage de $E$ atteint à $t = \tau$ (charge) <details><summary>Réponse</summary>$63\ \%$</details>
9. Intensité en régime stationnaire <details><summary>Réponse</summary>Nulle</details>
10. $R = 1\ \mathrm{k\Omega}$, $C = 1\ \mathrm{\mu F}$ : $\tau$ <details><summary>Réponse</summary>$1\ \mathrm{ms}$</details>
11. Armatures plus proches : la capacité… <details><summary>Réponse</summary>augmente</details>

# Fiches méthodes

## Établir et résoudre l'équation d'un circuit RC

1. Flécher $i$ et les tensions (convention récepteur pour $R$ et $C$).
2. Loi des mailles : charge $E = Ri + u_C$ ; décharge $0 = Ri + u_C$.
3. Remplacer $i = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$ et diviser par $RC$.
4. Solution générale $u_C = K\mathrm{e}^{-t/\tau} + u_{\text{part}}$ (solution particulière constante : $E$ ou $0$).
5. Trouver $K$ avec $u_C(0)$.

## Déterminer $\tau$ expérimentalement

- Lecture à $63\ \%$ de $E$ (charge) ou à $37\ \%$ de la valeur initiale (décharge).
- Tangente à l'origine : intersection avec l'asymptote à $t = \tau$.
- Par le calcul : $\tau = RC$ avec $R$ en ohms et $C$ en farads.
