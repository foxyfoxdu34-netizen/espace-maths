# Cours

## 1. Énergie cinétique

L'**énergie cinétique** d'un système modélisé par un point matériel de masse $m$ et de vitesse $v$ est :

$$E_c = \frac{1}{2}\,m\,v^2 \qquad (E_c \text{ en J},\ m \text{ en kg},\ v \text{ en m}\cdot\text{s}^{-1})$$

Elle est toujours positive ou nulle et dépend du **référentiel**. Elle est proportionnelle au **carré** de la vitesse : doubler la vitesse multiplie $E_c$ par 4.

> **Exemple.** Voiture de $1000\ \mathrm{kg}$ à $90\ \mathrm{km\cdot h^{-1}}$, soit $25\ \mathrm{m\cdot s^{-1}}$ : $E_c = \dfrac{1}{2} \times 1000 \times 25^2 \approx 3{,}1 \times 10^{5}\ \mathrm{J}$.

## 2. Travail d'une force constante

Le **travail** d'une force mesure l'énergie qu'elle transfère au système lors d'un déplacement. Pour une force $\vec{F}$ **constante** dont le point d'application se déplace de $A$ à $B$ :

$$W_{AB}(\vec{F}) = \vec{F} \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha$$

où $\alpha$ est l'angle entre $\vec{F}$ et $\overrightarrow{AB}$ (**produit scalaire**). Unité : le joule.

- $0 \leq \alpha < 90°$ : $W > 0$, travail **moteur** (la force favorise le mouvement) ;
- $\alpha = 90°$ : $W = 0$ (force perpendiculaire au déplacement, par exemple la réaction d'un support horizontal) ;
- $90° < \alpha \leq 180°$ : $W < 0$, travail **résistant**.

**Travail du poids** (axe $(Oz)$ vertical vers le haut) : $W_{AB}(\vec{P}) = m\,g\,(z_A - z_B)$. Il est moteur quand le système descend, résistant quand il monte.

> **Exemple.** Un sac de $2{,}0\ \mathrm{kg}$ tombe de $3{,}0\ \mathrm{m}$ : $W(\vec{P}) = 2{,}0 \times 9{,}81 \times 3{,}0 \approx 59\ \mathrm{J}$.

## 3. Théorème de l'énergie cinétique

Dans un référentiel galiléen, la variation d'énergie cinétique d'un système entre $A$ et $B$ est égale à la **somme des travaux** des forces qui s'exercent sur lui :

$$\Delta E_c = E_c(B) - E_c(A) = \sum W_{AB}(\vec{F})$$

C'est un **bilan d'énergie** : les forces motrices augmentent $E_c$, les forces résistantes la diminuent. Il relie forces et variation de vitesse sans passer par le temps.

## 4. Forces conservatives et énergie potentielle

Une force est **conservative** si son travail ne dépend **pas du chemin suivi** entre $A$ et $B$, seulement des positions de départ et d'arrivée. Le **poids** est conservatif : $W_{AB}(\vec{P}) = mg(z_A - z_B)$ ne dépend que des altitudes.

On lui associe l'**énergie potentielle de pesanteur**, définie au voisinage de la Terre (axe vertical vers le haut, origine choisie) :

$$E_{pp} = m\,g\,z \qquad\text{et}\qquad W_{AB}(\vec{P}) = -\Delta E_{pp} = E_{pp}(A) - E_{pp}(B)$$

$E_{pp}$ est définie à une constante près (choix de l'origine des altitudes) ; seules ses **variations** ont un sens physique.

> **Exemple.** Une randonneuse de $60\ \mathrm{kg}$ monte de $10\ \mathrm{m}$ : $\Delta E_{pp} = 60 \times 9{,}81 \times 10 \approx 5{,}9 \times 10^{3}\ \mathrm{J}$ ; le travail de son poids vaut $-5{,}9 \times 10^{3}\ \mathrm{J}$.

## 5. Forces non conservatives : les frottements

Le travail d'une **force de frottement** dépend du chemin suivi : plus le trajet est long, plus elle travaille. C'est une force **non conservative**.

Pour une force de frottement d'intensité **constante** $f$, opposée au mouvement, sur une trajectoire **rectiligne** de longueur $AB$ ($\alpha = 180°$) :

$$W_{AB}(\vec{f}) = -f \times AB$$

Ce travail est toujours **négatif** : les frottements **dissipent** de l'énergie, convertie en énergie thermique (échauffement).

> **Exemple.** Une caisse glisse sur $15\ \mathrm{m}$ avec un frottement de $200\ \mathrm{N}$ : $W(\vec{f}) = -200 \times 15 = -3{,}0 \times 10^{3}\ \mathrm{J}$.

## 6. Énergie mécanique

L'**énergie mécanique** est la somme :

$$E_m = E_c + E_{pp}$$

En séparant forces conservatives et non conservatives dans le théorème de l'énergie cinétique :

$$\Delta E_m = \sum W_{AB}(\vec{F}_{\text{non conservatives}})$$

- Si les forces non conservatives ne travaillent pas (chute libre, pendule sans frottement) : $E_m$ se **conserve**, il y a conversion entre $E_c$ et $E_{pp}$.
- Avec frottements : $E_m$ **diminue** (dissipation) ; avec une force motrice non conservative (moteur, poussée), elle peut **augmenter**.

> **Exemple.** Chute libre sans vitesse initiale depuis $h = 5{,}0\ \mathrm{m}$ : $\dfrac{1}{2}mv^2 = mgh$, donc $v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 5{,}0} \approx 9{,}9\ \mathrm{m\cdot s^{-1}}$, indépendamment de la masse.

**Bilan avec Python.** À partir des altitudes $z$ d'une balle relevées toutes les $\Delta t$ sur une vidéo, on calcule $E_c$, $E_{pp}$ et $E_m$ :

```python
m, g, dt = 0.057, 9.81, 0.04
z = [1.200, 1.192, 1.169, 1.129, 1.074, 1.004, 0.917]
for i in range(1, len(z) - 1):
    v = (z[i-1] - z[i+1]) / (2 * dt)
    Ec = 0.5 * m * v**2
    Epp = m * g * z[i]
    print(round(Ec, 3), round(Epp, 3), round(Ec + Epp, 3))
```

$E_c$ augmente, $E_{pp}$ diminue, et $E_m$ reste quasi constante ($0{,}670$ à $0{,}671\ \mathrm{J}$) : les frottements de l'air sont négligeables.

# Exercices

### Exercice 1 · ★☆☆☆☆

Lors d'un service, une balle de tennis de $58\ \mathrm{g}$ atteint $180\ \mathrm{km\cdot h^{-1}}$. Calculer son énergie cinétique.

<details><summary>Corrigé</summary>

$v = \dfrac{180}{3{,}6} = 50\ \mathrm{m\cdot s^{-1}}$ ; $E_c = \dfrac{1}{2} \times 0{,}058 \times 50^2 \approx 73\ \mathrm{J}$.

</details>

### Exercice 2 · ★★☆☆☆

On tire un chariot sur un sol horizontal, sur $20\ \mathrm{m}$, avec une corde exerçant une force constante de $50\ \mathrm{N}$ inclinée de $30°$ au-dessus de l'horizontale.

1. Calculer le travail de cette force. Est-il moteur ou résistant ?
2. Que vaut le travail du poids ? de la réaction normale du sol ?

<details><summary>Corrigé</summary>

1. $W = F \times AB \times \cos\alpha = 50 \times 20 \times \cos 30° \approx 8{,}7 \times 10^{2}\ \mathrm{J}$ ; $W > 0$ : moteur.

2. Le déplacement est horizontal, le poids et la réaction normale sont verticaux ($\alpha = 90°$) : leurs travaux sont **nuls**.

</details>

### Exercice 3 · ★★☆☆☆

Une pomme se détache d'une branche située à $20\ \mathrm{m}$ du sol (on néglige l'action de l'air). Calculer sa vitesse en arrivant au sol. Une pomme deux fois plus lourde arriverait-elle plus vite ?

<details><summary>Corrigé</summary>

Seul le poids travaille : $E_m$ se conserve. $\dfrac{1}{2}mv^2 = mgh$, donc $v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 20} \approx 19{,}8\ \mathrm{m\cdot s^{-1}}$. La masse se simplifie : la vitesse est la **même**.

</details>

### Exercice 4 · ★★★☆☆

Une voiture de $1200\ \mathrm{kg}$ roule à $72\ \mathrm{km\cdot h^{-1}}$ sur une route horizontale. Le conducteur freine ; on modélise l'action de freinage par une force constante de $6{,}0 \times 10^{3}\ \mathrm{N}$ opposée au mouvement. Calculer la distance de freinage. Que devient-elle si la vitesse initiale double ?

<details><summary>Corrigé</summary>

$v = 20\ \mathrm{m\cdot s^{-1}}$, $E_c = \dfrac{1}{2} \times 1200 \times 20^2 = 2{,}4 \times 10^{5}\ \mathrm{J}$. Théorème de l'énergie cinétique (poids et réaction ne travaillent pas) : $0 - E_c = -f \times d$, donc $d = \dfrac{2{,}4 \times 10^{5}}{6{,}0 \times 10^{3}} = 40\ \mathrm{m}$.
$E_c$ est proportionnelle à $v^2$ : si $v$ double, $d$ est multipliée par **4** ($160\ \mathrm{m}$).

</details>

### Exercice 5 · ★★★☆☆

Un pendule simple de longueur $L = 1{,}0\ \mathrm{m}$ est lâché sans vitesse lorsque le fil fait un angle de $30°$ avec la verticale. On néglige les frottements.

1. Montrer que la masse descend d'une hauteur $h = L(1 - \cos 30°)$ jusqu'au point le plus bas, et la calculer.
2. Calculer la vitesse au point le plus bas. Justifier que la tension du fil ne travaille pas.

<details><summary>Corrigé</summary>

1. Au départ, la masse est à la distance $L\cos 30°$ sous le point d'attache ; au point le plus bas, à la distance $L$. D'où $h = L - L\cos 30° \approx 0{,}134\ \mathrm{m}$.

2. La tension est toujours perpendiculaire à la trajectoire (circulaire) : son travail est nul. Seul le poids travaille, $E_m$ se conserve : $v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 0{,}134} \approx 1{,}6\ \mathrm{m\cdot s^{-1}}$. La masse remonte ensuite jusqu'à $30°$ de l'autre côté.

</details>

### Exercice 6 · ★★★★☆

Un skieur de $70\ \mathrm{kg}$ part sans vitesse du point $A$ et descend une piste rectiligne $AB$ de $100\ \mathrm{m}$, inclinée de $20°$ sur l'horizontale. En $B$, sa vitesse est $20\ \mathrm{m\cdot s^{-1}}$.

1. Calculer la dénivellation entre $A$ et $B$.
2. Calculer la variation d'énergie mécanique entre $A$ et $B$. Commenter.
3. En déduire l'intensité de la force de frottement, supposée constante.

<details><summary>Corrigé</summary>

1. $h = AB \sin 20° = 100 \times \sin 20° \approx 34{,}2\ \mathrm{m}$.

2. $\Delta E_c = \dfrac{1}{2} \times 70 \times 20^2 = 1{,}40 \times 10^{4}\ \mathrm{J}$ ; $\Delta E_{pp} = -mgh = -70 \times 9{,}81 \times 34{,}2 \approx -2{,}35 \times 10^{4}\ \mathrm{J}$. $\Delta E_m \approx -9{,}5 \times 10^{3}\ \mathrm{J}$ : l'énergie mécanique diminue, il y a dissipation par frottements.

3. $\Delta E_m = W(\vec{f}) = -f \times AB$, donc $f = \dfrac{9{,}5 \times 10^{3}}{100} \approx 95\ \mathrm{N}$.

</details>

### Exercice 7 · ★★★★★

Une balle de $57\ \mathrm{g}$ est lâchée sans vitesse d'une hauteur de $1{,}20\ \mathrm{m}$ au-dessus du sol. Après le premier rebond, elle remonte à $0{,}85\ \mathrm{m}$. On néglige l'action de l'air.

1. Calculer la vitesse de la balle juste avant le premier contact avec le sol.
2. Calculer l'énergie mécanique perdue lors du rebond, et la fraction qu'elle représente. Sous quelle forme est-elle dissipée ?
3. On suppose que chaque rebond fait perdre la même fraction d'énergie mécanique. Après combien de rebonds la balle ne remonte-t-elle plus à $10\ \mathrm{cm}$ ?

<details><summary>Corrigé</summary>

1. $v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 1{,}20} \approx 4{,}85\ \mathrm{m\cdot s^{-1}}$.

2. Au sommet de chaque trajectoire, $E_c = 0$ et $E_m = mgz$ (origine au sol). $\Delta E_m = mg(0{,}85 - 1{,}20) = -0{,}057 \times 9{,}81 \times 0{,}35 \approx -0{,}20\ \mathrm{J}$. Fraction perdue : $\dfrac{0{,}35}{1{,}20} \approx 29\ \%$. Elle est dissipée en énergie thermique (déformation de la balle et du sol) et un peu en son.

3. À chaque rebond, la hauteur est multipliée par $\dfrac{0{,}85}{1{,}20} \approx 0{,}708$. Après $n$ rebonds : $h_n = 1{,}20 \times 0{,}708^n$. On cherche $h_n < 0{,}10$ : $h_7 \approx 0{,}107\ \mathrm{m}$ et $h_8 \approx 0{,}076\ \mathrm{m}$. C'est donc après le **8e** rebond.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Expression de l'énergie cinétique <details><summary>Réponse</summary>$E_c = \frac{1}{2}mv^2$</details>
2. Si la vitesse triple, $E_c$ est multipliée par… <details><summary>Réponse</summary>9</details>
3. Travail d'une force constante <details><summary>Réponse</summary>$W_{AB}(\vec{F}) = \vec{F} \cdot \overrightarrow{AB} = F \cdot AB \cdot \cos\alpha$</details>
4. Travail d'une force perpendiculaire au déplacement <details><summary>Réponse</summary>Nul</details>
5. Travail du poids entre $A$ et $B$ <details><summary>Réponse</summary>$mg(z_A - z_B)$</details>
6. Énoncé du théorème de l'énergie cinétique <details><summary>Réponse</summary>$\Delta E_c = \sum W(\vec{F})$</details>
7. Définition d'une force conservative <details><summary>Réponse</summary>Son travail ne dépend pas du chemin suivi</details>
8. Énergie potentielle de pesanteur <details><summary>Réponse</summary>$E_{pp} = mgz$, axe vertical vers le haut</details>
9. Travail d'un frottement constant sur un trajet rectiligne <details><summary>Réponse</summary>$W = -f \times AB$</details>
10. Définition de l'énergie mécanique <details><summary>Réponse</summary>$E_m = E_c + E_{pp}$</details>
11. Condition de conservation de $E_m$ <details><summary>Réponse</summary>Les forces non conservatives ne travaillent pas</details>
12. Vitesse après une chute libre de hauteur $h$ sans vitesse initiale <details><summary>Réponse</summary>$v = \sqrt{2gh}$</details>
13. $m = 2{,}0\ \mathrm{kg}$, $v = 3{,}0\ \mathrm{m\cdot s^{-1}}$ : $E_c$ ? <details><summary>Réponse</summary>$9{,}0\ \mathrm{J}$</details>

# Fiches méthodes

## Appliquer le théorème de l'énergie cinétique

1. Définir le **système**, le **référentiel** et les positions de départ $A$ et d'arrivée $B$.
2. Faire l'**inventaire des forces** et calculer le travail de chacune ($F \cdot AB \cdot \cos\alpha$, $mg(z_A - z_B)$, $-f \cdot AB$).
3. Écrire $E_c(B) - E_c(A) = \sum W_{AB}$.
4. Isoler l'inconnue (vitesse, distance, force) et vérifier la vraisemblance.

> **Exemple.** Un palet de $0{,}20\ \mathrm{kg}$ lancé à $3{,}0\ \mathrm{m\cdot s^{-1}}$ s'arrête sur une glace horizontale avec un frottement de $0{,}30\ \mathrm{N}$ : $0 - \dfrac{1}{2} \times 0{,}20 \times 3{,}0^2 = -0{,}30\,d$, donc $d = 3{,}0\ \mathrm{m}$.

## Utiliser la conservation de l'énergie mécanique

1. Vérifier que les forces non conservatives sont **négligeables** ou ne **travaillent pas**.
2. Choisir l'origine des altitudes (souvent le point le plus bas).
3. Écrire $E_c(A) + E_{pp}(A) = E_c(B) + E_{pp}(B)$.
4. Simplifier par $m$ si possible, puis résoudre.

> **Exemple.** Une bille lancée vers le haut à $6{,}0\ \mathrm{m\cdot s^{-1}}$ monte de $h = \dfrac{v^2}{2g} = \dfrac{36}{2 \times 9{,}81} \approx 1{,}8\ \mathrm{m}$.

## Déterminer le travail des forces non conservatives

1. Calculer $E_m = \frac{1}{2}mv^2 + mgz$ aux deux positions.
2. Calculer $\Delta E_m = E_m(B) - E_m(A)$.
3. Écrire $\Delta E_m = W_{AB}(\vec{F}_{\text{non cons.}})$ : si $\Delta E_m < 0$, il y a dissipation.
4. Pour un frottement constant sur un trajet rectiligne : $f = -\dfrac{\Delta E_m}{AB}$.

> **Exemple.** Une luge passe de $E_m = 5{,}0 \times 10^{3}\ \mathrm{J}$ à $4{,}2 \times 10^{3}\ \mathrm{J}$ sur $40\ \mathrm{m}$ : $W(\vec{f}) = -8{,}0 \times 10^{2}\ \mathrm{J}$, soit $f = 20\ \mathrm{N}$.

## Faire un bilan énergétique avec Python

1. Saisir les données : masse, $g$, intervalle $\Delta t$ et liste des positions (pointage vidéo).
2. Estimer chaque vitesse : $v_i = \dfrac{z_{i-1} - z_{i+1}}{2\Delta t}$ (ou avec les deux coordonnées si le mouvement est plan).
3. Calculer $E_c$, $E_{pp}$ et $E_m$ à chaque instant, puis les afficher ou les tracer.
4. Conclure : $E_m$ constante (pas de dissipation) ou décroissante (frottements).

> **Exemple.** Le programme de la partie 6 du cours affiche $E_m \approx 0{,}671\ \mathrm{J}$ à chaque instant : la chute de la balle est une chute libre.
