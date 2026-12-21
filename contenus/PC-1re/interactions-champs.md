# Cours

## 1. Charge électrique et électrisation

La matière contient des particules chargées : **protons** (charge $+e$) et **électrons** (charge $-e$), avec la **charge élémentaire** $e = 1{,}60 \times 10^{-19}\ \mathrm{C}$. Toute charge est un multiple entier de $e$ : $q = \pm N e$.

Un corps neutre possède autant de protons que d'électrons. Il s'**électrise** en gagnant des électrons (il devient négatif) ou en en perdant (il devient positif) :

- **par frottement** : une règle en plastique frottée avec un chiffon arrache des électrons au chiffon ;
- **par contact** : un corps chargé partage une partie de sa charge avec un corps neutre qu'il touche ;
- **par influence** : un corps chargé approché (sans contact) d'un conducteur neutre y **déplace** les charges ; les charges de signe opposé se rapprochent, d'où une **attraction** (un bâton chargé attire de petits morceaux de papier).

Deux charges de **même signe se repoussent**, deux charges de **signes opposés s'attirent**.

> **Exemple.** Une règle porte la charge $q = -3{,}2 \times 10^{-9}\ \mathrm{C}$ : elle a gagné $N = \dfrac{|q|}{e} = \dfrac{3{,}2 \times 10^{-9}}{1{,}60 \times 10^{-19}} = 2{,}0 \times 10^{10}$ électrons.

## 2. Loi de Coulomb

Deux charges ponctuelles $q_A$ et $q_B$, séparées d'une distance $d$, exercent l'une sur l'autre des forces **opposées**, portées par la droite $(AB)$, d'intensité :

$$F = k\,\frac{|q_A\, q_B|}{d^2} \qquad k = 8{,}99 \times 10^{9}\ \mathrm{N\cdot m^2\cdot C^{-2}}$$

**Écriture vectorielle.** Avec $\vec{u}_{AB}$ le vecteur unitaire dirigé de $A$ vers $B$ :

$$\vec{F}_{A/B} = k\,\frac{q_A\, q_B}{d^2}\,\vec{u}_{AB} = -\vec{F}_{B/A}$$

Si $q_A q_B > 0$, $\vec{F}_{A/B}$ est dans le sens de $\vec{u}_{AB}$ : répulsion. Si $q_A q_B < 0$ : attraction.

> **Exemple.** Atome d'hydrogène, $d = 5{,}3 \times 10^{-11}\ \mathrm{m}$ : $F = \dfrac{8{,}99 \times 10^{9} \times (1{,}60 \times 10^{-19})^2}{(5{,}3 \times 10^{-11})^2} \approx 8{,}2 \times 10^{-8}\ \mathrm{N}$ (attraction).

## 3. Force de gravitation et analogies

Deux corps ponctuels (ou à répartition sphérique de masse) de masses $m_A$ et $m_B$ s'attirent :

$$\vec{F}_{A/B} = -G\,\frac{m_A\, m_B}{d^2}\,\vec{u}_{AB} \qquad G = 6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$$

**Analogies** avec la loi de Coulomb :

| | Interaction gravitationnelle | Interaction électrostatique |
|---|---|---|
| Grandeur en jeu | masse (toujours positive) | charge (positive ou négative) |
| Dépendance en distance | $1/d^2$ | $1/d^2$ |
| Nature | toujours attractive | attractive ou répulsive |
| Constante | $G$ | $k$ |

> **Exemple.** Dans l'atome d'hydrogène, $F_g = \dfrac{6{,}67 \times 10^{-11} \times 9{,}11 \times 10^{-31} \times 1{,}67 \times 10^{-27}}{(5{,}3 \times 10^{-11})^2} \approx 3{,}6 \times 10^{-47}\ \mathrm{N}$, environ $2 \times 10^{39}$ fois plus faible que la force électrostatique : à l'échelle atomique, la gravitation est négligeable.

## 4. Champ de gravitation

Un corps de masse $M$ modifie l'espace autour de lui : il crée un **champ de gravitation** $\vec{\mathcal{G}}$. Un corps de masse $m$ placé en ce point subit $\vec{F} = m\,\vec{\mathcal{G}}$.

Pour un astre de centre $O$, en un point $P$ à la distance $d$ de $O$ :

$$\vec{\mathcal{G}}(P) = -G\,\frac{M}{d^2}\,\vec{u}_{OP} \qquad \mathcal{G} = G\,\frac{M}{d^2}\ \ (\mathrm{N\cdot kg^{-1}})$$

Le champ est dirigé **vers le centre de l'astre**. Une **ligne de champ** est une courbe tangente en chaque point au vecteur champ, orientée dans son sens : ici, des demi-droites radiales convergeant vers l'astre. Au voisinage du sol, sur quelques kilomètres, on assimile le champ à un champ **uniforme**, le champ de pesanteur $\vec{g}$.

> **Exemple.** À la surface de la Terre ($M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$, $R_T = 6{,}37 \times 10^{6}\ \mathrm{m}$) : $\mathcal{G} = \dfrac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24}}{(6{,}37 \times 10^{6})^2} \approx 9{,}81\ \mathrm{N\cdot kg^{-1}}$.

## 5. Champ électrostatique

Une charge $Q$ crée un **champ électrostatique** $\vec{E}$. Une charge $q$ placée en un point de ce champ subit $\vec{F} = q\,\vec{E}$ ($E$ en $\mathrm{N\cdot C^{-1}}$ ou $\mathrm{V\cdot m^{-1}}$).

Pour une charge ponctuelle $Q$ placée en $O$ :

$$\vec{E}(P) = k\,\frac{Q}{d^2}\,\vec{u}_{OP}$$

- $Q > 0$ : $\vec{E}$ est **centrifuge** (s'éloigne de $Q$) ; $Q < 0$ : $\vec{E}$ est **centripète**.
- Si $q > 0$, $\vec{F}$ a le sens de $\vec{E}$ ; si $q < 0$ (électron), $\vec{F}$ est de sens opposé.
- Les lignes de champ **partent des charges positives** et **arrivent sur les charges négatives**. On les cartographie avec des grains de semoule dans l'huile, qui s'alignent selon $\vec{E}$.

> **Exemple.** À $10\ \mathrm{cm}$ d'une charge $Q = 1{,}0 \times 10^{-9}\ \mathrm{C}$ : $E = \dfrac{8{,}99 \times 10^{9} \times 1{,}0 \times 10^{-9}}{0{,}10^2} \approx 9{,}0 \times 10^{2}\ \mathrm{V\cdot m^{-1}}$, dirigé vers l'extérieur.

## 6. Condensateur plan

Deux plaques conductrices parallèles, distantes de $d$, soumises à une tension $U$, forment un **condensateur plan**. Entre les plaques (loin des bords), le champ est **uniforme** :

- direction : **perpendiculaire** aux plaques ;
- sens : de la plaque **positive** vers la plaque **négative** ;
- valeur : $E = \dfrac{U}{d}$.

Les lignes de champ sont des droites parallèles, régulièrement espacées.

> **Exemple.** $U = 200\ \mathrm{V}$, $d = 2{,}0\ \mathrm{cm}$ : $E = \dfrac{200}{0{,}020} = 1{,}0 \times 10^{4}\ \mathrm{V\cdot m^{-1}}$. Un électron y subit $F = eE = 1{,}6 \times 10^{-15}\ \mathrm{N}$, dirigée vers la plaque positive.

# Exercices

### Exercice 1 · ★☆☆☆☆

Deux charges ponctuelles $q_1 = 2{,}0 \times 10^{-6}\ \mathrm{C}$ et $q_2 = -3{,}0 \times 10^{-6}\ \mathrm{C}$ sont distantes de $10\ \mathrm{cm}$. Calculer l'intensité de la force exercée par l'une sur l'autre. Est-elle attractive ou répulsive ?

<details><summary>Corrigé</summary>

$F = k\,\dfrac{|q_1 q_2|}{d^2} = \dfrac{8{,}99 \times 10^{9} \times 2{,}0 \times 10^{-6} \times 3{,}0 \times 10^{-6}}{0{,}10^2} \approx 5{,}4\ \mathrm{N}$. Les charges sont de signes opposés : la force est **attractive**.

</details>

### Exercice 2 · ★★☆☆☆

Un ballon frotté sur des cheveux porte la charge $q = -4{,}8 \times 10^{-9}\ \mathrm{C}$.

1. A-t-il gagné ou perdu des électrons ? Combien ?
2. Approché d'un mince filet d'eau, il le dévie. Expliquer.

<details><summary>Corrigé</summary>

1. La charge est négative : il a **gagné** des électrons. $N = \dfrac{4{,}8 \times 10^{-9}}{1{,}60 \times 10^{-19}} = 3{,}0 \times 10^{10}$ électrons.

2. Phénomène d'**influence** : les charges positives des molécules d'eau se rapprochent du ballon, les charges négatives s'en éloignent. Les charges proches étant attirées plus fortement que les charges éloignées ne sont repoussées (la force décroît en $1/d^2$), le filet est globalement **attiré**.

</details>

### Exercice 3 · ★★☆☆☆

Mars a pour masse $M = 6{,}42 \times 10^{23}\ \mathrm{kg}$ et pour rayon $R = 3{,}39 \times 10^{6}\ \mathrm{m}$.

1. Calculer la valeur du champ de gravitation à sa surface.
2. En déduire la force de gravitation subie par un robot de $80\ \mathrm{kg}$. Préciser direction et sens.

<details><summary>Corrigé</summary>

1. $\mathcal{G} = \dfrac{GM}{R^2} = \dfrac{6{,}67 \times 10^{-11} \times 6{,}42 \times 10^{23}}{(3{,}39 \times 10^{6})^2} \approx 3{,}73\ \mathrm{N\cdot kg^{-1}}$.

2. $F = m\mathcal{G} = 80 \times 3{,}73 \approx 3{,}0 \times 10^{2}\ \mathrm{N}$, direction verticale (droite passant par le centre de Mars), sens vers le centre de Mars.

</details>

### Exercice 4 · ★★★☆☆

Deux protons d'un noyau sont distants de $d$. Données : $m_p = 1{,}67 \times 10^{-27}\ \mathrm{kg}$.

1. Exprimer puis calculer le rapport $\dfrac{F_e}{F_g}$ des intensités des forces électrostatique et gravitationnelle entre eux. Dépend-il de $d$ ?
2. Les protons se repoussent : qu'est-ce qui assure la cohésion du noyau ?

<details><summary>Corrigé</summary>

1. $\dfrac{F_e}{F_g} = \dfrac{k e^2 / d^2}{G m_p^2 / d^2} = \dfrac{k e^2}{G m_p^2} = \dfrac{8{,}99 \times 10^{9} \times (1{,}60 \times 10^{-19})^2}{6{,}67 \times 10^{-11} \times (1{,}67 \times 10^{-27})^2} \approx 1{,}24 \times 10^{36}$. Les deux forces variant en $1/d^2$, le rapport **ne dépend pas** de $d$.

2. La gravitation est bien trop faible : une autre interaction fondamentale, l'**interaction forte**, attractive à très courte portée, assure la cohésion du noyau.

</details>

### Exercice 5 · ★★★☆☆

Un condensateur plan a des armatures distantes de $5{,}0\ \mathrm{cm}$, soumises à une tension $U = 500\ \mathrm{V}$.

1. Calculer la valeur du champ entre les armatures et préciser son sens.
2. Calculer la force électrostatique subie par un électron et la comparer à son poids ($m_e = 9{,}11 \times 10^{-31}\ \mathrm{kg}$, $g = 9{,}81\ \mathrm{N\cdot kg^{-1}}$).

<details><summary>Corrigé</summary>

1. $E = \dfrac{U}{d} = \dfrac{500}{0{,}050} = 1{,}0 \times 10^{4}\ \mathrm{V\cdot m^{-1}}$, perpendiculaire aux armatures, de la plaque $+$ vers la plaque $-$.

2. $F = eE = 1{,}60 \times 10^{-19} \times 1{,}0 \times 10^{4} = 1{,}6 \times 10^{-15}\ \mathrm{N}$ ; $P = m_e g \approx 8{,}9 \times 10^{-30}\ \mathrm{N}$. $\dfrac{F}{P} \approx 1{,}8 \times 10^{14}$ : le poids de l'électron est totalement négligeable.

</details>

### Exercice 6 · ★★★★☆

Deux charges $q_A = +2{,}0 \times 10^{-9}\ \mathrm{C}$ et $q_B = -2{,}0 \times 10^{-9}\ \mathrm{C}$ sont placées en $A$ et $B$, avec $AB = 6{,}0\ \mathrm{cm}$. On note $M$ le milieu de $[AB]$.

1. Représenter (sans échelle) les champs $\vec{E}_A$ et $\vec{E}_B$ créés en $M$ par chaque charge, et calculer leurs valeurs.
2. En déduire le champ total en $M$.
3. Caractériser la force subie par un électron placé en $M$.

<details><summary>Corrigé</summary>

1. $E_A = E_B = \dfrac{8{,}99 \times 10^{9} \times 2{,}0 \times 10^{-9}}{0{,}030^2} \approx 2{,}0 \times 10^{4}\ \mathrm{V\cdot m^{-1}}$. $\vec{E}_A$ s'éloigne de $A$ (charge positive) : dirigé de $A$ vers $B$. $\vec{E}_B$ pointe vers $B$ (charge négative) : dirigé aussi de $A$ vers $B$.

2. Les deux vecteurs ont même direction et même sens : $E = E_A + E_B \approx 4{,}0 \times 10^{4}\ \mathrm{V\cdot m^{-1}}$, dirigé de $A$ vers $B$.

3. $\vec{F} = -e\vec{E}$ : $F = 1{,}60 \times 10^{-19} \times 4{,}0 \times 10^{4} \approx 6{,}4 \times 10^{-15}\ \mathrm{N}$, dirigée de $B$ vers $A$ (attirée par la charge positive, repoussée par la négative).

</details>

### Exercice 7 · ★★★★★

Une sonde se déplace sur le segment Terre-Lune. Données : $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$, $M_L = 7{,}35 \times 10^{22}\ \mathrm{kg}$, distance des centres $D = 3{,}84 \times 10^{8}\ \mathrm{m}$. On note $x$ la distance de la sonde au centre de la Terre.

1. Exprimer les valeurs $\mathcal{G}_T$ et $\mathcal{G}_L$ des champs créés par la Terre et la Lune. Quels sont leurs sens ?
2. Déterminer la position où le champ de gravitation total est nul.

<details><summary>Corrigé</summary>

1. $\mathcal{G}_T = \dfrac{G M_T}{x^2}$, dirigé vers la Terre ; $\mathcal{G}_L = \dfrac{G M_L}{(D - x)^2}$, dirigé vers la Lune. Les deux vecteurs sont de sens opposés.

2. Le champ total est nul si $\mathcal{G}_T = \mathcal{G}_L$ : $\dfrac{M_T}{x^2} = \dfrac{M_L}{(D-x)^2}$, soit $\dfrac{x}{D - x} = \sqrt{\dfrac{M_T}{M_L}} = \sqrt{81{,}2} \approx 9{,}01$.
D'où $x = \dfrac{9{,}01}{10{,}01}\,D \approx 0{,}900\,D \approx 3{,}46 \times 10^{8}\ \mathrm{m}$ : à 90 % du trajet, beaucoup plus près de la Lune, moins massive.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Valeur de la charge élémentaire <details><summary>Réponse</summary>$e = 1{,}60 \times 10^{-19}\ \mathrm{C}$</details>
2. Un corps qui perd des électrons devient… <details><summary>Réponse</summary>chargé positivement</details>
3. Loi de Coulomb (intensité) <details><summary>Réponse</summary>$F = k\,\dfrac{|q_A q_B|}{d^2}$</details>
4. Si la distance double, la force électrostatique est… <details><summary>Réponse</summary>divisée par 4</details>
5. Loi de gravitation (intensité) <details><summary>Réponse</summary>$F = G\,\dfrac{m_A m_B}{d^2}$</details>
6. Différence majeure entre les deux interactions <details><summary>Réponse</summary>La gravitation est toujours attractive ; l'interaction électrostatique peut être attractive ou répulsive</details>
7. Lien entre force et champ électrostatique <details><summary>Réponse</summary>$\vec{F} = q\vec{E}$</details>
8. Lien entre force et champ de gravitation <details><summary>Réponse</summary>$\vec{F} = m\vec{\mathcal{G}}$</details>
9. Unité du champ électrostatique <details><summary>Réponse</summary>$\mathrm{V\cdot m^{-1}}$ (ou $\mathrm{N\cdot C^{-1}}$)</details>
10. Sens du champ créé par une charge négative <details><summary>Réponse</summary>Vers la charge (centripète)</details>
11. Définition d'une ligne de champ <details><summary>Réponse</summary>Courbe tangente en chaque point au vecteur champ, orientée dans son sens</details>
12. Champ dans un condensateur plan <details><summary>Réponse</summary>Uniforme, de la plaque $+$ vers la plaque $-$, $E = U/d$</details>
13. Force sur un électron par rapport à $\vec{E}$ <details><summary>Réponse</summary>Même direction, sens opposé</details>

# Fiches méthodes

## Calculer une force d'interaction

1. Identifier l'interaction : électrostatique (charges) ou gravitationnelle (masses).
2. Convertir les distances en mètres, les charges en coulombs, les masses en kilogrammes.
3. Calculer l'intensité avec $F = k\dfrac{|q_A q_B|}{d^2}$ ou $F = G\dfrac{m_A m_B}{d^2}$.
4. Préciser direction (droite joignant les deux corps) et sens (attraction ou répulsion selon les signes).

> **Exemple.** Électron et proton à $1{,}0 \times 10^{-10}\ \mathrm{m}$ : $F = \dfrac{8{,}99 \times 10^{9} \times (1{,}60 \times 10^{-19})^2}{(1{,}0 \times 10^{-10})^2} \approx 2{,}3 \times 10^{-8}\ \mathrm{N}$, attractive.

## Caractériser un champ en un point

1. Repérer la source (astre, charge, condensateur) et la distance au point étudié.
2. Calculer la valeur : $\mathcal{G} = \dfrac{GM}{d^2}$, $E = \dfrac{k|Q|}{d^2}$ ou $E = \dfrac{U}{d}$.
3. Donner la direction et le sens : vers l'astre ; en s'éloignant de $Q > 0$ ou vers $Q < 0$ ; de la plaque $+$ vers la plaque $-$.
4. Si plusieurs sources, **additionner les vecteurs** (et non les valeurs, sauf s'ils sont colinéaires et de même sens).
5. En déduire la force : $\vec{F} = m\vec{\mathcal{G}}$ ou $\vec{F} = q\vec{E}$ (attention au signe de $q$).

> **Exemple.** Proton dans un condensateur où $E = 2{,}0 \times 10^{3}\ \mathrm{V\cdot m^{-1}}$ : $F = eE = 3{,}2 \times 10^{-16}\ \mathrm{N}$, dans le sens de $\vec{E}$, vers la plaque négative.

## Lire une carte de lignes de champ

1. En un point, le vecteur champ est **tangent** à la ligne qui y passe, dans le sens de la flèche.
2. Les lignes **resserrées** indiquent un champ **intense** ; des lignes parallèles et équidistantes, un champ **uniforme**.
3. Les lignes électrostatiques partent des charges positives et aboutissent aux charges négatives ; les lignes de gravitation convergent vers les masses.

> **Exemple.** Autour de deux charges opposées, les lignes vont de la charge positive vers la charge négative ; entre les plaques d'un condensateur, elles sont parallèles : le champ y est uniforme.
