# Cours

## 1. Notion de fonction, image et antécédent

**Définition.** Une **fonction** $f$ est un procédé qui, à un nombre $x$, associe un **unique** nombre, noté $f(x)$ (« $f$ de $x$ »). On écrit $f : x \mapsto f(x)$.

- $f(x)$ est l'**image** de $x$ par $f$.
- Si $f(a) = b$, on dit que $a$ est **un antécédent** de $b$ par $f$.

> **Exemple.** Soit $f(x) = x^2 - 3$. $f(5) = 25 - 3 = 22$ : l'image de $5$ est $22$, et $5$ est un antécédent de $22$. On a aussi $f(-5) = 22$ : $-5$ est un autre antécédent de $22$.

> **Attention.** Un nombre a **une seule** image, mais un nombre peut avoir plusieurs antécédents, un seul, ou aucun. Ici, $-10$ n'a aucun antécédent, car $x^2 - 3 = -10$ donnerait $x^2 = -7$.

> **Attention.** $f(x)$ ne signifie pas « $f$ multiplié par $x$ ».

## 2. Représentations d'une fonction

Une fonction peut être donnée par :

- une **formule** : $f(x) = x^2 - 3$ ;
- un **programme de calcul** : « élever au carré, puis soustraire $3$ » ;
- un **tableau de valeurs** ;
- une **courbe représentative** : l'ensemble des points de coordonnées $(x\,;\,f(x))$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|---|
| $f(x)$ | $1$ | $-2$ | $-3$ | $-2$ | $1$ |

**Lecture graphique.**

- **Image** de $a$ : on part de $a$ sur l'axe des **abscisses**, on rejoint la courbe, on lit l'ordonnée.
- **Antécédents** de $b$ : on part de $b$ sur l'axe des **ordonnées**, on trace la droite horizontale, et on lit les abscisses de **tous** les points d'intersection avec la courbe.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 284 284" role="img" aria-label="Courbe de f(x) = x² − 3 : image de 2 et antécédents de 1" style="width:100%;max-width:284px;height:auto" font-family="inherit">
<line x1="22" y1="262" x2="22" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="62" y1="262" x2="62" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="102" y1="262" x2="102" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="142" y1="262" x2="142" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="182" y1="262" x2="182" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="222" y1="262" x2="222" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="262" y1="262" x2="262" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="262" x2="262" y2="262" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="232" x2="262" y2="232" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="202" x2="262" y2="202" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="172" x2="262" y2="172" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="142" x2="262" y2="142" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="112" x2="262" y2="112" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="82" x2="262" y2="82" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="52" x2="262" y2="52" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="22" x2="262" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="142" x2="272" y2="142" stroke="currentColor" stroke-width="1.5"/>
<polygon points="272,142 263.7,138.5 263.7,145.5" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="142" y1="262" x2="142" y2="12" stroke="currentColor" stroke-width="1.5"/>
<polygon points="142,12 138.5,20.3 145.5,20.3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="22" y="157" text-anchor="middle" fill="currentColor" font-size="11">−3</text>
<text x="62" y="157" text-anchor="middle" fill="currentColor" font-size="11">−2</text>
<text x="102" y="157" text-anchor="middle" fill="currentColor" font-size="11">−1</text>
<text x="182" y="157" text-anchor="middle" fill="currentColor" font-size="11">1</text>
<text x="222" y="157" text-anchor="middle" fill="currentColor" font-size="11">2</text>
<text x="262" y="157" text-anchor="middle" fill="currentColor" font-size="11">3</text>
<text x="136" y="266" text-anchor="end" fill="currentColor" font-size="11">−4</text>
<text x="136" y="236" text-anchor="end" fill="currentColor" font-size="11">−3</text>
<text x="136" y="206" text-anchor="end" fill="currentColor" font-size="11">−2</text>
<text x="136" y="176" text-anchor="end" fill="currentColor" font-size="11">−1</text>
<text x="136" y="116" text-anchor="end" fill="currentColor" font-size="11">1</text>
<text x="136" y="86" text-anchor="end" fill="currentColor" font-size="11">2</text>
<text x="136" y="56" text-anchor="end" fill="currentColor" font-size="11">3</text>
<text x="136" y="26" text-anchor="end" fill="currentColor" font-size="11">4</text>
<text x="136" y="157" text-anchor="end" fill="currentColor" font-size="11">O</text>
<polyline points="36.2,22 39.7,35.8 43.2,49.1 46.8,61.9 50.3,74.3 53.8,86.2 57.3,97.6 60.9,108.6 64.4,119.1 67.9,129.1 71.4,138.7 75,147.8 78.5,156.4 82,164.6 85.6,172.3 89.1,179.5 92.6,186.3 96.1,192.6 99.7,198.4 103.2,203.8 106.7,208.7 110.3,213.1 113.8,217.1 117.3,220.6 120.8,223.6 124.4,226.2 127.9,228.3 131.4,229.9 134.9,231.1 138.5,231.8 142,232 145.5,231.8 149.1,231.1 152.6,229.9 156.1,228.3 159.6,226.2 163.2,223.6 166.7,220.6 170.2,217.1 173.7,213.1 177.3,208.7 180.8,203.8 184.3,198.4 187.9,192.6 191.4,186.3 194.9,179.5 198.4,172.3 202,164.6 205.5,156.4 209,147.8 212.6,138.7 216.1,129.1 219.6,119.1 223.1,108.6 226.7,97.6 230.2,86.2 233.7,74.3 237.2,61.9 240.8,49.1 244.3,35.8 247.8,22" fill="none" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<line x1="22" y1="112" x2="262" y2="112" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="62" y1="142" x2="62" y2="112" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
<ellipse cx="62" cy="112" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="70" y="105" text-anchor="start" fill="currentColor" font-size="14" font-style="italic"></text>
<line x1="222" y1="142" x2="222" y2="112" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
<ellipse cx="222" cy="112" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="230" y="105" text-anchor="start" fill="currentColor" font-size="14" font-style="italic"></text>
</svg>
</div>

> **Exemple.** Sur la courbe de $f(x) = x^2 - 3$ ci-dessus : l'image de $2$ est $1$ ; les antécédents de $1$ sont $-2$ et $2$.

Un point $M(x_M\,;\,y_M)$ appartient à la courbe de $f$ si et seulement si $f(x_M) = y_M$.

## 3. Fonctions linéaires

**Définition.** Une **fonction linéaire** est une fonction de la forme $f(x) = ax$, où $a$ est un nombre fixé, appelé **coefficient**.

**Propriétés.**

- Elle traduit une situation de **proportionnalité** de coefficient $a$.
- Sa représentation graphique est une **droite passant par l'origine** et par le point $(1\,;\,a)$.

> **Exemple.** $f(x) = -2x$ : l'image de $3$ est $-6$ ; l'antécédent de $5$ est $-2{,}5$, solution de $-2x = 5$.

Pour trouver $a$, il suffit de connaître une image d'un nombre non nul : si $f(4) = 10$, alors $a = \dfrac{10}{4} = 2{,}5$.

## 4. Fonctions affines

**Définition.** Une **fonction affine** est une fonction de la forme $f(x) = ax + b$, où $a$ et $b$ sont des nombres fixés. $a$ est le **coefficient directeur** et $b$ l'**ordonnée à l'origine**.

- Si $b = 0$, la fonction est linéaire.
- Si $a = 0$, la fonction est constante : $f(x) = b$.

**Propriété.** La représentation graphique d'une fonction affine est une **droite**. Elle coupe l'axe des ordonnées au point $(0\,;\,b)$. Quand $x$ augmente de $1$, $f(x)$ varie de $a$.

- Si $a > 0$, la droite « monte » ; si $a < 0$, elle « descend ».

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 284 284" role="img" aria-label="Droite représentant f(x) = 2x − 1, passant par (0 ; −1) et (2 ; 3)" style="width:100%;max-width:284px;height:auto" font-family="inherit">
<line x1="22" y1="262" x2="22" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="62" y1="262" x2="62" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="102" y1="262" x2="102" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="142" y1="262" x2="142" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="182" y1="262" x2="182" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="222" y1="262" x2="222" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="262" y1="262" x2="262" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="262" x2="262" y2="262" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="232" x2="262" y2="232" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="202" x2="262" y2="202" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="172" x2="262" y2="172" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="142" x2="262" y2="142" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="112" x2="262" y2="112" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="82" x2="262" y2="82" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="52" x2="262" y2="52" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="22" x2="262" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="172" x2="272" y2="172" stroke="currentColor" stroke-width="1.5"/>
<polygon points="272,172 263.7,168.5 263.7,175.5" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="102" y1="262" x2="102" y2="12" stroke="currentColor" stroke-width="1.5"/>
<polygon points="102,12 98.5,20.3 105.5,20.3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="22" y="187" text-anchor="middle" fill="currentColor" font-size="11">−2</text>
<text x="62" y="187" text-anchor="middle" fill="currentColor" font-size="11">−1</text>
<text x="142" y="187" text-anchor="middle" fill="currentColor" font-size="11">1</text>
<text x="182" y="187" text-anchor="middle" fill="currentColor" font-size="11">2</text>
<text x="222" y="187" text-anchor="middle" fill="currentColor" font-size="11">3</text>
<text x="262" y="187" text-anchor="middle" fill="currentColor" font-size="11">4</text>
<text x="96" y="266" text-anchor="end" fill="currentColor" font-size="11">−3</text>
<text x="96" y="236" text-anchor="end" fill="currentColor" font-size="11">−2</text>
<text x="96" y="206" text-anchor="end" fill="currentColor" font-size="11">−1</text>
<text x="96" y="146" text-anchor="end" fill="currentColor" font-size="11">1</text>
<text x="96" y="116" text-anchor="end" fill="currentColor" font-size="11">2</text>
<text x="96" y="86" text-anchor="end" fill="currentColor" font-size="11">3</text>
<text x="96" y="56" text-anchor="end" fill="currentColor" font-size="11">4</text>
<text x="96" y="26" text-anchor="end" fill="currentColor" font-size="11">5</text>
<text x="96" y="187" text-anchor="end" fill="currentColor" font-size="11">O</text>
<line x1="62" y1="262" x2="222" y2="22" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<ellipse cx="102" cy="202" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="110" y="195" text-anchor="start" fill="currentColor" font-size="14" font-style="italic"></text>
<ellipse cx="182" cy="82" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="190" y="75" text-anchor="start" fill="currentColor" font-size="14" font-style="italic"></text>
<line x1="102" y1="202" x2="182" y2="202" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3"/>
<line x1="182" y1="202" x2="182" y2="82" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3"/>
<text x="142" y="217" text-anchor="middle" fill="currentColor" font-size="12">+2</text>
<text x="189" y="130" text-anchor="start" fill="currentColor" font-size="12">+4</text>
</svg>
</div>

**Lire les coefficients sur un graphique.** $b$ est l'ordonnée du point d'intersection avec l'axe des ordonnées. Pour $a$, on choisit deux points de la droite et on calcule
$$a = \frac{\text{variation des ordonnées}}{\text{variation des abscisses}}.$$

> **Exemple.** La droite de la figure passe par $(0\,;\,-1)$ et $(2\,;\,3)$ : $b = -1$ et $a = \dfrac{3 - (-1)}{2 - 0} = 2$. C'est la représentation de $f(x) = 2x - 1$.

> **Exemple concret.** Un taxi facture $3$ € de prise en charge, puis $1{,}80$ € par kilomètre : $p(x) = 1{,}8x + 3$. C'est une fonction affine ; le prix n'est pas proportionnel à la distance.

## 5. Fonction carré

**Définition.** La **fonction carré** est la fonction $f : x \mapsto x^2$.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $x^2$ | $9$ | $4$ | $1$ | $0$ | $1$ | $4$ | $9$ |

Sa courbe est une **parabole**. Elle passe par l'origine et est symétrique par rapport à l'axe des ordonnées, car $(-x)^2 = x^2$. Elle n'est jamais sous l'axe des abscisses, car un carré est positif ou nul.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 314 278" role="img" aria-label="Parabole représentant la fonction carré entre −3 et 3" style="width:100%;max-width:314px;height:auto" font-family="inherit">
<line x1="22" y1="256" x2="22" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="67" y1="256" x2="67" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="112" y1="256" x2="112" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="157" y1="256" x2="157" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="202" y1="256" x2="202" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="247" y1="256" x2="247" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="292" y1="256" x2="292" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="256" x2="292" y2="256" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="230" x2="292" y2="230" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="204" x2="292" y2="204" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="178" x2="292" y2="178" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="152" x2="292" y2="152" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="126" x2="292" y2="126" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="100" x2="292" y2="100" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="74" x2="292" y2="74" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="48" x2="292" y2="48" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="22" x2="292" y2="22" stroke="currentColor" stroke-opacity=".15"/>
<line x1="22" y1="256" x2="302" y2="256" stroke="currentColor" stroke-width="1.5"/>
<polygon points="302,256 293.7,252.5 293.7,259.5" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="157" y1="256" x2="157" y2="12" stroke="currentColor" stroke-width="1.5"/>
<polygon points="157,12 153.5,20.3 160.5,20.3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<text x="22" y="271" text-anchor="middle" fill="currentColor" font-size="11">−3</text>
<text x="67" y="271" text-anchor="middle" fill="currentColor" font-size="11">−2</text>
<text x="112" y="271" text-anchor="middle" fill="currentColor" font-size="11">−1</text>
<text x="202" y="271" text-anchor="middle" fill="currentColor" font-size="11">1</text>
<text x="247" y="271" text-anchor="middle" fill="currentColor" font-size="11">2</text>
<text x="292" y="271" text-anchor="middle" fill="currentColor" font-size="11">3</text>
<text x="151" y="234" text-anchor="end" fill="currentColor" font-size="11">1</text>
<text x="151" y="208" text-anchor="end" fill="currentColor" font-size="11">2</text>
<text x="151" y="182" text-anchor="end" fill="currentColor" font-size="11">3</text>
<text x="151" y="156" text-anchor="end" fill="currentColor" font-size="11">4</text>
<text x="151" y="130" text-anchor="end" fill="currentColor" font-size="11">5</text>
<text x="151" y="104" text-anchor="end" fill="currentColor" font-size="11">6</text>
<text x="151" y="78" text-anchor="end" fill="currentColor" font-size="11">7</text>
<text x="151" y="52" text-anchor="end" fill="currentColor" font-size="11">8</text>
<text x="151" y="26" text-anchor="end" fill="currentColor" font-size="11">9</text>
<text x="151" y="271" text-anchor="end" fill="currentColor" font-size="11">O</text>
<polyline points="22,22 26.5,37.3 31,52.2 35.5,66.5 40,80.2 44.5,93.5 49,106.2 53.5,118.5 58,130.2 62.5,141.3 67,152 71.5,162.1 76,171.8 80.5,180.9 85,189.4 89.5,197.5 94,205 98.5,212.1 103,218.6 107.5,224.5 112,230 116.5,234.9 121,239.4 125.5,243.3 130,246.6 134.5,249.5 139,251.8 143.5,253.7 148,255 152.5,255.7 157,256 161.5,255.7 166,255 170.5,253.7 175,251.8 179.5,249.5 184,246.6 188.5,243.3 193,239.4 197.5,234.9 202,230 206.5,224.5 211,218.6 215.5,212.1 220,205 224.5,197.5 229,189.4 233.5,180.9 238,171.8 242.5,162.1 247,152 251.5,141.3 256,130.2 260.5,118.5 265,106.2 269.5,93.5 274,80.2 278.5,66.5 283,52.2 287.5,37.3 292,22" fill="none" stroke="var(--accent, #2563eb)" stroke-width="2.2"/>
<ellipse cx="22" cy="22" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="67" cy="152" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="112" cy="230" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="157" cy="256" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="202" cy="230" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="247" cy="152" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<ellipse cx="292" cy="22" rx="3" ry="3" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
</svg>
</div>

Ce n'est ni une fonction linéaire ni une fonction affine : les points ne sont pas alignés. On relie donc les points par une courbe lisse, **pas à la règle**.

## 6. Résolutions graphiques

- **Résoudre $f(x) = k$**, c'est chercher les antécédents de $k$ : les abscisses des points de la courbe d'ordonnée $k$.
- **Résoudre $f(x) = g(x)$**, c'est chercher les abscisses des points d'intersection des deux courbes.
- **Résoudre $f(x) > g(x)$**, c'est chercher les abscisses des points où la courbe de $f$ est **au-dessus** de celle de $g$.

> **Exemple.** Avec $f(x) = 2x - 1$ et $g(x) = 3$ : les droites se coupent au point $(2\,;\,3)$. La solution de $2x - 1 = 3$ est $2$, et $2x - 1 > 3$ a pour solutions les nombres strictement supérieurs à $2$.

Une lecture graphique donne souvent une valeur **approchée**. On contrôle par le calcul quand c'est possible.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Traduire

Traduire chaque phrase par une égalité de la forme $f(\dots) = \dots$

- a) L'image de $3$ par $f$ est $-2$.
- b) $5$ est un antécédent de $8$ par $f$.
- c) La courbe de $f$ passe par le point $(-1\,;\,4)$.
- d) $0$ a pour image $7$ par $f$.

<details><summary>Corrigé</summary>

a) $f(3) = -2$.

b) $f(5) = 8$.

c) $f(-1) = 4$.

d) $f(0) = 7$.

</details>

### Exercice 2 · ★☆☆☆☆ — Calculer des images

Soit $f(x) = 3x - 5$ et $g(x) = x^2 + 2x$.

1. Calculer $f(4)$, $f(0)$ et $f(-2)$.
2. Calculer $g(3)$, $g(-2)$ et $g(-1)$.

<details><summary>Corrigé</summary>

1. $f(4) = 12 - 5 = 7$ ; $f(0) = -5$ ; $f(-2) = -6 - 5 = -11$.
2. $g(3) = 9 + 6 = 15$ ; $g(-2) = 4 - 4 = 0$ ; $g(-1) = 1 - 2 = -1$.

</details>

### Exercice 3 · ★★☆☆☆ — Chercher des antécédents

1. Déterminer l'antécédent de $13$ par $f : x \mapsto 4x - 3$.
2. Déterminer les antécédents de $49$ par la fonction carré.
3. $-1$ a-t-il un antécédent par la fonction carré ?

<details><summary>Corrigé</summary>

1. $4x - 3 = 13$ donne $4x = 16$, donc $x = 4$.
2. $x^2 = 49$ : les antécédents sont $7$ et $-7$.
3. Non, un carré n'est jamais négatif.

</details>

### Exercice 4 · ★★☆☆☆ — Classer

Parmi ces fonctions, lesquelles sont linéaires ? affines ? Donner $a$ et $b$ pour les fonctions affines.

$f(x) = 7x$ ; $g(x) = 4 - 3x$ ; $h(x) = x^2 + 1$ ; $k(x) = \dfrac{x}{2}$ ; $m(x) = 2(x + 3) - 2x$.

<details><summary>Corrigé</summary>

- $f$ : linéaire (donc affine), $a = 7$ et $b = 0$.
- $g$ : affine, $a = -3$ et $b = 4$.
- $h$ : ni linéaire ni affine, à cause du terme $x^2$.
- $k$ : linéaire (donc affine), $a = \dfrac{1}{2}$ et $b = 0$.
- $m(x) = 2x + 6 - 2x = 6$ : affine (constante), $a = 0$ et $b = 6$.

</details>

### Exercice 5 · ★★☆☆☆ — Tracer deux droites

1. Tracer dans un même repère les droites représentant $f(x) = x + 2$ et $g(x) = -2x + 5$.
2. Lire les coordonnées de leur point d'intersection et vérifier par le calcul.

<details><summary>Corrigé</summary>

1. $f$ : points $(0\,;\,2)$ et $(3\,;\,5)$. $g$ : points $(0\,;\,5)$ et $(2\,;\,1)$.
2. On lit $(1\,;\,3)$. Vérification : $f(1) = 3$ et $g(1) = -2 + 5 = 3$.

</details>

### Exercice 6 · ★★★☆☆ — Trouver l'expression

1. $f$ est affine, avec $f(0) = 4$ et $f(3) = 10$. Déterminer $f(x)$.
2. La droite représentant $g$ passe par $(0\,;\,1)$ et $(4\,;\,-1)$. Déterminer $g(x)$.
3. Le point $(10\,;\,-4)$ est-il sur la droite représentant $g$ ?

<details><summary>Corrigé</summary>

1. $b = f(0) = 4$ et $a = \dfrac{10 - 4}{3 - 0} = 2$ : $f(x) = 2x + 4$.
2. $b = 1$ et $a = \dfrac{-1 - 1}{4 - 0} = -\dfrac{1}{2}$ : $g(x) = -\dfrac{1}{2}x + 1$.
3. $g(10) = -5 + 1 = -4$ : oui.

</details>

### Exercice 7 · ★★★☆☆ — Trois tarifs de cinéma

Un cinéma propose : *tarif A*, $9$ € par séance ; *tarif B*, une carte à $20$ € puis $5$ € par séance ; *tarif C*, un forfait de $65$ € pour un nombre illimité de séances.

1. Exprimer le prix de $x$ séances pour chaque tarif et donner la nature de chaque fonction.
2. Quel est le tarif le moins cher pour $4$ séances ? pour $7$ ? pour $12$ ?
3. À partir de combien de séances le tarif C est-il strictement le plus avantageux ?

<details><summary>Corrigé</summary>

1. $A(x) = 9x$ (linéaire), $B(x) = 5x + 20$ (affine), $C(x) = 65$ (constante).
2. $4$ séances : $36$, $40$, $65$ : tarif A. $7$ séances : $63$, $55$, $65$ : tarif B. $12$ séances : $108$, $80$, $65$ : tarif C.
3. $5x + 20 > 65$ donne $x > 9$, et $9x > 65$ donne $x > 7{,}2$ environ. À partir de $10$ séances (à $9$ séances, B et C coûtent tous deux $65$ €).

</details>

### Exercice 8 · ★★★☆☆ — Programme de calcul

On considère le programme : choisir un nombre, ajouter $1$, élever au carré, soustraire le carré du nombre de départ.

1. Quel résultat obtient-on avec $3$ ? avec $-4$ ?
2. On note $f$ la fonction qui, au nombre choisi, associe le résultat. Montrer que $f$ est une fonction affine.
3. Quel nombre faut-il choisir pour obtenir $0$ ?

<details><summary>Corrigé</summary>

1. Avec $3$ : $4^2 - 3^2 = 7$. Avec $-4$ : $(-3)^2 - (-4)^2 = 9 - 16 = -7$.
2. $f(x) = (x + 1)^2 - x^2 = x^2 + 2x + 1 - x^2 = 2x + 1$ : affine, avec $a = 2$ et $b = 1$.
3. $2x + 1 = 0$ donne $x = -\dfrac{1}{2}$.

</details>

### Exercice 9 · ★★★★☆ — Vider une cuve

Une cuve contient $600$ L d'eau. On la vide à débit constant ; au bout de $8$ minutes, il reste $440$ L.

1. On note $V(t)$ le volume restant (en litres) après $t$ minutes. Montrer que $V(t) = 600 - 20t$.
2. Au bout de combien de temps la cuve est-elle vide ?
3. Pendant combien de temps contient-elle plus de $150$ L ?

<details><summary>Corrigé</summary>

1. En $8$ min, il s'écoule $600 - 440 = 160$ L, soit $160 \div 8 = 20$ L par minute. Après $t$ minutes, il s'est écoulé $20t$ litres : $V(t) = 600 - 20t$.
2. $600 - 20t = 0$ donne $t = 30$ min.
3. $600 - 20t > 150$ donne $-20t > -450$, donc $t < 22{,}5$ : pendant $22$ min $30$ s.

</details>

### Exercice 10 · ★★★★☆ — Parabole et droite

1. Dans un même repère, tracer pour $x$ entre $-3$ et $3$ la courbe de la fonction carré et la droite représentant $g(x) = x + 2$.
2. Résoudre graphiquement $x^2 = x + 2$.
3. Développer $(x - 2)(x + 1)$ et retrouver les solutions par le calcul.
4. Résoudre graphiquement $x^2 < x + 2$.

<details><summary>Corrigé</summary>

1. La parabole passe par $(-2\,;\,4)$, $(-1\,;\,1)$, $(0\,;\,0)$, $(1\,;\,1)$, $(2\,;\,4)$ ; la droite par $(0\,;\,2)$ et $(2\,;\,4)$.
2. Les courbes se coupent aux points $(-1\,;\,1)$ et $(2\,;\,4)$ : les solutions sont $-1$ et $2$.
3. $(x - 2)(x + 1) = x^2 + x - 2x - 2 = x^2 - x - 2$. L'équation s'écrit $x^2 - x - 2 = 0$, donc $(x - 2)(x + 1) = 0$ : les solutions sont $2$ et $-1$.
4. La parabole est sous la droite entre les deux points d'intersection : les solutions sont les nombres strictement compris entre $-1$ et $2$.

</details>

### Exercice 11 · ★★★★★ — L'enclos

Avec $20$ m de grillage, on veut construire un enclos rectangulaire. On note $x$ la longueur d'un côté, en mètres.

1. Montrer que l'aire de l'enclos est $A(x) = 10x - x^2$, pour $x$ compris entre $0$ et $10$.
2. Compléter un tableau de valeurs pour $x$ entier de $0$ à $10$. Que conjecture-t-on ?
3. Montrer que $A(x) = 25 - (x - 5)^2$ et démontrer la conjecture.

<details><summary>Corrigé</summary>

1. Le demi-périmètre vaut $10$ m, donc l'autre côté mesure $10 - x$ et l'aire est $x(10 - x) = 10x - x^2$.
2.

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $A(x)$ | $0$ | $9$ | $16$ | $21$ | $24$ | $25$ | $24$ | $21$ | $16$ | $9$ | $0$ |

L'aire semble maximale pour $x = 5$, et vaut alors $25$ m².

3. $25 - (x - 5)^2 = 25 - (x^2 - 10x + 25) = 10x - x^2 = A(x)$. Comme $(x - 5)^2$ est toujours positif ou nul, $A(x) \leq 25$, avec égalité exactement quand $x = 5$. L'enclos d'aire maximale est donc un carré de $5$ m de côté.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $f(x) = 2x + 1$ : $f(3)$ <details><summary>Réponse</summary>$7$</details>
2. $f(x) = x^2$ : image de $-4$ <details><summary>Réponse</summary>$16$</details>
3. $f(x) = 5x$ : antécédent de $20$ <details><summary>Réponse</summary>$4$</details>
4. $f(2) = 9$ : quel nombre est l'image ? <details><summary>Réponse</summary>$9$ est l'image de $2$.</details>
5. $f(x) = 3x - 4$ est-elle linéaire ? <details><summary>Réponse</summary>Non, elle est affine.</details>
6. Ordonnée à l'origine de $f(x) = 6 - x$ <details><summary>Réponse</summary>$6$</details>
7. Coefficient directeur de $f(x) = 6 - x$ <details><summary>Réponse</summary>$-1$</details>
8. Antécédents de $9$ par la fonction carré <details><summary>Réponse</summary>$3$ et $-3$</details>
9. Par quel point passe toujours la droite d'une fonction linéaire ? <details><summary>Réponse</summary>L'origine $(0\,;\,0)$</details>
10. La droite de $f(x) = -3x + 2$ monte-t-elle ou descend-elle ? <details><summary>Réponse</summary>Elle descend, car $-3 < 0$.</details>
11. $f$ linéaire avec $f(5) = 15$ : coefficient <details><summary>Réponse</summary>$3$</details>
12. Le point $(2\,;\,5)$ est-il sur la droite de $f(x) = 2x + 1$ ? <details><summary>Réponse</summary>Oui : $f(2) = 5$.</details>
13. Nom de la courbe de la fonction carré <details><summary>Réponse</summary>Une parabole</details>
14. Résoudre $f(x) = 0$ avec $f(x) = 2x - 8$ <details><summary>Réponse</summary>$x = 4$</details>
15. Une droite passe par $(0\,;\,1)$ et $(1\,;\,4)$ : $a$ et $b$ <details><summary>Réponse</summary>$a = 3$ et $b = 1$</details>

# Fiches méthodes

## Calculer une image ou un antécédent

1. Image de $k$ : remplacer $x$ par $k$ dans la formule, avec des parenthèses si $k$ est négatif.
2. Antécédent de $k$ : résoudre l'équation $f(x) = k$.
3. Vérifier en calculant l'image de la valeur trouvée.

**Exemple.** $f(x) = -2x + 7$. Image de $-3$ : $-2 \times (-3) + 7 = 13$. Antécédent de $1$ : $-2x + 7 = 1$ donne $x = 3$.

## Lire une image ou des antécédents sur un graphique

1. Image : partir de l'axe des abscisses, aller verticalement jusqu'à la courbe, lire sur l'axe des ordonnées.
2. Antécédents : partir de l'axe des ordonnées, tracer une horizontale, lire l'abscisse de chaque point d'intersection.
3. Laisser les pointillés apparents.

**Exemple.** Une horizontale qui coupe la courbe en trois points donne trois antécédents.

## Tracer la droite d'une fonction affine

1. Placer le point $(0\,;\,b)$.
2. Calculer une autre image, pour une valeur de $x$ assez éloignée de $0$.
3. Tracer la droite à la règle, puis contrôler avec un troisième point.

**Exemple.** $f(x) = 0{,}5x + 1$ : points $(0\,;\,1)$ et $(4\,;\,3)$ ; contrôle avec $(-2\,;\,0)$.

## Déterminer les coefficients d'une fonction affine sur un graphique

1. Lire $b$ à l'intersection avec l'axe des ordonnées.
2. Choisir deux points de la droite aux coordonnées faciles à lire.
3. Calculer $a = \dfrac{\text{variation des ordonnées}}{\text{variation des abscisses}}$ ; contrôler le signe (droite qui monte ou qui descend).

**Exemple.** Points $(0\,;\,5)$ et $(2\,;\,-1)$ : $b = 5$ et $a = \dfrac{-1 - 5}{2} = -3$.

## Résoudre graphiquement une équation ou une inéquation

1. Tracer les représentations des deux membres.
2. Équation : lire les abscisses des points d'intersection.
3. Inéquation : repérer où une courbe est au-dessus de l'autre, et donner les abscisses correspondantes.

**Exemple.** $3x > 6$ : la droite de $x \mapsto 3x$ est au-dessus de l'horizontale d'ordonnée $6$ pour $x > 2$.
