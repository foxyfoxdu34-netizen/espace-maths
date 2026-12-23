# Cours

## 1. Les actions mécaniques

Quand un objet pousse, tire, attire ou retient un autre objet, il exerce sur lui une **action mécanique**. Une action mécanique peut :

- mettre un objet en **mouvement** ou modifier son mouvement ;
- **déformer** un objet ;
- le maintenir **immobile**.

L'objet que l'on étudie s'appelle le **système**.

> **Exemple.** Un tennisman frappe une balle. L'action de la raquette sur la balle la déforme et change son mouvement.

## 2. Actions de contact et actions à distance

- Une **action de contact** nécessite que les deux objets se touchent : main sur une porte, vent sur une voile, sol sur une chaussure.
- Une **action à distance** s'exerce sans contact : action d'un **aimant** sur le fer, action de la **Terre** sur les objets, appelée **pesanteur**.

> **Exemple.** Une pomme accrochée à sa branche subit une action de contact, celle de la branche, et une action à distance, celle de la Terre.

## 3. Interaction et diagramme

Quand un objet A agit sur un objet B, B agit aussi sur A. On dit que A et B sont en **interaction**.

Le **diagramme objet-interaction** montre tous les objets qui agissent sur le système, avec un trait plein pour un contact et des pointillés pour une action à distance.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 440 190" role="img" aria-label="Diagramme objet-interaction d’un livre posé sur une table" style="width:100%;max-width:440px;height:auto" font-family="inherit">
<ellipse cx="220" cy="45" rx="62" ry="26" fill="var(--accent, #2563eb)" fill-opacity=".18" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<text x="220" y="50" text-anchor="middle" fill="currentColor" font-size="14">livre</text>
<ellipse cx="90" cy="145" rx="56" ry="24" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="90" y="150" text-anchor="middle" fill="currentColor" font-size="14">table</text>
<ellipse cx="350" cy="145" rx="56" ry="24" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="350" y="150" text-anchor="middle" fill="currentColor" font-size="14">Terre</text>
<line x1="180" y1="72" x2="128.8" y2="116.1" stroke="currentColor" stroke-width="1.8"/><polygon points="122,122 125.6,112.3 132.1,119.9" fill="currentColor"/>
<line x1="122" y1="122" x2="173.2" y2="77.9" stroke="currentColor" stroke-width="1.8"/><polygon points="180,72 176.4,81.7 169.9,74.1" fill="currentColor"/>
<line x1="268" y1="74" x2="318" y2="120" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 5"/>
<line x1="306" y1="109" x2="311.4" y2="113.9" stroke="currentColor" stroke-width="1.8"/><polygon points="318,120 308.0,117.6 314.7,110.2" fill="currentColor"/>
<line x1="280" y1="85" x2="274.6" y2="80.1" stroke="currentColor" stroke-width="1.8"/><polygon points="268,74 278.0,76.4 271.3,83.8" fill="currentColor"/>
<text x="138" y="92" text-anchor="end" fill="currentColor" font-size="12">contact</text>
<text x="306" y="92" text-anchor="start" fill="currentColor" font-size="12">à distance</text>
</svg>
</div>

> **Exemple.** Un livre posé sur une table est en interaction avec la table (contact) et avec la Terre (à distance).

## 4. Modéliser une action par une force

On modélise une action mécanique par une **force**. Une force a quatre caractéristiques :

- un **point d'application** : l'endroit où l'on considère que l'action s'exerce ;
- une **direction** : verticale, horizontale, oblique ;
- un **sens** : vers le haut, vers la gauche… ;
- une **valeur**, en **newtons** ($\mathrm{N}$), mesurée avec un **dynamomètre**.

On la représente par une **flèche**, qui part du point d'application. Sa longueur dépend de la valeur, selon une **échelle**.

> **Exemple.** Échelle : $1\ \mathrm{cm}$ représente $10\ \mathrm{N}$. Une force de $35\ \mathrm{N}$ est représentée par une flèche de $\dfrac{35}{10} = 3{,}5\ \mathrm{cm}$.

## 5. Objet immobile soumis à deux forces

Un objet immobile soumis à deux forces est en **équilibre** : les deux forces ont la même direction, la même valeur et des sens opposés. Elles **se compensent**.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 235" role="img" aria-label="Lampe suspendue à un fil : le poids vers le bas, la force du fil vers le haut, flèches de même longueur" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="60" y1="20" x2="240" y2="20" stroke="currentColor" stroke-width="3"/>
<line x1="150" y1="20" x2="150" y2="95" stroke="currentColor" stroke-width="1.6"/>
<rect x="125" y="95" width="50" height="40" rx="6" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="currentColor" stroke-width="1.6"/>
<circle cx="150" cy="115" r="2.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<line x1="150" y1="95" x2="150.0" y2="44.0" stroke="var(--accent, #2563eb)" stroke-width="2.4"/><polygon points="150,35 155.0,44.0 145.0,44.0" fill="var(--accent, #2563eb)"/>
<text x="162" y="58" text-anchor="start" fill="var(--accent, #2563eb)" font-size="12.5">force du fil sur la lampe</text>
<line x1="150" y1="115" x2="150.0" y2="166.0" stroke="#d9480f" stroke-width="2.4"/><polygon points="150,175 145.0,166.0 155.0,166.0" fill="#d9480f"/>
<text x="162" y="166" text-anchor="start" fill="#d9480f" font-size="12.5">poids de la lampe</text>
<line x1="70" y1="212" x2="121.0" y2="212.0" stroke="currentColor" stroke-width="2"/><polygon points="130,212 121.0,217.0 121.0,207.0" fill="currentColor"/>
<text x="142" y="216" text-anchor="start" fill="currentColor" font-size="11.5">échelle : cette longueur représente 6 N</text>
</svg>
</div>

> **Exemple.** Sur la figure, la lampe a un poids de $6\ \mathrm{N}$. Elle est immobile : le fil exerce sur elle une force verticale, vers le haut, de $6\ \mathrm{N}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Contact ou à distance ?

1. Un pied frappe un ballon.
2. Un aimant attire un clou placé à $2\ \mathrm{cm}$.
3. L'eau pousse un bateau vers le haut.
4. La Terre attire la Lune.

<details><summary>Corrigé</summary>

1. Contact. 2. À distance. 3. Contact. 4. À distance.

</details>

### Exercice 2 · ★☆☆☆☆ — Quel est l'effet ?

Donner l'effet de chaque action : mise en mouvement, modification du mouvement, déformation ou maintien immobile.

1. On écrase une canette.
2. On freine un vélo.
3. Un clou retient un tableau.
4. On pousse un chariot à l'arrêt.

<details><summary>Corrigé</summary>

1. Déformation.
2. Modification du mouvement.
3. Maintien immobile.
4. Mise en mouvement.

</details>

### Exercice 3 · ★★☆☆☆ — Lire une force

Une force est représentée par une flèche horizontale de $3\ \mathrm{cm}$, dirigée vers la gauche. Échelle : $1\ \mathrm{cm}$ pour $20\ \mathrm{N}$.

1. Donner sa direction et son sens.
2. Calculer sa valeur.
3. Quelle serait la longueur de la flèche pour une force de $50\ \mathrm{N}$ ?

<details><summary>Corrigé</summary>

1. Direction horizontale, sens vers la gauche.
2. $3 \times  20 = 60\ \mathrm{N}$.
3. $\dfrac{50}{20} = 2{,}5\ \mathrm{cm}$.

</details>

### Exercice 4 · ★★☆☆☆ — Le parachutiste

Un parachutiste descend, parachute ouvert. Le système étudié est l'ensemble formé par le parachutiste et son parachute.

1. Quels objets agissent sur ce système ?
2. Préciser le type de chaque action.
3. Décrire son diagramme objet-interaction.

<details><summary>Corrigé</summary>

1. L'air et la Terre.
2. Air : action de contact. Terre : action à distance.
3. Au centre, la bulle du système ; un trait plein vers la bulle « air », des pointillés vers la bulle « Terre ».

</details>

### Exercice 5 · ★★★☆☆ — Une valise tenue à la main

Une valise a un poids de $150\ \mathrm{N}$. Un voyageur la tient, immobile.

1. Quelles sont les deux forces qui s'exercent sur la valise ?
2. Donner les quatre caractéristiques de la force exercée par la main.
3. Quelle est la longueur de chaque flèche avec l'échelle $1\ \mathrm{cm}$ pour $50\ \mathrm{N}$ ?

<details><summary>Corrigé</summary>

1. Le poids (action de la Terre) et la force exercée par la main.
2. Point d'application : la poignée. Direction : verticale. Sens : vers le haut. Valeur : $150\ \mathrm{N}$, car la valise est immobile.
3. $\dfrac{150}{50} = 3\ \mathrm{cm}$.

</details>

### Exercice 6 · ★★★★☆ — Un tir à la corde

Deux équipes tirent sur une corde horizontale. L'équipe A tire vers la gauche avec une force de $1\,200\ \mathrm{N}$, l'équipe B vers la droite. On ne tient compte que de ces deux forces.

1. La corde reste immobile. Quelle est la valeur de la force exercée par l'équipe B ?
2. L'équipe B tire maintenant avec une force de $1\,500\ \mathrm{N}$. Que se passe-t-il ?
3. Représenter ces forces dans le second cas : longueurs des flèches avec l'échelle $1\ \mathrm{cm}$ pour $300\ \mathrm{N}$.
4. L'équipe A tire sur la corde. Que fait la corde sur l'équipe A ?

<details><summary>Corrigé</summary>

1. $1\,200\ \mathrm{N}$, vers la droite : les forces se compensent.
2. Les forces ne se compensent plus : la corde part vers la droite.
3. Équipe A : $\dfrac{1200}{300} = 4\ \mathrm{cm}$, vers la gauche. Équipe B : $\dfrac{1500}{300} = 5\ \mathrm{cm}$, vers la droite.
4. La corde tire l'équipe A vers la droite : elles sont en interaction.

</details>

### Exercice 7 · ★★★★★ — L'aimant et la balance

On pose sur une balance un aimant de poids $2{,}0\ \mathrm{N}$. On approche au-dessus de lui un gros clou en fer, fixé à un support, sans le toucher. La balance, graduée en newtons, indique alors $1{,}4\ \mathrm{N}$.

1. Quels objets agissent sur l'aimant ? Préciser le type d'action.
2. Le clou attire l'aimant vers le haut. Calculer la valeur de cette force, sachant que l'aimant reste immobile.
3. L'aimant agit-il sur le clou ? Dans quel sens ?
4. On rapproche encore le clou. Comment évolue l'indication de la balance ?
5. Que se passe-t-il lorsque la force exercée par le clou dépasse $2{,}0\ \mathrm{N}$ ?

<details><summary>Corrigé</summary>

1. La Terre (à distance), le clou (à distance) et le plateau de la balance (contact).
2. L'aimant est immobile : la force du plateau et celle du clou, vers le haut, compensent ensemble le poids. $2{,}0 - 1{,}4 = 0{,}6\ \mathrm{N}$.
3. Oui : c'est une interaction. L'aimant attire le clou vers le bas.
4. L'attraction devient plus forte, donc l'indication diminue.
5. L'aimant se soulève et vient se coller au clou.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de force <details><summary>Réponse</summary>Le newton, $\mathrm{N}$</details>
2. Instrument de mesure d'une force <details><summary>Réponse</summary>Le dynamomètre</details>
3. Les quatre caractéristiques d'une force <details><summary>Réponse</summary>Point d'application, direction, sens, valeur</details>
4. Action d'un aimant : contact ou à distance ? <details><summary>Réponse</summary>À distance</details>
5. Action du vent sur une voile : contact ou à distance ? <details><summary>Réponse</summary>Contact</details>
6. La pesanteur est l'action… <details><summary>Réponse</summary>de la Terre sur les objets</details>
7. A agit sur B, donc B… <details><summary>Réponse</summary>agit aussi sur A</details>
8. Trait d'une action de contact dans le diagramme <details><summary>Réponse</summary>Trait plein</details>
9. Trait d'une action à distance dans le diagramme <details><summary>Réponse</summary>Pointillés</details>
10. $1\ \mathrm{cm}$ pour $5\ \mathrm{N}$ : flèche pour $15\ \mathrm{N}$ ? <details><summary>Réponse</summary>$\dfrac{15}{5} = 3\ \mathrm{cm}$</details>
11. $1\ \mathrm{cm}$ pour $50\ \mathrm{N}$, flèche de $4\ \mathrm{cm}$ : valeur ? <details><summary>Réponse</summary>$4 \times  50 = 200\ \mathrm{N}$</details>
12. « Vers la droite » : direction ou sens ? <details><summary>Réponse</summary>Sens</details>
13. « Horizontale » : direction ou sens ? <details><summary>Réponse</summary>Direction</details>
14. Objet immobile soumis à deux forces : l'une vaut $8\ \mathrm{N}$, l'autre… <details><summary>Réponse</summary>vaut aussi $8\ \mathrm{N}$</details>

# Fiches méthodes

## Faire l'inventaire des actions sur un objet

1. Choisir le système et le nommer.
2. Chercher tout ce qui le **touche** : support, fil, main, eau, air. Ce sont les actions de contact.
3. Ajouter les actions **à distance** : toujours celle de la Terre, et celle d'un aimant s'il y en a un.
4. Placer ces objets autour du système dans un diagramme : trait plein ou pointillés.

**Exemple d'application.** Un poisson immobile dans l'eau : contact avec l'eau, action à distance de la Terre.

## Représenter une force par une flèche

1. Placer le point d'application.
2. Repérer la direction et le sens.
3. Calculer la longueur : valeur de la force divisée par la valeur que représente $1\ \mathrm{cm}$.
4. Tracer la flèche et écrire le nom de la force à côté.

**Exemple d'application.** Force de $80\ \mathrm{N}$, échelle $1\ \mathrm{cm}$ pour $20\ \mathrm{N}$ : la flèche mesure $\dfrac{80}{20} = 4\ \mathrm{cm}$.

## Utiliser l'équilibre de deux forces

1. Vérifier que l'objet est immobile et soumis à deux forces seulement.
2. Écrire que les forces ont la même direction, la même valeur et des sens opposés.
3. En déduire la force inconnue.

**Exemple d'application.** Un pot de fleurs de poids $25\ \mathrm{N}$ est posé sur un muret. Le muret exerce sur lui une force verticale, vers le haut, de $25\ \mathrm{N}$.
