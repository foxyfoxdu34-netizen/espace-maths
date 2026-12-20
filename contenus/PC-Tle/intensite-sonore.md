# Cours

## 1. Intensité sonore

L'**intensité sonore** $I$ est la puissance transportée par l'onde par unité de surface, en $\mathrm{W\cdot m^{-2}}$.

Pour une source ponctuelle de puissance $P$ qui émet de la même façon dans toutes les directions, sans absorption, l'énergie se répartit sur une sphère de rayon $r$ :

$$I = \frac{P}{4\pi r^2}$$

L'oreille humaine perçoit des intensités de $I_0 = 1{,}0 \times 10^{-12}\ \mathrm{W\cdot m^{-2}}$ (**intensité de référence**, seuil d'audibilité à $1\ \mathrm{kHz}$) jusqu'à environ $1\ \mathrm{W\cdot m^{-2}}$ (seuil de douleur) : 12 puissances de 10.

## 2. Niveau d'intensité sonore

Pour travailler avec des nombres plus commodes, on définit le **niveau d'intensité sonore**, en décibels ($\mathrm{dB}$) :

$$L = 10\log\left(\frac{I}{I_0}\right) \qquad\Longleftrightarrow\qquad I = I_0 \times 10^{L/10}$$

- Seuil d'audibilité : $L = 0\ \mathrm{dB}$ ; seuil de douleur : $L \approx 120\ \mathrm{dB}$ ; danger pour l'audition au-delà d'environ $85\ \mathrm{dB}$ en exposition prolongée.
- Si $I$ est **multipliée par 10**, $L$ **augmente de 10 dB**.
- Si $I$ est **multipliée par 2**, $L$ augmente de $10\log 2 \approx 3\ \mathrm{dB}$.
- **Les niveaux ne s'additionnent pas** : ce sont les **intensités** qui s'additionnent. Deux sources identiques de $60\ \mathrm{dB}$ donnent $63\ \mathrm{dB}$, pas $120\ \mathrm{dB}$.

> **Exemple.** $I = 1{,}0 \times 10^{-5}\ \mathrm{W\cdot m^{-2}}$ : $L = 10\log(10^7) = 70\ \mathrm{dB}$.

## 3. Atténuation

L'**atténuation** est la diminution du niveau sonore entre deux points :

$$A = L_1 - L_2 = 10\log\left(\frac{I_1}{I_2}\right) \quad (\mathrm{dB})$$

- **Atténuation géométrique** : l'énergie se répartit sur une surface de plus en plus grande. Pour une source ponctuelle, $I \propto \dfrac{1}{r^2}$ : quand la distance **double**, $I$ est divisée par 4 et $L$ **diminue de 6 dB** ; quand la distance est multipliée par 10, $L$ diminue de $20\ \mathrm{dB}$.
- **Atténuation par absorption** : une partie de l'énergie est absorbée par le milieu ou par un obstacle (mur, mousse, bouchons d'oreille). On la caractérise par l'atténuation en dB d'une paroi.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer le niveau d'intensité sonore pour : a) $I = 1{,}0 \times 10^{-5}\ \mathrm{W\cdot m^{-2}}$ ; b) $I = 3{,}2 \times 10^{-3}\ \mathrm{W\cdot m^{-2}}$.

<details><summary>Corrigé</summary>

a) $L = 10\log(10^7) = 70\ \mathrm{dB}$. b) $L = 10\log(3{,}2 \times 10^9) \approx 95\ \mathrm{dB}$.

</details>

### Exercice 2 · ★★☆☆☆

Le niveau sonore dans une salle de concert est de $90\ \mathrm{dB}$. Calculer l'intensité sonore correspondante.

<details><summary>Corrigé</summary>

$I = I_0 \times 10^{L/10} = 10^{-12} \times 10^{9} = 1{,}0 \times 10^{-3}\ \mathrm{W\cdot m^{-2}}$.

</details>

### Exercice 3 · ★★☆☆☆

Un violon produit $60\ \mathrm{dB}$ à une certaine distance. Quel niveau produisent 2 violons ? 10 violons identiques, au même endroit ?

<details><summary>Corrigé</summary>

Les intensités s'ajoutent. 2 violons : $L = 60 + 10\log 2 \approx 63\ \mathrm{dB}$. 10 violons : $L = 60 + 10\log 10 = 70\ \mathrm{dB}$.

</details>

### Exercice 4 · ★★★☆☆

Une enceinte, assimilée à une source ponctuelle, émet une puissance sonore de $0{,}10\ \mathrm{W}$.

1. Calculer l'intensité et le niveau sonore à $5{,}0\ \mathrm{m}$.
2. Quel est le niveau à $100\ \mathrm{m}$ (sans absorption) ? En déduire l'atténuation géométrique.

<details><summary>Corrigé</summary>

1. $I = \dfrac{0{,}10}{4\pi \times 5{,}0^2} \approx 3{,}2 \times 10^{-4}\ \mathrm{W\cdot m^{-2}}$, $L \approx 85\ \mathrm{dB}$.

2. La distance est multipliée par 20, l'intensité divisée par 400 : $L \approx 85 - 10\log 400 \approx 85 - 26 = 59\ \mathrm{dB}$. Atténuation : $26\ \mathrm{dB}$.

</details>

### Exercice 5 · ★★★☆☆

Montrer que doubler la distance à une source ponctuelle diminue le niveau sonore d'environ $6\ \mathrm{dB}$.

<details><summary>Corrigé</summary>

$\dfrac{I_1}{I_2} = \dfrac{(2r)^2}{r^2} = 4$, donc $A = 10\log 4 \approx 6\ \mathrm{dB}$.

</details>

### Exercice 6 · ★★★★☆

Un ouvrier est exposé à $95\ \mathrm{dB}$. Il porte des bouchons d'oreille qui atténuent le son de $25\ \mathrm{dB}$.

1. Quel niveau perçoit-il ? Est-il protégé (seuil de danger $85\ \mathrm{dB}$) ?
2. Par quel facteur l'intensité sonore a-t-elle été divisée ?

<details><summary>Corrigé</summary>

1. $L = 95 - 25 = 70\ \mathrm{dB} < 85\ \mathrm{dB}$ : il est protégé.

2. $10\log\dfrac{I_1}{I_2} = 25$, donc $\dfrac{I_1}{I_2} = 10^{2{,}5} \approx 316$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Formule du niveau d'intensité sonore <details><summary>Réponse</summary>$L = 10\log(I/I_0)$</details>
2. Valeur de $I_0$ <details><summary>Réponse</summary>$10^{-12}\ \mathrm{W\cdot m^{-2}}$</details>
3. Unité de l'intensité sonore <details><summary>Réponse</summary>$\mathrm{W\cdot m^{-2}}$</details>
4. Niveau pour $I = 10^{-6}\ \mathrm{W\cdot m^{-2}}$ <details><summary>Réponse</summary>$60\ \mathrm{dB}$</details>
5. $I$ multipliée par 10 : $L$… <details><summary>Réponse</summary>augmente de $10\ \mathrm{dB}$</details>
6. $I$ multipliée par 2 : $L$… <details><summary>Réponse</summary>augmente d'environ $3\ \mathrm{dB}$</details>
7. Distance doublée (source ponctuelle) : $L$… <details><summary>Réponse</summary>diminue d'environ $6\ \mathrm{dB}$</details>
8. Intensité à la distance $r$ d'une source de puissance $P$ <details><summary>Réponse</summary>$I = \dfrac{P}{4\pi r^2}$</details>
9. Deux sources de $50\ \mathrm{dB}$ ensemble <details><summary>Réponse</summary>Environ $53\ \mathrm{dB}$</details>
10. Définition de l'atténuation <details><summary>Réponse</summary>$A = L_1 - L_2$ en dB</details>
11. Niveau du seuil de douleur <details><summary>Réponse</summary>Environ $120\ \mathrm{dB}$</details>

# Fiches méthodes

## Calculer avec les décibels

- De $I$ à $L$ : $L = 10\log(I/10^{-12})$.
- De $L$ à $I$ : $I = 10^{-12} \times 10^{L/10}$.
- **Plusieurs sources** : convertir chaque niveau en intensité, **additionner les intensités**, puis reconvertir en niveau.
- Raccourci pour $n$ sources identiques : $L_n = L_1 + 10\log n$.

## Calculer une atténuation

1. Géométrique : $\dfrac{I_1}{I_2} = \left(\dfrac{r_2}{r_1}\right)^2$, puis $A = 10\log\dfrac{I_1}{I_2} = 20\log\dfrac{r_2}{r_1}$.
2. Par absorption : on retranche l'atténuation de l'obstacle en dB.
3. Les atténuations successives (en dB) **s'additionnent**.
