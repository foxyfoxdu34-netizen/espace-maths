# Cours

## 1. Échelles de description

Un **fluide** (liquide ou gaz) est constitué d'un très grand nombre d'entités (atomes, molécules, ions) en **mouvement désordonné** permanent.

- **Échelle microscopique** : on considère chaque entité, sa vitesse, ses chocs. Inexploitable en pratique (environ $2{,}5 \times 10^{22}$ molécules dans un litre d'air).
- **Échelle macroscopique** : on décrit le fluide par quelques grandeurs mesurables, qui sont des **moyennes** sur un très grand nombre d'entités : **masse volumique**, **pression**, **température**.

Dans un **gaz**, les entités sont éloignées les unes des autres : le gaz est **compressible**. Dans un **liquide**, elles sont au contact : on le considère comme **incompressible**.

## 2. Masse volumique

$$\rho = \frac{m}{V} \qquad (\mathrm{kg\cdot m^{-3}})$$

Elle traduit la quantité de matière « tassée » dans un volume donné, donc la proximité des entités.

> **Exemple.** Eau liquide : $\rho = 1{,}00 \times 10^{3}\ \mathrm{kg\cdot m^{-3}}$ ($1{,}00\ \mathrm{g\cdot mL^{-1}}$) ; air à $20\ \mathrm{°C}$ : $\rho \approx 1{,}2\ \mathrm{kg\cdot m^{-3}}$, environ 800 fois moins, car les molécules d'un gaz sont très espacées.

## 3. Pression et température

**Pression.** Les entités du fluide frappent sans cesse les parois : ces chocs exercent sur toute surface une force. La **pression** $P$ est la force exercée par unité de surface. Plus les chocs sont **nombreux** et **violents**, plus la pression est grande.

Unités : le **pascal** ($1\ \mathrm{Pa} = 1\ \mathrm{N\cdot m^{-2}}$) ; $1\ \mathrm{bar} = 1{,}0 \times 10^{5}\ \mathrm{Pa}$ ; pression atmosphérique normale $P_{\text{atm}} = 1{,}013 \times 10^{5}\ \mathrm{Pa}$. Elle se mesure avec un **manomètre** ou un capteur de pression.

**Température.** Elle mesure l'**agitation thermique** des entités : plus elles se déplacent vite en moyenne, plus la température est élevée. La température absolue $T$ s'exprime en **kelvins** :

$$T\ (\mathrm{K}) = \theta\ (\mathrm{°C}) + 273{,}15$$

Au **zéro absolu** ($0\ \mathrm{K}$), l'agitation serait minimale : aucune température ne peut être inférieure.

## 4. Loi de Mariotte

Pour une **quantité de gaz fixée**, à **température constante** :

$$P \times V = \text{constante} \qquad\text{soit}\qquad P_1 V_1 = P_2 V_2$$

Interprétation : si on réduit le volume, les molécules frappent plus souvent les parois, la pression augmente. Cette loi est un **modèle**, valable pour des pressions pas trop élevées. On la teste avec une seringue reliée à un capteur de pression (par exemple sur un microcontrôleur) : le graphe $P = f(1/V)$ est une droite passant par l'origine.

> **Exemple.** Une seringue bouchée contient $60\ \mathrm{mL}$ d'air à $1{,}0 \times 10^{5}\ \mathrm{Pa}$. On comprime lentement jusqu'à $20\ \mathrm{mL}$ : $P_2 = \dfrac{1{,}0 \times 10^{5} \times 60}{20} = 3{,}0 \times 10^{5}\ \mathrm{Pa}$.

## 5. Force pressante

Un fluide à la pression $P$ exerce sur une surface plane d'aire $S$ une **force pressante** :

- direction : **perpendiculaire** à la surface ;
- sens : du fluide **vers** la surface ;
- valeur :

$$F = P \times S \qquad (F \text{ en N},\ P \text{ en Pa},\ S \text{ en m}^2)$$

> **Exemple.** Sur une vitre de $1{,}2\ \mathrm{m} \times 0{,}80\ \mathrm{m}$, l'air extérieur exerce $F = 1{,}013 \times 10^{5} \times 0{,}96 \approx 9{,}7 \times 10^{4}\ \mathrm{N}$. La vitre ne casse pas car l'air intérieur exerce une force opposée de même valeur.

## 6. Loi fondamentale de la statique des fluides

Dans un fluide **incompressible** au repos, de masse volumique $\rho$, avec un axe $(Oz)$ **vertical orienté vers le haut** :

$$P_2 - P_1 = \rho\, g\, (z_1 - z_2)$$

- La pression **augmente avec la profondeur**.
- Deux points à la **même altitude** dans le même fluide ont la **même pression** (surfaces isobares horizontales, vases communicants).
- Dans l'eau, la pression augmente d'environ $1\ \mathrm{bar}$ tous les $10\ \mathrm{m}$.

> **Exemple.** Un plongeur à $20\ \mathrm{m}$ sous la surface d'un lac ($\rho = 1{,}00 \times 10^{3}\ \mathrm{kg\cdot m^{-3}}$) : $P = P_{\text{atm}} + \rho g h = 1{,}013 \times 10^{5} + 1{,}00 \times 10^{3} \times 9{,}81 \times 20 \approx 2{,}98 \times 10^{5}\ \mathrm{Pa}$, presque trois fois la pression atmosphérique.

# Exercices

### Exercice 1 · ★☆☆☆☆

Une éprouvette contenant $250\ \mathrm{mL}$ d'huile de tournesol a une masse de liquide de $230\ \mathrm{g}$. Calculer la masse volumique de l'huile en $\mathrm{g\cdot mL^{-1}}$ puis en $\mathrm{kg\cdot m^{-3}}$. L'huile flotte-t-elle sur l'eau ?

<details><summary>Corrigé</summary>

$\rho = \dfrac{230}{250} = 0{,}920\ \mathrm{g\cdot mL^{-1}} = 920\ \mathrm{kg\cdot m^{-3}}$. Elle est inférieure à celle de l'eau ($1000\ \mathrm{kg\cdot m^{-3}}$) : l'huile flotte.

</details>

### Exercice 2 · ★★☆☆☆

On comprime de l'air dans une seringue reliée à un capteur, à température constante :

| $V$ (mL) | 20 | 30 | 40 | 50 |
|---|---|---|---|---|
| $P$ (kPa) | 150 | 100 | 75 | 60 |

1. Montrer que ces mesures vérifient la loi de Mariotte.
2. Prévoir la pression pour $V = 25\ \mathrm{mL}$.

<details><summary>Corrigé</summary>

1. $P \times V$ vaut $20 \times 150 = 3000$, $30 \times 100 = 3000$, $40 \times 75 = 3000$, $50 \times 60 = 3000\ \mathrm{kPa\cdot mL}$ : le produit est constant.

2. $P = \dfrac{3000}{25} = 120\ \mathrm{kPa}$.

</details>

### Exercice 3 · ★★☆☆☆

Une bouteille en plastique fermée, contenant de l'air, est placée au soleil ; elle se gonfle. Plus tard, on l'emporte en montagne fermée et on constate qu'elle est aussi plus gonflée qu'en bas.

Interpréter ces deux observations à l'échelle microscopique.

<details><summary>Corrigé</summary>

Au soleil, la température augmente : les molécules d'air s'agitent plus vite, leurs chocs sur les parois sont plus fréquents et plus violents, la pression intérieure augmente et pousse les parois.
En montagne, la pression extérieure est plus faible (moins de molécules d'air au-dessus et autour) : les chocs des molécules extérieures sur la paroi sont moins nombreux que ceux des molécules intérieures, la bouteille se gonfle.

</details>

### Exercice 4 · ★★★☆☆

En mer ($\rho = 1025\ \mathrm{kg\cdot m^{-3}}$, $g = 9{,}81\ \mathrm{N\cdot kg^{-1}}$, $P_{\text{atm}} = 1{,}013 \times 10^{5}\ \mathrm{Pa}$) :

1. Calculer la pression subie par un plongeur à $15\ \mathrm{m}$ de profondeur.
2. À quelle profondeur la pression est-elle le double de la pression atmosphérique ?

<details><summary>Corrigé</summary>

1. $P = P_{\text{atm}} + \rho g h = 1{,}013 \times 10^{5} + 1025 \times 9{,}81 \times 15 \approx 2{,}52 \times 10^{5}\ \mathrm{Pa}$.

2. $P = 2P_{\text{atm}}$ si $\rho g h = P_{\text{atm}}$, soit $h = \dfrac{1{,}013 \times 10^{5}}{1025 \times 9{,}81} \approx 10{,}1\ \mathrm{m}$.

</details>

### Exercice 5 · ★★★☆☆

Un sous-marin est immobile à $100\ \mathrm{m}$ de profondeur (mêmes données qu'à l'exercice 4). Un hublot circulaire a un diamètre de $20\ \mathrm{cm}$ ; l'air intérieur est à la pression atmosphérique.

1. Calculer la force pressante exercée par l'eau sur le hublot.
2. Calculer la force pressante résultante (eau et air intérieur) qu'il doit supporter.

<details><summary>Corrigé</summary>

1. $P = 1{,}013 \times 10^{5} + 1025 \times 9{,}81 \times 100 \approx 1{,}11 \times 10^{6}\ \mathrm{Pa}$ ; $S = \pi \times 0{,}10^2 \approx 3{,}14 \times 10^{-2}\ \mathrm{m^2}$ ; $F = PS \approx 3{,}5 \times 10^{4}\ \mathrm{N}$, perpendiculaire au hublot, vers l'intérieur.

2. L'air intérieur exerce $P_{\text{atm}} S$ en sens opposé : $F_{\text{rés}} = (P - P_{\text{atm}})S = \rho g h S \approx 3{,}2 \times 10^{4}\ \mathrm{N}$, soit le poids d'une masse d'environ $3$ tonnes.

</details>

### Exercice 6 · ★★★★☆

Une bulle d'air de volume $1{,}0\ \mathrm{cm^3}$ s'échappe d'un plongeur à $20\ \mathrm{m}$ de profondeur dans un lac ($\rho = 1{,}00 \times 10^{3}\ \mathrm{kg\cdot m^{-3}}$). On suppose la température de l'eau uniforme.

1. Calculer la pression au niveau du plongeur.
2. Quel est le volume de la bulle en arrivant à la surface ?
3. Pourquoi un plongeur ne doit-il jamais remonter en bloquant sa respiration ?

<details><summary>Corrigé</summary>

1. $P_1 = 1{,}013 \times 10^{5} + 1{,}00 \times 10^{3} \times 9{,}81 \times 20 \approx 2{,}98 \times 10^{5}\ \mathrm{Pa}$.

2. Loi de Mariotte (quantité d'air et température fixées) : $V_2 = \dfrac{P_1 V_1}{P_{\text{atm}}} = \dfrac{2{,}975 \times 10^{5} \times 1{,}0}{1{,}013 \times 10^{5}} \approx 2{,}9\ \mathrm{cm^3}$.

3. L'air de ses poumons, comprimé en profondeur, verrait son volume presque tripler en remontant : risque de surpression pulmonaire. Il doit expirer pendant la remontée.

</details>

### Exercice 7 · ★★★★★

Un tube en U contient de l'eau ($\rho_e = 1000\ \mathrm{kg\cdot m^{-3}}$). On verse dans la branche de gauche de l'huile ($\rho_h = 920\ \mathrm{kg\cdot m^{-3}}$), non miscible, sur une hauteur $h_h = 10{,}0\ \mathrm{cm}$ au-dessus de la surface de séparation huile-eau, notée $A$.

1. Justifier que la pression en $A$ est égale à celle du point $B$ de la branche de droite situé à la même altitude.
2. Exprimer $P_A$ et $P_B$ en fonction de $P_{\text{atm}}$, puis en déduire la hauteur $h_e$ d'eau au-dessus de $B$ dans la branche de droite.
3. Quelle est la différence de niveau entre les deux surfaces libres ?

<details><summary>Corrigé</summary>

1. $A$ et $B$ sont dans le **même fluide** (l'eau), continu entre les deux, à la même altitude : d'après la loi fondamentale, $P_A = P_B$.

2. $P_A = P_{\text{atm}} + \rho_h g h_h$ et $P_B = P_{\text{atm}} + \rho_e g h_e$. L'égalité donne $h_e = \dfrac{\rho_h h_h}{\rho_e} = \dfrac{920 \times 10{,}0}{1000} = 9{,}2\ \mathrm{cm}$.

3. La surface libre de l'huile est $10{,}0 - 9{,}2 = 0{,}8\ \mathrm{cm}$ plus haut que celle de l'eau. Cette méthode permet de mesurer la masse volumique d'un liquide.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Trois grandeurs macroscopiques décrivant un fluide au repos <details><summary>Réponse</summary>Masse volumique, pression, température</details>
2. Masse volumique de l'eau en $\mathrm{kg\cdot m^{-3}}$ <details><summary>Réponse</summary>$1{,}00 \times 10^{3}\ \mathrm{kg\cdot m^{-3}}$</details>
3. Origine microscopique de la pression <details><summary>Réponse</summary>Les chocs des entités sur les parois</details>
4. Origine microscopique de la température <details><summary>Réponse</summary>L'agitation thermique des entités</details>
5. $25\ \mathrm{°C}$ en kelvins <details><summary>Réponse</summary>$298\ \mathrm{K}$ (298,15)</details>
6. $1\ \mathrm{bar}$ en pascals <details><summary>Réponse</summary>$1{,}0 \times 10^{5}\ \mathrm{Pa}$</details>
7. Loi de Mariotte et ses conditions <details><summary>Réponse</summary>$PV = \text{cte}$ pour une quantité de gaz fixée à température constante</details>
8. On divise le volume d'un gaz par 2 à $T$ constante : la pression… <details><summary>Réponse</summary>double</details>
9. Expression de la force pressante <details><summary>Réponse</summary>$F = P \times S$</details>
10. Direction de la force pressante <details><summary>Réponse</summary>Perpendiculaire à la surface, du fluide vers la surface</details>
11. Loi fondamentale de la statique des fluides <details><summary>Réponse</summary>$P_2 - P_1 = \rho g (z_1 - z_2)$, axe vertical vers le haut</details>
12. Augmentation de pression tous les $10\ \mathrm{m}$ d'eau <details><summary>Réponse</summary>Environ $1\ \mathrm{bar}$</details>
13. Pressions de deux points à la même altitude dans un même liquide au repos <details><summary>Réponse</summary>Égales</details>

# Fiches méthodes

## Utiliser la loi de Mariotte

1. Vérifier les conditions : **même quantité** de gaz, **même température**.
2. Écrire $P_1 V_1 = P_2 V_2$ et isoler l'inconnue.
3. Utiliser la **même unité** des deux côtés pour $P$ (et pour $V$) : pas besoin de convertir en unités SI.
4. Contrôler le sens de variation : volume plus petit, pression plus grande.

> **Exemple.** Un ballon de $2{,}0\ \mathrm{L}$ à $1{,}0 \times 10^{5}\ \mathrm{Pa}$ est comprimé à $1{,}5\ \mathrm{L}$ : $P_2 = \dfrac{1{,}0 \times 10^{5} \times 2{,}0}{1{,}5} \approx 1{,}3 \times 10^{5}\ \mathrm{Pa}$.

## Calculer une force pressante

1. Convertir l'aire en $\mathrm{m^2}$ ($1\ \mathrm{cm^2} = 10^{-4}\ \mathrm{m^2}$) et la pression en $\mathrm{Pa}$.
2. Calculer $F = P \times S$.
3. Représenter la force perpendiculairement à la surface, du fluide vers la surface.
4. Si un fluide agit de chaque côté, faire la **différence** des forces : $F = (P_1 - P_2)\,S$.

> **Exemple.** Piston de $3{,}0\ \mathrm{cm^2}$ dans un gaz à $1{,}0 \times 10^{5}\ \mathrm{Pa}$ : $F = 1{,}0 \times 10^{5} \times 3{,}0 \times 10^{-4} = 30\ \mathrm{N}$.

## Utiliser la loi fondamentale de la statique des fluides

1. Vérifier que le fluide est **incompressible** (liquide) et **au repos**.
2. Choisir un axe vertical **vers le haut** et repérer les altitudes $z_1$, $z_2$ (ou utiliser la profondeur $h = z_1 - z_2$).
3. Écrire $P_2 = P_1 + \rho g (z_1 - z_2)$, avec souvent $P_1 = P_{\text{atm}}$ à la surface libre.
4. Contrôler : le point le plus bas a la pression la plus grande.

> **Exemple.** Au fond d'une piscine de $2{,}0\ \mathrm{m}$ : $P = 1{,}013 \times 10^{5} + 1000 \times 9{,}81 \times 2{,}0 \approx 1{,}21 \times 10^{5}\ \mathrm{Pa}$.
