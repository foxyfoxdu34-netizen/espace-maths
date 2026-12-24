# Cours

## 1. Le courant électrique

Un circuit électrique comporte un **générateur** (pile, batterie), des **récepteurs** (lampe, moteur…) et des fils. Un courant ne circule que si le circuit est **fermé**, sans interruption.

Par convention, le courant sort par la borne $+$ du générateur et revient par la borne $-$.

L'**intensité** du courant, notée $I$, mesure le débit de l'électricité dans le circuit, comme on mesure le débit d'une rivière. Son unité est l'**ampère** ($\mathrm{A}$).

$$1\ \mathrm{A} = 1\,000\ \mathrm{mA}$$

> **Exemple.** Le chargeur d'un téléphone délivre environ $2\ \mathrm{A}$, une petite lampe est traversée par $0{,}1\ \mathrm{A}$, soit $100\ \mathrm{mA}$.

## 2. Mesurer une intensité

L'intensité se mesure avec un **ampèremètre**, branché **en série** : on ouvre le circuit et on y insère l'appareil. Le courant entre par la borne $\mathrm{A}$ (ou $\mathrm{mA}$) et sort par la borne $\mathrm{COM}$.

On choisit d'abord le plus grand **calibre**, puis le plus petit calibre qui reste supérieur à la valeur mesurée : la mesure est plus précise.

> **Exemple.** On mesure $0{,}085\ \mathrm{A}$, soit $85\ \mathrm{mA}$. Calibres disponibles : $10\ \mathrm{A}$, $200\ \mathrm{mA}$ et $20\ \mathrm{mA}$. On choisit $200\ \mathrm{mA}$, le plus petit calibre supérieur à $85\ \mathrm{mA}$.

## 3. Circuit en série : une seule intensité

Dans un circuit **en série**, tous les dipôles sont dans une seule boucle.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 190" role="img" aria-label="Circuit en série : une pile, un ampèremètre et deux lampes dans une seule boucle" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="150" x2="106" y2="150" stroke="currentColor" stroke-width="1.6"/>
<line x1="134" y1="150" x2="196" y2="150" stroke="currentColor" stroke-width="1.6"/>
<line x1="224" y1="150" x2="286" y2="150" stroke="currentColor" stroke-width="1.6"/>
<line x1="314" y1="150" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="150" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="205" y2="40" stroke="currentColor" stroke-width="1.6"/>
<rect x="190" y="26" width="20" height="28" fill="var(--fond-figure, transparent)" stroke="none"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="184" y="30" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="217" y="30" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<circle cx="120" cy="150" r="14" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="var(--accent, #2563eb)" stroke-width="2"/><text x="120" y="155" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-weight="700">A</text>
<circle cx="210" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="140.1" x2="219.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="159.9" x2="219.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/><text x="210" y="181" text-anchor="middle" fill="currentColor" font-size="13">L₁</text>
<circle cx="300" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="290.1" y1="140.1" x2="309.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="290.1" y1="159.9" x2="309.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/><text x="300" y="181" text-anchor="middle" fill="currentColor" font-size="13">L₂</text>
<line x1="130" y1="40" x2="104.0" y2="40.0" stroke="var(--accent, #2563eb)" stroke-width="2.4"/><polygon points="95,40 104.0,35.0 104.0,45.0" fill="var(--accent, #2563eb)"/>
<text x="112" y="28" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-style="italic">I</text>
</svg>
</div>

**Loi d'unicité de l'intensité** : dans un circuit en série, l'intensité est **la même en tout point**.

Le courant n'est donc pas « usé » par les lampes : il est le même avant et après chacune d'elles. L'ordre des dipôles n'a pas d'importance.

> **Exemple.** Dans le circuit de la figure, l'ampèremètre indique $0{,}12\ \mathrm{A}$. La lampe $L_1$ et la lampe $L_2$ sont toutes deux traversées par $0{,}12\ \mathrm{A}$.

## 4. Circuit en dérivation : les intensités s'ajoutent

Dans un circuit **en dérivation**, il y a plusieurs boucles. Les points où les fils se rejoignent sont des **nœuds**. La branche qui contient le générateur est la **branche principale**.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 250" role="img" aria-label="Circuit en dérivation : deux lampes dans deux branches, un ampèremètre dans la branche principale" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="195" y1="40" x2="50" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="40" x2="50" y2="81" stroke="currentColor" stroke-width="1.6"/>
<line x1="50" y1="109" x2="50" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="150" x2="196" y2="150" stroke="currentColor" stroke-width="1.6"/>
<line x1="224" y1="150" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="150" x2="370" y2="40" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="40" x2="205" y2="40" stroke="currentColor" stroke-width="1.6"/>
<line x1="50" y1="150" x2="50" y2="210" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="210" x2="196" y2="210" stroke="currentColor" stroke-width="1.6"/>
<line x1="224" y1="210" x2="370" y2="210" stroke="currentColor" stroke-width="1.6"/><line x1="370" y1="210" x2="370" y2="150" stroke="currentColor" stroke-width="1.6"/>
<rect x="190" y="26" width="20" height="28" fill="var(--fond-figure, transparent)" stroke="none"/><line x1="195" y1="26" x2="195" y2="54" stroke="currentColor" stroke-width="2"/><line x1="205" y1="33" x2="205" y2="47" stroke="currentColor" stroke-width="4"/><text x="184" y="30" text-anchor="middle" fill="currentColor" font-size="13">+</text><text x="217" y="30" text-anchor="middle" fill="currentColor" font-size="13">−</text>
<circle cx="50" cy="95" r="14" fill="var(--accent, #2563eb)" fill-opacity="0.15" stroke="var(--accent, #2563eb)" stroke-width="2"/><text x="50" y="100" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-weight="700">A</text>
<circle cx="210" cy="150" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="140.1" x2="219.9" y2="159.9" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="159.9" x2="219.9" y2="140.1" stroke="currentColor" stroke-width="1.6"/>
<circle cx="210" cy="210" r="14" fill="none" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="200.1" x2="219.9" y2="219.9" stroke="currentColor" stroke-width="1.6"/><line x1="200.1" y1="219.9" x2="219.9" y2="200.1" stroke="currentColor" stroke-width="1.6"/>
<text x="240" y="140" text-anchor="middle" fill="currentColor" font-size="13">L₁</text>
<text x="240" y="200" text-anchor="middle" fill="currentColor" font-size="13">L₂</text>
<circle cx="50" cy="150" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<circle cx="370" cy="150" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.6"/>
<text x="34" y="154" text-anchor="middle" fill="currentColor" font-size="13">N</text>
<text x="386" y="154" text-anchor="middle" fill="currentColor" font-size="13">M</text>
<line x1="130" y1="40" x2="104.0" y2="40.0" stroke="var(--accent, #2563eb)" stroke-width="2.4"/><polygon points="95,40 104.0,35.0 104.0,45.0" fill="var(--accent, #2563eb)"/>
<text x="112" y="28" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-style="italic">I</text>
<line x1="90" y1="150" x2="116.0" y2="150.0" stroke="var(--accent, #2563eb)" stroke-width="2.4"/><polygon points="125,150 116.0,155.0 116.0,145.0" fill="var(--accent, #2563eb)"/>
<text x="108" y="140" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-style="italic">I₁</text>
<line x1="90" y1="210" x2="116.0" y2="210.0" stroke="var(--accent, #2563eb)" stroke-width="2.4"/><polygon points="125,210 116.0,215.0 116.0,205.0" fill="var(--accent, #2563eb)"/>
<text x="108" y="200" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-style="italic">I₂</text>
</svg>
</div>

**Loi d'additivité des intensités** : l'intensité dans la branche principale est égale à la **somme** des intensités dans les branches dérivées.

$$I = I_1 + I_2$$

> **Exemple.** Si $I_1 = 0{,}20\ \mathrm{A}$ et $I_2 = 0{,}15\ \mathrm{A}$, alors l'ampèremètre de la branche principale indique $I = 0{,}20 + 0{,}15 = 0{,}35\ \mathrm{A}$.

## 5. Sécurité

Chaque appareil branché en dérivation ajoute son intensité à celle de la branche principale. Si l'intensité devient trop grande, les fils chauffent : c'est une **surintensité**, avec un risque d'incendie.

- Un **fusible** ou un **disjoncteur** ouvre le circuit quand l'intensité est trop grande.
- Relier directement les deux bornes d'une pile par un fil provoque un **court-circuit** : l'intensité devient très grande.

> **Exemple.** Une multiprise supporte $16\ \mathrm{A}$ au maximum. On y branche un radiateur ($9\ \mathrm{A}$) et une bouilloire ($10\ \mathrm{A}$). L'intensité totale serait $9 + 10 = 19\ \mathrm{A}$ : c'est trop.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Convertir

1. $0{,}25\ \mathrm{A}$ en $\mathrm{mA}$
2. $1{,}5\ \mathrm{A}$ en $\mathrm{mA}$
3. $40\ \mathrm{mA}$ en $\mathrm{A}$
4. $750\ \mathrm{mA}$ en $\mathrm{A}$

<details><summary>Corrigé</summary>

1. $0{,}25 \times  1\,000 = 250\ \mathrm{mA}$.
2. $1{,}5 \times  1\,000 = 1\,500\ \mathrm{mA}$.
3. $40 \div 1\,000 = 0{,}04\ \mathrm{A}$.
4. $750 \div 1\,000 = 0{,}75\ \mathrm{A}$.

</details>

### Exercice 2 · ★☆☆☆☆ — L'ampèremètre

1. Comment branche-t-on un ampèremètre ?
2. Par quelle borne le courant doit-il sortir ?
3. L'appareil affiche une valeur négative. Quelle erreur a-t-on faite ?

<details><summary>Corrigé</summary>

1. En série dans le circuit.
2. Par la borne $\mathrm{COM}$.
3. On a inversé les deux bornes.

</details>

### Exercice 3 · ★★☆☆☆ — Une seule boucle

Une pile, un moteur et une lampe sont branchés en série. L'intensité dans le moteur est de $180\ \mathrm{mA}$.

1. Quelle est l'intensité dans la lampe ?
2. Quelle est l'intensité qui sort de la pile ?
3. On échange les places de la lampe et du moteur. L'intensité change-t-elle ?

<details><summary>Corrigé</summary>

1. $180\ \mathrm{mA}$ : l'intensité est la même partout dans un circuit en série.
2. $180\ \mathrm{mA}$.
3. Non, l'ordre des dipôles n'a pas d'importance.

</details>

### Exercice 4 · ★★☆☆☆ — Deux branches

Une lampe et un moteur sont branchés en dérivation. On mesure $0{,}30\ \mathrm{A}$ dans la branche principale et $0{,}12\ \mathrm{A}$ dans la lampe.

1. Quelle loi peut-on utiliser ?
2. Calculer l'intensité dans le moteur.

<details><summary>Corrigé</summary>

1. La loi d'additivité des intensités.
2. $I_{\text{moteur}} = 0{,}30 - 0{,}12 = 0{,}18\ \mathrm{A}$.

</details>

### Exercice 5 · ★★★☆☆ — Choisir un calibre

Un multimètre possède les calibres $10\ \mathrm{A}$, $2\ \mathrm{A}$, $200\ \mathrm{mA}$ et $20\ \mathrm{mA}$.

1. Quel calibre choisit-on en premier si l'on ne connaît pas l'intensité ?
2. On lit $0{,}15\ \mathrm{A}$. Quel est le calibre le mieux adapté ?
3. Que risque-t-on si l'on choisit $20\ \mathrm{mA}$ ?

<details><summary>Corrigé</summary>

1. Le plus grand : $10\ \mathrm{A}$.
2. $0{,}15\ \mathrm{A} = 150\ \mathrm{mA}$ : le calibre $200\ \mathrm{mA}$.
3. L'intensité dépasse le calibre : le fusible de l'appareil peut griller.

</details>

### Exercice 6 · ★★★★☆ — Les feux de la voiture

Deux phares identiques et deux feux arrière identiques sont branchés en dérivation sur la batterie. Chaque phare est traversé par $4{,}5\ \mathrm{A}$ et chaque feu arrière par $0{,}4\ \mathrm{A}$.

1. Pourquoi les lampes sont-elles en dérivation ?
2. Calculer l'intensité délivrée par la batterie.
3. Un phare grille. Quelle est la nouvelle intensité délivrée par la batterie ?
4. Le circuit est protégé par un fusible. Doit-on choisir $5\ \mathrm{A}$, $7{,}5\ \mathrm{A}$ ou $15\ \mathrm{A}$ ?

<details><summary>Corrigé</summary>

1. Si une lampe grille, les autres continuent d'éclairer.
2. $2 \times  4{,}5 + 2 \times  0{,}4 = 9{,}8\ \mathrm{A}$.
3. $9{,}8 - 4{,}5 = 5{,}3\ \mathrm{A}$.
4. $15\ \mathrm{A}$ : c'est la seule valeur supérieure à $9{,}8\ \mathrm{A}$.

</details>

### Exercice 7 · ★★★★★ — Un circuit à trois lampes

Une pile alimente la lampe $L_1$, placée dans la branche principale. Le courant se partage ensuite entre deux branches : l'une contient $L_2$, l'autre contient $L_3$. On mesure $I_1 = 320\ \mathrm{mA}$ dans $L_1$ et $I_2 = 0{,}19\ \mathrm{A}$ dans $L_2$.

1. Convertir $I_1$ en ampères.
2. Quelle est l'intensité délivrée par la pile ? Quelle loi utilise-t-on ?
3. Calculer l'intensité $I_3$ dans $L_3$.
4. $L_2$ et $L_3$ sont-elles identiques ? Justifier.
5. On dévisse $L_1$. Que se passe-t-il pour $L_2$ et $L_3$ ?
6. On revisse $L_1$ et on dévisse $L_2$. $L_3$ brille-t-elle encore ?

<details><summary>Corrigé</summary>

1. $320 \div 1\,000 = 0{,}32\ \mathrm{A}$.
2. $0{,}32\ \mathrm{A}$ : $L_1$ et la pile sont dans la même branche, où l'intensité est la même partout.
3. $I_3 = 0{,}32 - 0{,}19 = 0{,}13\ \mathrm{A}$.
4. Non : sinon, elles seraient traversées par la même intensité, $0{,}16\ \mathrm{A}$.
5. Elles s'éteignent : la branche principale est ouverte, aucun courant ne circule.
6. Oui : la boucle pile, $L_1$, $L_3$ est toujours fermée.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de l'intensité <details><summary>Réponse</summary>L'ampère, $\mathrm{A}$</details>
2. Appareil qui mesure l'intensité <details><summary>Réponse</summary>L'ampèremètre</details>
3. Un ampèremètre se branche… <details><summary>Réponse</summary>en série</details>
4. $1\ \mathrm{A}$ en $\mathrm{mA}$ <details><summary>Réponse</summary>$1\,000\ \mathrm{mA}$</details>
5. $0{,}3\ \mathrm{A}$ en $\mathrm{mA}$ <details><summary>Réponse</summary>$300\ \mathrm{mA}$</details>
6. $50\ \mathrm{mA}$ en $\mathrm{A}$ <details><summary>Réponse</summary>$0{,}05\ \mathrm{A}$</details>
7. Sens du courant hors du générateur <details><summary>Réponse</summary>De la borne $+$ vers la borne $-$</details>
8. En série, l'intensité est… <details><summary>Réponse</summary>la même partout</details>
9. En dérivation, les intensités des branches… <details><summary>Réponse</summary>s'ajoutent</details>
10. $I_1 = 0{,}2\ \mathrm{A}$ et $I_2 = 0{,}5\ \mathrm{A}$ : $I$ ? <details><summary>Réponse</summary>$0{,}2 + 0{,}5 = 0{,}7\ \mathrm{A}$</details>
11. $I = 0{,}9\ \mathrm{A}$ et $I_1 = 0{,}4\ \mathrm{A}$ : $I_2$ ? <details><summary>Réponse</summary>$0{,}9 - 0{,}4 = 0{,}5\ \mathrm{A}$</details>
12. Point où se rejoignent plusieurs fils <details><summary>Réponse</summary>Un nœud</details>
13. Appareil qui protège d'une surintensité <details><summary>Réponse</summary>Le fusible ou le disjoncteur</details>
14. Pile reliée borne à borne par un fil <details><summary>Réponse</summary>Court-circuit</details>

# Fiches méthodes

## Brancher un ampèremètre

1. Éteindre le générateur et ouvrir le circuit à l'endroit de la mesure.
2. Insérer l'ampèremètre **en série** : le courant entre par $\mathrm{A}$ et sort par $\mathrm{COM}$.
3. Choisir le plus grand calibre en courant continu, puis fermer le circuit.
4. Descendre au plus petit calibre qui reste supérieur à la valeur lue.

**Exemple d'application.** On lit $0{,}06\ \mathrm{A}$ sur le calibre $10\ \mathrm{A}$. On passe au calibre $200\ \mathrm{mA}$ et on lit $63{,}2\ \mathrm{mA}$ : la mesure est plus précise.

## Calculer une intensité dans un circuit

1. Suivre les fils depuis la borne $+$ : y a-t-il une seule boucle ou plusieurs ?
2. Une seule boucle : l'intensité est la même partout.
3. Plusieurs boucles : repérer les nœuds, puis écrire $I = I_1 + I_2$.
4. Mettre toutes les intensités dans la même unité et calculer.

**Exemple d'application.** Branche principale : $0{,}5\ \mathrm{A}$ ; première branche : $180\ \mathrm{mA}$, soit $0{,}18\ \mathrm{A}$. Seconde branche : $0{,}5 - 0{,}18 = 0{,}32\ \mathrm{A}$.

## Vérifier qu'une multiprise n'est pas en surcharge

1. Relever l'intensité de chaque appareil branché.
2. Les ajouter : les appareils sont en dérivation.
3. Comparer avec l'intensité maximale inscrite sur la multiprise.

**Exemple d'application.** Un four ($11\ \mathrm{A}$) et une cafetière ($4\ \mathrm{A}$) sur une multiprise de $16\ \mathrm{A}$ : $11 + 4 = 15\ \mathrm{A}$, c'est permis, mais on ne peut plus rien ajouter de puissant.
