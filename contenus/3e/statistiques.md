# Cours

## 1. Effectifs, fréquences et effectifs cumulés croissants

**Vocabulaire.** Une **série statistique** est la liste des valeurs d'un **caractère** (note, taille, couleur…) relevées sur une **population**.

- L'**effectif** d'une valeur est le nombre de fois où elle apparaît. La somme des effectifs est l'**effectif total** $N$.
- La **fréquence** d'une valeur est $\dfrac{\text{effectif}}{N}$. C'est un nombre entre $0$ et $1$, souvent donné en pourcentage. La somme des fréquences vaut $1$.
- L'**effectif cumulé croissant** (ECC) d'une valeur est la somme des effectifs de toutes les valeurs **inférieures ou égales** à celle-ci.

**Exemple suivi dans tout le cours.** Voici les notes d'une classe de $25$ élèves.

| Note | $6$ | $8$ | $10$ | $12$ | $14$ | $16$ | $18$ |
|---|---|---|---|---|---|---|---|
| Effectif | $2$ | $3$ | $5$ | $6$ | $4$ | $3$ | $2$ |
| ECC | $2$ | $5$ | $10$ | $16$ | $20$ | $23$ | $25$ |

L'ECC de $12$ est $16$ : $16$ élèves ont eu $12$ ou moins. Le dernier ECC est toujours égal à l'effectif total. La fréquence de la note $12$ est $\dfrac{6}{25} = 0{,}24 = 24\,\%$.

## 2. Moyenne et étendue

**Définition.** La **moyenne** d'une série est la somme de toutes les valeurs divisée par l'effectif total. Avec un tableau d'effectifs, on multiplie chaque valeur par son effectif : c'est une moyenne **pondérée**.

> **Exemple.** La somme des notes est $6 \times 2 + 8 \times 3 + 10 \times 5$ $+ 12 \times 6 + 14 \times 4$ $+ 16 \times 3 + 18 \times 2 = 298$. La moyenne est $\dfrac{298}{25} = 11{,}92$.

**Définition.** L'**étendue** est la différence entre la plus grande et la plus petite valeur : elle mesure la **dispersion** de la série.

> **Exemple.** $18 - 6 = 12$.

## 3. Médiane

**Définition.** La **médiane** $M_e$ d'une série **rangée dans l'ordre croissant** partage la série en deux groupes de même effectif. Au moins la moitié des valeurs lui sont inférieures ou égales, et au moins la moitié lui sont supérieures ou égales.

- Si $N$ est **impair**, c'est la valeur centrale, de rang $\dfrac{N + 1}{2}$.
- Si $N$ est **pair**, on prend la moyenne des deux valeurs centrales, de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.

> **Exemple.** $N = 25$ : la médiane est la $13$ᵉ valeur. D'après les ECC, les valeurs de rangs $11$ à $16$ valent $12$, donc $M_e = 12$.

> **Exemple.** Série $3\,;\,5\,;\,8\,;\,9\,;\,14\,;\,20$ : $N = 6$, la médiane est $\dfrac{8 + 9}{2} = 8{,}5$.

**Moyenne ou médiane ?** La moyenne est sensible aux valeurs extrêmes, la médiane très peu. Si on remplace $20$ par $200$ dans la série précédente, la médiane reste $8{,}5$, mais la moyenne passe d'environ $9{,}8$ à environ $39{,}8$.

## 4. Quartiles

**Définitions.** La série étant rangée dans l'ordre croissant :

- le **premier quartile** $Q_1$ est la plus petite valeur de la série telle qu'**au moins $25\,\%$** des valeurs lui soient inférieures ou égales ;
- le **troisième quartile** $Q_3$ est la plus petite valeur de la série telle qu'**au moins $75\,\%$** des valeurs lui soient inférieures ou égales.

**Méthode.** On calcule $\dfrac{N}{4}$ et $\dfrac{3N}{4}$. Si le résultat est entier, c'est le rang du quartile ; sinon, on prend l'entier **immédiatement supérieur**.

> **Exemple.** $\dfrac{25}{4} = 6{,}25$ : $Q_1$ est la $7$ᵉ valeur, donc $Q_1 = 10$. $\dfrac{3 \times 25}{4} = 18{,}75$ : $Q_3$ est la $19$ᵉ valeur, donc $Q_3 = 14$.

L'**écart interquartile** $Q_3 - Q_1$ (ici $14 - 10 = 4$) mesure la dispersion de la moitié centrale de la série.

## 5. Boîte à moustaches

**Définition.** Une **boîte à moustaches** représente cinq valeurs sur un axe gradué : le minimum, $Q_1$, la médiane, $Q_3$ et le maximum.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 530 140" role="img" aria-label="Boîte à moustaches : minimum 6, premier quartile 10, médiane 12, troisième quartile 14, maximum 18" style="width:100%;max-width:530px;height:auto" font-family="inherit">
<line x1="8" y1="105" x2="524" y2="105" stroke="currentColor" stroke-width="1.5"/>
<polygon points="524,105 515.7,101.5 515.7,108.5" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="25" y1="100" x2="25" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="25" y="126" text-anchor="middle" fill="currentColor" font-size="12">4</text>
<line x1="85" y1="100" x2="85" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="85" y="126" text-anchor="middle" fill="currentColor" font-size="12">6</text>
<line x1="145" y1="100" x2="145" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="145" y="126" text-anchor="middle" fill="currentColor" font-size="12">8</text>
<line x1="205" y1="100" x2="205" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="205" y="126" text-anchor="middle" fill="currentColor" font-size="12">10</text>
<line x1="265" y1="100" x2="265" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="265" y="126" text-anchor="middle" fill="currentColor" font-size="12">12</text>
<line x1="325" y1="100" x2="325" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="325" y="126" text-anchor="middle" fill="currentColor" font-size="12">14</text>
<line x1="385" y1="100" x2="385" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="385" y="126" text-anchor="middle" fill="currentColor" font-size="12">16</text>
<line x1="445" y1="100" x2="445" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="445" y="126" text-anchor="middle" fill="currentColor" font-size="12">18</text>
<line x1="505" y1="100" x2="505" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="505" y="126" text-anchor="middle" fill="currentColor" font-size="12">20</text>
<line x1="85" y1="55" x2="205" y2="55" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<line x1="325" y1="55" x2="445" y2="55" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<line x1="85" y1="45" x2="85" y2="65" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<line x1="445" y1="45" x2="445" y2="65" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<polygon points="205,35 325,35 325,75 205,75" fill="var(--accent, #2563eb)" fill-opacity="0.12" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<line x1="265" y1="35" x2="265" y2="75" stroke="var(--accent, #2563eb)" stroke-width="3"/>
<text x="85" y="24" text-anchor="middle" fill="currentColor" font-size="13">Min</text>
<text x="205" y="24" text-anchor="middle" fill="currentColor" font-size="13">Q₁</text>
<text x="265" y="24" text-anchor="middle" fill="currentColor" font-size="13">Mₑ</text>
<text x="325" y="24" text-anchor="middle" fill="currentColor" font-size="13">Q₃</text>
<text x="445" y="24" text-anchor="middle" fill="currentColor" font-size="13">Max</text>
</svg>
</div>

- Le rectangle va de $Q_1$ à $Q_3$ : il contient environ la moitié centrale des valeurs.
- Un trait dans le rectangle marque la médiane.
- Les « moustaches » relient le rectangle au minimum et au maximum.

> **Attention.** Une boîte plus longue ne contient pas plus de valeurs : chaque partie représente environ un quart de l'effectif. Une partie longue indique des valeurs plus **dispersées**.

## 6. Interpréter, comparer et utiliser un tableur

Pour comparer deux séries, on compare d'abord une valeur **centrale** (médiane ou moyenne), puis la **dispersion** (étendue ou écart interquartile), et on formule une phrase dans le contexte.

**Avec un tableur**, si les données sont dans les cellules A1 à A25 :

| Indicateur | Formule |
|---|---|
| Moyenne | `=MOYENNE(A1:A25)` |
| Médiane | `=MEDIANE(A1:A25)` |
| Étendue | `=MAX(A1:A25)-MIN(A1:A25)` |
| Effectif de la valeur 12 | `=NB.SI(A1:A25;12)` |

**Attention aux présentations trompeuses.** Un axe vertical qui ne commence pas à $0$ exagère les différences ; une moyenne seule peut cacher de grands écarts.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Moyenne, étendue, médiane

Voici les temps, en minutes, mis par $7$ élèves pour venir au collège : $12$ ; $5$ ; $25$ ; $8$ ; $15$ ; $10$ ; $9$. Calculer la moyenne, l'étendue et la médiane.

<details><summary>Corrigé</summary>

- Moyenne : $\dfrac{12 + 5 + 25 + 8 + 15 + 10 + 9}{7} = \dfrac{84}{7} = 12$ min.
- Étendue : $25 - 5 = 20$ min.
- Série rangée : $5$ ; $8$ ; $9$ ; $10$ ; $12$ ; $15$ ; $25$. La $4$ᵉ valeur est la médiane : $10$ min.

</details>

### Exercice 2 · ★☆☆☆☆ — Effectifs cumulés

On a demandé à $40$ élèves le nombre de livres lus pendant l'été.

| Livres | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| Effectif | $6$ | $9$ | $11$ | $7$ | $5$ | $2$ |

1. Dresser le tableau des effectifs cumulés croissants.
2. Combien d'élèves ont lu au plus $2$ livres ? Au moins $3$ livres ?

<details><summary>Corrigé</summary>

1. ECC : $6$ ; $15$ ; $26$ ; $33$ ; $38$ ; $40$.
2. Au plus $2$ livres : $26$ élèves. Au moins $3$ livres : $40 - 26 = 14$ élèves.

</details>

### Exercice 3 · ★★☆☆☆ — Médiane et quartiles

On reprend la série de l'exercice 2.

1. Déterminer la médiane.
2. Déterminer $Q_1$ et $Q_3$.
3. Interpréter $Q_3$ par une phrase.

<details><summary>Corrigé</summary>

1. $N = 40$ : la médiane est la moyenne des $20$ᵉ et $21$ᵉ valeurs. D'après les ECC, les rangs $16$ à $26$ correspondent à $2$ : $M_e = 2$.
2. $\dfrac{40}{4} = 10$ : la $10$ᵉ valeur est $1$, donc $Q_1 = 1$. $\dfrac{3 \times 40}{4} = 30$ : la $30$ᵉ valeur est $3$, donc $Q_3 = 3$.
3. Au moins $75\,\%$ des élèves ont lu $3$ livres ou moins.

</details>

### Exercice 4 · ★★☆☆☆ — Moyenne pondérée et fréquence

On reprend toujours la série de l'exercice 2.

1. Calculer le nombre moyen de livres lus.
2. Quel pourcentage des élèves n'a lu aucun livre ?

<details><summary>Corrigé</summary>

1. Nombre total de livres : $0 \times 6 + 1 \times 9 + 2 \times 11$ $+ 3 \times 7 + 4 \times 5 + 5 \times 2 = 82$. Moyenne : $\dfrac{82}{40} = 2{,}05$ livres.
2. $\dfrac{6}{40} = 0{,}15 = 15\,\%$.

</details>

### Exercice 5 · ★★☆☆☆ — Lire une boîte à moustaches

Une boîte à moustaches représente les tailles, en centimètres, des joueuses d'un club : minimum $152$, $Q_1 = 160$, médiane $165$, $Q_3 = 172$, maximum $186$.

1. Calculer l'étendue et l'écart interquartile.
2. Dire si chaque affirmation est vraie : « au moins la moitié des joueuses mesurent $165$ cm ou plus » ; « la taille moyenne est $165$ cm » ; « au moins $75\,\%$ des joueuses mesurent $172$ cm ou moins ».

<details><summary>Corrigé</summary>

1. Étendue : $186 - 152 = 34$ cm. Écart interquartile : $172 - 160 = 12$ cm.
2. La première est vraie (définition de la médiane). La deuxième ne peut pas être affirmée : la boîte ne donne pas la moyenne. La troisième est vraie (définition de $Q_3$).

</details>

### Exercice 6 · ★★★☆☆ — Construire une boîte à moustaches

Un site compte ses ventes pendant $12$ jours : $14$ ; $20$ ; $17$ ; $9$ ; $25$ ; $17$ ; $31$ ; $12$ ; $18$ ; $22$ ; $15$ ; $28$.

1. Ranger la série et déterminer la médiane, $Q_1$ et $Q_3$.
2. Construire la boîte à moustaches (échelle : $1$ cm pour $2$ ventes, en commençant l'axe à $8$).

<details><summary>Corrigé</summary>

1. Série rangée : $9$ ; $12$ ; $14$ ; $15$ ; $17$ ; $17$ ; $18$ ; $20$ ; $22$ ; $25$ ; $28$ ; $31$. $N = 12$. Médiane : $\dfrac{17 + 18}{2} = 17{,}5$. $\dfrac{12}{4} = 3$ : $Q_1 = 14$. $\dfrac{3 \times 12}{4} = 9$ : $Q_3 = 22$.
2. Le rectangle va de $14$ à $22$, avec un trait à $17{,}5$ ; les moustaches vont jusqu'à $9$ et jusqu'à $31$. Sur l'axe, ces valeurs sont à $0{,}5$ cm, $3$ cm, $4{,}75$ cm, $7$ cm et $11{,}5$ cm du début.

</details>

### Exercice 7 · ★★★☆☆ — Comparer deux classes

Voici les résumés des notes de deux classes à un même contrôle.

| | Min | $Q_1$ | Médiane | $Q_3$ | Max | Moyenne |
|---|---|---|---|---|---|---|
| 3e A | $4$ | $8$ | $12$ | $15$ | $19$ | $11{,}6$ |
| 3e B | $7$ | $10$ | $12$ | $13$ | $16$ | $11{,}6$ |

1. Comparer les valeurs centrales des deux classes.
2. Comparer leur dispersion.
3. Dans quelle classe est-on sûr qu'au moins un quart des élèves ont $15$ ou plus ?

<details><summary>Corrigé</summary>

1. Les deux classes ont la même médiane ($12$) et la même moyenne ($11{,}6$).
2. Étendue : $15$ en 3e A et $9$ en 3e B. Écart interquartile : $7$ en 3e A et $3$ en 3e B. Les notes de la 3e B sont plus regroupées : la classe est plus homogène.
3. En 3e A : $Q_3 = 15$ est la plus petite valeur telle qu'au moins $75\,\%$ des notes lui soient inférieures ou égales ; moins de $75\,\%$ des notes sont donc strictement inférieures à $15$, et plus d'un quart valent $15$ ou plus. En 3e B, $Q_3 = 13$ : on ne peut pas l'affirmer (et au plus un quart des notes dépassent $13$).

</details>

### Exercice 8 · ★★★☆☆ — Les salaires

Dans une petite entreprise, les salaires mensuels nets sont : $1\,500$ € ($4$ personnes), $1\,800$ € ($3$ personnes), $2\,200$ € ($2$ personnes) et $7\,000$ € ($1$ personne).

1. Calculer le salaire moyen et le salaire médian.
2. Lequel décrit le mieux la situation d'un employé ordinaire ? Expliquer.
3. La personne la mieux payée est augmentée de $1\,000$ €. Que deviennent la moyenne et la médiane ?

<details><summary>Corrigé</summary>

1. Moyenne : le total est $4 \times 1\,500 + 3 \times 1\,800$ $+ 2 \times 2\,200 + 7\,000 = 22\,800$ €, donc la moyenne est $\dfrac{22\,800}{10} = 2\,280$ €. Médiane : moyenne des $5$ᵉ et $6$ᵉ valeurs, qui valent toutes deux $1\,800$ €, donc $1\,800$ €.
2. La médiane. Neuf personnes sur dix gagnent moins que la moyenne, tirée vers le haut par le salaire de $7\,000$ €.
3. La somme augmente de $1\,000$, donc la moyenne augmente de $100$ € et devient $2\,380$ €. La médiane ne change pas.

</details>

### Exercice 9 · ★★★★☆ — La note manquante

Après $5$ contrôles, Karim a $11{,}4$ de moyenne.

1. Quel est le total de ses points ?
2. Quelle note doit-il obtenir au sixième contrôle pour avoir $12$ de moyenne ?
3. Peut-il atteindre $13$ de moyenne après ce sixième contrôle (noté sur $20$) ?

<details><summary>Corrigé</summary>

1. $5 \times 11{,}4 = 57$ points.
2. Il faut un total de $6 \times 12 = 72$ points, donc $72 - 57 = 15$.
3. Il faudrait $6 \times 13 - 57 = 78 - 57 = 21$ : impossible. Sa meilleure moyenne possible est $\dfrac{77}{6} \approx 12{,}8$.

</details>

### Exercice 10 · ★★★★☆ — Un graphique trompeur

Une marque affiche un diagramme en barres de ses ventes : $980$ en 2024, $1\,000$ en 2025 et $1\,020$ en 2026. L'axe vertical commence à $960$.

1. Combien de fois la barre de 2026 est-elle plus haute que celle de 2024 sur le dessin ?
2. Quel est le vrai pourcentage d'augmentation entre 2024 et 2026 ? (arrondir au dixième)
3. Comment corriger ce graphique ?

<details><summary>Corrigé</summary>

1. Hauteurs dessinées : $980 - 960 = 20$ et $1\,020 - 960 = 60$. La barre de 2026 est $3$ fois plus haute.
2. $\dfrac{1\,020 - 980}{980} = \dfrac{40}{980} \approx 0{,}041$, soit environ $4{,}1\,\%$.
3. En faisant commencer l'axe vertical à $0$ : les barres auront presque la même hauteur.

</details>

### Exercice 11 · ★★★★★ — Construire une série

Trouver une série de $7$ nombres entiers, rangés dans l'ordre croissant, telle que : le minimum est $2$, l'étendue est $10$, $Q_1 = 4$, la médiane est $7$, $Q_3 = 9$ et la moyenne est $7$.

<details><summary>Corrigé</summary>

Maximum : $2 + 10 = 12$. Pour $N = 7$ : $\dfrac{7}{4} = 1{,}75$ donc $Q_1$ est la $2$ᵉ valeur ; la médiane est la $4$ᵉ ; $\dfrac{21}{4} = 5{,}25$ donc $Q_3$ est la $6$ᵉ valeur. La série s'écrit $2$ ; $4$ ; $a$ ; $7$ ; $b$ ; $9$ ; $12$ avec $4 \leq a \leq 7$ et $7 \leq b \leq 9$.

La somme doit être $7 \times 7 = 49$, donc $34 + a + b = 49$ et $a + b = 15$. Possibilités : $a = 6$ et $b = 9$, ou $a = 7$ et $b = 8$.

Par exemple : $2$ ; $4$ ; $6$ ; $7$ ; $9$ ; $9$ ; $12$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Moyenne de $8$, $12$ et $16$ <details><summary>Réponse</summary>$12$</details>
2. Étendue de $3\,;\,18\,;\,7\,;\,11$ <details><summary>Réponse</summary>$15$</details>
3. Médiane de $2\,;\,5\,;\,9\,;\,13\,;\,20$ <details><summary>Réponse</summary>$9$</details>
4. Médiane de $4\,;\,6\,;\,10\,;\,15$ <details><summary>Réponse</summary>$8$</details>
5. Médiane de $9\,;\,1\,;\,5$ <details><summary>Réponse</summary>$5$ (il faut d'abord ranger)</details>
6. $N = 20$ : rang de $Q_1$ <details><summary>Réponse</summary>$5$</details>
7. $N = 20$ : rang de $Q_3$ <details><summary>Réponse</summary>$15$</details>
8. $N = 30$ : rang de $Q_1$ <details><summary>Réponse</summary>$8$, car $30 \div 4 = 7{,}5$</details>
9. $N = 15$ : rang de la médiane <details><summary>Réponse</summary>$8$</details>
10. Effectif $6$ sur un total de $24$ : fréquence <details><summary>Réponse</summary>$0{,}25$, soit $25\,\%$</details>
11. Effectifs $3\,;\,4\,;\,8$ : effectifs cumulés croissants <details><summary>Réponse</summary>$3\,;\,7\,;\,15$</details>
12. Que marque le trait à l'intérieur de la boîte ? <details><summary>Réponse</summary>La médiane</details>
13. $Q_1 = 12$ et $Q_3 = 19$ : écart interquartile <details><summary>Réponse</summary>$7$</details>
14. Deux notes ont pour moyenne $13$ ; l'une est $11$. L'autre ? <details><summary>Réponse</summary>$15$</details>
15. Formule de tableur pour la moyenne de A1 à A10 <details><summary>Réponse</summary>`=MOYENNE(A1:A10)`</details>

# Fiches méthodes

## Déterminer la médiane avec les effectifs cumulés

1. Vérifier que les valeurs sont rangées et calculer les effectifs cumulés croissants.
2. Trouver le rang : $\dfrac{N + 1}{2}$ si $N$ est impair ; $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$ si $N$ est pair.
3. Chercher la première valeur dont l'ECC atteint ou dépasse ce rang.

**Exemple.** $N = 31$ : rang $16$. Si les ECC sont $5\,;\,14\,;\,22\,;\,31$, la médiane est la troisième valeur du tableau.

## Déterminer les quartiles

1. Calculer $\dfrac{N}{4}$ et $\dfrac{3N}{4}$.
2. Si le résultat n'est pas entier, prendre l'entier immédiatement supérieur.
3. Lire la valeur correspondant à ce rang avec les ECC. Un quartile est toujours une valeur de la série.

**Exemple.** $N = 18$ : $4{,}5$ donne le rang $5$ et $13{,}5$ donne le rang $14$.

## Construire une boîte à moustaches

1. Calculer minimum, $Q_1$, médiane, $Q_3$ et maximum.
2. Tracer un axe gradué **régulièrement** qui contient toutes ces valeurs.
3. Dessiner le rectangle de $Q_1$ à $Q_3$, le trait de la médiane, puis les moustaches.

**Exemple.** Pour l'exemple du cours : $6$ ; $10$ ; $12$ ; $14$ ; $18$.

## Comparer deux séries

1. Comparer les médianes (ou les moyennes) : quelle série a globalement les plus grandes valeurs ?
2. Comparer les étendues ou les écarts interquartiles : quelle série est la plus dispersée ?
3. Rédiger une conclusion dans le contexte, avec les nombres.

**Exemple.** « Les deux équipes ont la même médiane, mais l'équipe A est plus régulière, car son écart interquartile est plus petit. »
