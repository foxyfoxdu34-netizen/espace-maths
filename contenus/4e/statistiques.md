# Cours

## 1. Effectifs et fréquences

**Vocabulaire.** Une série statistique est une liste de **données**. L'**effectif** d'une valeur est le nombre de fois où elle apparaît. L'**effectif total** est le nombre de données.

**Fréquence** d'une valeur :
$$f = \frac{\text{effectif de la valeur}}{\text{effectif total}}.$$

On l'écrit sous forme de fraction, de nombre décimal ou de pourcentage. La somme des fréquences est égale à $1$ (ou $100\,\%$).

> **Exemple.** Dans une classe de $25$ élèves, $7$ viennent à vélo : la fréquence est $\dfrac{7}{25} = 0{,}28 = 28\,\%$.

## 2. Moyenne

**Moyenne simple.** On additionne toutes les données et on divise par leur nombre.

**Moyenne pondérée.** Quand une valeur apparaît plusieurs fois, on la multiplie par son effectif :
$$m = \frac{\text{somme des produits valeur} \times \text{effectif}}{\text{effectif total}}.$$

> **Exemple.** Nombre de livres lus dans le mois :
>
> | Livres | $0$ | $1$ | $2$ | $3$ | $4$ |
> |---|---|---|---|---|---|
> | Élèves | $3$ | $6$ | $5$ | $4$ | $2$ |
>
> Il y a $20$ élèves. Le total des livres est $0 \times 3 + 1 \times 6$ $+\ 2 \times 5 + 3 \times 4$ $+\ 4 \times 2 = 36$. La moyenne est $\dfrac{36}{20} = 1{,}8$ livre par élève.

**Interprétation.** Si les $36$ livres étaient partagés également, chaque élève en aurait lu $1{,}8$. La moyenne n'est pas toujours une valeur de la série.

> **Attention.** On divise par l'effectif total ($20$ élèves), pas par le nombre de valeurs différentes ($5$).

## 3. Médiane

**Définition.** On range les données dans l'ordre croissant. La **médiane** partage la série en deux groupes de même effectif : au moins la moitié des données lui sont inférieures ou égales, et au moins la moitié lui sont supérieures ou égales.

**Méthode.**

- Effectif total **impair** : la médiane est la donnée du milieu.
- Effectif total **pair** : on prend la moyenne des deux données du milieu.

> **Exemple.** $4$ ; $7$ ; $8$ ; $12$ ; $15$ : cinq données, la médiane est la $3^{\text{e}}$, c'est $8$.

> **Exemple.** $3$ ; $5$ ; $6$ ; $9$ ; $10$ ; $14$ : six données, la médiane est $\dfrac{6 + 9}{2} = 7{,}5$.

> **Attention.** Il faut **ranger** les données avant de chercher la médiane.

## 4. Étendue

**Définition.** L'**étendue** est la différence entre la plus grande et la plus petite donnée. Elle mesure la **dispersion** : plus elle est petite, plus les données sont resserrées.

On la calcule de la même façon avec une liste, un tableau, un diagramme en barres ou un diagramme circulaire. On soustrait des **valeurs**, pas des effectifs.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 360 190" width="360" height="190" role="img" aria-label="Diagramme circulaire" style="max-width:100%;min-width:360px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><path d="M 95 95 L 95 15 A 80 80 0 0 1 159.7 48 Z" fill="#27489b" stroke="#fff" stroke-width="2"/><rect x="200" y="24" width="14" height="14" fill="#27489b"/><text x="222" y="36" fill="#1e2333" text-anchor="start" >0 livre : 3 élèves</text><path d="M 95 95 L 159.7 48 A 80 80 0 0 1 119.7 171.1 Z" fill="#c98a1b" stroke="#fff" stroke-width="2"/><rect x="200" y="50" width="14" height="14" fill="#c98a1b"/><text x="222" y="62" fill="#1e2333" text-anchor="start" >1 livre : 6 élèves</text><path d="M 95 95 L 119.7 171.1 A 80 80 0 0 1 18.9 119.7 Z" fill="#2e7d54" stroke="#fff" stroke-width="2"/><rect x="200" y="76" width="14" height="14" fill="#2e7d54"/><text x="222" y="88" fill="#1e2333" text-anchor="start" >2 livres : 5 élèves</text><path d="M 95 95 L 18.9 119.7 A 80 80 0 0 1 48 30.3 Z" fill="#b3261e" stroke="#fff" stroke-width="2"/><rect x="200" y="102" width="14" height="14" fill="#b3261e"/><text x="222" y="114" fill="#1e2333" text-anchor="start" >3 livres : 4 élèves</text><path d="M 95 95 L 48 30.3 A 80 80 0 0 1 95 15 Z" fill="#6b46a8" stroke="#fff" stroke-width="2"/><rect x="200" y="128" width="14" height="14" fill="#6b46a8"/><text x="222" y="140" fill="#1e2333" text-anchor="start" >4 livres : 2 élèves</text></svg></div>

*La plus petite valeur est $0$ livre et la plus grande est $4$ livres : l'étendue est $4 - 0 = 4$ livres.*

## 5. Effet d'une valeur extrême

> **Exemple.** Salaires mensuels de cinq personnes, en euros : $1\,600$ ; $1\,700$ ; $1\,800$ ; $1\,900$ ; $2\,000$. La moyenne et la médiane valent $1\,800$ €. On ajoute une sixième personne qui gagne $9\,000$ €.
>
> - Moyenne : $\dfrac{9\,000 + 9\,000}{6} = 3\,000$ €.
> - Médiane : $\dfrac{1\,800 + 1\,900}{2} = 1\,850$ €.

La **moyenne** est très sensible à une valeur extrême ; la **médiane** change peu. Ici, la médiane décrit mieux le salaire d'une personne « ordinaire » du groupe.

## 6. Comparer des séries, utiliser un tableur

Pour comparer deux séries, on utilise un indicateur de **position** (moyenne ou médiane) et un indicateur de **dispersion** (étendue).

> **Exemple.** Deux élèves ont $12$ de moyenne. L'étendue des notes de Léa est $3$, celle de Tom est $14$ : les notes de Léa sont plus régulières.

**Avec un tableur.** Si les données sont dans les cellules A1 à A20 :

| Indicateur | Formule |
|---|---|
| Moyenne | `=MOYENNE(A1:A20)` |
| Médiane | `=MEDIANE(A1:A20)` |
| Étendue | `=MAX(A1:A20)-MIN(A1:A20)` |

# Exercices

### Exercice 1 · ★☆☆☆☆ — Moyenne, médiane, étendue

Températures relevées à midi pendant une semaine (en °C) : $12$ ; $15$ ; $9$ ; $14$ ; $16$ ; $11$ ; $14$.

Calculer la moyenne, la médiane et l'étendue.

<details><summary>Corrigé</summary>

Somme : $91$. Moyenne : $\dfrac{91}{7} = 13$ °C.

Dans l'ordre : $9$ ; $11$ ; $12$ ; $14$ ; $14$ ; $15$ ; $16$. La médiane est la $4^{\text{e}}$ donnée : $14$ °C.

Étendue : $16 - 9 = 7$ °C.

</details>

### Exercice 2 · ★☆☆☆☆ — Fréquences

Sur $40$ élèves interrogés, $18$ préfèrent l'été, $10$ le printemps, $8$ l'hiver et le reste l'automne.

1. Combien préfèrent l'automne ?
2. Calculer la fréquence de chaque réponse, en pourcentage.

<details><summary>Corrigé</summary>

1. $40 - 18 - 10 - 8 = 4$.
2. Été : $\dfrac{18}{40} = 45\,\%$. Printemps : $25\,\%$. Hiver : $20\,\%$. Automne : $10\,\%$. Le total est bien $100\,\%$.

</details>

### Exercice 3 · ★★☆☆☆ — Un tableau d'effectifs

| Nombre de frères et sœurs | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Effectif | $5$ | $9$ | $7$ | $3$ | $1$ |

1. Calculer l'effectif total.
2. Calculer la moyenne.
3. Calculer l'étendue.

<details><summary>Corrigé</summary>

1. $25$.
2. $\dfrac{0 + 9 + 14 + 9 + 4}{25} = \dfrac{36}{25} = 1{,}44$.
3. $4 - 0 = 4$.

</details>

### Exercice 4 · ★★☆☆☆ — Lire un diagramme

Le diagramme donne les pointures des joueuses d'une équipe.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 338 220" width="338" height="220" role="img" aria-label="Diagramme en barres" style="max-width:100%;min-width:338px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="40" y1="180" x2="324" y2="180" stroke="#e1ddd3" stroke-width="1" /><text x="34" y="184" fill="#676b78" text-anchor="end" font-size="11">0</text><line x1="40" y1="142.5" x2="324" y2="142.5" stroke="#e1ddd3" stroke-width="1" /><text x="34" y="146.5" fill="#676b78" text-anchor="end" font-size="11">1</text><line x1="40" y1="105" x2="324" y2="105" stroke="#e1ddd3" stroke-width="1" /><text x="34" y="109" fill="#676b78" text-anchor="end" font-size="11">2</text><line x1="40" y1="67.5" x2="324" y2="67.5" stroke="#e1ddd3" stroke-width="1" /><text x="34" y="71.5" fill="#676b78" text-anchor="end" font-size="11">3</text><line x1="40" y1="30" x2="324" y2="30" stroke="#e1ddd3" stroke-width="1" /><text x="34" y="34" fill="#676b78" text-anchor="end" font-size="11">4</text><rect x="50" y="142.5" width="26" height="37.5" fill="#27489b"/><text x="63" y="196" fill="#1e2333" text-anchor="middle" >36</text><rect x="94" y="67.5" width="26" height="112.5" fill="#27489b"/><text x="107" y="196" fill="#1e2333" text-anchor="middle" >37</text><rect x="138" y="30" width="26" height="150" fill="#27489b"/><text x="151" y="196" fill="#1e2333" text-anchor="middle" >38</text><rect x="182" y="105" width="26" height="75" fill="#27489b"/><text x="195" y="196" fill="#1e2333" text-anchor="middle" >39</text><rect x="226" y="180" width="26" height="0" fill="#27489b"/><text x="239" y="196" fill="#1e2333" text-anchor="middle" >40</text><rect x="270" y="105" width="26" height="75" fill="#27489b"/><text x="283" y="196" fill="#1e2333" text-anchor="middle" >41</text><line x1="40" y1="180" x2="324" y2="180" stroke="#1e2333" stroke-width="1.5" /><line x1="40" y1="20" x2="40" y2="180" stroke="#1e2333" stroke-width="1.5" /><text x="8" y="13" fill="#1e2333" text-anchor="start" font-size="11">Effectif</text><text x="324" y="213" fill="#1e2333" text-anchor="end" font-size="11">Pointure</text></svg></div>

1. Combien y a-t-il de joueuses ?
2. Quelle est la pointure moyenne ?
3. Quelle est l'étendue ?

<details><summary>Corrigé</summary>

1. $1 + 3 + 4 + 2 + 0 + 2 = 12$.
2. $36 \times 1 + 37 \times 3 + 38 \times 4$ $+\ 39 \times 2 + 41 \times 2 = 459$ et $\dfrac{459}{12} = 38{,}25$.
3. $41 - 36 = 5$.

</details>

### Exercice 5 · ★★☆☆☆ — Médiane d'une série paire

Durées de trajet, en minutes : $25$ ; $10$ ; $18$ ; $7$ ; $32$ ; $15$ ; $20$ ; $12$.

1. Déterminer la médiane.
2. Interpréter ce résultat par une phrase.

<details><summary>Corrigé</summary>

1. Dans l'ordre : $7$ ; $10$ ; $12$ ; $15$ ; $18$ ; $20$ ; $25$ ; $32$. Il y a $8$ données : on prend la moyenne de la $4^{\text{e}}$ et de la $5^{\text{e}}$. Médiane : $\dfrac{15 + 18}{2} = 16{,}5$ min.
2. La moitié des trajets durent moins de $16{,}5$ min et l'autre moitié durent plus.

</details>

### Exercice 6 · ★★★☆☆ — La note manquante

Sarah a eu $11$, $14$ et $9$ à trois contrôles de même coefficient.

1. Quelle est sa moyenne ?
2. Quelle note doit-elle avoir au quatrième pour obtenir $12$ de moyenne ?
3. Peut-elle atteindre $14$ de moyenne ? (Les notes sont sur $20$.)

<details><summary>Corrigé</summary>

1. $\dfrac{34}{3} \approx 11{,}3$.
2. Pour $12$ de moyenne sur $4$ notes, il faut un total de $48$ : $48 - 34 = 14$.
3. Il faudrait un total de $56$, donc une note de $22$ : c'est impossible.

</details>

### Exercice 7 · ★★★☆☆ — Une valeur de plus

Une équipe de basket a pour tailles (en cm) : $178$ ; $182$ ; $185$ ; $187$ ; $188$.

1. Calculer la moyenne et la médiane.
2. Un joueur de $220$ cm rejoint l'équipe. Recalculer les deux indicateurs.
3. Lequel a le plus changé ? Pourquoi ?

<details><summary>Corrigé</summary>

1. Moyenne : $\dfrac{920}{5} = 184$ cm. Médiane : $185$ cm.
2. Moyenne : $\dfrac{1\,140}{6} = 190$ cm. Médiane : $\dfrac{185 + 187}{2} = 186$ cm.
3. La moyenne augmente de $6$ cm, la médiane de $1$ cm. La moyenne tient compte de la valeur $220$, la médiane seulement de sa position.

</details>

### Exercice 8 · ★★★☆☆ — Vrai ou faux ?

1. La moyenne est toujours comprise entre la plus petite et la plus grande donnée.
2. La médiane est toujours une donnée de la série.
3. Si on ajoute $5$ à toutes les données, l'étendue augmente de $5$.

<details><summary>Corrigé</summary>

1. Vrai : la somme est comprise entre « effectif × plus petite » et « effectif × plus grande ».
2. Faux : pour $1$ et $4$, la médiane est $2{,}5$.
3. Faux : la plus grande et la plus petite augmentent toutes les deux de $5$, leur différence ne change pas.

</details>

### Exercice 9 · ★★★★☆ — Deux machines

Deux machines remplissent des sachets de $250$ g. On pèse $5$ sachets de chacune (en g).

- Machine A : $249$ ; $250$ ; $251$ ; $250$ ; $250$
- Machine B : $240$ ; $262$ ; $250$ ; $245$ ; $253$

1. Calculer la moyenne et l'étendue de chaque série.
2. Quelle machine est la mieux réglée ?

<details><summary>Corrigé</summary>

1. A : somme $1\,250$, moyenne $250$ g, étendue $2$ g. B : somme $1\,250$, moyenne $250$ g, étendue $22$ g.
2. Les moyennes sont égales, mais la machine A est beaucoup plus régulière : c'est la mieux réglée.

</details>

### Exercice 10 · ★★★★☆ — Moyenne de deux groupes

Dans une classe, les $12$ filles ont une moyenne de $13$ à un contrôle et les $18$ garçons une moyenne de $11$.

1. Expliquer pourquoi la moyenne de la classe n'est pas $12$.
2. Calculer la moyenne de la classe.

<details><summary>Corrigé</summary>

1. Les deux groupes n'ont pas le même effectif : le groupe le plus nombreux compte davantage.
2. Total des points : $12 \times 13 + 18 \times 11 = 156 + 198 = 354$. Moyenne : $\dfrac{354}{30} = 11{,}8$.

</details>

### Exercice 11 · ★★★★★ — Retrouver une série

Une série de cinq nombres entiers positifs a pour moyenne $6$, pour médiane $7$ et pour étendue $8$. Le plus petit nombre est $1$ et il n'apparaît qu'une fois. Les nombres sont tous différents.

1. Quelle est la somme des cinq nombres ?
2. Quel est le plus grand nombre ?
3. Trouver la série. Est-elle unique ?

<details><summary>Corrigé</summary>

1. $5 \times 6 = 30$.
2. $1 + 8 = 9$.
3. Dans l'ordre : $1$ ; $a$ ; $7$ ; $b$ ; $9$. Comme $b$ est un entier strictement compris entre $7$ et $9$, $b = 8$. Alors $a = 30 - 1 - 7 - 8 - 9 = 5$, qui est bien entre $1$ et $7$. La seule série possible est $1$ ; $5$ ; $7$ ; $8$ ; $9$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Moyenne de $8$ et $14$ <details><summary>Réponse</summary>$11$</details>
2. Moyenne de $5$, $7$ et $9$ <details><summary>Réponse</summary>$7$</details>
3. Étendue de $3$ ; $12$ ; $7$ <details><summary>Réponse</summary>$9$</details>
4. Médiane de $2$ ; $5$ ; $11$ <details><summary>Réponse</summary>$5$</details>
5. Médiane de $4$ ; $6$ ; $10$ ; $20$ <details><summary>Réponse</summary>$8$</details>
6. Médiane de $9$ ; $1$ ; $4$ <details><summary>Réponse</summary>$4$</details>
7. $6$ élèves sur $24$ : fréquence en pourcentage <details><summary>Réponse</summary>$25\,\%$</details>
8. $3$ sur $10$ : fréquence décimale <details><summary>Réponse</summary>$0{,}3$</details>
9. Somme de toutes les fréquences <details><summary>Réponse</summary>$1$</details>
10. Effectif total $30$, effectifs $12$, $8$ et … <details><summary>Réponse</summary>$10$</details>
11. $4$ données de moyenne $7$ : somme des données <details><summary>Réponse</summary>$28$</details>
12. $10$ (coefficient $1$) et $16$ (coefficient $2$) : moyenne <details><summary>Réponse</summary>$14$</details>
13. Quel indicateur change peu avec une valeur extrême ? <details><summary>Réponse</summary>La médiane</details>
14. Quel indicateur mesure la dispersion ? <details><summary>Réponse</summary>L'étendue</details>
15. $21$ données rangées : rang de la médiane <details><summary>Réponse</summary>La $11^{\text{e}}$</details>

# Fiches méthodes

## Calculer une moyenne pondérée

1. Multiplier chaque valeur par son effectif.
2. Additionner ces produits.
3. Diviser par l'effectif **total**.
4. Contrôler : la moyenne est comprise entre la plus petite et la plus grande valeur.

**Exemple.** $8$ (deux fois) et $11$ (quatre fois) : $\dfrac{8 \times 2 + 11 \times 4}{6} = \dfrac{60}{6} = 10$.

## Déterminer une médiane

1. Ranger toutes les données dans l'ordre croissant, avec les répétitions.
2. Compter les données.
3. Nombre impair : prendre celle du milieu. Nombre pair : faire la moyenne des deux du milieu.

**Exemple.** $13$ données : la médiane est la $7^{\text{e}}$ ($6$ avant, $6$ après).

## Calculer une étendue sur un graphique

1. Repérer la plus grande et la plus petite **valeur** qui ont un effectif non nul.
2. Les soustraire.

**Exemple.** Des barres pour les valeurs de $2$ à $9$ : l'étendue est $7$, quelle que soit la hauteur des barres.

## Comparer deux séries

1. Comparer les moyennes ou les médianes : quelle série a les valeurs les plus élevées ?
2. Comparer les étendues : quelle série est la plus régulière ?
3. Rédiger une conclusion avec le contexte.
