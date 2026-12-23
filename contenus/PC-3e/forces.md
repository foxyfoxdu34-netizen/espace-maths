# Cours

## 1. Actions mécaniques

Une **action mécanique** est exercée par un objet (l'**acteur**) sur un autre objet (le **receveur**). Elle peut avoir plusieurs effets :

- mettre un objet en mouvement ;
- modifier son mouvement (sa vitesse ou sa trajectoire) ;
- le déformer ;
- le maintenir en équilibre.

Avant toute étude, on choisit le **système** : l'objet que l'on étudie et qui reçoit les actions.

> **Exemple.** Un joueur frappe un ballon. Système étudié : le ballon. Acteur : le pied. L'action met le ballon en mouvement et le déforme légèrement.

## 2. Action de contact et action à distance

- Une **action de contact** n'existe que si l'acteur et le receveur se touchent. Elle est **localisée** (le doigt sur un bouton) ou **répartie** sur une surface (le vent sur une voile).
- Une **action à distance** s'exerce sans contact : action de la Terre sur les objets (la **pesanteur**), action d'un aimant sur du fer (**magnétique**), action entre objets électrisés (**électrique**).

> **Exemple.** Une skieuse subit une action à distance, celle de la Terre, et deux actions de contact : celle de la neige et celle de l'air.

## 3. Le diagramme objet-interaction

Le **diagramme objet-interaction** recense toutes les actions subies par un système :

1. on écrit le système au centre, dans une bulle ;
2. on écrit autour les objets qui interagissent avec lui ;
3. on relie chaque objet au système par une double flèche : en **trait plein** pour une action de contact, en **pointillés** pour une action à distance.

> **Exemple.** Livre posé sur une table. Autour de la bulle « livre » : la bulle « table », reliée par un trait plein, et la bulle « Terre », reliée par des pointillés.

## 4. Modéliser une action par une force

On modélise une action mécanique par une **force**, qui a quatre caractéristiques :

- un **point d'application** : le point de contact, ou le centre de gravité de l'objet pour une action à distance ;
- une **direction** : verticale, horizontale, oblique… ;
- un **sens** : vers le haut, vers la gauche… ;
- une **valeur**, exprimée en **newtons** ($\mathrm{N}$) et mesurée avec un **dynamomètre**.

On note $F_{A/B}$ la valeur de la force exercée **par** $A$ **sur** $B$. On représente une force par une **flèche** : elle part du point d'application, elle a la direction et le sens de la force, et sa longueur est proportionnelle à la valeur selon une **échelle**.

> **Exemple.** Avec l'échelle $1\ \mathrm{cm}$ pour $20\ \mathrm{N}$, une force horizontale de $60\ \mathrm{N}$ vers la droite se représente par une flèche horizontale de $\dfrac{60}{20} = 3\ \mathrm{cm}$, orientée vers la droite.

## 5. Interaction entre deux objets

Quand un objet $A$ exerce une force sur un objet $B$, alors $B$ exerce aussi une force sur $A$ : on parle d'**interaction**. Ces deux forces ont :

- la même direction ;
- la même valeur : $F_{A/B} = F_{B/A}$ ;
- des sens **opposés**.

Elles ne s'appliquent pas au même objet : l'une agit sur $B$, l'autre sur $A$.

> **Exemple.** Un nageur pousse le mur du bassin avec ses pieds. Le mur le pousse en retour avec une force de même valeur et de sens opposé : c'est elle qui propulse le nageur.

## 6. Objet en équilibre

Un objet immobile soumis à **deux forces** est en équilibre si ces deux forces **se compensent** : elles ont la même direction, la même valeur et des sens opposés.

Attention : ici les deux forces s'appliquent au **même** objet, contrairement aux deux forces d'une interaction.

> **Exemple.** Une lampe de poids $15\ \mathrm{N}$ est suspendue, immobile, à un fil. Le fil exerce sur elle une force verticale, vers le haut, de valeur $15\ \mathrm{N}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Contact ou à distance ?

Pour chaque action, dire s'il s'agit d'une action de contact ou à distance.

1. Le vent pousse un voilier.
2. Un aimant attire un trombone placé à $1\ \mathrm{cm}$.
3. La Terre attire une pomme.
4. Une main serre une balle.
5. Le Soleil attire la Terre.

<details><summary>Corrigé</summary>

1. Contact. 2. À distance. 3. À distance. 4. Contact. 5. À distance.

</details>

### Exercice 2 · ★☆☆☆☆ — Les effets d'une action

Quel est l'effet principal de chaque action ? (mise en mouvement, modification du mouvement, déformation, maintien en équilibre)

1. Un gardien de but dévie le ballon.
2. On appuie sur de la pâte à modeler.
3. Un crochet soutient un cadre.
4. On donne un coup de pied dans un ballon arrêté.

<details><summary>Corrigé</summary>

1. Modification du mouvement.
2. Déformation.
3. Maintien en équilibre.
4. Mise en mouvement.

</details>

### Exercice 3 · ★★☆☆☆ — Lire une flèche

Une force est représentée par une flèche verticale de $4{,}5\ \mathrm{cm}$, orientée vers le bas. L'échelle est $1\ \mathrm{cm}$ pour $10\ \mathrm{N}$.

1. Donner la direction et le sens de la force.
2. Calculer sa valeur.
3. Quelle longueur aurait la flèche d'une force de $25\ \mathrm{N}$ ?

<details><summary>Corrigé</summary>

1. Direction : verticale. Sens : vers le bas.
2. $4{,}5 \times  10 = 45\ \mathrm{N}$.
3. $\dfrac{25}{10} = 2{,}5\ \mathrm{cm}$.

</details>

### Exercice 4 · ★★★☆☆ — Le cerf-volant

Un enfant immobile tient la ficelle d'un cerf-volant en plein vol.

1. Le système étudié est le cerf-volant. Quels objets agissent sur lui ?
2. Préciser pour chacun s'il s'agit d'une action de contact ou à distance.
3. Décrire le diagramme objet-interaction du cerf-volant.
4. L'enfant figure-t-il dans ce diagramme ?

<details><summary>Corrigé</summary>

1. L'air (le vent), la ficelle et la Terre.
2. Air : contact, répartie. Ficelle : contact, localisée. Terre : à distance.
3. Au centre, la bulle « cerf-volant » ; elle est reliée par des traits pleins aux bulles « air » et « ficelle » et par des pointillés à la bulle « Terre ».
4. Non : l'enfant ne touche pas le cerf-volant. Il agit sur la ficelle, et c'est la ficelle qui agit sur le cerf-volant.

</details>

### Exercice 5 · ★★★☆☆ — Un tableau accroché au mur

Un tableau de poids $24\ \mathrm{N}$ est suspendu à un câble vertical, immobile.

1. Quelles sont les deux forces qui s'exercent sur le tableau ?
2. Donner les quatre caractéristiques de la force exercée par le câble.
3. Représenter ces deux forces avec l'échelle $1\ \mathrm{cm}$ pour $8\ \mathrm{N}$ : quelle est la longueur des flèches ?

<details><summary>Corrigé</summary>

1. Son poids (action de la Terre) et la force exercée par le câble.
2. Le tableau est en équilibre, les forces se compensent : point d'application au point d'attache ; direction verticale ; sens vers le haut ; valeur $24\ \mathrm{N}$.
3. $\dfrac{24}{8} = 3\ \mathrm{cm}$ pour chacune : l'une vers le bas depuis le centre de gravité, l'autre vers le haut depuis le point d'attache.

</details>

### Exercice 6 · ★★★★☆ — Étalonner un ressort

On suspend des objets à un ressort et on mesure son allongement.

| Force ($\mathrm{N}$) | $0$ | $1$ | $2$ | $3$ | $5$ |
|---|---|---|---|---|---|
| Allongement ($\mathrm{cm}$) | $0$ | $2{,}4$ | $4{,}8$ | $7{,}2$ | $12$ |

1. L'allongement est-il proportionnel à la force ? Justifier.
2. Quel allongement obtient-on avec une force de $4\ \mathrm{N}$ ?
3. On suspend une trousse : le ressort s'allonge de $8{,}4\ \mathrm{cm}$. Quelle est la valeur de la force exercée ?
4. Quel instrument de mesure fonctionne sur ce principe ?

<details><summary>Corrigé</summary>

1. Oui : $\dfrac{2{,}4}{1} = \dfrac{4{,}8}{2} = \dfrac{7{,}2}{3} = \dfrac{12}{5} = 2{,}4\ \mathrm{cm}$ par newton.
2. $4 \times  2{,}4 = 9{,}6\ \mathrm{cm}$.
3. $\dfrac{8{,}4}{2{,}4} = 3{,}5\ \mathrm{N}$.
4. Le **dynamomètre**.

</details>

### Exercice 7 · ★★★★★ — Le décollage d'une fusée

Une fusée éjecte des gaz à très grande vitesse vers le bas. Au décollage, son poids est de $7{,}6 \times 10^{6}\ \mathrm{N}$ et la force exercée par les gaz sur la fusée a une valeur de $1{,}1 \times 10^{7}\ \mathrm{N}$. On néglige l'action de l'air.

1. Faire l'inventaire des actions qui s'exercent sur la fusée juste après le décollage. Préciser leur nature.
2. La fusée pousse les gaz vers le bas. Expliquer, avec la notion d'interaction, pourquoi elle monte.
3. Quelle est la valeur de la force exercée par la fusée sur les gaz ?
4. Représenter les deux forces qui s'exercent sur la fusée avec l'échelle $1\ \mathrm{cm}$ pour $2 \times 10^{6}\ \mathrm{N}$ : calculer les longueurs des flèches.
5. Les deux forces se compensent-elles ? Que peut-on en déduire ?
6. Pourquoi un moteur-fusée fonctionne-t-il dans l'espace, alors qu'une hélice d'avion n'y est d'aucune utilité ?

<details><summary>Corrigé</summary>

1. Action de la Terre (le poids) : à distance, vers le bas. Action des gaz éjectés : de contact, vers le haut.
2. La fusée exerce une force vers le bas sur les gaz ; les gaz exercent en retour sur la fusée une force de même valeur, vers le **haut**.
3. La même valeur : $1{,}1 \times 10^{7}\ \mathrm{N}$.
4. Poids : $\dfrac{7{,}6 \times 10^{6}}{2 \times 10^{6}} = 3{,}8\ \mathrm{cm}$, vers le bas. Poussée : $\dfrac{1{,}1 \times 10^{7}}{2 \times 10^{6}} = 5{,}5\ \mathrm{cm}$, vers le haut.
5. Non, la poussée est plus grande que le poids : la fusée n'est pas en équilibre, elle est **accélérée vers le haut**.
6. L'hélice a besoin d'air à repousser. La fusée emporte avec elle les gaz qu'elle repousse : elle n'a pas besoin d'air extérieur.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Les quatre caractéristiques d'une force <details><summary>Réponse</summary>Point d'application, direction, sens, valeur</details>
2. Unité de la valeur d'une force <details><summary>Réponse</summary>Le newton, $\mathrm{N}$</details>
3. Instrument qui mesure une force <details><summary>Réponse</summary>Le dynamomètre</details>
4. L'action d'un aimant est… <details><summary>Réponse</summary>une action à distance</details>
5. L'action d'une corde est… <details><summary>Réponse</summary>une action de contact</details>
6. Trait utilisé dans le diagramme pour une action à distance <details><summary>Réponse</summary>Des pointillés</details>
7. Que signifie $F_{A/B}$ ? <details><summary>Réponse</summary>La valeur de la force exercée par $A$ sur $B$</details>
8. $F_{A/B} = 12\ \mathrm{N}$. Que vaut $F_{B/A}$ ? <details><summary>Réponse</summary>$12\ \mathrm{N}$</details>
9. Échelle $1\ \mathrm{cm}$ pour $5\ \mathrm{N}$ : flèche pour $20\ \mathrm{N}$ ? <details><summary>Réponse</summary>$\dfrac{20}{5} = 4\ \mathrm{cm}$</details>
10. Échelle $1\ \mathrm{cm}$ pour $100\ \mathrm{N}$, flèche de $2{,}5\ \mathrm{cm}$ : valeur ? <details><summary>Réponse</summary>$2{,}5 \times  100 = 250\ \mathrm{N}$</details>
11. Objet immobile soumis à deux forces : que peut-on dire d'elles ? <details><summary>Réponse</summary>Elles se compensent</details>
12. Action de l'air sur un parachute : localisée ou répartie ? <details><summary>Réponse</summary>Répartie</details>
13. Vertical : direction ou sens ? <details><summary>Réponse</summary>Direction</details>
14. Vers le bas : direction ou sens ? <details><summary>Réponse</summary>Sens</details>

# Fiches méthodes

## Construire un diagramme objet-interaction

1. Choisir le système et l'écrire au centre.
2. Chercher les objets **en contact** avec lui : support, fil, main, air, eau… Les relier par des traits pleins.
3. Ajouter les objets qui agissent **à distance** : la Terre, toujours, et parfois un aimant. Les relier par des pointillés.
4. Vérifier que l'on n'a pas ajouté un objet qui n'agit pas directement sur le système.

**Exemple d'application.** Une boule de pétanque posée au sol : trait plein vers « sol », pointillés vers « Terre » (l'action de l'air est négligeable).

## Représenter une force par une flèche

1. Placer le **point d'application** : point de contact, ou centre de gravité pour le poids.
2. Tracer la **direction** de la force en pointillés légers.
3. Calculer la **longueur** de la flèche : valeur de la force divisée par la valeur représentée par $1\ \mathrm{cm}$.
4. Tracer la flèche dans le bon **sens** et la nommer.

**Exemple d'application.** Force de $350\ \mathrm{N}$, échelle $1\ \mathrm{cm}$ pour $100\ \mathrm{N}$ : flèche de $\dfrac{350}{100} = 3{,}5\ \mathrm{cm}$.

## Étudier un équilibre

1. Définir le système et vérifier qu'il est **immobile**.
2. Faire l'inventaire des forces qu'il subit.
3. S'il y en a deux, écrire qu'elles se compensent : même direction, même valeur, sens opposés.
4. En déduire les caractéristiques de la force inconnue à partir de la force connue.

**Exemple d'application.** Un vase de poids $12\ \mathrm{N}$ posé sur une étagère : l'étagère exerce sur lui une force verticale, vers le haut, de $12\ \mathrm{N}$.
