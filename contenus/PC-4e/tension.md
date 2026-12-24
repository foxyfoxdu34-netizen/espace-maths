# Cours

## 1. La tension électrique

La **tension**, notée $U$, existe **entre deux points** d'un circuit : on parle de tension « aux bornes » d'un dipôle. Son unité est le **volt** ($\mathrm{V}$). C'est la tension du générateur qui met le courant en circulation.

| Source | Tension |
|---|---|
| pile ronde | $1{,}5\ \mathrm{V}$ |
| pile plate | $4{,}5\ \mathrm{V}$ |
| batterie de voiture | $12\ \mathrm{V}$ |
| prise de courant | $230\ \mathrm{V}$ |
| ligne à haute tension | jusqu'à $400\,000\ \mathrm{V}$ |

Autres unités : $1\ \mathrm{V} = 1\,000\ \mathrm{mV}$ et $1\ \mathrm{kV} = 1\,000\ \mathrm{V}$.

> **Exemple.** Une ligne à $20\ \mathrm{kV}$ a une tension de $20 \times  1\,000 = 20\,000\ \mathrm{V}$.

## 2. Mesurer une tension

La tension se mesure avec un **voltmètre**, branché **en dérivation** aux bornes du dipôle : on n'ouvre pas le circuit. La borne $\mathrm{V}$ est du côté de la borne $+$ du générateur, la borne $\mathrm{COM}$ de l'autre côté.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 240" role="img" aria-label="Voltmètre branché en dérivation aux bornes d’une lampe" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="130" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="130" x2="126" y2="130" stroke="currentColor" stroke-width="1.6"/>
<line x1="154" y1="130" x2="256" y2="130" stroke="currentColor" stroke-width="1.6"/>
<line x1="284" y1="130" x2="370" y2="130" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="130" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="205" y2="40" stroke="currentColor" stroke-width="1.6"/>
<line x1="100" y1="130" x2="100" y2="195" stroke="currentColor" stroke-width="1.6"/><line x1="100" y1="195" x2="126" y2="195" stroke="currentColor" stroke-width="1.6"/>
<line x1="154" y1="195" x2="180" y2="195" stroke="currentColor" stroke-width="1.6"/><line x1="180" y1="195" x2="180" y2="130" stroke="currentColor" stroke-width="1.6"/>
<rect x="190" y="26" width="20" height="28" fill="var(--fond-figure, transparent)" stroke="none"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="184" y="30" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="217" y="30" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<circle cx="140" cy="130" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="130.1" y1="120.1" x2="149.9" y2="139.9" stroke="currentColor" stroke-width="1.6"/><line x1="130.1" y1="139.9" x2="149.9" y2="120.1" stroke="currentColor" stroke-width="1.6"/>
<text x="140" y="108" text-anchor="middle" fill="currentColor" font-size="13">L₁</text>
<circle cx="270" cy="130" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="120.1" x2="279.9" y2="139.9" stroke="currentColor" stroke-width="1.6"/><line x1="260.1" y1="139.9" x2="279.9" y2="120.1" stroke="currentColor" stroke-width="1.6"/>
<text x="270" y="108" text-anchor="middle" fill="currentColor" font-size="13">L₂</text>
<circle cx="140" cy="195" r="14" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="var(--accent, #2563eb)" stroke-width="2"/><text x="140" y="200" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-weight="700">V</text>
<circle cx="100" cy="130" r="3.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<circle cx="180" cy="130" r="3.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<text x="92" y="191" text-anchor="end" fill="currentColor" font-size="12">V</text>
<text x="188" y="191" text-anchor="start" fill="currentColor" font-size="12">COM</text>
</svg>
</div>

- Aux bornes d'une pile seule, la tension **n'est pas nulle**, alors qu'aucun courant ne circule.
- Aux bornes d'un fil ou d'un interrupteur fermé, elle est pratiquement **nulle**.
- Aux bornes d'un interrupteur ouvert, dans un circuit à une boucle, elle est égale à celle du générateur.

> **Exemple.** Sur la figure, le voltmètre mesure la tension aux bornes de la lampe $L_1$ seulement.

## 3. Circuit en série : les tensions s'ajoutent

**Loi d'additivité des tensions** : dans un circuit en série, la tension aux bornes du générateur est égale à la **somme** des tensions aux bornes des récepteurs.

$$U_{\text{générateur}} = U_1 + U_2$$

> **Exemple.** Une pile de $4{,}5\ \mathrm{V}$ alimente deux lampes en série. Aux bornes de la première, on mesure $2{,}7\ \mathrm{V}$. Aux bornes de la seconde : $U_2 = 4{,}5 - 2{,}7 = 1{,}8\ \mathrm{V}$.

## 4. Circuit en dérivation : la même tension

**Loi d'unicité des tensions** : des dipôles branchés en dérivation ont **la même tension** à leurs bornes.

$$U_{\text{générateur}} = U_1 = U_2$$

C'est pourquoi tous les appareils de la maison, branchés en dérivation, reçoivent $230\ \mathrm{V}$.

> **Exemple.** Deux lampes sont branchées en dérivation sur une pile de $4{,}5\ \mathrm{V}$ : chacune a une tension de $4{,}5\ \mathrm{V}$ à ses bornes.

## 5. Adapter un récepteur au générateur

Sur une lampe ou un moteur est inscrite une **tension nominale** : celle pour laquelle il fonctionne normalement.

- Tension reçue à peu près égale à la tension nominale : fonctionnement **normal**.
- Tension trop faible, ou **sous-tension** : la lampe brille peu, le moteur tourne lentement.
- Tension trop grande, ou **surtension** : la lampe brille trop fort et peut griller.

**Danger.** Une tension supérieure à $24\ \mathrm{V}$ peut être mortelle, surtout si la peau est mouillée. On n'expérimente jamais avec les prises de courant.

> **Exemple.** Une lampe marquée $6\ \mathrm{V}$ brille faiblement avec une pile de $1{,}5\ \mathrm{V}$, normalement avec $6\ \mathrm{V}$ et grille avec $12\ \mathrm{V}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Unités et appareils

1. Quelle est l'unité de tension ? Quel appareil la mesure ?
2. Convertir $1{,}2\ \mathrm{V}$ en $\mathrm{mV}$.
3. Convertir $63\ \mathrm{kV}$ en $\mathrm{V}$.

<details><summary>Corrigé</summary>

1. Le volt, mesuré avec un voltmètre.
2. $1{,}2 \times  1\,000 = 1\,200\ \mathrm{mV}$.
3. $63 \times  1\,000 = 63\,000\ \mathrm{V}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Vrai ou faux

1. Un voltmètre se branche en série.
2. Il existe une tension aux bornes d'une pile non branchée.
3. La tension aux bornes d'un interrupteur fermé est presque nulle.

<details><summary>Corrigé</summary>

1. Faux : il se branche en dérivation.
2. Vrai.
3. Vrai.

</details>

### Exercice 3 · ★★☆☆☆ — Deux lampes en série

Un générateur de $12\ \mathrm{V}$ alimente deux lampes en série. La tension aux bornes de $L_1$ est $7{,}5\ \mathrm{V}$.

1. Calculer la tension aux bornes de $L_2$.
2. Que deviendrait-elle si les deux lampes étaient identiques ?

<details><summary>Corrigé</summary>

1. $U_2 = 12 - 7{,}5 = 4{,}5\ \mathrm{V}$.
2. Les tensions seraient égales : $12 \div 2 = 6\ \mathrm{V}$ chacune.

</details>

### Exercice 4 · ★★☆☆☆ — Choisir une lampe

On dispose d'une pile de $4{,}5\ \mathrm{V}$ et de lampes marquées $1{,}5\ \mathrm{V}$, $3{,}8\ \mathrm{V}$ et $12\ \mathrm{V}$. On branche une seule lampe sur la pile.

1. Quelle lampe brille presque normalement ?
2. Que se passe-t-il pour les deux autres ?

<details><summary>Corrigé</summary>

1. Celle de $3{,}8\ \mathrm{V}$ : c'est la tension la plus proche de $4{,}5\ \mathrm{V}$.
2. Celle de $1{,}5\ \mathrm{V}$ est en surtension, elle grille. Celle de $12\ \mathrm{V}$ est en sous-tension, elle brille à peine ou pas du tout.

</details>

### Exercice 5 · ★★★☆☆ — La guirlande

Une guirlande comporte $20$ lampes identiques branchées en série sur la prise de $230\ \mathrm{V}$.

1. Quelle est la tension aux bornes de chaque lampe ?
2. Une lampe grille. Que se passe-t-il ?
3. On fabrique une guirlande avec $20$ lampes de $230\ \mathrm{V}$ : comment faut-il les brancher ? Quel est l'avantage ?

<details><summary>Corrigé</summary>

1. $230 \div 20 = 11{,}5\ \mathrm{V}$.
2. Le circuit est ouvert : toutes les lampes s'éteignent.
3. En dérivation : chaque lampe reçoit $230\ \mathrm{V}$, et si l'une grille, les autres restent allumées.

</details>

### Exercice 6 · ★★★★☆ — Chercher la panne

Une pile de $9\ \mathrm{V}$, un interrupteur fermé, une lampe et un moteur sont en série. Rien ne fonctionne. On mesure les tensions : pile $9\ \mathrm{V}$, interrupteur $0\ \mathrm{V}$, moteur $0\ \mathrm{V}$, lampe $9\ \mathrm{V}$.

1. La pile est-elle usée ?
2. La loi d'additivité des tensions est-elle vérifiée ?
3. Dans un circuit en série coupé, la tension du générateur se retrouve aux bornes de l'endroit coupé. Quel dipôle est en panne ?
4. Quelle est l'intensité dans le circuit ?

<details><summary>Corrigé</summary>

1. Non : on mesure bien $9\ \mathrm{V}$ à ses bornes.
2. Oui : $0 + 0 + 9 = 9\ \mathrm{V}$.
3. La lampe : elle est grillée, elle se comporte comme un interrupteur ouvert.
4. Nulle : le circuit est ouvert.

</details>

### Exercice 7 · ★★★★★ — Trois lampes et une pile

Une pile de $6\ \mathrm{V}$ alimente deux branches en dérivation. La première branche contient $L_1$ seule. La seconde contient $L_2$ et $L_3$ en série. On mesure $U_2 = 2{,}4\ \mathrm{V}$.

1. Quelle est la tension aux bornes de $L_1$ ? Quelle loi utilise-t-on ?
2. Quelle est la tension aux bornes de l'ensemble formé par $L_2$ et $L_3$ ?
3. Calculer $U_3$.
4. Les trois lampes sont marquées $6\ \mathrm{V}$. Comment brillent-elles ?
5. On dévisse $L_2$. Que deviennent $L_1$ et $L_3$ ?

<details><summary>Corrigé</summary>

1. $6\ \mathrm{V}$ : loi d'unicité des tensions en dérivation.
2. $6\ \mathrm{V}$ également : cet ensemble est en dérivation avec la pile.
3. $U_3 = 6 - 2{,}4 = 3{,}6\ \mathrm{V}$ : loi d'additivité dans la branche en série.
4. $L_1$ brille normalement. $L_2$ et $L_3$ sont en sous-tension et brillent faiblement.
5. $L_1$ continue de briller normalement. $L_3$ s'éteint, car sa branche est ouverte.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de tension <details><summary>Réponse</summary>Le volt, $\mathrm{V}$</details>
2. Appareil qui mesure une tension <details><summary>Réponse</summary>Le voltmètre</details>
3. Un voltmètre se branche… <details><summary>Réponse</summary>en dérivation</details>
4. Tension d'une prise de courant <details><summary>Réponse</summary>$230\ \mathrm{V}$</details>
5. $2\ \mathrm{kV}$ en volts <details><summary>Réponse</summary>$2\,000\ \mathrm{V}$</details>
6. $500\ \mathrm{mV}$ en volts <details><summary>Réponse</summary>$0{,}5\ \mathrm{V}$</details>
7. En série, les tensions des récepteurs… <details><summary>Réponse</summary>s'ajoutent</details>
8. En dérivation, les tensions sont… <details><summary>Réponse</summary>égales</details>
9. Pile de $9\ \mathrm{V}$, $U_1 = 4\ \mathrm{V}$ en série : $U_2$ ? <details><summary>Réponse</summary>$9 - 4 = 5\ \mathrm{V}$</details>
10. Deux lampes en dérivation sur $12\ \mathrm{V}$ : tension de chacune ? <details><summary>Réponse</summary>$12\ \mathrm{V}$</details>
11. Deux lampes identiques en série sur $6\ \mathrm{V}$ : tension de chacune ? <details><summary>Réponse</summary>$6 \div 2 = 3\ \mathrm{V}$</details>
12. Lampe de $12\ \mathrm{V}$ branchée sur $6\ \mathrm{V}$ <details><summary>Réponse</summary>Sous-tension, elle brille peu</details>
13. Lampe de $3\ \mathrm{V}$ branchée sur $12\ \mathrm{V}$ <details><summary>Réponse</summary>Surtension, elle grille</details>
14. Tension à partir de laquelle il y a danger <details><summary>Réponse</summary>Environ $24\ \mathrm{V}$</details>

# Fiches méthodes

## Brancher un voltmètre

1. Laisser le circuit tel quel : le voltmètre s'ajoute **en dérivation**.
2. Relier la borne $\mathrm{V}$ et la borne $\mathrm{COM}$ aux deux bornes du dipôle étudié, $\mathrm{V}$ du côté de la borne $+$ du générateur.
3. Choisir le plus grand calibre en tension continue, puis le plus petit calibre supérieur à la valeur lue.

**Exemple d'application.** On lit $3{,}6\ \mathrm{V}$. Calibres : $200\ \mathrm{V}$, $20\ \mathrm{V}$ et $2\ \mathrm{V}$. On garde $20\ \mathrm{V}$.

## Calculer une tension dans un circuit

1. Repérer si les dipôles sont en série ou en dérivation.
2. En **série** : écrire $U_{\text{générateur}} = U_1 + U_2$ et calculer l'inconnue.
3. En **dérivation** : écrire que les tensions sont égales.
4. Dans un circuit qui mélange les deux, traiter chaque branche séparément.

**Exemple d'application.** Générateur de $6\ \mathrm{V}$, moteur et lampe en série, $U_{\text{lampe}} = 2{,}5\ \mathrm{V}$ : $U_{\text{moteur}} = 6 - 2{,}5 = 3{,}5\ \mathrm{V}$.

## Choisir un générateur adapté

1. Lire la tension nominale du récepteur.
2. Choisir un générateur de tension à peu près égale.
3. Si on associe des piles en série dans le même sens, **ajouter** leurs tensions.

**Exemple d'application.** Un jouet fonctionne sous $6\ \mathrm{V}$. Avec des piles de $1{,}5\ \mathrm{V}$, il en faut $6 \div 1{,}5 = 4$ en série.
