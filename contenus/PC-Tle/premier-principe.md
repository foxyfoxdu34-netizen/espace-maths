# Cours

## 1. Énergie interne d'un système

L'**énergie totale** d'un système s'écrit $E = E_m + U$ : énergie mécanique macroscopique (cinétique et potentielle de l'ensemble) plus **énergie interne** $U$.

L'énergie interne regroupe les contributions **microscopiques** :

- l'**énergie cinétique** des entités, due à leur agitation thermique (liée à la température) ;
- les **énergies potentielles d'interaction** entre entités (liaisons, interactions intermoléculaires), qui changent lors d'un changement d'état ou d'une transformation chimique.

## 2. Premier principe de la thermodynamique

Un système **fermé** (qui n'échange pas de matière) peut échanger de l'énergie avec l'extérieur de deux façons :

- par **travail** $W$ (forces, travail électrique) ;
- par **transfert thermique** $Q$ (« chaleur »).

**Premier principe.** Pour un système fermé au repos macroscopique ($\Delta E_m = 0$), entre un état initial et un état final :

$$\Delta U = W + Q$$

**Convention de signe** : $W$ et $Q$ sont **positifs** s'ils sont **reçus** par le système, **négatifs** s'ils sont cédés.

Dans un bilan, bien distinguer :

- le terme de **variation** d'énergie du système ($\Delta U$, qui ne dépend que des états initial et final) ;
- les termes de **transfert** ($W$, $Q$), qui dépendent de la façon dont on passe d'un état à l'autre.

**Sens d'un transfert thermique** : il a lieu **spontanément** du corps le plus **chaud** vers le corps le plus **froid**, jusqu'à l'équilibre thermique.

## 3. Système incompressible et capacité thermique

Pour un système **incompressible** (solide, liquide), sans changement d'état ni réaction :

$$\Delta U = C\,\Delta T = m\,c\,\Delta T$$

- $C$ : **capacité thermique** du système ($\mathrm{J\cdot K^{-1}}$) ;
- $c$ : capacité thermique **massique** ($\mathrm{J\cdot K^{-1}\cdot kg^{-1}}$). Eau liquide : $c = 4{,}18 \times 10^3\ \mathrm{J\cdot K^{-1}\cdot kg^{-1}}$ ;
- $\Delta T = T_f - T_i$ (un écart de $1\ \mathrm{K}$ vaut un écart de $1\ \mathrm{°C}$).

> **Exemple.** Chauffer $1{,}5\ \mathrm{L}$ d'eau ($1{,}5\ \mathrm{kg}$) de $20$ à $100\ \mathrm{°C}$ : $\Delta U = 1{,}5 \times 4180 \times 80 \approx 5{,}0 \times 10^5\ \mathrm{J}$. Une bouilloire de $2000\ \mathrm{W}$ sans pertes mettrait $\dfrac{5{,}0 \times 10^5}{2000} \approx 250\ \mathrm{s}$.

## 4. Étude énergétique d'un système

1. **Définir le système** et ses états initial et final.
2. Identifier les **transferts** : travail reçu (moteur, résistance électrique : $W = U_{\text{él}} I \Delta t$), transfert thermique reçu ou cédé.
3. Écrire $\Delta U = W + Q$ et exprimer $\Delta U = C\Delta T$.
4. Un système **isolé** (calorimètre parfait) : $W = 0$, $Q = 0$, donc $\Delta U = 0$.

> **Exemple : mélange dans un calorimètre.** $200\ \mathrm{g}$ d'eau à $80\ \mathrm{°C}$ et $300\ \mathrm{g}$ d'eau à $20\ \mathrm{°C}$ : $\Delta U = 0 \Rightarrow 0{,}2\,c\,(T_f - 80) + 0{,}3\,c\,(T_f - 20) = 0$, donc $T_f = 44\ \mathrm{°C}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Un gaz reçoit un travail de $300\ \mathrm{J}$ et cède un transfert thermique de $120\ \mathrm{J}$. Calculer la variation de son énergie interne.

<details><summary>Corrigé</summary>

$W = +300\ \mathrm{J}$, $Q = -120\ \mathrm{J}$ : $\Delta U = W + Q = 180\ \mathrm{J}$.

</details>

### Exercice 2 · ★★☆☆☆

Calculer l'énergie nécessaire pour chauffer $250\ \mathrm{g}$ d'eau de $15\ \mathrm{°C}$ à $65\ \mathrm{°C}$ ($c = 4{,}18 \times 10^3\ \mathrm{J\cdot K^{-1}\cdot kg^{-1}}$).

<details><summary>Corrigé</summary>

$Q = mc\Delta T = 0{,}250 \times 4180 \times 50 \approx 5{,}2 \times 10^4\ \mathrm{J}$.

</details>

### Exercice 3 · ★★☆☆☆

Dans un calorimètre parfaitement isolé, on mélange $200\ \mathrm{g}$ d'eau à $80\ \mathrm{°C}$ et $300\ \mathrm{g}$ d'eau à $20\ \mathrm{°C}$. Déterminer la température finale.

<details><summary>Corrigé</summary>

Système isolé : $\Delta U = 0$. $0{,}200 \times c \times (T_f - 80) + 0{,}300 \times c \times (T_f - 20) = 0 \iff 0{,}5\,T_f = 16 + 6 \iff T_f = 44\ \mathrm{°C}$.

</details>

### Exercice 4 · ★★★☆☆

Une bouilloire de puissance électrique $2000\ \mathrm{W}$ chauffe $1{,}5\ \mathrm{L}$ d'eau de $20$ à $100\ \mathrm{°C}$ en $5\ \mathrm{min}\ 14\ \mathrm{s}$.

1. Calculer la variation d'énergie interne de l'eau et le travail électrique reçu par la résistance.
2. En déduire le rendement de la bouilloire et commenter.

<details><summary>Corrigé</summary>

1. $\Delta U = 1{,}5 \times 4180 \times 80 \approx 5{,}02 \times 10^5\ \mathrm{J}$. $W_{\text{él}} = P\Delta t = 2000 \times 314 = 6{,}28 \times 10^5\ \mathrm{J}$.

2. $\eta = \dfrac{5{,}02 \times 10^5}{6{,}28 \times 10^5} \approx 0{,}80$ : $20\ \%$ de l'énergie est perdue par transfert thermique vers l'extérieur (parois, air).

</details>

### Exercice 5 · ★★★☆☆

Une voiture de $1200\ \mathrm{kg}$ roulant à $90\ \mathrm{km\cdot h^{-1}}$ freine jusqu'à l'arrêt. On suppose que toute l'énergie cinétique est convertie en énergie interne des $4$ disques de frein en acier ($5{,}0\ \mathrm{kg}$ chacun, $c = 450\ \mathrm{J\cdot K^{-1}\cdot kg^{-1}}$). Estimer l'élévation de température des disques.

<details><summary>Corrigé</summary>

$E_c = \dfrac{1}{2} \times 1200 \times 25^2 = 3{,}75 \times 10^5\ \mathrm{J}$. $\Delta T = \dfrac{E_c}{m c} = \dfrac{3{,}75 \times 10^5}{20 \times 450} \approx 42\ \mathrm{K}$.

</details>

### Exercice 6 · ★★★★☆

On fait chuter de l'eau d'une hauteur de $50\ \mathrm{m}$ (cascade). On suppose que toute l'énergie potentielle perdue se retrouve en énergie interne de l'eau. Estimer l'élévation de température de l'eau. Dans le bilan, quel terme représente une variation d'énergie du système et lequel un transfert ?

<details><summary>Corrigé</summary>

Système {eau} : $\Delta E_{pp} + \Delta U = 0$ (pas de transfert si on néglige les échanges avec l'air), donc $mc\Delta T = mgh$ et $\Delta T = \dfrac{gh}{c} = \dfrac{9{,}81 \times 50}{4180} \approx 0{,}12\ \mathrm{K}$.
$\Delta E_{pp}$ et $\Delta U$ sont des variations d'énergie du système ; il n'y a ici aucun terme de transfert ($W = Q = 0$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Énoncé du premier principe <details><summary>Réponse</summary>$\Delta U = W + Q$</details>
2. Signe de $Q$ si le système cède de l'énergie <details><summary>Réponse</summary>Négatif</details>
3. Deux contributions microscopiques à $U$ <details><summary>Réponse</summary>Énergie cinétique d'agitation, énergies potentielles d'interaction</details>
4. $\Delta U$ d'un système incompressible <details><summary>Réponse</summary>$\Delta U = mc\Delta T$</details>
5. Capacité thermique massique de l'eau <details><summary>Réponse</summary>$4{,}18 \times 10^3\ \mathrm{J\cdot K^{-1}\cdot kg^{-1}}$</details>
6. Sens spontané d'un transfert thermique <details><summary>Réponse</summary>Du corps chaud vers le corps froid</details>
7. Une hausse de $10\ \mathrm{°C}$ en kelvins <details><summary>Réponse</summary>$10\ \mathrm{K}$</details>
8. $\Delta U$ d'un système isolé <details><summary>Réponse</summary>$0$</details>
9. Énergie pour chauffer $1\ \mathrm{kg}$ d'eau de $1\ \mathrm{K}$ <details><summary>Réponse</summary>$4{,}18\ \mathrm{kJ}$</details>
10. Deux modes de transfert d'énergie <details><summary>Réponse</summary>Travail et transfert thermique</details>

# Fiches méthodes

## Effectuer un bilan d'énergie

1. **Définir le système** (et vérifier qu'il est fermé).
2. Préciser l'état initial et l'état final (températures, état physique).
3. Lister les transferts avec leur **signe** (reçu $+$, cédé $-$).
4. Écrire le premier principe $\Delta U = W + Q$ (ajouter $\Delta E_m$ si le système bouge ou change d'altitude).
5. Remplacer $\Delta U$ par $mc\Delta T$ et résoudre.

## Calorimétrie (mélange de corps)

- Système {tous les corps} isolé : $\sum m_i c_i (T_f - T_i) = 0$.
- Vérifier que $T_f$ est **entre** les températures initiales.
