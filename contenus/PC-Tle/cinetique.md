# Cours

## 1. Transformations lentes et rapides

Une transformation est **rapide** si elle semble achevée dès que les réactifs sont mis en contact (précipitation, réaction acide-base). Elle est **lente** si son évolution dure de quelques secondes à plusieurs jours : on peut alors la **suivre dans le temps**.

**Choix du capteur de suivi** : un spectrophotomètre si une espèce colorée apparaît ou disparaît, un conductimètre si la quantité d'ions varie, un capteur de pression si un gaz se forme, un pH-mètre si $[\mathrm{H_3O^+}]$ varie.

## 2. Facteurs cinétiques et catalyse

Un **facteur cinétique** est un paramètre qui modifie la durée d'évolution d'un système :

- la **température** : plus elle est élevée, plus la transformation est rapide (d'où la trempe, qui bloque l'évolution par refroidissement) ;
- la **concentration des réactifs** : plus elle est élevée, plus la transformation est rapide.

Un **catalyseur** accélère une transformation **sans être consommé** : il apparaît dans le mécanisme mais pas dans l'équation de la réaction. Il ne modifie pas l'état final. La catalyse peut être **homogène** (même phase que les réactifs), **hétérogène** (phase différente, ex. pot catalytique) ou **enzymatique** (une enzyme).

## 3. Vitesses volumiques et temps de demi-réaction

Pour un réactif $A$ et un produit $P$ (en $\mathrm{mol\cdot L^{-1}\cdot s^{-1}}$) :

$$v_{\text{disp}}(A) = -\frac{\mathrm{d}[A]}{\mathrm{d}t} \qquad\qquad v_{\text{app}}(P) = \frac{\mathrm{d}[P]}{\mathrm{d}t}$$

Graphiquement, c'est la **valeur absolue du coefficient directeur de la tangente** à la courbe $[A] = f(t)$ ou $[P] = f(t)$ à l'instant $t$. En général la vitesse **diminue** au cours du temps car les réactifs s'épuisent.

Le **temps de demi-réaction** $t_{1/2}$ est la durée au bout de laquelle l'avancement atteint la **moitié de sa valeur finale**. Si le réactif limitant est totalement consommé : $[A](t_{1/2}) = \dfrac{[A]_0}{2}$.

## 4. Loi de vitesse d'ordre 1

Une réaction suit une **loi de vitesse d'ordre 1** par rapport au réactif $A$ si :

$$v_{\text{disp}}(A) = k\,[A] \qquad\text{soit}\qquad \frac{\mathrm{d}[A]}{\mathrm{d}t} = -k\,[A]$$

avec $k$ la constante de vitesse (en $\mathrm{s^{-1}}$). La solution de cette équation différentielle est :

$$[A](t) = [A]_0\,\mathrm{e}^{-kt} \qquad\text{et}\qquad t_{1/2} = \frac{\ln 2}{k}$$

**Tests de l'ordre 1** : $v_{\text{disp}}$ est proportionnelle à $[A]$ ; ou $\ln[A]$ est une fonction affine du temps de pente $-k$ ; ou $t_{1/2}$ ne dépend pas de $[A]_0$.

> **Exemple.** $k = 2{,}5 \times 10^{-3}\ \mathrm{s^{-1}}$ et $[A]_0 = 0{,}050\ \mathrm{mol\cdot L^{-1}}$ : $t_{1/2} = \dfrac{\ln 2}{k} \approx 277\ \mathrm{s}$ et à $t = 600\ \mathrm{s}$, $[A] = 0{,}050\,\mathrm{e}^{-1{,}5} \approx 1{,}1 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$.

## 5. Mécanisme réactionnel

Une réaction est en réalité une succession d'**actes élémentaires** (chocs entre entités). L'ensemble forme le **mécanisme réactionnel**.

- Un **intermédiaire réactionnel** est formé puis consommé : il n'apparaît pas dans l'équation globale.
- Un **catalyseur** est consommé puis régénéré.
- L'**équation de la réaction** est la somme des actes élémentaires (après simplification).

**Flèche courbe.** Elle part d'un **site donneur** de doublet (doublet non liant ou liaison, souvent sur un atome riche en électrons ou chargé $-$) et pointe vers un **site accepteur** (atome pauvre en électrons, chargé $+$ ou $\delta+$). Elle représente le déplacement d'un doublet d'électrons.

**Interprétation microscopique.** Une température plus élevée augmente l'agitation : chocs plus **fréquents** et plus **efficaces**. Une concentration plus grande augmente la **fréquence** des chocs.

> **Exemple.** Décomposition de l'eau oxygénée catalysée par les ions iodure : $\mathrm{H_2O_2 + I^- \longrightarrow IO^- + H_2O}$ puis $\mathrm{H_2O_2 + IO^- \longrightarrow I^- + H_2O + O_2}$. Somme : $\mathrm{2\,H_2O_2 \longrightarrow 2\,H_2O + O_2}$. $\mathrm{I^-}$ est le catalyseur, $\mathrm{IO^-}$ l'intermédiaire réactionnel.

# Exercices

### Exercice 1 · ★☆☆☆☆

Pour chaque cas, proposer une méthode de suivi temporel : a) formation de diiode (brun) ; b) réaction produisant du dihydrogène gazeux ; c) hydrolyse d'un chlorure d'alkyle produisant des ions $\mathrm{H_3O^+}$ et $\mathrm{Cl^-}$.

<details><summary>Corrigé</summary>

a) Spectrophotométrie (espèce colorée). b) Mesure de pression (gaz formé) ou du volume de gaz. c) Conductimétrie (formation d'ions) ou pH-métrie.

</details>

### Exercice 2 · ★★☆☆☆

Une réaction d'ordre 1 a pour constante de vitesse $k = 2{,}5 \times 10^{-3}\ \mathrm{s^{-1}}$. Calculer $t_{1/2}$, puis la durée nécessaire pour que $[A]$ soit divisée par 10.

<details><summary>Corrigé</summary>

$t_{1/2} = \dfrac{\ln 2}{k} \approx 277\ \mathrm{s}$. $[A] = \dfrac{[A]_0}{10} \iff \mathrm{e}^{-kt} = \dfrac{1}{10} \iff t = \dfrac{\ln 10}{k} \approx 921\ \mathrm{s}$.

</details>

### Exercice 3 · ★★☆☆☆

Sur la courbe $[P] = f(t)$, la tangente à $t = 2{,}0\ \mathrm{min}$ passe par les points $(0\ ;\ 1{,}0)$ et $(5{,}0\ ;\ 6{,}0)$, concentrations en $\mathrm{mmol\cdot L^{-1}}$ et temps en minutes. Calculer la vitesse volumique d'apparition de $P$ à cet instant.

<details><summary>Corrigé</summary>

$v = \dfrac{6{,}0 - 1{,}0}{5{,}0 - 0} = 1{,}0\ \mathrm{mmol\cdot L^{-1}\cdot min^{-1}}$.

</details>

### Exercice 4 · ★★★☆☆

On suit la concentration d'un réactif :

| $t$ (min) | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| $[A]$ ($\mathrm{mmol\cdot L^{-1}}$) | 10,0 | 6,1 | 3,7 | 2,2 | 1,4 |

1. Montrer que, sur une même durée de $10\ \mathrm{min}$, $[A]$ est toujours divisée par le même facteur. Qu'en déduire pour $t_{1/2}$ ?
2. La réaction est-elle d'ordre 1 ? Estimer $k$.

<details><summary>Corrigé</summary>

1. De $t = 0$ à $t = 10\ \mathrm{min}$, $[A]$ est divisée par $\dfrac{10{,}0}{3{,}7} \approx 2{,}7$ ; de $t = 5$ à $t = 15$, par $\dfrac{6{,}1}{2{,}2} \approx 2{,}8$ ; de $t = 10$ à $t = 20$, par $\dfrac{3{,}7}{1{,}4} \approx 2{,}6$. Sur une même durée, $[A]$ est divisée par le même facteur quel que soit le point de départ : la durée pour diviser $[A]$ par 2 (environ $7\ \mathrm{min}$) ne dépend pas de la concentration de départ.

2. Oui, ordre 1. $k = \dfrac{\ln(10{,}0/3{,}7)}{10} \approx 0{,}10\ \mathrm{min^{-1}}$, d'où $t_{1/2} = \dfrac{\ln 2}{k} \approx 6{,}9\ \mathrm{min}$.

</details>

### Exercice 5 · ★★★☆☆

Mécanisme proposé pour la décomposition de l'eau oxygénée en présence d'ions fer(III) :
$\mathrm{2\,Fe^{3+} + H_2O_2 \longrightarrow 2\,Fe^{2+} + O_2 + 2\,H^+}$
$\mathrm{2\,Fe^{2+} + H_2O_2 + 2\,H^+ \longrightarrow 2\,Fe^{3+} + 2\,H_2O}$

1. Écrire l'équation de la réaction.
2. Identifier le catalyseur et l'intermédiaire réactionnel.

<details><summary>Corrigé</summary>

1. Somme : $\mathrm{2\,H_2O_2 \longrightarrow O_2 + 2\,H_2O}$.

2. $\mathrm{Fe^{3+}}$ est consommé puis régénéré : catalyseur. $\mathrm{Fe^{2+}}$ est formé puis consommé : intermédiaire réactionnel.

</details>

### Exercice 6 · ★★★★☆

Dans l'acte élémentaire $\mathrm{HO^- + CH_3{-}Br \longrightarrow CH_3{-}OH + Br^-}$, représenter (décrire) les flèches courbes et justifier leur sens. Donnée : le brome est plus électronégatif que le carbone.

<details><summary>Corrigé</summary>

Première flèche : d'un doublet non liant de l'oxygène de $\mathrm{HO^-}$ (site donneur, chargé $-$) vers l'atome de carbone (site accepteur, $\delta+$ car lié au brome plus électronégatif) : formation de la liaison $\mathrm{C{-}O}$.
Deuxième flèche : du doublet de la liaison $\mathrm{C{-}Br}$ vers l'atome de brome, qui part avec ce doublet sous forme de $\mathrm{Br^-}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Deux facteurs cinétiques <details><summary>Réponse</summary>Température, concentration des réactifs</details>
2. Un catalyseur modifie-t-il l'état final ? <details><summary>Réponse</summary>Non</details>
3. Définition de $v_{\text{disp}}(A)$ <details><summary>Réponse</summary>$-\dfrac{\mathrm{d}[A]}{\mathrm{d}t}$</details>
4. Lecture graphique d'une vitesse volumique <details><summary>Réponse</summary>Coefficient directeur de la tangente</details>
5. Définition de $t_{1/2}$ <details><summary>Réponse</summary>Durée pour atteindre la moitié de l'avancement final</details>
6. Loi d'ordre 1 <details><summary>Réponse</summary>$v = k[A]$</details>
7. Solution $[A](t)$ pour l'ordre 1 <details><summary>Réponse</summary>$[A]_0\,\mathrm{e}^{-kt}$</details>
8. $t_{1/2}$ pour l'ordre 1 <details><summary>Réponse</summary>$\dfrac{\ln 2}{k}$</details>
9. Espèce formée puis consommée dans un mécanisme <details><summary>Réponse</summary>Intermédiaire réactionnel</details>
10. Origine d'une flèche courbe <details><summary>Réponse</summary>Un doublet d'électrons (site donneur)</details>
11. Effet microscopique d'une hausse de température <details><summary>Réponse</summary>Chocs plus fréquents et plus efficaces</details>

# Fiches méthodes

## Déterminer une vitesse volumique ou un temps de demi-réaction

1. Tracer la **tangente** à la courbe à l'instant voulu et calculer son coefficient directeur (en valeur absolue pour un réactif).
2. Pour $t_{1/2}$ : repérer la valeur finale (asymptote), en prendre la **moitié** et lire l'abscisse correspondante.
3. Toujours indiquer les **unités** ($\mathrm{mol\cdot L^{-1}\cdot s^{-1}}$ ou $\mathrm{mmol\cdot L^{-1}\cdot min^{-1}}$…).

## Tester une loi d'ordre 1

- Tracer $v_{\text{disp}}$ en fonction de $[A]$ : une **droite passant par l'origine** confirme l'ordre 1, sa pente vaut $k$.
- Ou tracer $\ln[A]$ en fonction de $t$ : une **droite** de pente $-k$.
- Ou vérifier que $t_{1/2}$ est le même quel que soit le point de départ.

## Exploiter un mécanisme réactionnel

1. Additionner les actes élémentaires et simplifier ce qui apparaît des deux côtés.
2. Formé puis consommé : **intermédiaire** ; consommé puis régénéré : **catalyseur**.
3. Flèches courbes : du **donneur** de doublet ($-$, doublet non liant, liaison multiple) vers l'**accepteur** ($+$, $\delta+$).
