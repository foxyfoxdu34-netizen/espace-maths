# Cours

## 1. Transformations non totales et équilibre dynamique

Une transformation est **non totale** si, à l'état final, l'avancement final $x_f$ est inférieur à l'avancement maximal $x_{\max}$ : **tous les réactifs et tous les produits** sont alors présents.

**Taux d'avancement final :**

$$\tau = \frac{x_f}{x_{\max}} \qquad (0 \leq \tau \leq 1)$$

$\tau = 1$ : transformation totale ; $\tau < 1$ : transformation non totale.

**Modèle de l'équilibre dynamique.** La réaction se fait dans les deux sens. À l'état final, les vitesses des deux réactions opposées sont **égales** : les quantités ne varient plus, mais les réactions continuent à l'échelle microscopique. On écrit l'équation avec le signe $=$ ou $\rightleftarrows$.

> **Exemple.** Acide éthanoïque à $c = 1{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$, $\mathrm{pH} = 3{,}4$. Avec l'eau : $x_{\max} = cV$ et $x_f = [\mathrm{H_3O^+}]_f V$, donc $\tau = \dfrac{10^{-3{,}4}}{1{,}0 \times 10^{-2}} \approx 0{,}04$ : seulement $4\ \%$ de l'acide a réagi.

## 2. Quotient de réaction et constante d'équilibre

Pour la réaction $a\,A + b\,B = c\,C + d\,D$ entre espèces dissoutes (le solvant et les solides n'apparaissent pas), avec $c^\circ = 1\ \mathrm{mol\cdot L^{-1}}$ :

$$Q_r = \frac{\left(\dfrac{[C]}{c^\circ}\right)^c \left(\dfrac{[D]}{c^\circ}\right)^d}{\left(\dfrac{[A]}{c^\circ}\right)^a \left(\dfrac{[B]}{c^\circ}\right)^b}$$

$Q_r$ est **sans dimension**. À l'état d'équilibre, $Q_{r,\text{éq}} = K(T)$, la **constante d'équilibre**, qui ne dépend que de la **température** (pas de la composition initiale).

## 3. Critère d'évolution spontanée

On compare $Q_{r,i}$ (état initial) à $K$ :

- $Q_{r,i} < K$ : évolution dans le **sens direct** ($\rightarrow$) ;
- $Q_{r,i} > K$ : évolution dans le **sens inverse** ($\leftarrow$) ;
- $Q_{r,i} = K$ : le système est à l'**équilibre**, pas d'évolution.

Si $K > 10^4$, la transformation est en général **totale** : un réactif disparaît avant que $Q_r$ n'atteigne $K$.

> **Exemple.** $\mathrm{Ag^+ + Fe^{2+} = Ag(s) + Fe^{3+}}$, $K = 3{,}2$. Avec $[\mathrm{Ag^+}]_i = [\mathrm{Fe^{2+}}]_i = 0{,}10$ et $[\mathrm{Fe^{3+}}]_i = 0{,}050\ \mathrm{mol\cdot L^{-1}}$ : $Q_{r,i} = \dfrac{0{,}050}{0{,}10 \times 0{,}10} = 5{,}0 > K$. Le système évolue dans le sens inverse.

## 4. Les piles

Un transfert d'électrons spontané peut se faire **par contact** (un métal plongé dans une solution) ou **par un circuit extérieur** : c'est une **pile**.

**Constitution** : deux **demi-piles** (chacune un couple $\mathrm{Ox/Red}$, souvent un métal dans une solution de ses ions) reliées par un **pont salin** ou une membrane, qui assure la circulation des ions et la neutralité électrique des solutions. On **sépare** les réactifs pour forcer les électrons à passer par le circuit extérieur.

**Fonctionnement** (sens prévu par le critère d'évolution) :

- à l'**anode**, **oxydation** : électrode qui fournit des électrons, **pôle $-$** ;
- à la **cathode**, **réduction** : électrode qui reçoit des électrons, **pôle $+$** ;
- les électrons circulent dans les fils de l'anode vers la cathode ; le courant en sens inverse.

La **tension à vide** se mesure au voltmètre (borne COM sur le pôle $-$ pour lire une valeur positive). La pile s'**use** : $Q_r$ tend vers $K$ ; quand $Q_r = K$, la pile est usée.

> **Exemple : pile Daniell.** $\mathrm{Zn(s) + Cu^{2+} \longrightarrow Zn^{2+} + Cu(s)}$. Anode en zinc ($\mathrm{Zn = Zn^{2+} + 2e^-}$), cathode en cuivre ($\mathrm{Cu^{2+} + 2e^- = Cu}$).

## 5. Capacité électrique d'une pile

La **capacité** $Q_{\max}$ est la charge maximale que la pile peut débiter. Si $n(e^-)_{\max}$ est la quantité d'électrons échangés quand le réactif limitant est épuisé :

$$Q_{\max} = n(e^-)_{\max} \times F \qquad F = N_A\,e \approx 96\,500\ \mathrm{C\cdot mol^{-1}}$$

Et pour un courant constant : $Q = I \times \Delta t$ ; $1\ \mathrm{A\cdot h} = 3600\ \mathrm{C}$.

## 6. Oxydants et réducteurs usuels

- **Oxydants** : eau de Javel (ion hypochlorite $\mathrm{ClO^-}$), dioxygène $\mathrm{O_2}$, dichlore $\mathrm{Cl_2}$.
- **Réducteurs** : acide ascorbique (vitamine C), dihydrogène $\mathrm{H_2}$, métaux.
- Les **métaux du bloc s** (Na, K, Mg, Ca…) sont de bons réducteurs : ils ont 1 ou 2 électrons de valence qu'ils perdent facilement pour acquérir la configuration du gaz noble précédent.

# Exercices

### Exercice 1 · ★☆☆☆☆

Écrire l'expression du quotient de réaction pour :

- a) $\mathrm{CH_3COOH(aq) + H_2O(l) = CH_3COO^-(aq) + H_3O^+(aq)}$
- b) $\mathrm{Cu^{2+}(aq) + Zn(s) = Cu(s) + Zn^{2+}(aq)}$

<details><summary>Corrigé</summary>

a) $Q_r = \dfrac{[\mathrm{CH_3COO^-}]\,[\mathrm{H_3O^+}]}{[\mathrm{CH_3COOH}]\,c^\circ}$ (l'eau, solvant, n'apparaît pas).

b) $Q_r = \dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}$ (les solides n'apparaissent pas).

</details>

### Exercice 2 · ★★☆☆☆

Pour $\mathrm{Ag^+ + Fe^{2+} = Ag(s) + Fe^{3+}}$, $K = 3{,}2$. Prévoir le sens d'évolution pour $[\mathrm{Ag^+}]_i = 0{,}20$, $[\mathrm{Fe^{2+}}]_i = 0{,}10$, $[\mathrm{Fe^{3+}}]_i = 0{,}020\ \mathrm{mol\cdot L^{-1}}$.

<details><summary>Corrigé</summary>

$Q_{r,i} = \dfrac{0{,}020}{0{,}20 \times 0{,}10} = 1{,}0 < K$ : évolution dans le sens direct (dépôt d'argent).

</details>

### Exercice 3 · ★★☆☆☆

Une solution d'acide méthanoïque à $c = 1{,}0 \times 10^{-1}\ \mathrm{mol\cdot L^{-1}}$ a un pH de $2{,}4$. Calculer le taux d'avancement final de la réaction de l'acide avec l'eau. Conclure.

<details><summary>Corrigé</summary>

$\tau = \dfrac{[\mathrm{H_3O^+}]_f}{c} = \dfrac{10^{-2{,}4}}{0{,}10} \approx 0{,}040$. Transformation non totale (4 %).

</details>

### Exercice 4 · ★★★☆☆

Pile Daniell : lame de zinc dans $\mathrm{Zn^{2+}}$, lame de cuivre dans $\mathrm{Cu^{2+}}$, pont salin au nitrate de potassium.

1. Indiquer les pôles, écrire les réactions aux électrodes et l'équation de fonctionnement.
2. Préciser le sens de déplacement des électrons, du courant et des ions du pont salin.

<details><summary>Corrigé</summary>

1. Zinc : anode, pôle $-$ : $\mathrm{Zn = Zn^{2+} + 2e^-}$. Cuivre : cathode, pôle $+$ : $\mathrm{Cu^{2+} + 2e^- = Cu}$. Bilan : $\mathrm{Zn + Cu^{2+} \longrightarrow Zn^{2+} + Cu}$.

2. Électrons : du zinc vers le cuivre dans les fils ; courant du cuivre vers le zinc. Dans le pont : $\mathrm{K^+}$ vers la demi-pile au cuivre (où $\mathrm{Cu^{2+}}$ disparaît), $\mathrm{NO_3^-}$ vers la demi-pile au zinc (où $\mathrm{Zn^{2+}}$ apparaît).

</details>

### Exercice 5 · ★★★☆☆

Dans une pile Daniell, la lame de zinc a une masse de $1{,}0\ \mathrm{g}$ et les ions $\mathrm{Cu^{2+}}$ sont en excès. Données : $M(\mathrm{Zn}) = 65{,}4\ \mathrm{g\cdot mol^{-1}}$, $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$.

1. Calculer la capacité de la pile en coulombs puis en $\mathrm{mA\cdot h}$.
2. Combien de temps peut-elle débiter un courant de $0{,}10\ \mathrm{A}$ ?

<details><summary>Corrigé</summary>

1. $n(\mathrm{Zn}) = \dfrac{1{,}0}{65{,}4} \approx 1{,}53 \times 10^{-2}\ \mathrm{mol}$ ; $n(e^-) = 2\,n(\mathrm{Zn}) \approx 3{,}06 \times 10^{-2}\ \mathrm{mol}$.
$Q_{\max} = n(e^-) F \approx 2{,}95 \times 10^3\ \mathrm{C}$, soit $\dfrac{2950}{3{,}6} \approx 820\ \mathrm{mA\cdot h}$.

2. $\Delta t = \dfrac{Q_{\max}}{I} \approx 2{,}95 \times 10^4\ \mathrm{s} \approx 8{,}2\ \mathrm{h}$.

</details>

### Exercice 6 · ★★★★☆

Montrer que $Q_{r,\text{éq}}$ ne dépend pas de l'état initial : pour l'acide éthanoïque, on mesure à $25\ \mathrm{°C}$ $\mathrm{pH} = 3{,}4$ pour $c = 1{,}0 \times 10^{-2}$ et $\mathrm{pH} = 3{,}9$ pour $c = 1{,}0 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$. Calculer $Q_{r,\text{éq}}$ dans les deux cas.

<details><summary>Corrigé</summary>

$[\mathrm{CH_3COO^-}] = [\mathrm{H_3O^+}] = h$ et $[\mathrm{CH_3COOH}] = c - h$, donc $Q_{r,\text{éq}} = \dfrac{h^2}{c - h}$.
Cas 1 : $h = 10^{-3{,}4} \approx 3{,}98 \times 10^{-4}$ : $Q \approx \dfrac{1{,}58 \times 10^{-7}}{9{,}60 \times 10^{-3}} \approx 1{,}6 \times 10^{-5}$.
Cas 2 : $h = 10^{-3{,}9} \approx 1{,}26 \times 10^{-4}$ : $Q \approx \dfrac{1{,}58 \times 10^{-8}}{8{,}74 \times 10^{-4}} \approx 1{,}8 \times 10^{-5}$.
Les deux valeurs sont voisines (aux arrondis du pH près) : c'est la constante $K \approx 1{,}6 \times 10^{-5}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Définition du taux d'avancement final <details><summary>Réponse</summary>$\tau = x_f / x_{\max}$</details>
2. $Q_{r,i} < K$ : sens d'évolution <details><summary>Réponse</summary>Sens direct</details>
3. De quoi dépend $K$ ? <details><summary>Réponse</summary>Seulement de la température</details>
4. Les solides et le solvant dans $Q_r$ <details><summary>Réponse</summary>N'apparaissent pas</details>
5. Réaction à l'anode <details><summary>Réponse</summary>Oxydation</details>
6. Polarité de la cathode d'une pile <details><summary>Réponse</summary>Pôle $+$</details>
7. Rôle du pont salin <details><summary>Réponse</summary>Fermer le circuit et assurer la neutralité des solutions</details>
8. Valeur de la constante de Faraday <details><summary>Réponse</summary>$F \approx 96\,500\ \mathrm{C\cdot mol^{-1}}$</details>
9. Relation charge-intensité-durée <details><summary>Réponse</summary>$Q = I\,\Delta t$</details>
10. Quand une pile est-elle usée ? <details><summary>Réponse</summary>Quand $Q_r = K$ (réactif limitant épuisé)</details>
11. Deux oxydants usuels <details><summary>Réponse</summary>Eau de Javel, dioxygène, dichlore…</details>
12. $1\ \mathrm{A\cdot h}$ en coulombs <details><summary>Réponse</summary>$3600\ \mathrm{C}$</details>

# Fiches méthodes

## Prévoir le sens d'évolution spontanée

1. Écrire l'équation et l'expression de $Q_r$ (sans solvant ni solides).
2. Calculer $Q_{r,i}$ avec les concentrations **initiales**, juste après le mélange (attention à la dilution).
3. Comparer à $K$ : $Q_{r,i} < K$ sens direct ; $Q_{r,i} > K$ sens inverse ; égalité, équilibre.

## Schématiser et exploiter une pile

1. Repérer le sens spontané (critère d'évolution ou donnée : quel métal est consommé).
2. Électrode où il y a **oxydation** : anode, pôle $-$ ; **réduction** : cathode, pôle $+$.
3. Électrons de l'anode vers la cathode par les fils ; courant en sens inverse ; cations du pont vers la cathode.
4. Capacité : réactif limitant $\to$ $n(e^-)_{\max}$ (coefficient des électrons dans la demi-équation) $\to$ $Q = n(e^-)F$.
