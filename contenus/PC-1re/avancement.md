# Cours

## 1. Évolution des quantités de matière

Au cours d'une transformation chimique, les quantités de matière des **réactifs diminuent** et celles des **produits augmentent**, dans des proportions fixées par les **coefficients stœchiométriques** de l'équation. Les **espèces spectatrices** (présentes mais non transformées) gardent une quantité constante.

Le système passe d'un **état initial** (avant la transformation) à un **état final** (quand plus rien n'évolue).

> **Exemple.** Pour $\mathrm{CH_4 + 2\,O_2 \longrightarrow CO_2 + 2\,H_2O}$ : quand $1$ mol de méthane disparaît, $2$ mol de dioxygène disparaissent, $1$ mol de $\mathrm{CO_2}$ et $2$ mol d'eau apparaissent.

## 2. Avancement et tableau d'avancement

L'**avancement** $x$ (en $\mathrm{mol}$) mesure la progression de la réaction : pour $a\,A + b\,B \longrightarrow c\,C + d\,D$, quand la réaction a avancé de $x$, il a disparu $a\,x$ de A et $b\,x$ de B, et il est apparu $c\,x$ de C et $d\,x$ de D.

Le **tableau d'avancement** décrit les quantités de matière à chaque étape :

| État | Avancement | $n(A)$ | $n(B)$ | $n(C)$ | $n(D)$ |
|---|---|---|---|---|---|
| initial | $0$ | $n_A$ | $n_B$ | $0$ | $0$ |
| en cours | $x$ | $n_A - a\,x$ | $n_B - b\,x$ | $c\,x$ | $d\,x$ |
| final | $x_f$ | $n_A - a\,x_f$ | $n_B - b\,x_f$ | $c\,x_f$ | $d\,x_f$ |

Les quantités de matière initiales se calculent avec les relations du chapitre précédent ($n = m/M$, $n = c\,V$, $n = V/V_m$…).

## 3. Avancement maximal et réactif limitant

L'**avancement maximal** $x_{\max}$ est la valeur de $x$ pour laquelle un réactif est entièrement consommé : c'est le **réactif limitant**. On le trouve en résolvant les équations du premier degré :

$$n_A - a\,x = 0 \;\Rightarrow\; x = \frac{n_A}{a} \qquad n_B - b\,x = 0 \;\Rightarrow\; x = \frac{n_B}{b}$$

$x_{\max}$ est la **plus petite** de ces valeurs ; le réactif correspondant est limitant, l'autre est **en excès**.

> **Exemple.** $0{,}30\ \mathrm{mol}$ de méthane et $0{,}50\ \mathrm{mol}$ de dioxygène : $\dfrac{0{,}30}{1} = 0{,}30$ et $\dfrac{0{,}50}{2} = 0{,}25$. Donc $x_{\max} = 0{,}25\ \mathrm{mol}$, le dioxygène est limitant. État final (transformation totale) : $n(\mathrm{CH_4}) = 0{,}05\ \mathrm{mol}$, $n(\mathrm{O_2}) = 0$, $n(\mathrm{CO_2}) = 0{,}25\ \mathrm{mol}$, $n(\mathrm{H_2O}) = 0{,}50\ \mathrm{mol}$.

## 4. Transformations totales et non totales

L'**avancement final** $x_f$ se détermine à partir de l'état final **observé** (mesure d'une quantité de produit formé ou de réactif restant).

- Si $x_f = x_{\max}$ : la transformation est **totale** (le réactif limitant a entièrement disparu).
- Si $x_f < x_{\max}$ : la transformation est **non totale** ; tous les réactifs restent présents dans l'état final, avec les produits.

> **Exemple.** On mélange $1{,}0\ \mathrm{mol}$ d'acide éthanoïque et $1{,}0\ \mathrm{mol}$ d'éthanol : $\mathrm{CH_3COOH + C_2H_5OH \longrightarrow CH_3COOC_2H_5 + H_2O}$. Dans l'état final, on mesure $0{,}67\ \mathrm{mol}$ d'ester. Donc $x_f = 0{,}67\ \mathrm{mol} < x_{\max} = 1{,}0\ \mathrm{mol}$ : transformation non totale, il reste $0{,}33\ \mathrm{mol}$ de chaque réactif.

## 5. Mélange stœchiométrique

Les réactifs sont introduits dans les **proportions stœchiométriques** si :

$$\frac{n_A}{a} = \frac{n_B}{b}$$

Alors, pour une transformation totale, **tous les réactifs sont entièrement consommés** : il n'y a pas de réactif en excès dans l'état final.

> **Exemple.** Pour la combustion du méthane, $0{,}25\ \mathrm{mol}$ de $\mathrm{CH_4}$ et $0{,}50\ \mathrm{mol}$ de $\mathrm{O_2}$ forment un mélange stœchiométrique : $\dfrac{0{,}25}{1} = \dfrac{0{,}50}{2}$.

## 6. Déterminer l'état final avec Python

Pour une transformation **totale** $a\,A + b\,B \longrightarrow c\,C + d\,D$, un programme peut calculer $x_{\max}$, identifier le réactif limitant et afficher l'état final.

```python
a, b, c, d = 1, 2, 1, 2          # coefficients stœchiométriques
nA, nB = 0.30, 0.50              # quantités initiales des réactifs (mol)
nC, nD = 0.0, 0.0                # quantités initiales des produits (mol)

xmax = min(nA / a, nB / b)       # avancement maximal
if nA / a < nB / b:
    print("Réactif limitant : A")
elif nA / a > nB / b:
    print("Réactif limitant : B")
else:
    print("Mélange stœchiométrique")

print("xmax =", round(xmax, 4), "mol")
print("A :", round(nA - a * xmax, 4), "mol")
print("B :", round(nB - b * xmax, 4), "mol")
print("C :", round(nC + c * xmax, 4), "mol")
print("D :", round(nD + d * xmax, 4), "mol")
```

Avec les données de la combustion du méthane, il affiche : réactif limitant B, $x_{\max} = 0{,}25$, puis $0{,}05$ ; $0{,}0$ ; $0{,}25$ ; $0{,}5$. La fonction `round` évite l'affichage d'erreurs d'arrondi comme `0.04999999999999999`.

# Exercices

### Exercice 1 · ★☆☆☆☆

On introduit $2{,}0 \times 10^{-2}\ \mathrm{mol}$ de fer et $1{,}0 \times 10^{-2}\ \mathrm{mol}$ d'ions cuivre $\mathrm{Cu^{2+}}$. Réaction totale : $\mathrm{Fe + Cu^{2+} \longrightarrow Fe^{2+} + Cu}$. Établir le tableau d'avancement et l'état final.

<details><summary>Corrigé</summary>

| État | Avancement | $n(\mathrm{Fe})$ | $n(\mathrm{Cu^{2+}})$ | $n(\mathrm{Fe^{2+}})$ | $n(\mathrm{Cu})$ |
|---|---|---|---|---|---|
| initial | $0$ | $2{,}0 \times 10^{-2}$ | $1{,}0 \times 10^{-2}$ | $0$ | $0$ |
| en cours | $x$ | $2{,}0 \times 10^{-2} - x$ | $1{,}0 \times 10^{-2} - x$ | $x$ | $x$ |
| final | $x_{\max}$ | $1{,}0 \times 10^{-2}$ | $0$ | $1{,}0 \times 10^{-2}$ | $1{,}0 \times 10^{-2}$ |

$x_{\max} = \min(2{,}0 \times 10^{-2} ; 1{,}0 \times 10^{-2}) = 1{,}0 \times 10^{-2}\ \mathrm{mol}$ : les ions cuivre sont limitants, il reste du fer.

</details>

### Exercice 2 · ★★☆☆☆

On brûle $11{,}0\ \mathrm{g}$ de propane $\mathrm{C_3H_8}$ ($M = 44{,}0\ \mathrm{g\cdot mol^{-1}}$) dans $12{,}0\ \mathrm{L}$ de dioxygène ($V_m = 24{,}0\ \mathrm{L\cdot mol^{-1}}$). Réaction totale : $\mathrm{C_3H_8 + 5\,O_2 \longrightarrow 3\,CO_2 + 4\,H_2O}$.

1. Calculer les quantités initiales des réactifs.
2. Déterminer $x_{\max}$ et le réactif limitant.
3. Donner l'état final et le volume de dioxyde de carbone formé.

<details><summary>Corrigé</summary>

1. $n(\mathrm{C_3H_8}) = \dfrac{11{,}0}{44{,}0} = 0{,}250\ \mathrm{mol}$ ; $n(\mathrm{O_2}) = \dfrac{12{,}0}{24{,}0} = 0{,}500\ \mathrm{mol}$.

2. $0{,}250 - x = 0$ donne $x = 0{,}250$ ; $0{,}500 - 5x = 0$ donne $x = 0{,}100$. Donc $x_{\max} = 0{,}100\ \mathrm{mol}$ : le dioxygène est limitant.

3. $n(\mathrm{C_3H_8}) = 0{,}150\ \mathrm{mol}$ ; $n(\mathrm{O_2}) = 0$ ; $n(\mathrm{CO_2}) = 0{,}300\ \mathrm{mol}$ ; $n(\mathrm{H_2O}) = 0{,}400\ \mathrm{mol}$. $V(\mathrm{CO_2}) = 0{,}300 \times 24{,}0 = 7{,}20\ \mathrm{L}$.

</details>

### Exercice 3 · ★★☆☆☆

Quelle masse de fer ($M = 55{,}8\ \mathrm{g\cdot mol^{-1}}$) faut-il introduire dans $50{,}0\ \mathrm{mL}$ de solution d'ions $\mathrm{Cu^{2+}}$ à $0{,}200\ \mathrm{mol\cdot L^{-1}}$ pour réaliser un mélange stœchiométrique (réaction $\mathrm{Fe + Cu^{2+} \longrightarrow Fe^{2+} + Cu}$) ?

<details><summary>Corrigé</summary>

$n(\mathrm{Cu^{2+}}) = c\,V = 0{,}200 \times 0{,}0500 = 1{,}00 \times 10^{-2}\ \mathrm{mol}$. Coefficients 1 et 1 : il faut $n(\mathrm{Fe}) = 1{,}00 \times 10^{-2}\ \mathrm{mol}$, soit $m = 1{,}00 \times 10^{-2} \times 55{,}8 \approx 0{,}558\ \mathrm{g}$.

</details>

### Exercice 4 · ★★★☆☆

On chauffe $0{,}50\ \mathrm{mol}$ d'acide éthanoïque et $0{,}50\ \mathrm{mol}$ d'éthanol. Équation : $\mathrm{CH_3COOH + C_2H_5OH \longrightarrow CH_3COOC_2H_5 + H_2O}$. Dans l'état final, on dose $0{,}17\ \mathrm{mol}$ d'acide restant.

1. Calculer $x_{\max}$.
2. Déterminer $x_f$. La transformation est-elle totale ?
3. Donner la composition de l'état final.

<details><summary>Corrigé</summary>

1. Mélange stœchiométrique : $x_{\max} = 0{,}50\ \mathrm{mol}$.

2. $n(\text{acide})_f = 0{,}50 - x_f = 0{,}17$, donc $x_f = 0{,}33\ \mathrm{mol}$. Comme $x_f < x_{\max}$, la transformation est **non totale**.

3. Acide : $0{,}17\ \mathrm{mol}$ ; éthanol : $0{,}17\ \mathrm{mol}$ ; ester : $0{,}33\ \mathrm{mol}$ ; eau : $0{,}33\ \mathrm{mol}$.

</details>

### Exercice 5 · ★★★☆☆

On utilise le programme Python du cours pour la combustion du propane de l'exercice 2.

1. Quelles lignes faut-il modifier, et comment ?
2. Qu'affiche alors le programme ?
3. Que se passerait-il si la transformation n'était pas totale ?

<details><summary>Corrigé</summary>

1. `a, b, c, d = 1, 5, 3, 4` et `nA, nB = 0.250, 0.500`.

2. Il affiche « Réactif limitant : B », puis `xmax = 0.1`, `A : 0.15`, `B : 0.0`, `C : 0.3`, `D : 0.4` (en mol), ce qui est conforme à l'exercice 2.

3. Le programme suppose $x_f = x_{\max}$ : pour une transformation non totale, il faudrait remplacer `xmax` par l'avancement final mesuré.

</details>

### Exercice 6 · ★★★★☆

Pour détartrer, on verse $30{,}0\ \mathrm{mL}$ d'acide chlorhydrique à $0{,}50\ \mathrm{mol\cdot L^{-1}}$ (concentration en ions $\mathrm{H^+}$) sur $1{,}00\ \mathrm{g}$ de calcaire $\mathrm{CaCO_3}$ ($M = 100{,}1\ \mathrm{g\cdot mol^{-1}}$). Équation : $\mathrm{CaCO_3 + 2\,H^+ \longrightarrow Ca^{2+} + CO_2 + H_2O}$. Donnée : $V_m = 24{,}0\ \mathrm{L\cdot mol^{-1}}$.

1. Déterminer $x_{\max}$ et le réactif limitant.
2. Quelle masse de calcaire reste-t-il si la transformation est totale ?
3. On recueille $180\ \mathrm{mL}$ de dioxyde de carbone. La transformation est-elle totale ?

<details><summary>Corrigé</summary>

1. $n(\mathrm{CaCO_3}) = \dfrac{1{,}00}{100{,}1} \approx 9{,}99 \times 10^{-3}\ \mathrm{mol}$ ; $n(\mathrm{H^+}) = 0{,}50 \times 0{,}0300 = 1{,}5 \times 10^{-2}\ \mathrm{mol}$.
$\dfrac{9{,}99 \times 10^{-3}}{1} > \dfrac{1{,}5 \times 10^{-2}}{2} = 7{,}5 \times 10^{-3}$ : $x_{\max} = 7{,}5 \times 10^{-3}\ \mathrm{mol}$, l'acide est limitant.

2. $n(\mathrm{CaCO_3})_f = 9{,}99 \times 10^{-3} - 7{,}5 \times 10^{-3} \approx 2{,}5 \times 10^{-3}\ \mathrm{mol}$, soit $m \approx 0{,}25\ \mathrm{g}$.

3. $n(\mathrm{CO_2}) = \dfrac{0{,}180}{24{,}0} = 7{,}5 \times 10^{-3}\ \mathrm{mol} = x_f$. Comme $x_f = x_{\max}$, la transformation est totale.

</details>

### Exercice 7 · ★★★★★

La réaction aluminothermique, utilisée pour souder des rails, est totale : $\mathrm{2\,Al + Fe_2O_3 \longrightarrow Al_2O_3 + 2\,Fe}$. Données : $M(\mathrm{Al}) = 27{,}0$ ; $M(\mathrm{Fe_2O_3}) = 159{,}6$ ; $M(\mathrm{Fe}) = 55{,}8\ \mathrm{g\cdot mol^{-1}}$.

On prépare $100\ \mathrm{g}$ d'un mélange d'aluminium et d'oxyde de fer.

1. Écrire la condition pour que le mélange soit stœchiométrique, en fonction des masses $m_{\mathrm{Al}}$ et $m_{\mathrm{ox}}$.
2. En déduire les masses à mélanger (équation du premier degré).
3. Quelle masse de fer obtient-on ?

<details><summary>Corrigé</summary>

1. $\dfrac{n(\mathrm{Al})}{2} = \dfrac{n(\mathrm{Fe_2O_3})}{1}$, soit $\dfrac{m_{\mathrm{Al}}}{2 \times 27{,}0} = \dfrac{m_{\mathrm{ox}}}{159{,}6}$, donc $m_{\mathrm{Al}} = \dfrac{54{,}0}{159{,}6}\,m_{\mathrm{ox}} \approx 0{,}338\,m_{\mathrm{ox}}$.

2. $m_{\mathrm{Al}} + m_{\mathrm{ox}} = 100$ donne $1{,}338\,m_{\mathrm{ox}} = 100$, d'où $m_{\mathrm{ox}} \approx 74{,}7\ \mathrm{g}$ et $m_{\mathrm{Al}} \approx 25{,}3\ \mathrm{g}$.

3. $x_{\max} = n(\mathrm{Fe_2O_3}) = \dfrac{74{,}7}{159{,}6} \approx 0{,}468\ \mathrm{mol}$ ; $n(\mathrm{Fe}) = 2\,x_{\max} \approx 0{,}936\ \mathrm{mol}$, soit $m(\mathrm{Fe}) \approx 52{,}2\ \mathrm{g}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de l'avancement <details><summary>Réponse</summary>La mole ($\mathrm{mol}$)</details>
2. Quantité de A en cours de réaction pour $a\,A + \ldots$ <details><summary>Réponse</summary>$n_A - a\,x$</details>
3. Définition du réactif limitant <details><summary>Réponse</summary>Réactif entièrement consommé en premier, qui fixe $x_{\max}$</details>
4. $\mathrm{2\,H_2 + O_2 \longrightarrow 2\,H_2O}$ avec $2\ \mathrm{mol}$ de $\mathrm{H_2}$ et $2\ \mathrm{mol}$ de $\mathrm{O_2}$ : $x_{\max}$ ? <details><summary>Réponse</summary>$1\ \mathrm{mol}$ ($\mathrm{H_2}$ limitant)</details>
5. Dans l'exemple précédent, $n(\mathrm{O_2})$ final <details><summary>Réponse</summary>$1\ \mathrm{mol}$</details>
6. Condition de mélange stœchiométrique <details><summary>Réponse</summary>$\dfrac{n_A}{a} = \dfrac{n_B}{b}$</details>
7. Transformation totale si… <details><summary>Réponse</summary>$x_f = x_{\max}$</details>
8. Transformation non totale si… <details><summary>Réponse</summary>$x_f < x_{\max}$</details>
9. Dans l'état final d'une transformation non totale, reste-t-il les deux réactifs ? <details><summary>Réponse</summary>Oui</details>
10. Que devient une espèce spectatrice ? <details><summary>Réponse</summary>Sa quantité reste constante</details>
11. $\mathrm{N_2 + 3\,H_2 \longrightarrow 2\,NH_3}$, $1\ \mathrm{mol}$ de $\mathrm{N_2}$ et $3\ \mathrm{mol}$ de $\mathrm{H_2}$ <details><summary>Réponse</summary>Mélange stœchiométrique, $x_{\max} = 1\ \mathrm{mol}$</details>
12. Instruction Python donnant la plus petite de deux valeurs <details><summary>Réponse</summary>`min(u, v)`</details>

# Fiches méthodes

## Construire un tableau d'avancement

1. Écrire l'équation **ajustée** de la réaction.
2. Calculer les quantités de matière initiales de tous les réactifs (et produits éventuels).
3. Ligne « en cours » : retrancher $a\,x$ aux réactifs, ajouter $c\,x$ aux produits.
4. Ligne « final » : remplacer $x$ par $x_f$ (égal à $x_{\max}$ si la transformation est totale).

**Exemple d'application.** $\mathrm{2\,Al + 3\,S \longrightarrow Al_2S_3}$, avec $0{,}20\ \mathrm{mol}$ d'Al et $0{,}20\ \mathrm{mol}$ de S : en cours, $n(\mathrm{Al}) = 0{,}20 - 2x$, $n(\mathrm{S}) = 0{,}20 - 3x$, $n(\mathrm{Al_2S_3}) = x$.

## Déterminer le réactif limitant et l'état final

1. Pour chaque réactif, résoudre $n_i - a_i\,x = 0$.
2. $x_{\max}$ est la **plus petite** solution ; le réactif correspondant est limitant.
3. Si toutes les solutions sont égales : mélange stœchiométrique.
4. Reporter $x_{\max}$ dans la ligne finale et calculer chaque quantité (aucune ne doit être négative).

**Exemple d'application.** Suite : $x = 0{,}10$ pour Al et $x \approx 0{,}067$ pour S, donc $x_{\max} \approx 0{,}067\ \mathrm{mol}$, S limitant ; il reste $n(\mathrm{Al}) \approx 0{,}067\ \mathrm{mol}$ et il se forme $0{,}067\ \mathrm{mol}$ de $\mathrm{Al_2S_3}$.

## Savoir si une transformation est totale

1. Calculer $x_{\max}$ à partir de l'état initial.
2. Exploiter une mesure de l'état final (quantité d'un produit formé, d'un réactif restant, volume de gaz…) pour calculer $x_f$ via la ligne finale du tableau.
3. Comparer : $x_f = x_{\max}$ (totale) ou $x_f < x_{\max}$ (non totale).

**Exemple d'application.** $x_{\max} = 0{,}20\ \mathrm{mol}$ et on mesure $0{,}12\ \mathrm{mol}$ d'un produit de coefficient 1 : $x_f = 0{,}12\ \mathrm{mol} < x_{\max}$, transformation non totale.
