# Cours

## 1. Lentilles minces convergentes

Une **lentille** est un objet transparent (verre, plastique) limité par deux faces dont l'une au moins est bombée. Une lentille **à bords minces** (plus épaisse au centre qu'au bord) est **convergente** : elle fait converger un faisceau de rayons parallèles. Une lentille à bords épais est divergente (non étudiée ici).

On modélise une lentille dont l'épaisseur est petite par une **lentille mince**, représentée par un segment vertical terminé par deux flèches orientées vers l'extérieur.

- L'**axe optique** est l'axe de symétrie de la lentille, perpendiculaire à celle-ci.
- Le **centre optique** $O$ est l'intersection de la lentille et de l'axe optique.

> **Exemple.** Une loupe, l'objectif d'un appareil photo, un verre de lunettes pour presbyte sont des lentilles convergentes : en les plaçant au soleil, on concentre la lumière en un point très lumineux.

## 2. Foyers et distance focale

- Un faisceau de rayons **parallèles à l'axe optique** converge, après la lentille, en un point de l'axe : le **foyer image** $F'$.
- Les rayons issus du **foyer objet** $F$ ressortent de la lentille **parallèles à l'axe optique**.
- $F$ et $F'$ sont **symétriques** par rapport à $O$.

La **distance focale** $f'$ est la distance entre le centre optique et le foyer image :

$$f' = OF' = OF$$

exprimée en mètres (souvent en centimètres ou millimètres). Plus la distance focale est petite, plus la lentille est convergente (plus elle est bombée).

**Déterminer $f'$ expérimentalement** : on forme sur un écran l'image d'un objet très éloigné (Soleil, fenêtre au fond de la salle) ; ses rayons arrivent quasiment parallèles, donc l'image nette se forme dans le plan du foyer image. La distance lentille-écran donne $f'$.

> **Exemple.** L'image nette d'un lampadaire situé à $50\ \mathrm{m}$ se forme à $10\ \mathrm{cm}$ derrière une lentille : $f' \approx 10\ \mathrm{cm}$. Le foyer objet $F$ est à $10\ \mathrm{cm}$ devant la lentille.

## 3. Les trois rayons particuliers

Pour construire une image, on utilise trois rayons dont on connaît le trajet à coup sûr :

1. un rayon passant par le **centre optique** $O$ **n'est pas dévié** ;
2. un rayon incident **parallèle à l'axe optique** ressort en passant par le **foyer image** $F'$ ;
3. un rayon incident passant par le **foyer objet** $F$ ressort **parallèle à l'axe optique**.

Deux de ces rayons suffisent ; le troisième sert de vérification.

> **Exemple.** Sur un schéma où $f' = 3{,}0\ \mathrm{cm}$, un rayon arrivant parallèlement à l'axe, à $1{,}0\ \mathrm{cm}$ au-dessus de lui, ressort de la lentille en se dirigeant vers le point $F'$ situé sur l'axe à $3{,}0\ \mathrm{cm}$ après $O$.

## 4. Construction de l'image réelle d'un objet réel

On considère un **objet plan** $AB$, perpendiculaire à l'axe, avec $A$ sur l'axe, placé **avant le foyer objet** $F$ (c'est-à-dire $OA > f'$).

**Construction** (à faire sur papier millimétré, à l'échelle) :

1. tracer l'axe optique, la lentille, placer $O$, $F$ et $F'$ ;
2. représenter l'objet $AB$ par une flèche verticale partant de l'axe ;
3. depuis $B$, tracer le rayon passant par $O$ (non dévié) ;
4. depuis $B$, tracer le rayon parallèle à l'axe, qui ressort en passant par $F'$ ;
5. l'intersection de ces deux rayons émergents est l'**image** $B'$ de $B$ ;
6. l'image $A'$ de $A$ est le point de l'axe à la verticale de $B'$ : l'image $A'B'$ est perpendiculaire à l'axe.

On lit alors la **position** de l'image (distance $OA'$), sa **taille** ($A'B'$) et son **sens**. L'image est **réelle** : on peut l'observer sur un écran placé en $A'$. Pour un objet réel placé avant $F$, l'image réelle est toujours **renversée**.

Quand l'objet se rapproche de $F$, l'image s'éloigne de la lentille et grandit :

| Position de l'objet | Image |
|---|---|
| très loin | dans le plan de $F'$, très petite |
| $OA > 2f'$ | plus petite que l'objet |
| $OA = 2f'$ | même taille, à $2f'$ derrière la lentille |
| $f' < OA < 2f'$ | plus grande que l'objet |
| en $F$ | rejetée à l'infini (rayons émergents parallèles) |
| entre $F$ et $O$ | pas d'image réelle (on observe une image agrandie à travers la lentille : c'est la loupe) |

> **Exemple.** Avec $f' = 4{,}0\ \mathrm{cm}$, un objet $AB = 2{,}0\ \mathrm{cm}$ placé à $OA = 12{,}0\ \mathrm{cm}$ : la construction à l'échelle donne une image renversée située à $OA' = 6{,}0\ \mathrm{cm}$ derrière la lentille, de taille $A'B' = 1{,}0\ \mathrm{cm}$.

## 5. Grandissement et théorème de Thalès

Le **grandissement** $\gamma$ compare la taille de l'image à celle de l'objet :

$$\gamma = \frac{A'B'}{AB}$$

$\gamma$ n'a pas d'unité. Si $\gamma > 1$, l'image est plus grande que l'objet ; si $\gamma < 1$, elle est plus petite. (En classe de première, on utilisera des grandeurs algébriques et $\gamma$ sera négatif pour une image renversée.)

**Expression géométrique.** Le rayon $BB'$ passe par $O$. Les droites $(AB)$ et $(A'B')$ sont parallèles (toutes deux perpendiculaires à l'axe), et les droites $(AA')$ et $(BB')$ se coupent en $O$. D'après le **théorème de Thalès** dans les triangles $OAB$ et $OA'B'$ :

$$\gamma = \frac{A'B'}{AB} = \frac{OA'}{OA}$$

De même, le rayon émergent passe par $F'$ et par le point $I$ de la lentille tel que $OI = AB$. Dans les triangles $F'OI$ et $F'A'B'$ :

$$\frac{A'B'}{OI} = \frac{F'A'}{OF'} \quad \text{donc} \quad \gamma = \frac{F'A'}{f'}$$

> **Exemple.** Dans l'exemple précédent : $\gamma = \dfrac{OA'}{OA} = \dfrac{6{,}0}{12{,}0} = 0{,}50$, donc $A'B' = 0{,}50 \times 2{,}0 = 1{,}0\ \mathrm{cm}$. Vérification avec la seconde relation : $F'A' = 6{,}0 - 4{,}0 = 2{,}0\ \mathrm{cm}$ et $\dfrac{2{,}0}{4{,}0} = 0{,}50$.

## 6. L'œil et le modèle de l'œil réduit

L'œil forme sur la **rétine** une image réelle et renversée des objets observés ; le cerveau la « redresse ». On le modélise par l'**œil réduit** :

| Œil réel | Modèle de l'œil réduit |
|---|---|
| iris (et pupille) | **diaphragme** : règle la quantité de lumière qui entre |
| cristallin (et cornée) | **lentille mince convergente** |
| rétine | **écran**, où doit se former l'image |

Dans l'œil, la distance lentille-écran est **fixe** (environ $17\ \mathrm{mm}$). Pour voir nettement des objets à des distances différentes, le **cristallin se déforme** : il se bombe pour voir de près, ce qui diminue sa distance focale. C'est l'**accommodation**. Au repos, l'œil normal voit nettement les objets éloignés : son foyer image est sur la rétine.

La taille de l'image sur la rétine se calcule avec le théorème de Thalès, grâce au rayon non dévié passant par le centre optique.

> **Exemple.** Un arbre de $10\ \mathrm{m}$ de haut est observé à $50\ \mathrm{m}$. Avec une distance cristallin-rétine de $17\ \mathrm{mm}$ : $A'B' = AB \times \dfrac{OA'}{OA} = 10 \times \dfrac{17 \times 10^{-3}}{50} = 3{,}4 \times 10^{-3}\ \mathrm{m}$, soit $3{,}4\ \mathrm{mm}$, image renversée.

# Exercices

### Exercice 1 · ★☆☆☆☆

Une lentille convergente a une distance focale $f' = 5{,}0\ \mathrm{cm}$.

1. Où sont situés ses foyers $F$ et $F'$ ?
2. Décrire le trajet, après la lentille, d'un rayon arrivant parallèlement à l'axe optique, puis d'un rayon passant par $O$.

<details><summary>Corrigé</summary>

1. Sur l'axe optique, de part et d'autre de la lentille, à $5{,}0\ \mathrm{cm}$ de $O$ : $F$ du côté de la lumière incidente, $F'$ de l'autre côté.

2. Le rayon parallèle à l'axe ressort en passant par $F'$. Le rayon passant par $O$ n'est pas dévié.

</details>

### Exercice 2 · ★★☆☆☆

Au banc optique, un objet de hauteur $AB = 3{,}0\ \mathrm{cm}$ donne sur l'écran une image nette de hauteur $A'B' = 7{,}5\ \mathrm{cm}$. L'objet est à $OA = 7{,}0\ \mathrm{cm}$ de la lentille.

1. Calculer le grandissement. L'image est-elle agrandie ?
2. À l'aide du théorème de Thalès, calculer la distance $OA'$ entre la lentille et l'écran.

<details><summary>Corrigé</summary>

1. $\gamma = \dfrac{A'B'}{AB} = \dfrac{7{,}5}{3{,}0} = 2{,}5 > 1$ : l'image est agrandie.

2. $\gamma = \dfrac{OA'}{OA}$, donc $OA' = \gamma \times OA = 2{,}5 \times 7{,}0 = 17{,}5\ \mathrm{cm}$.

</details>

### Exercice 3 · ★★☆☆☆

On veut construire l'image d'un objet $AB = 1{,}5\ \mathrm{cm}$ placé à $OA = 9{,}0\ \mathrm{cm}$ d'une lentille de distance focale $f' = 3{,}0\ \mathrm{cm}$.

1. Décrire les étapes de la construction à l'échelle 1.
2. On lit $OA' = 4{,}5\ \mathrm{cm}$. Calculer le grandissement et la taille de l'image. Préciser son sens.
3. Ce résultat est-il cohérent avec la position de l'objet par rapport à $F$ et à $2f'$ ?

<details><summary>Corrigé</summary>

1. Tracer l'axe, la lentille, placer $O$, $F$ à $3{,}0\ \mathrm{cm}$ avant $O$ et $F'$ à $3{,}0\ \mathrm{cm}$ après. Placer $A$ sur l'axe à $9{,}0\ \mathrm{cm}$ avant $O$ et $B$ à $1{,}5\ \mathrm{cm}$ au-dessus. Tracer depuis $B$ le rayon passant par $O$ (non dévié) et le rayon parallèle à l'axe, qui ressort par $F'$. Leur intersection est $B'$ ; $A'$ est sur l'axe à la verticale de $B'$.

2. $\gamma = \dfrac{OA'}{OA} = \dfrac{4{,}5}{9{,}0} = 0{,}50$ ; $A'B' = 0{,}50 \times 1{,}5 = 0{,}75\ \mathrm{cm}$. L'image est réelle et renversée ($B'$ est sous l'axe).

3. Oui : $OA = 9{,}0\ \mathrm{cm} > 2f' = 6{,}0\ \mathrm{cm}$, donc l'image doit être plus petite que l'objet, ce qui est le cas.

</details>

### Exercice 4 · ★★★☆☆

Au banc optique, une lentille de distance focale $f' = 10{,}0\ \mathrm{cm}$ est placée à $30{,}0\ \mathrm{cm}$ d'un objet lumineux de hauteur $2{,}0\ \mathrm{cm}$. L'image est nette sur un écran placé à $15{,}0\ \mathrm{cm}$ derrière la lentille.

1. Calculer le grandissement à l'aide des distances, puis la taille de l'image.
2. Vérifier ce résultat avec la relation $\gamma = \dfrac{F'A'}{f'}$.
3. On rapproche l'objet à $15{,}0\ \mathrm{cm}$ de la lentille. Sans calcul, que devient l'image ? (On pourra utiliser une propriété du retour inverse de la lumière : on peut échanger objet et image.)

<details><summary>Corrigé</summary>

1. $\gamma = \dfrac{OA'}{OA} = \dfrac{15{,}0}{30{,}0} = 0{,}500$ ; $A'B' = 0{,}500 \times 2{,}0 = 1{,}0\ \mathrm{cm}$.

2. $F'A' = OA' - OF' = 15{,}0 - 10{,}0 = 5{,}0\ \mathrm{cm}$ et $\dfrac{5{,}0}{10{,}0} = 0{,}50$ : les deux relations concordent.

3. En échangeant les rôles de l'objet et de l'image, l'image nette se forme à $30{,}0\ \mathrm{cm}$ derrière la lentille. Le grandissement vaut alors $\dfrac{30{,}0}{15{,}0} = 2{,}0$ : l'image, renversée, mesure $4{,}0\ \mathrm{cm}$.

</details>

### Exercice 5 · ★★★☆☆

Une élève observe une tour de $30\ \mathrm{m}$ de haut située à $200\ \mathrm{m}$. On modélise son œil par l'œil réduit, avec une distance lentille-rétine de $17\ \mathrm{mm}$.

1. À quels éléments de l'œil correspondent le diaphragme, la lentille et l'écran du modèle ?
2. Calculer la taille de l'image de la tour sur la rétine. Est-elle droite ou renversée ?
3. L'élève regarde ensuite son téléphone, tout proche. Comment l'œil s'adapte-t-il pour que l'image reste nette sur la rétine ?

<details><summary>Corrigé</summary>

1. Diaphragme : iris ; lentille : cristallin ; écran : rétine.

2. Par Thalès (rayon passant par le centre optique) : $A'B' = AB \times \dfrac{OA'}{OA} = 30 \times \dfrac{17 \times 10^{-3}}{200} \approx 2{,}6 \times 10^{-3}\ \mathrm{m}$, soit environ $2{,}6\ \mathrm{mm}$. L'image est renversée.

3. La distance cristallin-rétine ne change pas. Le cristallin se bombe : sa distance focale diminue, ce qui ramène l'image sur la rétine. C'est l'accommodation.

</details>

### Exercice 6 · ★★★★☆

Un appareil photo est modélisé par une lentille (l'objectif) de distance focale $f' = 50{,}0\ \mathrm{mm}$ et un capteur de hauteur $24\ \mathrm{mm}$ jouant le rôle d'écran. On photographie une personne de $1{,}80\ \mathrm{m}$ située à $5{,}00\ \mathrm{m}$. Pour obtenir une image nette, le capteur est placé à $50{,}5\ \mathrm{mm}$ de l'objectif.

1. Expliquer pourquoi le capteur est presque dans le plan du foyer image.
2. Calculer la hauteur de l'image de la personne sur le capteur. La personne entre-t-elle en entier dans la photo ?
3. Vérifier la cohérence avec la relation $\gamma = \dfrac{F'A'}{f'}$.
4. Quel élément de l'appareil joue le rôle de l'iris ? Qu'est-ce qui, dans l'appareil, remplace l'accommodation ?

<details><summary>Corrigé</summary>

1. La personne est très loin par rapport à $f'$ ($5{,}00\ \mathrm{m}$ contre $5{,}00\ \mathrm{cm}$) : les rayons issus d'un même point arrivent presque parallèles, et l'image se forme très près de $F'$.

2. $\gamma = \dfrac{OA'}{OA} = \dfrac{50{,}5 \times 10^{-3}}{5{,}00} = 1{,}01 \times 10^{-2}$ ; $A'B' = 1{,}80 \times 1{,}01 \times 10^{-2} \approx 1{,}82 \times 10^{-2}\ \mathrm{m} = 18{,}2\ \mathrm{mm}$. Comme $18{,}2\ \mathrm{mm} < 24\ \mathrm{mm}$, la personne entre en entier.

3. $F'A' = 50{,}5 - 50{,}0 = 0{,}5\ \mathrm{mm}$ et $\dfrac{0{,}5}{50{,}0} = 1 \times 10^{-2}$ : on retrouve le même grandissement, à la précision des données près.

4. Le diaphragme de l'objectif joue le rôle de l'iris. Pour faire la mise au point, l'appareil ne déforme pas sa lentille : il **déplace l'objectif** par rapport au capteur.

</details>

### Exercice 7 · ★★★★★

Une lentille de distance focale $f' = 5{,}0\ \mathrm{cm}$ forme l'image réelle $A'B'$ d'un objet $AB = 2{,}0\ \mathrm{cm}$ placé à $OA = 15{,}0\ \mathrm{cm}$.

1. En utilisant les deux relations de Thalès du cours, montrer que la distance $x = OA'$ vérifie $\dfrac{x}{15{,}0} = \dfrac{x - 5{,}0}{5{,}0}$.
2. Résoudre cette équation. En déduire le grandissement et la taille de l'image.
3. Reprendre le raisonnement pour un objet placé à $OA = 7{,}5\ \mathrm{cm}$. Comparer avec la question 2 et commenter.
4. Montrer qu'il n'y a pas de solution pour $OA = 5{,}0\ \mathrm{cm}$. Interpréter à l'aide de la construction.

<details><summary>Corrigé</summary>

1. Triangles $OAB$ et $OA'B'$ : $\gamma = \dfrac{OA'}{OA} = \dfrac{x}{15{,}0}$. Triangles $F'OI$ et $F'A'B'$ : $\gamma = \dfrac{F'A'}{OF'} = \dfrac{x - 5{,}0}{5{,}0}$. Les deux expressions du même grandissement sont égales.

2. $5{,}0\,x = 15{,}0\,(x - 5{,}0)$, soit $5{,}0\,x = 15{,}0\,x - 75$, donc $10{,}0\,x = 75$ et $x = 7{,}5\ \mathrm{cm}$. $\gamma = \dfrac{7{,}5}{15{,}0} = 0{,}50$ et $A'B' = 0{,}50 \times 2{,}0 = 1{,}0\ \mathrm{cm}$.

3. $\dfrac{x}{7{,}5} = \dfrac{x - 5{,}0}{5{,}0}$ donne $5{,}0\,x = 7{,}5\,x - 37{,}5$, soit $2{,}5\,x = 37{,}5$ et $x = 15{,}0\ \mathrm{cm}$. $\gamma = \dfrac{15{,}0}{7{,}5} = 2{,}0$ et $A'B' = 4{,}0\ \mathrm{cm}$. Les positions de l'objet et de l'image sont échangées par rapport à la question 2 (retour inverse de la lumière), et le grandissement est inversé.

4. $\dfrac{x}{5{,}0} = \dfrac{x - 5{,}0}{5{,}0}$ donne $x = x - 5{,}0$, soit $0 = -5{,}0$ : impossible. L'objet est dans le plan du foyer objet $F$ : les rayons issus de $B$ ressortent tous parallèles entre eux (le rayon passant par $O$ et celui passant par $F'$ ne se coupent pas). L'image est rejetée à l'infini, aucun écran ne peut la recueillir.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Comment reconnaît-on une lentille convergente au toucher ? <details><summary>Réponse</summary>Elle a les bords minces (plus épaisse au centre)</details>
2. Que devient un rayon passant par le centre optique ? <details><summary>Réponse</summary>Il n'est pas dévié</details>
3. Que devient un rayon incident parallèle à l'axe optique ? <details><summary>Réponse</summary>Il ressort en passant par le foyer image $F'$</details>
4. Que devient un rayon incident passant par le foyer objet $F$ ? <details><summary>Réponse</summary>Il ressort parallèle à l'axe optique</details>
5. Définition de la distance focale <details><summary>Réponse</summary>$f' = OF'$</details>
6. Position de $F$ par rapport à $F'$ <details><summary>Réponse</summary>Symétrique par rapport à $O$</details>
7. Où se forme l'image d'un objet très éloigné ? <details><summary>Réponse</summary>Dans le plan du foyer image $F'$</details>
8. Combien de rayons particuliers suffisent pour construire $B'$ ? <details><summary>Réponse</summary>Deux</details>
9. Définition du grandissement <details><summary>Réponse</summary>$\gamma = A'B' / AB$</details>
10. Expression de $\gamma$ avec les distances à la lentille <details><summary>Réponse</summary>$\gamma = OA' / OA$ (théorème de Thalès)</details>
11. $OA = 20\ \mathrm{cm}$, $OA' = 5{,}0\ \mathrm{cm}$ : $\gamma$ ? <details><summary>Réponse</summary>$0{,}25$</details>
12. Sens de l'image réelle d'un objet réel <details><summary>Réponse</summary>Renversée</details>
13. Objet placé à $2f'$ : taille de l'image ? <details><summary>Réponse</summary>Égale à celle de l'objet ($\gamma = 1$)</details>
14. Œil réduit : rôles de l'iris, du cristallin, de la rétine <details><summary>Réponse</summary>Diaphragme, lentille convergente, écran</details>
15. Qu'est-ce que l'accommodation ? <details><summary>Réponse</summary>La déformation du cristallin qui modifie sa distance focale pour former une image nette sur la rétine</details>

# Fiches méthodes

## Construire l'image d'un objet par une lentille convergente

1. Choisir une échelle qui fait tenir l'objet, la lentille et l'image sur la feuille.
2. Tracer l'axe optique, la lentille, placer $O$, puis $F$ et $F'$ à la distance $f'$ de part et d'autre.
3. Tracer l'objet $AB$, $A$ sur l'axe.
4. Depuis $B$ : rayon passant par $O$ (non dévié), rayon parallèle à l'axe (ressort par $F'$) ; éventuellement rayon passant par $F$ (ressort parallèle à l'axe) pour vérifier.
5. Placer $B'$ à l'intersection des rayons émergents, puis $A'$ sur l'axe à sa verticale.
6. Mesurer $OA'$ et $A'B'$, puis convertir avec l'échelle.

**Exemple d'application.** $f' = 2{,}0\ \mathrm{cm}$, objet de $1{,}0\ \mathrm{cm}$ à $OA = 4{,}0\ \mathrm{cm}$ (soit $2f'$) : on lit $OA' = 4{,}0\ \mathrm{cm}$ et $A'B' = 1{,}0\ \mathrm{cm}$, image renversée de même taille.

## Calculer un grandissement ou une taille d'image avec Thalès

1. Repérer le rayon qui passe par $O$ : il relie $B$ et $B'$.
2. Écrire $\gamma = \dfrac{A'B'}{AB} = \dfrac{OA'}{OA}$, en exprimant les longueurs dans la même unité.
3. Isoler la grandeur cherchée ($A'B'$, $OA'$ ou $OA$).
4. Contrôler avec la seconde relation $\gamma = \dfrac{F'A'}{f'}$ si $f'$ est connue.

**Exemple d'application.** Un projecteur forme sur un écran à $OA' = 3{,}0\ \mathrm{m}$ l'image d'une diapositive de $24\ \mathrm{mm}$ placée à $OA = 6{,}0\ \mathrm{cm}$ : $\gamma = \dfrac{3{,}0}{6{,}0 \times 10^{-2}} = 50$, donc $A'B' = 50 \times 24 = 1200\ \mathrm{mm} = 1{,}2\ \mathrm{m}$.

## Modéliser l'œil par l'œil réduit

1. Associer chaque partie de l'œil à son modèle : iris → diaphragme, cristallin → lentille convergente, rétine → écran.
2. Retenir que la distance lentille-écran est fixe (environ $17\ \mathrm{mm}$) ; seule la distance focale du cristallin varie (accommodation).
3. Pour la taille de l'image sur la rétine, utiliser Thalès : $A'B' = AB \times \dfrac{OA'}{OA}$ avec $OA' \approx 17\ \mathrm{mm}$.

**Exemple d'application.** Une lettre de $5{,}0\ \mathrm{mm}$ lue à $40\ \mathrm{cm}$ : $A'B' = 5{,}0 \times \dfrac{17}{400} \approx 0{,}21\ \mathrm{mm}$ sur la rétine.
