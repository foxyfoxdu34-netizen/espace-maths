# Cours

## 1. La résistance d'un dipôle

Tous les matériaux ne laissent pas passer le courant de la même façon :

- un **conducteur** le laisse bien passer : métaux, graphite, eau salée ;
- un **isolant** ne le laisse pas passer : plastique, verre, bois sec, air.

La **résistance** d'un dipôle, notée $R$, indique à quel point il s'oppose au passage du courant. Son unité est l'**ohm** ($\Omega$). $1\ \mathrm{k\Omega } = 1\,000\ \mathrm{\Omega }$.

On appelle aussi « résistance » un petit composant électronique qui sert à **limiter l'intensité** dans un circuit.

> **Exemple.** Un fil de cuivre de $1\ \mathrm{m}$ a une résistance bien plus petite que $1\ \mathrm{\Omega }$. Celle du corps humain est de quelques milliers d'ohms, et moins encore quand la peau est mouillée.

## 2. L'effet d'une résistance dans un circuit

Quand on ajoute une résistance **en série** dans un circuit, l'intensité **diminue** dans tout le circuit. Plus la résistance est grande, plus l'intensité est petite.

La place de la résistance dans la boucle n'a pas d'importance : l'intensité est la même partout.

> **Exemple.** Une lampe et une pile sont en série avec une résistance de $10\ \mathrm{\Omega }$. On la remplace par une résistance de $100\ \mathrm{\Omega }$ : la lampe brille beaucoup moins.

## 3. Mesurer une résistance

On mesure une résistance avec un **ohmmètre**. Le composant doit être **seul**, sorti du circuit. On choisit le plus petit calibre supérieur à la valeur.

> **Exemple.** L'ohmmètre indique $0{,}47$ sur le calibre $2\ \mathrm{k\Omega }$. La résistance vaut $0{,}47\ \mathrm{k\Omega }$, soit $0{,}47 \times  1\,000 = 470\ \mathrm{\Omega }$.

## 4. La loi d'Ohm

On fait varier la tension $U$ aux bornes d'une résistance et on mesure l'intensité $I$ qui la traverse. On trace $U$ en fonction de $I$ : c'est la **caractéristique** du dipôle.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 420 280" role="img" aria-label="Caractéristique d’une résistance : la tension est proportionnelle à l’intensité" style="width:100%;max-width:420px;height:auto" font-family="inherit">
<line x1="60" y1="240" x2="60.0" y2="29.0" stroke="currentColor" stroke-width="1.6"/><polygon points="60,20 65.0,29.0 55.0,29.0" fill="currentColor"/>
<line x1="60" y1="240" x2="391.0" y2="240.0" stroke="currentColor" stroke-width="1.6"/><polygon points="400,240 391.0,245.0 391.0,235.0" fill="currentColor"/>
<text x="70" y="24" text-anchor="start" fill="currentColor" font-size="13">U (V)</text>
<text x="400" y="258" text-anchor="end" fill="currentColor" font-size="13">I (mA)</text>
<line x1="120" y1="240" x2="120" y2="60" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="120" y="257" text-anchor="middle" fill="currentColor" font-size="12">20</text>
<line x1="180" y1="240" x2="180" y2="60" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="180" y="257" text-anchor="middle" fill="currentColor" font-size="12">40</text>
<line x1="240" y1="240" x2="240" y2="60" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="240" y="257" text-anchor="middle" fill="currentColor" font-size="12">60</text>
<line x1="300" y1="240" x2="300" y2="60" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="300" y="257" text-anchor="middle" fill="currentColor" font-size="12">80</text>
<line x1="60" y1="210" x2="300" y2="210" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="52" y="214" text-anchor="end" fill="currentColor" font-size="12">1</text>
<line x1="60" y1="180" x2="300" y2="180" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="52" y="184" text-anchor="end" fill="currentColor" font-size="12">2</text>
<line x1="60" y1="150" x2="300" y2="150" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="52" y="154" text-anchor="end" fill="currentColor" font-size="12">3</text>
<line x1="60" y1="120" x2="300" y2="120" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="52" y="124" text-anchor="end" fill="currentColor" font-size="12">4</text>
<line x1="60" y1="90" x2="300" y2="90" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="52" y="94" text-anchor="end" fill="currentColor" font-size="12">5</text>
<line x1="60" y1="60" x2="300" y2="60" stroke="currentColor" stroke-width="0.5" stroke-opacity=".35"/><text x="52" y="64" text-anchor="end" fill="currentColor" font-size="12">6</text>
<text x="52" y="250" text-anchor="end" fill="currentColor" font-size="12">0</text>
<line x1="60" y1="240" x2="300" y2="60" stroke="var(--accent, #2563eb)" stroke-width="2.6"/>
<circle cx="60" cy="240" r="4" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="var(--accent, #2563eb)" stroke-width="1.6"/>
<circle cx="120" cy="195" r="4" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="var(--accent, #2563eb)" stroke-width="1.6"/>
<circle cx="180" cy="150" r="4" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="var(--accent, #2563eb)" stroke-width="1.6"/>
<circle cx="240" cy="105" r="4" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="var(--accent, #2563eb)" stroke-width="1.6"/>
<circle cx="300" cy="60" r="4" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="var(--accent, #2563eb)" stroke-width="1.6"/>
</svg>
</div>

Les points sont alignés avec l'origine : la tension est **proportionnelle** à l'intensité. Le coefficient de proportionnalité est la résistance. C'est la **loi d'Ohm** :

$$U = R \times  I$$

avec $U$ en volts, $R$ en ohms et $I$ en **ampères**. On en déduit $R = \dfrac{U}{I}$ et $I = \dfrac{U}{R}$.

> **Exemple.** Sur le graphique, pour $I = 80\ \mathrm{mA} = 0{,}08\ \mathrm{A}$, on lit $U = 6\ \mathrm{V}$. La résistance vaut $R = \dfrac{6}{0{,}08} = 75\ \mathrm{\Omega }$.

## 5. L'effet Joule

Une résistance traversée par un courant **chauffe** : elle convertit de l'énergie électrique en énergie thermique. C'est l'**effet Joule**.

- Il est **utile** dans un radiateur, un grille-pain, une bouilloire.
- Il est **gênant** dans un ordinateur ou dans les fils : il gaspille de l'énergie et peut provoquer un incendie.

> **Exemple.** Une rallonge enroulée et très chargée chauffe et peut fondre : il faut la dérouler entièrement.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Conducteur ou isolant ?

Classer : cuivre, verre, mine de crayon (graphite), plastique, aluminium, bois sec.

<details><summary>Corrigé</summary>

Conducteurs : cuivre, mine de crayon, aluminium.

Isolants : verre, plastique, bois sec.

</details>

### Exercice 2 · ★☆☆☆☆ — Convertir des résistances

1. $2{,}2\ \mathrm{k\Omega }$ en $\Omega$
2. $680\ \mathrm{\Omega }$ en $\mathrm{k}\Omega$
3. $47\ \mathrm{k\Omega }$ en $\Omega$

<details><summary>Corrigé</summary>

1. $2{,}2 \times  1\,000 = 2\,200\ \mathrm{\Omega }$.
2. $680 \div 1\,000 = 0{,}68\ \mathrm{k\Omega }$.
3. $47 \times  1\,000 = 47\,000\ \mathrm{\Omega }$.

</details>

### Exercice 3 · ★★☆☆☆ — Appliquer la loi d'Ohm

1. Une résistance de $50\ \mathrm{\Omega }$ est traversée par $0{,}1\ \mathrm{A}$. Calculer la tension à ses bornes.
2. Une résistance a une tension de $12\ \mathrm{V}$ à ses bornes et est traversée par $0{,}4\ \mathrm{A}$. Calculer sa valeur.

<details><summary>Corrigé</summary>

1. $U = R \times  I = 50 \times  0{,}1 = 5\ \mathrm{V}$.
2. $R = \dfrac{U}{I} = \dfrac{12}{0{,}4} = 30\ \mathrm{\Omega }$.

</details>

### Exercice 4 · ★★☆☆☆ — Attention aux unités

Une résistance de $200\ \mathrm{\Omega }$ est traversée par un courant de $30\ \mathrm{mA}$.

1. Convertir l'intensité en ampères.
2. Calculer la tension.
3. Un élève trouve $6\,000\ \mathrm{V}$. Quelle erreur a-t-il faite ?

<details><summary>Corrigé</summary>

1. $30 \div 1\,000 = 0{,}03\ \mathrm{A}$.
2. $U = 200 \times  0{,}03 = 6\ \mathrm{V}$.
3. Il a oublié de convertir les milliampères en ampères.

</details>

### Exercice 5 · ★★★☆☆ — Exploiter des mesures

On étudie un dipôle.

| $U$ ($\mathrm{V}$) | $0$ | $2$ | $4$ | $6$ | $10$ |
|---|---|---|---|---|---|
| $I$ ($\mathrm{A}$) | $0$ | $0{,}05$ | $0{,}10$ | $0{,}15$ | $0{,}25$ |

1. La tension est-elle proportionnelle à l'intensité ? Justifier.
2. Calculer la résistance du dipôle.
3. Quelle serait l'intensité pour une tension de $8\ \mathrm{V}$ ?

<details><summary>Corrigé</summary>

1. Oui : $\dfrac{2}{0{,}05} = \dfrac{4}{0{,}10} = \dfrac{6}{0{,}15} = \dfrac{10}{0{,}25} = 40$.
2. $R = 40\ \mathrm{\Omega }$.
3. $I = \dfrac{8}{40} = 0{,}2\ \mathrm{A}$.

</details>

### Exercice 6 · ★★★★☆ — Protéger une DEL

Une diode électroluminescente (DEL) fonctionne avec une tension de $2\ \mathrm{V}$ et une intensité de $20\ \mathrm{mA}$. On veut l'alimenter avec une pile de $9\ \mathrm{V}$, en ajoutant une résistance en série.

1. Pourquoi ne peut-on pas brancher directement la DEL sur la pile ?
2. Quelle doit être la tension aux bornes de la résistance ?
3. Quelle est l'intensité dans la résistance ?
4. Calculer la valeur de la résistance.

<details><summary>Corrigé</summary>

1. La tension est trop grande : la DEL serait détruite.
2. Loi d'additivité des tensions : $9 - 2 = 7\ \mathrm{V}$.
3. $20\ \mathrm{mA}$, soit $0{,}02\ \mathrm{A}$ : l'intensité est la même partout en série.
4. $R = \dfrac{7}{0{,}02} = 350\ \mathrm{\Omega }$.

</details>

### Exercice 7 · ★★★★★ — Résistance et sécurité

La résistance du corps humain est d'environ $5\,000\ \mathrm{\Omega }$ quand la peau est sèche et $1\,000\ \mathrm{\Omega }$ quand elle est mouillée. Un courant de $30\ \mathrm{mA}$ peut arrêter la respiration.

1. Calculer l'intensité qui traverserait une personne à la peau sèche soumise à $230\ \mathrm{V}$.
2. Même question avec la peau mouillée.
3. Comparer ces valeurs à $30\ \mathrm{mA}$. Conclure.
4. Avec la peau mouillée, à partir de quelle tension l'intensité atteint-elle $30\ \mathrm{mA}$ ?
5. Pourquoi est-il interdit d'utiliser un sèche-cheveux dans son bain ?

<details><summary>Corrigé</summary>

1. $I = \dfrac{230}{5000} = 0{,}046\ \mathrm{A}$, soit $46\ \mathrm{mA}$.
2. $I = \dfrac{230}{1000} = 0{,}23\ \mathrm{A}$, soit $230\ \mathrm{mA}$.
3. Les deux valeurs dépassent $30\ \mathrm{mA}$ : la tension du secteur est toujours dangereuse, et l'eau aggrave le danger.
4. $U = 1\,000 \times  0{,}03 = 30\ \mathrm{V}$. C'est pourquoi on fixe la limite de sécurité un peu en dessous, à $24\ \mathrm{V}$.
5. L'eau diminue la résistance du corps, donc l'intensité serait très grande : c'est mortel.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de résistance <details><summary>Réponse</summary>L'ohm, $\Omega$</details>
2. Appareil qui mesure une résistance <details><summary>Réponse</summary>L'ohmmètre</details>
3. Loi d'Ohm <details><summary>Réponse</summary>$U = R \times  I$</details>
4. Dans la loi d'Ohm, $I$ s'exprime en… <details><summary>Réponse</summary>ampères</details>
5. $3\ \mathrm{k\Omega }$ en ohms <details><summary>Réponse</summary>$3\,000\ \mathrm{\Omega }$</details>
6. $R = 10\ \mathrm{\Omega }$ et $I = 0{,}5\ \mathrm{A}$ : $U$ ? <details><summary>Réponse</summary>$10 \times  0{,}5 = 5\ \mathrm{V}$</details>
7. $U = 6\ \mathrm{V}$ et $I = 0{,}2\ \mathrm{A}$ : $R$ ? <details><summary>Réponse</summary>$\dfrac{6}{0{,}2} = 30\ \mathrm{\Omega }$</details>
8. $U = 12\ \mathrm{V}$ et $R = 60\ \mathrm{\Omega }$ : $I$ ? <details><summary>Réponse</summary>$\dfrac{12}{60} = 0{,}2\ \mathrm{A}$</details>
9. On ajoute une résistance en série : l'intensité… <details><summary>Réponse</summary>diminue</details>
10. Le cuivre est-il un conducteur ? <details><summary>Réponse</summary>Oui</details>
11. Le plastique est-il un conducteur ? <details><summary>Réponse</summary>Non, c'est un isolant</details>
12. Caractéristique d'une résistance <details><summary>Réponse</summary>Une droite qui passe par l'origine</details>
13. Une résistance traversée par un courant… <details><summary>Réponse</summary>chauffe (effet Joule)</details>
14. Un appareil qui utilise l'effet Joule <details><summary>Réponse</summary>Le radiateur électrique, par exemple</details>

# Fiches méthodes

## Appliquer la loi d'Ohm

1. Noter les deux grandeurs connues avec leurs unités.
2. Convertir l'intensité en **ampères** et la résistance en **ohms**.
3. Choisir : $U = R \times  I$, ou $R = \dfrac{U}{I}$, ou $I = \dfrac{U}{R}$.
4. Calculer et écrire l'unité.

**Exemple d'application.** $U = 4{,}5\ \mathrm{V}$ et $R = 90\ \mathrm{\Omega }$ : $I = \dfrac{4{,}5}{90} = 0{,}05\ \mathrm{A}$, soit $50\ \mathrm{mA}$.

## Mesurer une résistance à l'ohmmètre

1. Sortir la résistance du circuit.
2. La brancher entre les bornes $\Omega$ et $\mathrm{COM}$ du multimètre.
3. Choisir le plus petit calibre supérieur à la valeur. Si l'écran affiche $1$ ou $\mathrm{OL}$, le calibre est trop petit.
4. Lire la valeur avec l'unité du calibre.

**Exemple d'application.** Sur le calibre $200\ \mathrm{\Omega }$, l'écran affiche $\mathrm{OL}$ ; sur $2\ \mathrm{k\Omega }$, il affiche $0{,}33$. La résistance vaut $0{,}33\ \mathrm{k\Omega }$, soit $330\ \mathrm{\Omega }$.

## Exploiter la caractéristique d'une résistance

1. Vérifier que les points sont alignés avec l'origine : la loi d'Ohm s'applique.
2. Choisir un point facile à lire sur la droite.
3. Lire $U$ et $I$, puis convertir $I$ en ampères.
4. Calculer $R = \dfrac{U}{I}$.

**Exemple d'application.** La droite passe par le point $50\ \mathrm{mA}$ et $5\ \mathrm{V}$ : $R = \dfrac{5}{0{,}05} = 100\ \mathrm{\Omega }$.
