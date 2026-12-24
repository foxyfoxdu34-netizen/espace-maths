# Cours

## 1. Le circuit et ses dipôles

Un **circuit électrique** est une suite d'éléments reliés par des fils. Il contient au moins :

- un **générateur**, comme une pile, qui fournit l'énergie électrique ;
- un **récepteur**, comme une lampe ou un moteur, qui la reçoit ;
- des **fils de connexion**.

Un élément qui possède **deux bornes** s'appelle un **dipôle**. Une lampe, une pile, un moteur et un interrupteur sont des dipôles.

> **Exemple.** Les deux bornes d'une lampe à vis sont le **culot** (la partie métallique filetée) et le **plot** (le point métallique au bout).

## 2. Circuit ouvert, circuit fermé

Le courant circule seulement si le circuit forme une **boucle complète** : on dit que le circuit est **fermé**.

- **Interrupteur fermé** : le courant passe, la lampe brille.
- **Interrupteur ouvert** : la boucle est coupée, la lampe est éteinte.

Attention : dans la vie courante, on « ouvre » la lumière. En physique, c'est l'inverse : il faut **fermer** l'interrupteur pour allumer.

> **Exemple.** Si le filament d'une lampe est cassé, le circuit est ouvert, même si l'interrupteur est fermé.

## 3. Schématiser un circuit

Chaque dipôle est représenté par un **symbole normalisé**, le même dans tous les pays.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 540 215" role="img" aria-label="Symboles normalisés : pile, lampe, moteur, interrupteur ouvert, interrupteur fermé, DEL, résistance, fil" style="width:100%;max-width:540px;height:auto" font-family="inherit">
<line x1="26" y1="45" x2="63" y2="45" stroke="currentColor" stroke-width="1.6"/><line x1="73" y1="45" x2="110" y2="45" stroke="currentColor" stroke-width="1.6"/><line x1="63" y1="31" x2="63" y2="59" stroke="currentColor" stroke-width="2"/><line x1="73" y1="38" x2="73" y2="52" stroke="currentColor" stroke-width="4"/><text x="53" y="37" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="84" y="37" text-anchor="middle" fill="currentColor" font-size="13">−</text><text x="68" y="85" text-anchor="middle" fill="currentColor" font-size="11.5">pile</text>
<line x1="161" y1="45" x2="189" y2="45" stroke="currentColor" stroke-width="1.6"/><line x1="217" y1="45" x2="245" y2="45" stroke="currentColor" stroke-width="1.6"/><circle cx="203" cy="45" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="193.1" y1="35.1" x2="212.9" y2="54.9" stroke="currentColor" stroke-width="1.6"/><line x1="193.1" y1="54.9" x2="212.9" y2="35.1" stroke="currentColor" stroke-width="1.6"/><text x="203" y="85" text-anchor="middle" fill="currentColor" font-size="11.5">lampe</text>
<line x1="296" y1="45" x2="324" y2="45" stroke="currentColor" stroke-width="1.6"/><line x1="352" y1="45" x2="380" y2="45" stroke="currentColor" stroke-width="1.6"/><circle cx="338" cy="45" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><text x="338" y="50" text-anchor="middle" fill="currentColor" font-size="14" font-weight="600">M</text><text x="338" y="85" text-anchor="middle" fill="currentColor" font-size="11.5">moteur</text>
<line x1="431" y1="45" x2="458" y2="45" stroke="currentColor" stroke-width="1.6"/><line x1="488" y1="45" x2="515" y2="45" stroke="currentColor" stroke-width="1.6"/><circle cx="458" cy="45" r="2.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><circle cx="488" cy="45" r="2.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="458" y1="45" x2="485" y2="30" stroke="currentColor" stroke-width="1.6"/><text x="473" y="85" text-anchor="middle" fill="currentColor" font-size="11.5">interrupteur ouvert</text>
<line x1="26" y1="150" x2="53" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="83" y1="150" x2="110" y2="150" stroke="currentColor" stroke-width="1.6"/><circle cx="53" cy="150" r="2.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><circle cx="83" cy="150" r="2.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="53" y1="150" x2="83" y2="150" stroke="currentColor" stroke-width="1.6"/><text x="68" y="190" text-anchor="middle" fill="currentColor" font-size="11.5">interrupteur fermé</text>
<line x1="161" y1="150" x2="194" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="212" y1="150" x2="245" y2="150" stroke="currentColor" stroke-width="1.6"/><polygon points="194.0,139.0 194.0,161.0 212.0,150.0" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="212" y1="139" x2="212" y2="161" stroke="currentColor" stroke-width="1.6"/><line x1="202" y1="136" x2="206.2" y2="130.9" stroke="currentColor" stroke-width="1.2"/><polygon points="212,124 210.1,134.1 202.4,127.7" fill="currentColor"/><line x1="212" y1="138" x2="216.2" y2="132.9" stroke="currentColor" stroke-width="1.2"/><polygon points="222,126 220.1,136.1 212.4,129.7" fill="currentColor"/><text x="203" y="190" text-anchor="middle" fill="currentColor" font-size="11.5">DEL (diode)</text>
<line x1="296" y1="150" x2="318" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="358" y1="150" x2="380" y2="150" stroke="currentColor" stroke-width="1.6"/><rect x="318" y="141" width="40" height="18" rx="0" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><text x="338" y="190" text-anchor="middle" fill="currentColor" font-size="11.5">résistance</text>
<line x1="431" y1="150" x2="453" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="493" y1="150" x2="515" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="453" y1="150" x2="493" y2="150" stroke="currentColor" stroke-width="1.6"/><text x="473" y="190" text-anchor="middle" fill="currentColor" font-size="11.5">fil de connexion</text>
</svg>
</div>

Un schéma se trace à la **règle** : les fils sont des traits droits qui forment un **rectangle**.

> **Exemple.** La borne $+$ de la pile est le trait long et fin. La borne $-$ est le trait court et épais.

## 4. Le sens du courant

À l'extérieur du générateur, le courant va de la borne **$+$** vers la borne **$-$**. On l'indique par une **flèche** sur un fil.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 195" role="img" aria-label="Circuit simple : pile, interrupteur fermé et lampe dans une boucle, courant du plus vers le moins" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="205" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="185" y="32" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="216" y="32" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<line x1="50" y1="150" x2="115" y2="150" stroke="currentColor" stroke-width="1.6"/>
<circle cx="115" cy="150" r="2.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><circle cx="145" cy="150" r="2.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="150" x2="145" y2="150" stroke="currentColor" stroke-width="1.6"/>
<line x1="145" y1="150" x2="256" y2="150" stroke="currentColor" stroke-width="1.6"/>
<circle cx="270" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="140.1" x2="279.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="159.9" x2="279.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/>
<line x1="284" y1="150" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/>
<line x1="130" y1="40" x2="104.0" y2="40.0" stroke="var(--accent, #2563eb)" stroke-width="2.4"/><polygon points="95,40 104.0,35.0 104.0,45.0" fill="var(--accent, #2563eb)"/>
<text x="112" y="28" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="12">sens du courant</text>
<text x="130" y="180" text-anchor="middle" fill="currentColor" font-size="12">interrupteur fermé</text>
<text x="270" y="184" text-anchor="middle" fill="currentColor" font-size="12">lampe</text>
</svg>
</div>

- Une **lampe** brille dans les deux sens.
- Un **moteur** change de sens de rotation quand on inverse la pile.
- Une **DEL** ne laisse passer le courant que **dans un sens** : celui de la flèche de son symbole.

> **Exemple.** Une DEL ne s'allume pas. Si on la retourne, elle brille : elle était branchée à l'envers.

## 5. Conducteurs et isolants

- Un **conducteur** laisse passer le courant : les métaux (cuivre, fer, aluminium), le graphite des crayons, l'eau salée.
- Un **isolant** ne le laisse pas passer : le plastique, le verre, le bois sec, l'air.

Le **corps humain** est conducteur, surtout si la peau est mouillée.

**Danger.** On ne touche jamais une prise ou un appareil abîmé, et on n'utilise pas d'appareil électrique avec les mains mouillées. Au collège, on travaille avec des piles, jamais avec les prises.

> **Exemple.** Un fil électrique a une âme en cuivre, conductrice, et une gaine en plastique, isolante.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Générateur ou récepteur ?

Classer : pile, lampe, moteur, batterie de téléphone, DEL, panneau photovoltaïque.

<details><summary>Corrigé</summary>

Générateurs : la pile, la batterie, le panneau photovoltaïque.

Récepteurs : la lampe, le moteur, la DEL.

</details>

### Exercice 2 · ★☆☆☆☆ — Conducteur ou isolant ?

1. Une clé en acier.
2. Une règle en plastique.
3. Une feuille d'aluminium.
4. Un verre à eau vide.
5. Une mine de crayon en graphite.

<details><summary>Corrigé</summary>

1. Conducteur.
2. Isolant.
3. Conducteur.
4. Isolant.
5. Conducteur.

</details>

### Exercice 3 · ★★☆☆☆ — Ouvert ou fermé ?

Un circuit contient une pile, une lampe et un interrupteur. Dire si la lampe brille.

1. L'interrupteur est fermé et la lampe est en bon état.
2. L'interrupteur est ouvert.
3. L'interrupteur est fermé et la lampe est dévissée.

<details><summary>Corrigé</summary>

1. Oui : le circuit est fermé.
2. Non : le circuit est ouvert.
3. Non : la boucle est coupée à l'endroit de la lampe.

</details>

### Exercice 4 · ★★☆☆☆ — Le moteur et la pile

Un moteur branché sur une pile tourne dans le sens des aiguilles d'une montre.

1. On inverse les fils sur la pile. Qu'observe-t-on ?
2. On remplace le moteur par une lampe et on inverse les fils. Qu'observe-t-on ?
3. Que montre l'expérience du moteur sur le courant ?

<details><summary>Corrigé</summary>

1. Le moteur tourne dans l'autre sens.
2. La lampe brille de la même façon.
3. Le courant a un sens, qui dépend du branchement de la pile.

</details>

### Exercice 5 · ★★★☆☆ — Le testeur de matériaux

On veut savoir si un objet est conducteur, avec une pile, une lampe et des fils.

1. Décrire le circuit à réaliser.
2. Avec une pièce de monnaie, la lampe brille. Que peut-on conclure ?
3. Avec une gomme, elle ne brille pas. Que peut-on conclure ?
4. Avec de l'eau du robinet, la lampe ne brille pas, mais une DEL très sensible s'allume faiblement. L'eau du robinet est-elle un isolant parfait ?

<details><summary>Corrigé</summary>

1. Un circuit à une boucle : pile, lampe et un espace où l'on place l'objet à tester.
2. La pièce est conductrice : elle ferme le circuit.
3. La gomme est isolante.
4. Non : elle conduit un peu le courant. C'est pourquoi l'électricité est dangereuse dans la salle de bains.

</details>

### Exercice 6 · ★★★★☆ — La lampe de poche en panne

Une lampe de poche contient une pile, un interrupteur, une lampe et des lames en métal. Elle ne s'allume plus.

1. Citer quatre causes possibles de la panne.
2. On teste la lampe seule sur une pile neuve : elle brille. Quelle cause peut-on éliminer ?
3. On met une pile neuve dans la lampe de poche : elle ne s'allume toujours pas. On remarque une lame couverte de rouille. Expliquer la panne.
4. Comment réparer ?

<details><summary>Corrigé</summary>

1. Pile usée ou mise à l'envers, lampe grillée, interrupteur cassé, mauvais contact.
2. La lampe n'est pas grillée.
3. La rouille empêche le contact entre les métaux : le circuit est ouvert.
4. Gratter la rouille pour retrouver le métal et rétablir le contact.

</details>

### Exercice 7 · ★★★★★ — Le jeu de questions électrique

Un jeu contient une pile, une lampe et deux fils libres. Quand on touche avec un fil la question et avec l'autre la bonne réponse, la lampe s'allume. Derrière la planche, des bandes sont collées entre des clous.

1. En quelle matière doivent être les clous et les bandes ? et la planche ?
2. Pourquoi la lampe s'allume-t-elle pour la bonne réponse ?
3. Pourquoi reste-t-elle éteinte pour une mauvaise réponse ?
4. Deux bandes se touchent par erreur derrière la planche. Quel problème cela pose-t-il ?
5. On remplace la lampe par une DEL. À quoi faut-il faire attention ?

<details><summary>Corrigé</summary>

1. Les clous et les bandes en métal, conducteurs. La planche en bois ou en carton, isolante.
2. La bande relie la question à sa réponse : le circuit est fermé.
3. Aucune bande ne relie les deux clous : le circuit est ouvert.
4. Le courant peut passer d'une bande à l'autre : la lampe s'allume pour des réponses fausses.
5. À son sens de branchement, car elle ne laisse passer le courant que dans un sens. Il faut aussi la protéger avec une résistance.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Élément à deux bornes <details><summary>Réponse</summary>Un dipôle</details>
2. Dipôle qui fournit l'énergie électrique <details><summary>Réponse</summary>Le générateur</details>
3. Une lampe est un générateur ou un récepteur ? <details><summary>Réponse</summary>Un récepteur</details>
4. Le courant circule si le circuit est… <details><summary>Réponse</summary>fermé</details>
5. Interrupteur ouvert : le courant passe-t-il ? <details><summary>Réponse</summary>Non</details>
6. Sens du courant hors du générateur <details><summary>Réponse</summary>De la borne $+$ vers la borne $-$</details>
7. Dipôle qui laisse passer le courant dans un seul sens <details><summary>Réponse</summary>La DEL (diode)</details>
8. On inverse la pile : que fait le moteur ? <details><summary>Réponse</summary>Il tourne dans l'autre sens</details>
9. Le cuivre est… <details><summary>Réponse</summary>conducteur</details>
10. Le plastique est… <details><summary>Réponse</summary>isolant</details>
11. Le corps humain est… <details><summary>Réponse</summary>conducteur</details>
12. Symbole de la lampe <details><summary>Réponse</summary>Un cercle avec une croix</details>
13. Symbole du moteur <details><summary>Réponse</summary>Un cercle avec la lettre M</details>
14. Les deux bornes d'une lampe à vis <details><summary>Réponse</summary>Le culot et le plot</details>

# Fiches méthodes

## Schématiser un circuit simple

1. Faire la liste des dipôles, dans l'ordre, en partant de la borne $+$.
2. Tracer un grand **rectangle** à la règle, au crayon.
3. Placer les **symboles** au milieu des côtés, jamais dans les coins, et gommer le trait à cet endroit.
4. Ajouter une flèche pour le sens du courant, de la borne $+$ vers la borne $-$.

**Exemple d'application.** Pour une pile, un interrupteur et un moteur : la pile en haut, l'interrupteur et le moteur sur le côté du bas.

## Trouver une panne

1. Vérifier que l'interrupteur est **fermé** et que la pile est dans le bon sens.
2. Tester la **pile** avec une lampe qui fonctionne.
3. Tester la **lampe** avec une pile qui fonctionne.
4. Remplacer les fils un par un et resserrer les contacts.

**Exemple d'application.** La pile et la lampe fonctionnent quand on les teste seules. On change un fil et tout s'allume : ce **fil** était coupé.

## Tester si un matériau est conducteur

1. Réaliser un circuit avec une pile et une lampe, et laisser une ouverture.
2. Fermer l'ouverture avec un objet en métal pour vérifier que la lampe brille.
3. Placer le matériau à tester dans l'ouverture.
4. La lampe **brille** : conducteur. Elle **reste éteinte** : isolant.

**Exemple d'application.** Avec un trombone en acier, la lampe brille : l'acier est **conducteur**.
