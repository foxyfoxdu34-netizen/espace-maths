# Cours

## 1. Le circuit en série

Dans un circuit **en série**, les dipôles sont placés les uns à la suite des autres et forment **une seule boucle**.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 195" role="img" aria-label="Circuit en série : une seule boucle avec deux lampes" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="205" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="185" y="32" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="216" y="32" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<line x1="50" y1="150" x2="136" y2="150" stroke="currentColor" stroke-width="1.6"/>
<circle cx="150" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="140.1" y1="140.1" x2="159.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="140.1" y1="159.9" x2="159.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/><text x="150" y="181" text-anchor="middle" fill="currentColor" font-size="13">L₁</text>
<line x1="164" y1="150" x2="256" y2="150" stroke="currentColor" stroke-width="1.6"/>
<circle cx="270" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="140.1" x2="279.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="159.9" x2="279.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/><text x="270" y="181" text-anchor="middle" fill="currentColor" font-size="13">L₂</text>
<line x1="284" y1="150" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/>
</svg>
</div>

- Si une lampe est dévissée ou grillée, **toutes** les lampes s'éteignent : la seule boucle est ouverte.
- Plus on ajoute de lampes, **moins** elles brillent.
- L'**ordre** des dipôles ne change rien.

> **Exemple.** Dans une vieille guirlande en série, une seule lampe grillée éteint toute la guirlande.

## 2. Le circuit en dérivation

Dans un circuit **en dérivation**, il y a **plusieurs boucles** qui passent par le générateur.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 235" role="img" aria-label="Circuit en dérivation : deux boucles, deux nœuds A et B" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="210" stroke="currentColor" stroke-width="1.6"/><line x1="205" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="370" y2="210" stroke="currentColor" stroke-width="1.6"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="185" y="32" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="216" y="32" text-anchor="middle" fill="currentColor" font-size="13">−</text><line x1="50" y1="130" x2="196" y2="130" stroke="currentColor" stroke-width="1.6"/><circle cx="210" cy="130" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="120.1" x2="219.9" y2="139.9" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="139.9" x2="219.9" y2="120.1" stroke="currentColor" stroke-width="1.6"/><line x1="224" y1="130" x2="370" y2="130" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="210" x2="196" y2="210" stroke="currentColor" stroke-width="1.6"/><circle cx="210" cy="210" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="200.1" x2="219.9" y2="219.9" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="219.9" x2="219.9" y2="200.1" stroke="currentColor" stroke-width="1.6"/><line x1="224" y1="210" x2="370" y2="210" stroke="currentColor" stroke-width="1.6"/><text x="240" y="120" text-anchor="middle" fill="currentColor" font-size="13">L₁</text><text x="240" y="200" text-anchor="middle" fill="currentColor" font-size="13">L₂</text><circle cx="50" cy="130" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><circle cx="370" cy="130" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><text x="34" y="134" text-anchor="middle" fill="currentColor" font-size="13">A</text><text x="386" y="134" text-anchor="middle" fill="currentColor" font-size="13">B</text>
</svg>
</div>

- Un point où se rejoignent au moins trois fils s'appelle un **nœud** : A et B sur la figure.
- Si une lampe grille, **les autres continuent** de briller.
- Chaque lampe brille comme si elle était **seule** sur la pile.

> **Exemple.** À la maison, éteindre la lampe de la cuisine n'éteint pas le salon : les appareils sont en dérivation.

## 3. Où placer l'interrupteur ?

- En **série** : un interrupteur commande **tous** les dipôles, quelle que soit sa place.
- En **dérivation** : dans une branche, il commande **seulement** les dipôles de cette branche. À côté du générateur, il commande **tout**.

> **Exemple.** Pour allumer deux lampes séparément, on les branche en dérivation avec un interrupteur dans chaque branche.

## 4. Le court-circuit

Un dipôle est en **court-circuit** quand ses deux bornes sont reliées directement par un fil. Presque tout le courant passe par le fil, et le dipôle ne fonctionne plus.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 195" role="img" aria-label="Lampe L1 court-circuitée par un fil dans un circuit en série : seule L2 brille" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="205" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="185" y="32" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="216" y="32" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<line x1="50" y1="150" x2="136" y2="150" stroke="currentColor" stroke-width="1.6"/>
<circle cx="150" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="140.1" y1="140.1" x2="159.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="140.1" y1="159.9" x2="159.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/><text x="150" y="181" text-anchor="middle" fill="currentColor" font-size="13">L₁</text>
<line x1="164" y1="150" x2="256" y2="150" stroke="currentColor" stroke-width="1.6"/>
<circle cx="270" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="140.1" x2="279.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="159.9" x2="279.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/><text x="270" y="181" text-anchor="middle" fill="currentColor" font-size="13">L₂</text>
<line x1="284" y1="150" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/>
<polyline points="105.0,150.0 105.0,95.0 195.0,95.0 195.0,150.0" fill="none" stroke="#d9480f" stroke-width="2.6"/>
<circle cx="105" cy="150" r="3.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<circle cx="195" cy="150" r="3.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<text x="150" y="86" text-anchor="middle" fill="#d9480f" font-size="12">fil : le courant passe ici</text>
</svg>
</div>

Sur la figure, $L_1$ est éteinte. $L_2$ brille **plus fort**, comme si elle était seule.

**Danger.** Court-circuiter un **générateur** est très dangereux : le fil et la pile chauffent, ils peuvent brûler ou provoquer un **incendie**.

> **Exemple.** Une pile mise dans une poche avec des clés peut être court-circuitée par le métal et devenir brûlante.

## 5. La sécurité à la maison

- Le **disjoncteur** ou le **fusible** coupe le circuit quand le courant est trop fort.
- Brancher trop d'appareils puissants sur une **multiprise** est dangereux : les appareils sont en dérivation et leurs courants s'ajoutent.
- Avant de changer une lampe, on **coupe le courant** au disjoncteur.

> **Exemple.** Un court-circuit dans un grille-pain fait « sauter » le disjoncteur : il a protégé l'installation.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Série ou dérivation ?

Dire si le montage est en série ou en dérivation.

1. Il n'y a qu'une seule boucle.
2. Une lampe grille, l'autre reste allumée.
3. Une lampe grille, l'autre s'éteint.
4. Le circuit possède deux nœuds.

<details><summary>Corrigé</summary>

1. En série.
2. En dérivation.
3. En série.
4. En dérivation.

</details>

### Exercice 2 · ★☆☆☆☆ — Vrai ou faux

1. Dans un circuit en série, l'ordre des lampes change leur éclat.
2. À la maison, les prises sont en dérivation.
3. Un court-circuit aux bornes d'une pile est sans danger.

<details><summary>Corrigé</summary>

1. Faux.
2. Vrai.
3. Faux : la pile et les fils peuvent brûler.

</details>

### Exercice 3 · ★★☆☆☆ — Ajouter une lampe

Une lampe est branchée sur une pile. On ajoute une seconde lampe identique.

1. On l'ajoute en série. Comment brillent les deux lampes, par rapport au début ?
2. On l'ajoute en dérivation. Comment brillent-elles ?
3. Dans quel cas la pile s'use-t-elle le plus vite ?

<details><summary>Corrigé</summary>

1. Elles brillent moins.
2. Elles brillent comme la première lampe au début.
3. En dérivation : la pile alimente deux lampes qui brillent normalement.

</details>

### Exercice 4 · ★★☆☆☆ — Les phares de la voiture

Une voiture a deux phares. Un phare grille : l'autre continue d'éclairer.

1. Les phares sont-ils en série ou en dérivation ?
2. Pourquoi ce choix est-il important pour la sécurité ?
3. Un seul bouton allume les deux phares. Où est placé l'interrupteur ?

<details><summary>Corrigé</summary>

1. En dérivation.
2. Le conducteur garde un phare pour voir et être vu.
3. Dans la partie du circuit commune aux deux phares, du côté de la batterie.

</details>

### Exercice 5 · ★★★☆☆ — Trois lampes et deux interrupteurs

Trois lampes sont en dérivation sur une pile. L'interrupteur $K$ est à côté de la pile. L'interrupteur $K_1$ est dans la branche de $L_1$.

1. $K$ et $K_1$ sont fermés. Quelles lampes brillent ?
2. $K$ est fermé et $K_1$ est ouvert. Quelles lampes brillent ?
3. $K$ est ouvert et $K_1$ est fermé. Quelles lampes brillent ?
4. $K$ et $K_1$ sont fermés, mais $L_2$ est grillée. Quelles lampes brillent ?

<details><summary>Corrigé</summary>

1. $L_1$, $L_2$ et $L_3$.
2. $L_2$ et $L_3$.
3. Aucune : $K$ commande tout le circuit.
4. $L_1$ et $L_3$.

</details>

### Exercice 6 · ★★★★☆ — La couronne lumineuse

Une couronne contient $4$ groupes de lampes en dérivation. Chaque groupe contient $6$ lampes en série.

1. Combien y a-t-il de lampes en tout ?
2. Une lampe grille. Combien de lampes s'éteignent ? Combien restent allumées ?
3. Deux lampes grillent dans deux groupes différents. Combien de lampes restent allumées ?
4. Que se passerait-il au bout d'une seule panne si toutes les lampes étaient en série ?

<details><summary>Corrigé</summary>

1. $4 \times  6 = 24$ lampes.
2. $6$ lampes s'éteignent, il en reste $24 - 6 = 18$.
3. $24 - 2 \times  6 = 12$ lampes.
4. Toute la couronne serait éteinte.

</details>

### Exercice 7 · ★★★★★ — L'alarme du coffre

On veut une alarme qui sonne dès qu'on ouvre **la porte** ou **le tiroir** d'un coffre. On dispose d'une pile, d'une sonnerie et de deux interrupteurs spéciaux, qui se **ferment** quand on ouvre la porte ou le tiroir.

1. Au repos, la porte et le tiroir sont fermés. Dans quel état sont les deux interrupteurs ? La sonnerie doit-elle fonctionner ?
2. On place les deux interrupteurs en série avec la sonnerie. Que se passe-t-il si on ouvre seulement la porte ?
3. On les place en dérivation l'un de l'autre, l'ensemble étant en série avec la sonnerie. Que se passe-t-il si on ouvre seulement la porte ? seulement le tiroir ? les deux ?
4. Quel montage faut-il choisir ?
5. Dans quel cas utiliserait-on plutôt le premier montage ?

<details><summary>Corrigé</summary>

1. Ils sont ouverts. La sonnerie ne doit pas fonctionner.
2. Rien : l'autre interrupteur est encore ouvert, la boucle est coupée.
3. La sonnerie fonctionne dans les trois cas : au moins une branche est fermée.
4. Le second, avec les interrupteurs en dérivation.
5. Quand il faut deux conditions **en même temps** : par exemple une machine qui ne démarre que si l'on appuie sur deux boutons, pour protéger les mains.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Circuit à une seule boucle <details><summary>Réponse</summary>En série</details>
2. Circuit à plusieurs boucles <details><summary>Réponse</summary>En dérivation</details>
3. Point où se rejoignent au moins trois fils <details><summary>Réponse</summary>Un nœud</details>
4. En série, une lampe grille : les autres… <details><summary>Réponse</summary>s'éteignent</details>
5. En dérivation, une lampe grille : les autres… <details><summary>Réponse</summary>restent allumées</details>
6. En série, on ajoute une lampe : l'éclat… <details><summary>Réponse</summary>diminue</details>
7. À la maison, les appareils sont branchés… <details><summary>Réponse</summary>en dérivation</details>
8. Bornes d'un dipôle reliées par un fil <details><summary>Réponse</summary>Court-circuit</details>
9. Risque d'un court-circuit de la pile <details><summary>Réponse</summary>Échauffement, incendie</details>
10. Appareil qui coupe le courant en cas de danger <details><summary>Réponse</summary>Le disjoncteur (ou le fusible)</details>
11. Une lampe court-circuitée… <details><summary>Réponse</summary>s'éteint</details>
12. Interrupteur en série avec deux lampes : combien en commande-t-il ? <details><summary>Réponse</summary>Les deux</details>
13. $5$ lampes en série, une grille : combien restent allumées ? <details><summary>Réponse</summary>Aucune</details>
14. $5$ lampes en dérivation, une grille : combien restent allumées ? <details><summary>Réponse</summary>$4$</details>

# Fiches méthodes

## Reconnaître un circuit en série ou en dérivation

1. Partir de la borne $+$ et suivre les fils avec le doigt jusqu'à la borne $-$.
2. S'il n'y a **qu'un seul chemin**, le circuit est en **série**.
3. S'il y a un **nœud** où l'on peut choisir entre deux chemins, il y a une **dérivation**.
4. Vérifier : dévisser une lampe par la pensée. L'autre est-elle toujours dans une boucle complète ?

**Exemple d'application.** On suit le fil et on arrive à un nœud d'où partent deux branches, avec une lampe dans chacune : les lampes sont **en dérivation**.

## Prévoir quelles lampes brillent

1. Repérer les endroits où le circuit est **coupé** : interrupteur ouvert, lampe grillée.
2. Pour chaque lampe, chercher une **boucle complète** qui passe par la pile et par elle.
3. Boucle complète : elle brille. Sinon, elle est éteinte.
4. Chercher un fil qui relie directement les deux bornes d'une lampe : elle est **court-circuitée**, donc éteinte.

**Exemple d'application.** Deux lampes en dérivation, interrupteur ouvert dans la branche de $L_2$ : $L_1$ brille, $L_2$ est éteinte.

## Monter un circuit en dérivation

1. Réaliser d'abord la boucle avec la pile et la **première** lampe.
2. Vérifier qu'elle brille.
3. Relier les deux bornes de la **seconde** lampe aux deux bornes de la première, avec deux fils.
4. Vérifier qu'aucun fil ne relie directement les deux bornes de la **pile**.

**Exemple d'application.** Les deux lampes brillent autant qu'une seule lampe : le montage en dérivation est réussi.
