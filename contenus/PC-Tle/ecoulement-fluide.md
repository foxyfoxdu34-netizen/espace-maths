# Cours

## 1. Poussée d'Archimède

Tout corps immergé dans un fluide au repos subit, de la part de ce fluide, une force verticale vers le haut appelée **poussée d'Archimède** :

$$\vec{\Pi} = -\rho_{\text{fluide}}\,V_{\text{immergé}}\,\vec{g}$$

Sa norme $\Pi = \rho_{\text{fluide}} V_{\text{imm}}\, g$ est égale au **poids du fluide déplacé**.

**Origine.** Elle résulte des forces de pression exercées par le fluide sur toute la surface du corps. La pression augmente avec la profondeur (loi fondamentale de la statique des fluides, $P_B - P_A = \rho g (z_A - z_B)$) : la face du bas, plus profonde, est davantage poussée que la face du haut.

**Flottaison.** Un corps flotte à l'équilibre quand $\Pi = P$, soit $\rho_{\text{fluide}} V_{\text{imm}} = \rho_{\text{corps}} V$ : la fraction immergée vaut $\dfrac{V_{\text{imm}}}{V} = \dfrac{\rho_{\text{corps}}}{\rho_{\text{fluide}}}$.

> **Exemple.** Un glaçon ($\rho = 917\ \mathrm{kg\cdot m^{-3}}$) dans l'eau de mer ($\rho = 1025\ \mathrm{kg\cdot m^{-3}}$) : $\dfrac{917}{1025} \approx 89\ \%$ de son volume est immergé.

## 2. Écoulement en régime permanent, débit

Un écoulement est **permanent** (ou stationnaire) si la vitesse et la pression en chaque point ne dépendent pas du temps. Un fluide est **incompressible** si sa masse volumique est constante (bon modèle pour les liquides).

Le **débit volumique** à travers une section d'aire $S$ où la vitesse moyenne est $v$ :

$$D_V = S \times v \qquad (\mathrm{m^3\cdot s^{-1}})$$

**Conservation du débit** pour un fluide incompressible en régime permanent :

$$S_1 v_1 = S_2 v_2$$

Dans un **rétrécissement**, la vitesse **augmente**.

## 3. Relation de Bernoulli

Pour un fluide **parfait** (sans frottement), **incompressible**, en écoulement **permanent**, le long d'une ligne de courant :

$$P + \frac{1}{2}\rho v^2 + \rho g z = \text{constante}$$

Chaque terme est une énergie par unité de volume (en $\mathrm{Pa} = \mathrm{J\cdot m^{-3}}$).

**Cas particuliers :**

- fluide au repos ($v = 0$) : on retrouve la loi de la statique des fluides ;
- **vidange d'un réservoir** (formule de Torricelli) : sortie à l'air libre, à une profondeur $h$ sous la surface libre, $v = \sqrt{2gh}$.

## 4. Effet Venturi

Dans une conduite horizontale qui se **rétrécit**, la vitesse augmente donc la **pression diminue** :

$$P_1 - P_2 = \frac{1}{2}\rho\,(v_2^2 - v_1^2) > 0$$

Applications : tube de Venturi pour mesurer un débit, trompe à eau, pulvérisateur, carburateur, portance (en partie), effet d'aspiration entre deux camions qui se croisent.

> **Exemple.** De l'eau passe d'un tuyau de diamètre $2{,}0\ \mathrm{cm}$ à $1{,}5\ \mathrm{m\cdot s^{-1}}$ dans un rétrécissement de diamètre $1{,}0\ \mathrm{cm}$ : la section est divisée par $4$, donc $v_2 = 6{,}0\ \mathrm{m\cdot s^{-1}}$ et $P_1 - P_2 = \dfrac{1}{2} \times 1000 \times (36 - 2{,}25) \approx 1{,}7 \times 10^4\ \mathrm{Pa}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer la poussée d'Archimède subie par un ballon de volume $1{,}0\ \mathrm{L}$ entièrement immergé dans l'eau ($\rho = 1000\ \mathrm{kg\cdot m^{-3}}$, $g = 9{,}81\ \mathrm{N\cdot kg^{-1}}$).

<details><summary>Corrigé</summary>

$\Pi = \rho V g = 1000 \times 1{,}0 \times 10^{-3} \times 9{,}81 \approx 9{,}8\ \mathrm{N}$, verticale vers le haut.

</details>

### Exercice 2 · ★★☆☆☆

Un cube de bois de $10\ \mathrm{cm}$ de côté ($\rho = 600\ \mathrm{kg\cdot m^{-3}}$) flotte sur l'eau. Quelle hauteur du cube est immergée ?

<details><summary>Corrigé</summary>

$\dfrac{V_{\text{imm}}}{V} = \dfrac{600}{1000} = 0{,}60$ : la hauteur immergée vaut $6{,}0\ \mathrm{cm}$.

</details>

### Exercice 3 · ★★☆☆☆

De l'eau circule à $1{,}5\ \mathrm{m\cdot s^{-1}}$ dans un tuyau de diamètre $2{,}0\ \mathrm{cm}$.

1. Calculer le débit volumique en $\mathrm{L\cdot s^{-1}}$.
2. Combien de temps faut-il pour remplir un seau de $10\ \mathrm{L}$ ?

<details><summary>Corrigé</summary>

1. $D_V = \pi r^2 v = \pi \times (0{,}010)^2 \times 1{,}5 \approx 4{,}7 \times 10^{-4}\ \mathrm{m^3\cdot s^{-1}} = 0{,}47\ \mathrm{L\cdot s^{-1}}$.

2. $\Delta t = \dfrac{10}{0{,}47} \approx 21\ \mathrm{s}$.

</details>

### Exercice 4 · ★★★☆☆

Le tuyau de l'exercice 3 se termine par un embout de diamètre $1{,}0\ \mathrm{cm}$, horizontal. Calculer la vitesse de sortie et la différence de pression entre le tuyau et l'embout.

<details><summary>Corrigé</summary>

Conservation du débit : $v_2 = v_1 \dfrac{S_1}{S_2} = 1{,}5 \times 4 = 6{,}0\ \mathrm{m\cdot s^{-1}}$.
Bernoulli (même altitude) : $P_1 - P_2 = \dfrac{1}{2}\rho(v_2^2 - v_1^2) = 500 \times (36 - 2{,}25) \approx 1{,}7 \times 10^4\ \mathrm{Pa}$.

</details>

### Exercice 5 · ★★★☆☆

Un réservoir ouvert est percé d'un petit trou à $80\ \mathrm{cm}$ sous la surface libre. Établir l'expression de la vitesse de sortie à l'aide de la relation de Bernoulli et la calculer (on suppose la surface libre quasi immobile).

<details><summary>Corrigé</summary>

Entre la surface ($P_0$, $v \approx 0$, $z = h$) et le trou ($P_0$, $v$, $z = 0$) : $P_0 + \rho g h = P_0 + \dfrac{1}{2}\rho v^2$, donc $v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 0{,}80} \approx 4{,}0\ \mathrm{m\cdot s^{-1}}$.

</details>

### Exercice 6 · ★★★★☆

Une boule de masse $0{,}50\ \mathrm{kg}$ et de volume $1{,}0\ \mathrm{L}$ est maintenue au fond d'une piscine par un fil. Calculer la tension du fil. Que se passe-t-il si on coupe le fil ? Calculer l'accélération initiale (on néglige les frottements).

<details><summary>Corrigé</summary>

À l'équilibre : $\vec{P} + \vec{\Pi} + \vec{T} = \vec{0}$ avec $\Pi = 9{,}81\ \mathrm{N}$ vers le haut et $P = 4{,}9\ \mathrm{N}$ vers le bas, donc $T = \Pi - P \approx 4{,}9\ \mathrm{N}$ vers le bas.
Fil coupé : la boule monte avec $a = \dfrac{\Pi - P}{m} = \dfrac{4{,}9}{0{,}50} \approx 9{,}8\ \mathrm{m\cdot s^{-2}}$ au départ.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Expression de la poussée d'Archimède <details><summary>Réponse</summary>$\Pi = \rho_{\text{fluide}} V_{\text{imm}}\, g$</details>
2. Direction et sens de la poussée d'Archimède <details><summary>Réponse</summary>Verticale, vers le haut</details>
3. Définition du débit volumique <details><summary>Réponse</summary>$D_V = S\,v$</details>
4. Conservation du débit <details><summary>Réponse</summary>$S_1 v_1 = S_2 v_2$</details>
5. Section divisée par 2 : vitesse… <details><summary>Réponse</summary>multipliée par $2$</details>
6. Relation de Bernoulli <details><summary>Réponse</summary>$P + \frac{1}{2}\rho v^2 + \rho g z = \text{cste}$</details>
7. Effet Venturi <details><summary>Réponse</summary>Là où la vitesse augmente, la pression diminue</details>
8. Formule de Torricelli <details><summary>Réponse</summary>$v = \sqrt{2gh}$</details>
9. $1\ \mathrm{L}$ en $\mathrm{m^3}$ <details><summary>Réponse</summary>$10^{-3}\ \mathrm{m^3}$</details>
10. Conditions de validité de Bernoulli <details><summary>Réponse</summary>Fluide parfait, incompressible, régime permanent</details>
11. Fraction immergée d'un objet qui flotte <details><summary>Réponse</summary>$\rho_{\text{corps}} / \rho_{\text{fluide}}$</details>

# Fiches méthodes

## Utiliser la relation de Bernoulli

1. Choisir **deux points** A et B d'une même ligne de courant où l'on connaît le plus de grandeurs (surface libre, sortie à l'air libre : $P = P_{\text{atm}}$).
2. Écrire $P_A + \frac{1}{2}\rho v_A^2 + \rho g z_A = P_B + \frac{1}{2}\rho v_B^2 + \rho g z_B$.
3. Compléter avec la **conservation du débit** si les sections sont différentes.
4. Simplifier (même altitude, vitesse négligeable d'une grande surface) puis résoudre.

## Calculer une poussée d'Archimède

1. Identifier le **fluide** (eau, air…) et le **volume immergé** (en $\mathrm{m^3}$).
2. $\Pi = \rho_{\text{fluide}} V_{\text{imm}}\, g$.
3. Pour un objet qui flotte : écrire $\Pi = P$ pour trouver le volume immergé.
