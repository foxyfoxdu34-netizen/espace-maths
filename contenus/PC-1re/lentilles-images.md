# Cours

## 1. La lentille mince convergente

Une **lentille mince convergente** est un milieu transparent, à bords minces, qui fait converger un faisceau de rayons parallèles. On la caractérise par :

- son **centre optique** $O$ : un rayon passant par $O$ n'est pas dévié ;
- son **axe optique**, perpendiculaire à la lentille et passant par $O$ ;
- son **foyer image** $F'$ : point où convergent les rayons arrivant parallèlement à l'axe ;
- son **foyer objet** $F$, symétrique de $F'$ par rapport à $O$ : un rayon passant par $F$ ressort parallèle à l'axe.

On oriente l'axe dans le sens de propagation de la lumière (de gauche à droite) et on utilise des **mesures algébriques** : $\overline{OA}$ est positive si $A$ est à droite de $O$, négative sinon.

La **distance focale** est $f' = \overline{OF'} > 0$ (en m). La **vergence** est

$$C = \frac{1}{f'}$$

en **dioptries** ($\delta$, soit $\mathrm{m^{-1}}$). Plus une lentille est bombée, plus sa vergence est grande.

> **Exemple.** Une lentille de distance focale $f' = 25\ \mathrm{cm} = 0{,}25\ \mathrm{m}$ a une vergence $C = \dfrac{1}{0{,}25} = 4{,}0\ \delta$.

## 2. Construction graphique d'une image

Pour un objet $AB$ perpendiculaire à l'axe ($A$ sur l'axe), on trace depuis $B$ deux des trois rayons particuliers :

1. le rayon passant par $O$ : **non dévié** ;
2. le rayon parallèle à l'axe : il ressort en passant par $F'$ ;
3. le rayon passant par $F$ : il ressort **parallèle** à l'axe.

Leur intersection donne $B'$ ; $A'$ est le projeté de $B'$ sur l'axe. Si les rayons émergents divergent, on prolonge leur tracé vers l'arrière (en pointillés) : l'image se trouve à l'intersection des prolongements.

- Image **réelle** : les rayons émergents passent réellement par $A'B'$ ; elle se forme sur un écran, du côté opposé à l'objet ($\overline{OA'} > 0$).
- Image **virtuelle** : seuls les prolongements se croisent ; on la voit à travers la lentille mais on ne peut pas la recueillir sur un écran ($\overline{OA'} < 0$).

## 3. Relation de conjugaison

Pour une lentille mince, la position de l'image $A'$ d'un point $A$ de l'axe est donnée par la **relation de conjugaison** :

$$\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'}$$

Pour un objet réel placé avant la lentille, $\overline{OA} < 0$. Toutes les longueurs doivent être exprimées dans la **même unité**.

> **Exemple.** $f' = 10{,}0\ \mathrm{cm}$, objet à $30{,}0\ \mathrm{cm}$ avant la lentille : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{10{,}0} + \dfrac{1}{-30{,}0} = \dfrac{2}{30{,}0}$, donc $\overline{OA'} = 15{,}0\ \mathrm{cm}$ : image réelle, à $15{,}0\ \mathrm{cm}$ après la lentille.

## 4. Grandissement et caractéristiques de l'image

Le **grandissement** compare la taille de l'image à celle de l'objet :

$$\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}$$

La seconde égalité vient du **théorème de Thalès** dans les triangles $OAB$ et $OA'B'$ (le rayon passant par $O$ n'est pas dévié).

- $\gamma < 0$ : image **renversée** ; $\gamma > 0$ : image **droite**.
- $|\gamma| > 1$ : image **agrandie** ; $|\gamma| < 1$ : image **réduite**.

| Position de l'objet | Image |
|---|---|
| Avant $F$ (distance à la lentille supérieure à $f'$) | Réelle, renversée |
| Entre $F$ et $O$ (distance inférieure à $f'$) | Virtuelle, droite, agrandie (loupe) |
| À l'infini | Dans le plan focal image (en $F'$) |

> **Exemple.** Dans l'exemple précédent, $\gamma = \dfrac{15{,}0}{-30{,}0} = -0{,}500$ : l'image est renversée et deux fois plus petite. Avec $f' = 5{,}0\ \mathrm{cm}$ et un objet à $3{,}0\ \mathrm{cm}$ : $\overline{OA'} = -7{,}5\ \mathrm{cm}$ et $\gamma = 2{,}5$, image virtuelle, droite, agrandie.

## 5. L'œil et l'appareil photographique

Les deux systèmes forment une image **réelle et renversée** d'un objet éloigné sur une surface sensible.

| | Œil | Appareil photo |
|---|---|---|
| Lentille | Cristallin | Objectif |
| Écran | Rétine | Capteur |
| Diaphragme | Iris (pupille) | Diaphragme |

La **mise au point** consiste à obtenir une image nette quand la distance de l'objet change. Deux possibilités, d'après la relation de conjugaison :

- **œil** : la distance cristallin-rétine est fixe ; le cristallin se bombe (sa vergence augmente) pour voir de près : c'est l'**accommodation** ;
- **appareil photo** : la distance focale de l'objectif est fixe ; on **déplace l'objectif** par rapport au capteur. Certains dispositifs récents utilisent des lentilles à **focale variable** (lentilles liquides des smartphones).

# Exercices

### Exercice 1 · ★☆☆☆☆

1. Calculer la vergence d'une lentille de distance focale $20\ \mathrm{cm}$.
2. Calculer la distance focale d'une lentille de vergence $8{,}0\ \delta$.

<details><summary>Corrigé</summary>

1. $C = \dfrac{1}{0{,}20} = 5{,}0\ \delta$.

2. $f' = \dfrac{1}{8{,}0} = 0{,}125\ \mathrm{m} \approx 13\ \mathrm{cm}$ ($12{,}5\ \mathrm{cm}$).

</details>

### Exercice 2 · ★★☆☆☆

Un objet $AB$ de hauteur $4{,}0\ \mathrm{cm}$ est placé à $60{,}0\ \mathrm{cm}$ avant une lentille convergente de distance focale $20{,}0\ \mathrm{cm}$. Déterminer la position de l'image, le grandissement et la taille de l'image. Décrire l'image.

<details><summary>Corrigé</summary>

$\overline{OA} = -60{,}0\ \mathrm{cm}$ ; $\dfrac{1}{\overline{OA'}} = \dfrac{1}{20{,}0} - \dfrac{1}{60{,}0} = \dfrac{2}{60{,}0}$, donc $\overline{OA'} = 30{,}0\ \mathrm{cm}$.

$\gamma = \dfrac{30{,}0}{-60{,}0} = -0{,}500$ ; $\overline{A'B'} = \gamma \times \overline{AB} = -0{,}500 \times 4{,}0 = -2{,}0\ \mathrm{cm}$.

Image réelle (après la lentille), renversée, deux fois plus petite que l'objet.

</details>

### Exercice 3 · ★★☆☆☆

On observe un timbre à travers une lentille de distance focale $8{,}0\ \mathrm{cm}$, le timbre étant à $6{,}0\ \mathrm{cm}$ de la lentille.

1. Calculer $\overline{OA'}$ et $\gamma$.
2. Caractériser l'image. Peut-on la projeter sur un écran ?

<details><summary>Corrigé</summary>

1. $\dfrac{1}{\overline{OA'}} = \dfrac{1}{8{,}0} - \dfrac{1}{6{,}0} = -\dfrac{1}{24}$, donc $\overline{OA'} = -24\ \mathrm{cm}$ ; $\gamma = \dfrac{-24}{-6{,}0} = 4{,}0$.

2. $\overline{OA'} < 0$ : image virtuelle, du même côté que l'objet ; $\gamma > 0$ : droite ; $|\gamma| = 4{,}0$ : agrandie quatre fois. Elle ne peut pas être projetée sur un écran : la lentille fonctionne en **loupe**.

</details>

### Exercice 4 · ★★★☆☆

Un projecteur de diapositives comporte un objectif de distance focale $10{,}0\ \mathrm{cm}$. L'écran est à $3{,}00\ \mathrm{m}$ de l'objectif. La diapositive mesure $24\ \mathrm{mm}$ de haut.

1. À quelle distance de l'objectif placer la diapositive pour obtenir une image nette ?
2. Calculer le grandissement et la hauteur de l'image.
3. Comment faut-il placer la diapositive pour que l'image soit à l'endroit ?

<details><summary>Corrigé</summary>

1. $\overline{OA'} = 300\ \mathrm{cm}$ ; $\dfrac{1}{\overline{OA}} = \dfrac{1}{\overline{OA'}} - \dfrac{1}{f'} = \dfrac{1}{300} - \dfrac{1}{10{,}0} = -\dfrac{29}{300}$, donc $\overline{OA} \approx -10{,}3\ \mathrm{cm}$ : diapositive à $10{,}3\ \mathrm{cm}$ avant l'objectif, juste au-delà du foyer objet.

2. $\gamma = \dfrac{300}{-10{,}34} \approx -29{,}0$ ; hauteur de l'image $29{,}0 \times 24 \approx 7{,}0 \times 10^2\ \mathrm{mm}$, soit environ $0{,}70\ \mathrm{m}$.

3. $\gamma < 0$ : l'image est renversée. Il faut placer la diapositive **tête en bas** (et inversée gauche-droite).

</details>

### Exercice 5 · ★★★☆☆

On modélise l'œil par une lentille mince (le cristallin) placée à $17{,}0\ \mathrm{mm}$ de la rétine.

1. Quelle doit être la distance focale du cristallin pour voir net un objet à l'infini ? En déduire sa vergence.
2. Même question pour un objet situé à $25{,}0\ \mathrm{cm}$ de l'œil.
3. Comment s'appelle ce phénomène ?

<details><summary>Corrigé</summary>

1. Objet à l'infini : l'image est en $F'$, donc $f' = 17{,}0\ \mathrm{mm}$ et $C = \dfrac{1}{17{,}0 \times 10^{-3}} \approx 58{,}8\ \delta$.

2. $\overline{OA} = -250\ \mathrm{mm}$, $\overline{OA'} = 17{,}0\ \mathrm{mm}$ : $\dfrac{1}{f'} = \dfrac{1}{17{,}0} + \dfrac{1}{250}$, donc $f' \approx 15{,}9\ \mathrm{mm}$ et $C \approx 62{,}8\ \delta$.

3. Le cristallin se bombe, sa vergence augmente de $4{,}0\ \delta$ : c'est l'**accommodation**.

</details>

### Exercice 6 · ★★★★☆

Un appareil photographique possède un objectif de distance focale $50{,}0\ \mathrm{mm}$ et un capteur de $24\ \mathrm{mm}$ de hauteur. Il est réglé pour photographier un paysage à l'infini.

1. À quelle distance du capteur se trouve l'objectif ?
2. On photographie maintenant une personne de $1{,}75\ \mathrm{m}$ située à $5{,}00\ \mathrm{m}$. De combien et dans quel sens faut-il déplacer l'objectif ?
3. La personne tient-elle en entier sur la photo (cadrage vertical) ?

<details><summary>Corrigé</summary>

1. Image d'un objet à l'infini dans le plan focal : le capteur est à $50{,}0\ \mathrm{mm}$ de l'objectif.

2. $\overline{OA} = -5000\ \mathrm{mm}$ : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{50{,}0} - \dfrac{1}{5000}$, donc $\overline{OA'} \approx 50{,}5\ \mathrm{mm}$. Il faut **éloigner** l'objectif du capteur d'environ $0{,}5\ \mathrm{mm}$.

3. $\gamma = \dfrac{50{,}5}{-5000} \approx -1{,}01 \times 10^{-2}$ ; hauteur de l'image $1750 \times 1{,}01 \times 10^{-2} \approx 17{,}7\ \mathrm{mm} < 24\ \mathrm{mm}$ : la personne tient sur la photo.

</details>

### Exercice 7 · ★★★★★

Pour tester la relation de conjugaison et estimer la distance focale d'une lentille, on mesure la position de l'image nette sur un écran pour plusieurs positions de l'objet (en cm) :

| $\overline{OA}$ | $-20{,}0$ | $-25{,}0$ | $-30{,}0$ | $-40{,}0$ | $-50{,}0$ |
|---|---|---|---|---|---|
| $\overline{OA'}$ | $33{,}3$ | $25{,}0$ | $21{,}4$ | $18{,}2$ | $16{,}7$ |

1. Quelle grandeur faut-il représenter en fonction de $\dfrac{1}{\overline{OA}}$ pour obtenir une droite si la relation de conjugaison est vérifiée ? Préciser sa pente et son ordonnée à l'origine.
2. Calculer $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$ pour chaque mesure. Conclure et en déduire $f'$ et $C$.
3. On place l'objet à $10{,}0\ \mathrm{cm}$ de la lentille. Peut-on encore obtenir une image sur l'écran ? Justifier.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{\overline{OA'}} = \dfrac{1}{\overline{OA}} + \dfrac{1}{f'}$ : la courbe de $\dfrac{1}{\overline{OA'}}$ en fonction de $\dfrac{1}{\overline{OA}}$ est une droite de pente $1$ et d'ordonnée à l'origine $\dfrac{1}{f'}$.

2. On trouve successivement $0{,}0800$ ; $0{,}0800$ ; $0{,}0801$ ; $0{,}0799$ ; $0{,}0799\ \mathrm{cm^{-1}}$ : la valeur est constante aux arrondis près, la relation est vérifiée. $\dfrac{1}{f'} = 0{,}0800\ \mathrm{cm^{-1}}$, donc $f' = 12{,}5\ \mathrm{cm}$ et $C = \dfrac{1}{0{,}125} = 8{,}00\ \delta$.

3. $\dfrac{1}{\overline{OA'}} = 0{,}0800 - 0{,}100 = -0{,}020\ \mathrm{cm^{-1}}$, donc $\overline{OA'} = -50\ \mathrm{cm}$ : l'image est virtuelle (objet entre $F$ et $O$), on ne peut pas la recueillir sur un écran.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Relation de conjugaison <details><summary>Réponse</summary>$\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$</details>
2. Grandissement (deux expressions) <details><summary>Réponse</summary>$\gamma = \overline{A'B'}/\overline{AB} = \overline{OA'}/\overline{OA}$</details>
3. Signe de $\overline{OA}$ pour un objet réel <details><summary>Réponse</summary>Négatif</details>
4. Vergence et unité <details><summary>Réponse</summary>$C = 1/f'$ en dioptries ($\delta$), $f'$ en m</details>
5. Vergence d'une lentille de focale $50\ \mathrm{cm}$ <details><summary>Réponse</summary>$2{,}0\ \delta$</details>
6. Rayon passant par le centre optique <details><summary>Réponse</summary>Non dévié</details>
7. Rayon incident parallèle à l'axe <details><summary>Réponse</summary>Ressort en passant par $F'$</details>
8. Rayon incident passant par $F$ <details><summary>Réponse</summary>Ressort parallèle à l'axe</details>
9. $\gamma = -2$ : caractéristiques de l'image <details><summary>Réponse</summary>Renversée, deux fois plus grande</details>
10. Image d'un objet à l'infini <details><summary>Réponse</summary>Dans le plan focal image</details>
11. Objet entre $F$ et $O$ : image… <details><summary>Réponse</summary>virtuelle, droite, agrandie</details>
12. Comment l'œil fait-il la mise au point ? <details><summary>Réponse</summary>Accommodation : la vergence du cristallin varie</details>
13. Comment un appareil photo fait-il la mise au point ? <details><summary>Réponse</summary>On déplace l'objectif par rapport au capteur</details>

# Fiches méthodes

## Appliquer la relation de conjugaison

1. Orienter l'axe dans le sens de la lumière et écrire les données en **mesures algébriques** ($\overline{OA} < 0$ pour un objet réel).
2. Convertir toutes les longueurs dans la même unité.
3. Isoler l'inconnue : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$ ou $\dfrac{1}{\overline{OA}} = \dfrac{1}{\overline{OA'}} - \dfrac{1}{f'}$, puis prendre l'inverse.
4. Interpréter le signe du résultat (image réelle si $\overline{OA'} > 0$).

**Exemple d'application.** $f' = 4{,}0\ \mathrm{cm}$, objet à $12\ \mathrm{cm}$ avant : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{4{,}0} - \dfrac{1}{12} = \dfrac{1}{6{,}0}$, donc $\overline{OA'} = 6{,}0\ \mathrm{cm}$, image réelle.

## Construire l'image d'un objet

1. Tracer l'axe, la lentille, placer $O$, $F$ et $F'$ à l'échelle, puis l'objet $AB$.
2. Depuis $B$, tracer le rayon passant par $O$ (non dévié) et le rayon parallèle à l'axe (qui ressort par $F'$).
3. Si les rayons émergents se croisent, l'intersection est $B'$ (image réelle) ; sinon, prolonger en pointillés vers l'arrière (image virtuelle).
4. Projeter $B'$ sur l'axe pour obtenir $A'$, et vérifier avec le troisième rayon (passant par $F$).

**Exemple d'application.** Objet à $2f'$ avant la lentille : la construction donne une image à $2f'$ après la lentille, renversée et de même taille ($\gamma = -1$), ce que confirme le calcul.

## Caractériser une image

1. Calculer $\overline{OA'}$ : positif → image **réelle** ; négatif → image **virtuelle**.
2. Calculer $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$ : négatif → **renversée** ; positif → **droite**.
3. Comparer $|\gamma|$ à $1$ : **agrandie** ou **réduite**.
4. Taille de l'image : $\overline{A'B'} = \gamma \times \overline{AB}$.

**Exemple d'application.** $\overline{OA'} = -7{,}5\ \mathrm{cm}$ pour $\overline{OA} = -3{,}0\ \mathrm{cm}$ : $\gamma = 2{,}5$, image virtuelle, droite, $2{,}5$ fois plus grande.
