# Cours

## 1. Le photon

Pour interpréter certaines expériences, on décrit la lumière comme un flux de particules : les **photons**.

- **Masse** : nulle.
- **Vitesse** : $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$ dans le vide.
- **Énergie** d'un photon associé à une radiation de fréquence $\nu$ et de longueur d'onde $\lambda$ :

$$E = h\nu = \frac{hc}{\lambda} \qquad h = 6{,}63 \times 10^{-34}\ \mathrm{J\cdot s}$$

On utilise souvent l'**électronvolt** : $1\ \mathrm{eV} = 1{,}60 \times 10^{-19}\ \mathrm{J}$.

> **Exemple.** Photon de $\lambda = 500\ \mathrm{nm}$ : $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{500 \times 10^{-9}} \approx 3{,}98 \times 10^{-19}\ \mathrm{J} \approx 2{,}49\ \mathrm{eV}$.

**Dualité onde-particule** : la lumière se comporte comme une onde (diffraction, interférences) ou comme un flux de particules (effet photoélectrique) selon l'expérience.

## 2. L'effet photoélectrique

**Observation.** Un métal éclairé peut **émettre des électrons**. Caractéristiques expérimentales :

- l'émission n'a lieu que si la fréquence de la lumière dépasse une **fréquence seuil** $\nu_0$, propre au métal, **quelle que soit l'intensité** lumineuse ;
- au-dessus du seuil, l'émission est **immédiate** ;
- le **nombre** d'électrons émis augmente avec l'intensité lumineuse, mais leur **énergie cinétique** maximale ne dépend que de la fréquence.

Le modèle ondulatoire ne l'explique pas (une onde intense devrait toujours finir par arracher des électrons). **Einstein (1905)** l'interprète avec les photons : un électron absorbe **un seul** photon d'énergie $h\nu$. Prix Nobel 1921 ; c'est un argument historique majeur pour la nature corpusculaire de la lumière.

## 3. Bilan d'énergie

Il faut une énergie minimale $W_0$, le **travail d'extraction**, pour arracher un électron au métal. Le bilan d'énergie pour un électron qui absorbe un photon s'écrit :

$$h\nu = W_0 + E_{c,\max} \qquad\Longrightarrow\qquad E_{c,\max} = h\nu - W_0$$

- Émission si $h\nu > W_0$, soit $\nu > \nu_0 = \dfrac{W_0}{h}$, ou $\lambda < \lambda_0 = \dfrac{hc}{W_0}$.
- $E_{c,\max}$ est une fonction **affine** de $\nu$, de pente $h$.

> **Exemple.** Sodium, $W_0 = 2{,}28\ \mathrm{eV}$ : $\lambda_0 = \dfrac{hc}{W_0} \approx 545\ \mathrm{nm}$. Éclairé à $400\ \mathrm{nm}$ ($E \approx 3{,}11\ \mathrm{eV}$), il émet des électrons d'énergie cinétique maximale $\approx 0{,}83\ \mathrm{eV}$.

**Cellule photoélectrique** : une cathode métallique éclairée émet des électrons captés par une anode ; il circule un courant proportionnel au nombre de photons reçus (au-dessus du seuil). Elle sert de détecteur de lumière.

## 4. Absorption et émission de photons, applications

L'interaction photon-matière se fait par **absorption** ou **émission** de photons lors de transitions entre niveaux d'énergie.

- **Capteurs de lumière** (photodiodes, capteurs CCD/CMOS des appareils photo).
- **Cellules photovoltaïques** : un photon absorbé crée une paire électron-trou dans un semi-conducteur, ce qui produit un courant.
- **Diodes électroluminescentes** (DEL) : le passage du courant provoque l'émission de photons.
- **Spectroscopies** UV-visible et IR : absorption de photons par les molécules.

## 5. Rendement d'une cellule photovoltaïque

$$\eta = \frac{P_{\text{électrique}}}{P_{\text{lumineuse reçue}}} = \frac{U \times I}{E \times S}$$

avec $E$ l'éclairement (puissance lumineuse surfacique, en $\mathrm{W\cdot m^{-2}}$) et $S$ la surface. Les panneaux courants ont un rendement de l'ordre de $15$ à $22\ \%$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer l'énergie, en joules et en électronvolts, d'un photon de longueur d'onde $633\ \mathrm{nm}$.

<details><summary>Corrigé</summary>

$E = \dfrac{hc}{\lambda} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{633 \times 10^{-9}} \approx 3{,}14 \times 10^{-19}\ \mathrm{J} \approx 1{,}96\ \mathrm{eV}$.

</details>

### Exercice 2 · ★★☆☆☆

Le travail d'extraction du zinc vaut $4{,}3\ \mathrm{eV}$. Calculer la longueur d'onde seuil. Le zinc émet-il des électrons sous lumière visible ?

<details><summary>Corrigé</summary>

$\lambda_0 = \dfrac{hc}{W_0} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{4{,}3 \times 1{,}60 \times 10^{-19}} \approx 2{,}9 \times 10^{-7}\ \mathrm{m} = 290\ \mathrm{nm}$ (ultraviolet). La lumière visible ($\lambda > 400\ \mathrm{nm}$) ne suffit pas.

</details>

### Exercice 3 · ★★☆☆☆

Un laser de puissance $1{,}0\ \mathrm{mW}$ émet à $633\ \mathrm{nm}$. Combien de photons émet-il par seconde ?

<details><summary>Corrigé</summary>

$N = \dfrac{P}{E_{\text{photon}}} = \dfrac{1{,}0 \times 10^{-3}}{3{,}14 \times 10^{-19}} \approx 3{,}2 \times 10^{15}$ photons par seconde.

</details>

### Exercice 4 · ★★★☆☆

Du sodium ($W_0 = 2{,}28\ \mathrm{eV}$) est éclairé par une radiation de $400\ \mathrm{nm}$.

1. Calculer l'énergie d'un photon incident en eV.
2. En déduire l'énergie cinétique maximale et la vitesse maximale des électrons émis ($m_e = 9{,}11 \times 10^{-31}\ \mathrm{kg}$).

<details><summary>Corrigé</summary>

1. $E = \dfrac{hc}{\lambda} \approx 4{,}97 \times 10^{-19}\ \mathrm{J} \approx 3{,}11\ \mathrm{eV}$.

2. $E_{c,\max} = 3{,}11 - 2{,}28 \approx 0{,}83\ \mathrm{eV} \approx 1{,}32 \times 10^{-19}\ \mathrm{J}$ ; $v = \sqrt{\dfrac{2E_c}{m_e}} \approx 5{,}4 \times 10^5\ \mathrm{m\cdot s^{-1}}$.

</details>

### Exercice 5 · ★★★☆☆

Un panneau photovoltaïque de $1{,}6\ \mathrm{m^2}$, éclairé par $1000\ \mathrm{W\cdot m^{-2}}$, fournit une puissance électrique de $300\ \mathrm{W}$. Calculer son rendement. Que devient le reste de l'énergie ?

<details><summary>Corrigé</summary>

$\eta = \dfrac{300}{1000 \times 1{,}6} \approx 0{,}19$, soit $19\ \%$. Le reste est surtout converti en énergie thermique (le panneau chauffe) ou réfléchi.

</details>

### Exercice 6 · ★★★★☆

Expliquer pourquoi l'effet photoélectrique est incompatible avec le seul modèle ondulatoire de la lumière, et comment le modèle du photon l'explique. Que se passe-t-il si on double l'intensité d'une lumière de fréquence inférieure au seuil ? supérieure au seuil ?

<details><summary>Corrigé</summary>

En modèle ondulatoire, l'énergie apportée dépend de l'intensité : une lumière assez intense devrait arracher des électrons quelle que soit sa fréquence, ce qui n'est pas observé. Avec les photons, chaque électron absorbe un seul photon d'énergie $h\nu$ : il ne sort que si $h\nu > W_0$.
Sous le seuil : doubler l'intensité double le nombre de photons, mais aucun n'a assez d'énergie, donc toujours aucune émission. Au-dessus du seuil : deux fois plus d'électrons émis, avec la même énergie cinétique maximale.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Énergie d'un photon <details><summary>Réponse</summary>$E = h\nu = hc/\lambda$</details>
2. Valeur de la constante de Planck <details><summary>Réponse</summary>$6{,}63 \times 10^{-34}\ \mathrm{J\cdot s}$</details>
3. Masse du photon <details><summary>Réponse</summary>Nulle</details>
4. $1\ \mathrm{eV}$ en joules <details><summary>Réponse</summary>$1{,}60 \times 10^{-19}\ \mathrm{J}$</details>
5. Bilan d'énergie de l'effet photoélectrique <details><summary>Réponse</summary>$h\nu = W_0 + E_{c,\max}$</details>
6. Condition d'émission d'électrons <details><summary>Réponse</summary>$\nu > \nu_0$ (ou $\lambda < \lambda_0$)</details>
7. Longueur d'onde plus courte : énergie du photon… <details><summary>Réponse</summary>plus grande</details>
8. Effet d'une intensité plus forte (au-dessus du seuil) <details><summary>Réponse</summary>Plus d'électrons, même énergie cinétique maximale</details>
9. Rendement d'une cellule photovoltaïque <details><summary>Réponse</summary>$\eta = P_{\text{él}} / P_{\text{lum}}$</details>
10. Qui a interprété l'effet photoélectrique ? <details><summary>Réponse</summary>Einstein (1905)</details>
11. Un composant qui émet des photons quand il est traversé par un courant <details><summary>Réponse</summary>Une DEL</details>

# Fiches méthodes

## Calculer avec l'énergie des photons

1. Convertir $\lambda$ en mètres ($\mathrm{nm} \times 10^{-9}$).
2. $E = \dfrac{hc}{\lambda}$ en joules, puis diviser par $1{,}60 \times 10^{-19}$ pour l'avoir en eV.
3. Repère utile : $E(\mathrm{eV}) \approx \dfrac{1240}{\lambda(\mathrm{nm})}$ (rouge $\approx 2\ \mathrm{eV}$, violet $\approx 3\ \mathrm{eV}$).

## Exploiter l'effet photoélectrique

1. Comparer $h\nu$ à $W_0$ (mêmes unités) : émission ou non ?
2. Si oui, $E_{c,\max} = h\nu - W_0$, puis $v = \sqrt{2E_c/m_e}$ (en joules).
3. Seuil : $\nu_0 = W_0/h$, $\lambda_0 = hc/W_0$.
