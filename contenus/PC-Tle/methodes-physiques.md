# Cours

## 1. Principe : relier une grandeur mesurée à une concentration

Une **méthode physique** d'analyse mesure une grandeur (absorbance, conductivité, pression…) **sans transformer** le système. Une loi relie cette grandeur à une concentration ou à une quantité de matière. On l'exploite par **étalonnage** : on mesure la grandeur pour des solutions de concentrations connues, on trace la droite, puis on lit la concentration inconnue.

## 2. Absorbance et loi de Beer-Lambert

Une espèce colorée absorbe une partie de la lumière. L'**absorbance** $A$ (sans unité) se mesure au spectrophotomètre à une longueur d'onde $\lambda$ choisie, en général au **maximum d'absorption**.

**Loi de Beer-Lambert.** Pour une solution **diluée** :

$$A = \varepsilon \times \ell \times c = k \times c$$

avec $\varepsilon$ le coefficient d'absorption molaire ($\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$), $\ell$ la longueur de cuve ($\mathrm{cm}$) et $c$ la concentration ($\mathrm{mol\cdot L^{-1}}$).

**Validité :** solutions diluées (en pratique $A$ inférieure à environ $2$), lumière monochromatique, une seule espèce absorbante à cette longueur d'onde.

> **Exemple.** Une solution étalon à $2{,}0 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$ a une absorbance $0{,}40$, donc $k = 2{,}0 \times 10^{3}\ \mathrm{L\cdot mol^{-1}}$. Une solution inconnue d'absorbance $0{,}62$ a pour concentration $c = \dfrac{0{,}62}{2{,}0 \times 10^3} = 3{,}1 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$.

## 3. Conductance, conductivité et loi de Kohlrausch

Une solution contenant des **ions** conduit le courant. La **conductance** $G = \dfrac{I}{U}$ s'exprime en siemens ($\mathrm{S}$) ; la **conductivité** $\sigma$ (en $\mathrm{S\cdot m^{-1}}$) ne dépend que de la solution : $G = k_{\text{cellule}} \times \sigma$.

**Loi de Kohlrausch.** Pour une solution diluée contenant des ions $X_i$ de concentrations $[X_i]$ :

$$\sigma = \sum_i \lambda_i\,[X_i]$$

avec $\lambda_i$ la **conductivité ionique molaire** ($\mathrm{S\cdot m^2\cdot mol^{-1}}$) et $[X_i]$ en $\mathrm{mol\cdot m^{-3}}$.

**Attention aux unités :** $1\ \mathrm{mol\cdot L^{-1}} = 1000\ \mathrm{mol\cdot m^{-3}}$.

**Validité :** solutions diluées (en pratique $c$ inférieure à environ $10^{-2}\ \mathrm{mol\cdot L^{-1}}$).

> **Exemple.** Solution de chlorure de sodium à $c = 1{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}} = 10\ \mathrm{mol\cdot m^{-3}}$, avec $\lambda(\mathrm{Na^+}) = 5{,}01 \times 10^{-3}$ et $\lambda(\mathrm{Cl^-}) = 7{,}63 \times 10^{-3}\ \mathrm{S\cdot m^2\cdot mol^{-1}}$ : $\sigma = (5{,}01 + 7{,}63) \times 10^{-3} \times 10 \approx 0{,}126\ \mathrm{S\cdot m^{-1}}$.

## 4. Équation d'état du gaz parfait

Pour un gaz à faible pression :

$$P\,V = n\,R\,T$$

avec $P$ en $\mathrm{Pa}$, $V$ en $\mathrm{m^3}$, $n$ en $\mathrm{mol}$, $T$ en kelvins ($T = \theta + 273{,}15$) et $R = 8{,}314\ \mathrm{J\cdot K^{-1}\cdot mol^{-1}}$. Elle permet de déterminer la quantité de matière d'un gaz formé, en mesurant sa pression.

## 5. Spectroscopies infrarouge et UV-visible

- **UV-visible** : le spectre $A = f(\lambda)$ d'une espèce présente un maximum à $\lambda_{\max}$. Une espèce qui absorbe dans le visible a la **couleur complémentaire** de celle qu'elle absorbe.
- **Infrarouge** : on lit les bandes d'absorption en **nombre d'onde** $\sigma = 1/\lambda$ (en $\mathrm{cm^{-1}}$) et on les compare à une table pour identifier les **liaisons** et donc les **groupes caractéristiques**.

| Liaison | Nombre d'onde ($\mathrm{cm^{-1}}$) | Allure |
|---|---|---|
| $\mathrm{O{-}H}$ alcool | $3200$ – $3400$ | large, forte |
| $\mathrm{O{-}H}$ acide carboxylique | $2500$ – $3200$ | très large |
| $\mathrm{N{-}H}$ amine, amide | $3100$ – $3500$ | moyenne |
| $\mathrm{C{=}O}$ | $1650$ – $1750$ | fine, intense |
| $\mathrm{C{-}H}$ | $2800$ – $3100$ | moyenne |

# Exercices

### Exercice 1 · ★☆☆☆☆

Une gamme étalon de solutions de diiode donne $A = 0{,}20$ pour $c = 1{,}0 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$ (loi de Beer-Lambert vérifiée). Quelle est la concentration d'une solution d'absorbance $0{,}56$ ?

<details><summary>Corrigé</summary>

$k = \dfrac{0{,}20}{1{,}0 \times 10^{-4}} = 2{,}0 \times 10^3\ \mathrm{L\cdot mol^{-1}}$, donc $c = \dfrac{0{,}56}{2{,}0 \times 10^3} = 2{,}8 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$.

</details>

### Exercice 2 · ★★☆☆☆

Convertir en $\mathrm{mol\cdot m^{-3}}$ : a) $2{,}5 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$ ; b) $0{,}040\ \mathrm{mol\cdot L^{-1}}$.

<details><summary>Corrigé</summary>

On multiplie par $1000$ : a) $2{,}5\ \mathrm{mol\cdot m^{-3}}$ ; b) $40\ \mathrm{mol\cdot m^{-3}}$.

</details>

### Exercice 3 · ★★☆☆☆

Une solution de chlorure de sodium a une conductivité $\sigma = 0{,}0632\ \mathrm{S\cdot m^{-1}}$. Données : $\lambda(\mathrm{Na^+}) = 5{,}01 \times 10^{-3}$, $\lambda(\mathrm{Cl^-}) = 7{,}63 \times 10^{-3}\ \mathrm{S\cdot m^2\cdot mol^{-1}}$. Déterminer sa concentration en $\mathrm{mol\cdot L^{-1}}$.

<details><summary>Corrigé</summary>

$[\mathrm{Na^+}] = [\mathrm{Cl^-}] = c$, donc $\sigma = (\lambda_{\mathrm{Na^+}} + \lambda_{\mathrm{Cl^-}})\,c$ et
$c = \dfrac{0{,}0632}{12{,}64 \times 10^{-3}} = 5{,}00\ \mathrm{mol\cdot m^{-3}} = 5{,}00 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$.

</details>

### Exercice 4 · ★★★☆☆

Calculer la conductivité d'une solution de chlorure de calcium ($\mathrm{Ca^{2+}}$, $2\,\mathrm{Cl^-}$) de concentration en soluté apporté $c = 5{,}0 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$. Données : $\lambda(\mathrm{Ca^{2+}}) = 11{,}9 \times 10^{-3}$, $\lambda(\mathrm{Cl^-}) = 7{,}63 \times 10^{-3}\ \mathrm{S\cdot m^2\cdot mol^{-1}}$.

<details><summary>Corrigé</summary>

$c = 5{,}0\ \mathrm{mol\cdot m^{-3}}$, $[\mathrm{Ca^{2+}}] = c$ et $[\mathrm{Cl^-}] = 2c$ :
$\sigma = \lambda_{\mathrm{Ca^{2+}}}\,c + \lambda_{\mathrm{Cl^-}} \times 2c = (11{,}9 + 15{,}26) \times 10^{-3} \times 5{,}0 \approx 0{,}136\ \mathrm{S\cdot m^{-1}}$.

</details>

### Exercice 5 · ★★★☆☆

Une réaction produit du dioxyde de carbone recueilli dans un flacon de $2{,}0\ \mathrm{L}$ à $20\ \mathrm{°C}$. La pression due au gaz formé vaut $1{,}013 \times 10^5\ \mathrm{Pa}$. Déterminer la quantité de $\mathrm{CO_2}$ formée.

<details><summary>Corrigé</summary>

$n = \dfrac{PV}{RT} = \dfrac{1{,}013 \times 10^5 \times 2{,}0 \times 10^{-3}}{8{,}314 \times 293} \approx 8{,}3 \times 10^{-2}\ \mathrm{mol}$ (attention : $V$ en $\mathrm{m^3}$, $T$ en $\mathrm{K}$).

</details>

### Exercice 6 · ★★★★☆

Le spectre IR d'une espèce de formule $\mathrm{C_3H_6O_2}$ présente une bande très large entre $2500$ et $3200\ \mathrm{cm^{-1}}$ et une bande fine et intense vers $1710\ \mathrm{cm^{-1}}$.

1. Identifier les liaisons correspondantes.
2. En déduire la famille fonctionnelle et proposer une formule semi-développée et un nom.

<details><summary>Corrigé</summary>

1. Bande très large : $\mathrm{O{-}H}$ d'acide carboxylique ; bande vers $1710\ \mathrm{cm^{-1}}$ : $\mathrm{C{=}O}$.

2. Famille des acides carboxyliques : $\mathrm{CH_3{-}CH_2{-}COOH}$, acide propanoïque.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Loi de Beer-Lambert <details><summary>Réponse</summary>$A = \varepsilon\,\ell\,c$</details>
2. Unité de l'absorbance <details><summary>Réponse</summary>Aucune</details>
3. Loi de Kohlrausch <details><summary>Réponse</summary>$\sigma = \sum \lambda_i [X_i]$</details>
4. Unité de la conductivité <details><summary>Réponse</summary>$\mathrm{S\cdot m^{-1}}$</details>
5. $1\ \mathrm{mol\cdot L^{-1}}$ en $\mathrm{mol\cdot m^{-3}}$ <details><summary>Réponse</summary>$1000\ \mathrm{mol\cdot m^{-3}}$</details>
6. Si $c$ double, l'absorbance… <details><summary>Réponse</summary>double (solution diluée)</details>
7. Équation d'état du gaz parfait <details><summary>Réponse</summary>$PV = nRT$</details>
8. $25\ \mathrm{°C}$ en kelvins <details><summary>Réponse</summary>$298\ \mathrm{K}$</details>
9. Bande IR fine et intense vers $1700\ \mathrm{cm^{-1}}$ <details><summary>Réponse</summary>$\mathrm{C{=}O}$</details>
10. Bande IR large vers $3300\ \mathrm{cm^{-1}}$ <details><summary>Réponse</summary>$\mathrm{O{-}H}$ d'un alcool</details>
11. Longueur d'onde choisie pour un dosage spectrophotométrique <details><summary>Réponse</summary>Celle du maximum d'absorption</details>

# Fiches méthodes

## Exploiter une droite d'étalonnage

1. Vérifier que les points sont alignés **avec l'origine** : la loi (Beer-Lambert ou Kohlrausch) s'applique.
2. Calculer le coefficient directeur $k$ (ou le lire sur la modélisation).
3. Mesurer la grandeur pour la solution inconnue et calculer $c = \dfrac{\text{grandeur}}{k}$, ou lire graphiquement.
4. Si la valeur mesurée sort de la gamme, **diluer** la solution et tenir compte du facteur de dilution.

## Appliquer la loi de Kohlrausch

1. Écrire la liste des ions présents et leurs concentrations en fonction de $c$ (attention aux coefficients : $\mathrm{CaCl_2}$ donne $2\,\mathrm{Cl^-}$).
2. **Convertir** les concentrations en $\mathrm{mol\cdot m^{-3}}$.
3. Calculer $\sigma = \sum \lambda_i [X_i]$.
