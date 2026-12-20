# Cours

## 1. Le phénomène de diffraction

Une onde qui rencontre une **ouverture** ou un **obstacle** de petite taille ne se propage plus en ligne droite : elle s'**étale** dans des directions variées. C'est la **diffraction**.

**Condition d'observation.** La diffraction est d'autant plus marquée que la taille $a$ de l'ouverture est **petite** devant la longueur d'onde $\lambda$, ou du même ordre de grandeur. Elle devient négligeable si $a \gg \lambda$.

Elle concerne **toutes les ondes** : ondes à la surface de l'eau (houle passant l'entrée d'un port), ondes sonores (on entend quelqu'un derrière une porte ouverte sans le voir), lumière (fente fine, cheveu), ondes radio.

**Caractéristiques.** La diffraction ne modifie ni la **fréquence**, ni la **longueur d'onde**, ni la **célérité** de l'onde ; elle change sa direction de propagation.

## 2. Angle caractéristique de diffraction

Pour une onde de longueur d'onde $\lambda$ diffractée par une fente (ou un fil) de largeur $a$, l'**angle caractéristique** $\theta$ (demi-largeur angulaire de la tache centrale) vérifie :

$$\theta = \frac{\lambda}{a} \qquad (\theta \text{ en radians, } \lambda \text{ et } a \text{ dans la même unité})$$

Plus l'ouverture est **petite**, plus $\theta$ est **grand** : la figure s'élargit.

## 3. Diffraction de la lumière par une fente

Un laser éclaire une fente de largeur $a$ ; on observe sur un écran à la distance $D$ une **tache centrale** de largeur $L$, très lumineuse, entourée de taches moins larges et moins lumineuses. La figure s'étale **perpendiculairement** à la fente.

Pour les petits angles ($\tan\theta \approx \theta$) :

$$\tan\theta = \frac{L/2}{D} \approx \theta \qquad\Longrightarrow\qquad L = \frac{2\lambda D}{a}$$

> **Exemple.** Laser rouge $\lambda = 633\ \mathrm{nm}$, fente $a = 0{,}10\ \mathrm{mm}$, écran à $D = 2{,}0\ \mathrm{m}$ : $\theta = 6{,}3 \times 10^{-3}\ \mathrm{rad}$ et $L = \dfrac{2 \times 633 \times 10^{-9} \times 2{,}0}{1{,}0 \times 10^{-4}} \approx 2{,}5\ \mathrm{cm}$.

**Exploitation expérimentale.** En traçant $L$ en fonction de $\dfrac{1}{a}$, on obtient une droite de coefficient directeur $2\lambda D$, ce qui permet de mesurer $\lambda$, ou de mesurer une taille inconnue (diamètre d'un cheveu).

## 4. Conséquences concrètes

- **Limite de résolution** des instruments d'optique (télescopes, microscopes, œil) : l'image d'un point n'est jamais un point.
- Les **ondes sonores** (λ de quelques cm à quelques m) contournent les obstacles usuels : on entend « au coin d'une rue ».
- La lecture des **CD/DVD/Blu-ray** utilise des lasers de λ de plus en plus courtes pour lire des gravures plus fines.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer l'angle caractéristique de diffraction pour un laser de $\lambda = 633\ \mathrm{nm}$ et une fente de $a = 0{,}10\ \mathrm{mm}$.

<details><summary>Corrigé</summary>

$\theta = \dfrac{\lambda}{a} = \dfrac{633 \times 10^{-9}}{1{,}0 \times 10^{-4}} \approx 6{,}3 \times 10^{-3}\ \mathrm{rad}$.

</details>

### Exercice 2 · ★★☆☆☆

Un son de fréquence $340\ \mathrm{Hz}$ ($v = 340\ \mathrm{m\cdot s^{-1}}$) passe par une porte de largeur $0{,}80\ \mathrm{m}$. Un ultrason de $10\ \mathrm{kHz}$ passe par la même porte. Dans quel cas la diffraction est-elle la plus marquée ?

<details><summary>Corrigé</summary>

$\lambda_1 = \dfrac{340}{340} = 1{,}0\ \mathrm{m}$, du même ordre que $a$ : diffraction très marquée. $\lambda_2 = 3{,}4\ \mathrm{cm} \ll a$ : diffraction faible.

</details>

### Exercice 3 · ★★☆☆☆

Établir l'expression de la largeur $L$ de la tache centrale en fonction de $\lambda$, $a$ et $D$ (petits angles).

<details><summary>Corrigé</summary>

Dans le triangle rectangle : $\tan\theta = \dfrac{L/2}{D}$. Pour les petits angles, $\tan\theta \approx \theta = \dfrac{\lambda}{a}$, d'où $\dfrac{L}{2D} = \dfrac{\lambda}{a}$ et $L = \dfrac{2\lambda D}{a}$.

</details>

### Exercice 4 · ★★★☆☆

Un laser de $\lambda = 650\ \mathrm{nm}$ éclaire une fente inconnue ; sur un écran à $1{,}5\ \mathrm{m}$, la tache centrale mesure $3{,}0\ \mathrm{cm}$. Calculer la largeur de la fente.

<details><summary>Corrigé</summary>

$a = \dfrac{2\lambda D}{L} = \dfrac{2 \times 650 \times 10^{-9} \times 1{,}5}{0{,}030} = 6{,}5 \times 10^{-5}\ \mathrm{m} = 65\ \mathrm{\mu m}$.

</details>

### Exercice 5 · ★★★☆☆

On place un cheveu dans un faisceau laser ($\lambda = 532\ \mathrm{nm}$). Sur un écran à $2{,}5\ \mathrm{m}$, la tache centrale mesure $4{,}2\ \mathrm{cm}$. Estimer le diamètre du cheveu.

<details><summary>Corrigé</summary>

Un fil diffracte comme une fente de même largeur : $a = \dfrac{2\lambda D}{L} = \dfrac{2 \times 532 \times 10^{-9} \times 2{,}5}{0{,}042} \approx 6{,}3 \times 10^{-5}\ \mathrm{m} \approx 63\ \mathrm{\mu m}$.

</details>

### Exercice 6 · ★★★★☆

Avec plusieurs fentes et un écran à $D = 2{,}0\ \mathrm{m}$, on trace $L$ en fonction de $\dfrac{1}{a}$ : on obtient une droite passant par l'origine de coefficient directeur $2{,}6 \times 10^{-6}\ \mathrm{m^2}$. En déduire la longueur d'onde du laser et sa couleur.

<details><summary>Corrigé</summary>

$L = 2\lambda D \times \dfrac{1}{a}$ : le coefficient directeur vaut $2\lambda D$, donc $\lambda = \dfrac{2{,}6 \times 10^{-6}}{2 \times 2{,}0} = 6{,}5 \times 10^{-7}\ \mathrm{m} = 650\ \mathrm{nm}$ : rouge.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Condition pour observer la diffraction <details><summary>Réponse</summary>Taille de l'ouverture du même ordre ou plus petite que $\lambda$</details>
2. Angle caractéristique de diffraction <details><summary>Réponse</summary>$\theta = \lambda / a$</details>
3. Unité de $\theta$ dans cette formule <details><summary>Réponse</summary>Le radian</details>
4. Fente plus étroite : la tache centrale… <details><summary>Réponse</summary>s'élargit</details>
5. La diffraction change-t-elle la fréquence ? <details><summary>Réponse</summary>Non</details>
6. Largeur de la tache centrale <details><summary>Réponse</summary>$L = \dfrac{2\lambda D}{a}$</details>
7. Direction d'étalement de la figure par une fente verticale <details><summary>Réponse</summary>Horizontale</details>
8. Approximation des petits angles <details><summary>Réponse</summary>$\tan\theta \approx \theta$</details>
9. $1\ \mathrm{nm}$ en mètres <details><summary>Réponse</summary>$10^{-9}\ \mathrm{m}$</details>
10. Tracé permettant de mesurer $\lambda$ <details><summary>Réponse</summary>$L$ en fonction de $1/a$</details>

# Fiches méthodes

## Exploiter une figure de diffraction

1. Mesurer la largeur $L$ de la **tache centrale** (entre les deux premières extinctions) et la distance $D$.
2. Calculer $\theta \approx \dfrac{L}{2D}$.
3. Utiliser $\theta = \dfrac{\lambda}{a}$ pour trouver l'inconnue ($\lambda$ ou $a$).
4. Tout convertir en **mètres** ; vérifier l'ordre de grandeur ($\lambda$ visible : 400 à 800 nm).

## Prévoir si la diffraction est observable

Comparer $a$ et $\lambda$ : $a \leq \lambda$ ou du même ordre $\Rightarrow$ diffraction importante ; $a \gg \lambda$ (facteur 100 ou plus) $\Rightarrow$ négligeable.
