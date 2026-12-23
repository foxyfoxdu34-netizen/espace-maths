# Cours

## 1. Racine carrée d'un nombre positif

**Définition.** Soit $a$ un nombre positif. La **racine carrée** de $a$, notée $\sqrt{a}$, est le nombre **positif** dont le carré est égal à $a$ :
$$\sqrt{a} \geq 0 \quad \text{et} \quad \left(\sqrt{a}\right)^2 = a.$$

> **Exemple.** $\sqrt{49} = 7$ car $7 \geq 0$ et $7^2 = 49$. $\sqrt{0{,}09} = 0{,}3$. $\left(\sqrt{5}\right)^2 = 5$.

- Un nombre strictement négatif n'a pas de racine carrée, car un carré n'est jamais négatif : $\sqrt{-4}$ n'existe pas.
- Pour $a$ **positif**, $\sqrt{a^2} = a$. Attention avec un nombre négatif : $\sqrt{(-3)^2} = \sqrt{9} = 3$.

**Carrés parfaits à connaître.**

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $n^2$ | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ | $49$ | $64$ | $81$ | $100$ | $121$ | $144$ |

> **Attention.** La racine carrée d'une somme n'est pas la somme des racines carrées : $\sqrt{9 + 16} = \sqrt{25} = 5$, alors que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.

## 2. Encadrer une racine carrée

Quand $a$ n'est pas un carré parfait, $\sqrt{a}$ n'est pas un entier. On l'encadre en utilisant la propriété suivante : deux nombres positifs sont rangés dans le même ordre que leurs carrés.

> **Exemple.** $49 < 52 < 64$, donc $7 < \sqrt{52} < 8$. Pour affiner : $7{,}2^2 = 51{,}84$ et $7{,}3^2 = 53{,}29$, donc $7{,}2 < \sqrt{52} < 7{,}3$.

La **valeur exacte** est $\sqrt{52}$. La calculatrice donne seulement une **valeur approchée** : $\sqrt{52} \approx 7{,}21$.

## 3. L'équation x² = a

**Propriété.** Soit $a$ un nombre.

- Si $a > 0$, l'équation $x^2 = a$ a **deux** solutions : $\sqrt{a}$ et $-\sqrt{a}$.
- Si $a = 0$, elle a une seule solution : $0$.
- Si $a < 0$, elle n'a aucune solution.

*Démonstration (cas $a > 0$).* L'équation s'écrit $x^2 - a = 0$, c'est-à-dire $x^2 - \left(\sqrt{a}\right)^2 = 0$. On factorise avec l'identité $A^2 - B^2 = (A - B)(A + B)$ :
$$\left(x - \sqrt{a}\right)\left(x + \sqrt{a}\right) = 0.$$
Un produit est nul si et seulement si l'un de ses facteurs est nul : $x = \sqrt{a}$ ou $x = -\sqrt{a}$. Si $a < 0$, il n'y a pas de solution, car un carré est toujours positif ou nul.

> **Exemple.** $x^2 = 36$ a pour solutions $6$ et $-6$. $x^2 = 7$ a pour solutions $\sqrt{7}$ et $-\sqrt{7}$. $x^2 = -9$ n'a pas de solution.

> **Attention.** « Résoudre $x^2 = 36$ » donne deux solutions, mais $\sqrt{36}$ désigne un seul nombre : $6$.

## 4. Résolution graphique de x² = a

Les points de coordonnées $(x\,;\,x^2)$ forment une courbe appelée **parabole**, symétrique par rapport à l'axe des ordonnées. Résoudre graphiquement $x^2 = a$, c'est chercher les **abscisses** des points de la parabole dont l'ordonnée est $a$, donc les points d'intersection avec la droite horizontale passant par $a$.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 284 254" role="img" aria-label="Parabole des points (x ; x²) coupée par la droite horizontale passant par 4 aux abscisses −2 et 2" style="width:100%;max-width:284px;height:auto" font-family="inherit">
<line x1="22" y1="232" x2="22" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="62" y1="232" x2="62" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="102" y1="232" x2="102" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="142" y1="232" x2="142" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="182" y1="232" x2="182" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="222" y1="232" x2="222" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="262" y1="232" x2="262" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="232" x2="262" y2="232" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="202" x2="262" y2="202" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="172" x2="262" y2="172" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="142" x2="262" y2="142" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="112" x2="262" y2="112" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="82" x2="262" y2="82" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="52" x2="262" y2="52" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="22" x2="262" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="202" x2="272" y2="202" stroke="currentColor" stroke-width="1.5"/>
<polygon points="272,202 263.7,198.5 263.7,205.5" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="142" y1="232" x2="142" y2="12" stroke="currentColor" stroke-width="1.5"/>
<polygon points="142,12 138.5,20.3 145.5,20.3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="22" y="217" text-anchor="middle" fill="currentColor" font-size="11">−3</text>
<text x="62" y="217" text-anchor="middle" fill="currentColor" font-size="11">−2</text>
<text x="102" y="217" text-anchor="middle" fill="currentColor" font-size="11">−1</text>
<text x="182" y="217" text-anchor="middle" fill="currentColor" font-size="11">1</text>
<text x="222" y="217" text-anchor="middle" fill="currentColor" font-size="11">2</text>
<text x="262" y="217" text-anchor="middle" fill="currentColor" font-size="11">3</text>
<text x="136" y="236" text-anchor="end" fill="currentColor" font-size="11">−1</text>
<text x="136" y="176" text-anchor="end" fill="currentColor" font-size="11">1</text>
<text x="136" y="146" text-anchor="end" fill="currentColor" font-size="11">2</text>
<text x="136" y="116" text-anchor="end" fill="currentColor" font-size="11">3</text>
<text x="136" y="86" text-anchor="end" fill="currentColor" font-size="11">4</text>
<text x="136" y="56" text-anchor="end" fill="currentColor" font-size="11">5</text>
<text x="136" y="26" text-anchor="end" fill="currentColor" font-size="11">6</text>
<text x="136" y="217" text-anchor="end" fill="currentColor" font-size="11">O</text>
<polyline points="44,22 47.3,33.8 50.6,45.2 53.8,56.2 57.1,66.8 60.4,77 63.6,86.8 66.9,96.2 70.1,105.2 73.4,113.8 76.7,122 79.9,129.8 83.2,137.2 86.5,144.2 89.7,150.8 93,157 96.3,162.8 99.5,168.2 102.8,173.2 106.1,177.8 109.3,182 112.6,185.8 115.9,189.2 119.1,192.2 122.4,194.8 125.7,197 128.9,198.8 132.2,200.2 135.5,201.2 138.7,201.8 142,202 145.3,201.8 148.5,201.2 151.8,200.2 155.1,198.8 158.3,197 161.6,194.8 164.9,192.2 168.1,189.2 171.4,185.8 174.7,182 177.9,177.8 181.2,173.2 184.5,168.2 187.7,162.8 191,157 194.3,150.8 197.5,144.2 200.8,137.2 204.1,129.8 207.3,122 210.6,113.8 213.9,105.2 217.1,96.2 220.4,86.8 223.6,77 226.9,66.8 230.2,56.2 233.4,45.2 236.7,33.8 240,22" fill="none" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<line x1="22" y1="82" x2="262" y2="82" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="62" y1="82" x2="62" y2="202" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
<ellipse cx="62" cy="82" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="70" y="75" text-anchor="start" fill="currentColor" font-size="14" font-style="italic"></text>
<line x1="222" y1="82" x2="222" y2="202" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
<ellipse cx="222" cy="82" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="230" y="75" text-anchor="start" fill="currentColor" font-size="14" font-style="italic"></text>
</svg>
</div>

> **Exemple.** Sur la figure, la droite horizontale passant par $4$ coupe la parabole en deux points, d'abscisses $-2$ et $2$ : les solutions de $x^2 = 4$ sont $-2$ et $2$. Une droite horizontale située sous l'axe des abscisses ne coupe pas la parabole : si $a < 0$, il n'y a pas de solution.

## 5. Problèmes avec des racines carrées

La racine carrée apparaît chaque fois qu'on cherche une longueur dont on connaît le carré.

- **Côté d'un carré** d'aire $\mathcal{A}$ : $c = \sqrt{\mathcal{A}}$.
- **Rayon d'un disque** d'aire $\mathcal{A}$ : $\pi r^2 = \mathcal{A}$ donne $r = \sqrt{\dfrac{\mathcal{A}}{\pi}}$.
- **Théorème de Pythagore** : dans un triangle $ABC$ rectangle en $A$, $BC^2 = AB^2 + AC^2$, donc $BC = \sqrt{AB^2 + AC^2}$.

> **Exemple.** La diagonale d'un carré de côté $1$ mesure $\sqrt{1^2 + 1^2} = \sqrt{2} \approx 1{,}41$.

Dans un problème de longueur, seule la solution **positive** de l'équation convient.

**Pour aller plus loin : la méthode de Héron.** Pour approcher $\sqrt{a}$, on part d'une valeur $x$, puis on la remplace par la moyenne de $x$ et de $\dfrac{a}{x}$, et on recommence. Pour $\sqrt{2}$ en partant de $1$, on obtient $1{,}5$, puis $\dfrac{17}{12} \approx 1{,}4167$, puis environ $1{,}41422$ : la précision augmente très vite.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Calculs directs

Calculer sans calculatrice : $\sqrt{81}$ ; $\sqrt{1}$ ; $\sqrt{0{,}25}$ ; $\left(\sqrt{13}\right)^2$ ; $\sqrt{8^2}$ ; $\sqrt{(-5)^2}$ ; $\sqrt{\dfrac{4}{9}}$.

<details><summary>Corrigé</summary>

$\sqrt{81} = 9$ ; $\sqrt{1} = 1$ ; $\sqrt{0{,}25} = 0{,}5$ ; $\left(\sqrt{13}\right)^2 = 13$ ; $\sqrt{8^2} = 8$ ; $\sqrt{(-5)^2} = \sqrt{25} = 5$ ; $\sqrt{\dfrac{4}{9}} = \dfrac{2}{3}$ car $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Entre deux entiers

Encadrer chaque nombre par deux entiers consécutifs : $\sqrt{30}$ ; $\sqrt{75}$ ; $\sqrt{110}$ ; $\sqrt{3}$.

<details><summary>Corrigé</summary>

- $25 < 30 < 36$ donc $5 < \sqrt{30} < 6$.
- $64 < 75 < 81$ donc $8 < \sqrt{75} < 9$.
- $100 < 110 < 121$ donc $10 < \sqrt{110} < 11$.
- $1 < 3 < 4$ donc $1 < \sqrt{3} < 2$.

</details>

### Exercice 3 · ★★☆☆☆ — Équations x² = a

Résoudre les équations.

- a) $x^2 = 100$
- b) $x^2 = 11$
- c) $x^2 = -1$
- d) $x^2 = 0$
- e) $x^2 = \dfrac{9}{25}$

<details><summary>Corrigé</summary>

a) Deux solutions : $10$ et $-10$.

b) Deux solutions : $\sqrt{11}$ et $-\sqrt{11}$.

c) Aucune solution, car $-1 < 0$.

d) Une seule solution : $0$.

e) Deux solutions : $\dfrac{3}{5}$ et $-\dfrac{3}{5}$.

</details>

### Exercice 4 · ★★☆☆☆ — Se ramener à x² = a

Résoudre les équations.

- a) $x^2 - 64 = 0$
- b) $3x^2 = 75$
- c) $x^2 + 10 = 6$
- d) $2x^2 - 5 = 9$

<details><summary>Corrigé</summary>

a) $x^2 = 64$ : solutions $8$ et $-8$.

b) $x^2 = 25$ : solutions $5$ et $-5$.

c) $x^2 = -4$ : aucune solution.

d) $2x^2 = 14$, donc $x^2 = 7$ : solutions $\sqrt{7}$ et $-\sqrt{7}$.

</details>

### Exercice 5 · ★★☆☆☆ — Le terrain carré

Un terrain carré a une aire de $1\,296$ m².

1. Quelle est la longueur d'un côté ?
2. Quelle longueur de clôture faut-il pour en faire le tour ?

<details><summary>Corrigé</summary>

1. Le côté $c$ vérifie $c^2 = 1\,296$ et $c > 0$, donc $c = \sqrt{1\,296} = 36$ m.
2. Périmètre : $4 \times 36 = 144$ m.

</details>

### Exercice 6 · ★★★☆☆ — La parabole

On a tracé la parabole formée des points $(x\,;\,x^2)$ pour $x$ compris entre $-3$ et $3$.

1. Quel est le point de la parabole d'abscisse $-1{,}5$ ?
2. Résoudre graphiquement $x^2 = 2$ : donner des valeurs approchées des solutions, puis leurs valeurs exactes.
3. Combien de solutions l'équation $x^2 = -1$ a-t-elle ? L'expliquer avec le graphique.

<details><summary>Corrigé</summary>

1. $(-1{,}5)^2 = 2{,}25$ : c'est le point $(-1{,}5\,;\,2{,}25)$.
2. La droite horizontale passant par $2$ coupe la parabole en deux points d'abscisses environ $-1{,}4$ et $1{,}4$. Les valeurs exactes sont $-\sqrt{2}$ et $\sqrt{2}$.
3. Aucune : la parabole est tout entière au-dessus de l'axe des abscisses (elle le touche en $0$), donc la droite horizontale passant par $-1$ ne la coupe pas.

</details>

### Exercice 7 · ★★★☆☆ — L'écran

La taille d'un écran est la longueur de sa diagonale. Un écran rectangulaire mesure $96$ cm de large et $54$ cm de haut.

1. Calculer sa diagonale, au dixième de centimètre près.
2. Un pouce vaut $2{,}54$ cm. Exprimer la taille de l'écran en pouces, à l'unité près.

<details><summary>Corrigé</summary>

1. Un rectangle a des angles droits. D'après le théorème de Pythagore, $d^2 = 96^2 + 54^2 = 9\,216 + 2\,916 = 12\,132$, donc $d = \sqrt{12\,132} \approx 110{,}1$ cm.
2. $\dfrac{110{,}1}{2{,}54} \approx 43$ : c'est un écran de $43$ pouces.

</details>

### Exercice 8 · ★★★☆☆ — Le bassin circulaire

Un bassin circulaire a une aire de $50$ m². Calculer son rayon au centimètre près.

<details><summary>Corrigé</summary>

$\pi r^2 = 50$ donc $r^2 = \dfrac{50}{\pi}$. Comme $r > 0$, $r = \sqrt{\dfrac{50}{\pi}} \approx 3{,}99$ m.

</details>

### Exercice 9 · ★★★★☆ — La chute d'une pierre

Quand on lâche une pierre sans vitesse initiale, la distance parcourue après $t$ secondes est environ $d = 4{,}9\,t^2$ mètres (on néglige l'air).

1. Quelle distance parcourt-elle en $2$ s ?
2. On lâche la pierre du haut d'un pont, à $60$ m au-dessus de l'eau. Au bout de combien de temps touche-t-elle l'eau ? Arrondir au dixième de seconde.
3. Si le pont est quatre fois plus haut, la chute dure-t-elle quatre fois plus longtemps ?

<details><summary>Corrigé</summary>

1. $4{,}9 \times 2^2 = 19{,}6$ m.
2. $4{,}9\,t^2 = 60$ donc $t^2 = \dfrac{60}{4{,}9}$ et, comme $t > 0$, $t = \sqrt{\dfrac{60}{4{,}9}} \approx 3{,}5$ s.
3. Non. Si $d$ est multipliée par $4$, $t^2$ est multiplié par $4$, donc $t$ est multiplié par $2$ : la chute dure seulement deux fois plus longtemps.

</details>

### Exercice 10 · ★★★★☆ — Un carré à agrandir

1. Le côté d'un carré mesure $5$ cm. On veut construire un carré d'aire double. Quelle est la mesure exacte de son côté ? Est-ce le double de $5$ cm ?
2. Montrer que le carré construit sur la **diagonale** du premier carré convient.

<details><summary>Corrigé</summary>

1. L'aire du premier carré est $25$ cm² ; le nouveau a une aire de $50$ cm², donc un côté de $\sqrt{50} \approx 7{,}07$ cm. Ce n'est pas $10$ cm : doubler le côté multiplierait l'aire par $4$.
2. D'après le théorème de Pythagore, la diagonale $d$ vérifie $d^2 = 5^2 + 5^2 = 50$. Le carré construit sur la diagonale a donc une aire de $50$ cm², le double de $25$ cm².

</details>

### Exercice 11 · ★★★★★ — La méthode de Héron

On veut approcher $\sqrt{10}$. On part de $x_1 = 3$, puis on calcule la moyenne de $x_1$ et de $\dfrac{10}{x_1}$.

1. Expliquer pourquoi $\sqrt{10}$ est compris entre $3$ et $\dfrac{10}{3}$.
2. Calculer $x_2 = \dfrac{1}{2}\left(3 + \dfrac{10}{3}\right)$ sous forme de fraction irréductible.
3. Calculer $x_3 = \dfrac{1}{2}\left(x_2 + \dfrac{10}{x_2}\right)$, en fraction puis en valeur approchée à $10^{-6}$ près. Comparer avec $\sqrt{10}$ donné par la calculatrice.

<details><summary>Corrigé</summary>

1. $3^2 = 9 < 10$ donc $3 < \sqrt{10}$. Et $\left(\dfrac{10}{3}\right)^2 = \dfrac{100}{9} > 10$, donc $\sqrt{10} < \dfrac{10}{3}$.
2. $x_2 = \dfrac{1}{2} \times \dfrac{19}{3} = \dfrac{19}{6}$.
3. $\dfrac{10}{x_2} = \dfrac{60}{19}$, donc $x_3 = \dfrac{1}{2}\left(\dfrac{19}{6} + \dfrac{60}{19}\right) = \dfrac{1}{2} \times \dfrac{361 + 360}{114} = \dfrac{721}{228} \approx 3{,}162281$. La calculatrice donne $\sqrt{10} \approx 3{,}162278$ : l'erreur est de l'ordre de $3$ millionièmes.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\sqrt{64}$ <details><summary>Réponse</summary>$8$</details>
2. $11^2$ <details><summary>Réponse</summary>$121$</details>
3. $\sqrt{144}$ <details><summary>Réponse</summary>$12$</details>
4. $\left(\sqrt{6}\right)^2$ <details><summary>Réponse</summary>$6$</details>
5. $\sqrt{0}$ <details><summary>Réponse</summary>$0$</details>
6. $\sqrt{-16}$ existe-t-elle ? <details><summary>Réponse</summary>Non, $-16$ est négatif.</details>
7. Solutions de $x^2 = 25$ <details><summary>Réponse</summary>$5$ et $-5$</details>
8. Solutions de $x^2 = -25$ <details><summary>Réponse</summary>Aucune solution</details>
9. Solutions de $x^2 = 5$ <details><summary>Réponse</summary>$\sqrt{5}$ et $-\sqrt{5}$</details>
10. Entre quels entiers consécutifs est $\sqrt{20}$ ? <details><summary>Réponse</summary>$4$ et $5$</details>
11. $\sqrt{36 + 64}$ <details><summary>Réponse</summary>$\sqrt{100} = 10$</details>
12. Côté d'un carré d'aire $49$ cm² <details><summary>Réponse</summary>$7$ cm</details>
13. $\sqrt{(-7)^2}$ <details><summary>Réponse</summary>$7$</details>
14. $\sqrt{0{,}01}$ <details><summary>Réponse</summary>$0{,}1$</details>
15. $\sqrt{4} + \sqrt{9}$ <details><summary>Réponse</summary>$2 + 3 = 5$</details>

# Fiches méthodes

## Résoudre une équation x² = a

1. Isoler $x^2$ dans un membre.
2. Regarder le signe de l'autre membre : strictement positif, nul ou strictement négatif.
3. Conclure : deux solutions $\sqrt{a}$ et $-\sqrt{a}$, la solution $0$, ou aucune solution.
4. Dans un problème de longueur, ne garder que la solution positive.

**Exemple.** $4x^2 - 1 = 35$ donne $4x^2 = 36$, puis $x^2 = 9$ : les solutions sont $3$ et $-3$.

## Encadrer une racine carrée

1. Chercher deux carrés parfaits consécutifs qui encadrent le nombre.
2. En déduire l'encadrement de la racine par deux entiers.
3. Pour plus de précision, tester les carrés des décimaux intermédiaires.

**Exemple.** $36 < 40 < 49$ donc $6 < \sqrt{40} < 7$. Puis $6{,}3^2 = 39{,}69$ et $6{,}4^2 = 40{,}96$, donc $6{,}3 < \sqrt{40} < 6{,}4$.

## Lire graphiquement les solutions de x² = a

1. Repérer $a$ sur l'axe des ordonnées et tracer la droite horizontale passant par ce point.
2. Marquer les points d'intersection avec la parabole.
3. Lire leurs **abscisses** : ce sont les solutions (deux nombres opposés si $a > 0$).

**Exemple.** Pour $a = 9$, on lit $-3$ et $3$.

## Retrouver une longueur à partir d'une aire

1. Écrire la formule de l'aire avec la longueur inconnue.
2. Isoler le carré de cette longueur.
3. Prendre la racine carrée (la longueur est positive), puis arrondir si besoin.

**Exemple.** Un disque a une aire de $200$ cm² : $r^2 = \dfrac{200}{\pi}$, donc $r = \sqrt{\dfrac{200}{\pi}} \approx 8{,}0$ cm.
