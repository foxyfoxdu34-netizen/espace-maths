# Cours

## 1. Rappels : Pythagore et droite des milieux

**Théorème de Pythagore.** Si le triangle $ABC$ est rectangle en $A$, alors $BC^2 = AB^2 + AC^2$. Le côté $[BC]$, opposé à l'angle droit, est l'**hypoténuse** : c'est le plus grand côté.

**Réciproque.** Si $BC^2 = AB^2 + AC^2$, alors le triangle $ABC$ est rectangle en $A$.

**Contraposée.** Si $[BC]$ est le plus grand côté et si $BC^2 \neq AB^2 + AC^2$, alors le triangle $ABC$ n'est pas rectangle.

**Cercle circonscrit.** Un triangle est rectangle si et seulement si l'un de ses côtés est un diamètre de son cercle circonscrit. Ce côté est alors l'hypoténuse, et son milieu est le centre du cercle.

**Droite des milieux.** Dans un triangle :

- la droite qui passe par les milieux de deux côtés est parallèle au troisième côté ;
- le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté ;
- la droite qui passe par le milieu d'un côté et qui est parallèle à un deuxième côté coupe le troisième en son milieu.

## 2. Théorème de Thalès

**Théorème.** Soient deux droites $(BM)$ et $(CN)$ sécantes en $A$. Si les droites $(BC)$ et $(MN)$ sont **parallèles**, alors
$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}.$$

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 560 240" role="img" aria-label="Deux configurations du théorème de Thalès : triangles emboîtés et papillon" style="width:100%;max-width:560px;height:auto" font-family="inherit">
<line x1="130" y1="30" x2="30" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="130" y1="30" x2="240" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="30" y1="190" x2="240" y2="190" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<line x1="70" y1="126" x2="196" y2="126" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<ellipse cx="130" cy="30" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="130" y="21" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">A</text>
<ellipse cx="30" cy="190" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="20" y="204" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">B</text>
<ellipse cx="240" cy="190" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="250" y="204" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">C</text>
<ellipse cx="70" cy="126" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="56" y="128" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">M</text>
<ellipse cx="196" cy="126" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="210" y="128" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">N</text>
<line x1="474" y1="38" x2="330" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="354" y1="38" x2="530" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="330" y1="190" x2="530" y2="190" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<line x1="474" y1="38" x2="354" y2="38" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<ellipse cx="420" cy="95" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="437" y="100" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">A</text>
<ellipse cx="330" cy="190" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="320" y="204" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">B</text>
<ellipse cx="530" cy="190" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="540" y="204" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">C</text>
<ellipse cx="474" cy="38" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="486" y="38" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">M</text>
<ellipse cx="354" cy="38" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="342" y="38" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">N</text>
<text x="135" y="228" text-anchor="middle" fill="currentColor" font-size="13">Triangles emboîtés</text>
<text x="425" y="228" text-anchor="middle" fill="currentColor" font-size="13">Papillon</text>
</svg>
</div>

Le théorème s'applique à deux configurations : les **triangles emboîtés** ($M$ et $N$ sont du même côté de $A$ que $B$ et $C$) et le **papillon** ($M$ et $N$ sont de l'autre côté de $A$).

Dans les deux cas, les longueurs du triangle $AMN$ sont **proportionnelles** à celles du triangle $ABC$. On écrit les rapports en mettant toujours les longueurs du même triangle au numérateur.

> **Exemple.** $M$ est sur $[AB]$, $N$ sur $[AC]$ et $(MN) \parallel (BC)$. On donne $AB = 9$ cm, $AM = 6$ cm, $AC = 12$ cm et $BC = 7{,}5$ cm. Alors $\dfrac{6}{9} = \dfrac{AN}{12} = \dfrac{MN}{7{,}5}$, donc $AN = \dfrac{6 \times 12}{9} = 8$ cm et $MN = \dfrac{6 \times 7{,}5}{9} = 5$ cm.

La propriété de la droite des milieux est un cas particulier : si $M$ est le milieu de $[AB]$, le rapport vaut $\dfrac{1}{2}$.

## 3. Réciproque et contraposée du théorème de Thalès

**Réciproque.** On suppose que les points $A$, $M$, $B$ d'une part, et $A$, $N$, $C$ d'autre part, sont alignés **dans le même ordre**. Si $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, alors les droites $(MN)$ et $(BC)$ sont parallèles.

**Contraposée.** Avec des points alignés dans le même ordre, si $\dfrac{AM}{AB} \neq \dfrac{AN}{AC}$, alors les droites $(MN)$ et $(BC)$ ne sont pas parallèles.

> **Exemple.** $M \in [AB]$, $N \in [AC]$, $AM = 4$, $AB = 10$, $AN = 6$ et $AC = 15$. $\dfrac{AM}{AB} = \dfrac{4}{10} = 0{,}4$ et $\dfrac{AN}{AC} = \dfrac{6}{15} = 0{,}4$. Les points sont alignés dans le même ordre et les rapports sont égaux : d'après la réciproque du théorème de Thalès, $(MN) \parallel (BC)$.

> **Attention.** Le théorème sert à calculer des **longueurs** quand on sait que les droites sont parallèles. La réciproque et la contraposée servent à savoir **si** les droites sont parallèles.

## 4. Cosinus, sinus et tangente

Dans un triangle rectangle, on choisit un angle aigu. Le côté de l'angle droit qui touche cet angle est le **côté adjacent** ; celui qui est en face est le **côté opposé**.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 330 220" role="img" aria-label="Triangle ABC rectangle en A : côtés adjacent et opposé à l’angle B, hypoténuse BC" style="width:100%;max-width:330px;height:auto" font-family="inherit">
<polygon points="240,175 50,175 240,45" fill="var(--accent, #2563eb)" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
<polyline points="228,175 228,163 240,163" fill="none" stroke="currentColor" stroke-width="1.2"/>
<polyline points="84,175 84,173.3 83.8,171.6 83.6,169.9 83.3,168.2 82.9,166.6 82.5,165 81.9,163.3 81.3,161.8 80.6,160.2 79.8,158.7 79,157.2 78.1,155.8" fill="none" stroke="var(--accent, #2563eb)" stroke-width="2"/>
<text x="96" y="167" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14" font-style="italic">α</text>
<text x="252" y="190" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">A</text>
<text x="38" y="190" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">B</text>
<text x="252" y="42" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">C</text>
<text x="145" y="196" text-anchor="middle" fill="currentColor" font-size="13">côté adjacent</text>
<text x="248" y="114" text-anchor="start" fill="currentColor" font-size="13">côté opposé</text>
<text x="130" y="98" text-anchor="end" fill="currentColor" font-size="13">hypoténuse</text>
</svg>
</div>

**Définition.** Dans un triangle rectangle, pour un angle aigu $\alpha$ :
$$\cos \alpha = \frac{\text{adjacent}}{\text{hypoténuse}} \qquad \sin \alpha = \frac{\text{opposé}}{\text{hypoténuse}} \qquad \tan \alpha = \frac{\text{opposé}}{\text{adjacent}}.$$

Pour retenir : **CAH SOH TOA**.

Ces rapports ne dépendent que de l'angle, pas de la taille du triangle : deux triangles rectangles ayant le même angle aigu ont des côtés proportionnels (théorème de Thalès).

Comme l'hypoténuse est le plus grand côté, le cosinus et le sinus d'un angle aigu sont compris entre $0$ et $1$. La tangente peut dépasser $1$.

> **Exemple.** $ABC$ est rectangle en $A$ avec $AB = 4$, $AC = 3$ et $BC = 5$. Pour l'angle $\widehat{ABC}$ : $\cos \widehat{ABC} = \dfrac{4}{5}$, $\sin \widehat{ABC} = \dfrac{3}{5}$ et $\tan \widehat{ABC} = \dfrac{3}{4}$.

## 5. Calculer une longueur ou un angle

**Une longueur.** On choisit la formule qui contient la longueur connue et la longueur cherchée.

> **Exemple.** $ABC$ est rectangle en $A$, $BC = 8$ cm et $\widehat{ABC} = 35°$. $[AB]$ est adjacent à l'angle et $[BC]$ est l'hypoténuse : $\cos 35° = \dfrac{AB}{8}$, donc $AB = 8 \times \cos 35° \approx 6{,}6$ cm.

**Un angle.** On calcule le rapport, puis on utilise les touches $\arccos$, $\arcsin$ ou $\arctan$ de la calculatrice (parfois notées $\cos^{-1}$, $\sin^{-1}$, $\tan^{-1}$).

> **Exemple.** $DEF$ est rectangle en $D$, $DE = 7$ cm et $DF = 5$ cm. $\tan \widehat{DEF} = \dfrac{DF}{DE} = \dfrac{5}{7}$, donc $\widehat{DEF} = \arctan\left(\dfrac{5}{7}\right) \approx 36°$.

> **Attention.** La calculatrice doit être réglée en **degrés**. Contrôle : $\sin 30°$ doit afficher $0{,}5$.

## 6. Relations trigonométriques

**Propriété.** Pour tout angle aigu $\alpha$ :
$$\cos^2 \alpha + \sin^2 \alpha = 1 \quad \text{et} \quad \tan \alpha = \frac{\sin \alpha}{\cos \alpha}.$$

*Démonstration.* Dans un triangle $ABC$ rectangle en $A$, avec $\alpha = \widehat{ABC}$ :
$$\cos^2 \alpha + \sin^2 \alpha = \frac{AB^2}{BC^2} + \frac{AC^2}{BC^2} = \frac{AB^2 + AC^2}{BC^2} = \frac{BC^2}{BC^2} = 1$$
d'après le théorème de Pythagore. Et $\dfrac{\sin \alpha}{\cos \alpha} = \dfrac{AC}{BC} \times \dfrac{BC}{AB} = \dfrac{AC}{AB} = \tan \alpha$.

> **Exemple.** Si $\alpha$ est aigu et $\cos \alpha = 0{,}6$, alors $\sin^2 \alpha = 1 - 0{,}36 = 0{,}64$. Comme $\sin \alpha > 0$, $\sin \alpha = 0{,}8$, puis $\tan \alpha = \dfrac{0{,}8}{0{,}6} = \dfrac{4}{3}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Écrire les rapports

Le triangle $RST$ est rectangle en $S$. Écrire, avec les lettres, le cosinus, le sinus et la tangente de l'angle $\widehat{SRT}$.

<details><summary>Corrigé</summary>

L'hypoténuse est $[RT]$ (en face de l'angle droit). Pour l'angle $\widehat{SRT}$, le côté adjacent est $[RS]$ et le côté opposé est $[ST]$ :
$$\cos \widehat{SRT} = \frac{RS}{RT} \qquad \sin \widehat{SRT} = \frac{ST}{RT} \qquad \tan \widehat{SRT} = \frac{ST}{RS}.$$

</details>

### Exercice 2 · ★☆☆☆☆ — Thalès direct

Dans le triangle $ABC$, $M \in [AB]$, $N \in [AC]$ et $(MN) \parallel (BC)$. On donne $AM = 3$ cm, $AB = 7{,}5$ cm, $AC = 10$ cm et $BC = 8$ cm. Calculer $AN$ et $MN$.

<details><summary>Corrigé</summary>

$M \in [AB]$, $N \in [AC]$ et $(MN) \parallel (BC)$ : d'après le théorème de Thalès, $\dfrac{3}{7{,}5} = \dfrac{AN}{10} = \dfrac{MN}{8}$.

$AN = \dfrac{3 \times 10}{7{,}5} = 4$ cm et $MN = \dfrac{3 \times 8}{7{,}5} = 3{,}2$ cm.

</details>

### Exercice 3 · ★★☆☆☆ — Le papillon

Les droites $(BM)$ et $(CN)$ se coupent en $A$, avec $A \in [BM]$ et $A \in [CN]$. Les droites $(BC)$ et $(MN)$ sont parallèles. On donne $AB = 6$ cm, $AM = 4$ cm, $AC = 7{,}5$ cm et $MN = 5$ cm. Calculer $AN$ et $BC$.

<details><summary>Corrigé</summary>

D'après le théorème de Thalès : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$, soit $\dfrac{4}{6} = \dfrac{AN}{7{,}5} = \dfrac{5}{BC}$.

$AN = \dfrac{4 \times 7{,}5}{6} = 5$ cm et $BC = \dfrac{6 \times 5}{4} = 7{,}5$ cm.

</details>

### Exercice 4 · ★★☆☆☆ — Parallèles ou non ?

Dans le triangle $ABC$, $M \in [AB]$ et $N \in [AC]$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?

1. $AM = 4{,}2$ ; $AB = 7$ ; $AN = 5{,}4$ ; $AC = 9$.
2. $AM = 3$ ; $MB = 5$ ; $AN = 4$ ; $AC = 10$.

<details><summary>Corrigé</summary>

Dans les deux cas, les points $A, M, B$ et $A, N, C$ sont alignés dans le même ordre.

1. $\dfrac{AM}{AB} = \dfrac{4{,}2}{7} = 0{,}6$ et $\dfrac{AN}{AC} = \dfrac{5{,}4}{9} = 0{,}6$. Les rapports sont égaux : d'après la réciproque du théorème de Thalès, $(MN) \parallel (BC)$.
2. $AB = 3 + 5 = 8$, donc $\dfrac{AM}{AB} = \dfrac{3}{8} = 0{,}375$ et $\dfrac{AN}{AC} = \dfrac{4}{10} = 0{,}4$. Les rapports sont différents : d'après la contraposée du théorème de Thalès, les droites ne sont pas parallèles.

</details>

### Exercice 5 · ★★☆☆☆ — Calculer une longueur

Le triangle $EFG$ est rectangle en $E$. Arrondir au dixième.

1. $FG = 12$ cm et $\widehat{EFG} = 40°$. Calculer $EF$ et $EG$.
2. $EF = 5$ cm et $\widehat{EFG} = 28°$. Calculer $EG$, puis $FG$.

<details><summary>Corrigé</summary>

1. $\cos 40° = \dfrac{EF}{12}$ donc $EF = 12 \cos 40° \approx 9{,}2$ cm. $\sin 40° = \dfrac{EG}{12}$ donc $EG = 12 \sin 40° \approx 7{,}7$ cm.
2. $\tan 28° = \dfrac{EG}{5}$ donc $EG = 5 \tan 28° \approx 2{,}7$ cm. $\cos 28° = \dfrac{5}{FG}$ donc $FG = \dfrac{5}{\cos 28°} \approx 5{,}7$ cm.

</details>

### Exercice 6 · ★★☆☆☆ — Calculer un angle

Le triangle $KLM$ est rectangle en $K$, $KL = 6$ cm et $LM = 9$ cm. Calculer les angles $\widehat{KLM}$ et $\widehat{KML}$, au degré près.

<details><summary>Corrigé</summary>

$\cos \widehat{KLM} = \dfrac{KL}{LM} = \dfrac{6}{9}$, donc $\widehat{KLM} = \arccos\left(\dfrac{2}{3}\right) \approx 48°$.

Les deux angles aigus d'un triangle rectangle ont une somme de $90°$ : $\widehat{KML} \approx 90° - 48° = 42°$.

</details>

### Exercice 7 · ★★★☆☆ — La hauteur de l'arbre

Pour mesurer un arbre, Inès, dont les yeux sont à $1{,}60$ m du sol, se place à $15$ m du tronc. Elle voit le sommet de l'arbre sous un angle de $38°$ au-dessus de l'horizontale. Quelle est la hauteur de l'arbre, au dixième de mètre près ?

<details><summary>Corrigé</summary>

Dans le triangle rectangle formé par l'œil, le sommet et le point du tronc à hauteur des yeux, le côté adjacent mesure $15$ m et on cherche le côté opposé $h$ : $\tan 38° = \dfrac{h}{15}$, donc $h = 15 \tan 38° \approx 11{,}7$ m.

Hauteur de l'arbre : $11{,}7 + 1{,}6 = 13{,}3$ m environ.

</details>

### Exercice 8 · ★★★☆☆ — L'ombre du bâton

Un bâton vertical de $1{,}2$ m a une ombre de $0{,}9$ m. Au même moment, l'ombre d'un bâtiment mesure $18$ m. L'extrémité des deux ombres est confondue.

1. Pourquoi peut-on utiliser le théorème de Thalès ?
2. Calculer la hauteur du bâtiment.

<details><summary>Corrigé</summary>

1. Le bâton et le bâtiment sont tous deux perpendiculaires au sol : ils sont donc parallèles. Le rayon de lumière et le sol sont deux droites sécantes à l'extrémité des ombres.
2. $\dfrac{0{,}9}{18} = \dfrac{1{,}2}{h}$, donc $h = \dfrac{18 \times 1{,}2}{0{,}9} = 24$ m.

</details>

### Exercice 9 · ★★★☆☆ — L'échelle

Une échelle de $5$ m est appuyée contre un mur vertical. Pour la sécurité, l'angle entre l'échelle et le sol doit être compris entre $65°$ et $75°$.

1. Le pied de l'échelle est à $1{,}5$ m du mur. La position est-elle sûre ?
2. À quelle hauteur l'échelle touche-t-elle le mur, au centimètre près ?

<details><summary>Corrigé</summary>

1. Si $\alpha$ est l'angle avec le sol, $\cos \alpha = \dfrac{1{,}5}{5} = 0{,}3$, donc $\alpha = \arccos(0{,}3) \approx 72{,}5°$. La position est sûre.
2. D'après le théorème de Pythagore : $h^2 = 5^2 - 1{,}5^2 = 22{,}75$, donc $h = \sqrt{22{,}75} \approx 4{,}77$ m.

</details>

### Exercice 10 · ★★★★☆ — Une figure complète

$ABC$ est un triangle tel que $AB = 6$ cm, $AC = 8$ cm et $BC = 10$ cm. Le point $M$ est sur $[AB]$ avec $AM = 4{,}5$ cm, et le point $N$ sur $[AC]$ avec $AN = 6$ cm.

1. Démontrer que $ABC$ est rectangle.
2. Démontrer que $(MN)$ et $(BC)$ sont parallèles.
3. Calculer $MN$ de deux façons.
4. Calculer l'angle $\widehat{ABC}$, au degré près. Que vaut l'angle $\widehat{AMN}$ ?
5. Quelle fraction de l'aire de $ABC$ représente l'aire de $AMN$ ?

<details><summary>Corrigé</summary>

1. $BC^2 = 100$ et $AB^2 + AC^2 = 36 + 64 = 100$. D'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.
2. $\dfrac{AM}{AB} = \dfrac{4{,}5}{6} = 0{,}75$ et $\dfrac{AN}{AC} = \dfrac{6}{8} = 0{,}75$, avec des points alignés dans le même ordre. D'après la réciproque du théorème de Thalès, $(MN) \parallel (BC)$.
3. Avec Thalès : $MN = 0{,}75 \times 10 = 7{,}5$ cm. Avec Pythagore dans $AMN$ rectangle en $A$ : $MN^2 = 4{,}5^2 + 6^2 = 56{,}25$, donc $MN = 7{,}5$ cm.
4. $\cos \widehat{ABC} = \dfrac{6}{10}$ donc $\widehat{ABC} \approx 53°$. $\widehat{AMN}$ et $\widehat{ABC}$ sont des angles correspondants formés par des parallèles : ils sont égaux.
5. Le coefficient de réduction est $0{,}75$, donc l'aire est multipliée par $0{,}75^2 = 0{,}5625 = \dfrac{9}{16}$.

</details>

### Exercice 11 · ★★★★☆ — Valeurs exactes pour 60° et 30°

$ABC$ est un triangle équilatéral de côté $2$ et $H$ est le milieu de $[BC]$.

1. Justifier que $AHB$ est rectangle en $H$ et calculer $AH$.
2. En déduire les valeurs exactes de $\cos 60°$, $\sin 60°$ et $\tan 60°$.
3. Donner de même celles de $\cos 30°$ et $\sin 30°$.

<details><summary>Corrigé</summary>

1. Dans un triangle équilatéral, la médiane issue de $A$ est aussi une hauteur : $(AH) \perp (BC)$. On a $BH = 1$ et $AB = 2$, donc $AH^2 = 4 - 1 = 3$ et $AH = \sqrt{3}$.
2. $\widehat{ABH} = 60°$ : $\cos 60° = \dfrac{BH}{AB} = \dfrac{1}{2}$, $\sin 60° = \dfrac{AH}{AB} = \dfrac{\sqrt{3}}{2}$ et $\tan 60° = \dfrac{AH}{BH} = \sqrt{3}$.
3. $\widehat{BAH} = 30°$ : $\cos 30° = \dfrac{AH}{AB} = \dfrac{\sqrt{3}}{2}$ et $\sin 30° = \dfrac{BH}{AB} = \dfrac{1}{2}$.

</details>

### Exercice 12 · ★★★★★ — La falaise inaccessible

Depuis un bateau, on voit le sommet $S$ d'une falaise verticale sous un angle de $25°$ avec l'horizontale. En avançant de $100$ m vers la falaise, l'angle devient $40°$. On note $h$ la hauteur de la falaise et $x$ la distance, en mètres, entre la seconde position et le pied de la falaise.

1. Exprimer $h$ en fonction de $x$ de deux façons.
2. En déduire $x$, puis $h$, au mètre près.

<details><summary>Corrigé</summary>

1. Depuis la seconde position : $\tan 40° = \dfrac{h}{x}$, donc $h = x \tan 40°$. Depuis la première : $\tan 25° = \dfrac{h}{x + 100}$, donc $h = (x + 100) \tan 25°$.
2. $x \tan 40° = x \tan 25° + 100 \tan 25°$, donc $x(\tan 40° - \tan 25°) = 100 \tan 25°$ et
$$x = \frac{100 \tan 25°}{\tan 40° - \tan 25°} \approx 125 \text{ m}.$$
Alors $h = x \tan 40° \approx 105$ m.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $ABC$ rectangle en $B$ : quelle est l'hypoténuse ? <details><summary>Réponse</summary>$[AC]$</details>
2. Égalité de Pythagore dans $ABC$ rectangle en $B$ <details><summary>Réponse</summary>$AC^2 = AB^2 + BC^2$</details>
3. Côtés de l'angle droit $6$ et $8$ : hypoténuse ? <details><summary>Réponse</summary>$10$</details>
4. $\cos$ d'un angle aigu <details><summary>Réponse</summary>$\dfrac{\text{adjacent}}{\text{hypoténuse}}$</details>
5. $\tan$ d'un angle aigu <details><summary>Réponse</summary>$\dfrac{\text{opposé}}{\text{adjacent}}$</details>
6. $\sin 30°$ <details><summary>Réponse</summary>$0{,}5$</details>
7. Un sinus peut-il valoir $1{,}2$ ? <details><summary>Réponse</summary>Non, il est inférieur à $1$.</details>
8. Angles aigus d'un triangle rectangle : l'un mesure $35°$, l'autre ? <details><summary>Réponse</summary>$55°$</details>
9. Compléter : $\dfrac{AN}{6} = \dfrac{2}{3}$ <details><summary>Réponse</summary>$AN = 4$</details>
10. $I$ et $J$ milieux de $[AB]$ et $[AC]$, $BC = 9$ : $IJ$ ? <details><summary>Réponse</summary>$4{,}5$</details>
11. Théorème pour prouver que des droites sont parallèles à partir de longueurs <details><summary>Réponse</summary>Réciproque de Thalès</details>
12. Un triangle de côtés $3$, $4$, $5$ est-il rectangle ? <details><summary>Réponse</summary>Oui : $9 + 16 = 25$.</details>
13. $\cos^2 \alpha + \sin^2 \alpha$ <details><summary>Réponse</summary>$1$</details>
14. Centre du cercle circonscrit d'un triangle rectangle <details><summary>Réponse</summary>Le milieu de l'hypoténuse</details>
15. Opposé $5$, adjacent $5$ : mesure de l'angle ? <details><summary>Réponse</summary>$45°$, car $\tan \alpha = 1$</details>

# Fiches méthodes

## Calculer une longueur avec Thalès

1. Citer les deux droites sécantes et leur point commun, puis les deux droites **parallèles**.
2. Écrire les trois rapports égaux, avec le même triangle au numérateur.
3. Remplacer par les valeurs, garder deux rapports et utiliser les produits en croix.

**Exemple.** $\dfrac{5}{8} = \dfrac{MN}{12}$ donne $MN = \dfrac{5 \times 12}{8} = 7{,}5$.

## Prouver que deux droites sont parallèles ou non

1. Vérifier que les points sont alignés dans le même ordre.
2. Calculer **séparément** les deux rapports, en partant du point commun.
3. Rapports égaux : réciproque du théorème de Thalès, les droites sont parallèles. Rapports différents : contraposée, elles ne le sont pas.

**Exemple.** $\dfrac{2}{5} = 0{,}4$ et $\dfrac{3{,}6}{9} = 0{,}4$ : les droites sont parallèles.

## Calculer une longueur avec la trigonométrie

1. Vérifier que le triangle est rectangle et repérer l'angle aigu connu.
2. Nommer les côtés (adjacent, opposé, hypoténuse) et choisir la formule avec CAH SOH TOA.
3. Isoler la longueur, calculer, arrondir, puis contrôler : l'hypoténuse doit être le plus grand côté.

**Exemple.** Opposé $4$ cm, angle $30°$ : $\sin 30° = \dfrac{4}{\text{hyp}}$, donc $\text{hyp} = \dfrac{4}{0{,}5} = 8$ cm.

## Calculer un angle avec la trigonométrie

1. Repérer les deux côtés connus par rapport à l'angle cherché.
2. Écrire le rapport correspondant.
3. Utiliser $\arccos$, $\arcsin$ ou $\arctan$, calculatrice en degrés.

**Exemple.** Opposé $3$, hypoténuse $7$ : $\alpha = \arcsin\left(\dfrac{3}{7}\right) \approx 25°$.

## Choisir le bon théorème

| On connaît | On cherche | On utilise |
|---|---|---|
| triangle rectangle, deux longueurs | la troisième longueur | Pythagore |
| triangle rectangle, un angle et une longueur | une longueur | trigonométrie |
| triangle rectangle, deux longueurs | un angle | trigonométrie |
| des droites parallèles | une longueur | Thalès |
| des longueurs sur deux droites sécantes | des droites parallèles ? | réciproque ou contraposée de Thalès |
| les trois côtés | un angle droit ? | réciproque ou contraposée de Pythagore |
