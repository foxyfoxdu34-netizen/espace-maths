# Cours

## 1. Droites remarquables

| Droite | Définition | Point de concours |
|---|---|---|
| **Médiatrice** d'un côté | perpendiculaire au côté en son milieu | centre du cercle circonscrit |
| **Médiane** | passe par un sommet et le milieu du côté opposé | centre de gravité |
| **Hauteur** | passe par un sommet, perpendiculaire au côté opposé | orthocentre |
| **Bissectrice** | partage un angle en deux angles égaux | centre du cercle inscrit |

Dans un triangle **isocèle en $A$**, la médiatrice de $[BC]$, la médiane, la hauteur et la bissectrice issues de $A$ sont confondues.

## 2. La droite des milieux

**Théorème 1.** Dans un triangle, la droite qui passe par les milieux de deux côtés est **parallèle** au troisième côté.

**Théorème 2.** Dans un triangle, le segment qui joint les milieux de deux côtés mesure la **moitié** du troisième côté.

**Théorème 3.** Dans un triangle, la droite qui passe par le milieu d'un côté et qui est parallèle à un deuxième côté coupe le troisième côté en son **milieu**.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 298 196" width="298" height="196" role="img" aria-label="Triangle ABC, I milieu de [AB], J milieu de [AC]" style="max-width:100%;min-width:298px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(34 28)"><line x1="80" y1="0" x2="0" y2="140" stroke="#1e2333" stroke-width="2" /><line x1="80" y1="0" x2="230" y2="140" stroke="#1e2333" stroke-width="2" /><line x1="0" y1="140" x2="230" y2="140" stroke="#1e2333" stroke-width="2" /><line x1="40" y1="70" x2="155" y2="70" stroke="#1e2333" stroke-width="2" /><text x="76.4" y="-9.6" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="-13.1" y="152.3" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text><text x="243.8" y="151" fill="#1e2333" text-anchor="middle" font-weight="bold">C</text><text x="25.4" y="71.6" fill="#1e2333" text-anchor="middle" font-weight="bold">I</text><text x="169.5" y="71.2" fill="#1e2333" text-anchor="middle" font-weight="bold">J</text></g></svg></div>

*Démonstration des théorèmes 1 et 2.* $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$. On note $K$ l'image de $I$ par le demi-tour de centre $J$.

- $J$ est le milieu de $[AC]$ et de $[IK]$ : $AICK$ est un parallélogramme. Donc $(CK) \parallel (AI)$ et $CK = AI$.
- $I$ est le milieu de $[AB]$, donc $(CK) \parallel (IB)$ et $CK = IB$.
- Le quadrilatère $IBCK$ a deux côtés opposés parallèles et de même longueur : c'est un parallélogramme. Donc $(IK) \parallel (BC)$ et $IK = BC$.

Comme $J$ est sur $[IK]$, $(IJ) \parallel (BC)$. Comme $J$ est le milieu de $[IK]$, $IJ = \dfrac{IK}{2} = \dfrac{BC}{2}$. Le théorème 3 est admis.

> **Exemple.** $I$ et $J$ sont les milieux de $[AB]$ et $[AC]$, et $BC = 7$ cm : $(IJ) \parallel (BC)$ et $IJ = 3{,}5$ cm.

## 3. Le théorème de Pythagore

**Vocabulaire.** Dans un triangle rectangle, l'**hypoténuse** est le côté opposé à l'angle droit. C'est le plus long côté.

**Théorème de Pythagore.** Si un triangle $ABC$ est rectangle en $A$, alors
$$BC^2 = AB^2 + AC^2.$$

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 244 242" width="244" height="242" role="img" aria-label="Grand carré contenant quatre triangles rectangles identiques et un carré incliné" style="max-width:100%;min-width:244px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="14" y1="228" x2="14" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="44" y1="228" x2="44" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="74" y1="228" x2="74" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="104" y1="228" x2="104" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="134" y1="228" x2="134" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="164" y1="228" x2="164" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="194" y1="228" x2="194" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="224" y1="228" x2="224" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="228" x2="224" y2="228" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="198" x2="224" y2="198" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="168" x2="224" y2="168" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="138" x2="224" y2="138" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="108" x2="224" y2="108" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="78" x2="224" y2="78" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="48" x2="224" y2="48" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="18" x2="224" y2="18" stroke="#e1ddd3" stroke-width="1" /><polygon points="104,228 224,138 134,18 14,108" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><line x1="14" y1="228" x2="224" y2="228" stroke="#1e2333" stroke-width="2" /><line x1="224" y1="228" x2="224" y2="18" stroke="#1e2333" stroke-width="2" /><line x1="224" y1="18" x2="14" y2="18" stroke="#1e2333" stroke-width="2" /><line x1="14" y1="18" x2="14" y2="228" stroke="#1e2333" stroke-width="2" /></svg></div>

*Démonstration.* On note $a$ et $b$ les côtés de l'angle droit et $c$ l'hypoténuse. On place quatre triangles identiques dans un carré de côté $a + b$, comme sur la figure. Il reste au centre un quadrilatère de côtés $c$. Ses angles sont droits : le long d'un côté du grand carré, l'angle du centre et les deux angles aigus du triangle forment un angle plat, et ces deux angles aigus ont pour somme $90°$. C'est donc un carré d'aire $c^2$.

On déplace ensuite les quatre triangles dans le même grand carré pour former deux rectangles de côtés $a$ et $b$. Il reste alors deux carrés, d'aires $a^2$ et $b^2$.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 244 242" width="244" height="242" role="img" aria-label="Même grand carré contenant deux carrés et deux rectangles coupés en triangles" style="max-width:100%;min-width:244px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="14" y1="228" x2="14" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="44" y1="228" x2="44" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="74" y1="228" x2="74" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="104" y1="228" x2="104" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="134" y1="228" x2="134" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="164" y1="228" x2="164" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="194" y1="228" x2="194" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="224" y1="228" x2="224" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="228" x2="224" y2="228" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="198" x2="224" y2="198" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="168" x2="224" y2="168" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="138" x2="224" y2="138" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="108" x2="224" y2="108" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="78" x2="224" y2="78" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="48" x2="224" y2="48" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="18" x2="224" y2="18" stroke="#e1ddd3" stroke-width="1" /><polygon points="14,228 134,228 134,108 14,108" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><polygon points="134,108 224,108 224,18 134,18" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><line x1="14" y1="228" x2="224" y2="228" stroke="#1e2333" stroke-width="2" /><line x1="224" y1="228" x2="224" y2="18" stroke="#1e2333" stroke-width="2" /><line x1="224" y1="18" x2="14" y2="18" stroke="#1e2333" stroke-width="2" /><line x1="14" y1="18" x2="14" y2="228" stroke="#1e2333" stroke-width="2" /><line x1="134" y1="228" x2="224" y2="108" stroke="#1e2333" stroke-width="2" /><line x1="14" y1="108" x2="134" y2="18" stroke="#1e2333" stroke-width="2" /></svg></div>

Le grand carré et les quatre triangles n'ont pas changé d'aire. Ce qui reste a donc la même aire dans les deux cas : $c^2 = a^2 + b^2$.

> **Exemple (hypoténuse).** $ABC$ rectangle en $A$, $AB = 5$ cm et $AC = 12$ cm : $BC^2 = 25 + 144 = 169$, donc $BC = \sqrt{169} = 13$ cm.

> **Exemple (côté de l'angle droit).** $DEF$ rectangle en $D$, $EF = 9$ cm et $DE = 4$ cm : $81 = 16 + DF^2$, donc $DF^2 = 65$ et $DF = \sqrt{65} \approx 8{,}1$ cm.

## 4. Réciproque et contraposée

**Un peu de logique.** Un théorème s'écrit « si P, alors Q ».

- Sa **contraposée** est « si Q est fausse, alors P est fausse ». Elle est **toujours vraie** quand le théorème est vrai.
- Sa **réciproque** est « si Q, alors P ». Elle peut être vraie **ou fausse** : il faut la démontrer.

> **Exemple.** « Si un quadrilatère est un carré, alors il a quatre angles droits » est vrai. La réciproque est fausse (un rectangle non carré est un contre-exemple). La contraposée est vraie : sans quatre angles droits, ce n'est pas un carré.

**Réciproque du théorème de Pythagore.** Si $BC^2 = AB^2 + AC^2$, alors le triangle $ABC$ est **rectangle en $A$**.

**Contraposée.** Si $[BC]$ est le plus long côté et si $BC^2 \neq AB^2 + AC^2$, alors le triangle $ABC$ **n'est pas rectangle**.

Si le triangle était rectangle, l'hypoténuse serait le plus long côté : il suffit donc de tester celui-là.

> **Exemple.** Côtés $6$, $8$ et $10$ : $10^2 = 100$ et $6^2 + 8^2 = 100$. Le triangle est rectangle (réciproque).

> **Exemple.** Côtés $5$, $7$ et $9$ : $9^2 = 81$ et $5^2 + 7^2 = 74$. Le triangle n'est pas rectangle (contraposée).

## 5. Triangle rectangle et cercle

**Théorème.** Si un triangle est rectangle, alors le centre de son cercle circonscrit est le **milieu de l'hypoténuse**.

**Réciproque.** Si un triangle est inscrit dans un cercle dont un côté est un **diamètre**, alors il est rectangle, et ce côté est son hypoténuse.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 260 225" width="260" height="225" role="img" aria-label="Triangle inscrit dans un cercle dont un côté est un diamètre" style="max-width:100%;min-width:260px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><circle cx="130" cy="120" r="90" fill="none" stroke="#27489b" stroke-width="1.6"/><circle cx="130" cy="120" r="3" fill="#1e2333"/><line x1="40" y1="120" x2="220" y2="120" stroke="#1e2333" stroke-width="2" /><line x1="40" y1="120" x2="175" y2="42.1" stroke="#1e2333" stroke-width="2" /><line x1="220" y1="120" x2="175" y2="42.1" stroke="#1e2333" stroke-width="2" /><polyline points="165.5,47.6 171,57.1 180.5,51.6" fill="none" stroke="#b3261e" stroke-width="1.6"/><text x="28" y="125" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="232" y="125" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text><text x="182.5" y="34.1" fill="#1e2333" text-anchor="middle" font-weight="bold">C</text><text x="130" y="138" fill="#1e2333" text-anchor="middle" font-weight="bold">O</text></svg></div>

*Démonstration (les deux sens).* Soit $O$ le milieu de $[AB]$ et $D$ l'image de $C$ par le demi-tour de centre $O$. $O$ est le milieu de $[AB]$ et de $[CD]$, donc $ACBD$ est un parallélogramme.

- Si $ABC$ est rectangle en $C$, ce parallélogramme a un angle droit : c'est un rectangle. Ses diagonales ont la même longueur et le même milieu, donc $OA = OB = OC$. Le cercle de centre $O$ passe par $A$, $B$ et $C$.
- Si $C$ est sur le cercle de diamètre $[AB]$, alors $OC = OA = OB$, donc $CD = AB$. Un parallélogramme dont les diagonales ont la même longueur est un rectangle : $ABC$ est rectangle en $C$.

**Conséquence.** Dans un triangle rectangle, la médiane issue de l'angle droit mesure la moitié de l'hypoténuse.

> **Exemple.** $ABC$ est rectangle en $C$ avec $AB = 11$ cm et $O$ milieu de $[AB]$ : $OC = 5{,}5$ cm.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Reconnaître des droites

Dans un triangle $ABC$, nommer chaque droite.

1. Elle passe par $A$ et par le milieu de $[BC]$.
2. Elle passe par $B$ et est perpendiculaire à $(AC)$.
3. Elle passe par le milieu de $[AB]$ et est perpendiculaire à $(AB)$.
4. Elle partage l'angle $\widehat{BCA}$ en deux angles égaux.

<details><summary>Corrigé</summary>

1. La médiane issue de $A$.
2. La hauteur issue de $B$.
3. La médiatrice de $[AB]$.
4. La bissectrice de l'angle $\widehat{BCA}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Écrire l'égalité

Écrire l'égalité de Pythagore pour :

1. le triangle $RST$ rectangle en $S$ ;
2. le triangle $KLM$ rectangle en $M$.

<details><summary>Corrigé</summary>

1. L'hypoténuse est $[RT]$ : $RT^2 = RS^2 + ST^2$.
2. L'hypoténuse est $[KL]$ : $KL^2 = KM^2 + ML^2$.

</details>

### Exercice 3 · ★★☆☆☆ — Calculer une longueur

1. $ABC$ est rectangle en $A$, $AB = 8$ cm et $AC = 15$ cm. Calculer $BC$.
2. $DEF$ est rectangle en $E$, $DF = 7$ cm et $DE = 3$ cm. Calculer $EF$ (valeur exacte, puis arrondie au millimètre).

<details><summary>Corrigé</summary>

1. $BC^2 = 64 + 225 = 289$, donc $BC = 17$ cm.
2. $[DF]$ est l'hypoténuse : $49 = 9 + EF^2$, donc $EF^2 = 40$ et $EF = \sqrt{40} \approx 6{,}3$ cm.

</details>

### Exercice 4 · ★★☆☆☆ — Rectangle ou non ?

Les triangles suivants sont-ils rectangles ? Citer l'énoncé utilisé.

1. $AB = 9$ ; $BC = 12$ ; $AC = 15$.
2. $DE = 6$ ; $EF = 11$ ; $DF = 9$.

<details><summary>Corrigé</summary>

1. Plus long côté : $AC^2 = 225$. $AB^2 + BC^2 = 81 + 144 = 225$. Égalité : d'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$.
2. Plus long côté : $EF^2 = 121$. $DE^2 + DF^2 = 36 + 81 = 117$. Pas d'égalité : d'après la contraposée du théorème de Pythagore, $DEF$ n'est pas rectangle.

</details>

### Exercice 5 · ★★☆☆☆ — Droite des milieux

Dans le triangle $MNP$, $NP = 9$ cm. $E$ est le milieu de $[MN]$ et $F$ celui de $[MP]$.

1. Démontrer que $(EF)$ est parallèle à $(NP)$.
2. Calculer $EF$.

<details><summary>Corrigé</summary>

1. Dans le triangle $MNP$, $E$ et $F$ sont les milieux de $[MN]$ et $[MP]$. Or la droite qui passe par les milieux de deux côtés est parallèle au troisième. Donc $(EF) \parallel (NP)$.
2. $EF = \dfrac{NP}{2} = 4{,}5$ cm.

</details>

### Exercice 6 · ★★★☆☆ — L'échelle

Une échelle de $6{,}5$ m est appuyée contre un mur vertical. Son pied est à $2{,}5$ m du mur.

1. À quelle hauteur arrive-t-elle ?
2. On écarte le pied de $1{,}4$ m de plus. De combien le haut descend-il ?

<details><summary>Corrigé</summary>

1. $h^2 = 6{,}5^2 - 2{,}5^2 = 42{,}25 - 6{,}25 = 36$, donc $h = 6$ m.
2. Le pied est à $3{,}9$ m : $h^2 = 42{,}25 - 15{,}21 = 27{,}04$, donc $h = 5{,}2$ m. Le haut descend de $0{,}8$ m.

</details>

### Exercice 7 · ★★★☆☆ — Dans un cercle

$(\mathcal{C})$ est un cercle de diamètre $[AB]$ avec $AB = 10$ cm. $M$ est un point du cercle tel que $AM = 6$ cm.

1. Quelle est la nature du triangle $AMB$ ? Justifier.
2. Calculer $MB$.
3. Quelle est la longueur de la médiane issue de $M$ ?

<details><summary>Corrigé</summary>

1. $AMB$ est inscrit dans un cercle dont le côté $[AB]$ est un diamètre : il est rectangle en $M$.
2. $MB^2 = 10^2 - 6^2 = 64$, donc $MB = 8$ cm.
3. Elle joint $M$ au centre du cercle : c'est un rayon, $5$ cm.

</details>

### Exercice 8 · ★★★☆☆ — Réciproque et contraposée

Pour chaque énoncé vrai, écrire la réciproque et la contraposée, et dire si la réciproque est vraie.

1. Si un nombre se termine par $0$, alors il est divisible par $5$.
2. Si un triangle est isocèle en $A$, alors $AB = AC$.

<details><summary>Corrigé</summary>

1. Réciproque : « si un nombre est divisible par $5$, alors il se termine par $0$ ». Fausse : $15$ est un contre-exemple. Contraposée : « si un nombre n'est pas divisible par $5$, alors il ne se termine pas par $0$ ». Vraie.
2. Réciproque : « si $AB = AC$, alors le triangle est isocèle en $A$ ». Vraie. Contraposée : « si $AB \neq AC$, alors le triangle n'est pas isocèle en $A$ ». Vraie.

</details>

### Exercice 9 · ★★★★☆ — Un rectangle sans équerre

1. Tracer un cercle de centre $O$, puis deux de ses diamètres $[AC]$ et $[BD]$.
2. Démontrer que $ABCD$ est un rectangle, de deux façons.

<details><summary>Corrigé</summary>

Première façon : $O$ est le milieu des diagonales $[AC]$ et $[BD]$, donc $ABCD$ est un parallélogramme. $AC = BD$ (deux diamètres du même cercle), donc c'est un rectangle.

Seconde façon : $B$ et $D$ sont sur le cercle de diamètre $[AC]$, donc $\widehat{ABC} = \widehat{CDA} = 90°$. $A$ et $C$ sont sur le cercle de diamètre $[BD]$, donc $\widehat{DAB} = \widehat{BCD} = 90°$. Quatre angles droits : c'est un rectangle.

</details>

### Exercice 10 · ★★★★☆ — Hauteur d'un triangle isocèle

$ABC$ est isocèle en $A$ avec $AB = AC = 10$ cm et $BC = 12$ cm. $H$ est le pied de la hauteur issue de $A$.

1. Justifier que $H$ est le milieu de $[BC]$.
2. Calculer $AH$, puis l'aire du triangle.
3. En déduire la longueur de la hauteur issue de $B$.

<details><summary>Corrigé</summary>

1. Dans un triangle isocèle en $A$, la hauteur issue de $A$ est aussi une médiane.
2. $BH = 6$ cm. $AHB$ est rectangle en $H$ : $AH^2 = 100 - 36 = 64$, donc $AH = 8$ cm. Aire : $\dfrac{12 \times 8}{2} = 48$ cm².
3. En prenant $[AC]$ comme base : $\dfrac{10 \times h}{2} = 48$, donc $h = 9{,}6$ cm.

</details>

### Exercice 11 · ★★★★★ — Le théorème de Varignon

$ABCD$ est un quadrilatère. $I$, $J$, $K$ et $L$ sont les milieux de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.

1. Dans le triangle $ABC$, que peut-on dire de $(IJ)$ et de la longueur $IJ$ ?
2. Même question pour $(LK)$ dans le triangle $ADC$.
3. En déduire la nature de $IJKL$.
4. À quelle condition sur les diagonales de $ABCD$ est-ce un rectangle ?

<details><summary>Corrigé</summary>

1. $I$ et $J$ sont les milieux de $[AB]$ et $[BC]$ : $(IJ) \parallel (AC)$ et $IJ = \dfrac{AC}{2}$.
2. De même, $(LK) \parallel (AC)$ et $LK = \dfrac{AC}{2}$.
3. $(IJ)$ et $(LK)$ sont parallèles à une même droite, donc parallèles entre elles, et $IJ = LK$. $IJKL$ a deux côtés opposés parallèles et de même longueur : c'est un parallélogramme.
4. De même, $(JK) \parallel (BD)$. Les côtés de $IJKL$ sont parallèles aux diagonales de $ABCD$ : $IJKL$ est un rectangle si $(AC)$ et $(BD)$ sont perpendiculaires.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $ABC$ rectangle en $B$ : quelle est l'hypoténuse ? <details><summary>Réponse</summary>$[AC]$</details>
2. Côtés de l'angle droit $3$ et $4$ : hypoténuse ? <details><summary>Réponse</summary>$5$</details>
3. Hypoténuse $13$, un côté $5$ : l'autre côté ? <details><summary>Réponse</summary>$12$</details>
4. Un triangle de côtés $2$, $3$, $4$ est-il rectangle ? <details><summary>Réponse</summary>Non : $16 \neq 4 + 9$.</details>
5. $I$ et $J$ milieux de deux côtés, troisième côté $12$ : $IJ$ ? <details><summary>Réponse</summary>$6$</details>
6. $IJ = 3{,}5$ : longueur du troisième côté ? <details><summary>Réponse</summary>$7$</details>
7. Centre du cercle circonscrit d'un triangle rectangle <details><summary>Réponse</summary>Le milieu de l'hypoténuse</details>
8. Hypoténuse $9$ : longueur de la médiane issue de l'angle droit <details><summary>Réponse</summary>$4{,}5$</details>
9. Droite passant par un sommet et le milieu du côté opposé <details><summary>Réponse</summary>Une médiane</details>
10. Droite perpendiculaire à un côté en son milieu <details><summary>Réponse</summary>La médiatrice de ce côté</details>
11. Point de concours des médiatrices <details><summary>Réponse</summary>Le centre du cercle circonscrit</details>
12. $M$ sur le cercle de diamètre $[AB]$ : mesure de $\widehat{AMB}$ <details><summary>Réponse</summary>$90°$</details>
13. La contraposée d'un énoncé vrai est-elle vraie ? <details><summary>Réponse</summary>Oui, toujours</details>
14. La réciproque d'un énoncé vrai est-elle vraie ? <details><summary>Réponse</summary>Pas toujours</details>
15. $x$ positif et $x^2 = 64$ : $x$ ? <details><summary>Réponse</summary>$8$</details>

# Fiches méthodes

## Calculer une longueur avec le théorème de Pythagore

1. Vérifier que le triangle est rectangle et repérer l'hypoténuse.
2. Écrire l'égalité avec les lettres, puis remplacer.
3. Si on cherche l'hypoténuse, on **additionne** les carrés. Si on cherche un côté de l'angle droit, on **soustrait**.
4. Prendre la racine carrée. Contrôler : l'hypoténuse est le plus long côté.

**Exemple.** Hypoténuse $8$, côté $5$ : $64 - 25 = 39$, donc l'autre côté mesure $\sqrt{39} \approx 6{,}2$.

## Prouver qu'un triangle est rectangle ou non

1. Repérer le plus long côté.
2. Calculer **séparément** son carré, puis la somme des carrés des deux autres.
3. Égalité : réciproque de Pythagore, le triangle est rectangle. Pas d'égalité : contraposée, il ne l'est pas.

**Exemple.** $2{,}5$ ; $6$ ; $6{,}5$ : $6{,}5^2 = 42{,}25$ et $2{,}5^2 + 6^2 = 42{,}25$. Le triangle est rectangle.

## Choisir le bon théorème des milieux

| On sait que… | On conclut que… |
|---|---|
| $I$ et $J$ sont les milieux de deux côtés | la droite $(IJ)$ est parallèle au troisième côté |
| $I$ et $J$ sont les milieux de deux côtés | $IJ$ est la moitié du troisième côté |
| $I$ est le milieu d'un côté et la droite est parallèle à un deuxième côté | elle coupe le troisième côté en son milieu |

## Utiliser le cercle circonscrit

1. Pour prouver qu'un triangle est rectangle : montrer qu'un de ses côtés est un diamètre et que le troisième sommet est sur le cercle.
2. Pour trouver le centre du cercle circonscrit d'un triangle rectangle : prendre le milieu de l'hypoténuse.

**Exemple.** $AB = 6$ cm est un diamètre et $C$ est sur le cercle : $ABC$ est rectangle en $C$ et le rayon est $3$ cm.
