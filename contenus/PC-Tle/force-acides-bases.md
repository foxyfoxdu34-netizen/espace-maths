# Cours

## 1. Produit ionique de l'eau

L'eau réagit très peu sur elle-même (autoprotolyse) : $\mathrm{2\,H_2O = H_3O^+ + HO^-}$. La constante d'équilibre associée est le **produit ionique de l'eau** :

$$K_e = \frac{[\mathrm{H_3O^+}]\,[\mathrm{HO^-}]}{c^{\circ 2}} = 1{,}0 \times 10^{-14} \text{ à } 25\ \mathrm{°C} \qquad pK_e = 14$$

Dans toute solution aqueuse à $25\ \mathrm{°C}$ : $[\mathrm{HO^-}] = \dfrac{10^{-14}}{[\mathrm{H_3O^+}]}$. Solution neutre : $[\mathrm{H_3O^+}] = [\mathrm{HO^-}]$, $\mathrm{pH} = 7$.

## 2. Constante d'acidité

Pour un couple $\mathrm{AH/A^-}$, la **constante d'acidité** est la constante d'équilibre de la réaction de l'acide avec l'eau :

$$\mathrm{AH + H_2O = A^- + H_3O^+} \qquad K_A = \frac{[\mathrm{A^-}]\,[\mathrm{H_3O^+}]}{[\mathrm{AH}]\,c^\circ} \qquad pK_A = -\log K_A$$

En prenant le logarithme : $\;\mathrm{pH} = pK_A + \log\dfrac{[\mathrm{A^-}]}{[\mathrm{AH}]}$.

Si $[\mathrm{A^-}] = [\mathrm{AH}]$, alors $\mathrm{pH} = pK_A$ : une mesure de pH permet d'**estimer** $K_A$.

## 3. Acides et bases forts ou faibles

- Un **acide fort** réagit **totalement** avec l'eau ($\tau = 1$) : $\mathrm{pH} = -\log c$. Exemples : acide chlorhydrique $(\mathrm{H_3O^+, Cl^-})$, acide nitrique $(\mathrm{H_3O^+, NO_3^-})$.
- Une **base forte** réagit totalement avec l'eau : $[\mathrm{HO^-}] = c$ et $\mathrm{pH} = 14 + \log c$. Exemple : soude $(\mathrm{Na^+, HO^-})$.
- Un **acide faible** réagit partiellement ($\tau < 1$) : acide éthanoïque $\mathrm{CH_3COOH}$ ($pK_A = 4{,}76$). Une **base faible** aussi : ammoniac $\mathrm{NH_3}$ ($pK_A(\mathrm{NH_4^+/NH_3}) = 9{,}25$).

**Comparer des forces** (à même concentration) : plus $K_A$ est **grand** (pK_A petit), plus l'acide est **fort** ; plus $pK_A$ est grand, plus la base conjuguée est forte. À même concentration, l'acide le plus fort donne le **pH le plus faible**.

## 4. Composition d'une solution d'acide faible

Avec $c$ l'acide apporté et $h = [\mathrm{H_3O^+}]_f$ (on néglige l'autoprotolyse) : $[\mathrm{A^-}] = h$ et $[\mathrm{AH}] = c - h$, donc

$$K_A = \frac{h^2}{c - h} \iff h^2 + K_A h - K_A c = 0$$

On résout cette **équation du second degré** et on garde la racine positive.

> **Exemple.** Acide éthanoïque à $c = 1{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$, $K_A = 10^{-4{,}76}$ : $h \approx 4{,}1 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$, $\mathrm{pH} \approx 3{,}39$ et $\tau = \dfrac{h}{c} \approx 4\ \%$.

## 5. Diagrammes de prédominance et de distribution

- $\mathrm{pH} < pK_A$ : l'**acide** $\mathrm{AH}$ prédomine ;
- $\mathrm{pH} > pK_A$ : la **base** $\mathrm{A^-}$ prédomine.

Le **diagramme de distribution** trace les pourcentages de $\mathrm{AH}$ et $\mathrm{A^-}$ en fonction du pH ; les courbes se croisent à $50\ \%$ pour $\mathrm{pH} = pK_A$.

**Indicateur coloré** : couple $\mathrm{HInd/Ind^-}$ dont les deux formes ont des couleurs différentes ; sa **zone de virage** est environ $[pK_A - 1\ ;\ pK_A + 1]$. Pour un titrage, on choisit un indicateur dont la zone de virage **contient le pH à l'équivalence**.

**Acides $\alpha$-aminés** : ils possèdent un groupe $\mathrm{{-}COOH}$ et un groupe $\mathrm{{-}NH_2}$, donc deux couples. Exemple de la glycine ($pK_{A1} \approx 2{,}3$, $pK_{A2} \approx 9{,}6$) : forme cationique $\mathrm{{}^+H_3N{-}CH_2{-}COOH}$ si $\mathrm{pH} < 2{,}3$, forme zwitterion $\mathrm{{}^+H_3N{-}CH_2{-}COO^-}$ entre $2{,}3$ et $9{,}6$, forme anionique $\mathrm{H_2N{-}CH_2{-}COO^-}$ au-delà.

## 6. Solution tampon

Une **solution tampon** a un pH qui varie **peu** par ajout modéré d'acide, de base ou par dilution. On l'obtient avec un mélange d'un acide faible et de sa base conjuguée en quantités voisines : $\mathrm{pH} \approx pK_A$. Exemple : le sang, tamponné vers $7{,}4$ par le couple $\mathrm{CO_2,H_2O/HCO_3^-}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer le pH à $25\ \mathrm{°C}$ : a) acide nitrique à $5{,}0 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$ ; b) soude à $2{,}0 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$.

<details><summary>Corrigé</summary>

a) Acide fort : $\mathrm{pH} = -\log(5{,}0 \times 10^{-3}) \approx 2{,}30$.

b) Base forte : $[\mathrm{HO^-}] = 2{,}0 \times 10^{-3}$, $[\mathrm{H_3O^+}] = \dfrac{10^{-14}}{2{,}0 \times 10^{-3}} = 5{,}0 \times 10^{-12}$, $\mathrm{pH} = 14 + \log(2{,}0 \times 10^{-3}) \approx 11{,}30$.

</details>

### Exercice 2 · ★★☆☆☆

Tracer (décrire) le diagramme de prédominance du couple $\mathrm{NH_4^+/NH_3}$ ($pK_A = 9{,}25$). Quelle espèce prédomine dans un milieu de pH $7{,}4$ ? de pH $11$ ?

<details><summary>Corrigé</summary>

$\mathrm{NH_4^+}$ prédomine pour $\mathrm{pH} < 9{,}25$, $\mathrm{NH_3}$ pour $\mathrm{pH} > 9{,}25$. À $\mathrm{pH} = 7{,}4$ : $\mathrm{NH_4^+}$. À $\mathrm{pH} = 11$ : $\mathrm{NH_3}$.

</details>

### Exercice 3 · ★★☆☆☆

Une solution contient de l'acide éthanoïque et des ions éthanoate avec $[\mathrm{CH_3COO^-}] = 3\,[\mathrm{CH_3COOH}]$. Calculer son pH ($pK_A = 4{,}76$).

<details><summary>Corrigé</summary>

$\mathrm{pH} = pK_A + \log 3 \approx 4{,}76 + 0{,}48 = 5{,}24$.

</details>

### Exercice 4 · ★★★☆☆

Une solution d'acide benzoïque à $c = 1{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ a un pH de $3{,}1$. Estimer $K_A$ et $pK_A$. L'acide benzoïque est-il plus fort que l'acide éthanoïque ($pK_A = 4{,}76$) ?

<details><summary>Corrigé</summary>

$h = 10^{-3{,}1} \approx 7{,}9 \times 10^{-4}$. $K_A = \dfrac{h^2}{c - h} \approx \dfrac{6{,}3 \times 10^{-7}}{9{,}2 \times 10^{-3}} \approx 6{,}9 \times 10^{-5}$, $pK_A \approx 4{,}2$. Son $pK_A$ est plus petit : il est plus fort que l'acide éthanoïque.

</details>

### Exercice 5 · ★★★☆☆

On titre l'acide éthanoïque par la soude ; le pH à l'équivalence vaut $8{,}7$. Choisir l'indicateur coloré : hélianthine ($3{,}1$–$4{,}4$), bleu de bromothymol ($6{,}0$–$7{,}6$), phénolphtaléine ($8{,}2$–$10{,}0$).

<details><summary>Corrigé</summary>

La phénolphtaléine, dont la zone de virage $[8{,}2\ ;\ 10{,}0]$ contient $8{,}7$.

</details>

### Exercice 6 · ★★★★☆

Calculer le pH et le taux d'avancement final d'une solution d'acide éthanoïque à $1{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ ($K_A = 10^{-4{,}76}$) en résolvant l'équation du second degré.

<details><summary>Corrigé</summary>

$h^2 + K_A h - K_A c = 0$ avec $K_A \approx 1{,}74 \times 10^{-5}$. Racine positive : $h = \dfrac{-K_A + \sqrt{K_A^2 + 4K_A c}}{2} \approx 4{,}1 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$.
$\mathrm{pH} \approx 3{,}39$ et $\tau = \dfrac{h}{c} \approx 0{,}041$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Valeur de $K_e$ à $25\ \mathrm{°C}$ <details><summary>Réponse</summary>$1{,}0 \times 10^{-14}$</details>
2. Expression de $K_A$ <details><summary>Réponse</summary>$\dfrac{[\mathrm{A^-}][\mathrm{H_3O^+}]}{[\mathrm{AH}]c^\circ}$</details>
3. Relation pH–pK_A <details><summary>Réponse</summary>$\mathrm{pH} = pK_A + \log\dfrac{[\mathrm{A^-}]}{[\mathrm{AH}]}$</details>
4. Espèce prédominante si $\mathrm{pH} < pK_A$ <details><summary>Réponse</summary>L'acide $\mathrm{AH}$</details>
5. pH d'une solution d'acide fort à $10^{-3}\ \mathrm{mol\cdot L^{-1}}$ <details><summary>Réponse</summary>$3$</details>
6. pH d'une soude à $10^{-2}\ \mathrm{mol\cdot L^{-1}}$ <details><summary>Réponse</summary>$12$</details>
7. Le plus fort de deux acides de $pK_A$ $3{,}8$ et $4{,}8$ <details><summary>Réponse</summary>Celui de $pK_A = 3{,}8$</details>
8. pH d'un mélange équimolaire $\mathrm{AH}$/$\mathrm{A^-}$ <details><summary>Réponse</summary>$\mathrm{pH} = pK_A$</details>
9. Zone de virage d'un indicateur <details><summary>Réponse</summary>Environ $pK_A \pm 1$</details>
10. Définition d'une solution tampon <details><summary>Réponse</summary>pH peu sensible aux ajouts modérés d'acide, de base ou à la dilution</details>
11. Formules des espèces dissoutes dans l'acide chlorhydrique <details><summary>Réponse</summary>$\mathrm{H_3O^+(aq)}$, $\mathrm{Cl^-(aq)}$</details>

# Fiches méthodes

## Déterminer si un acide est fort ou faible

1. Mesurer le pH d'une solution de concentration $c$ connue.
2. Comparer à $-\log c$ : égalité $\Rightarrow$ acide fort ; pH **plus grand** $\Rightarrow$ acide faible.
3. Ou calculer $\tau = \dfrac{10^{-\mathrm{pH}}}{c}$ : $\tau = 1$ fort, $\tau < 1$ faible.

## Exploiter un diagramme de prédominance

1. Placer $pK_A$ sur un axe de pH.
2. À gauche : forme **acide** ; à droite : forme **basique**.
3. Pour un acide $\alpha$-aminé (deux $pK_A$), trois zones : cation, zwitterion, anion.

## Calculer le pH d'un acide faible

1. Tableau d'avancement de $\mathrm{AH + H_2O = A^- + H_3O^+}$ : $[\mathrm{A^-}] = h$, $[\mathrm{AH}] = c - h$.
2. Écrire $K_A = \dfrac{h^2}{c - h}$ et résoudre $h^2 + K_A h - K_A c = 0$.
3. Garder la racine positive, puis $\mathrm{pH} = -\log h$.
