# Cours

## 1. Reconnaître les solides

**Solides déjà connus.** Le **cube** et le **pavé droit**, le **prisme droit** (deux bases polygonales superposables et parallèles, des faces latérales rectangulaires) et le **cylindre de révolution** (deux disques superposables et parallèles).

**Pyramide.** Une pyramide de sommet $S$ a une **base** polygonale. Ses **faces latérales** sont des triangles qui ont tous $S$ pour sommet. La **hauteur** est le segment qui joint $S$ au plan de la base, perpendiculairement à ce plan ; ce mot désigne aussi sa longueur.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 260 212" width="260" height="212" role="img" aria-label="Pyramide de sommet S en perspective cavalière" style="max-width:100%;min-width:260px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(20 0)"><line x1="25" y1="185" x2="145" y2="185" stroke="#1e2333" stroke-width="2" /><line x1="145" y1="185" x2="195" y2="140" stroke="#1e2333" stroke-width="2" /><line x1="195" y1="140" x2="75" y2="140" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="75" y1="140" x2="25" y2="185" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="110" y1="20" x2="25" y2="185" stroke="#1e2333" stroke-width="2" /><line x1="110" y1="20" x2="145" y2="185" stroke="#1e2333" stroke-width="2" /><line x1="110" y1="20" x2="195" y2="140" stroke="#1e2333" stroke-width="2" /><line x1="110" y1="20" x2="75" y2="140" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="110" y1="20" x2="110" y2="162" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><polyline points="110,152 120,152 120,162" fill="none" stroke="#b3261e" stroke-width="1.4"/><text x="104" y="110" fill="#27489b" text-anchor="end" stroke="#fff" stroke-width="4" paint-order="stroke">hauteur</text><text x="110" y="14" fill="#1e2333" text-anchor="middle" font-weight="bold">S</text></g></svg></div>

Une pyramide est **régulière** si sa base est un polygone régulier (triangle équilatéral, carré…) et si la hauteur passe par le centre de la base. Ses faces latérales sont alors des triangles isocèles superposables.

**Cône de révolution.** On l'obtient en faisant tourner un triangle rectangle autour d'un des côtés de l'angle droit. Sa base est un disque. La **hauteur** joint le sommet au centre du disque. Une **génératrice** joint le sommet à un point du cercle de base.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 260 212" width="260" height="212" role="img" aria-label="Cône de révolution de sommet S en perspective cavalière" style="max-width:100%;min-width:260px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(20 0)"><path d="M 30 165 A 75 20 0 0 0 180 165" fill="none" stroke="#1e2333" stroke-width="2" /><path d="M 30 165 A 75 20 0 0 1 180 165" fill="none" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="105" y1="20" x2="30" y2="165" stroke="#1e2333" stroke-width="2" /><line x1="105" y1="20" x2="180" y2="165" stroke="#1e2333" stroke-width="2" /><line x1="105" y1="20" x2="105" y2="165" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="105" y1="165" x2="180" y2="165" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><polyline points="105,155 115,155 115,165" fill="none" stroke="#b3261e" stroke-width="1.4"/><text x="99" y="115" fill="#27489b" text-anchor="end" stroke="#fff" stroke-width="4" paint-order="stroke">hauteur</text><text x="142" y="160" fill="#27489b" text-anchor="middle" stroke="#fff" stroke-width="4" paint-order="stroke">rayon</text><text x="154" y="90" fill="#27489b" text-anchor="start" stroke="#fff" stroke-width="4" paint-order="stroke">génératrice</text><text x="105" y="14" fill="#1e2333" text-anchor="middle" font-weight="bold">S</text></g></svg></div>

**Compter.** Une pyramide dont la base a $n$ côtés possède $n + 1$ faces, $n + 1$ sommets et $2n$ arêtes. Avec une base carrée : $5$ faces, $5$ sommets et $8$ arêtes.

## 2. Perspective cavalière

Pour dessiner un solide sur une feuille, on utilise la **perspective cavalière** :

- la face avant est dessinée en vraie forme ;
- les droites parallèles restent parallèles ;
- les arêtes cachées sont en **pointillés** ;
- les longueurs des arêtes fuyantes sont réduites.

> **Attention.** Le dessin déforme : une base carrée ressemble à un parallélogramme, un disque ressemble à un ovale. On raisonne avec les propriétés du solide, pas avec ce qu'on mesure sur le dessin.

## 3. Patrons

Un **patron** est une figure plane qui permet de fabriquer le solide par pliage.

| Solide | Patron |
|---|---|
| Pavé droit | $6$ rectangles |
| Prisme droit à base triangulaire | $2$ triangles et $3$ rectangles |
| Cylindre | $2$ disques et $1$ rectangle dont un côté est le périmètre du disque |
| Pyramide à base carrée | $1$ carré et $4$ triangles |
| Cône | $1$ disque et $1$ secteur circulaire |

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 286 284" width="286" height="284" role="img" aria-label="Patron d'une pyramide régulière à base carrée" style="max-width:100%;min-width:286px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="14" y1="270" x2="14" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="42" y1="270" x2="42" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="70" y1="270" x2="70" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="98" y1="270" x2="98" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="126" y1="270" x2="126" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="154" y1="270" x2="154" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="182" y1="270" x2="182" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="210" y1="270" x2="210" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="238" y1="270" x2="238" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="266" y1="270" x2="266" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="270" x2="266" y2="270" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="242" x2="266" y2="242" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="214" x2="266" y2="214" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="186" x2="266" y2="186" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="158" x2="266" y2="158" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="130" x2="266" y2="130" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="102" x2="266" y2="102" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="74" x2="266" y2="74" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="46" x2="266" y2="46" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="18" x2="266" y2="18" stroke="#e1ddd3" stroke-width="1" /><polygon points="98,186 182,186 182,102 98,102" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><polygon points="98,186 182,186 140,270" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><polygon points="182,186 182,102 266,144" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><polygon points="182,102 98,102 140,18" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><polygon points="98,102 98,186 14,144" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/></svg></div>

*Patron d'une pyramide régulière à base carrée. Deux côtés qui se touchent après pliage ont la même longueur.*

**Le cône.** La longueur de l'arc du secteur circulaire est égale au périmètre du disque de base.

## 4. Volumes

| Solide | Volume |
|---|---|
| Cube d'arête $c$ | $c^3$ |
| Pavé droit | longueur × largeur × hauteur |
| Prisme droit, cylindre | aire de la base × hauteur |
| **Pyramide, cône** | $\dfrac{1}{3}$ × aire de la base × hauteur |

Pour un cône de rayon $r$ et de hauteur $h$ :
$$V = \frac{1}{3} \times \pi \times r^2 \times h.$$

> **Exemple.** Pyramide à base carrée de côté $5$ cm et de hauteur $6$ cm : $V = \dfrac{1}{3} \times 5^2 \times 6 = 50$ cm³.

> **Exemple.** Cône de rayon $3$ cm et de hauteur $7$ cm : $V = \dfrac{1}{3} \times \pi \times 3^2 \times 7 = 21\pi \approx 66$ cm³.

**Interprétation.** Il faut exactement $3$ pyramides pleines d'eau pour remplir le prisme de même base et de même hauteur. C'est la même chose pour le cône et le cylindre.

**Unités.** Toutes les longueurs doivent être dans la même unité. $1$ L $= 1$ dm³ $= 1\,000$ cm³ et $1$ m³ $= 1\,000$ L.

## 5. Aires utiles

- Triangle : $\dfrac{\text{base} \times \text{hauteur}}{2}$.
- Rectangle : longueur × largeur.
- Disque de rayon $r$ : $\pi \times r^2$. Son périmètre est $2 \times \pi \times r$.

> **Attention.** Si on donne le **diamètre**, on commence par le diviser par $2$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Reconnaître

Nommer le solide décrit.

1. Deux bases triangulaires parallèles et trois faces rectangulaires.
2. Une base en forme de disque et un sommet.
3. Une base pentagonale et cinq faces triangulaires.
4. Deux bases en forme de disque.

<details><summary>Corrigé</summary>

1. Un prisme droit (à base triangulaire).
2. Un cône de révolution.
3. Une pyramide (à base pentagonale).
4. Un cylindre de révolution.

</details>

### Exercice 2 · ★☆☆☆☆ — Volumes directs

Calculer le volume de chaque solide.

1. Une pyramide dont la base a une aire de $24$ cm² et dont la hauteur mesure $5$ cm.
2. Un cône de rayon $6$ cm et de hauteur $10$ cm (valeur exacte, puis arrondie au cm³).

<details><summary>Corrigé</summary>

1. $\dfrac{1}{3} \times 24 \times 5 = 40$ cm³.
2. $\dfrac{1}{3} \times \pi \times 6^2 \times 10 = 120\pi \approx 377$ cm³.

</details>

### Exercice 3 · ★★☆☆☆ — Faces, sommets, arêtes

1. Combien une pyramide à base hexagonale a-t-elle de faces, de sommets et d'arêtes ?
2. Une pyramide a $16$ arêtes. Combien sa base a-t-elle de côtés ?

<details><summary>Corrigé</summary>

1. $n = 6$ : $7$ faces, $7$ sommets et $12$ arêtes.
2. $2n = 16$, donc $n = 8$ : la base est un octogone.

</details>

### Exercice 4 · ★★☆☆☆ — Attention au diamètre

Un cornet de glace a la forme d'un cône de diamètre $6$ cm et de hauteur $12$ cm. Quel volume de glace peut-il contenir, à ras bord ? Arrondir au cm³.

<details><summary>Corrigé</summary>

Le rayon est $3$ cm. $V = \dfrac{1}{3} \times \pi \times 3^2 \times 12 = 36\pi \approx 113$ cm³.

</details>

### Exercice 5 · ★★☆☆☆ — Base triangulaire

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 260 212" width="260" height="212" role="img" aria-label="Prisme droit à base triangulaire en perspective cavalière" style="max-width:100%;min-width:260px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(20 0)"><line x1="25" y1="175" x2="25" y2="85" stroke="#1e2333" stroke-width="2" /><line x1="25" y1="85" x2="85" y2="175" stroke="#1e2333" stroke-width="2" /><line x1="85" y1="175" x2="25" y2="175" stroke="#1e2333" stroke-width="2" /><line x1="130" y1="40" x2="190" y2="130" stroke="#1e2333" stroke-width="2" /><line x1="130" y1="130" x2="130" y2="40" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="130" y1="130" x2="190" y2="130" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="25" y1="175" x2="130" y2="130" stroke="#676b78" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="25" y1="85" x2="130" y2="40" stroke="#1e2333" stroke-width="2" /><line x1="85" y1="175" x2="190" y2="130" stroke="#1e2333" stroke-width="2" /><polyline points="25,165 35,165 35,175" fill="none" stroke="#b3261e" stroke-width="1.4"/><text x="20" y="134" fill="#27489b" text-anchor="end" stroke="#fff" stroke-width="4" paint-order="stroke">3 cm</text><text x="55" y="193" fill="#27489b" text-anchor="middle" stroke="#fff" stroke-width="4" paint-order="stroke">4 cm</text><text x="145" y="166" fill="#27489b" text-anchor="start" stroke="#fff" stroke-width="4" paint-order="stroke">10 cm</text></g></svg></div>

1. Calculer le volume de ce prisme droit, dont la base est un triangle rectangle.
2. Quel est le volume d'une pyramide de même base et de même hauteur ?

<details><summary>Corrigé</summary>

1. Aire de la base : $\dfrac{4 \times 3}{2} = 6$ cm². Volume : $6 \times 10 = 60$ cm³.
2. Le tiers : $60 \div 3 = 20$ cm³.

</details>

### Exercice 6 · ★★★☆☆ — La pyramide du Louvre

La pyramide du Louvre a une base carrée de côté $35{,}4$ m environ et une hauteur de $21{,}6$ m environ.

1. Calculer son volume, arrondi au m³.
2. Quelle serait la hauteur d'un pavé droit de même base et de même volume ?

<details><summary>Corrigé</summary>

1. $V = \dfrac{1}{3} \times 35{,}4^2 \times 21{,}6 \approx 9\,023$ m³.
2. Le volume du pavé est aire de la base × hauteur. Il faut une hauteur trois fois plus petite : $21{,}6 \div 3 = 7{,}2$ m.

</details>

### Exercice 7 · ★★★☆☆ — Trouver la hauteur

1. Une pyramide a une base de $45$ cm² et un volume de $120$ cm³. Calculer sa hauteur.
2. Un cône a un rayon de $5$ cm et un volume de $100\pi$ cm³. Calculer sa hauteur.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{3} \times 45 \times h = 120$, soit $15h = 120$, donc $h = 8$ cm.
2. $\dfrac{1}{3} \times \pi \times 25 \times h = 100\pi$, donc $25h = 300$ et $h = 12$ cm.

</details>

### Exercice 8 · ★★★☆☆ — Le patron du cylindre

Une boîte de conserve cylindrique a un rayon de $4$ cm et une hauteur de $11$ cm.

1. Quelles sont les dimensions de l'étiquette rectangulaire qui en fait exactement le tour, au millimètre près ?
2. Quelle est la contenance de la boîte, en litres, arrondie au centième ?

<details><summary>Corrigé</summary>

1. Hauteur $11$ cm et longueur $2 \times \pi \times 4 = 8\pi \approx 25{,}1$ cm.
2. $V = \pi \times 4^2 \times 11 = 176\pi \approx 553$ cm³, soit environ $0{,}55$ L.

</details>

### Exercice 9 · ★★★★☆ — Le silo

Un silo est formé d'un cylindre de rayon $2$ m et de hauteur $6$ m, surmonté d'un cône de même rayon et de hauteur $1{,}5$ m.

1. Calculer le volume exact du cylindre, puis celui du cône.
2. En déduire le volume total, arrondi au m³.
3. Le silo est plein. On le vide au rythme de $5$ m³ par heure. Suffit-il de $15$ heures ?

<details><summary>Corrigé</summary>

1. Cylindre : $\pi \times 2^2 \times 6 = 24\pi$ m³. Cône : $\dfrac{1}{3} \times \pi \times 2^2 \times 1{,}5 = 2\pi$ m³.
2. $26\pi \approx 82$ m³.
3. En $15$ heures, on vide $75$ m³, ce qui est inférieur à $82$ m³ : cela ne suffit pas.

</details>

### Exercice 10 · ★★★★☆ — Une pyramide dans un cube

$ABCDEFGH$ est un cube d'arête $6$ cm. On considère la pyramide de sommet $E$ et de base $ABCD$, où $E$ est le sommet du cube situé au-dessus de $A$.

1. Quelle est la hauteur de cette pyramide ?
2. Calculer son volume. Quelle fraction du cube représente-t-elle ?
3. Quelle est la nature du triangle $EAB$ ?

<details><summary>Corrigé</summary>

1. L'arête $[EA]$ est perpendiculaire à la face $ABCD$ : c'est la hauteur, de longueur $6$ cm.
2. $V = \dfrac{1}{3} \times 6^2 \times 6 = 72$ cm³. Le cube a pour volume $216$ cm³ : la pyramide en représente le tiers.
3. $EA = AB = 6$ cm et $\widehat{EAB} = 90°$ : il est rectangle isocèle en $A$.

</details>

### Exercice 11 · ★★★★★ — Le sablier

Un sablier est formé de deux cônes identiques, de rayon $3$ cm et de hauteur $4$ cm, qui se touchent par le sommet. Au départ, le cône du haut est plein de sable. Le sable s'écoule à raison de $0{,}2$ cm³ par seconde.

1. Calculer le volume exact de sable.
2. Au bout de combien de temps le cône du haut est-il vide ? Donner le résultat en minutes et secondes, à la seconde près.
3. On veut un sablier de même rayon qui dure $5$ minutes. Quelle doit être la hauteur de chaque cône, au dixième de centimètre près ?

<details><summary>Corrigé</summary>

1. $V = \dfrac{1}{3} \times \pi \times 3^2 \times 4 = 12\pi$ cm³.
2. $12\pi \div 0{,}2 = 60\pi \approx 188$ s, soit $3$ min $8$ s environ.
3. En $5$ min $= 300$ s, il s'écoule $300 \times 0{,}2 = 60$ cm³. $\dfrac{1}{3} \times \pi \times 9 \times h = 60$, soit $3\pi h = 60$, donc $h = \dfrac{20}{\pi} \approx 6{,}4$ cm.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Volume d'un cube d'arête $3$ cm <details><summary>Réponse</summary>$27$ cm³</details>
2. Volume d'un pavé droit $2$ cm × $5$ cm × $4$ cm <details><summary>Réponse</summary>$40$ cm³</details>
3. Pyramide : aire de base $12$ cm², hauteur $5$ cm. Volume ? <details><summary>Réponse</summary>$20$ cm³</details>
4. Un cylindre a un volume de $90$ cm³. Volume du cône de même base et de même hauteur ? <details><summary>Réponse</summary>$30$ cm³</details>
5. Aire d'un disque de rayon $5$ cm <details><summary>Réponse</summary>$25\pi$ cm²</details>
6. Aire d'un triangle de base $8$ cm et de hauteur $3$ cm <details><summary>Réponse</summary>$12$ cm²</details>
7. Forme des faces latérales d'une pyramide <details><summary>Réponse</summary>Des triangles</details>
8. Forme des faces latérales d'un prisme droit <details><summary>Réponse</summary>Des rectangles</details>
9. Nombre de faces d'une pyramide à base carrée <details><summary>Réponse</summary>$5$</details>
10. Nombre d'arêtes d'une pyramide à base triangulaire <details><summary>Réponse</summary>$6$</details>
11. $1$ L en cm³ <details><summary>Réponse</summary>$1\,000$ cm³</details>
12. $2{,}5$ m³ en litres <details><summary>Réponse</summary>$2\,500$ L</details>
13. Diamètre $14$ cm : rayon ? <details><summary>Réponse</summary>$7$ cm</details>
14. Base d'un cône de révolution <details><summary>Réponse</summary>Un disque</details>
15. Segment qui joint le sommet d'un cône au cercle de base <details><summary>Réponse</summary>Une génératrice</details>

# Fiches méthodes

## Calculer un volume

1. Reconnaître le solide et sa base.
2. Mettre toutes les longueurs dans la même unité ; passer du diamètre au rayon si besoin.
3. Calculer l'aire de la base.
4. Multiplier par la hauteur ; si le solide a une **pointe** (pyramide, cône), diviser par $3$.

**Exemple.** Cône de diamètre $10$ cm et de hauteur $9$ cm : rayon $5$ cm, base $25\pi$ cm², volume $\dfrac{25\pi \times 9}{3} = 75\pi \approx 236$ cm³.

## Dessiner une pyramide en perspective cavalière

1. Dessiner la base : un carré ou un rectangle devient un parallélogramme.
2. Placer le sommet au-dessus de la base (au-dessus du centre si la pyramide est régulière).
3. Joindre le sommet à tous les sommets de la base.
4. Repasser en pointillés les arêtes cachées.

## Tracer le patron d'une pyramide

1. Tracer la base en vraie grandeur.
2. Sur chaque côté de la base, construire la face latérale au compas, avec les vraies longueurs des arêtes.
3. Vérifier que les côtés qui se rejoignent ont la même longueur.

## Retrouver une dimension à partir du volume

1. Écrire la formule du volume avec l'inconnue $h$ (ou l'aire de la base).
2. Remplacer les valeurs connues : on obtient une équation.
3. Résoudre et contrôler l'unité.

**Exemple.** Pyramide de volume $50$ cm³ et d'aire de base $30$ cm² : $10h = 50$, donc $h = 5$ cm.
