# Cours

## 1. Intensité, tension et mesures

L'**intensité** $I$ du courant électrique (en **ampères**, $\mathrm{A}$) mesure le débit de charges électriques à travers une section du circuit. Elle se mesure avec un **ampèremètre** branché **en série** : on ouvre le circuit pour l'y insérer, le courant doit entrer par la borne $\mathrm{mA}$ (ou $\mathrm{A}$) et sortir par la borne $\mathrm{COM}$.

La **tension** $U_{AB}$ entre deux points $A$ et $B$ (en **volts**, $\mathrm{V}$) se mesure avec un **voltmètre** branché **en dérivation** aux bornes du dipôle : borne $\mathrm{V}$ reliée à $A$, borne $\mathrm{COM}$ reliée à $B$. On la représente par une flèche allant de $B$ vers $A$. On a $U_{BA} = -U_{AB}$.

Un multimètre s'utilise en commençant par le **plus grand calibre**, puis en descendant pour gagner en précision. Le signe affiché renseigne sur le sens du courant ou sur la polarité.

> **Exemple.** Un multimètre en position $\mathrm{mA}$, branché en série avec une lampe, affiche $-120$ : l'intensité vaut $120\ \mathrm{mA} = 0{,}120\ \mathrm{A}$, et le signe $-$ indique que le courant entre par la borne $\mathrm{COM}$ (il suffit d'inverser les fils).

## 2. Loi des nœuds

Un **nœud** est un point du circuit relié à au moins trois fils. Une **branche** est une portion de circuit entre deux nœuds, parcourue par une même intensité.

**Loi des nœuds** : la somme des intensités des courants qui **arrivent** à un nœud est égale à la somme des intensités des courants qui en **repartent**.

$$\sum I_{\text{entrantes}} = \sum I_{\text{sortantes}}$$

Dans un circuit **série** (une seule boucle), l'intensité est la même en tout point.

> **Exemple.** Un courant de $0{,}50\ \mathrm{A}$ arrive à un nœud d'où partent deux branches. Si l'une est parcourue par $0{,}20\ \mathrm{A}$, l'autre l'est par $0{,}50 - 0{,}20 = 0{,}30\ \mathrm{A}$.

## 3. Loi des mailles

Une **maille** est un chemin fermé du circuit, parcouru dans un sens choisi, qui ne passe qu'une fois par chaque point.

**Loi des mailles** : la somme algébrique des tensions le long d'une maille est **nulle**. On compte positivement les tensions dont la flèche est dans le sens de parcours, négativement les autres.

Conséquences pratiques :

- pour des dipôles en **série** alimentés par un générateur, la tension du générateur est égale à la **somme** des tensions aux bornes des récepteurs : $U_G = U_1 + U_2 + \ldots$ ;
- des dipôles branchés **en dérivation** entre deux mêmes points ont la **même tension** à leurs bornes.

> **Exemple.** Un générateur de $6{,}0\ \mathrm{V}$ alimente une lampe et une résistance en série. La tension aux bornes de la lampe vaut $3{,}8\ \mathrm{V}$ : celle aux bornes de la résistance vaut $6{,}0 - 3{,}8 = 2{,}2\ \mathrm{V}$.

## 4. Caractéristique d'un dipôle et point de fonctionnement

La **caractéristique** d'un dipôle est la courbe représentant la tension à ses bornes en fonction de l'intensité qui le traverse, $U = f(I)$ (ou l'intensité en fonction de la tension, $I = g(U)$). On l'obtient en mesurant plusieurs couples $(I\ ;\ U)$.

- Pour une **résistance**, c'est une droite passant par l'origine.
- Une lampe, une diode ont une caractéristique **non linéaire**.
- Une pile réelle a souvent une caractéristique modélisée par $U = E - r\,I$ ($E$ : tension à vide, $r$ : résistance interne).

Lorsqu'un générateur alimente un récepteur, le circuit fonctionne au **point de fonctionnement** : le couple $(I\ ;\ U)$ commun aux deux dipôles, situé à l'**intersection** de leurs caractéristiques.

> **Exemple.** Une pile de caractéristique $U = 4{,}5 - 1{,}5\,I$ alimente une résistance $R = 7{,}5\ \Omega$ ($U = 7{,}5\,I$). Au point de fonctionnement : $7{,}5\,I = 4{,}5 - 1{,}5\,I$, donc $I = \dfrac{4{,}5}{9{,}0} = 0{,}50\ \mathrm{A}$ et $U = 7{,}5 \times 0{,}50 \approx 3{,}8\ \mathrm{V}$.

## 5. Loi d'Ohm

Un **conducteur ohmique** (ou résistance) est un dipôle dont la tension est **proportionnelle** à l'intensité qui le traverse :

$$U = R \times I$$

avec $U$ en $\mathrm{V}$, $I$ en $\mathrm{A}$ et $R$ la **résistance** en **ohms** ($\Omega$). La caractéristique est une droite passant par l'origine, de coefficient directeur $R$.

On vérifie une situation de **proportionnalité** en calculant le quotient $\dfrac{U}{I}$ pour chaque mesure : s'il est constant (aux incertitudes près), le dipôle est ohmique. D'autres systèmes ont un comportement **de type ohmique** dans un certain domaine (fil métallique, corps humain sous faible tension).

> **Exemple.** Une résistance de $220\ \Omega$ est traversée par un courant de $15\ \mathrm{mA}$ : $U = 220 \times 15 \times 10^{-3} = 3{,}3\ \mathrm{V}$.

## 6. Modéliser une caractéristique avec Python

On représente le **nuage de points** des mesures, puis on cherche la droite qui s'en approche le plus (**régression linéaire**) avec la fonction `polyfit` de `numpy`.

```python
import numpy as np
import matplotlib.pyplot as plt

I = np.array([0, 6.8, 13.5, 20.4, 27.1, 34.0]) * 1e-3   # intensités (A)
U = np.array([0, 1.0, 2.0, 3.0, 4.0, 5.0])              # tensions (V)

a, b = np.polyfit(I, U, 1)          # modèle U = a*I + b
print("a =", round(a), "ohm ; b =", round(b, 3), "V")

plt.plot(I, U, "+", label="mesures")
plt.plot(I, a * I + b, label="modèle linéaire")
plt.xlabel("I (A)")
plt.ylabel("U (V)")
plt.legend()
plt.show()
```

Le programme affiche $a \approx 147\ \Omega$ et $b \approx 0{,}003\ \mathrm{V}$ : l'ordonnée à l'origine est négligeable, les points sont alignés avec l'origine. Le dipôle est ohmique, de résistance $R \approx 147\ \Omega$ (valeur nominale probable : $150\ \Omega$).

## 7. Capteurs résistifs et microcontrôleur

Un **capteur** convertit une grandeur physique (température, lumière, pression…) en grandeur électrique. Exemples de la vie courante : thermomètre électronique, capteur de luminosité d'un smartphone, détecteur de fumée, capteur de pression d'un pneu, détecteur de présence.

Un **capteur résistif** est un dipôle dont la **résistance** dépend de la grandeur mesurée :

- **thermistance CTN** : sa résistance **diminue** quand la température augmente ;
- **photorésistance** : sa résistance **diminue** quand l'éclairement augmente (de quelques dizaines de $\mathrm{k\Omega}$ dans l'obscurité à quelques centaines d'ohms en plein jour).

La **courbe d'étalonnage** relie la résistance du capteur à la grandeur d'intérêt. On la construit en mesurant la résistance (à l'ohmmètre) pour des valeurs connues de la grandeur, puis on l'utilise pour **lire** la valeur inconnue correspondant à une résistance mesurée. Elle n'est en général **pas linéaire**.

Un **microcontrôleur** (carte de type Arduino) mesure une **tension** sur une entrée analogique et la convertit en nombre (de $0$ à $1023$ pour $0$ à $5\ \mathrm{V}$). On place le capteur en série avec une résistance connue : grâce à la loi des mailles et à la loi d'Ohm, le programme calcule la résistance du capteur, puis la grandeur mesurée.

> **Exemple.** Courbe d'étalonnage d'une CTN :
>
> | $\theta$ ($\mathrm{^\circ C}$) | $0$ | $10$ | $20$ | $25$ | $30$ | $40$ | $50$ |
> |---|---|---|---|---|---|---|---|
> | $R$ ($\mathrm{k\Omega}$) | $32{,}6$ | $19{,}9$ | $12{,}5$ | $10{,}0$ | $8{,}06$ | $5{,}33$ | $3{,}60$ |
>
> Un ohmmètre branché sur la CTN plongée dans un bain affiche $8{,}06\ \mathrm{k\Omega}$ : le bain est à $30\ \mathrm{^\circ C}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Dans un circuit, un courant d'intensité $I = 0{,}35\ \mathrm{A}$ arrive à un nœud $N$, d'où partent deux branches. Un ampèremètre placé dans la première branche indique $I_1 = 0{,}12\ \mathrm{A}$.

1. Énoncer la loi des nœuds et calculer l'intensité $I_2$ dans la seconde branche.
2. Comment l'ampèremètre est-il branché ?

<details><summary>Corrigé</summary>

1. La somme des intensités qui arrivent au nœud est égale à la somme de celles qui en repartent : $I = I_1 + I_2$, donc $I_2 = 0{,}35 - 0{,}12 = 0{,}23\ \mathrm{A}$.

2. En **série** dans la première branche, le courant entrant par la borne $\mathrm{A}$ (ou $\mathrm{mA}$) et sortant par la borne $\mathrm{COM}$.

</details>

### Exercice 2 · ★★☆☆☆

Un générateur de tension $U_G = 6{,}0\ \mathrm{V}$ alimente une lampe et une résistance branchées en série. Un voltmètre indique $U_L = 2{,}5\ \mathrm{V}$ aux bornes de la lampe.

1. Comment brancher le voltmètre ?
2. Calculer la tension $U_R$ aux bornes de la résistance.
3. On branche un second voltmètre aux bornes de la résistance, en inversant les fils. Quelle valeur affiche-t-il ?

<details><summary>Corrigé</summary>

1. En **dérivation** aux bornes de la lampe : borne $\mathrm{V}$ d'un côté, borne $\mathrm{COM}$ de l'autre.

2. Loi des mailles : $U_G = U_L + U_R$, donc $U_R = 6{,}0 - 2{,}5 = 3{,}5\ \mathrm{V}$.

3. Il mesure $U_{BA} = -U_{AB}$ : il affiche $-3{,}5\ \mathrm{V}$.

</details>

### Exercice 3 · ★★☆☆☆

1. Une résistance de $470\ \Omega$ est soumise à une tension de $4{,}7\ \mathrm{V}$. Calculer l'intensité du courant, en $\mathrm{mA}$.
2. Quelle résistance faut-il pour obtenir un courant de $20\ \mathrm{mA}$ sous une tension de $5{,}0\ \mathrm{V}$ ?
3. Si l'on double la tension aux bornes d'une résistance, que devient l'intensité ?

<details><summary>Corrigé</summary>

1. $I = \dfrac{U}{R} = \dfrac{4{,}7}{470} = 1{,}0 \times 10^{-2}\ \mathrm{A} = 10\ \mathrm{mA}$.

2. $R = \dfrac{U}{I} = \dfrac{5{,}0}{20 \times 10^{-3}} = 250\ \Omega$.

3. $U$ et $I$ sont proportionnelles : l'intensité **double** aussi.

</details>

### Exercice 4 · ★★★☆☆

Un générateur de tension $U_G = 12{,}0\ \mathrm{V}$ alimente une résistance $R_1$ en série avec un ensemble de deux résistances $R_2$ et $R_3$ branchées en dérivation l'une de l'autre (circuit à deux mailles). On mesure : intensité débitée par le générateur $I = 75\ \mathrm{mA}$ ; tension aux bornes de $R_1$ : $U_1 = 7{,}5\ \mathrm{V}$ ; intensité dans $R_2$ : $I_2 = 30\ \mathrm{mA}$.

1. Calculer la tension $U_2$ aux bornes de $R_2$ et la tension $U_3$ aux bornes de $R_3$.
2. Calculer l'intensité $I_3$ dans $R_3$.
3. En déduire les valeurs de $R_1$, $R_2$ et $R_3$.

<details><summary>Corrigé</summary>

1. Maille contenant le générateur, $R_1$ et $R_2$ : $U_G = U_1 + U_2$, donc $U_2 = 12{,}0 - 7{,}5 = 4{,}5\ \mathrm{V}$. Maille formée par $R_2$ et $R_3$ (en dérivation) : $U_3 = U_2 = 4{,}5\ \mathrm{V}$.

2. Loi des nœuds : $I = I_2 + I_3$, donc $I_3 = 75 - 30 = 45\ \mathrm{mA}$.

3. Loi d'Ohm : $R_1 = \dfrac{7{,}5}{0{,}075} = 100\ \Omega$ ; $R_2 = \dfrac{4{,}5}{0{,}030} = 150\ \Omega$ ; $R_3 = \dfrac{4{,}5}{0{,}045} = 100\ \Omega$.

</details>

### Exercice 5 · ★★★☆☆

On relève la caractéristique d'un dipôle inconnu :

| $U$ ($\mathrm{V}$) | $0$ | $1{,}0$ | $2{,}0$ | $3{,}0$ | $4{,}0$ | $5{,}0$ |
|---|---|---|---|---|---|---|
| $I$ ($\mathrm{mA}$) | $0$ | $6{,}8$ | $13{,}5$ | $20{,}4$ | $27{,}1$ | $34{,}0$ |

1. Faire un schéma du montage permettant ces mesures.
2. Montrer que le dipôle est un conducteur ohmique et déterminer sa résistance.
3. Quelle tension faut-il appliquer pour qu'il soit parcouru par $50\ \mathrm{mA}$ ?

<details><summary>Corrigé</summary>

1. Générateur réglable, dipôle et ampèremètre en série ; voltmètre en dérivation aux bornes du dipôle.

2. Les quotients $\dfrac{U}{I}$ valent $\dfrac{1{,}0}{6{,}8 \times 10^{-3}} \approx 147\ \Omega$, $\dfrac{2{,}0}{13{,}5 \times 10^{-3}} \approx 148\ \Omega$, $147\ \Omega$, $148\ \Omega$, $147\ \Omega$ : ils sont constants, $U$ est proportionnelle à $I$. Le dipôle est ohmique, $R \approx 1{,}5 \times 10^{2}\ \Omega$ ($147\ \Omega$ par régression linéaire).

3. $U = R\,I = 147 \times 0{,}050 \approx 7{,}4\ \mathrm{V}$.

</details>

### Exercice 6 · ★★★★☆

Un générateur a pour caractéristique $U = 9{,}0 - 2{,}0\,I$ ($U$ en $\mathrm{V}$, $I$ en $\mathrm{A}$). On le branche aux bornes d'une résistance $R = 16\ \Omega$.

1. Que vaut la tension aux bornes du générateur lorsqu'il ne débite aucun courant ?
2. Déterminer par le calcul le point de fonctionnement du circuit.
3. Expliquer comment obtenir graphiquement ce résultat.
4. On remplace la résistance par une résistance plus faible. L'intensité augmente-t-elle ? La tension aux bornes du générateur ?

<details><summary>Corrigé</summary>

1. Pour $I = 0$ : $U = 9{,}0\ \mathrm{V}$ (tension à vide).

2. Au point de fonctionnement, les deux dipôles ont la même tension et la même intensité : $16\,I = 9{,}0 - 2{,}0\,I$, d'où $18\,I = 9{,}0$, $I = 0{,}50\ \mathrm{A}$ et $U = 16 \times 0{,}50 = 8{,}0\ \mathrm{V}$.

3. On trace sur le même graphique la caractéristique du générateur (droite décroissante de $9{,}0\ \mathrm{V}$ à $I = 0$) et celle de la résistance (droite passant par l'origine, de coefficient directeur $16\ \Omega$) : le point de fonctionnement est leur **intersection**, de coordonnées $(0{,}50\ \mathrm{A}\ ;\ 8{,}0\ \mathrm{V})$.

4. La droite de la résistance est moins pentue : l'intersection se décale vers la droite et vers le bas. L'intensité **augmente** et la tension aux bornes du générateur **diminue**.

</details>

### Exercice 7 · ★★★★★

Pour réaliser un thermomètre, on utilise la thermistance CTN dont la courbe d'étalonnage est donnée dans la partie 7 du cours. Elle est placée en série avec une résistance $R_0 = 10{,}0\ \mathrm{k\Omega}$ ; l'ensemble est alimenté sous $5{,}0\ \mathrm{V}$ par une carte à microcontrôleur, qui mesure la tension $U_{\text{CTN}}$ aux bornes de la thermistance.

1. La CTN est-elle un conducteur ohmique dont la résistance est constante ? Sa réponse à la température est-elle linéaire ?
2. Le microcontrôleur convertit la tension en un nombre $N$ entre $0$ (pour $0\ \mathrm{V}$) et $1023$ (pour $5{,}0\ \mathrm{V}$). Il lit $N = 614$. Calculer $U_{\text{CTN}}$.
3. À l'aide de la loi des mailles et de la loi d'Ohm, calculer l'intensité du courant, puis la résistance de la CTN.
4. En déduire la température par interpolation linéaire sur la courbe d'étalonnage.
5. Quelle valeur de $N$ lirait-on à $25\ \mathrm{^\circ C}$ ?

<details><summary>Corrigé</summary>

1. Sa résistance dépend de la température : à température fixée, elle se comporte comme un conducteur ohmique, mais sa résistance varie avec $\theta$, de façon **non linéaire** (elle diminue de plus en plus lentement quand $\theta$ augmente).

2. $U_{\text{CTN}} = \dfrac{614}{1023} \times 5{,}0 \approx 3{,}0\ \mathrm{V}$.

3. Loi des mailles : $U_{R_0} = 5{,}0 - 3{,}0 = 2{,}0\ \mathrm{V}$. Circuit série, même intensité : $I = \dfrac{2{,}0}{10{,}0 \times 10^{3}} = 2{,}0 \times 10^{-4}\ \mathrm{A}$. Donc $R_{\text{CTN}} = \dfrac{3{,}0}{2{,}0 \times 10^{-4}} = 1{,}5 \times 10^{4}\ \Omega = 15\ \mathrm{k\Omega}$.

4. $15\ \mathrm{k\Omega}$ est compris entre $19{,}9\ \mathrm{k\Omega}$ ($10\ \mathrm{^\circ C}$) et $12{,}5\ \mathrm{k\Omega}$ ($20\ \mathrm{^\circ C}$) : $\theta \approx 20 - \dfrac{15 - 12{,}5}{19{,}9 - 12{,}5} \times 10 \approx 17\ \mathrm{^\circ C}$.

5. À $25\ \mathrm{^\circ C}$, $R_{\text{CTN}} = 10{,}0\ \mathrm{k\Omega} = R_0$ : la tension se partage également, $U_{\text{CTN}} = 2{,}5\ \mathrm{V}$, soit $N = \dfrac{2{,}5}{5{,}0} \times 1023 \approx 512$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de l'intensité ; de la tension <details><summary>Réponse</summary>L'ampère ($\mathrm{A}$) ; le volt ($\mathrm{V}$)</details>
2. Branchement d'un ampèremètre ; d'un voltmètre <details><summary>Réponse</summary>En série ; en dérivation</details>
3. Énoncé de la loi des nœuds <details><summary>Réponse</summary>Somme des intensités entrantes = somme des intensités sortantes</details>
4. $0{,}80\ \mathrm{A}$ arrive à un nœud, $0{,}30\ \mathrm{A}$ part dans une branche : l'autre ? <details><summary>Réponse</summary>$0{,}50\ \mathrm{A}$</details>
5. Générateur de $9{,}0\ \mathrm{V}$, deux récepteurs en série, l'un sous $4{,}0\ \mathrm{V}$ : l'autre ? <details><summary>Réponse</summary>$5{,}0\ \mathrm{V}$</details>
6. Tension aux bornes de deux dipôles en dérivation <details><summary>Réponse</summary>La même pour les deux</details>
7. Énoncé de la loi d'Ohm avec unités <details><summary>Réponse</summary>$U = R\,I$ ($\mathrm{V}$, $\Omega$, $\mathrm{A}$)</details>
8. $R = 100\ \Omega$, $I = 50\ \mathrm{mA}$ : $U$ ? <details><summary>Réponse</summary>$5{,}0\ \mathrm{V}$</details>
9. $U = 12\ \mathrm{V}$, $I = 0{,}20\ \mathrm{A}$ : $R$ ? <details><summary>Réponse</summary>$60\ \Omega$</details>
10. Forme de la caractéristique d'un conducteur ohmique <details><summary>Réponse</summary>Droite passant par l'origine, de coefficient directeur $R$</details>
11. Qu'est-ce que le point de fonctionnement ? <details><summary>Réponse</summary>L'intersection des caractéristiques du générateur et du récepteur</details>
12. Résistance d'une CTN quand la température augmente <details><summary>Réponse</summary>Elle diminue</details>
13. Résistance d'une photorésistance quand l'éclairement augmente <details><summary>Réponse</summary>Elle diminue</details>
14. À quoi sert une courbe d'étalonnage ? <details><summary>Réponse</summary>À convertir la résistance mesurée en valeur de la grandeur (température, éclairement…)</details>

# Fiches méthodes

## Appliquer les lois des nœuds et des mailles

1. Repérer les **nœuds** et les **branches** ; nommer l'intensité dans chaque branche avec un sens choisi.
2. Écrire la loi des nœuds à chaque nœud : entrantes = sortantes.
3. Choisir une maille et un sens de parcours ; écrire que la somme algébrique des tensions est nulle (ou $U_G$ = somme des tensions des récepteurs en série).
4. Se rappeler que des dipôles en dérivation ont la même tension ; compléter avec la loi d'Ohm si nécessaire.

**Exemple d'application.** Pile de $4{,}5\ \mathrm{V}$ ; résistance $R_1$ en série avec deux lampes identiques en dérivation ; $U_1 = 1{,}2\ \mathrm{V}$ et $I = 0{,}20\ \mathrm{A}$ : chaque lampe est sous $4{,}5 - 1{,}2 = 3{,}3\ \mathrm{V}$ et parcourue par $0{,}10\ \mathrm{A}$ ; $R_1 = \dfrac{1{,}2}{0{,}20} = 6{,}0\ \Omega$.

## Exploiter une caractéristique

1. Placer les points $(I\ ;\ U)$ (intensités converties en $\mathrm{A}$).
2. Si les points sont alignés avec l'origine : dipôle ohmique, $R$ = coefficient directeur (ou moyenne des quotients $U/I$, ou `polyfit`).
3. Pour un point de fonctionnement : tracer les deux caractéristiques sur le même graphique et lire l'intersection, ou résoudre l'égalité des deux expressions de $U$.

**Exemple d'application.** Points $(0{,}010\ \mathrm{A}\ ;\ 2{,}2\ \mathrm{V})$ et $(0{,}030\ \mathrm{A}\ ;\ 6{,}6\ \mathrm{V})$ alignés avec l'origine : $R = \dfrac{6{,}6}{0{,}030} = 220\ \Omega$.

## Utiliser une courbe d'étalonnage

1. Mesurer la résistance du capteur pour plusieurs valeurs **connues** de la grandeur (bain thermostaté, luxmètre…).
2. Tracer la courbe $R$ en fonction de la grandeur.
3. Mesurer la résistance du capteur dans la situation inconnue (ohmmètre, ou calcul à partir des tensions mesurées par un microcontrôleur).
4. Lire la valeur sur la courbe ou interpoler linéairement entre deux points voisins ; vérifier qu'on reste dans le domaine étalonné.

**Exemple d'application.** Avec la CTN du cours, on mesure $R = 6{,}5\ \mathrm{k\Omega}$, entre $8{,}06\ \mathrm{k\Omega}$ ($30\ \mathrm{^\circ C}$) et $5{,}33\ \mathrm{k\Omega}$ ($40\ \mathrm{^\circ C}$) : $\theta \approx 30 + \dfrac{8{,}06 - 6{,}5}{8{,}06 - 5{,}33} \times 10 \approx 36\ \mathrm{^\circ C}$.
