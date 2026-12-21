# Cours

## 1. Modéliser une action par une force

Une **action mécanique** est exercée par un système extérieur (l'**acteur**) sur le système étudié (le **receveur**). Elle peut le mettre en mouvement, modifier son mouvement ou le déformer.

On modélise une action mécanique par une **force**, représentée par un **vecteur** $\vec{F}$ caractérisé par :

- un **point d'application** (le centre du système modélisé par un point, ou le point de contact) ;
- une **direction** (la droite d'action) ;
- un **sens** ;
- une **norme** (ou valeur) $F$, exprimée en **newtons** ($\mathrm{N}$), mesurée avec un dynamomètre.

On note $\vec{F}_{A/B}$ la force exercée **par** $A$ **sur** $B$. Pour la représenter, on choisit une **échelle** (par exemple $1\ \mathrm{cm}$ pour $5\ \mathrm{N}$).

> **Exemple.** Un enfant tire horizontalement une luge vers la droite avec une force de $30\ \mathrm{N}$. Avec l'échelle $1\ \mathrm{cm}$ pour $10\ \mathrm{N}$, on trace une flèche horizontale de $3{,}0\ \mathrm{cm}$, orientée vers la droite, partant du point d'attache de la corde.

## 2. Actions à distance et actions de contact

- Une **action de contact** s'exerce lorsque l'acteur touche le receveur : action d'un support, d'un fil, d'une main, frottements de l'air ou d'un sol, poussée de l'eau.
- Une **action à distance** s'exerce sans contact : action gravitationnelle (attraction entre masses), action électrique, action magnétique.

Pour faire l'**inventaire des actions** sur un système, on peut tracer un **diagramme objets-interactions** : on écrit le système et les objets qui interagissent avec lui, et on relie chaque objet au système par un trait (plein pour un contact, pointillé pour une action à distance).

> **Exemple.** Un parachutiste en chute subit l'action à distance de la Terre (son poids) et l'action de contact de l'air (frottements, transmis par la voile une fois ouverte).

## 3. Principe des actions réciproques

**Troisième loi de Newton** : si un corps $A$ exerce sur un corps $B$ une force $\vec{F}_{A/B}$, alors $B$ exerce sur $A$ une force $\vec{F}_{B/A}$ telle que :

$$\vec{F}_{B/A} = -\vec{F}_{A/B}$$

Les deux forces ont **même direction**, **même norme** et des **sens opposés**. Elles s'exercent sur **deux systèmes différents** : elles ne « s'annulent » donc jamais sur un même objet.

Ce principe vaut pour les actions de contact comme pour les actions à distance, que les corps soient immobiles ou en mouvement.

> **Exemple.** Une pomme de $150\ \mathrm{g}$ est attirée par la Terre avec une force de norme $0{,}150 \times 9{,}8 \approx 1{,}5\ \mathrm{N}$. La pomme attire la Terre avec une force de même norme, $1{,}5\ \mathrm{N}$, dirigée vers la pomme. L'effet sur la Terre, de masse énorme, est imperceptible.

## 4. Interaction gravitationnelle

Deux corps $A$ et $B$ à répartition sphérique de masse, de masses $m_A$ et $m_B$, dont les centres sont distants de $d$, s'attirent. La force exercée par $A$ sur $B$ s'écrit :

$$\vec{F}_{A/B} = -G\,\frac{m_A\, m_B}{d^2}\,\vec{u}_{AB}$$

- $\vec{u}_{AB}$ est le **vecteur unitaire** (de norme $1$) dirigé de $A$ vers $B$ : le signe $-$ traduit l'**attraction** ($\vec{F}_{A/B}$ est dirigée de $B$ vers $A$) ;
- $G = 6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$ est la **constante de gravitation universelle** ;
- masses en $\mathrm{kg}$, distance en $\mathrm{m}$, force en $\mathrm{N}$.

La norme vaut $F = G\,\dfrac{m_A m_B}{d^2}$ : elle est divisée par $4$ quand la distance double. D'après la troisième loi, $\vec{F}_{B/A} = -\vec{F}_{A/B}$.

> **Exemple.** Terre ($5{,}97 \times 10^{24}\ \mathrm{kg}$) et Lune ($7{,}35 \times 10^{22}\ \mathrm{kg}$), distantes de $3{,}84 \times 10^{8}\ \mathrm{m}$ : $F = 6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24} \times 7{,}35 \times 10^{22}}{(3{,}84 \times 10^{8})^2} \approx 1{,}98 \times 10^{20}\ \mathrm{N}$.

## 5. Le poids

Le **poids** $\vec{P}$ d'un objet de masse $m$ situé à la surface d'une planète est approximativement égal à la force d'interaction gravitationnelle exercée par la planète (masse $M$, rayon $R$) sur cet objet :

$$\vec{P} = m\,\vec{g} \qquad \text{avec} \qquad g = G\,\frac{M}{R^2}$$

Le poids est **vertical**, dirigé **vers le bas** (vers le centre de la planète), appliqué au centre de l'objet. Sa norme $P = m\,g$ s'exprime en $\mathrm{N}$ avec $m$ en $\mathrm{kg}$ et $g$ en $\mathrm{N\cdot kg^{-1}}$.

Sur Terre, $g \approx 9{,}8\ \mathrm{N\cdot kg^{-1}}$. La **masse** (en $\mathrm{kg}$) ne dépend pas du lieu ; le **poids** en dépend.

> **Exemple.** Sur la Lune ($M = 7{,}35 \times 10^{22}\ \mathrm{kg}$, $R = 1{,}74 \times 10^{6}\ \mathrm{m}$) : $g_L = 6{,}67 \times 10^{-11} \times \dfrac{7{,}35 \times 10^{22}}{(1{,}74 \times 10^{6})^2} \approx 1{,}62\ \mathrm{N\cdot kg^{-1}}$, environ six fois moins que sur Terre. Un sac de $5{,}0\ \mathrm{kg}$ y pèse $8{,}1\ \mathrm{N}$ contre $49\ \mathrm{N}$ sur Terre.

## 6. Action d'un support et d'un fil

- La **réaction d'un support** $\vec{R}$ modélise l'action de contact d'une surface (table, sol) sur l'objet posé dessus. Elle s'applique au niveau de la surface de contact. En l'absence de frottement, elle est **perpendiculaire** au support et dirigée **vers l'objet**.
- La **tension d'un fil** $\vec{T}$ modélise l'action d'un fil tendu : elle est appliquée au point d'attache, de direction celle du fil, dirigée **vers le fil** (le fil « tire »).

Dans les cas **statiques** simples (objet immobile soumis à deux forces), les deux forces se compensent : même direction, même norme, sens opposés.

> **Exemple.** Une lampe de $1{,}2\ \mathrm{kg}$ est suspendue à un fil vertical. Son poids vaut $P = 1{,}2 \times 9{,}8 \approx 12\ \mathrm{N}$ ; la tension du fil est verticale, vers le haut, de norme $T = 12\ \mathrm{N}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Un livre est posé sur une table. Un aimant est collé sur la porte d'un réfrigérateur.

1. Faire l'inventaire des actions qui s'exercent sur le livre, en précisant s'il s'agit d'actions de contact ou à distance.
2. Même question pour l'aimant.

<details><summary>Corrigé</summary>

1. Livre : action de la Terre (poids, **à distance**) ; action de la table (réaction du support, **de contact**).

2. Aimant : action de la Terre (poids, **à distance**) ; action magnétique de la porte (attraction, **à distance**) ; action de contact de la porte (réaction du support, avec frottements qui l'empêchent de glisser).

</details>

### Exercice 2 · ★★☆☆☆

Un astronaute équipé de sa combinaison a une masse de $120\ \mathrm{kg}$. Données : $g_{\text{Terre}} = 9{,}8\ \mathrm{N\cdot kg^{-1}}$ ; $g_{\text{Lune}} = 1{,}62\ \mathrm{N\cdot kg^{-1}}$.

1. Calculer son poids sur Terre et sur la Lune.
2. Sa masse change-t-elle sur la Lune ?

<details><summary>Corrigé</summary>

1. Sur Terre : $P = 120 \times 9{,}8 \approx 1{,}2 \times 10^{3}\ \mathrm{N}$. Sur la Lune : $P = 120 \times 1{,}62 \approx 1{,}9 \times 10^{2}\ \mathrm{N}$ ($194\ \mathrm{N}$).

2. Non, la masse reste $120\ \mathrm{kg}$ : elle caractérise la quantité de matière de l'objet. Seul le poids dépend de la planète.

</details>

### Exercice 3 · ★★☆☆☆

Une pomme de masse $150\ \mathrm{g}$ est suspendue à une branche.

1. Calculer la norme de la force exercée par la Terre sur la pomme ($g = 9{,}8\ \mathrm{N\cdot kg^{-1}}$).
2. Donner les caractéristiques de la force exercée par la pomme sur la Terre.
3. Pourquoi la Terre ne « monte »-t-elle pas visiblement vers la pomme ?

<details><summary>Corrigé</summary>

1. $F_{T/p} = m\,g = 0{,}150 \times 9{,}8 \approx 1{,}5\ \mathrm{N}$.

2. D'après la troisième loi de Newton, $\vec{F}_{p/T} = -\vec{F}_{T/p}$ : force verticale, dirigée vers le haut (vers la pomme), appliquée au centre de la Terre, de norme $1{,}5\ \mathrm{N}$.

3. La même force agit sur un objet de masse $5{,}97 \times 10^{24}\ \mathrm{kg}$ : son effet sur le mouvement de la Terre est totalement négligeable.

</details>

### Exercice 4 · ★★★☆☆

Données : masse du Soleil $M_S = 1{,}99 \times 10^{30}\ \mathrm{kg}$ ; masse de la Terre $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$ ; distance Terre-Soleil $d = 1{,}50 \times 10^{11}\ \mathrm{m}$ ; $G = 6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$.

1. Écrire l'expression vectorielle de la force $\vec{F}_{S/T}$ exercée par le Soleil sur la Terre, en définissant le vecteur unitaire utilisé.
2. Calculer sa norme.
3. Représenter $\vec{F}_{S/T}$ et $\vec{F}_{T/S}$ sur un schéma (sans souci d'échelle des distances).

<details><summary>Corrigé</summary>

1. $\vec{F}_{S/T} = -G\,\dfrac{M_S M_T}{d^2}\,\vec{u}_{ST}$, où $\vec{u}_{ST}$ est le vecteur unitaire dirigé du centre du Soleil vers le centre de la Terre.

2. $F = 6{,}67 \times 10^{-11} \times \dfrac{1{,}99 \times 10^{30} \times 5{,}97 \times 10^{24}}{(1{,}50 \times 10^{11})^2} \approx 3{,}52 \times 10^{22}\ \mathrm{N}$.

3. $\vec{F}_{S/T}$ part du centre de la Terre et pointe vers le Soleil ; $\vec{F}_{T/S}$ part du centre du Soleil et pointe vers la Terre. Les deux flèches ont la même longueur.

</details>

### Exercice 5 · ★★★☆☆

Données : $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$ ; $R_T = 6{,}37 \times 10^{6}\ \mathrm{m}$ ; $G = 6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$.

1. En assimilant le poids à la force gravitationnelle exercée par la Terre, montrer que $g = G\,\dfrac{M_T}{R_T^2}$ et calculer $g$ à la surface.
2. La Station spatiale internationale orbite à $400\ \mathrm{km}$ d'altitude. Calculer la valeur de $G\,\dfrac{M_T}{d^2}$ à cette altitude. Les astronautes y sont-ils soustraits à l'attraction terrestre ?

<details><summary>Corrigé</summary>

1. $m\,g = G\,\dfrac{M_T\, m}{R_T^2}$, donc $g = G\,\dfrac{M_T}{R_T^2} = 6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24}}{(6{,}37 \times 10^{6})^2} \approx 9{,}81\ \mathrm{N\cdot kg^{-1}}$.

2. $d = R_T + h = 6{,}37 \times 10^{6} + 0{,}40 \times 10^{6} = 6{,}77 \times 10^{6}\ \mathrm{m}$, donc $G\,\dfrac{M_T}{d^2} \approx 8{,}69\ \mathrm{N\cdot kg^{-1}}$. L'attraction terrestre y est encore égale à environ $89\ \%$ de sa valeur au sol : les astronautes ne sont **pas** soustraits à l'attraction de la Terre.

</details>

### Exercice 6 · ★★★★☆

Un lustre de masse $2{,}5\ \mathrm{kg}$ est suspendu immobile au plafond par une chaîne verticale. Un vase est posé immobile sur une étagère horizontale. On prend $g = 9{,}8\ \mathrm{N\cdot kg^{-1}}$.

1. Faire le diagramme objets-interactions du lustre.
2. Calculer le poids du lustre et en déduire la tension de la chaîne.
3. Représenter ces deux forces avec l'échelle $1\ \mathrm{cm}$ pour $10\ \mathrm{N}$.
4. Représenter qualitativement les forces qui s'exercent sur le vase.

<details><summary>Corrigé</summary>

1. Système : lustre. Objets en interaction : la Terre (trait pointillé, action à distance) et la chaîne (trait plein, contact).

2. $P = 2{,}5 \times 9{,}8 \approx 25\ \mathrm{N}$ ($24{,}5\ \mathrm{N}$). Le lustre est immobile et soumis à deux forces qui se compensent : $T = 25\ \mathrm{N}$, verticale, vers le haut.

3. $\vec{P}$ : flèche de $2{,}5\ \mathrm{cm}$ vers le bas, partant du centre du lustre. $\vec{T}$ : flèche de $2{,}5\ \mathrm{cm}$ vers le haut, partant du point d'attache de la chaîne.

4. Le poids $\vec{P}$, vertical vers le bas, au centre du vase ; la réaction $\vec{R}$ de l'étagère, perpendiculaire à l'étagère donc verticale vers le haut, appliquée au contact, de même longueur que $\vec{P}$.

</details>

### Exercice 7 · ★★★★★

Une sonde spatiale de masse $m$ voyage en ligne droite de la Terre vers la Lune. On ne tient compte que de l'attraction de ces deux astres. Données : $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$ ; $M_L = 7{,}35 \times 10^{22}\ \mathrm{kg}$ ; distance Terre-Lune $D = 3{,}84 \times 10^{8}\ \mathrm{m}$.

1. La sonde est à la distance $x$ du centre de la Terre. Donner les directions et sens de $\vec{F}_{T/s}$ et $\vec{F}_{L/s}$.
2. Montrer qu'au point où ces deux forces ont la même norme, $\dfrac{D - x}{x} = \sqrt{\dfrac{M_L}{M_T}}$.
3. En déduire $x$. Que vaut alors la somme des deux forces ?

<details><summary>Corrigé</summary>

1. Les deux forces sont portées par la droite Terre-Lune. $\vec{F}_{T/s}$ est dirigée vers la Terre, $\vec{F}_{L/s}$ vers la Lune : elles sont de sens opposés.

2. Égalité des normes : $G\,\dfrac{M_T\, m}{x^2} = G\,\dfrac{M_L\, m}{(D - x)^2}$, donc $\dfrac{(D - x)^2}{x^2} = \dfrac{M_L}{M_T}$ et, les distances étant positives, $\dfrac{D - x}{x} = \sqrt{\dfrac{M_L}{M_T}}$.

3. $\sqrt{\dfrac{7{,}35 \times 10^{22}}{5{,}97 \times 10^{24}}} \approx 0{,}111$, d'où $D - x = 0{,}111\,x$ et $x = \dfrac{D}{1 + 0{,}111} \approx 3{,}46 \times 10^{8}\ \mathrm{m}$, soit environ $90\ \%$ du trajet. En ce point, les deux forces sont opposées et de même norme : leur somme est le **vecteur nul**.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Quatre caractéristiques d'une force <details><summary>Réponse</summary>Point d'application, direction, sens, norme</details>
2. Unité de la norme d'une force <details><summary>Réponse</summary>Le newton ($\mathrm{N}$)</details>
3. Le poids est-il une action de contact ? <details><summary>Réponse</summary>Non, c'est une action à distance</details>
4. Énoncé de la troisième loi de Newton <details><summary>Réponse</summary>$\vec{F}_{B/A} = -\vec{F}_{A/B}$ : même direction, même norme, sens opposés</details>
5. Valeur de $G$ <details><summary>Réponse</summary>$6{,}67 \times 10^{-11}\ \mathrm{N\cdot m^2\cdot kg^{-2}}$</details>
6. Si la distance entre deux astres double, la force gravitationnelle… <details><summary>Réponse</summary>est divisée par $4$</details>
7. Si une des masses triple, la force gravitationnelle… <details><summary>Réponse</summary>est multipliée par $3$</details>
8. Que représente $\vec{u}_{AB}$ ? <details><summary>Réponse</summary>Le vecteur unitaire dirigé de $A$ vers $B$</details>
9. Poids d'un objet de $2{,}0\ \mathrm{kg}$ sur Terre <details><summary>Réponse</summary>$P = 2{,}0 \times 9{,}8 \approx 20\ \mathrm{N}$ ($19{,}6\ \mathrm{N}$)</details>
10. Expression de $g$ à la surface d'une planète <details><summary>Réponse</summary>$g = G\,M/R^2$</details>
11. Direction et sens du poids <details><summary>Réponse</summary>Verticale, vers le bas (vers le centre de la planète)</details>
12. Direction de la réaction d'un support sans frottement <details><summary>Réponse</summary>Perpendiculaire au support, vers l'objet</details>
13. Sens de la tension d'un fil <details><summary>Réponse</summary>Le long du fil, dirigée vers le fil</details>
14. Échelle $1\ \mathrm{cm}$ pour $5\ \mathrm{N}$ : longueur de la flèche d'une force de $15\ \mathrm{N}$ ? <details><summary>Réponse</summary>$3{,}0\ \mathrm{cm}$</details>

# Fiches méthodes

## Faire le bilan des forces sur un système

1. Définir le **système** étudié.
2. Tracer le **diagramme objets-interactions** : chaque objet qui agit sur le système, relié par un trait plein (contact) ou pointillé (à distance).
3. Associer une force à chaque interaction : poids, réaction d'un support, tension d'un fil, frottements…
4. Préciser pour chacune son point d'application, sa direction et son sens.

**Exemple d'application.** Une boule de billard immobile : interactions avec la Terre (à distance) et le tapis (contact) ; forces : le poids $\vec{P}$ (vertical, vers le bas) et la réaction $\vec{R}$ du tapis (verticale, vers le haut).

## Calculer une force gravitationnelle ou un poids

1. Convertir les masses en $\mathrm{kg}$ et les distances en $\mathrm{m}$ ; la distance est mesurée **entre les centres**.
2. Appliquer $F = G\,\dfrac{m_A m_B}{d^2}$ (ou $P = m\,g$ à la surface d'une planète).
3. Vérifier l'ordre de grandeur et écrire le résultat avec le bon nombre de chiffres significatifs.
4. Pour le vecteur : direction de la droite joignant les centres, sens vers l'astre attracteur.

**Exemple d'application.** Sur Mars ($M = 6{,}42 \times 10^{23}\ \mathrm{kg}$, $R = 3{,}39 \times 10^{6}\ \mathrm{m}$) : $g = 6{,}67 \times 10^{-11} \times \dfrac{6{,}42 \times 10^{23}}{(3{,}39 \times 10^{6})^2} \approx 3{,}73\ \mathrm{N\cdot kg^{-1}}$ ; un rover de $1025\ \mathrm{kg}$ y pèse environ $3{,}82 \times 10^{3}\ \mathrm{N}$.

## Représenter une force

1. Calculer ou relever la norme de la force.
2. Choisir une échelle adaptée (flèches de quelques centimètres).
3. Placer l'origine au point d'application : centre de l'objet (poids, force à distance) ou point de contact (support, fil).
4. Tracer la flèche selon la direction et le sens, avec la longueur donnée par l'échelle, et la nommer ($\vec{P}$, $\vec{R}$, $\vec{T}$…).

**Exemple d'application.** Tension de $8{,}0\ \mathrm{N}$ d'un fil incliné vers le haut et la gauche, échelle $1\ \mathrm{cm}$ pour $2\ \mathrm{N}$ : flèche de $4{,}0\ \mathrm{cm}$ partant du point d'attache, le long du fil, vers le haut et la gauche.
