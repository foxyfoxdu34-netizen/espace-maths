# Cours

## 1. L'intensité et la tension

Deux grandeurs décrivent l'électricité dans un circuit.

- L'**intensité** du courant, notée $I$, indique si le courant est plus ou moins **fort**. Unité : l'**ampère** ($\mathrm{A}$).
- La **tension**, notée $U$, existe **entre deux points** du circuit, par exemple entre les bornes d'une pile. Unité : le **volt** ($\mathrm{V}$).

| Grandeur | Unité | Appareil | Branchement |
|---|---|---|---|
| intensité $I$ | ampère, $\mathrm{A}$ | **ampèremètre** | en série |
| tension $U$ | volt, $\mathrm{V}$ | **voltmètre** | en dérivation |

> **Exemple.** On compare parfois le courant à l'eau d'une rivière. L'intensité ressemble au débit et la tension à la hauteur de la chute.

## 2. Mesurer une intensité

L'ampèremètre se branche **en série** : on ouvre le circuit et on l'insère dans la boucle. Le courant entre par la borne marquée $\mathrm{A}$ (ou $\mathrm{mA}$) et sort par la borne $\mathrm{COM}$.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 240" role="img" aria-label="Ampèremètre en série et voltmètre en dérivation aux bornes de la lampe" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="140" stroke="currentColor" stroke-width="1.6"/><line x1="205" y1="40" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="370" y2="140" stroke="currentColor" stroke-width="1.6"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="185" y="32" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="216" y="32" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<line x1="50" y1="140" x2="96" y2="140" stroke="currentColor" stroke-width="1.6"/>
<circle cx="110" cy="140" r="14" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="var(--accent, #2563eb)" stroke-width="2"/><text x="110" y="145" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-weight="700">A</text>
<line x1="124" y1="140" x2="246" y2="140" stroke="currentColor" stroke-width="1.6"/>
<circle cx="260" cy="140" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="250.1" y1="130.1" x2="269.9" y2="149.9" stroke="currentColor" stroke-width="1.6"/><line x1="250.1" y1="149.9" x2="269.9" y2="130.1" stroke="currentColor" stroke-width="1.6"/>
<line x1="274" y1="140" x2="370" y2="140" stroke="currentColor" stroke-width="1.6"/>
<polyline points="215.0,140.0 215.0,205.0 246.0,205.0" fill="none" stroke="currentColor" stroke-width="1.6"/>
<polyline points="274.0,205.0 305.0,205.0 305.0,140.0" fill="none" stroke="currentColor" stroke-width="1.6"/>
<circle cx="260" cy="205" r="14" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="var(--accent, #2563eb)" stroke-width="2"/><text x="260" y="210" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-weight="700">V</text>
<circle cx="215" cy="140" r="3.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<circle cx="305" cy="140" r="3.5" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<text x="110" y="172" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="12">en série</text>
<text x="260" y="236" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="12">en dérivation</text>
</svg>
</div>

On utilise souvent le **milliampère** : $1\ \mathrm{A} = 1\,000\ \mathrm{mA}$.

Dans un circuit en **série**, l'intensité est **la même partout** : le courant ne s'use pas en traversant une lampe.

> **Exemple.** Une lampe est traversée par $0{,}25\ \mathrm{A}$, soit $0{,}25 \times  1\,000 = 250\ \mathrm{mA}$. L'intensité est la même avant et après la lampe.

## 3. Mesurer une tension

Le voltmètre se branche **en dérivation** aux bornes du dipôle : on n'ouvre pas le circuit.

Il existe une tension aux bornes d'une pile **même si elle n'est branchée à rien**.

| Source | Tension |
|---|---|
| pile ronde | $1{,}5\ \mathrm{V}$ |
| pile plate | $4{,}5\ \mathrm{V}$ |
| batterie de voiture | $12\ \mathrm{V}$ |
| prise de courant | $230\ \mathrm{V}$ |

> **Exemple.** Une pile ronde neuve affiche $1{,}5\ \mathrm{V}$ au voltmètre. Une pile très usée affiche beaucoup moins.

## 4. Adapter la lampe à la pile

Sur chaque lampe est écrite sa **tension nominale** : la tension qu'il lui faut pour fonctionner normalement.

- Pile et lampe de tensions **voisines** : la lampe brille normalement.
- Pile de tension trop **faible** : la lampe brille peu.
- Pile de tension trop **forte** : la lampe brille trop, elle peut **griller**.

> **Exemple.** Une lampe marquée $3{,}5\ \mathrm{V}$ brille normalement avec une pile de $4{,}5\ \mathrm{V}$, mais grille avec une batterie de $12\ \mathrm{V}$.

## 5. Associer des piles

Quand on place des piles en série, la borne $+$ de l'une contre la borne $-$ de l'autre, leurs tensions **s'ajoutent**.

**Danger.** À partir d'environ $24\ \mathrm{V}$, une tension peut être dangereuse. La tension d'une prise, $230\ \mathrm{V}$, est **mortelle**.

> **Exemple.** Une télécommande contient deux piles de $1{,}5\ \mathrm{V}$ en série : $1{,}5 + 1{,}5 = 3\ \mathrm{V}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Le bon appareil

1. Quel appareil mesure une tension ?
2. Quel appareil mesure une intensité ?
3. Quelle est l'unité de tension ?
4. Quelle est l'unité d'intensité ?

<details><summary>Corrigé</summary>

1. Le voltmètre.
2. L'ampèremètre.
3. Le volt.
4. L'ampère.

</details>

### Exercice 2 · ★☆☆☆☆ — Convertir des intensités

Convertir.

1. $0{,}3\ \mathrm{A}$ en milliampères.
2. $2\ \mathrm{A}$ en milliampères.
3. $150\ \mathrm{mA}$ en ampères.

<details><summary>Corrigé</summary>

1. $0{,}3 \times  1\,000 = 300\ \mathrm{mA}$.
2. $2 \times  1\,000 = 2\,000\ \mathrm{mA}$.
3. $150 \div 1\,000 = 0{,}15\ \mathrm{A}$.

</details>

### Exercice 3 · ★★☆☆☆ — Une seule boucle

Un circuit en série contient une pile, un moteur et une lampe. L'ampèremètre placé entre la pile et le moteur indique $180\ \mathrm{mA}$.

1. Quelle est l'intensité entre le moteur et la lampe ?
2. Quelle est l'intensité entre la lampe et la pile ?
3. Un élève dit : « Le moteur prend du courant, il en reste moins pour la lampe. » A-t-il raison ?

<details><summary>Corrigé</summary>

1. $180\ \mathrm{mA}$.
2. $180\ \mathrm{mA}$.
3. Non : en série, l'intensité est la même partout.

</details>

### Exercice 4 · ★★☆☆☆ — Quelle pile choisir ?

On dispose d'une pile de $1{,}5\ \mathrm{V}$, d'une de $4{,}5\ \mathrm{V}$ et d'une de $9\ \mathrm{V}$. On veut allumer normalement une lampe marquée $4\ \mathrm{V}$.

1. Quelle pile faut-il choisir ?
2. Que se passe-t-il avec celle de $1{,}5\ \mathrm{V}$ ?
3. Que risque-t-on avec celle de $9\ \mathrm{V}$ ?

<details><summary>Corrigé</summary>

1. Celle de $4{,}5\ \mathrm{V}$, la plus proche de $4\ \mathrm{V}$.
2. La lampe brille très peu ou pas du tout.
3. La lampe peut griller.

</details>

### Exercice 5 · ★★★☆☆ — Le jouet électrique

Un jouet a besoin de $6\ \mathrm{V}$. On utilise des piles rondes de $1{,}5\ \mathrm{V}$.

1. Combien de piles faut-il placer en série ?
2. On oublie une pile et on ferme avec un morceau de métal. Quelle tension reçoit le jouet ?
3. Comment fonctionne-t-il alors ?
4. Avec toutes les piles, l'une est mise à l'envers et se retranche. Quelle tension reçoit le jouet ?

<details><summary>Corrigé</summary>

1. $6 \div 1{,}5 = 4$ piles.
2. $3 \times  1{,}5 = 4{,}5\ \mathrm{V}$.
3. Moins bien : la tension est trop faible.
4. $1{,}5 + 1{,}5 + 1{,}5 - 1{,}5 = 3\ \mathrm{V}$.

</details>

### Exercice 6 · ★★★★☆ — Lire des mesures

Un élève étudie une lampe avec trois piles différentes. Voici ses mesures.

| Tension ($\mathrm{V}$) | $1{,}5$ | $4{,}5$ | $6$ |
|---|---|---|---|
| Intensité ($\mathrm{mA}$) | $110$ | $200$ | $235$ |
| Éclat | faible | normal | fort |

1. Comment varie l'intensité quand la tension augmente ?
2. Quelle est, à peu près, la tension nominale de la lampe ?
3. Écrire l'intensité en ampères pour la pile de $4{,}5\ \mathrm{V}$.
4. Comment étaient branchés l'ampèremètre et le voltmètre ?
5. Que risque-t-il de se passer avec $12\ \mathrm{V}$ ?

<details><summary>Corrigé</summary>

1. Elle augmente.
2. Environ $4{,}5\ \mathrm{V}$, car l'éclat est normal.
3. $200 \div 1\,000 = 0{,}2\ \mathrm{A}$.
4. L'ampèremètre en série, le voltmètre en dérivation aux bornes de la lampe.
5. La lampe grille.

</details>

### Exercice 7 · ★★★★★ — Le mystère de la pile

Nour mesure la tension aux bornes de chaque dipôle d'un circuit en série : pile, interrupteur, lampe. Interrupteur ouvert, elle trouve : pile $4{,}5\ \mathrm{V}$, lampe $0\ \mathrm{V}$. Interrupteur fermé, elle trouve : pile $4{,}4\ \mathrm{V}$, lampe $4{,}4\ \mathrm{V}$.

1. Interrupteur ouvert, quelle est l'intensité dans le circuit ?
2. Peut-il y avoir une tension sans courant ? Justifier avec une mesure.
3. Peut-il y avoir un courant dans la lampe si la tension à ses bornes est nulle ? Que montrent les mesures ?
4. Interrupteur fermé, l'ampèremètre indique $0{,}22\ \mathrm{A}$ à gauche de la lampe. Qu'indique-t-il à droite, en milliampères ?
5. Nour veut obtenir $9\ \mathrm{V}$ avec des piles comme la sienne. Que faut-il faire ?

<details><summary>Corrigé</summary>

1. Elle est nulle : le circuit est ouvert.
2. Oui : la pile a une tension de $4{,}5\ \mathrm{V}$ alors qu'aucun courant ne circule.
3. Non : la lampe ne brille que lorsqu'il y a une tension à ses bornes.
4. La même intensité : $0{,}22 \times  1\,000 = 220\ \mathrm{mA}$.
5. Placer deux piles en série, dans le même sens : $4{,}5 + 4{,}5 = 9\ \mathrm{V}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité d'intensité <details><summary>Réponse</summary>L'ampère, $\mathrm{A}$</details>
2. Unité de tension <details><summary>Réponse</summary>Le volt, $\mathrm{V}$</details>
3. Appareil pour l'intensité <details><summary>Réponse</summary>L'ampèremètre</details>
4. Appareil pour la tension <details><summary>Réponse</summary>Le voltmètre</details>
5. L'ampèremètre se branche… <details><summary>Réponse</summary>en série</details>
6. Le voltmètre se branche… <details><summary>Réponse</summary>en dérivation</details>
7. $0{,}5\ \mathrm{A}$ en milliampères <details><summary>Réponse</summary>$500\ \mathrm{mA}$</details>
8. $80\ \mathrm{mA}$ en ampères <details><summary>Réponse</summary>$0{,}08\ \mathrm{A}$</details>
9. En série, l'intensité est… <details><summary>Réponse</summary>la même partout</details>
10. Tension d'une prise de courant <details><summary>Réponse</summary>$230\ \mathrm{V}$</details>
11. Trois piles de $1{,}5\ \mathrm{V}$ en série <details><summary>Réponse</summary>$3 \times  1{,}5 = 4{,}5\ \mathrm{V}$</details>
12. Lampe de $6\ \mathrm{V}$ sur une pile de $1{,}5\ \mathrm{V}$ <details><summary>Réponse</summary>Elle brille très peu</details>
13. Lampe de $3\ \mathrm{V}$ sur une batterie de $12\ \mathrm{V}$ <details><summary>Réponse</summary>Elle grille</details>
14. Une pile seule a-t-elle une tension à ses bornes ? <details><summary>Réponse</summary>Oui</details>

# Fiches méthodes

## Brancher un multimètre en ampèremètre

1. Circuit éteint, **ouvrir** la boucle à l'endroit de la mesure.
2. Brancher les fils sur les bornes $\mathrm{A}$ (ou $\mathrm{mA}$) et $\mathrm{COM}$, puis insérer l'appareil **en série**.
3. Commencer par le **plus grand calibre**, puis allumer et lire avec l'unité.
4. Si un signe moins s'affiche, le courant entre par $\mathrm{COM}$ : inverser les fils.

**Exemple d'application.** L'écran indique $125$ sur un calibre en milliampères : l'intensité est $125\ \mathrm{mA}$, soit $0{,}125\ \mathrm{A}$.

## Brancher un multimètre en voltmètre

1. Laisser le circuit fonctionner, sans l'ouvrir.
2. Brancher les fils sur les bornes $\mathrm{V}$ et $\mathrm{COM}$.
3. Toucher les **deux bornes** du dipôle : l'appareil est **en dérivation**.
4. Commencer par le plus grand calibre, puis lire avec l'unité.

**Exemple d'application.** Aux bornes d'une pile, on lit $4{,}62$ sur le calibre $20\ \mathrm{V}$ : la tension est $4{,}62\ \mathrm{V}$.

## Choisir le nombre de piles

1. Lire la **tension nominale** de l'appareil.
2. **Diviser** par la tension d'une pile.
3. Placer les piles en série, **toutes dans le même sens**.

**Exemple d'application.** Une lampe de camping de $4{,}5\ \mathrm{V}$ avec des piles de $1{,}5\ \mathrm{V}$ : $4{,}5 \div 1{,}5 = 3$ piles.
