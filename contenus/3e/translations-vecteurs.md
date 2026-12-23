# Cours

## 1. Translation

**Définition.** Soient $A$ et $B$ deux points. L'image d'un point $M$ par la **translation** qui transforme $A$ en $B$ est le point $M'$ tel que $ABM'M$ soit un **parallélogramme** (éventuellement aplati).

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 320 190" role="img" aria-label="Parallélogramme ABM′M : M′ est l’image de M par la translation qui transforme A en B" style="width:100%;max-width:320px;height:auto" font-family="inherit">
<line x1="40" y1="150" x2="100" y2="70" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="190" y1="110" x2="250" y2="30" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="40" y1="150" x2="190" y2="110" stroke="var(--accent, #2563eb)" stroke-width="2.4"/>
<polygon points="190,110 181.1,108.7 182.9,115.5" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="100" y1="70" x2="250" y2="30" stroke="var(--accent, #2563eb)" stroke-width="2.4"/>
<polygon points="250,30 241.1,28.7 242.9,35.5" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="40" cy="150" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="30" y="164" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">A</text>
<ellipse cx="190" cy="110" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="200" y="126" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">B</text>
<ellipse cx="100" cy="70" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="90" y="62" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">M</text>
<ellipse cx="250" cy="30" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="264" y="24" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">M′</text>
</svg>
</div>

Concrètement, on fait glisser la figure, sans la tourner, dans la direction de la droite $(AB)$, dans le sens de $A$ vers $B$, d'une longueur égale à $AB$.

> **Attention à l'ordre des lettres.** Le parallélogramme est $ABM'M$, pas $ABMM'$ : en suivant les sommets, on fait le tour de la figure.

**Propriétés.** Une translation conserve les longueurs, les angles, les aires, l'alignement et le parallélisme. L'image d'une droite est une droite **parallèle**. L'image d'un segment est un segment parallèle et de même longueur ; celle d'un cercle est un cercle de même rayon.

## 2. Vecteurs et vecteurs égaux

**Définition.** La translation qui transforme $A$ en $B$ est la translation de **vecteur** $\overrightarrow{AB}$. Le point $A$ est l'origine et le point $B$ l'extrémité.

Quand $A$ et $B$ sont distincts, un vecteur est caractérisé par :

- sa **direction** : celle de la droite $(AB)$ ;
- son **sens** : de $A$ vers $B$ ;
- sa **longueur** : la longueur $AB$.

**Définition.** Deux vecteurs sont **égaux** s'ils définissent la même translation, c'est-à-dire s'ils ont la même direction, le même sens et la même longueur.

**Propriété.** $\overrightarrow{AB} = \overrightarrow{CD}$ si et seulement si $ABDC$ est un parallélogramme (éventuellement aplati).

> **Exemple.** Si $EFGH$ est un parallélogramme, alors $\overrightarrow{EF} = \overrightarrow{HG}$ et $\overrightarrow{EH} = \overrightarrow{FG}$.

Un même vecteur peut donc être tracé à plusieurs endroits. On peut le noter avec une seule lettre : $\vec{u} = \overrightarrow{AB} = \overrightarrow{CD}$.

**Milieu.** $I$ est le milieu de $[AB]$ si et seulement si $\overrightarrow{AI} = \overrightarrow{IB}$.

## 3. Vecteur nul et vecteurs opposés

**Définition.** Le **vecteur nul**, noté $\vec{0}$, est le vecteur de la translation qui laisse tous les points en place : $\overrightarrow{AA} = \overrightarrow{BB} = \vec{0}$.

**Définition.** Deux vecteurs non nuls sont **opposés** s'ils ont la même direction, la même longueur et des sens **contraires**. L'opposé de $\overrightarrow{AB}$ est $\overrightarrow{BA}$ :
$$\overrightarrow{BA} = -\overrightarrow{AB}.$$

> **Exemple.** Dans un parallélogramme $ABCD$, $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont opposés, alors que $\overrightarrow{AB}$ et $\overrightarrow{DC}$ sont égaux.

> **Attention.** $AB = CD$ (égalité de longueurs) ne suffit pas pour avoir $\overrightarrow{AB} = \overrightarrow{CD}$.

## 4. Somme de vecteurs et relation de Chasles

**Définition.** Enchaîner la translation de vecteur $\vec{u}$, puis la translation de vecteur $\vec{v}$, revient à effectuer une seule translation. Son vecteur est la **somme** $\vec{u} + \vec{v}$.

**Relation de Chasles.** Pour tous points $A$, $B$ et $C$ :
$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.$$

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 320 190" role="img" aria-label="Relation de Chasles : le vecteur AB suivi du vecteur BC donne le vecteur AC" style="width:100%;max-width:320px;height:auto" font-family="inherit">
<line x1="40" y1="150" x2="130" y2="45" stroke="currentColor" stroke-width="2"/>
<polygon points="130,45 121.9,49 127.3,53.6" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="130" y1="45" x2="280" y2="110" stroke="currentColor" stroke-width="2"/>
<polygon points="280,110 273.8,103.5 271,109.9" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="40" y1="150" x2="280" y2="110" stroke="var(--accent, #2563eb)" stroke-width="2.6"/>
<polygon points="280,110 271.2,107.9 272.4,114.8" fill="var(--accent, #2563eb)" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="40" cy="150" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="30" y="164" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">A</text>
<ellipse cx="130" cy="45" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="130" y="35" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">B</text>
<ellipse cx="280" cy="110" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="294" y="114" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">C</text>
</svg>
</div>

Pour l'utiliser, il faut que l'**extrémité** du premier vecteur soit l'**origine** du second.

> **Exemple.** $\overrightarrow{MN} + \overrightarrow{NP} = \overrightarrow{MP}$ ; $\overrightarrow{AB} + \overrightarrow{BA} = \overrightarrow{AA} = \vec{0}$ ; $\overrightarrow{AC} - \overrightarrow{BC} = \overrightarrow{AC} + \overrightarrow{CB} = \overrightarrow{AB}$.

L'ordre n'a pas d'importance : $\vec{u} + \vec{v} = \vec{v} + \vec{u}$.

> **Attention.** En général, la longueur $AC$ n'est pas égale à $AB + BC$ : le chemin direct est plus court que le détour.

## 5. Règle du parallélogramme

**Propriété.** Pour tracer la somme de deux vecteurs de même origine : $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$, où $C$ est le point tel que $ABCD$ soit un parallélogramme.

*Démonstration.* Comme $ABCD$ est un parallélogramme, $\overrightarrow{AD} = \overrightarrow{BC}$. Donc $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ d'après la relation de Chasles.

> **Exemple.** Un nageur se dirige vers l'autre rive pendant que le courant le pousse vers l'aval : son déplacement réel est la somme des deux déplacements.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Dans un parallélogramme

$ABCD$ est un parallélogramme de centre $O$.

1. Citer un vecteur égal à $\overrightarrow{AB}$, un vecteur égal à $\overrightarrow{CB}$ et un vecteur égal à $\overrightarrow{AO}$.
2. Citer deux vecteurs opposés à $\overrightarrow{BC}$.
3. Quelle est l'image de $D$ par la translation de vecteur $\overrightarrow{AB}$ ?

<details><summary>Corrigé</summary>

1. $\overrightarrow{AB} = \overrightarrow{DC}$ ; $\overrightarrow{CB} = \overrightarrow{DA}$ ; $\overrightarrow{AO} = \overrightarrow{OC}$ car $O$ est le milieu de $[AC]$.
2. $\overrightarrow{CB}$ et $\overrightarrow{DA}$.
3. C'est $C$, car $\overrightarrow{DC} = \overrightarrow{AB}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Chasles

Écrire à l'aide d'un seul vecteur.

- a) $\overrightarrow{RS} + \overrightarrow{ST}$
- b) $\overrightarrow{AM} + \overrightarrow{MA}$
- c) $\overrightarrow{BC} + \overrightarrow{AB}$
- d) $\overrightarrow{EF} + \overrightarrow{FG} + \overrightarrow{GH}$

<details><summary>Corrigé</summary>

a) $\overrightarrow{RT}$.

b) $\overrightarrow{AA} = \vec{0}$.

c) On change l'ordre : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.

d) $\overrightarrow{EG} + \overrightarrow{GH} = \overrightarrow{EH}$.

</details>

### Exercice 3 · ★★☆☆☆ — Sur un quadrillage

Sur un quadrillage, la translation de vecteur $\overrightarrow{AB}$ correspond à un déplacement de $3$ carreaux vers la droite et de $2$ vers le haut.

1. Décrire de la même façon la translation de vecteur $\overrightarrow{BA}$.
2. La translation de vecteur $\overrightarrow{BC}$ correspond à $1$ carreau vers la droite et $4$ vers le bas. Décrire celle de vecteur $\overrightarrow{AC}$.

<details><summary>Corrigé</summary>

1. $3$ carreaux vers la gauche et $2$ vers le bas.
2. $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC}$ : $3 + 1 = 4$ carreaux vers la droite, et $2$ vers le haut puis $4$ vers le bas, soit $2$ carreaux vers le bas.

</details>

### Exercice 4 · ★★☆☆☆ — Vrai ou faux

Justifier.

- a) Si $AB = CD$, alors $\overrightarrow{AB} = \overrightarrow{CD}$.
- b) Si $\overrightarrow{AB} = \overrightarrow{CD}$, alors $AB = CD$.
- c) Si $\overrightarrow{AB} = \overrightarrow{CD}$, alors $ABCD$ est un parallélogramme.
- d) Si $IA = IB$, alors $\overrightarrow{AI} = \overrightarrow{IB}$.

<details><summary>Corrigé</summary>

a) Faux : les longueurs peuvent être égales avec des directions différentes, comme deux côtés consécutifs d'un carré.

b) Vrai : des vecteurs égaux ont la même longueur.

c) Faux : c'est $ABDC$ qui est un parallélogramme.

d) Faux : $I$ peut être n'importe quel point de la médiatrice de $[AB]$, sans être le milieu.

</details>

### Exercice 5 · ★★☆☆☆ — Image d'une figure

$ABC$ est un triangle rectangle en $A$ avec $AB = 3$ cm et $AC = 4$ cm. On note $A'B'C'$ son image par la translation de vecteur $\overrightarrow{BC}$.

1. Quelle est l'image de $B$ ?
2. Quelle est la nature de $A'B'C'$ ? Quelle est son aire ? son périmètre ?
3. Que peut-on dire des droites $(AB)$ et $(A'B')$ ?

<details><summary>Corrigé</summary>

1. L'image de $B$ est $C$ : $B' = C$.
2. La translation conserve les angles et les longueurs : $A'B'C'$ est rectangle en $A'$, avec $A'B' = 3$ cm et $A'C' = 4$ cm. Son aire est $\dfrac{3 \times 4}{2} = 6$ cm². $B'C' = BC = \sqrt{9 + 16} = 5$ cm, donc son périmètre est $12$ cm.
3. Elles sont parallèles.

</details>

### Exercice 6 · ★★★☆☆ — Deux parallélogrammes

$ABCD$ et $CDEF$ sont deux parallélogrammes.

1. Compléter : $\overrightarrow{AB} = \overrightarrow{D\dots}$ et $\overrightarrow{DC} = \overrightarrow{E\dots}$
2. En déduire la nature du quadrilatère $ABFE$.

<details><summary>Corrigé</summary>

1. Dans $ABCD$ : $\overrightarrow{AB} = \overrightarrow{DC}$. Dans $CDEF$ : $\overrightarrow{DC} = \overrightarrow{EF}$.
2. Donc $\overrightarrow{AB} = \overrightarrow{EF}$ : $ABFE$ est un parallélogramme (éventuellement aplati).

</details>

### Exercice 7 · ★★★☆☆ — Simplifier

Écrire le plus simplement possible.

- a) $\overrightarrow{AB} - \overrightarrow{AC}$
- b) $\overrightarrow{MN} - \overrightarrow{PN} + \overrightarrow{PM}$
- c) $\overrightarrow{AB} + \overrightarrow{CD} + \overrightarrow{BC} + \overrightarrow{DA}$

<details><summary>Corrigé</summary>

a) $\overrightarrow{AB} + \overrightarrow{CA} = \overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$.

b) $\overrightarrow{MN} + \overrightarrow{NP} + \overrightarrow{PM} = \overrightarrow{MP} + \overrightarrow{PM} = \vec{0}$.

c) On réordonne : $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} + \overrightarrow{DA} = \overrightarrow{AA} = \vec{0}$.

</details>

### Exercice 8 · ★★★☆☆ — La traversée

Une barque traverse une rivière. En une minute, le rameur la fait avancer de $40$ m perpendiculairement à la rive, et le courant la déplace de $30$ m parallèlement à la rive.

1. Représenter les deux déplacements par des vecteurs à l'échelle $1$ cm pour $10$ m, puis leur somme.
2. Quelle distance la barque parcourt-elle réellement en une minute ?
3. Quel angle son trajet fait-il avec la direction perpendiculaire à la rive, au degré près ?

<details><summary>Corrigé</summary>

1. Les deux vecteurs, de longueurs $4$ cm et $3$ cm, sont perpendiculaires. Leur somme est la diagonale du rectangle qu'ils forment.
2. D'après le théorème de Pythagore : $\sqrt{40^2 + 30^2} = \sqrt{2\,500} = 50$ m.
3. $\tan \alpha = \dfrac{30}{40} = 0{,}75$, donc $\alpha \approx 37°$.

</details>

### Exercice 9 · ★★★★☆ — Deux symétries centrales

$ABC$ est un triangle. $D$ est le symétrique de $A$ par rapport au milieu $I$ de $[BC]$.

1. Quelle est la nature de $ABDC$ ? En déduire une égalité de vecteurs.
2. $E$ est l'image de $D$ par la translation de vecteur $\overrightarrow{AB}$. Démontrer que $D$ est le milieu de $[CE]$.

<details><summary>Corrigé</summary>

1. $I$ est le milieu de $[BC]$ et celui de $[AD]$ : les diagonales de $ABDC$ se coupent en leur milieu, c'est un parallélogramme. Donc $\overrightarrow{AB} = \overrightarrow{CD}$.
2. Par définition, $\overrightarrow{DE} = \overrightarrow{AB}$. Avec la question 1, $\overrightarrow{CD} = \overrightarrow{DE}$ : $D$ est le milieu de $[CE]$.

</details>

### Exercice 10 · ★★★★☆ — L'hexagone régulier

$ABCDEF$ est un hexagone régulier de centre $O$. Il est formé de $6$ triangles équilatéraux.

1. Citer tous les vecteurs égaux à $\overrightarrow{AB}$ ayant pour origine et extrémité des points de la figure.
2. Écrire avec un seul vecteur : $\overrightarrow{OA} + \overrightarrow{OC}$ ; $\overrightarrow{AB} + \overrightarrow{AF}$ ; $\overrightarrow{OA} + \overrightarrow{OD}$.

<details><summary>Corrigé</summary>

1. $\overrightarrow{FO}$, $\overrightarrow{OC}$ et $\overrightarrow{ED}$.
2. $OABC$ est un losange (quatre côtés égaux), donc $\overrightarrow{OA} + \overrightarrow{OC} = \overrightarrow{OB}$. $ABOF$ est un losange, donc $\overrightarrow{AB} + \overrightarrow{AF} = \overrightarrow{AO}$. $O$ est le milieu de $[AD]$, donc $\overrightarrow{OA} + \overrightarrow{OD} = \vec{0}$.

</details>

### Exercice 11 · ★★★★★ — Le quadrilatère des milieux

$ABCD$ est un quadrilatère quelconque. $I$, $J$, $K$ et $L$ sont les milieux respectifs de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.

1. En utilisant la droite des milieux dans le triangle $ABC$, comparer la droite $(IJ)$ et la droite $(AC)$, puis les longueurs $IJ$ et $AC$.
2. Faire de même dans le triangle $ADC$ avec $[LK]$.
3. En déduire que $\overrightarrow{IJ} = \overrightarrow{LK}$, puis la nature de $IJKL$.
4. Que peut-on dire de $IJKL$ si $AC = BD$ ?

<details><summary>Corrigé</summary>

1. $I$ et $J$ sont les milieux de $[AB]$ et $[BC]$ : $(IJ) \parallel (AC)$ et $IJ = \dfrac{AC}{2}$, dans le sens de $A$ vers $C$.
2. De même, $L$ et $K$ sont les milieux de $[AD]$ et $[DC]$ : $(LK) \parallel (AC)$ et $LK = \dfrac{AC}{2}$, dans le sens de $A$ vers $C$.
3. $\overrightarrow{IJ}$ et $\overrightarrow{LK}$ ont la même direction, le même sens et la même longueur : ils sont égaux. Donc $IJKL$ est un parallélogramme (théorème de Varignon).
4. De même, $JK = \dfrac{BD}{2}$. Si $AC = BD$, alors $IJ = JK$ : le parallélogramme a deux côtés consécutifs égaux, c'est un losange.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\overrightarrow{AB} + \overrightarrow{BC}$ <details><summary>Réponse</summary>$\overrightarrow{AC}$</details>
2. Opposé de $\overrightarrow{MN}$ <details><summary>Réponse</summary>$\overrightarrow{NM}$</details>
3. $\overrightarrow{CC}$ <details><summary>Réponse</summary>$\vec{0}$</details>
4. $ABCD$ parallélogramme : $\overrightarrow{AD} = $ ? <details><summary>Réponse</summary>$\overrightarrow{BC}$</details>
5. $ABCD$ parallélogramme : $\overrightarrow{AB} + \overrightarrow{AD}$ <details><summary>Réponse</summary>$\overrightarrow{AC}$</details>
6. $I$ milieu de $[AB]$ : vecteur égal à $\overrightarrow{AI}$ <details><summary>Réponse</summary>$\overrightarrow{IB}$</details>
7. Image de $A$ par la translation de vecteur $\overrightarrow{AB}$ <details><summary>Réponse</summary>$B$</details>
8. $\overrightarrow{AB} = \overrightarrow{CD}$ : quel quadrilatère est un parallélogramme ? <details><summary>Réponse</summary>$ABDC$</details>
9. Les trois caractéristiques d'un vecteur non nul <details><summary>Réponse</summary>Direction, sens et longueur</details>
10. $\overrightarrow{PQ} + \overrightarrow{QP}$ <details><summary>Réponse</summary>$\vec{0}$</details>
11. Image d'une droite par une translation <details><summary>Réponse</summary>Une droite parallèle</details>
12. Image d'un cercle de rayon $4$ cm par une translation <details><summary>Réponse</summary>Un cercle de rayon $4$ cm</details>
13. Compléter : $\overrightarrow{EF} + \overrightarrow{F\dots} = \overrightarrow{EK}$ <details><summary>Réponse</summary>$K$</details>
14. $\overrightarrow{AB} - \overrightarrow{CB}$ <details><summary>Réponse</summary>$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$</details>
15. Une translation conserve-t-elle les aires ? <details><summary>Réponse</summary>Oui</details>

# Fiches méthodes

## Construire l'image d'un point par une translation

1. On cherche $M'$ tel que $ABM'M$ soit un parallélogramme.
2. Au compas : tracer l'arc de centre $M$ et de rayon $AB$, puis l'arc de centre $B$ et de rayon $AM$.
3. $M'$ est l'intersection des arcs qui donne un parallélogramme **non croisé**, avec le bon sens de $M$ vers $M'$.
4. Sur quadrillage : reproduire à partir de $M$ le déplacement qui mène de $A$ à $B$.

**Exemple.** Si on va de $A$ à $B$ par $5$ carreaux à droite et $1$ en bas, on fait le même trajet depuis $M$.

## Démontrer qu'un quadrilatère est un parallélogramme avec des vecteurs

1. Traduire les données par des égalités de vecteurs.
2. Enchaîner les égalités pour obtenir $\overrightarrow{AB} = \overrightarrow{CD}$.
3. Conclure que $ABDC$ est un parallélogramme : attention à l'ordre des lettres.

**Exemple.** $\overrightarrow{MN} = \overrightarrow{QP}$ prouve que $MNPQ$ est un parallélogramme.

## Utiliser la relation de Chasles

1. Remplacer chaque soustraction par l'addition de l'opposé : $-\overrightarrow{AB} = \overrightarrow{BA}$.
2. Changer l'ordre des vecteurs pour que l'extrémité de l'un soit l'origine du suivant.
3. Regrouper : on garde la première origine et la dernière extrémité.

**Exemple.** $\overrightarrow{CD} + \overrightarrow{AC} - \overrightarrow{ED} = \overrightarrow{AC} + \overrightarrow{CD} + \overrightarrow{DE} = \overrightarrow{AE}$.
