# Cours

## 1. Faire un circuit à une boucle

Un **circuit électrique** est une **boucle** faite de composants reliés par des fils.

- Le **générateur** fournit l'énergie électrique : une pile.
- Le **récepteur** l'utilise : une lampe, un moteur.
- L'**interrupteur** ouvre ou ferme le circuit.

Le courant circule seulement si la boucle est **fermée**. Il circule alors partout dans la boucle, du **+** vers le **−** de la pile, à l'extérieur de la pile.

> **Exemple.** Interrupteur **fermé** : la lampe brille. Interrupteur **ouvert** : la boucle est coupée, la lampe s'éteint.

## 2. Dessiner le schéma d'un circuit

Pour que tout le monde se comprenne, on utilise des **symboles normalisés**.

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

On dessine les fils à la règle, en formant un **rectangle**.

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

> **Exemple.** Le grand trait du symbole de la pile est la borne **+**, le petit trait épais est la borne **−**.

## 3. Changer l'ordre des composants

Dans un circuit à une boucle, on peut **échanger la place** des composants : le circuit fonctionne de la même façon.

Le courant ne **s'use pas** : il est le même avant et après la lampe. C'est l'énergie de la pile qui diminue peu à peu.

> **Exemple.** L'interrupteur commande la lampe, qu'il soit placé avant ou après elle.

## 4. Convertisseurs et capteurs

Un **convertisseur** change une forme d'énergie en une autre.

- Le **moteur** : énergie électrique vers énergie cinétique. Si l'on inverse les bornes de la pile, il tourne dans l'**autre sens**.
- L'élément **photovoltaïque** : énergie lumineuse vers énergie électrique. Il peut remplacer la pile.

Un **capteur** réagit à ce qui l'entoure : lumière, température, mouvement.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 195" role="img" aria-label="Circuit à une boucle avec une pile, un capteur de lumière et une lampe" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="205" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="185" y="32" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="216" y="32" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<line x1="50" y1="150" x2="86" y2="150" stroke="currentColor" stroke-width="1.6"/>
<rect x="86" y="137" width="88" height="26" rx="4" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="currentColor" stroke-width="1.6"/>
<text x="130" y="154" text-anchor="middle" fill="currentColor" font-size="12.5">capteur</text>
<line x1="174" y1="150" x2="266" y2="150" stroke="currentColor" stroke-width="1.6"/>
<circle cx="280" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="270.1" y1="140.1" x2="289.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="270.1" y1="159.9" x2="289.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/>
<line x1="294" y1="150" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/>
<line x1="104" y1="112" x2="111.5" y2="125.2" stroke="#f5b301" stroke-width="2.4"/><polygon points="116,133 107.2,127.7 115.9,122.7" fill="#f5b301"/>
<line x1="124" y1="112" x2="131.5" y2="125.2" stroke="#f5b301" stroke-width="2.4"/><polygon points="136,133 127.2,127.7 135.9,122.7" fill="#f5b301"/>
<text x="118" y="104" text-anchor="middle" fill="currentColor" font-size="12">lumière</text>
<text x="280" y="184" text-anchor="middle" fill="currentColor" font-size="12">lampe</text>
</svg>
</div>

> **Exemple.** Une lampe de jardin s'allume la nuit grâce à un capteur de **lumière**.

## 5. La sécurité électrique

Le courant de la maison est **très dangereux** : il peut provoquer des brûlures ou la mort. On fait les expériences **uniquement avec des piles**.

- Ne rien introduire dans une prise.
- Ne pas toucher un appareil électrique avec les mains **mouillées**.
- Ne pas utiliser un fil abîmé.
- Couper le **disjoncteur** avant de changer une ampoule.

Ne jamais relier directement les deux bornes d'une pile par un fil : c'est un **court-circuit**. Le fil et la pile chauffent, cela peut provoquer un incendie.

> **Exemple.** L'eau du robinet et le corps humain laissent passer le courant : on n'utilise pas un sèche-cheveux dans le bain.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Nommer les composants

Donner le rôle de chaque composant : générateur, récepteur ou interrupteur.

1. Une pile.
2. Une lampe.
3. Le bouton d'une lampe de chevet.
4. Un moteur.

<details><summary>Corrigé</summary>

1. Générateur.
2. Récepteur.
3. Interrupteur.
4. Récepteur.

</details>

### Exercice 2 · ★☆☆☆☆ — Brille ou ne brille pas ?

Une pile, une lampe et un interrupteur forment une boucle.

1. L'interrupteur est fermé.
2. L'interrupteur est ouvert.
3. L'interrupteur est fermé, mais un fil est débranché.
4. L'interrupteur est fermé, mais la lampe est grillée.

<details><summary>Corrigé</summary>

1. La lampe brille.
2. Elle ne brille pas.
3. Elle ne brille pas : la boucle est ouverte.
4. Elle ne brille pas.

</details>

### Exercice 3 · ★★☆☆☆ — Échanger les places

Yanis a construit une boucle avec, dans l'ordre : pile, interrupteur, lampe, moteur.

1. Il échange la lampe et le moteur. Le circuit fonctionne-t-il encore ?
2. Il pense que la lampe, placée en premier, « prend tout le courant ». A-t-il raison ?
3. Il ouvre l'interrupteur. Que font la lampe et le moteur ?

<details><summary>Corrigé</summary>

1. Oui, de la même façon.
2. Non : le courant est le même partout dans la boucle, il ne s'use pas.
3. La lampe s'éteint et le moteur s'arrête.

</details>

### Exercice 4 · ★★☆☆☆ — Le ventilateur de poche

Un petit ventilateur contient une pile, un interrupteur et un moteur.

1. Quelle conversion d'énergie réalise le moteur ?
2. On retourne la pile. Que fait l'hélice ?
3. On remplace la pile par un élément photovoltaïque au soleil. Quelle énergie est convertie en énergie électrique ?

<details><summary>Corrigé</summary>

1. Électrique vers cinétique.
2. Elle tourne dans l'autre sens.
3. L'énergie lumineuse.

</details>

### Exercice 5 · ★★★☆☆ — Trouver la panne

La lampe d'un circuit ne brille pas. Emma remplace les composants un par un par des composants neufs.

| Essai | Composant remplacé | La lampe… |
|---|---|---|
| 1 | la pile | ne brille pas |
| 2 | l'interrupteur | ne brille pas |
| 3 | la lampe | brille |

1. Quel composant était en panne ?
2. Pourquoi ne faut-il changer qu'un seul composant à la fois ?
3. Une lampe grillée se comporte-t-elle comme un interrupteur ouvert ou fermé ?

<details><summary>Corrigé</summary>

1. La lampe.
2. Pour savoir exactement lequel était en panne.
3. Comme un interrupteur ouvert : son filament est coupé.

</details>

### Exercice 6 · ★★★★☆ — L'éclairage automatique

Un couloir a une lampe commandée par un capteur de mouvement. La lampe reste allumée $30\ \mathrm{s}$ après chaque passage.

1. À quoi réagit le capteur ?
2. Quel composant remplace-t-il ?
3. On compte $40$ passages séparés dans la journée. Combien de temps la lampe est-elle allumée, en minutes ?
4. Sans capteur, elle resterait allumée $10\ \mathrm{h}$. Combien de minutes d'éclairage évite-t-on ?

<details><summary>Corrigé</summary>

1. Au mouvement d'une personne.
2. L'interrupteur.
3. $40 \times  30 = 1\,200\ \mathrm{s}$, soit $1\,200 \div 60 = 20\ \mathrm{min}$.
4. $10\ \mathrm{h}$, c'est $600\ \mathrm{min}$ : $600 - 20 = 580\ \mathrm{min}$.

</details>

### Exercice 7 · ★★★★★ — L'alarme du coffre

On veut qu'une sonnerie retentisse quand on **ouvre** un coffre. On dispose d'une pile, d'une sonnerie, de fils, d'un capteur de lumière qui laisse passer le courant quand il est éclairé, et d'un interrupteur.

1. Quel composant est le générateur ? le récepteur ?
2. Où placer le capteur : à l'intérieur ou à l'extérieur du coffre ? Pourquoi ?
3. Que se passe-t-il quand on ouvre le coffre en plein jour ?
4. À quoi sert l'interrupteur ajouté dans la boucle ?
5. Quel est le défaut de cette alarme la nuit ? Proposer une amélioration.

<details><summary>Corrigé</summary>

1. La pile est le générateur, la sonnerie est le récepteur.
2. À l'intérieur : il est dans le noir quand le coffre est fermé, et le courant ne passe pas.
3. Le capteur est éclairé, il laisse passer le courant et la sonnerie retentit.
4. À arrêter l'alarme quand le propriétaire ouvre le coffre.
5. Dans le noir, elle ne sonne pas. On peut utiliser un capteur de mouvement ou un contact sur le couvercle.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Composant qui fournit l'énergie électrique <details><summary>Réponse</summary>Le générateur (la pile)</details>
2. Une lampe est un générateur ou un récepteur ? <details><summary>Réponse</summary>Un récepteur</details>
3. Interrupteur ouvert : le courant circule-t-il ? <details><summary>Réponse</summary>Non</details>
4. Sens du courant à l'extérieur de la pile <details><summary>Réponse</summary>Du + vers le −</details>
5. Symbole : un cercle avec une croix <details><summary>Réponse</summary>La lampe</details>
6. Symbole : un cercle avec la lettre M <details><summary>Réponse</summary>Le moteur</details>
7. Le courant s'use-t-il dans la lampe ? <details><summary>Réponse</summary>Non</details>
8. Peut-on échanger la place de deux composants dans une boucle ? <details><summary>Réponse</summary>Oui</details>
9. Que fait un moteur si l'on retourne la pile ? <details><summary>Réponse</summary>Il tourne dans l'autre sens</details>
10. Un élément photovoltaïque convertit l'énergie lumineuse en… <details><summary>Réponse</summary>énergie électrique</details>
11. Capteur d'une lampe de jardin automatique <details><summary>Réponse</summary>Capteur de lumière</details>
12. Relier directement les deux bornes d'une pile <details><summary>Réponse</summary>Un court-circuit</details>
13. Peut-on faire des expériences sur une prise de la maison ? <details><summary>Réponse</summary>Non, jamais</details>

# Fiches méthodes

## Dessiner un schéma de circuit

1. Suivre la boucle avec le doigt et noter les composants **dans l'ordre**.
2. Tracer un **rectangle** au crayon et à la règle.
3. Placer les **symboles** sur les côtés, jamais dans les coins.
4. Vérifier que la boucle est complète, puis indiquer le **+** et le **−**.

**Exemple d'application.** Pile, interrupteur fermé et lampe : la pile en haut, l'interrupteur et la lampe en bas, comme sur le schéma du cours.

## Chercher une panne

1. Vérifier que l'interrupteur est **fermé** et que tous les fils sont **branchés**.
2. Remplacer **un seul** composant par un composant qui marche.
3. Si cela ne change rien, remettre l'ancien et passer au suivant.

**Exemple d'application.** La lampe brille dès que l'on change la pile : la **pile** était usée.

## Travailler en sécurité

1. Utiliser **seulement** des piles.
2. Monter le circuit avec l'interrupteur **ouvert**.
3. Vérifier qu'aucun fil ne relie **directement** les bornes de la pile.
4. Fermer l'interrupteur. Si un fil chauffe, ouvrir **tout de suite**.

**Exemple d'application.** Un fil touche les deux bornes de la pile et devient chaud : c'est un **court-circuit**, on débranche aussitôt.
