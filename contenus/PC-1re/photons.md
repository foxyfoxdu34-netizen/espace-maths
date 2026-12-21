# Cours

## 1. Les ondes électromagnétiques

La lumière est une **onde électromagnétique** : contrairement aux ondes mécaniques, elle peut se propager **dans le vide**, à la célérité

$$c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$$

Une radiation monochromatique est caractérisée par sa **fréquence** $\nu$ (en Hz), imposée par la source, et par sa **longueur d'onde** dans le vide $\lambda$ (en m), reliées par

$$\lambda = \frac{c}{\nu}$$

Les **domaines** des ondes électromagnétiques, par longueur d'onde croissante (donc fréquence décroissante) :

| Domaine | Longueur d'onde (ordre de grandeur) | Exemple d'application |
|---|---|---|
| Rayons gamma | $< 10^{-11}\ \mathrm{m}$ | Radiothérapie |
| Rayons X | $10^{-11}$ à $10^{-8}\ \mathrm{m}$ | Radiographie médicale |
| Ultraviolet | $10\ \mathrm{nm}$ à $400\ \mathrm{nm}$ | Stérilisation, bronzage |
| Visible | $400\ \mathrm{nm}$ à $800\ \mathrm{nm}$ | Vision, optique |
| Infrarouge | $800\ \mathrm{nm}$ à $1\ \mathrm{mm}$ | Caméra thermique, télécommande |
| Micro-ondes | $1\ \mathrm{mm}$ à $30\ \mathrm{cm}$ | Four, wifi, téléphonie |
| Ondes radio | $> 30\ \mathrm{cm}$ | Radio FM, télévision |

> **Exemple.** Le wifi utilise une fréquence de $2{,}4\ \mathrm{GHz}$ : $\lambda = \dfrac{3{,}00 \times 10^8}{2{,}4 \times 10^9} \approx 0{,}13\ \mathrm{m}$ ($12{,}5\ \mathrm{cm}$), domaine des micro-ondes.

## 2. Le photon et son énergie

Pour décrire les échanges d'énergie entre lumière et matière, on utilise un **modèle particulaire** : la lumière est un flux de **photons**, particules de masse nulle se déplaçant à la vitesse $c$. Chaque photon transporte un **quantum d'énergie** :

$$E = h\nu = \frac{hc}{\lambda} \qquad h = 6{,}63 \times 10^{-34}\ \mathrm{J\cdot s}$$

$h$ est la **constante de Planck**. On utilise souvent l'**électronvolt** : $1\ \mathrm{eV} = 1{,}60 \times 10^{-19}\ \mathrm{J}$.

Plus la longueur d'onde est **courte**, plus le photon est **énergétique** : un photon UV transporte plus d'énergie qu'un photon rouge (d'où les dangers des UV et des rayons X).

> **Exemple.** Photon de $\lambda = 450\ \mathrm{nm}$ (bleu) : $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{450 \times 10^{-9}} \approx 4{,}42 \times 10^{-19}\ \mathrm{J}$, soit $\dfrac{4{,}42 \times 10^{-19}}{1{,}60 \times 10^{-19}} \approx 2{,}76\ \mathrm{eV}$.

## 3. Quantification des niveaux d'énergie

L'énergie d'un atome est **quantifiée** : elle ne peut prendre que certaines valeurs bien définies, appelées **niveaux d'énergie**. On les représente sur un **diagramme de niveaux d'énergie** (axe vertical gradué en eV).

- Le niveau le plus bas est l'**état fondamental** (le plus stable).
- Les niveaux supérieurs sont des **états excités**.
- Le niveau $E = 0$ correspond à l'atome **ionisé** (électron arraché).

> **Exemple.** Pour l'atome d'hydrogène, $E_n = -\dfrac{13{,}6}{n^2}\ \mathrm{eV}$ : $E_1 = -13{,}6\ \mathrm{eV}$ (fondamental), $E_2 = -3{,}40\ \mathrm{eV}$, $E_3 = -1{,}51\ \mathrm{eV}$, $E_4 = -0{,}85\ \mathrm{eV}$, $E_5 = -0{,}54\ \mathrm{eV}$.

## 4. Absorption et émission de photons

Un atome change de niveau d'énergie en échangeant **un photon** dont l'énergie est exactement égale à l'écart entre les deux niveaux :

$$\Delta E = |E_{\text{haut}} - E_{\text{bas}}| = h\nu = \frac{hc}{\lambda}$$

- **Absorption** : l'atome passe d'un niveau inférieur à un niveau supérieur en absorbant un photon d'énergie **exactement** $\Delta E$. Un photon d'énergie différente n'est pas absorbé.
- **Émission** : l'atome excité redescend vers un niveau inférieur en émettant un photon d'énergie $\Delta E$.

Sur le diagramme, une absorption est une flèche vers le **haut**, une émission une flèche vers le **bas**.

> **Exemple.** Hydrogène, transition du niveau $3$ au niveau $2$ : $\Delta E = -1{,}51 - (-3{,}40) = 1{,}89\ \mathrm{eV}$, donc $\lambda = \dfrac{hc}{\Delta E} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{1{,}89 \times 1{,}60 \times 10^{-19}} \approx 658\ \mathrm{nm}$ (rouge).

## 5. Spectres de raies

- Un gaz atomique **chaud** sous faible pression (lampe spectrale) émet uniquement les radiations correspondant à ses transitions : **spectre d'émission de raies** (raies colorées sur fond noir).
- Le même gaz **froid**, traversé par une lumière blanche, absorbe ces mêmes radiations : **spectre d'absorption de raies** (raies noires sur fond coloré), aux **mêmes longueurs d'onde**.

Les niveaux d'énergie étant propres à chaque élément, son spectre de raies est une **signature** qui permet de l'identifier (analyse de la lumière des étoiles, lampes à vapeur de sodium à $589\ \mathrm{nm}$).

Ouverture : l'effet photoélectrique, étudié en Terminale, apporte une autre preuve de l'existence des photons.

# Exercices

### Exercice 1 · ★☆☆☆☆

1. Une caméra thermique détecte des radiations de longueur d'onde $10\ \mathrm{\mu m}$. Calculer leur fréquence et nommer le domaine.
2. Un routeur wifi émet à $5{,}0\ \mathrm{GHz}$. Calculer la longueur d'onde.
3. Une radio FM émet à $100\ \mathrm{MHz}$. Calculer la longueur d'onde.

<details><summary>Corrigé</summary>

1. $\nu = \dfrac{c}{\lambda} = \dfrac{3{,}00 \times 10^8}{10 \times 10^{-6}} = 3{,}0 \times 10^{13}\ \mathrm{Hz}$ ; domaine infrarouge.

2. $\lambda = \dfrac{3{,}00 \times 10^8}{5{,}0 \times 10^9} = 6{,}0 \times 10^{-2}\ \mathrm{m} = 6{,}0\ \mathrm{cm}$ (micro-ondes).

3. $\lambda = \dfrac{3{,}00 \times 10^8}{100 \times 10^6} = 3{,}00\ \mathrm{m}$ (ondes radio).

</details>

### Exercice 2 · ★★☆☆☆

Calculer, en joules et en électronvolts, l'énergie d'un photon visible de $500\ \mathrm{nm}$ et d'un photon UV de $250\ \mathrm{nm}$. Lequel est le plus dangereux pour la peau ?

<details><summary>Corrigé</summary>

$E_{500} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{500 \times 10^{-9}} \approx 3{,}98 \times 10^{-19}\ \mathrm{J} \approx 2{,}49\ \mathrm{eV}$.

$E_{250} \approx 7{,}96 \times 10^{-19}\ \mathrm{J} \approx 4{,}97\ \mathrm{eV}$ : deux fois plus (longueur d'onde deux fois plus petite).

Le photon UV, plus énergétique, peut endommager les molécules des cellules : il est plus dangereux.

</details>

### Exercice 3 · ★★☆☆☆

On utilise le diagramme de l'atome d'hydrogène : $E_1 = -13{,}6\ \mathrm{eV}$, $E_2 = -3{,}40\ \mathrm{eV}$, $E_3 = -1{,}51\ \mathrm{eV}$. Un atome est dans l'état $E_2$.

1. Quelle énergie doit avoir un photon pour le faire passer au niveau $E_3$ ? Calculer la longueur d'onde correspondante.
2. Un photon de $2{,}00\ \mathrm{eV}$ peut-il être absorbé par cet atome (vers $E_3$) ? Justifier.

<details><summary>Corrigé</summary>

1. $\Delta E = E_3 - E_2 = -1{,}51 + 3{,}40 = 1{,}89\ \mathrm{eV}$ ; $\lambda = \dfrac{hc}{\Delta E} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{1{,}89 \times 1{,}60 \times 10^{-19}} \approx 658\ \mathrm{nm}$.

2. Non : l'absorption n'a lieu que si l'énergie du photon est **exactement** égale à l'écart entre deux niveaux. $2{,}00\ \mathrm{eV}$ ne correspond à aucune transition depuis $E_2$ (vers $E_3$ : $1{,}89\ \mathrm{eV}$ ; vers $E_4$ : $2{,}55\ \mathrm{eV}$).

</details>

### Exercice 4 · ★★★☆☆

Une lampe à vapeur de sodium émet une lumière jaune-orangé de longueur d'onde $589\ \mathrm{nm}$.

1. Calculer l'énergie, en eV, des photons émis.
2. Le niveau fondamental du sodium est $E_0 = -5{,}14\ \mathrm{eV}$. Le photon est émis lors du retour au fondamental. Quel est le niveau de départ ?
3. On éclaire de la vapeur de sodium froide en lumière blanche. Décrire le spectre obtenu.

<details><summary>Corrigé</summary>

1. $E = \dfrac{hc}{\lambda} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{589 \times 10^{-9}} \approx 3{,}38 \times 10^{-19}\ \mathrm{J} \approx 2{,}11\ \mathrm{eV}$.

2. $E_1 = E_0 + \Delta E = -5{,}14 + 2{,}11 = -3{,}03\ \mathrm{eV}$.

3. Un spectre d'absorption : le spectre continu de la lumière blanche, barré d'une raie noire à $589\ \mathrm{nm}$ (même longueur d'onde que la raie d'émission).

</details>

### Exercice 5 · ★★★☆☆

Avec le diagramme de l'hydrogène ($E_1 = -13{,}6$ ; $E_2 = -3{,}40$ ; $E_3 = -1{,}51$ ; $E_4 = -0{,}85$, en eV), on considère toutes les émissions possibles d'un atome qui redescend depuis le niveau $4$.

1. Combien de transitions différentes vers un niveau inférieur sont possibles entre ces quatre niveaux ?
2. Calculer les longueurs d'onde des transitions $4 \to 2$, $2 \to 1$ et $4 \to 3$ et indiquer leur domaine.

<details><summary>Corrigé</summary>

1. Six transitions : $4 \to 3$, $4 \to 2$, $4 \to 1$, $3 \to 2$, $3 \to 1$, $2 \to 1$.

2. Avec $\lambda = \dfrac{hc}{\Delta E}$ :
   - $4 \to 2$ : $\Delta E = 2{,}55\ \mathrm{eV}$, $\lambda \approx 488\ \mathrm{nm}$ (visible, bleu-vert) ;
   - $2 \to 1$ : $\Delta E = 10{,}2\ \mathrm{eV}$, $\lambda \approx 122\ \mathrm{nm}$ (ultraviolet) ;
   - $4 \to 3$ : $\Delta E = 0{,}66\ \mathrm{eV}$, $\lambda \approx 1{,}88 \times 10^{-6}\ \mathrm{m}$ (infrarouge).

</details>

### Exercice 6 · ★★★★☆

Le spectre d'une étoile présente une raie d'absorption à $434\ \mathrm{nm}$, que l'on attribue à l'hydrogène ($E_n = -\dfrac{13{,}6}{n^2}\ \mathrm{eV}$).

1. Calculer l'énergie d'un photon de $434\ \mathrm{nm}$ en eV.
2. Montrer qu'elle correspond à la transition entre les niveaux $n = 2$ et $n = 5$.
3. Calculer l'écart relatif entre la longueur d'onde prévue par le modèle et celle mesurée. Conclure.

<details><summary>Corrigé</summary>

1. $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{434 \times 10^{-9} \times 1{,}60 \times 10^{-19}} \approx 2{,}86\ \mathrm{eV}$.

2. $E_2 = -3{,}40\ \mathrm{eV}$, $E_5 = -\dfrac{13{,}6}{25} \approx -0{,}54\ \mathrm{eV}$ : $\Delta E = 3{,}40 - 0{,}54 = 2{,}86\ \mathrm{eV}$. C'est bien la valeur trouvée (absorption de $E_2$ vers $E_5$).

3. Longueur d'onde prévue : $\lambda = \dfrac{hc}{2{,}86 \times 1{,}60 \times 10^{-19}} \approx 435\ \mathrm{nm}$. Écart relatif $\dfrac{|435 - 434|}{434} \approx 0{,}2\ \%$ : l'accord est excellent, l'attribution à l'hydrogène est validée (l'écart vient des arrondis sur $h$, $c$ et l'eV).

</details>

### Exercice 7 · ★★★★★

Un atome d'hydrogène est dans son état fondamental ($E_1 = -13{,}6\ \mathrm{eV}$ ; $E_2 = -3{,}40$ ; $E_3 = -1{,}51$ ; $E_4 = -0{,}85\ \mathrm{eV}$).

1. Quelle énergie minimale faut-il lui fournir pour l'ioniser ? Quelle est la longueur d'onde maximale d'un photon capable de le faire ? Dans quel domaine est-elle ?
2. On l'éclaire avec des photons de $11{,}0\ \mathrm{eV}$, puis de $12{,}09\ \mathrm{eV}$. Dans quel cas y a-t-il absorption ? Justifier.
3. Après l'absorption, l'atome se désexcite. Dessiner les chemins de retour possibles vers le fondamental et donner le nombre de raies d'émission observables.

<details><summary>Corrigé</summary>

1. Il faut l'amener de $E_1$ à $E = 0$ : $13{,}6\ \mathrm{eV}$. $\lambda_{\max} = \dfrac{hc}{13{,}6 \times 1{,}60 \times 10^{-19}} \approx 9{,}14 \times 10^{-8}\ \mathrm{m} = 91{,}4\ \mathrm{nm}$ : ultraviolet.

2. Écarts depuis $E_1$ : $10{,}2\ \mathrm{eV}$ (vers $E_2$), $12{,}09\ \mathrm{eV}$ (vers $E_3$), $12{,}75\ \mathrm{eV}$ (vers $E_4$). Le photon de $11{,}0\ \mathrm{eV}$ ne correspond à aucun écart : **pas d'absorption**. Celui de $12{,}09\ \mathrm{eV}$ fait passer l'atome au niveau $3$ : **absorption**.

3. Depuis le niveau $3$ : soit $3 \to 1$ directement, soit $3 \to 2$ puis $2 \to 1$. On observe donc **trois raies** : $3 \to 1$ ($\approx 103\ \mathrm{nm}$, UV), $3 \to 2$ ($\approx 658\ \mathrm{nm}$, rouge) et $2 \to 1$ ($\approx 122\ \mathrm{nm}$, UV).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Célérité de la lumière dans le vide <details><summary>Réponse</summary>$c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$</details>
2. Relation entre $\lambda$, $c$ et $\nu$ <details><summary>Réponse</summary>$\lambda = c/\nu$</details>
3. Limites du domaine visible <details><summary>Réponse</summary>De $400\ \mathrm{nm}$ (violet) à $800\ \mathrm{nm}$ (rouge)</details>
4. Domaine de $\lambda = 1\ \mathrm{nm}$ <details><summary>Réponse</summary>Rayons X</details>
5. Domaine du wifi et des fours à micro-ondes <details><summary>Réponse</summary>Micro-ondes ($\lambda \approx 12\ \mathrm{cm}$)</details>
6. Énergie d'un photon <details><summary>Réponse</summary>$E = h\nu = hc/\lambda$</details>
7. Valeur de la constante de Planck <details><summary>Réponse</summary>$6{,}63 \times 10^{-34}\ \mathrm{J\cdot s}$</details>
8. $1\ \mathrm{eV}$ en joules <details><summary>Réponse</summary>$1{,}60 \times 10^{-19}\ \mathrm{J}$</details>
9. Photon UV ou photon IR : lequel est le plus énergétique ? <details><summary>Réponse</summary>Le photon UV</details>
10. Que signifie « énergie quantifiée » ? <details><summary>Réponse</summary>Elle ne prend que certaines valeurs discrètes</details>
11. Niveau d'énergie le plus bas d'un atome <details><summary>Réponse</summary>L'état fondamental</details>
12. Émission d'un photon : l'atome passe vers un niveau… <details><summary>Réponse</summary>inférieur</details>
13. Raies d'absorption et d'émission d'un même élément <details><summary>Réponse</summary>Aux mêmes longueurs d'onde</details>
14. Transition de $-3{,}40$ à $-13{,}6\ \mathrm{eV}$ : énergie du photon émis <details><summary>Réponse</summary>$10{,}2\ \mathrm{eV}$</details>

# Fiches méthodes

## Identifier un domaine et convertir longueur d'onde et fréquence

1. Convertir la donnée en unité SI ($\mathrm{nm} = 10^{-9}\ \mathrm{m}$, $\mathrm{\mu m} = 10^{-6}\ \mathrm{m}$, $\mathrm{GHz} = 10^9\ \mathrm{Hz}$).
2. Calculer la grandeur manquante : $\lambda = \dfrac{c}{\nu}$ ou $\nu = \dfrac{c}{\lambda}$.
3. Situer $\lambda$ sur l'échelle des domaines (visible : $400$ à $800\ \mathrm{nm}$).

**Exemple d'application.** Rayons X de $\lambda = 0{,}10\ \mathrm{nm}$ : $\nu = \dfrac{3{,}00 \times 10^8}{0{,}10 \times 10^{-9}} = 3{,}0 \times 10^{18}\ \mathrm{Hz}$.

## Calculer l'énergie d'un photon

1. Convertir $\lambda$ en mètres.
2. Calculer $E = \dfrac{hc}{\lambda}$ en joules.
3. Diviser par $1{,}60 \times 10^{-19}$ pour l'exprimer en eV.
4. Repère de contrôle : $E(\mathrm{eV}) \approx \dfrac{1240}{\lambda(\mathrm{nm})}$ (rouge $\approx 2\ \mathrm{eV}$, violet $\approx 3\ \mathrm{eV}$).

**Exemple d'application.** $\lambda = 620\ \mathrm{nm}$ : $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{620 \times 10^{-9}} \approx 3{,}21 \times 10^{-19}\ \mathrm{J} \approx 2{,}01\ \mathrm{eV}$.

## Exploiter un diagramme de niveaux d'énergie

1. Repérer les deux niveaux concernés et le sens de la transition (vers le haut : absorption ; vers le bas : émission).
2. Calculer $\Delta E = |E_{\text{haut}} - E_{\text{bas}}|$ en eV, puis convertir en joules.
3. En déduire $\lambda = \dfrac{hc}{\Delta E}$ et identifier le domaine.
4. Pour savoir si un photon est absorbé, comparer son énergie aux écarts possibles : il doit y en avoir un **exactement égal**.

**Exemple d'application.** Hydrogène, $4 \to 2$ : $\Delta E = -0{,}85 - (-3{,}40) = 2{,}55\ \mathrm{eV}$, $\lambda = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{2{,}55 \times 1{,}60 \times 10^{-19}} \approx 488\ \mathrm{nm}$ (visible).

## Interpréter un spectre de raies

1. Relever les longueurs d'onde des raies (émission : raies brillantes ; absorption : raies sombres).
2. Calculer l'énergie de chaque photon correspondant en eV.
3. Chercher, sur le diagramme de l'élément supposé, les écarts entre niveaux égaux à ces énergies.
4. Conclure : si toutes les raies correspondent, l'élément est identifié.

**Exemple d'application.** Une raie à $656\ \mathrm{nm}$ correspond à $\approx 1{,}9\ \mathrm{eV}$, proche de l'écart $E_3 - E_2 = 1{,}89\ \mathrm{eV}$ de l'hydrogène : la raie est attribuée à l'hydrogène.
