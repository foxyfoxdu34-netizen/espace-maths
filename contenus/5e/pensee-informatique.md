# Cours

## 1. Programme et instructions

**Définitions.** Un **algorithme** est une suite d'étapes qui permet d'obtenir un résultat. Un **programme** est un algorithme écrit dans un langage compris par un ordinateur, par exemple un langage par blocs comme Scratch.

Une **instruction** est un ordre donné à l'ordinateur. Dans une **séquence**, les instructions sont exécutées une par une, **de haut en bas**. L'ordre est important.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 50 pas</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 30 pas</div></div></div>

*Le lutin avance de $50$ pas, tourne d'un quart de tour vers la droite, puis avance de $30$ pas.*

## 2. Entrées et sorties

- Une **entrée** est une donnée fournie au programme par l'utilisateur. Le bloc « demander … et attendre » pose une question ; ce que l'utilisateur tape est gardé dans **réponse**.
- Une **sortie** est un résultat donné par le programme : un message, un dessin, un son…

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1d6a86">demander « Quelle est la longueur du côté ? » et attendre</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#6b46a8">dire réponse * 4</div></div></div>

*Entrée : la longueur du côté. Sortie : le périmètre du carré. Si l'on tape $7$, le lutin dit $28$.*

À chaque nouvelle question, **réponse** prend une nouvelle valeur et l'ancienne est perdue.

## 3. Expressions informatiques

Pour calculer, on assemble des blocs d'opérations. On écrit `*` pour la multiplication et `/` pour la division.

| Formule | Expression informatique |
|---|---|
| $4 \times x$ | `4 * réponse` |
| $x + 5$ | `réponse + 5` |
| $3(x + 2)$ | `3 * (réponse + 2)` |
| $\dfrac{x}{2}$ | `réponse / 2` |
| $x^2$ | `réponse * réponse` |

Les parenthèses correspondent à l'**emboîtement** des blocs : le bloc placé à l'intérieur est calculé en premier.

> **Exemple.** Si réponse vaut $5$ : `3 * (réponse + 2)` vaut $3 \times 7 = 21$, mais `(3 * réponse) + 2` vaut $15 + 2 = 17$.

## 4. Répéter avec une boucle

Quand une même suite d'instructions revient plusieurs fois, on utilise une **boucle** : « répéter … fois ». Les instructions placées **à l'intérieur** sont exécutées autant de fois que demandé.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 4 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 60 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div></div></div>

*Ce programme trace un carré de côté $60$ pas.*

**Polygones réguliers.** Pour tracer un polygone régulier à $n$ côtés, on répète $n$ fois et on tourne à chaque fois de $\dfrac{360}{n}$ degrés, car on fait un tour complet.

| Figure | Répéter | Tourner de |
|---|---|---|
| Triangle équilatéral | $3$ fois | $120°$ |
| Carré | $4$ fois | $90°$ |
| Hexagone régulier | $6$ fois | $60°$ |

> **Attention.** Pour un triangle équilatéral, on tourne de $120°$, et non de $60°$ : c'est l'angle dont le lutin change de direction.

Les instructions placées **après** la boucle sont exécutées une seule fois, quand la boucle est terminée.

## 5. Modifier les paramètres d'un programme

Les nombres écrits dans les blocs sont des **paramètres**. En les changeant, on obtient un résultat différent sans réécrire le programme.

> **Exemple.** Dans le programme du carré, remplacer $60$ par $100$ agrandit le carré. Remplacer $4$ par $6$ et $90$ par $60$ trace un hexagone régulier.

**Prévoir avant d'exécuter.** On fait fonctionner le programme « à la main », instruction par instruction, avant de cliquer sur le drapeau vert. Si le résultat n'est pas celui attendu, on cherche l'erreur : on **débogue**.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Suivre un trajet

Le lutin regarde vers la droite. Que fait-il ? Dans quelle direction regarde-t-il à la fin ?

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 40 pas</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 20 pas</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div></div></div>

<details><summary>Corrigé</summary>

Il avance de $40$ pas vers la droite, puis de $20$ pas vers le bas. Il a tourné deux fois d'un quart de tour à droite : il regarde vers la gauche.

</details>

### Exercice 2 · ★☆☆☆☆ — Entrée et sortie

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1d6a86">demander « Combien de places ? » et attendre</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#6b46a8">dire réponse * 9</div></div></div>

1. Quelle est l'entrée ? Quelle est la sortie ?
2. Que dit le lutin si l'on tape $4$ ?
3. À quoi peut servir ce programme ?

<details><summary>Corrigé</summary>

1. Entrée : un nombre de places. Sortie : le résultat de la multiplication par $9$.
2. $36$.
3. À calculer le prix de plusieurs places à $9$ € chacune.

</details>

### Exercice 3 · ★★☆☆☆ — Évaluer des expressions

La réponse de l'utilisateur est $6$. Donner la valeur de chaque expression.

- a) `réponse + 4 * 2`
- b) `(réponse + 4) * 2`
- c) `réponse * réponse - 1`
- d) `(réponse / 2) + 10`

<details><summary>Corrigé</summary>

a) $6 + 8 = 14$ ; b) $10 \times 2 = 20$ ; c) $36 - 1 = 35$ ; d) $3 + 10 = 13$.

</details>

### Exercice 4 · ★★☆☆☆ — Écrire des expressions

Écrire l'expression informatique qui calcule, à partir de **réponse** :

1. le double de la réponse, augmenté de $1$ ;
2. le périmètre d'un triangle équilatéral dont le côté est la réponse ;
3. le volume d'un cube dont l'arête est la réponse ;
4. la moitié de la somme de la réponse et de $8$.

<details><summary>Corrigé</summary>

1. `2 * réponse + 1`.
2. `3 * réponse`.
3. `réponse * réponse * réponse`.
4. `(réponse + 8) / 2`.

</details>

### Exercice 5 · ★★☆☆☆ — Compter les pas

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 10 pas</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 5 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 20 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 5 pas</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 30 pas</div></div></div>

De combien de pas le lutin avance-t-il en tout ?

<details><summary>Corrigé</summary>

Avant la boucle : $10$. Dans la boucle : $5 \times (20 + 5) = 125$. Après : $30$. En tout : $10 + 125 + 30 = 165$ pas.

</details>

### Exercice 6 · ★★★☆☆ — Trouver la figure

1. Quelle figure obtient-on avec « répéter $3$ fois : avancer de $80$ pas, tourner à droite de $120$ degrés » ?
2. Écrire la boucle qui trace un pentagone régulier de côté $50$ pas.
3. Quel est le périmètre de chaque figure, en pas ?

<details><summary>Corrigé</summary>

1. Un triangle équilatéral de côté $80$ pas.
2. Répéter $5$ fois : avancer de $50$ pas, tourner à droite de $72$ degrés ($360 \div 5 = 72$).
3. $3 \times 80 = 240$ pas et $5 \times 50 = 250$ pas.

</details>

### Exercice 7 · ★★★☆☆ — Un rectangle

On veut tracer un rectangle de $100$ pas sur $40$ pas avec une boucle. Compléter :

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter … fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 100 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de … degrés</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de … pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de … degrés</div></div></div>

<details><summary>Corrigé</summary>

Répéter $2$ fois ; tourner de $90$ degrés ; avancer de $40$ pas ; tourner de $90$ degrés. Chaque tour de boucle trace une longueur et une largeur.

</details>

### Exercice 8 · ★★★☆☆ — Chercher l'erreur

Emma veut tracer un carré, mais le lutin trace un seul côté et revient dessus. Voici son programme.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 4 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 50 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 180 degrés</div></div></div>

1. Expliquer ce que fait le lutin.
2. Corriger le programme.

<details><summary>Corrigé</summary>

1. Il avance de $50$ pas, fait demi-tour, revient, fait encore demi-tour, et ainsi de suite.
2. Il faut tourner de $90$ degrés au lieu de $180$.

</details>

### Exercice 9 · ★★★★☆ — Un programme de calcul

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1d6a86">demander « Choisis un nombre » et attendre</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#6b46a8">dire ((réponse + 3) * 2) - 6</div></div></div>

1. Que dit le lutin avec $5$ ? avec $10$ ? avec $0$ ?
2. Quelle conjecture peut-on faire ?
3. Démontrer cette conjecture avec une lettre.
4. Par quelle expression plus courte peut-on remplacer le calcul ?

<details><summary>Corrigé</summary>

1. $10$ ; $20$ ; $0$.
2. Le résultat semble être le double du nombre de départ.
3. Pour un nombre $x$ : $2(x + 3) - 6 = 2x + 6 - 6 = 2x$.
4. `2 * réponse`.

</details>

### Exercice 10 · ★★★★☆ — Une frise

On veut tracer une frise de $6$ marches d'escalier identiques. Chaque marche monte de $20$ pas et avance de $30$ pas. Le lutin regarde vers la droite au départ.

1. Écrire les instructions d'une marche, de sorte que le lutin regarde de nouveau vers la droite à la fin.
2. Écrire le programme de la frise avec une boucle.
3. À quelle hauteur se trouve le lutin à la fin ? À quelle distance horizontale du départ ?

<details><summary>Corrigé</summary>

1. Tourner à gauche de $90$ degrés, avancer de $20$ pas, tourner à droite de $90$ degrés, avancer de $30$ pas.
2. Stylo en position d'écriture, puis répéter $6$ fois ces quatre instructions.
3. Hauteur : $6 \times 20 = 120$ pas. Distance horizontale : $6 \times 30 = 180$ pas.

</details>

### Exercice 11 · ★★★★★ — Des boucles imbriquées

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 6 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 4 fois</div><div style="margin:2px 0 2px 52px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 40 pas</div><div style="margin:2px 0 2px 52px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 60 degrés</div></div></div>

1. Que trace la boucle intérieure ?
2. Que fait le lutin entre deux tours de la boucle extérieure ? Décrire la figure obtenue.
3. Combien de fois l'instruction « avancer de 40 pas » est-elle exécutée ? Quelle distance le lutin parcourt-il ?
4. Modifier le programme pour obtenir une rosace de $10$ carrés régulièrement répartis.

<details><summary>Corrigé</summary>

1. Un carré de côté $40$ pas.
2. Il tourne de $60$ degrés sur place. On obtient une rosace de $6$ carrés autour d'un même point.
3. $6 \times 4 = 24$ fois : $24 \times 40 = 960$ pas.
4. Répéter $10$ fois au lieu de $6$ et tourner de $36$ degrés au lieu de $60$ ($360 \div 10 = 36$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Dans une séquence, les instructions s'exécutent… <details><summary>Réponse</summary>dans l'ordre, de haut en bas</details>
2. Donnée tapée par l'utilisateur : entrée ou sortie ? <details><summary>Réponse</summary>Une entrée</details>
3. Message affiché par le lutin : entrée ou sortie ? <details><summary>Réponse</summary>Une sortie</details>
4. Réponse $8$ : `réponse * 3` <details><summary>Réponse</summary>$24$</details>
5. Réponse $8$ : `réponse / 2 + 1` <details><summary>Réponse</summary>$5$</details>
6. Réponse $4$ : `(réponse + 1) * 2` <details><summary>Réponse</summary>$10$</details>
7. Réponse $4$ : `réponse + 1 * 2` <details><summary>Réponse</summary>$6$</details>
8. Répéter $5$ fois « avancer de 12 pas » : distance ? <details><summary>Réponse</summary>$60$ pas</details>
9. Angle pour tracer un carré <details><summary>Réponse</summary>$90°$</details>
10. Angle pour tracer un triangle équilatéral <details><summary>Réponse</summary>$120°$</details>
11. Angle pour un polygone régulier à $8$ côtés <details><summary>Réponse</summary>$45°$</details>
12. Répéter $4$ fois « tourner de 90 degrés » : angle total ? <details><summary>Réponse</summary>$360°$</details>
13. Symbole de la multiplication en informatique <details><summary>Réponse</summary>`*`</details>
14. Réponse $5$ : `réponse * réponse` <details><summary>Réponse</summary>$25$</details>
15. Une instruction placée après la boucle est exécutée… <details><summary>Réponse</summary>une seule fois</details>

# Fiches méthodes

## Prévoir le résultat d'un programme

1. Lire les instructions de haut en bas, une par une.
2. Noter ce que vaut **réponse**, puis remplacer dans les expressions.
3. Pour une boucle, calculer l'effet d'un tour, puis multiplier par le nombre de tours.

**Exemple.** « Répéter $8$ fois : avancer de $15$ pas » fait avancer de $8 \times 15 = 120$ pas.

## Traduire une formule en expression informatique

1. Remplacer la lettre par **réponse**.
2. Écrire tous les signes : `*` pour $\times$, `/` pour le trait de fraction.
3. Garder les parenthèses, ou emboîter les blocs : ce qui se calcule en premier est à l'intérieur.

**Exemple.** $2(x - 1)$ devient `2 * (réponse - 1)`.

## Tracer un polygone régulier

1. Compter les côtés : c'est le nombre de répétitions.
2. Calculer l'angle : $360$ divisé par le nombre de côtés.
3. Dans la boucle : avancer de la longueur du côté, puis tourner de cet angle.

## Repérer une boucle et corriger un programme

1. Chercher le groupe d'instructions qui se répète : c'est le contenu de la boucle.
2. Compter combien de fois il apparaît.
3. Si le résultat est faux, exécuter à la main le premier tour, puis vérifier le nombre de tours et les paramètres.
