# Cours

## 1. Masse molaire et constante d'Avogadro

Une **mole** est un paquet de $N_A$ entités, avec la **constante d'Avogadro** $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$.

La **masse molaire atomique** d'un élément est la masse d'une mole d'atomes de cet élément (lue dans le tableau périodique). La **masse molaire moléculaire** $M$ d'une espèce est la masse d'une mole de ses entités : c'est la **somme des masses molaires atomiques** des atomes qui la composent.

Si $m_{\text{entité}}$ est la masse d'une entité :

$$M = N_A \times m_{\text{entité}}$$

> **Exemple.** Glucose $\mathrm{C_6H_{12}O_6}$ avec $M(\mathrm{C}) = 12{,}0$, $M(\mathrm{H}) = 1{,}0$ et $M(\mathrm{O}) = 16{,}0\ \mathrm{g\cdot mol^{-1}}$ : $M = 6 \times 12{,}0 + 12 \times 1{,}0 + 6 \times 16{,}0 = 180\ \mathrm{g\cdot mol^{-1}}$. Une molécule pèse $m = \dfrac{M}{N_A} = \dfrac{180}{6{,}02 \times 10^{23}} \approx 2{,}99 \times 10^{-22}\ \mathrm{g}$.

## 2. Quantité de matière d'un échantillon

La **quantité de matière** $n$ (en $\mathrm{mol}$) d'une espèce se détermine selon son état :

- **solide** (ou tout corps pur pesé) : $n = \dfrac{m}{M}$ ;
- **liquide** : on mesure un volume $V$, la masse vaut $m = \rho \times V$ ($\rho$ : **masse volumique**), donc $n = \dfrac{\rho \times V}{M}$ ;
- **gaz** : $n = \dfrac{V}{V_m}$, où $V_m$ est le **volume molaire** : le même pour tous les gaz à température et pression données ($V_m \approx 24{,}0\ \mathrm{L\cdot mol^{-1}}$ à $20\ \mathrm{^\circ C}$ et $1{,}013\ \mathrm{bar}$).

Pour un **mélange** de composition massique connue, on calcule d'abord la masse de chaque constituant, puis sa quantité de matière.

> **Exemple.** $5{,}00\ \mathrm{g}$ de chlorure de sodium ($M = 58{,}5\ \mathrm{g\cdot mol^{-1}}$) : $n \approx 8{,}55 \times 10^{-2}\ \mathrm{mol}$. $10{,}0\ \mathrm{mL}$ d'éthanol ($\rho = 0{,}789\ \mathrm{g\cdot mL^{-1}}$, $M = 46{,}0\ \mathrm{g\cdot mol^{-1}}$) : $m = 7{,}89\ \mathrm{g}$, $n \approx 0{,}172\ \mathrm{mol}$. $2{,}4\ \mathrm{L}$ de dioxyde de carbone à $20\ \mathrm{^\circ C}$ : $n = \dfrac{2{,}4}{24{,}0} = 0{,}10\ \mathrm{mol}$.

## 3. Concentrations d'une solution

Pour un soluté dissous dans un volume $V$ de solution :

- **concentration en quantité de matière** (ou concentration molaire) : $c = \dfrac{n}{V}$ en $\mathrm{mol\cdot L^{-1}}$ ;
- **concentration en masse** : $c_m = \dfrac{m}{V}$ en $\mathrm{g\cdot L^{-1}}$.

Elles sont reliées par la masse molaire du soluté :

$$c_m = c \times M$$

Inversement, la quantité de soluté contenue dans un volume $V$ vaut $n = c \times V = \dfrac{c_m \times V}{M}$.

> **Exemple.** On dissout $2{,}50\ \mathrm{g}$ de sulfate de cuivre anhydre ($M = 159{,}6\ \mathrm{g\cdot mol^{-1}}$) dans une fiole jaugée de $250{,}0\ \mathrm{mL}$ : $n \approx 1{,}57 \times 10^{-2}\ \mathrm{mol}$, $c = \dfrac{n}{V} \approx 6{,}27 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ et $c_m = 10{,}0\ \mathrm{g\cdot L^{-1}}$.

## 4. Absorbance, spectre et couleur

Un **spectrophotomètre** envoie une lumière monochromatique de longueur d'onde $\lambda$ à travers la solution. L'**absorbance** $A$ (sans unité, positive) traduit la part de lumière absorbée : plus $A$ est grand, moins la lumière est transmise.

Le **spectre d'absorption** est le graphe $A = f(\lambda)$. On repère la (ou les) longueur(s) d'onde du **maximum d'absorption** $\lambda_{\max}$.

**Couleur d'une solution** : une espèce qui absorbe dans un seul domaine du visible a la **couleur complémentaire** de la couleur absorbée (diamétralement opposée sur le **cercle chromatique**). Une espèce qui n'absorbe pas dans le visible ($400$ à $800\ \mathrm{nm}$) est **incolore**.

| Couleur absorbée | violet | bleu | vert | jaune | orange | rouge |
|---|---|---|---|---|---|---|
| Couleur perçue | jaune | orange | magenta | violet | bleu | cyan (bleu-vert) |

> **Exemple.** Les ions permanganate $\mathrm{MnO_4^-}$ absorbent surtout vers $525\ \mathrm{nm}$ (vert) : leur solution est magenta (violet-rose).

## 5. Loi de Beer-Lambert et dosage par étalonnage

**Loi de Beer-Lambert** : pour une solution **diluée** d'une espèce colorée, à une longueur d'onde donnée, l'absorbance est **proportionnelle** à la concentration :

$$A = k \times c$$

Le coefficient $k$ (en $\mathrm{L\cdot mol^{-1}}$) dépend de l'espèce, de $\lambda$, du solvant, de la température et de l'épaisseur de solution traversée $\ell$ (on écrit aussi $A = \varepsilon\,\ell\,c$). Si plusieurs espèces absorbent, leurs absorbances s'additionnent.

**Dosage par étalonnage** :

1. préparer une **gamme étalon** (solutions de concentrations connues, par dilution d'une solution mère) ;
2. régler le spectrophotomètre à $\lambda_{\max}$ (meilleure précision) et faire le « blanc » avec le solvant ;
3. mesurer les absorbances et tracer $A = f(c)$ : une **droite passant par l'origine** valide la loi ;
4. mesurer $A$ de la solution inconnue et lire (ou calculer) sa concentration.

**Limites** : la loi n'est plus vérifiée pour des solutions trop concentrées ; l'absorbance de l'inconnue doit être **dans le domaine de la gamme** (sinon, on dilue l'inconnue).

> **Exemple.** Une solution étalon à $2{,}0 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$ a une absorbance $0{,}40$ : $k = 200\ \mathrm{L\cdot mol^{-1}}$. Une solution inconnue de la même espèce donne $A = 0{,}58$ : $c = \dfrac{0{,}58}{200} = 2{,}9 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Une tasse de café contient $80\ \mathrm{mg}$ de caféine $\mathrm{C_8H_{10}N_4O_2}$. Données : $M(\mathrm{C}) = 12{,}0$ ; $M(\mathrm{H}) = 1{,}0$ ; $M(\mathrm{N}) = 14{,}0$ ; $M(\mathrm{O}) = 16{,}0\ \mathrm{g\cdot mol^{-1}}$ ; $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$.

1. Calculer la masse molaire de la caféine.
2. En déduire la quantité de matière, puis le nombre de molécules de caféine dans la tasse.

<details><summary>Corrigé</summary>

1. $M = 8 \times 12{,}0 + 10 \times 1{,}0 + 4 \times 14{,}0 + 2 \times 16{,}0 = 194\ \mathrm{g\cdot mol^{-1}}$.

2. $n = \dfrac{m}{M} = \dfrac{80 \times 10^{-3}}{194} \approx 4{,}1 \times 10^{-4}\ \mathrm{mol}$, soit $N = n \times N_A \approx 2{,}5 \times 10^{20}$ molécules.

</details>

### Exercice 2 · ★★☆☆☆

1. Quelle quantité de matière d'acétone $\mathrm{C_3H_6O}$ ($M = 58{,}0\ \mathrm{g\cdot mol^{-1}}$, $\rho = 0{,}784\ \mathrm{g\cdot mL^{-1}}$) contient un prélèvement de $20{,}0\ \mathrm{mL}$ ?
2. Quelle quantité de dioxygène contient un flacon de $120\ \mathrm{mL}$ à $20\ \mathrm{^\circ C}$ et $1{,}013\ \mathrm{bar}$ ($V_m = 24{,}0\ \mathrm{L\cdot mol^{-1}}$) ?

<details><summary>Corrigé</summary>

1. $m = \rho V = 0{,}784 \times 20{,}0 \approx 15{,}7\ \mathrm{g}$, donc $n = \dfrac{15{,}68}{58{,}0} \approx 0{,}270\ \mathrm{mol}$.

2. $n = \dfrac{V}{V_m} = \dfrac{0{,}120}{24{,}0} = 5{,}00 \times 10^{-3}\ \mathrm{mol}$ (le volume doit être en litres).

</details>

### Exercice 3 · ★★☆☆☆

On veut préparer $100{,}0\ \mathrm{mL}$ de solution de sulfate de cuivre à $c = 5{,}00 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ à partir de sulfate de cuivre anhydre ($M = 159{,}6\ \mathrm{g\cdot mol^{-1}}$). Quelle masse faut-il peser ? Quelle est la concentration en masse de la solution ?

<details><summary>Corrigé</summary>

$n = c \times V = 5{,}00 \times 10^{-2} \times 0{,}1000 = 5{,}00 \times 10^{-3}\ \mathrm{mol}$, donc $m = n \times M = 5{,}00 \times 10^{-3} \times 159{,}6 \approx 0{,}798\ \mathrm{g}$.
$c_m = c \times M = 5{,}00 \times 10^{-2} \times 159{,}6 \approx 7{,}98\ \mathrm{g\cdot L^{-1}}$.

</details>

### Exercice 4 · ★★☆☆☆

1. Le spectre d'absorption d'une solution présente un seul maximum, vers $600\ \mathrm{nm}$ (orange). Quelle est sa couleur ?
2. Une solution de diiode est jaune-orangé. Dans quel domaine de longueurs d'onde absorbe-t-elle principalement ?
3. Une solution de chlorure de sodium a une absorbance nulle de $400$ à $800\ \mathrm{nm}$. Conclure.

<details><summary>Corrigé</summary>

1. Elle absorbe l'orange et paraît de la couleur complémentaire : **bleue**.

2. Elle absorbe la couleur complémentaire du jaune-orangé, c'est-à-dire le **bleu-violet** (vers $400$ à $480\ \mathrm{nm}$).

3. Elle n'absorbe aucune radiation visible : elle est **incolore**.

</details>

### Exercice 5 · ★★★☆☆

Un échantillon de laiton de masse $12{,}0\ \mathrm{g}$ contient, en masse, $64\ \%$ de cuivre et $36\ \%$ de zinc. Données : $M(\mathrm{Cu}) = 63{,}5\ \mathrm{g\cdot mol^{-1}}$ ; $M(\mathrm{Zn}) = 65{,}4\ \mathrm{g\cdot mol^{-1}}$. Déterminer la quantité de matière de chaque métal. Quel métal compte le plus d'atomes ?

<details><summary>Corrigé</summary>

$m(\mathrm{Cu}) = 0{,}64 \times 12{,}0 = 7{,}68\ \mathrm{g}$, donc $n(\mathrm{Cu}) = \dfrac{7{,}68}{63{,}5} \approx 0{,}121\ \mathrm{mol}$.
$m(\mathrm{Zn}) = 0{,}36 \times 12{,}0 = 4{,}32\ \mathrm{g}$, donc $n(\mathrm{Zn}) = \dfrac{4{,}32}{65{,}4} \approx 6{,}6 \times 10^{-2}\ \mathrm{mol}$.
Le nombre d'atomes est proportionnel à $n$ : il y a davantage d'atomes de cuivre (environ $1{,}8$ fois plus).

</details>

### Exercice 6 · ★★★★☆

La solution de Dakin (antiseptique) contient des ions permanganate qui lui donnent sa couleur. On réalise une gamme étalon de permanganate de potassium à $\lambda = 525\ \mathrm{nm}$ :

| $c$ ($\mathrm{\mu mol\cdot L^{-1}}$) | $20$ | $40$ | $60$ | $80$ | $100$ |
|---|---|---|---|---|---|
| $A$ | $0{,}046$ | $0{,}092$ | $0{,}138$ | $0{,}184$ | $0{,}230$ |

La solution de Dakin a une absorbance $A = 0{,}145$. L'étiquette indique $0{,}0010\ \mathrm{g}$ de permanganate de potassium pour $100\ \mathrm{mL}$. Donnée : $M(\mathrm{KMnO_4}) = 158{,}0\ \mathrm{g\cdot mol^{-1}}$.

1. Pourquoi travailler à $525\ \mathrm{nm}$ ?
2. La loi de Beer-Lambert est-elle vérifiée ? Déterminer $k$.
3. Déterminer la concentration en masse de permanganate de potassium dans la solution de Dakin et comparer à l'étiquette.

<details><summary>Corrigé</summary>

1. C'est le maximum d'absorption des ions $\mathrm{MnO_4^-}$ : les mesures sont les plus précises.

2. $A/c$ est constant : $\dfrac{0{,}046}{20 \times 10^{-6}} = \dfrac{0{,}230}{100 \times 10^{-6}} = 2{,}30 \times 10^{3}\ \mathrm{L\cdot mol^{-1}}$. $A$ est proportionnelle à $c$ : la loi est vérifiée, $k = 2{,}30 \times 10^{3}\ \mathrm{L\cdot mol^{-1}}$.

3. $A = 0{,}145$ est dans le domaine de la gamme. $c = \dfrac{A}{k} = \dfrac{0{,}145}{2{,}30 \times 10^{3}} \approx 6{,}30 \times 10^{-5}\ \mathrm{mol\cdot L^{-1}}$, donc $c_m = c \times M \approx 9{,}96 \times 10^{-3}\ \mathrm{g\cdot L^{-1}}$.
Étiquette : $\dfrac{0{,}0010\ \mathrm{g}}{0{,}100\ \mathrm{L}} = 1{,}0 \times 10^{-2}\ \mathrm{g\cdot L^{-1}}$. Les valeurs concordent.

</details>

### Exercice 7 · ★★★★★

Pour doser le cuivre d'un alliage, on dissout un échantillon de $0{,}500\ \mathrm{g}$ dans un acide, puis on obtient $250{,}0\ \mathrm{mL}$ d'une solution bleu intense d'ions cuivre (complexés), dosée à $610\ \mathrm{nm}$. Gamme étalon :

| $c$ ($\mathrm{mmol\cdot L^{-1}}$) | $2{,}0$ | $4{,}0$ | $6{,}0$ | $8{,}0$ | $10{,}0$ |
|---|---|---|---|---|---|
| $A$ | $0{,}18$ | $0{,}36$ | $0{,}54$ | $0{,}72$ | $0{,}90$ |

La solution obtenue a une absorbance $A = 1{,}85$. Donnée : $M(\mathrm{Cu}) = 63{,}5\ \mathrm{g\cdot mol^{-1}}$.

1. Pourquoi ne peut-on pas exploiter directement cette mesure ?
2. On dilue la solution $5$ fois : $A' = 0{,}37$. En déduire la concentration en ions cuivre de la solution non diluée.
3. Calculer le pourcentage massique de cuivre dans l'alliage.

<details><summary>Corrigé</summary>

1. $A = 1{,}85$ est hors du domaine de la gamme ($A \le 0{,}90$) : rien ne garantit que la loi de Beer-Lambert y soit encore valable (solution trop concentrée). Il faut diluer.

2. $k = \dfrac{0{,}18}{2{,}0 \times 10^{-3}} = 90\ \mathrm{L\cdot mol^{-1}}$. Solution diluée : $c' = \dfrac{0{,}37}{90} \approx 4{,}1 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$ (dans la gamme). Solution mère : $c = 5\,c' \approx 2{,}06 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$.

3. $n(\mathrm{Cu}) = c \times V = 2{,}06 \times 10^{-2} \times 0{,}2500 \approx 5{,}14 \times 10^{-3}\ \mathrm{mol}$, donc $m(\mathrm{Cu}) \approx 0{,}326\ \mathrm{g}$. Pourcentage : $\dfrac{0{,}326}{0{,}500} \approx 65\ \%$ (c'est probablement un laiton).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Valeur de la constante d'Avogadro <details><summary>Réponse</summary>$N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$</details>
2. Masse molaire de l'eau $\mathrm{H_2O}$ ($\mathrm{H}$ : $1{,}0$ ; $\mathrm{O}$ : $16{,}0$) <details><summary>Réponse</summary>$18{,}0\ \mathrm{g\cdot mol^{-1}}$</details>
3. Quantité de matière dans $36\ \mathrm{g}$ d'eau <details><summary>Réponse</summary>$2{,}0\ \mathrm{mol}$</details>
4. Masse d'un liquide de volume $V$ et de masse volumique $\rho$ <details><summary>Réponse</summary>$m = \rho \times V$</details>
5. Quantité de matière dans $48\ \mathrm{L}$ de gaz avec $V_m = 24\ \mathrm{L\cdot mol^{-1}}$ <details><summary>Réponse</summary>$2{,}0\ \mathrm{mol}$</details>
6. Relation entre $c_m$, $c$ et $M$ <details><summary>Réponse</summary>$c_m = c \times M$</details>
7. Quantité de soluté dans $200\ \mathrm{mL}$ de solution à $0{,}50\ \mathrm{mol\cdot L^{-1}}$ <details><summary>Réponse</summary>$0{,}10\ \mathrm{mol}$</details>
8. Unité de l'absorbance <details><summary>Réponse</summary>Aucune (grandeur sans dimension)</details>
9. Énoncé de la loi de Beer-Lambert <details><summary>Réponse</summary>$A = k \times c$ : absorbance proportionnelle à la concentration (solutions diluées)</details>
10. Couleur d'une solution qui absorbe uniquement le rouge <details><summary>Réponse</summary>Cyan (bleu-vert), couleur complémentaire</details>
11. À quelle longueur d'onde régler le spectrophotomètre pour un dosage ? <details><summary>Réponse</summary>Au maximum d'absorption $\lambda_{\max}$</details>
12. Si la concentration double, l'absorbance… <details><summary>Réponse</summary>double (dans le domaine de validité de la loi)</details>
13. Que faire si l'absorbance de l'inconnue dépasse celle de la gamme ? <details><summary>Réponse</summary>Diluer la solution inconnue d'un facteur connu</details>

# Fiches méthodes

## Calculer une quantité de matière

1. Identifier l'**état** de l'espèce : solide pesé, liquide mesuré en volume, gaz, ou soluté en solution.
2. Calculer la masse molaire $M$ à partir des masses molaires atomiques si nécessaire.
3. Appliquer la bonne relation : $n = \dfrac{m}{M}$ ; $n = \dfrac{\rho V}{M}$ ; $n = \dfrac{V}{V_m}$ ; $n = c\,V$.
4. Vérifier les **unités** (volumes en $\mathrm{L}$ pour $V_m$ et $c$, $\rho$ et $V$ compatibles).

**Exemple d'application.** $5{,}0\ \mathrm{mL}$ de cyclohexane ($\rho = 0{,}78\ \mathrm{g\cdot mL^{-1}}$, $M = 84{,}0\ \mathrm{g\cdot mol^{-1}}$) : $m = 3{,}9\ \mathrm{g}$ et $n = \dfrac{3{,}9}{84{,}0} \approx 4{,}6 \times 10^{-2}\ \mathrm{mol}$.

## Préparer une solution de concentration donnée

1. Calculer la quantité de soluté nécessaire : $n = c \times V_{\text{fiole}}$.
2. En déduire la masse à peser : $m = n \times M$ (ou directement $m = c_m \times V$).
3. Peser dans une coupelle, transvaser dans la fiole jaugée, rincer, dissoudre dans un peu d'eau distillée.
4. Compléter jusqu'au **trait de jauge** et homogénéiser.

**Exemple d'application.** $50{,}0\ \mathrm{mL}$ de glucose à $0{,}100\ \mathrm{mol\cdot L^{-1}}$ ($M = 180\ \mathrm{g\cdot mol^{-1}}$) : $n = 5{,}00 \times 10^{-3}\ \mathrm{mol}$, $m = 0{,}900\ \mathrm{g}$.

## Réaliser un dosage par étalonnage

1. Tracer le spectre de l'espèce et choisir $\lambda_{\max}$.
2. Préparer une gamme étalon par dilutions, faire le blanc, mesurer les absorbances.
3. Tracer $A = f(c)$ et vérifier qu'on obtient une droite passant par l'origine ; déterminer $k$.
4. Mesurer $A$ de l'inconnue (diluée si nécessaire pour être dans la gamme) et calculer $c = \dfrac{A}{k}$, en tenant compte de la dilution.

**Exemple d'application.** Avec $k = 250\ \mathrm{L\cdot mol^{-1}}$, une inconnue diluée $10$ fois donne $A = 0{,}50$ : $c' = 2{,}0 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$, donc $c = 2{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$.

## Prévoir la couleur d'une solution

1. Repérer sur le spectre le domaine de **forte absorption** dans le visible.
2. Associer ce domaine à une couleur (violet $400$, bleu $470$, vert $530$, jaune $580$, orange $610$, rouge $700\ \mathrm{nm}$ environ).
3. La solution a la **couleur complémentaire** (opposée sur le cercle chromatique).
4. Pas d'absorption dans le visible : solution incolore.

**Exemple d'application.** Maximum d'absorption à $430\ \mathrm{nm}$ (violet-bleu) : solution jaune.
