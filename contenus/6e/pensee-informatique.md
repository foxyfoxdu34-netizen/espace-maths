# Cours

## 1. Instructions et séquences

Une **instruction** est un ordre simple et précis : « avancer d'un carreau », « tourner à droite », « ajouter $3$ ».

Une **séquence** est une suite d'instructions exécutées **dans l'ordre**, l'une après l'autre. Si on change l'ordre, le résultat peut changer.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 50 pas</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 30 pas</div></div></div>

*Ce programme est écrit avec des blocs, comme dans le logiciel Scratch. Les blocs s'exécutent de haut en bas. Le lutin regarde vers la droite au départ : il avance de $50$ pas, tourne d'un quart de tour, puis avance de $30$ pas vers le bas.*

Une machine ne devine rien : elle exécute exactement ce qui est écrit.

## 2. Programmes de calcul : entrée et sortie

Un **programme de calcul** transforme un nombre en un autre. Le nombre choisi au départ est l'**entrée**. Le résultat est la **sortie**.

> **Exemple.**
>
> 1. Choisir un nombre.
> 2. Lui ajouter $2$.
> 3. Multiplier le résultat par $4$.
> 4. Écrire le nombre obtenu.
>
> Entrée $5$ : $5 + 2 = 7$, puis $7 \times 4 = 28$. Sortie : $28$.

L'ordre est important : si l'on multiplie par $4$ avant d'ajouter $2$, l'entrée $5$ donne $5 \times 4 + 2 = 22$.

## 3. Se déplacer sur un quadrillage

On peut coder un chemin de deux façons.

- **Déplacements absolus** : → ← ↑ ↓. Les directions sont celles de la feuille.
- **Déplacements relatifs** : « avancer », « tourner à droite », « tourner à gauche ». Les directions dépendent de l'orientation du robot.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 272 202" width="272" height="202" role="img" aria-label="Chemin du point D au point A sur un quadrillage" style="max-width:100%;min-width:272px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="14" y1="188" x2="14" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="48" y1="188" x2="48" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="82" y1="188" x2="82" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="116" y1="188" x2="116" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="150" y1="188" x2="150" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="184" y1="188" x2="184" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="218" y1="188" x2="218" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="252" y1="188" x2="252" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="188" x2="252" y2="188" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="154" x2="252" y2="154" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="120" x2="252" y2="120" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="86" x2="252" y2="86" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="52" x2="252" y2="52" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="18" x2="252" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="48" y1="154" x2="144" y2="154" stroke="#b3261e" stroke-width="2.4" /><polygon points="150,154 140,149.5 140,158.5" fill="#b3261e"/><line x1="150" y1="154" x2="150" y2="92" stroke="#b3261e" stroke-width="2.4" /><polygon points="150,86 145.5,96 154.5,96" fill="#b3261e"/><line x1="150" y1="86" x2="178" y2="86" stroke="#b3261e" stroke-width="2.4" /><polygon points="184,86 174,81.5 174,90.5" fill="#b3261e"/><circle cx="48" cy="154" r="3.4" fill="#1e2333"/><text x="54" y="148" fill="#1e2333" text-anchor="start" font-weight="bold">D</text><circle cx="184" cy="86" r="3.4" fill="#1e2333"/><text x="190" y="80" fill="#1e2333" text-anchor="start" font-weight="bold">A</text></svg></div>

*Codage absolu, de $D$ à $A$ : → → → ↑ ↑ →.*

*Codage relatif, si le robot regarde vers la droite au départ : avancer de $3$, tourner à gauche, avancer de $2$, tourner à droite, avancer de $1$.*

> **Attention.** « Tourner à droite » fait pivoter le robot sur place : il ne change pas de case.

## 4. Répéter

Quand une même suite d'instructions revient plusieurs fois, on utilise une **répétition** au lieu de tout réécrire.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 4 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 60 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div></div></div>

*Les deux blocs décalés sont à l'intérieur de la répétition : ils sont exécutés $4$ fois. Le lutin trace un carré de $60$ pas de côté.*

> **Exemple.** Le chemin → ↑ → ↑ → ↑ s'écrit plus simplement : répéter $3$ fois (→ ↑).

## 5. Suites évolutives

Une **suite évolutive** est une liste de nombres fabriquée en répétant une même règle.

- $5$ ; $8$ ; $11$ ; $14$ ; … Règle : ajouter $3$.
- $3$ ; $6$ ; $12$ ; $24$ ; … Règle : multiplier par $2$.
- $1$ ; $2$ ; $6$ ; $7$ ; $11$ ; $12$ ; $16$ ; … Règle : ajouter $1$, puis ajouter $4$, et recommencer.

**Avec un tableur.** On écrit $5$ dans la cellule A1 et la formule `=A1+3` dans la cellule A2. En recopiant la formule vers le bas, on obtient toute la suite.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Exécuter un programme de calcul

Voici un programme : choisir un nombre, le multiplier par $3$, soustraire $4$, écrire le résultat.

1. Quelle est la sortie si l'entrée est $7$ ?
2. Quelle est la sortie si l'entrée est $2{,}5$ ?

<details><summary>Corrigé</summary>

1. $7 \times 3 = 21$, puis $21 - 4 = 17$.
2. $2{,}5 \times 3 = 7{,}5$, puis $7{,}5 - 4 = 3{,}5$.

</details>

### Exercice 2 · ★☆☆☆☆ — Suivre des flèches

Un robot part de la case C3 (colonne C, ligne $3$). Les colonnes vont de gauche à droite : A, B, C, D, E, F. Les lignes vont de bas en haut, de $1$ à $6$. Il exécute : → → ↑ ← ↑ ↑. Sur quelle case arrive-t-il ?

<details><summary>Corrigé</summary>

C3, D3, E3, E4, D4, D5, D6. Il arrive en D6.

</details>

### Exercice 3 · ★☆☆☆☆ — Continuer la suite

Donner les trois nombres suivants et la règle.

1. $4$ ; $9$ ; $14$ ; $19$ ; …
2. $2$ ; $6$ ; $18$ ; …
3. $50$ ; $47$ ; $44$ ; …

<details><summary>Corrigé</summary>

1. $24$ ; $29$ ; $34$ : on ajoute $5$.
2. $54$ ; $162$ ; $486$ : on multiplie par $3$.
3. $41$ ; $38$ ; $35$ : on soustrait $3$.

</details>

### Exercice 4 · ★★☆☆☆ — Simplifier avec une répétition

Écrire chaque programme avec une répétition.

1. → → ↑ → → ↑ → → ↑ → → ↑
2. avancer, tourner à droite, avancer, tourner à droite, avancer, tourner à droite

<details><summary>Corrigé</summary>

1. Répéter $4$ fois (→ → ↑).
2. Répéter $3$ fois (avancer, tourner à droite).

</details>

### Exercice 5 · ★★☆☆☆ — Que trace le lutin ?

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 2 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 80 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 50 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div></div></div>

1. Quelle figure est tracée ?
2. Quel est son périmètre, en pas ?

<details><summary>Corrigé</summary>

1. Un rectangle de $80$ pas sur $50$ pas.
2. $2 \times (80 + 50) = 260$ pas.

</details>

### Exercice 6 · ★★☆☆☆ — Un chemin à programmer

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 272 236" width="272" height="236" role="img" aria-label="Chemin du point D au point A" style="max-width:100%;min-width:272px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="14" y1="222" x2="14" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="48" y1="222" x2="48" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="82" y1="222" x2="82" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="116" y1="222" x2="116" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="150" y1="222" x2="150" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="184" y1="222" x2="184" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="218" y1="222" x2="218" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="252" y1="222" x2="252" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="222" x2="252" y2="222" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="188" x2="252" y2="188" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="154" x2="252" y2="154" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="120" x2="252" y2="120" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="86" x2="252" y2="86" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="52" x2="252" y2="52" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="18" x2="252" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="48" y1="52" x2="110" y2="52" stroke="#b3261e" stroke-width="2.4" /><polygon points="116,52 106,47.5 106,56.5" fill="#b3261e"/><line x1="116" y1="52" x2="116" y2="148" stroke="#b3261e" stroke-width="2.4" /><polygon points="116,154 120.5,144 111.5,144" fill="#b3261e"/><line x1="116" y1="154" x2="212" y2="154" stroke="#b3261e" stroke-width="2.4" /><polygon points="218,154 208,149.5 208,158.5" fill="#b3261e"/><circle cx="48" cy="52" r="3.4" fill="#1e2333"/><text x="54" y="46" fill="#1e2333" text-anchor="start" font-weight="bold">D</text><circle cx="218" cy="154" r="3.4" fill="#1e2333"/><text x="224" y="148" fill="#1e2333" text-anchor="start" font-weight="bold">A</text></svg></div>

1. Écrire le codage de ce chemin avec des flèches.
2. Le robot regarde vers la droite au départ. Écrire le programme avec « avancer de … » et « tourner à … ».

<details><summary>Corrigé</summary>

1. → → ↓ ↓ ↓ → → →.
2. Avancer de $2$, tourner à droite, avancer de $3$, tourner à gauche, avancer de $3$.

</details>

### Exercice 7 · ★★★☆☆ — Retrouver l'entrée

Voici un programme : choisir un nombre, lui ajouter $5$, multiplier le résultat par $2$, écrire le résultat.

1. Quelle est la sortie pour l'entrée $4$ ?
2. La sortie est $30$. Quelle était l'entrée ?
3. Inès dit : « La sortie est toujours le double de l'entrée, plus $10$. » Tester son affirmation avec deux nombres.

<details><summary>Corrigé</summary>

1. $(4 + 5) \times 2 = 18$.
2. On remonte : $30 \div 2 = 15$, puis $15 - 5 = 10$.
3. Entrée $4$ : $2 \times 4 + 10 = 18$, c'est vrai. Entrée $10$ : $2 \times 10 + 10 = 30$, c'est vrai aussi. Deux tests ne prouvent pas que c'est toujours vrai, mais on peut l'expliquer : doubler « nombre $+\ 5$ », c'est doubler le nombre et doubler $5$.

</details>

### Exercice 8 · ★★★☆☆ — Trouver l'erreur

Ce programme devait tracer un carré de $70$ pas de côté.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 3 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 70 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div></div></div>

1. Que trace-t-il en réalité ?
2. Corriger l'erreur.

<details><summary>Corrigé</summary>

1. Trois côtés d'un carré : la figure n'est pas fermée.
2. Il faut répéter $4$ fois.

</details>

### Exercice 9 · ★★★★☆ — L'escalier

Un robot part de $D$ et exécute : répéter $5$ fois (→ → ↑).

1. Combien d'instructions sont exécutées en tout ?
2. De combien de cases s'est-il déplacé vers la droite ? vers le haut ?
3. Écrire un programme de deux répétitions qui le ramène à son point de départ.

<details><summary>Corrigé</summary>

1. $5 \times 3 = 15$.
2. $10$ vers la droite et $5$ vers le haut.
3. Répéter $10$ fois (←), puis répéter $5$ fois (↓).

</details>

### Exercice 10 · ★★★★★ — Une suite à deux règles

Une suite commence à $80$. On répète : ajouter $5$, puis soustraire $2$. On obtient $80$ ; $85$ ; $83$ ; $88$ ; $86$ ; …

1. Donner les quatre nombres suivants.
2. De combien augmente-t-on quand on applique une fois les deux règles ?
3. Quel nombre obtient-on après avoir répété $20$ fois les deux règles ?
4. La suite contient-elle le nombre $200$ ?

<details><summary>Corrigé</summary>

1. $91$ ; $89$ ; $94$ ; $92$.
2. De $5 - 2 = 3$.
3. $80 + 20 \times 3 = 140$.
4. Après des répétitions complètes, on obtient $80$ plus un multiple de $3$ : $200 - 80 = 120 = 3 \times 40$. Oui, après $40$ répétitions.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Programme « ajouter $4$, puis doubler », entrée $3$ <details><summary>Réponse</summary>$14$</details>
2. Programme « doubler, puis ajouter $4$ », entrée $3$ <details><summary>Réponse</summary>$10$</details>
3. Suite $7$ ; $11$ ; $15$ ; … : nombre suivant <details><summary>Réponse</summary>$19$</details>
4. Suite $1$ ; $3$ ; $9$ ; $27$ ; … : règle <details><summary>Réponse</summary>multiplier par $3$</details>
5. Répéter $6$ fois « avancer de $10$ pas » : distance totale <details><summary>Réponse</summary>$60$ pas</details>
6. Le robot regarde vers le haut et tourne à droite : il regarde… <details><summary>Réponse</summary>vers la droite</details>
7. Le robot regarde vers la droite et tourne deux fois à gauche : il regarde… <details><summary>Réponse</summary>vers la gauche</details>
8. → → ← : déplacement final <details><summary>Réponse</summary>une case vers la droite</details>
9. Nombre d'instructions exécutées : répéter $4$ fois ($3$ instructions) <details><summary>Réponse</summary>$12$</details>
10. Le nombre donné au programme s'appelle… <details><summary>Réponse</summary>l'entrée</details>
11. Le résultat du programme s'appelle… <details><summary>Réponse</summary>la sortie</details>
12. Pour tracer un carré, on répète… <details><summary>Réponse</summary>$4$ fois</details>

# Fiches méthodes

## Exécuter un programme à la main

1. Noter la valeur ou la position de départ.
2. Lire **une** instruction, l'exécuter, noter le nouvel état.
3. Passer à la suivante, sans en sauter.
4. Pour une répétition, compter les tours avec des traits.

## Coder un chemin

1. Noter la position de départ et, pour un codage relatif, l'orientation du robot.
2. Suivre le chemin et écrire une instruction pour chaque morceau.
3. À chaque tournant, se mettre à la place du robot pour choisir droite ou gauche.
4. Vérifier en exécutant le programme.

## Trouver un motif à répéter

1. Chercher où la suite d'instructions recommence.
2. Entourer le premier groupe : c'est ce qui va **dans** la répétition.
3. Compter les groupes : c'est le nombre de répétitions.
4. Écrire à part les instructions du début ou de la fin qui ne se répètent pas.

## Continuer une suite évolutive

1. Calculer l'écart entre deux nombres qui se suivent.
2. Si l'écart est toujours le même : on ajoute ou on soustrait un nombre.
3. Sinon, tester une multiplication, ou deux règles qui alternent.
4. Vérifier la règle sur tous les nombres donnés, puis continuer.
