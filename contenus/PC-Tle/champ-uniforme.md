# Cours

## 1. Mouvement dans le champ de pesanteur uniforme

Un projectile de masse $m$ est lancé depuis $O$ avec une vitesse $\vec{v}_0$ faisant un angle $\alpha$ avec l'horizontale. On néglige les frottements de l'air : la seule force est le poids $\vec{P} = m\vec{g}$. Repère : $Ox$ horizontal, $Oz$ vertical vers le haut, référentiel terrestre galiléen.

**Deuxième loi de Newton** : $m\vec{a} = m\vec{g}$, donc $\vec{a} = \vec{g}$ : $a_x = 0$, $a_z = -g$ (et $a_y = 0$).

**Primitives successives** avec $\vec{v}(0) = (v_0\cos\alpha\ ;\ 0\ ;\ v_0\sin\alpha)$ et $\overrightarrow{OM}(0) = \vec{0}$ :

$$v_x = v_0\cos\alpha \qquad v_z = -g t + v_0\sin\alpha$$

$$x(t) = v_0\cos\alpha\ t \qquad z(t) = -\tfrac{1}{2}g t^2 + v_0\sin\alpha\ t$$

**Mouvement plan** : $y(t) = 0$ car $a_y = 0$ et $v_y(0) = 0$ ; le mouvement a lieu dans le plan vertical contenant $\vec{v}_0$.

**Équation de la trajectoire** (on élimine $t = \dfrac{x}{v_0\cos\alpha}$) : c'est une **parabole**

$$z = -\frac{g}{2 v_0^2 \cos^2\alpha}\,x^2 + x\tan\alpha$$

> **Exemple.** $v_0 = 10\ \mathrm{m\cdot s^{-1}}$, $\alpha = 45°$ : flèche (hauteur max, $v_z = 0$) $h = \dfrac{(v_0\sin\alpha)^2}{2g} \approx 2{,}5\ \mathrm{m}$ ; portée (retour à $z = 0$) $\dfrac{v_0^2\sin 2\alpha}{g} \approx 10{,}2\ \mathrm{m}$.

## 2. Champ électrique d'un condensateur plan

Entre deux plaques parallèles distantes de $d$ et soumises à une tension $U$, le champ électrique est **uniforme** :

$$E = \frac{U}{d} \qquad (\mathrm{V\cdot m^{-1}})$$

Il est **perpendiculaire** aux plaques, orienté de la plaque **positive** vers la plaque **négative**. $E$ augmente si $U$ augmente ou si $d$ diminue.

## 3. Particule chargée dans un champ électrique uniforme

Une particule de charge $q$ subit la force $\vec{F} = q\vec{E}$ (son poids est **négligeable**). D'où $\vec{a} = \dfrac{q\vec{E}}{m}$ : **constante**. Le mouvement est analogue à celui dans le champ de pesanteur, avec $\vec{g}$ remplacé par $\dfrac{q\vec{E}}{m}$ : trajectoire **rectiligne** si $\vec{v}_0$ est colinéaire à $\vec{E}$, **parabolique** sinon.

Pour un électron ($q = -e$), la force est **opposée** à $\vec{E}$ : il est dévié vers la plaque positive.

## 4. Accélérateur linéaire de particules

Une particule chargée est accélérée par une succession de champs électriques entre des électrodes. Pour une tension $U$, le **théorème de l'énergie cinétique** donne :

$$\Delta E_c = W(\vec{F}) = |q|\,U \qquad\text{soit, partant du repos :}\qquad v = \sqrt{\frac{2|q|U}{m}}$$

> **Exemple.** Un électron accéléré sous $1000\ \mathrm{V}$ : $v = \sqrt{\dfrac{2 \times 1{,}60 \times 10^{-19} \times 1000}{9{,}11 \times 10^{-31}}} \approx 1{,}9 \times 10^{7}\ \mathrm{m\cdot s^{-1}}$.

## 5. Aspects énergétiques

- **Énergie cinétique** : $E_c = \dfrac{1}{2}mv^2$.
- **Énergie potentielle de pesanteur** : $E_{pp} = mgz$ (axe $z$ vers le haut).
- **Énergie mécanique** : $E_m = E_c + E_{pp}$. Sans frottement, $E_m$ se **conserve**.
- **Théorème de l'énergie cinétique** : $\Delta E_c = \sum W(\vec{F})$, avec $W_{AB}(\vec{F}) = \vec{F}\cdot\overrightarrow{AB}$ pour une force constante.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer le champ électrique entre deux plaques distantes de $5{,}0\ \mathrm{cm}$ soumises à $1000\ \mathrm{V}$. Que devient-il si on rapproche les plaques à $2{,}5\ \mathrm{cm}$ ?

<details><summary>Corrigé</summary>

$E = \dfrac{U}{d} = \dfrac{1000}{0{,}050} = 2{,}0 \times 10^4\ \mathrm{V\cdot m^{-1}}$. À $2{,}5\ \mathrm{cm}$ : $E$ double, $4{,}0 \times 10^4\ \mathrm{V\cdot m^{-1}}$.

</details>

### Exercice 2 · ★★☆☆☆

Une balle est lancée horizontalement à $5{,}0\ \mathrm{m\cdot s^{-1}}$ depuis une hauteur de $2{,}0\ \mathrm{m}$. On néglige les frottements ($g = 9{,}81\ \mathrm{m\cdot s^{-2}}$).

1. Établir les équations horaires.
2. Calculer la durée de chute et la distance horizontale parcourue.

<details><summary>Corrigé</summary>

1. Origine au sol à la verticale du point de lancement : $x = 5{,}0\,t$ et $z = -4{,}905\,t^2 + 2{,}0$.

2. $z = 0 \iff t = \sqrt{\dfrac{2 \times 2{,}0}{9{,}81}} \approx 0{,}64\ \mathrm{s}$, d'où $x \approx 3{,}2\ \mathrm{m}$.

</details>

### Exercice 3 · ★★☆☆☆

Reprendre l'exercice 2 avec la conservation de l'énergie mécanique : quelle est la vitesse de la balle en touchant le sol ?

<details><summary>Corrigé</summary>

$\dfrac{1}{2}mv_0^2 + mgh = \dfrac{1}{2}mv^2$, donc $v = \sqrt{v_0^2 + 2gh} = \sqrt{25 + 39{,}2} \approx 8{,}0\ \mathrm{m\cdot s^{-1}}$.

</details>

### Exercice 4 · ★★★☆☆

Un ballon est lancé depuis le sol avec $v_0 = 10\ \mathrm{m\cdot s^{-1}}$ et $\alpha = 45°$.

1. Établir l'équation de la trajectoire.
2. Calculer la hauteur maximale et la portée.

<details><summary>Corrigé</summary>

1. $z = -\dfrac{g}{2v_0^2\cos^2\alpha}x^2 + x\tan\alpha = -\dfrac{9{,}81}{100}x^2 + x \approx -0{,}098\,x^2 + x$.

2. Au sommet $v_z = 0$ : $t_s = \dfrac{v_0\sin\alpha}{g} \approx 0{,}72\ \mathrm{s}$ et $h = \dfrac{(v_0\sin\alpha)^2}{2g} \approx 2{,}5\ \mathrm{m}$. Portée : $z = 0$ pour $x = \dfrac{v_0^2\sin 2\alpha}{g} \approx 10{,}2\ \mathrm{m}$.

</details>

### Exercice 5 · ★★★☆☆

Un proton ($m = 1{,}67 \times 10^{-27}\ \mathrm{kg}$, $q = e = 1{,}60 \times 10^{-19}\ \mathrm{C}$) part du repos et est accéléré sous une tension de $2{,}0\ \mathrm{kV}$. Calculer sa vitesse finale. Justifier que l'on néglige son poids pour un champ de $10^4\ \mathrm{V\cdot m^{-1}}$.

<details><summary>Corrigé</summary>

$\dfrac{1}{2}mv^2 = eU$, $v = \sqrt{\dfrac{2 \times 1{,}60 \times 10^{-19} \times 2000}{1{,}67 \times 10^{-27}}} \approx 6{,}2 \times 10^5\ \mathrm{m\cdot s^{-1}}$.
$F = eE = 1{,}6 \times 10^{-15}\ \mathrm{N}$ alors que $P = mg \approx 1{,}6 \times 10^{-26}\ \mathrm{N}$ : le poids est $10^{11}$ fois plus faible.

</details>

### Exercice 6 · ★★★★☆

Un électron entre horizontalement avec $v_0 = 2{,}0 \times 10^7\ \mathrm{m\cdot s^{-1}}$ entre deux plaques horizontales de longueur $L = 5{,}0\ \mathrm{cm}$ ; le champ vertical vaut $E = 1{,}0 \times 10^4\ \mathrm{V\cdot m^{-1}}$. Données : $e = 1{,}60 \times 10^{-19}\ \mathrm{C}$, $m_e = 9{,}11 \times 10^{-31}\ \mathrm{kg}$.

1. Calculer l'accélération de l'électron.
2. En déduire la déviation verticale à la sortie des plaques.

<details><summary>Corrigé</summary>

1. $a = \dfrac{eE}{m_e} \approx 1{,}76 \times 10^{15}\ \mathrm{m\cdot s^{-2}}$, dirigée vers la plaque positive.

2. Durée de traversée : $t = \dfrac{L}{v_0} = 2{,}5 \times 10^{-9}\ \mathrm{s}$. Déviation : $y = \dfrac{1}{2}at^2 \approx 5{,}5 \times 10^{-3}\ \mathrm{m} = 5{,}5\ \mathrm{mm}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Accélération d'un projectile sans frottement <details><summary>Réponse</summary>$\vec{a} = \vec{g}$</details>
2. Forme de la trajectoire si $\vec{v}_0$ n'est pas vertical <details><summary>Réponse</summary>Parabole</details>
3. $v_x(t)$ pour un projectile <details><summary>Réponse</summary>$v_0\cos\alpha$ (constante)</details>
4. Champ dans un condensateur plan <details><summary>Réponse</summary>$E = U/d$</details>
5. Sens de $\vec{E}$ dans un condensateur <details><summary>Réponse</summary>De la plaque $+$ vers la plaque $-$</details>
6. Force électrique sur une charge $q$ <details><summary>Réponse</summary>$\vec{F} = q\vec{E}$</details>
7. Vers quelle plaque un électron est-il dévié ? <details><summary>Réponse</summary>La plaque positive</details>
8. Énergie acquise par une charge $q$ sous la tension $U$ <details><summary>Réponse</summary>$|q|U$</details>
9. Expression de $E_m$ <details><summary>Réponse</summary>$\dfrac{1}{2}mv^2 + mgz$</details>
10. Pourquoi le mouvement est-il plan ? <details><summary>Réponse</summary>$a_y = 0$ et $v_{0y} = 0$, donc $y = 0$</details>
11. Vitesse au sommet de la trajectoire <details><summary>Réponse</summary>$v_x = v_0\cos\alpha$ ($v_z = 0$)</details>

# Fiches méthodes

## Établir les équations horaires dans un champ uniforme

1. Système, référentiel galiléen, repère (schéma avec $\vec{v}_0$ et $\alpha$).
2. Bilan des forces, deuxième loi de Newton : $\vec{a} = \vec{g}$ ou $\vec{a} = \dfrac{q\vec{E}}{m}$.
3. Projeter $\vec{a}$, puis **primitiver** deux fois en utilisant $\vec{v}(0)$ et $\overrightarrow{OM}(0)$.
4. Trajectoire : isoler $t$ dans $x(t)$ et remplacer dans $z(t)$.

## Calculer une flèche, une portée, une durée

- **Sommet** : $v_z = 0$ donne $t_s$, puis $z(t_s)$.
- **Retour au sol** : $z(t) = 0$ (ou $z = z_{\text{sol}}$) donne $t$, puis $x(t)$.
- **Vitesse en un point** : souvent plus rapide par la **conservation de l'énergie mécanique**.
