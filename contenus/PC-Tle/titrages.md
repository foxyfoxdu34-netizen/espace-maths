# Cours

## 1. Titre massique et densité

Une solution commerciale est souvent caractérisée par :

- son **titre massique** $w = \dfrac{m_{\text{soluté}}}{m_{\text{solution}}}$ (souvent en %) ;
- sa **densité** $d = \dfrac{\rho_{\text{solution}}}{\rho_{\text{eau}}}$ avec $\rho_{\text{eau}} = 1{,}00\ \mathrm{kg\cdot L^{-1}}$.

La concentration en soluté apporté s'en déduit (pour $1\ \mathrm{L}$ de solution) :

$$c = \frac{w \times d \times \rho_{\text{eau}}}{M}$$

> **Exemple.** Solution d'hydroxyde de sodium à $30\ \%$, $d = 1{,}33$, $M(\mathrm{NaOH}) = 40{,}0\ \mathrm{g\cdot mol^{-1}}$ : $1\ \mathrm{L}$ pèse $1330\ \mathrm{g}$ et contient $0{,}30 \times 1330 = 399\ \mathrm{g}$ de soude, soit $c = \dfrac{399}{40{,}0} \approx 9{,}98\ \mathrm{mol\cdot L^{-1}}$.

## 2. Principe d'un titrage

Un **titrage** détermine la quantité de matière d'une espèce (le **titré**) grâce à une réaction **totale, rapide et unique** avec un réactif de concentration connue (le **titrant**), versé à la burette.

À l'**équivalence**, les réactifs ont été introduits dans les **proportions stœchiométriques** : ils sont tous deux entièrement consommés. Pour $a\,A + b\,B \longrightarrow \ldots$ :

$$\frac{n_A^{\text{initial}}}{a} = \frac{n_B^{\text{versé à l'équivalence}}}{b} \qquad\text{soit}\qquad \frac{c_A\,V_A}{a} = \frac{c_B\,V_E}{b}$$

**Notation.** $V_E$ désigne le volume versé **à l'équivalence** ; ne pas confondre avec un état d'**équilibre**.

## 3. Composition du système au cours du titrage

On fait un **tableau d'avancement** pour un volume $V$ versé (réaction totale) :

- **avant** l'équivalence, le titrant est limitant : il est entièrement consommé, il reste du titré ;
- **après** l'équivalence, le titré a disparu, le titrant versé en excès s'accumule.

> **Exemple.** $V_A = 20{,}0\ \mathrm{mL}$ d'acide chlorhydrique à $c_A = 0{,}050\ \mathrm{mol\cdot L^{-1}}$ titrés par la soude à $c_B = 0{,}10\ \mathrm{mol\cdot L^{-1}}$ : $\mathrm{H_3O^+ + HO^- \longrightarrow 2\,H_2O}$, $V_E = 10{,}0\ \mathrm{mL}$. Pour $V = 5{,}0\ \mathrm{mL}$ : $n(\mathrm{H_3O^+}) = 1{,}0 \times 10^{-3} - 5{,}0 \times 10^{-4} = 5{,}0 \times 10^{-4}\ \mathrm{mol}$, $n(\mathrm{HO^-}) \approx 0$, $n(\mathrm{Na^+}) = 5{,}0 \times 10^{-4}\ \mathrm{mol}$, $n(\mathrm{Cl^-}) = 1{,}0 \times 10^{-3}\ \mathrm{mol}$.

## 4. Suivi pH-métrique

On mesure le pH après chaque ajout. La courbe $\mathrm{pH} = f(V)$ présente un **saut de pH** à l'équivalence.

- **Méthode des tangentes** : deux tangentes parallèles de part et d'autre du saut ; la parallèle équidistante coupe la courbe au point d'équivalence.
- **Méthode de la dérivée** : $V_E$ correspond à l'extremum de $\dfrac{\mathrm{d}\,\mathrm{pH}}{\mathrm{d}V}$.
- **Indicateur coloré** : il convient si sa **zone de virage** contient le pH à l'équivalence.

## 5. Suivi conductimétrique

On mesure la conductivité $\sigma$. Chaque partie de la courbe est presque une **droite** (on ajoute beaucoup d'eau au départ pour négliger la dilution) ; $V_E$ est l'abscisse de l'**intersection** des deux droites.

On justifie les pentes avec les conductivités ioniques molaires : avant l'équivalence, un ion **disparaît** et un autre le **remplace** ; après, des ions s'**ajoutent**.

> **Exemple.** Titrage de $\mathrm{H_3O^+}$ par $\mathrm{HO^-}$ (avec $\mathrm{Na^+}$) : avant $V_E$, chaque $\mathrm{H_3O^+}$ ($\lambda = 35{,}0 \times 10^{-3}$) est remplacé par un $\mathrm{Na^+}$ ($\lambda = 5{,}01 \times 10^{-3}$) : $\sigma$ **diminue**. Après $V_E$, on ajoute $\mathrm{Na^+}$ et $\mathrm{HO^-}$ : $\sigma$ **augmente**.

# Exercices

### Exercice 1 · ★☆☆☆☆

On titre $V_A = 20{,}0\ \mathrm{mL}$ d'une solution d'acide éthanoïque par la soude à $c_B = 0{,}100\ \mathrm{mol\cdot L^{-1}}$. L'équivalence est obtenue pour $V_E = 12{,}4\ \mathrm{mL}$. Équation : $\mathrm{CH_3COOH + HO^- \longrightarrow CH_3COO^- + H_2O}$. Calculer $c_A$.

<details><summary>Corrigé</summary>

Stœchiométrie 1 pour 1 : $c_A V_A = c_B V_E$, donc $c_A = \dfrac{0{,}100 \times 12{,}4}{20{,}0} = 6{,}20 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$.

</details>

### Exercice 2 · ★★☆☆☆

Quel volume de solution commerciale de soude ($w = 30\ \%$, $d = 1{,}33$, $M = 40{,}0\ \mathrm{g\cdot mol^{-1}}$) faut-il prélever pour préparer $500\ \mathrm{mL}$ de solution à $0{,}10\ \mathrm{mol\cdot L^{-1}}$ ?

<details><summary>Corrigé</summary>

$c_0 = \dfrac{0{,}30 \times 1330}{40{,}0} \approx 9{,}98\ \mathrm{mol\cdot L^{-1}}$. Conservation de la quantité de soluté : $V_0 = \dfrac{0{,}10 \times 0{,}500}{9{,}98} \approx 5{,}0 \times 10^{-3}\ \mathrm{L} = 5{,}0\ \mathrm{mL}$.

</details>

### Exercice 3 · ★★☆☆☆

Lors du titrage de l'exemple du cours (acide chlorhydrique par la soude, $V_E = 10{,}0\ \mathrm{mL}$), établir la composition du système pour $V = 15{,}0\ \mathrm{mL}$ de soude versée.

<details><summary>Corrigé</summary>

$n(\mathrm{HO^-})_{\text{versé}} = 0{,}10 \times 15{,}0 \times 10^{-3} = 1{,}5 \times 10^{-3}\ \mathrm{mol}$ ; $n(\mathrm{H_3O^+})_{\text{initial}} = 1{,}0 \times 10^{-3}\ \mathrm{mol}$.
Après l'équivalence, $\mathrm{H_3O^+}$ a disparu ; il reste $n(\mathrm{HO^-}) = 5{,}0 \times 10^{-4}\ \mathrm{mol}$. Ions spectateurs : $n(\mathrm{Na^+}) = 1{,}5 \times 10^{-3}\ \mathrm{mol}$, $n(\mathrm{Cl^-}) = 1{,}0 \times 10^{-3}\ \mathrm{mol}$.

</details>

### Exercice 4 · ★★★☆☆

Un vinaigre est dilué 10 fois. On titre $10{,}0\ \mathrm{mL}$ de la solution diluée par la soude à $0{,}100\ \mathrm{mol\cdot L^{-1}}$ : $V_E = 14{,}2\ \mathrm{mL}$. Calculer la concentration en quantité de matière puis en masse d'acide éthanoïque du vinaigre ($M = 60{,}0\ \mathrm{g\cdot mol^{-1}}$).

<details><summary>Corrigé</summary>

Solution diluée : $c' = \dfrac{0{,}100 \times 14{,}2}{10{,}0} = 0{,}142\ \mathrm{mol\cdot L^{-1}}$. Vinaigre : $c = 10\,c' = 1{,}42\ \mathrm{mol\cdot L^{-1}}$, soit $c_m = c \times M \approx 85{,}2\ \mathrm{g\cdot L^{-1}}$.

</details>

### Exercice 5 · ★★★☆☆

On titre une solution d'acide chlorhydrique par la soude avec un suivi conductimétrique. Données ($10^{-3}\ \mathrm{S\cdot m^2\cdot mol^{-1}}$) : $\lambda(\mathrm{H_3O^+}) = 35{,}0$ ; $\lambda(\mathrm{Na^+}) = 5{,}01$ ; $\lambda(\mathrm{HO^-}) = 19{,}8$ ; $\lambda(\mathrm{Cl^-}) = 7{,}63$. Justifier l'allure de la courbe $\sigma = f(V)$.

<details><summary>Corrigé</summary>

Avant l'équivalence, $\mathrm{H_3O^+}$ est consommé et remplacé par $\mathrm{Na^+}$, moins conducteur : $\sigma$ diminue. Les ions $\mathrm{Cl^-}$ restent constants. Après l'équivalence, $\mathrm{Na^+}$ et $\mathrm{HO^-}$ s'accumulent : $\sigma$ augmente. La courbe est en « V » ; $V_E$ est l'abscisse du point anguleux.

</details>

### Exercice 6 · ★★★★☆

Un comprimé de vitamine C (acide ascorbique $\mathrm{C_6H_8O_6}$, monoacide, $M = 176\ \mathrm{g\cdot mol^{-1}}$) est dissous dans une fiole de $100{,}0\ \mathrm{mL}$. On titre $10{,}0\ \mathrm{mL}$ de cette solution par la soude à $2{,}00 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ (suivi pH-métrique) : $V_E = 14{,}2\ \mathrm{mL}$. L'étiquette annonce « vitamine C 500 ». Commenter.

<details><summary>Corrigé</summary>

Dans le prélèvement : $n = c_B V_E = 2{,}00 \times 10^{-2} \times 14{,}2 \times 10^{-3} = 2{,}84 \times 10^{-4}\ \mathrm{mol}$.
Dans le comprimé (10 fois plus) : $n_0 = 2{,}84 \times 10^{-3}\ \mathrm{mol}$, soit $m = n_0 M \approx 0{,}500\ \mathrm{g} = 500\ \mathrm{mg}$. Conforme à l'étiquette.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Définition de l'équivalence <details><summary>Réponse</summary>Réactifs introduits dans les proportions stœchiométriques</details>
2. Relation à l'équivalence pour une réaction 1 pour 1 <details><summary>Réponse</summary>$c_A V_A = c_B V_E$</details>
3. Trois qualités d'une réaction de titrage <details><summary>Réponse</summary>Totale, rapide, unique</details>
4. Réactif limitant avant l'équivalence <details><summary>Réponse</summary>Le réactif titrant</details>
5. Méthode graphique sur une courbe pH-métrique <details><summary>Réponse</summary>Méthode des tangentes parallèles ou de la dérivée</details>
6. Repérer $V_E$ en conductimétrie <details><summary>Réponse</summary>Intersection des deux droites</details>
7. Masse d'un litre de solution de densité $1{,}2$ <details><summary>Réponse</summary>$1{,}2\ \mathrm{kg}$</details>
8. Choix d'un indicateur coloré <details><summary>Réponse</summary>Zone de virage contenant le pH à l'équivalence</details>
9. Pourquoi ajouter beaucoup d'eau en conductimétrie ? <details><summary>Réponse</summary>Pour négliger la dilution (portions de droites)</details>
10. $c_A V_A = c_B V_E$ avec $V_A = 10$, $c_B = 0{,}1$, $V_E = 20$ (mL, $\mathrm{mol\cdot L^{-1}}$) <details><summary>Réponse</summary>$c_A = 0{,}2\ \mathrm{mol\cdot L^{-1}}$</details>

# Fiches méthodes

## Exploiter un titrage

1. Écrire l'**équation** de la réaction support du titrage et repérer les coefficients $a$ et $b$.
2. Lire $V_E$ sur la courbe (tangentes, dérivée, intersection de droites, changement de couleur).
3. Écrire la relation à l'équivalence $\dfrac{n_A}{a} = \dfrac{c_B V_E}{b}$.
4. Remonter à la grandeur demandée (concentration, masse, pourcentage) en tenant compte des **dilutions** et des **prélèvements**.

## Justifier l'allure d'une courbe de titrage conductimétrique

1. Lister les ions présents **avant** et **après** l'équivalence.
2. Avant : quel ion disparaît, quel ion le remplace ? Comparer leurs $\lambda$ pour savoir si $\sigma$ monte ou descend.
3. Après : quels ions s'ajoutent ? $\sigma$ augmente.
4. Ne pas oublier les **ions spectateurs** (constants si on néglige la dilution).
