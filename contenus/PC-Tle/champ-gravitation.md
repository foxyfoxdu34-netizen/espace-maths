# Cours

## 1. Force et champ de gravitation

Un astre de masse $M$ (à répartition sphérique) exerce sur un corps de masse $m$ situé à la distance $r$ de son centre une force **attractive** :

$$\vec{F} = G\,\frac{M m}{r^2}\,\vec{u}_n \qquad G = 6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$$

où $\vec{u}_n$ est le vecteur unitaire dirigé du corps **vers le centre** de l'astre. Le **champ de gravitation** créé par l'astre vaut $\vec{\mathcal{G}} = \dfrac{\vec{F}}{m}$, de norme $\dfrac{GM}{r^2}$.

## 2. Mouvement circulaire d'un satellite

On étudie un satellite (ou une planète) de masse $m$ dans le référentiel **géocentrique** (ou **héliocentrique**), supposé galiléen. La seule force est la force de gravitation. Deuxième loi de Newton dans le repère de Frenet :

$$m\vec{a} = G\frac{Mm}{r^2}\vec{u}_n \qquad\Longrightarrow\qquad \vec{a} = \frac{GM}{r^2}\vec{u}_n$$

- Composante tangentielle : $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$, le mouvement circulaire est **uniforme**.
- Composante normale : $\dfrac{v^2}{r} = \dfrac{GM}{r^2}$, d'où

$$v = \sqrt{\frac{GM}{r}}$$

La vitesse ne dépend **pas de la masse** du satellite ; plus le satellite est loin, plus il est lent.

**Période de révolution** : $T = \dfrac{2\pi r}{v} = 2\pi\sqrt{\dfrac{r^3}{GM}}$.

> **Exemple.** Station spatiale à $400\ \mathrm{km}$ d'altitude ($R_T = 6370\ \mathrm{km}$, $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$) : $r = 6{,}77 \times 10^6\ \mathrm{m}$, $v \approx 7{,}67\ \mathrm{km\cdot s^{-1}}$ et $T \approx 92\ \mathrm{min}$.

## 3. Lois de Kepler

1. **Loi des orbites** : dans le référentiel héliocentrique, chaque planète décrit une **ellipse** dont le Soleil est un des foyers.
2. **Loi des aires** : le segment Soleil-planète balaie des **aires égales** pendant des durées égales. La planète va plus vite près du Soleil (périhélie) que loin (aphélie).
3. **Loi des périodes** : $\dfrac{T^2}{a^3}$ est la **même pour toutes les planètes** du système solaire ($a$ : demi-grand axe).

Pour une orbite circulaire ($a = r$), on **établit** la troisième loi à partir de l'expression de $T$ :

$$\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$$

Cette constante ne dépend que de l'astre attracteur : elle permet de **mesurer sa masse**.

## 4. Satellite géostationnaire

Un satellite **géostationnaire** reste fixe au-dessus d'un point de l'équateur. Conditions : orbite **circulaire** dans le **plan de l'équateur**, même sens de rotation que la Terre, période égale au **jour sidéral** $T = 86\,164\ \mathrm{s}$ (environ $23\ \mathrm{h}\ 56\ \mathrm{min}$).

On en déduit $r = \left(\dfrac{GMT^2}{4\pi^2}\right)^{1/3} \approx 4{,}2 \times 10^7\ \mathrm{m}$, soit une altitude d'environ $36\,000\ \mathrm{km}$. Usages : télécommunications, météorologie.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer la valeur du champ de gravitation terrestre à $400\ \mathrm{km}$ d'altitude. Données : $G = 6{,}67 \times 10^{-11}$ SI, $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$, $R_T = 6370\ \mathrm{km}$.

<details><summary>Corrigé</summary>

$\mathcal{G} = \dfrac{GM_T}{(R_T + h)^2} = \dfrac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24}}{(6{,}77 \times 10^6)^2} \approx 8{,}7\ \mathrm{N\cdot kg^{-1}}$.

</details>

### Exercice 2 · ★★☆☆☆

Montrer que le mouvement circulaire d'un satellite soumis à la seule attraction terrestre est uniforme, et établir l'expression de sa vitesse.

<details><summary>Corrigé</summary>

$\vec{a} = \dfrac{GM}{r^2}\vec{u}_n$ n'a pas de composante tangentielle : $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$, $v$ est constante. Composante normale : $\dfrac{v^2}{r} = \dfrac{GM}{r^2}$, donc $v = \sqrt{\dfrac{GM}{r}}$.

</details>

### Exercice 3 · ★★☆☆☆

Calculer la vitesse et la période de la Station spatiale internationale ($h = 400\ \mathrm{km}$), avec les données de l'exercice 1.

<details><summary>Corrigé</summary>

$v = \sqrt{\dfrac{GM_T}{r}} \approx 7{,}67 \times 10^3\ \mathrm{m\cdot s^{-1}}$ ; $T = \dfrac{2\pi r}{v} \approx 5{,}55 \times 10^3\ \mathrm{s} \approx 92\ \mathrm{min}$.

</details>

### Exercice 4 · ★★★☆☆

Mars a un demi-grand axe de $1{,}52$ unité astronomique (UA). Sachant que la Terre ($a = 1{,}00$ UA) a une période de $1{,}00$ an, calculer la période de révolution de Mars.

<details><summary>Corrigé</summary>

Troisième loi de Kepler : $\dfrac{T_M^2}{a_M^3} = \dfrac{T_T^2}{a_T^3}$, donc $T_M = 1{,}00 \times 1{,}52^{3/2} \approx 1{,}87$ an.

</details>

### Exercice 5 · ★★★☆☆

Déterminer l'altitude d'un satellite géostationnaire ($T = 86\,164\ \mathrm{s}$) et sa vitesse.

<details><summary>Corrigé</summary>

$r = \left(\dfrac{GM_T T^2}{4\pi^2}\right)^{1/3} \approx 4{,}21 \times 10^7\ \mathrm{m}$, altitude $h = r - R_T \approx 3{,}58 \times 10^7\ \mathrm{m} \approx 35\,800\ \mathrm{km}$. $v = \dfrac{2\pi r}{T} \approx 3{,}07\ \mathrm{km\cdot s^{-1}}$.

</details>

### Exercice 6 · ★★★★☆

La Lune décrit autour de la Terre une orbite quasi circulaire de rayon $3{,}84 \times 10^8\ \mathrm{m}$ en $27{,}3$ jours. En déduire la masse de la Terre.

<details><summary>Corrigé</summary>

$\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{GM_T}$, donc $M_T = \dfrac{4\pi^2 r^3}{G T^2}$ avec $T = 27{,}3 \times 86\,400 \approx 2{,}36 \times 10^6\ \mathrm{s}$ : $M_T \approx 6{,}0 \times 10^{24}\ \mathrm{kg}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Expression de la force de gravitation <details><summary>Réponse</summary>$F = G\dfrac{Mm}{r^2}$</details>
2. Valeur de $G$ <details><summary>Réponse</summary>$6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$</details>
3. Vitesse d'un satellite en orbite circulaire <details><summary>Réponse</summary>$v = \sqrt{GM/r}$</details>
4. La vitesse dépend-elle de la masse du satellite ? <details><summary>Réponse</summary>Non</details>
5. Troisième loi de Kepler (orbite circulaire) <details><summary>Réponse</summary>$\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{GM}$</details>
6. Forme des orbites selon la 1re loi de Kepler <details><summary>Réponse</summary>Ellipses, Soleil à un foyer</details>
7. Où une planète est-elle la plus rapide ? <details><summary>Réponse</summary>Au périhélie (près du Soleil)</details>
8. Période d'un satellite géostationnaire <details><summary>Réponse</summary>Un jour sidéral, environ $23\ \mathrm{h}\ 56\ \mathrm{min}$</details>
9. Plan de l'orbite géostationnaire <details><summary>Réponse</summary>Plan de l'équateur</details>
10. Si $r$ est multiplié par $4$, $T$ est multiplié par… <details><summary>Réponse</summary>$8$</details>
11. Référentiel pour étudier une planète <details><summary>Réponse</summary>Héliocentrique</details>

# Fiches méthodes

## Étudier un satellite en orbite circulaire

1. Système : satellite ; référentiel géocentrique supposé galiléen ; repère de Frenet.
2. Une seule force, $\vec{F} = G\dfrac{Mm}{r^2}\vec{u}_n$ ; deuxième loi de Newton $\Rightarrow \vec{a} = \dfrac{GM}{r^2}\vec{u}_n$.
3. Identifier avec $\vec{a} = \dfrac{\mathrm{d}v}{\mathrm{d}t}\vec{u}_t + \dfrac{v^2}{r}\vec{u}_n$ : uniforme, puis $v = \sqrt{GM/r}$.
4. $T = \dfrac{2\pi r}{v}$, puis la 3e loi de Kepler.
5. **Attention** : $r = R + h$ (rayon de l'astre plus altitude), en mètres.

## Utiliser la troisième loi de Kepler

- Comparer deux corps tournant autour du **même** astre : $\dfrac{T_1^2}{a_1^3} = \dfrac{T_2^2}{a_2^3}$ (unités quelconques mais identiques).
- Mesurer une masse : $M = \dfrac{4\pi^2 r^3}{GT^2}$ (unités SI).
