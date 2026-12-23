# Cours

## 1. Solides usuels et volumes

| Solide | Volume |
|---|---|
| Cube d'arête $c$ | $c^3$ |
| Pavé droit de dimensions $L$, $\ell$, $h$ | $L \times \ell \times h$ |
| Prisme droit | $\text{aire de la base} \times h$ |
| Cylindre de révolution de rayon $r$ | $\pi r^2 \times h$ |
| Pyramide | $\dfrac{1}{3} \times \text{aire de la base} \times h$ |
| Cône de révolution de rayon $r$ | $\dfrac{1}{3} \times \pi r^2 \times h$ |

Dans une pyramide ou un cône, la **hauteur** $h$ est la distance du sommet au plan de la base : elle est perpendiculaire à la base. Les faces latérales d'une pyramide sont des triangles.

**Unités.** $1$ m³ $= 1\,000$ dm³, $1$ dm³ $= 1\,000$ cm³ et $1$ L $= 1$ dm³. Toutes les longueurs doivent être dans la même unité avant le calcul.

> **Exemple.** Une pyramide à base carrée de côté $6$ cm et de hauteur $5$ cm a pour volume $\dfrac{1}{3} \times 6^2 \times 5 = 60$ cm³.

## 2. Sphère et boule

**Définitions.** Soit $O$ un point de l'espace et $R$ un nombre positif.

- La **sphère** de centre $O$ et de rayon $R$ est l'ensemble des points $M$ de l'espace tels que $OM = R$. C'est une surface, « creuse » comme une balle de ping-pong.
- La **boule** de centre $O$ et de rayon $R$ est l'ensemble des points $M$ de l'espace tels que $OM \leq R$. Elle est « pleine » comme une boule de pétanque.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 240 220" role="img" aria-label="Sphère de centre O et de rayon R, avec un grand cercle" style="width:100%;max-width:240px;height:auto" font-family="inherit">
<ellipse cx="120" cy="110" rx="90" ry="90" fill="var(--accent, #2563eb)" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
<ellipse cx="120" cy="110" rx="90" ry="26" fill="none" fill-opacity="1" stroke="var(--accent, #2563eb)" stroke-width="1.5" stroke-dasharray="5 4"/>
<ellipse cx="120" cy="110" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="112" y="104" text-anchor="end" fill="currentColor" font-size="14" font-style="italic">O</text>
<line x1="120" y1="110" x2="175.9" y2="130.4" stroke="currentColor" stroke-width="1.5"/>
<ellipse cx="175.9" cy="130.4" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="181.9" y="148.4" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">M</text>
<text x="154" y="114" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">R</text>
</svg>
</div>

**Vocabulaire.** Un **diamètre** est un segment qui joint deux points de la sphère en passant par $O$ ; sa longueur est $2R$. Un **grand cercle** est un cercle de centre $O$ et de rayon $R$ tracé sur la sphère.

> **Exemple.** Si on assimile la Terre à une boule, l'équateur est un grand cercle ; un méridien est un demi-grand cercle qui joint les deux pôles.

## 3. Volume d'une boule

**Propriété.** Une boule de rayon $R$ a pour volume
$$V = \frac{4}{3} \times \pi \times R^3.$$

> **Exemple.** Une boule de rayon $6$ cm a pour volume $\dfrac{4}{3} \times \pi \times 6^3 = 288\pi \approx 905$ cm³.

> **Attention.** On utilise le **rayon**, pas le diamètre, et on l'élève au **cube**.

**Un résultat d'Archimède.** Le cylindre qui contient exactement une boule de rayon $R$ a pour rayon $R$ et pour hauteur $2R$, donc pour volume $\pi R^2 \times 2R = 2\pi R^3$. Le volume de la boule en est exactement les $\dfrac{2}{3}$ : $\dfrac{2}{3} \times 2\pi R^3 = \dfrac{4}{3}\pi R^3$.

## 4. Sections de solides

**Définition.** La **section** d'un solide par un plan est la surface plane obtenue en coupant ce solide par ce plan.

| Solide | Plan de coupe | Section |
|---|---|---|
| Pavé droit | parallèle à une face | rectangle de mêmes dimensions que cette face |
| Cylindre | perpendiculaire à l'axe | disque de même rayon que la base |
| Cylindre | parallèle à l'axe | rectangle dont un côté est la hauteur du cylindre |
| Boule | quelconque (s'il coupe la boule) | disque |

**Section d'une boule.** On coupe une boule de centre $O$ et de rayon $R$ par un plan situé à la distance $d$ de $O$, avec $d < R$. La section est un disque de centre $H$, où $(OH)$ est perpendiculaire au plan et $OH = d$. Si $M$ est un point du bord, le triangle $OHM$ est rectangle en $H$ : le rayon $r = HM$ vérifie
$$r^2 = R^2 - d^2.$$

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 260 220" role="img" aria-label="Boule coupée par un plan à la distance d du centre : triangle OHM rectangle en H" style="width:100%;max-width:260px;height:auto" font-family="inherit">
<ellipse cx="130" cy="115" rx="90" ry="90" fill="var(--accent, #2563eb)" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
<ellipse cx="130" cy="61" rx="72" ry="15" fill="var(--accent, #2563eb)" fill-opacity="0.25" stroke="var(--accent, #2563eb)" stroke-width="1.5"/>
<ellipse cx="130" cy="115" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="130" cy="61" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="202" cy="61" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="130" y1="115" x2="130" y2="61" stroke="currentColor" stroke-width="1.5"/>
<line x1="130" y1="61" x2="202" y2="61" stroke="currentColor" stroke-width="1.5"/>
<line x1="130" y1="115" x2="202" y2="61" stroke="currentColor" stroke-width="1.5"/>
<polyline points="130,71 140,71 140,61" fill="none" stroke="currentColor" stroke-width="1.2"/>
<text x="122" y="126" text-anchor="end" fill="currentColor" font-size="14" font-style="italic">O</text>
<text x="122" y="58" text-anchor="end" fill="currentColor" font-size="14" font-style="italic">H</text>
<text x="210" y="61" text-anchor="start" fill="currentColor" font-size="14" font-style="italic">M</text>
<text x="122" y="93" text-anchor="end" fill="currentColor" font-size="14" font-style="italic">d</text>
<text x="166" y="55" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">r</text>
<text x="176" y="98" text-anchor="middle" fill="currentColor" font-size="14" font-style="italic">R</text>
</svg>
</div>

- Si $d = 0$, le plan passe par le centre : la section est un disque de rayon $R$, bordé par un grand cercle.
- Si $d = R$, le plan touche la boule en un seul point.
- Si $d > R$, il n'y a pas de section.

> **Exemple.** Une boule de rayon $13$ cm est coupée par un plan à $5$ cm de son centre. $r^2 = 13^2 - 5^2 = 144$, donc $r = 12$ cm.

## 5. Agrandissement et réduction

**Propriété.** Quand on multiplie toutes les longueurs d'un solide par un nombre $k > 0$ :

- les aires sont multipliées par $k^2$ ;
- les volumes sont multipliés par $k^3$ ;
- les angles ne changent pas.

Si $k > 1$, c'est un agrandissement ; si $k < 1$, c'est une réduction.

> **Exemple.** Une boule de rayon deux fois plus grand a un volume $2^3 = 8$ fois plus grand.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Sphère ou boule

$O$ est le centre d'une sphère de rayon $4$ cm. Pour chaque point, dire s'il appartient à la sphère, à la boule, aux deux ou à aucune : $OA = 4$ cm ; $OB = 2{,}5$ cm ; $OC = 4{,}1$ cm ; le point $O$ lui-même.

<details><summary>Corrigé</summary>

- $A$ : $OA = 4$, il est sur la sphère, donc aussi dans la boule.
- $B$ : $OB < 4$, il est dans la boule, mais pas sur la sphère.
- $C$ : $OC > 4$, il n'est ni sur la sphère ni dans la boule.
- $O$ : distance $0$, il est dans la boule, mais pas sur la sphère.

</details>

### Exercice 2 · ★☆☆☆☆ — Volumes directs

Calculer le volume exact, puis arrondi au cm³ :

- a) d'une boule de rayon $3$ cm ;
- b) d'une boule de diamètre $10$ cm ;
- c) d'un cône de rayon $4$ cm et de hauteur $9$ cm.

<details><summary>Corrigé</summary>

a) $\dfrac{4}{3} \times \pi \times 27 = 36\pi \approx 113$ cm³.

b) Le rayon est $5$ cm : $\dfrac{4}{3} \times \pi \times 125 = \dfrac{500\pi}{3} \approx 524$ cm³.

c) $\dfrac{1}{3} \times \pi \times 16 \times 9 = 48\pi \approx 151$ cm³.

</details>

### Exercice 3 · ★★☆☆☆ — Sections du pavé

$ABCDEFGH$ est un pavé droit avec $AB = 8$ cm, $BC = 5$ cm et $AE = 6$ cm ($ABCD$ est une face et $[AE]$ est une arête perpendiculaire à cette face).

1. On le coupe par un plan parallèle à la face $ABCD$. Quelle est la nature de la section ? ses dimensions ?
2. On le coupe par un plan parallèle à la face $BCGF$, à $3$ cm de cette face. Quelle est l'aire de la section ?
3. Quels sont les volumes des deux solides obtenus à la question 2 ?

<details><summary>Corrigé</summary>

1. Un rectangle de $8$ cm sur $5$ cm.
2. La section est un rectangle identique à $BCGF$ : $BC = 5$ cm sur $BF = AE = 6$ cm, soit $30$ cm².
3. Ce sont deux pavés droits de base $30$ cm² et de longueurs $3$ cm et $8 - 3 = 5$ cm : $90$ cm³ et $150$ cm³. Total : $240 = 8 \times 5 \times 6$ cm³.

</details>

### Exercice 4 · ★★☆☆☆ — Couper une orange

Une orange, assimilée à une boule de rayon $5$ cm, est coupée par un plan situé à $3$ cm de son centre.

1. Quelle est la nature de la section ?
2. Calculer son rayon et son aire (arrondie au cm²).

<details><summary>Corrigé</summary>

1. C'est un disque.
2. $r^2 = 5^2 - 3^2 = 16$, donc $r = 4$ cm. Aire : $\pi \times 4^2 = 16\pi \approx 50$ cm².

</details>

### Exercice 5 · ★★☆☆☆ — Section d'un cylindre

Un cylindre de révolution a pour rayon $6$ cm et pour hauteur $10$ cm.

1. On le coupe par un plan perpendiculaire à son axe. Quelle est l'aire exacte de la section ?
2. On le coupe par un plan contenant son axe. Quelles sont les dimensions de la section ?

<details><summary>Corrigé</summary>

1. La section est un disque de rayon $6$ cm, d'aire $36\pi$ cm².
2. C'est un rectangle de $12$ cm (le diamètre) sur $10$ cm (la hauteur).

</details>

### Exercice 6 · ★★★☆☆ — La glace

Un cornet en forme de cône a un rayon de $3$ cm et une hauteur de $12$ cm. On le remplit entièrement de glace, puis on ajoute dessus une demi-boule de rayon $3$ cm.

1. Calculer le volume total de glace, en valeur exacte puis au cm³ près.
2. Combien de cornets peut-on servir avec un bac de $2$ L ?

<details><summary>Corrigé</summary>

1. Cône : $\dfrac{1}{3} \times \pi \times 9 \times 12 = 36\pi$. Demi-boule : $\dfrac{1}{2} \times \dfrac{4}{3} \times \pi \times 27 = 18\pi$. Total : $54\pi \approx 170$ cm³.
2. $2$ L $= 2\,000$ cm³ et $\dfrac{2\,000}{54\pi} \approx 11{,}8$ : on peut servir $11$ cornets.

</details>

### Exercice 7 · ★★★☆☆ — Section parallèle à l'axe

Un cylindre de révolution a pour rayon $10$ cm et pour hauteur $15$ cm. On le coupe par un plan parallèle à son axe, à $6$ cm de cet axe.

1. Quelle est la nature de la section ?
2. Calculer ses dimensions.

<details><summary>Corrigé</summary>

1. C'est un rectangle dont un côté mesure $15$ cm (la hauteur).
2. Vu de dessus, le plan coupe le disque de base suivant une corde $[AB]$ située à $6$ cm du centre $O$. Si $H$ est le milieu de $[AB]$, le triangle $OHA$ est rectangle en $H$ : $HA^2 = 10^2 - 6^2 = 64$, donc $HA = 8$ cm et $AB = 16$ cm. La section est un rectangle de $16$ cm sur $15$ cm.

</details>

### Exercice 8 · ★★★☆☆ — Les balles de tennis

Une boîte cylindrique contient exactement $3$ balles de tennis empilées, de rayon $3{,}3$ cm, qui touchent le bord, le fond et le couvercle.

1. Quelles sont les dimensions intérieures de la boîte ?
2. Quelle fraction du volume de la boîte les balles occupent-elles ?

<details><summary>Corrigé</summary>

1. Rayon $3{,}3$ cm et hauteur $6 \times 3{,}3 = 19{,}8$ cm.
2. Avec $R$ le rayon : volume de la boîte $\pi R^2 \times 6R = 6\pi R^3$, volume des balles $3 \times \dfrac{4}{3}\pi R^3 = 4\pi R^3$. Fraction occupée : $\dfrac{4\pi R^3}{6\pi R^3} = \dfrac{2}{3}$.

</details>

### Exercice 9 · ★★★★☆ — La maquette de la pyramide

La pyramide du Louvre a une base carrée d'environ $35$ m de côté et une hauteur d'environ $21$ m.

1. Calculer son volume.
2. On en réalise une maquette à l'échelle $\dfrac{1}{100}$. Quelles sont les dimensions de la maquette ?
3. Par combien faut-il multiplier le volume réel pour obtenir celui de la maquette ? Calculer ce volume en cm³.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{3} \times 35^2 \times 21 = 8\,575$ m³.
2. Côté : $35$ cm. Hauteur : $21$ cm.
3. Par $\left(\dfrac{1}{100}\right)^3 = 10^{-6}$. Volume : $8\,575 \times 10^{-6}$ m³ $= 0{,}008575$ m³ $= 8\,575$ cm³. Vérification : $\dfrac{1}{3} \times 35^2 \times 21 = 8\,575$.

</details>

### Exercice 10 · ★★★★☆ — Le verre conique

Un verre a la forme d'un cône de révolution (pointe en bas) de rayon $4$ cm et de hauteur $12$ cm.

1. Calculer sa contenance exacte.
2. On verse de l'eau jusqu'à la mi-hauteur. L'eau forme un cône, réduction du verre. Quel est le coefficient de réduction ?
3. Quelle fraction du verre est remplie ? Commenter.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{3} \times \pi \times 4^2 \times 12 = 64\pi$ cm³.
2. $k = \dfrac{6}{12} = \dfrac{1}{2}$.
3. Le volume est multiplié par $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$ : l'eau occupe $8\pi$ cm³. À mi-hauteur, le verre n'est rempli qu'au huitième.

</details>

### Exercice 11 · ★★★★★ — La bille dans l'eau

Un récipient cylindrique de rayon $6$ cm contient de l'eau. On y plonge une bille en acier, entièrement recouverte par l'eau : le niveau monte de $1$ cm.

1. Quel est le volume de la bille ?
2. Montrer que le rayon $R$ de la bille vérifie $R^3 = 27$ et en déduire $R$.
3. De combien le niveau monterait-il avec une bille de rayon deux fois plus petit ?

<details><summary>Corrigé</summary>

1. Le volume de la bille est celui de l'eau déplacée : un cylindre de rayon $6$ cm et de hauteur $1$ cm, soit $36\pi$ cm³.
2. $\dfrac{4}{3}\pi R^3 = 36\pi$, donc $R^3 = 36 \times \dfrac{3}{4} = 27$. Comme $3^3 = 27$, $R = 3$ cm.
3. Le volume serait divisé par $2^3 = 8$, donc le niveau monterait de $\dfrac{1}{8} = 0{,}125$ cm.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Volume d'un cube d'arête $3$ cm <details><summary>Réponse</summary>$27$ cm³</details>
2. Volume d'un pavé de $2$ cm, $5$ cm et $7$ cm <details><summary>Réponse</summary>$70$ cm³</details>
3. Formule du volume d'une pyramide <details><summary>Réponse</summary>$\dfrac{1}{3} \times \text{aire de la base} \times h$</details>
4. Formule du volume d'une boule <details><summary>Réponse</summary>$\dfrac{4}{3}\pi R^3$</details>
5. Volume d'une pyramide de base $12$ cm² et de hauteur $5$ cm <details><summary>Réponse</summary>$20$ cm³</details>
6. Nature des faces latérales d'une pyramide <details><summary>Réponse</summary>Des triangles</details>
7. Nombre de faces d'une pyramide à base carrée <details><summary>Réponse</summary>$5$</details>
8. Section d'une boule par un plan <details><summary>Réponse</summary>Un disque</details>
9. Section d'un cylindre par un plan perpendiculaire à l'axe <details><summary>Réponse</summary>Un disque de même rayon</details>
10. $2$ L en cm³ <details><summary>Réponse</summary>$2\,000$ cm³</details>
11. $1$ m³ en litres <details><summary>Réponse</summary>$1\,000$ L</details>
12. Longueurs multipliées par $3$ : volume multiplié par… <details><summary>Réponse</summary>$27$</details>
13. Longueurs multipliées par $10$ : aires multipliées par… <details><summary>Réponse</summary>$100$</details>
14. Diamètre d'une sphère de rayon $4{,}5$ cm <details><summary>Réponse</summary>$9$ cm</details>
15. Volume exact d'un cylindre de rayon $2$ cm et de hauteur $5$ cm <details><summary>Réponse</summary>$20\pi$ cm³</details>

# Fiches méthodes

## Calculer un volume avec la bonne formule

1. Reconnaître le solide et sa base.
2. Mettre toutes les longueurs dans la même unité ; passer du diamètre au rayon si besoin.
3. Appliquer la formule : penser au $\dfrac{1}{3}$ pour les solides pointus (pyramide, cône).
4. Donner la valeur exacte avec $\pi$, puis arrondir à la fin.

**Exemple.** Cône de diamètre $6$ cm et de hauteur $7$ cm : $\dfrac{1}{3} \times \pi \times 3^2 \times 7 = 21\pi \approx 66$ cm³.

## Calculer le rayon d'une section de boule

1. Faire un schéma en coupe avec le centre $O$, le centre $H$ de la section et un point $M$ du bord.
2. Le triangle $OHM$ est rectangle en $H$, avec $OM = R$ et $OH = d$.
3. Appliquer le théorème de Pythagore : $HM^2 = R^2 - d^2$.

**Exemple.** $R = 10$ cm et $d = 6$ cm : $HM^2 = 100 - 36 = 64$, donc $HM = 8$ cm.

## Reconnaître la nature d'une section

1. Identifier le solide et la position du plan (parallèle à une face, à l'axe, perpendiculaire à l'axe).
2. Utiliser le tableau du cours : pavé → rectangle ; cylindre → disque ou rectangle ; boule → disque.
3. Dessiner la section **en vraie grandeur** avec ses dimensions.

**Exemple.** Un cube d'arête $4$ cm coupé par un plan parallèle à une face : un carré de côté $4$ cm.

## Calculer le volume d'un solide composé

1. Découper le solide en solides usuels.
2. Calculer chaque volume en valeur exacte.
3. Additionner (ou soustraire s'il y a un creux), puis arrondir.

**Exemple.** Un cylindre de rayon $3$ cm et de hauteur $8$ cm surmonté d'une demi-boule de rayon $3$ cm : $72\pi + 18\pi = 90\pi \approx 283$ cm³.
