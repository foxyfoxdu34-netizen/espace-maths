# Cours

## 1. Points, droites, segments et notations

| Objet | Notation |
|---|---|
| Droite passant par $A$ et $B$ (illimitée) | $(AB)$ |
| Demi-droite d'origine $A$ passant par $B$ | $[AB)$ |
| Segment d'extrémités $A$ et $B$ | $[AB]$ |
| Longueur du segment $[AB]$ | $AB$ |

$A \in (d)$ signifie « le point $A$ appartient à la droite $(d)$ ».

**Codage.** Un petit carré indique un **angle droit**. Des traits identiques indiquent des **longueurs égales**. Des arcs identiques indiquent des **angles égaux**.

**Perpendiculaires et parallèles.** Deux droites **perpendiculaires** se coupent en formant un angle droit : $(d) \perp (d')$. Deux droites **parallèles** ne se coupent jamais, ou sont confondues : $(d) \parallel (d')$.

## 2. Distance et milieu

**Définition.** La **distance** entre deux points $A$ et $B$ est la longueur du segment $[AB]$. C'est le chemin le plus court entre ces deux points.

**Définition.** Le **milieu** d'un segment $[AB]$ est le point du segment situé à égale distance de $A$ et de $B$.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 288 56" width="288" height="56" role="img" aria-label="Segment AB et son milieu I" style="max-width:100%;min-width:288px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(34 -2)"><line x1="0" y1="30" x2="220" y2="30" stroke="#1e2333" stroke-width="2" /><line x1="52.5" y1="37" x2="52.5" y2="23" stroke="#b3261e" stroke-width="1.8" /><line x1="57.5" y1="37" x2="57.5" y2="23" stroke="#b3261e" stroke-width="1.8" /><line x1="162.5" y1="37" x2="162.5" y2="23" stroke="#b3261e" stroke-width="1.8" /><line x1="167.5" y1="37" x2="167.5" y2="23" stroke="#b3261e" stroke-width="1.8" /><text x="0" y="19" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="110" y="19" fill="#1e2333" text-anchor="middle" font-weight="bold">I</text><text x="220" y="19" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text></g></svg></div>

> **Attention.** Si $IA = IB$, le point $I$ n'est pas forcément le milieu de $[AB]$ : il faut aussi que $I$ soit **sur** le segment.

## 3. Cercle et disque

**Définitions.**

- Le **cercle** de centre $O$ et de rayon $3$ cm est l'ensemble des points situés à **exactement** $3$ cm de $O$.
- Le **disque** de centre $O$ et de rayon $3$ cm est l'ensemble des points situés à $3$ cm de $O$ **ou moins**.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 248 236" width="248" height="236" role="img" aria-label="Cercle de centre O, diamètre AB, corde CD et rayon OM" style="max-width:100%;min-width:248px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(24 18)"><circle cx="100" cy="100" r="90" fill="none" stroke="#27489b" stroke-width="2"/><circle cx="100" cy="100" r="2.6" fill="#1e2333"/><line x1="190" y1="100" x2="10" y2="100" stroke="#1e2333" stroke-width="2" /><line x1="55" y1="22" x2="145" y2="22" stroke="#1e2333" stroke-width="2" /><line x1="100" y1="100" x2="145" y2="178" stroke="#1e2333" stroke-width="2" /><text x="100" y="89" fill="#1e2333" text-anchor="middle" font-weight="bold">O</text><text x="204.8" y="107.3" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="-4.9" y="107" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text><text x="45.6" y="15.3" fill="#1e2333" text-anchor="middle" font-weight="bold">C</text><text x="152.5" y="14" fill="#1e2333" text-anchor="middle" font-weight="bold">D</text><text x="150.7" y="196.9" fill="#1e2333" text-anchor="middle" font-weight="bold">M</text></g></svg></div>

- Un **rayon** est un segment qui joint le centre à un point du cercle : $[OM]$. Le mot désigne aussi sa longueur.
- Une **corde** est un segment qui joint deux points du cercle : $[CD]$.
- Un **diamètre** est une corde qui passe par le centre : $[AB]$. Sa longueur est le double du rayon.

## 4. Médiatrice d'un segment

**Définition.** La **médiatrice** d'un segment est la droite **perpendiculaire** à ce segment et qui passe par son **milieu**.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 248 216" width="248" height="216" role="img" aria-label="Médiatrice du segment AB passant par le milieu I et le point M" style="max-width:100%;min-width:248px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(34 28)"><line x1="0" y1="90" x2="180" y2="90" stroke="#1e2333" stroke-width="2" /><line x1="90" y1="0" x2="90" y2="160" stroke="#1e2333" stroke-width="2" /><line x1="0" y1="90" x2="90" y2="0" stroke="#1e2333" stroke-width="2" /><line x1="180" y1="90" x2="90" y2="0" stroke="#1e2333" stroke-width="2" /><polyline points="102,90 102,78 90,78" fill="none" stroke="#b3261e" stroke-width="1.6"/><line x1="45" y1="97" x2="45" y2="83" stroke="#b3261e" stroke-width="1.8" /><line x1="135" y1="97" x2="135" y2="83" stroke="#b3261e" stroke-width="1.8" /><line x1="48.2" y1="51.7" x2="38.3" y2="41.8" stroke="#b3261e" stroke-width="1.8" /><line x1="51.7" y1="48.2" x2="41.8" y2="38.3" stroke="#b3261e" stroke-width="1.8" /><line x1="141.7" y1="41.8" x2="131.8" y2="51.7" stroke="#b3261e" stroke-width="1.8" /><line x1="138.2" y1="38.3" x2="128.3" y2="48.2" stroke="#b3261e" stroke-width="1.8" /><text x="-15" y="95.7" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="195" y="95.7" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text><text x="78" y="109" fill="#1e2333" text-anchor="middle" font-weight="bold">I</text><text x="104" y="1" fill="#1e2333" text-anchor="middle" font-weight="bold">M</text><text x="104" y="169" fill="#1e2333" text-anchor="middle" font-weight="bold">N</text></g></svg></div>

**Propriétés.**

- Si un point est sur la médiatrice de $[AB]$, alors il est à **égale distance** de $A$ et de $B$.
- Si un point est à égale distance de $A$ et de $B$, alors il est sur la médiatrice de $[AB]$.

> **Exemple.** Un point $M$ vérifie $MA = 5$ cm et $MB = 5$ cm. Donc $M$ est sur la médiatrice de $[AB]$.

## 5. Angles

Un **angle** est formé par deux demi-droites de même origine, le **sommet**. L'angle $\widehat{ABC}$ a pour sommet $B$, la lettre du milieu. On mesure un angle en **degrés** avec un rapporteur.

| Angle | Mesure |
|---|---|
| nul | $0°$ |
| aigu | entre $0°$ et $90°$ |
| droit | $90°$ |
| obtus | entre $90°$ et $180°$ |
| plat | $180°$ |
| plein | $360°$ |

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 360 198" width="360" height="198" role="img" aria-label="Rapporteur posé sur l'angle AOB, avec deux graduations de 0 à 180 degrés" style="max-width:100%;min-width:360px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(0 4)"><path d="M 40 172 A 140 140 0 0 1 320 172 Z" fill="#f6f8fd" stroke="#676b78" stroke-width="1.5"/><line x1="311" y1="172" x2="320" y2="172" stroke="#676b78" stroke-width="1" /><text x="302" y="170" fill="#676b78" text-anchor="middle" font-size="10">180</text><text x="281" y="170" fill="#27489b" text-anchor="middle" font-size="10">0</text><line x1="314.5" y1="160.2" x2="319.5" y2="159.8" stroke="#676b78" stroke-width="1" /><line x1="309" y1="149.3" x2="317.9" y2="147.7" stroke="#676b78" stroke-width="1" /><text x="300.1" y="154.8" fill="#676b78" text-anchor="middle" font-size="10">170</text><text x="279.5" y="158.5" fill="#27489b" text-anchor="middle" font-size="10">10</text><line x1="310.4" y1="137.1" x2="315.2" y2="135.8" stroke="#676b78" stroke-width="1" /><line x1="303.1" y1="127.2" x2="311.6" y2="124.1" stroke="#676b78" stroke-width="1" /><text x="294.6" y="134.3" fill="#676b78" text-anchor="middle" font-size="10">160</text><text x="274.9" y="141.5" fill="#27489b" text-anchor="middle" font-size="10">20</text><line x1="302.4" y1="114.9" x2="306.9" y2="112.8" stroke="#676b78" stroke-width="1" /><line x1="293.4" y1="106.5" x2="301.2" y2="102" stroke="#676b78" stroke-width="1" /><text x="285.7" y="115" fill="#676b78" text-anchor="middle" font-size="10">150</text><text x="267.5" y="125.5" fill="#27489b" text-anchor="middle" font-size="10">30</text><line x1="290.6" y1="94.6" x2="294.7" y2="91.7" stroke="#676b78" stroke-width="1" /><line x1="280.4" y1="87.8" x2="287.2" y2="82" stroke="#676b78" stroke-width="1" /><text x="273.5" y="97.6" fill="#676b78" text-anchor="middle" font-size="10">140</text><text x="257.4" y="111.1" fill="#27489b" text-anchor="middle" font-size="10">40</text><line x1="275.5" y1="76.5" x2="279" y2="73" stroke="#676b78" stroke-width="1" /><line x1="264.2" y1="71.6" x2="270" y2="64.8" stroke="#676b78" stroke-width="1" /><text x="258.4" y="82.5" fill="#676b78" text-anchor="middle" font-size="10">130</text><text x="244.9" y="98.6" fill="#27489b" text-anchor="middle" font-size="10">50</text><line x1="257.4" y1="61.4" x2="260.3" y2="57.3" stroke="#676b78" stroke-width="1" /><line x1="245.5" y1="58.6" x2="250" y2="50.8" stroke="#676b78" stroke-width="1" /><text x="241" y="70.3" fill="#676b78" text-anchor="middle" font-size="10">120</text><text x="230.5" y="88.5" fill="#27489b" text-anchor="middle" font-size="10">60</text><line x1="237.1" y1="49.6" x2="239.2" y2="45.1" stroke="#676b78" stroke-width="1" /><line x1="224.8" y1="48.9" x2="227.9" y2="40.4" stroke="#676b78" stroke-width="1" /><text x="221.7" y="61.4" fill="#676b78" text-anchor="middle" font-size="10">110</text><text x="214.5" y="81.1" fill="#27489b" text-anchor="middle" font-size="10">70</text><line x1="214.9" y1="41.6" x2="216.2" y2="36.8" stroke="#676b78" stroke-width="1" /><line x1="202.7" y1="43" x2="204.3" y2="34.1" stroke="#676b78" stroke-width="1" /><text x="201.2" y="55.9" fill="#676b78" text-anchor="middle" font-size="10">100</text><text x="197.5" y="76.5" fill="#27489b" text-anchor="middle" font-size="10">80</text><line x1="191.8" y1="37.5" x2="192.2" y2="32.5" stroke="#676b78" stroke-width="1" /><line x1="180" y1="41" x2="180" y2="32" stroke="#676b78" stroke-width="1" /><text x="180" y="54" fill="#676b78" text-anchor="middle" font-size="10">90</text><text x="180" y="75" fill="#27489b" text-anchor="middle" font-size="10">90</text><line x1="168.2" y1="37.5" x2="167.8" y2="32.5" stroke="#676b78" stroke-width="1" /><line x1="157.3" y1="43" x2="155.7" y2="34.1" stroke="#676b78" stroke-width="1" /><text x="158.8" y="55.9" fill="#676b78" text-anchor="middle" font-size="10">80</text><text x="162.5" y="76.5" fill="#27489b" text-anchor="middle" font-size="10">100</text><line x1="145.1" y1="41.6" x2="143.8" y2="36.8" stroke="#676b78" stroke-width="1" /><line x1="135.2" y1="48.9" x2="132.1" y2="40.4" stroke="#676b78" stroke-width="1" /><text x="138.3" y="61.4" fill="#676b78" text-anchor="middle" font-size="10">70</text><text x="145.5" y="81.1" fill="#27489b" text-anchor="middle" font-size="10">110</text><line x1="122.9" y1="49.6" x2="120.8" y2="45.1" stroke="#676b78" stroke-width="1" /><line x1="114.5" y1="58.6" x2="110" y2="50.8" stroke="#676b78" stroke-width="1" /><text x="119" y="70.3" fill="#676b78" text-anchor="middle" font-size="10">60</text><text x="129.5" y="88.5" fill="#27489b" text-anchor="middle" font-size="10">120</text><line x1="102.6" y1="61.4" x2="99.7" y2="57.3" stroke="#676b78" stroke-width="1" /><line x1="95.8" y1="71.6" x2="90" y2="64.8" stroke="#676b78" stroke-width="1" /><text x="101.6" y="82.5" fill="#676b78" text-anchor="middle" font-size="10">50</text><text x="115.1" y="98.6" fill="#27489b" text-anchor="middle" font-size="10">130</text><line x1="84.5" y1="76.5" x2="81" y2="73" stroke="#676b78" stroke-width="1" /><line x1="79.6" y1="87.8" x2="72.8" y2="82" stroke="#676b78" stroke-width="1" /><text x="86.5" y="97.6" fill="#676b78" text-anchor="middle" font-size="10">40</text><text x="102.6" y="111.1" fill="#27489b" text-anchor="middle" font-size="10">140</text><line x1="69.4" y1="94.6" x2="65.3" y2="91.7" stroke="#676b78" stroke-width="1" /><line x1="66.6" y1="106.5" x2="58.8" y2="102" stroke="#676b78" stroke-width="1" /><text x="74.3" y="115" fill="#676b78" text-anchor="middle" font-size="10">30</text><text x="92.5" y="125.5" fill="#27489b" text-anchor="middle" font-size="10">150</text><line x1="57.6" y1="114.9" x2="53.1" y2="112.8" stroke="#676b78" stroke-width="1" /><line x1="56.9" y1="127.2" x2="48.4" y2="124.1" stroke="#676b78" stroke-width="1" /><text x="65.4" y="134.3" fill="#676b78" text-anchor="middle" font-size="10">20</text><text x="85.1" y="141.5" fill="#27489b" text-anchor="middle" font-size="10">160</text><line x1="49.6" y1="137.1" x2="44.8" y2="135.8" stroke="#676b78" stroke-width="1" /><line x1="51" y1="149.3" x2="42.1" y2="147.7" stroke="#676b78" stroke-width="1" /><text x="59.9" y="154.8" fill="#676b78" text-anchor="middle" font-size="10">10</text><text x="80.5" y="158.5" fill="#27489b" text-anchor="middle" font-size="10">170</text><line x1="45.5" y1="160.2" x2="40.5" y2="159.8" stroke="#676b78" stroke-width="1" /><line x1="49" y1="172" x2="40" y2="172" stroke="#676b78" stroke-width="1" /><text x="58" y="170" fill="#676b78" text-anchor="middle" font-size="10">0</text><text x="79" y="170" fill="#27489b" text-anchor="middle" font-size="10">180</text><line x1="180" y1="172" x2="345" y2="172" stroke="#b3261e" stroke-width="2.2" /><line x1="180" y1="172" x2="282.8" y2="49.4" stroke="#b3261e" stroke-width="2.2" /><text x="180" y="190" fill="#1e2333" text-anchor="middle" font-weight="bold">O</text><text x="345" y="190" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="290.6" y="45.2" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text></g></svg></div>

*Le côté $[OA)$ est sur le zéro de la graduation intérieure. On lit $\widehat{AOB} = 50°$ sur cette même graduation. On contrôle : l'angle est aigu.*

**Paires d'angles.**

- Deux angles **adjacents** ont le même sommet, un côté commun, et sont de part et d'autre de ce côté.
- Deux angles **supplémentaires** ont des mesures dont la somme est $180°$.
- Deux angles **opposés par le sommet** sont formés par deux droites sécantes et se font face. Ils ont la **même mesure**.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 288 136" width="288" height="136" role="img" aria-label="Deux droites sécantes en O et deux angles opposés par le sommet" style="max-width:100%;min-width:288px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(34 8)"><line x1="0" y1="20" x2="220" y2="100" stroke="#1e2333" stroke-width="2" /><line x1="0" y1="100" x2="220" y2="20" stroke="#1e2333" stroke-width="2" /><path d="M 128.8 66.8 A 20 20 0 0 0 128.8 53.2" fill="none" stroke="#b3261e" stroke-width="2"/><text x="154" y="65" fill="#b3261e" text-anchor="middle" font-weight="bold">40°</text><path d="M 91.2 53.2 A 20 20 0 0 0 91.2 66.8" fill="none" stroke="#b3261e" stroke-width="2"/><text x="66" y="65" fill="#b3261e" text-anchor="middle" font-weight="bold">40°</text><text x="-14.1" y="19.9" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="234.1" y="110.1" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text><text x="-14.1" y="110.1" fill="#1e2333" text-anchor="middle" font-weight="bold">C</text><text x="234.1" y="19.9" fill="#1e2333" text-anchor="middle" font-weight="bold">D</text><text x="110" y="85" fill="#1e2333" text-anchor="middle" font-weight="bold">O</text></g></svg></div>

> **Exemple.** Sur cette figure, $\widehat{DOB} = \widehat{AOC} = 40°$, et $\widehat{AOD} = 180° - 40° = 140°$.

## 6. Bissectrice d'un angle

**Définition.** La **bissectrice** d'un angle est la demi-droite, issue du sommet, qui partage l'angle en **deux angles adjacents de même mesure**.

> **Exemple.** La bissectrice d'un angle de $70°$ forme deux angles de $35°$.

## 7. Triangles

**Triangles particuliers.**

- Triangle **isocèle** : deux côtés de même longueur. Les deux **angles à la base** sont égaux.
- Triangle **équilatéral** : trois côtés de même longueur. Les trois angles mesurent $60°$.
- Triangle **rectangle** : un angle droit. Les deux autres angles ont pour somme $90°$.

**Propriété.** La somme des mesures des angles d'un triangle est égale à $180°$.

> **Exemple.** Dans un triangle, deux angles mesurent $50°$ et $72°$. Le troisième mesure $180 - (50 + 72) = 58°$.

> **Exemple.** Un triangle isocèle a un angle au sommet principal de $40°$. Les angles à la base mesurent chacun $(180 - 40) \div 2 = 70°$.

**Peut-on toujours construire le triangle ?** Non. Avec des côtés de $3$ cm, $4$ cm et $9$ cm, les arcs de cercle ne se coupent pas, car $3 + 4 < 9$. Le plus grand côté doit être plus petit que la somme des deux autres.

**Cercle circonscrit.** Les trois médiatrices des côtés d'un triangle se coupent en un même point $O$ : elles sont **concourantes**. Ce point est à égale distance des trois sommets. Le cercle de centre $O$ qui passe par les trois sommets est le **cercle circonscrit** au triangle.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 248 236" width="248" height="236" role="img" aria-label="Triangle ABC et son cercle circonscrit de centre O" style="max-width:100%;min-width:248px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(24 18)"><circle cx="100" cy="100" r="90" fill="none" stroke="#27489b" stroke-width="2"/><circle cx="100" cy="100" r="2.6" fill="#1e2333"/><line x1="100" y1="100" x2="30" y2="157" stroke="#676b78" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="100" y1="100" x2="170" y2="157" stroke="#676b78" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="100" y1="100" x2="70" y2="16" stroke="#676b78" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="30" y1="157" x2="170" y2="157" stroke="#1e2333" stroke-width="2" /><line x1="170" y1="157" x2="70" y2="16" stroke="#1e2333" stroke-width="2" /><line x1="70" y1="16" x2="30" y2="157" stroke="#1e2333" stroke-width="2" /><text x="18.2" y="171.3" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="182.6" y="170.1" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text><text x="66.4" y="6.4" fill="#1e2333" text-anchor="middle" font-weight="bold">C</text><text x="112" y="93" fill="#1e2333" text-anchor="middle" font-weight="bold">O</text></g></svg></div>

*Preuve.* $O$ est sur la médiatrice de $[AB]$, donc $OA = OB$. Il est aussi sur celle de $[BC]$, donc $OB = OC$. Alors $OA = OC$, et $O$ est aussi sur la médiatrice de $[AC]$.

## 8. Symétrie axiale

**Définition.** Le **symétrique** d'un point $M$ par rapport à une droite $(d)$ est le point $M'$ tel que $(d)$ soit la **médiatrice** de $[MM']$. Si $M$ est sur $(d)$, il est son propre symétrique.

Deux figures symétriques se superposent par **pliage** le long de la droite, appelée **axe**.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 370 200" width="370" height="200" role="img" aria-label="Deux triangles symétriques par rapport à une droite verticale" style="max-width:100%;min-width:370px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><line x1="14" y1="186" x2="14" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="42" y1="186" x2="42" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="70" y1="186" x2="70" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="98" y1="186" x2="98" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="126" y1="186" x2="126" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="154" y1="186" x2="154" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="182" y1="186" x2="182" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="210" y1="186" x2="210" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="238" y1="186" x2="238" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="266" y1="186" x2="266" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="294" y1="186" x2="294" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="322" y1="186" x2="322" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="350" y1="186" x2="350" y2="18" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="186" x2="350" y2="186" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="158" x2="350" y2="158" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="130" x2="350" y2="130" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="102" x2="350" y2="102" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="74" x2="350" y2="74" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="46" x2="350" y2="46" stroke="#e1ddd3" stroke-width="1" /><line x1="14" y1="18" x2="350" y2="18" stroke="#e1ddd3" stroke-width="1" /><polygon points="42,158 154,158 98,46" fill="rgba(39,72,155,.10)" stroke="#27489b" stroke-width="2"/><polygon points="322,158 210,158 266,46" fill="rgba(179,38,30,.10)" stroke="#b3261e" stroke-width="2"/><line x1="182" y1="186" x2="182" y2="18" stroke="#2e7d54" stroke-width="2" /><circle cx="42" cy="158" r="3.4" fill="#1e2333"/><text x="48" y="152" fill="#1e2333" text-anchor="start" font-weight="bold">A</text><circle cx="154" cy="158" r="3.4" fill="#1e2333"/><text x="160" y="152" fill="#1e2333" text-anchor="start" font-weight="bold">B</text><circle cx="98" cy="46" r="3.4" fill="#1e2333"/><text x="104" y="40" fill="#1e2333" text-anchor="start" font-weight="bold">C</text><circle cx="322" cy="158" r="3.4" fill="#1e2333"/><text x="328" y="152" fill="#1e2333" text-anchor="start" font-weight="bold">A'</text><circle cx="210" cy="158" r="3.4" fill="#1e2333"/><text x="216" y="152" fill="#1e2333" text-anchor="start" font-weight="bold">B'</text><circle cx="266" cy="46" r="3.4" fill="#1e2333"/><text x="272" y="40" fill="#1e2333" text-anchor="start" font-weight="bold">C'</text></svg></div>

**Propriétés.** La symétrie axiale conserve les **longueurs**, les **alignements**, les **angles** et les **aires**. Le symétrique d'un cercle est un cercle de même rayon.

**Axes de symétrie d'une figure.**

| Figure | Nombre d'axes |
|---|---|
| Triangle isocèle (non équilatéral) | $1$ |
| Rectangle (non carré) | $2$ |
| Losange (non carré) | $2$ |
| Triangle équilatéral | $3$ |
| Carré | $4$ |
| Cercle | une infinité |

# Exercices

### Exercice 1 · ★☆☆☆☆ — Les bonnes notations

Compléter avec la bonne notation.

1. Le segment d'extrémités $E$ et $F$ se note …
2. La droite passant par $E$ et $F$ se note …
3. La longueur du segment d'extrémités $E$ et $F$ se note …
4. La demi-droite d'origine $F$ passant par $E$ se note …

<details><summary>Corrigé</summary>

1. $[EF]$ ; 2. $(EF)$ ; 3. $EF$ ; 4. $[FE)$.

</details>

### Exercice 2 · ★☆☆☆☆ — Autour d'un cercle

Un cercle de centre $O$ a un rayon de $4$ cm. $[AB]$ est un diamètre de ce cercle.

1. Combien mesure $[AB]$ ? Que représente $O$ pour ce segment ?
2. $M$ est un point tel que $OM = 3{,}5$ cm. Est-il sur le cercle ? dans le disque ?
3. $N$ est un point tel que $ON = 4$ cm. Est-il sur le cercle ?

<details><summary>Corrigé</summary>

1. $AB = 2 \times 4 = 8$ cm. $O$ est le milieu de $[AB]$.
2. $3{,}5 < 4$ : $M$ est dans le disque, mais pas sur le cercle.
3. Oui.

</details>

### Exercice 3 · ★☆☆☆☆ — Nature d'un angle

Dire si l'angle est aigu, droit, obtus ou plat : $28°$ ; $135°$ ; $90°$ ; $180°$ ; $89°$.

<details><summary>Corrigé</summary>

Aigu ; obtus ; droit ; plat ; aigu.

</details>

### Exercice 4 · ★☆☆☆☆ — Lire un rapporteur

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 360 198" width="360" height="198" role="img" aria-label="Rapporteur posé sur l'angle AOB, avec deux graduations de 0 à 180 degrés" style="max-width:100%;min-width:360px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(0 4)"><path d="M 40 172 A 140 140 0 0 1 320 172 Z" fill="#f6f8fd" stroke="#676b78" stroke-width="1.5"/><line x1="311" y1="172" x2="320" y2="172" stroke="#676b78" stroke-width="1" /><text x="302" y="170" fill="#676b78" text-anchor="middle" font-size="10">180</text><text x="281" y="170" fill="#27489b" text-anchor="middle" font-size="10">0</text><line x1="314.5" y1="160.2" x2="319.5" y2="159.8" stroke="#676b78" stroke-width="1" /><line x1="309" y1="149.3" x2="317.9" y2="147.7" stroke="#676b78" stroke-width="1" /><text x="300.1" y="154.8" fill="#676b78" text-anchor="middle" font-size="10">170</text><text x="279.5" y="158.5" fill="#27489b" text-anchor="middle" font-size="10">10</text><line x1="310.4" y1="137.1" x2="315.2" y2="135.8" stroke="#676b78" stroke-width="1" /><line x1="303.1" y1="127.2" x2="311.6" y2="124.1" stroke="#676b78" stroke-width="1" /><text x="294.6" y="134.3" fill="#676b78" text-anchor="middle" font-size="10">160</text><text x="274.9" y="141.5" fill="#27489b" text-anchor="middle" font-size="10">20</text><line x1="302.4" y1="114.9" x2="306.9" y2="112.8" stroke="#676b78" stroke-width="1" /><line x1="293.4" y1="106.5" x2="301.2" y2="102" stroke="#676b78" stroke-width="1" /><text x="285.7" y="115" fill="#676b78" text-anchor="middle" font-size="10">150</text><text x="267.5" y="125.5" fill="#27489b" text-anchor="middle" font-size="10">30</text><line x1="290.6" y1="94.6" x2="294.7" y2="91.7" stroke="#676b78" stroke-width="1" /><line x1="280.4" y1="87.8" x2="287.2" y2="82" stroke="#676b78" stroke-width="1" /><text x="273.5" y="97.6" fill="#676b78" text-anchor="middle" font-size="10">140</text><text x="257.4" y="111.1" fill="#27489b" text-anchor="middle" font-size="10">40</text><line x1="275.5" y1="76.5" x2="279" y2="73" stroke="#676b78" stroke-width="1" /><line x1="264.2" y1="71.6" x2="270" y2="64.8" stroke="#676b78" stroke-width="1" /><text x="258.4" y="82.5" fill="#676b78" text-anchor="middle" font-size="10">130</text><text x="244.9" y="98.6" fill="#27489b" text-anchor="middle" font-size="10">50</text><line x1="257.4" y1="61.4" x2="260.3" y2="57.3" stroke="#676b78" stroke-width="1" /><line x1="245.5" y1="58.6" x2="250" y2="50.8" stroke="#676b78" stroke-width="1" /><text x="241" y="70.3" fill="#676b78" text-anchor="middle" font-size="10">120</text><text x="230.5" y="88.5" fill="#27489b" text-anchor="middle" font-size="10">60</text><line x1="237.1" y1="49.6" x2="239.2" y2="45.1" stroke="#676b78" stroke-width="1" /><line x1="224.8" y1="48.9" x2="227.9" y2="40.4" stroke="#676b78" stroke-width="1" /><text x="221.7" y="61.4" fill="#676b78" text-anchor="middle" font-size="10">110</text><text x="214.5" y="81.1" fill="#27489b" text-anchor="middle" font-size="10">70</text><line x1="214.9" y1="41.6" x2="216.2" y2="36.8" stroke="#676b78" stroke-width="1" /><line x1="202.7" y1="43" x2="204.3" y2="34.1" stroke="#676b78" stroke-width="1" /><text x="201.2" y="55.9" fill="#676b78" text-anchor="middle" font-size="10">100</text><text x="197.5" y="76.5" fill="#27489b" text-anchor="middle" font-size="10">80</text><line x1="191.8" y1="37.5" x2="192.2" y2="32.5" stroke="#676b78" stroke-width="1" /><line x1="180" y1="41" x2="180" y2="32" stroke="#676b78" stroke-width="1" /><text x="180" y="54" fill="#676b78" text-anchor="middle" font-size="10">90</text><text x="180" y="75" fill="#27489b" text-anchor="middle" font-size="10">90</text><line x1="168.2" y1="37.5" x2="167.8" y2="32.5" stroke="#676b78" stroke-width="1" /><line x1="157.3" y1="43" x2="155.7" y2="34.1" stroke="#676b78" stroke-width="1" /><text x="158.8" y="55.9" fill="#676b78" text-anchor="middle" font-size="10">80</text><text x="162.5" y="76.5" fill="#27489b" text-anchor="middle" font-size="10">100</text><line x1="145.1" y1="41.6" x2="143.8" y2="36.8" stroke="#676b78" stroke-width="1" /><line x1="135.2" y1="48.9" x2="132.1" y2="40.4" stroke="#676b78" stroke-width="1" /><text x="138.3" y="61.4" fill="#676b78" text-anchor="middle" font-size="10">70</text><text x="145.5" y="81.1" fill="#27489b" text-anchor="middle" font-size="10">110</text><line x1="122.9" y1="49.6" x2="120.8" y2="45.1" stroke="#676b78" stroke-width="1" /><line x1="114.5" y1="58.6" x2="110" y2="50.8" stroke="#676b78" stroke-width="1" /><text x="119" y="70.3" fill="#676b78" text-anchor="middle" font-size="10">60</text><text x="129.5" y="88.5" fill="#27489b" text-anchor="middle" font-size="10">120</text><line x1="102.6" y1="61.4" x2="99.7" y2="57.3" stroke="#676b78" stroke-width="1" /><line x1="95.8" y1="71.6" x2="90" y2="64.8" stroke="#676b78" stroke-width="1" /><text x="101.6" y="82.5" fill="#676b78" text-anchor="middle" font-size="10">50</text><text x="115.1" y="98.6" fill="#27489b" text-anchor="middle" font-size="10">130</text><line x1="84.5" y1="76.5" x2="81" y2="73" stroke="#676b78" stroke-width="1" /><line x1="79.6" y1="87.8" x2="72.8" y2="82" stroke="#676b78" stroke-width="1" /><text x="86.5" y="97.6" fill="#676b78" text-anchor="middle" font-size="10">40</text><text x="102.6" y="111.1" fill="#27489b" text-anchor="middle" font-size="10">140</text><line x1="69.4" y1="94.6" x2="65.3" y2="91.7" stroke="#676b78" stroke-width="1" /><line x1="66.6" y1="106.5" x2="58.8" y2="102" stroke="#676b78" stroke-width="1" /><text x="74.3" y="115" fill="#676b78" text-anchor="middle" font-size="10">30</text><text x="92.5" y="125.5" fill="#27489b" text-anchor="middle" font-size="10">150</text><line x1="57.6" y1="114.9" x2="53.1" y2="112.8" stroke="#676b78" stroke-width="1" /><line x1="56.9" y1="127.2" x2="48.4" y2="124.1" stroke="#676b78" stroke-width="1" /><text x="65.4" y="134.3" fill="#676b78" text-anchor="middle" font-size="10">20</text><text x="85.1" y="141.5" fill="#27489b" text-anchor="middle" font-size="10">160</text><line x1="49.6" y1="137.1" x2="44.8" y2="135.8" stroke="#676b78" stroke-width="1" /><line x1="51" y1="149.3" x2="42.1" y2="147.7" stroke="#676b78" stroke-width="1" /><text x="59.9" y="154.8" fill="#676b78" text-anchor="middle" font-size="10">10</text><text x="80.5" y="158.5" fill="#27489b" text-anchor="middle" font-size="10">170</text><line x1="45.5" y1="160.2" x2="40.5" y2="159.8" stroke="#676b78" stroke-width="1" /><line x1="49" y1="172" x2="40" y2="172" stroke="#676b78" stroke-width="1" /><text x="58" y="170" fill="#676b78" text-anchor="middle" font-size="10">0</text><text x="79" y="170" fill="#27489b" text-anchor="middle" font-size="10">180</text><line x1="180" y1="172" x2="345" y2="172" stroke="#b3261e" stroke-width="2.2" /><line x1="180" y1="172" x2="88.2" y2="40.9" stroke="#b3261e" stroke-width="2.2" /><text x="180" y="190" fill="#1e2333" text-anchor="middle" font-weight="bold">O</text><text x="345" y="190" fill="#1e2333" text-anchor="middle" font-weight="bold">A</text><text x="81.3" y="36.1" fill="#1e2333" text-anchor="middle" font-weight="bold">B</text></g></svg></div>

1. L'angle $\widehat{AOB}$ est-il aigu ou obtus ?
2. Quelle est sa mesure ?

<details><summary>Corrigé</summary>

1. Il est obtus, car il est plus ouvert qu'un angle droit.
2. Le côté $[OA)$ est sur le zéro de la graduation intérieure. Sur cette graduation, on lit $125°$.

</details>

### Exercice 5 · ★★☆☆☆ — Deux droites sécantes

Deux droites se coupent en formant un angle de $65°$. Calculer les trois autres angles.

<details><summary>Corrigé</summary>

L'angle opposé par le sommet mesure aussi $65°$. Les deux autres sont supplémentaires de l'angle de $65°$ : $180 - 65 = 115°$ chacun.

</details>

### Exercice 6 · ★★☆☆☆ — Le troisième angle

1. Un triangle a deux angles de $35°$ et $85°$. Combien mesure le troisième ?
2. Un triangle rectangle a un angle de $28°$. Combien mesure l'autre angle aigu ?
3. Un triangle isocèle a deux angles à la base de $52°$. Combien mesure l'angle au sommet principal ?

<details><summary>Corrigé</summary>

1. $180 - (35 + 85) = 60°$.
2. $90 - 28 = 62°$.
3. $180 - 2 \times 52 = 76°$.

</details>

### Exercice 7 · ★★☆☆☆ — Constructible ou non ?

Dire si l'on peut construire un triangle dont les côtés mesurent :

1. $5$ cm, $6$ cm et $8$ cm ;
2. $2$ cm, $4$ cm et $7$ cm ;
3. $3$ cm, $5$ cm et $8$ cm.

<details><summary>Corrigé</summary>

1. Oui, car $5 + 6 = 11 > 8$.
2. Non, car $2 + 4 = 6 < 7$.
3. Non, pas un vrai triangle : $3 + 5 = 8$, donc les trois points sont alignés.

</details>

### Exercice 8 · ★★☆☆☆ — Construire un symétrique

Sur du papier uni, tracer une droite $(d)$ et un point $M$ qui n'est pas sur $(d)$. Décrire la construction du symétrique de $M$ avec l'équerre et le compas.

<details><summary>Corrigé</summary>

On trace la perpendiculaire à $(d)$ passant par $M$. Elle coupe $(d)$ en $H$. On reporte au compas la longueur $HM$ de l'autre côté de $(d)$, sur la perpendiculaire : on obtient $M'$. La droite $(d)$ est bien la médiatrice de $[MM']$.

</details>

### Exercice 9 · ★★★☆☆ — Utiliser la médiatrice

$[AB]$ est un segment de $6$ cm. Le point $C$ vérifie $CA = CB = 5$ cm et le point $D$ vérifie $DA = DB = 4$ cm.

1. Que peut-on dire des points $C$ et $D$ ?
2. Démontrer que les droites $(CD)$ et $(AB)$ sont perpendiculaires.

<details><summary>Corrigé</summary>

1. Ils sont à égale distance de $A$ et de $B$ : ils sont tous les deux sur la médiatrice de $[AB]$.
2. La droite $(CD)$ est donc la médiatrice de $[AB]$. Par définition, elle est perpendiculaire à $(AB)$.

</details>

### Exercice 10 · ★★★☆☆ — Le trésor

Un trésor est caché à moins de $30$ m d'un arbre $A$, et à plus de $20$ m d'un rocher $R$. La distance entre l'arbre et le rocher est $40$ m.

1. Faire une figure en représentant $10$ m par $1$ cm.
2. Colorier la zone où chercher.

<details><summary>Corrigé</summary>

On place $A$ et $R$ à $4$ cm l'un de l'autre. Le trésor est à l'intérieur du disque de centre $A$ et de rayon $3$ cm, et à l'extérieur du disque de centre $R$ et de rayon $2$ cm. On colorie le premier disque, privé de la partie commune avec le second.

</details>

### Exercice 11 · ★★★☆☆ — Dans un triangle isocèle

$ABC$ est un triangle isocèle en $A$ et $\widehat{ABC} = 64°$. La bissectrice de l'angle $\widehat{ABC}$ coupe $[AC]$ en $D$.

1. Calculer $\widehat{ACB}$ et $\widehat{BAC}$.
2. Calculer $\widehat{DBC}$, puis $\widehat{BDC}$.

<details><summary>Corrigé</summary>

1. Les angles à la base sont égaux : $\widehat{ACB} = 64°$. $\widehat{BAC} = 180 - 2 \times 64 = 52°$.
2. $\widehat{DBC} = 64 \div 2 = 32°$. Dans le triangle $BDC$ : $\widehat{BDC} = 180 - (32 + 64) = 84°$.

</details>

### Exercice 12 · ★★★☆☆ — Symétrie et mesures

$ABCD$ est un quadrilatère avec $AB = 3$ cm, $BC = 4{,}5$ cm, $\widehat{ABC} = 110°$ et une aire de $12$ cm². $A'B'C'D'$ est son symétrique par rapport à une droite. Donner $A'B'$, $\widehat{A'B'C'}$ et l'aire de $A'B'C'D'$.

<details><summary>Corrigé</summary>

La symétrie axiale conserve les longueurs, les angles et les aires : $A'B' = 3$ cm, $\widehat{A'B'C'} = 110°$ et l'aire est $12$ cm².

</details>

### Exercice 13 · ★★★★☆ — À égale distance de trois villages

Trois villages $A$, $B$ et $C$ ne sont pas alignés. On veut construire une antenne à la même distance des trois villages.

1. Où doit-elle se trouver pour être à égale distance de $A$ et de $B$ ?
2. Comment trouver son emplacement exact ?

<details><summary>Corrigé</summary>

1. Sur la médiatrice de $[AB]$.
2. On trace aussi la médiatrice de $[BC]$. Le point d'intersection des deux médiatrices est à égale distance des trois villages : c'est le centre du cercle circonscrit au triangle $ABC$.

</details>

### Exercice 14 · ★★★★☆ — Avec un hexagone

Un cercle a pour centre $O$ et pour rayon $4$ cm. $A$ et $B$ sont deux points du cercle tels que $AB = 4$ cm.

1. Quelle est la nature du triangle $OAB$ ? Combien mesure $\widehat{AOB}$ ?
2. On reporte $6$ fois la longueur $4$ cm sur le cercle à partir de $A$. Pourquoi retombe-t-on exactement sur $A$ ?

<details><summary>Corrigé</summary>

1. $OA = OB = AB = 4$ cm : le triangle est équilatéral et $\widehat{AOB} = 60°$.
2. Chaque report correspond à un angle de $60°$ au centre, et $6 \times 60 = 360°$ : on fait un tour complet. On obtient un hexagone régulier.

</details>

### Exercice 15 · ★★★★★ — Deux bissectrices

$A$, $O$ et $B$ sont alignés dans cet ordre. $C$ est un point hors de la droite $(AB)$. $[OM)$ est la bissectrice de $\widehat{AOC}$ et $[ON)$ est celle de $\widehat{COB}$.

1. Calculer $\widehat{MON}$ quand $\widehat{AOC} = 70°$.
2. Calculer $\widehat{MON}$ quand $\widehat{AOC} = 120°$.
3. Que remarque-t-on ? Expliquer.

<details><summary>Corrigé</summary>

1. $\widehat{COB} = 110°$. $\widehat{MON} = 35 + 55 = 90°$.
2. $\widehat{COB} = 60°$. $\widehat{MON} = 60 + 30 = 90°$.
3. L'angle est toujours droit. $\widehat{MON}$ est formé de la moitié de $\widehat{AOC}$ et de la moitié de $\widehat{COB}$ : c'est la moitié d'un angle plat.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Notation de la droite passant par $A$ et $B$ <details><summary>Réponse</summary>$(AB)$</details>
2. $(d) \perp (d')$ signifie… <details><summary>Réponse</summary>$(d)$ et $(d')$ sont perpendiculaires</details>
3. Mesure d'un angle droit <details><summary>Réponse</summary>$90°$</details>
4. Mesure d'un angle plat <details><summary>Réponse</summary>$180°$</details>
5. Un angle de $97°$ est… <details><summary>Réponse</summary>obtus</details>
6. Sommet de l'angle $\widehat{RST}$ <details><summary>Réponse</summary>$S$</details>
7. Diamètre d'un cercle de rayon $6$ cm <details><summary>Réponse</summary>$12$ cm</details>
8. Une corde qui passe par le centre est un… <details><summary>Réponse</summary>diamètre</details>
9. $M$ est sur la médiatrice de $[AB]$ et $MA = 7$ cm : $MB$ ? <details><summary>Réponse</summary>$7$ cm</details>
10. $I$ est le milieu de $[AB]$ et $AB = 9$ cm : $AI$ ? <details><summary>Réponse</summary>$4{,}5$ cm</details>
11. Supplémentaire d'un angle de $30°$ <details><summary>Réponse</summary>$150°$</details>
12. Angle opposé par le sommet à un angle de $48°$ <details><summary>Réponse</summary>$48°$</details>
13. Bissectrice d'un angle de $90°$ : chaque moitié <details><summary>Réponse</summary>$45°$</details>
14. Somme des angles d'un triangle <details><summary>Réponse</summary>$180°$</details>
15. Angles d'un triangle équilatéral <details><summary>Réponse</summary>$60°$ chacun</details>
16. Nombre d'axes de symétrie d'un carré <details><summary>Réponse</summary>$4$</details>
17. Nombre d'axes de symétrie d'un rectangle non carré <details><summary>Réponse</summary>$2$</details>
18. Côtés $2$ cm, $3$ cm, $6$ cm : triangle possible ? <details><summary>Réponse</summary>Non</details>

# Fiches méthodes

## Tracer la médiatrice d'un segment

**Avec la règle et l'équerre** : placer le milieu, puis tracer la perpendiculaire au segment passant par ce point.

**Avec le compas** :

1. Choisir un écartement plus grand que la moitié du segment.
2. Tracer deux arcs de cercle de même rayon, de centres $A$ et $B$ : ils se coupent en deux points.
3. Tracer la droite passant par ces deux points.

## Mesurer un angle au rapporteur

1. Dire si l'angle est aigu ou obtus.
2. Placer le centre du rapporteur sur le sommet et un zéro sur un côté.
3. Lire la mesure sur l'autre côté, avec la graduation qui part de ce zéro.
4. Contrôler : moins de $90°$ pour un angle aigu, plus de $90°$ pour un angle obtus.

## Tracer la bissectrice d'un angle

**Au rapporteur** : mesurer l'angle, diviser par $2$, puis tracer la demi-droite qui forme cet angle avec un côté.

**Au compas** :

1. Tracer un arc de cercle centré au sommet : il coupe les deux côtés.
2. Tracer deux arcs de même rayon centrés en ces deux points.
3. Joindre le sommet au point d'intersection des arcs.

## Construire un triangle

1. Faire un dessin à main levée avec les mesures.
2. Tracer un côté dont on connaît la longueur.
3. **Trois longueurs** : tracer au compas deux arcs de cercle ; le troisième sommet est à leur intersection.
4. **Un angle et deux longueurs** : tracer l'angle au rapporteur, puis reporter la longueur.
5. **Une longueur et deux angles** : tracer un angle à chaque extrémité du côté.

## Calculer un angle dans un triangle

1. Chercher si le triangle est particulier : isocèle, équilatéral ou rectangle.
2. Additionner les deux angles connus.
3. Soustraire cette somme de $180°$.
4. Écrire la propriété utilisée : « La somme des angles d'un triangle est $180°$. »

## Construire le symétrique d'un point

1. Tracer la perpendiculaire à l'axe passant par le point.
2. Reporter la même distance de l'autre côté de l'axe.
3. Coder la figure : angle droit et longueurs égales.

Pour une figure, construire les symétriques des sommets, puis les relier dans le même ordre.
