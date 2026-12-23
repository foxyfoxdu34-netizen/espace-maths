# Cours

## 1. La résistance

Une **résistance** (ou conducteur ohmique) est un dipôle qui s'oppose plus ou moins au passage du courant. Le même mot désigne la **grandeur** qui caractérise ce dipôle.

- Symbole de la grandeur : $R$.
- Unité : l'**ohm**, noté $\Omega$. $1\ \mathrm{k\Omega } = 1\,000\ \mathrm{\Omega }$.
- Appareil de mesure : l'**ohmmètre** (position $\Omega$ du multimètre), branché aux bornes de la résistance **seule**, hors du circuit.

Dans un circuit en série, plus la résistance est grande, plus l'intensité du courant est **faible**.

- Un **conducteur** (cuivre, aluminium) a une résistance très faible.
- Un **isolant** (plastique, verre, air) a une résistance extrêmement grande.

> **Exemple.** Dans un circuit avec une lampe, on remplace une résistance de $10\ \mathrm{\Omega }$ par une résistance de $100\ \mathrm{\Omega }$. La lampe brille beaucoup moins : l'intensité a diminué.

## 2. La loi d'Ohm

La tension $U$ aux bornes d'une résistance est **proportionnelle** à l'intensité $I$ du courant qui la traverse. Le coefficient de proportionnalité est sa résistance $R$ :

$$U = R \times  I$$

- $U$ en volts ($\mathrm{V}$) ;
- $R$ en ohms ($\Omega$) ;
- $I$ en **ampères** ($\mathrm{A}$).

On en déduit $I = \dfrac{U}{R}$ et $R = \dfrac{U}{I}$.

> **Exemple.** Une résistance de $50\ \mathrm{\Omega }$ est traversée par un courant de $0{,}12\ \mathrm{A}$. La tension à ses bornes est $U = 50 \times  0{,}12 = 6\ \mathrm{V}$.

## 3. La caractéristique d'un dipôle

La **caractéristique** d'un dipôle est le graphique qui représente la tension $U$ à ses bornes en fonction de l'intensité $I$ qui le traverse.

Pour une résistance, c'est une **droite qui passe par l'origine** : cela traduit la proportionnalité entre $U$ et $I$. Plus la droite est inclinée, plus la résistance est grande (avec $U$ sur l'axe vertical).

Tous les dipôles ne suivent pas la loi d'Ohm : la caractéristique d'une lampe est une courbe, car la résistance du filament augmente quand il chauffe.

| $I$ ($\mathrm{A}$) | $0$ | $0{,}02$ | $0{,}04$ | $0{,}06$ |
|---|---|---|---|---|
| $U$ ($\mathrm{V}$) | $0$ | $3$ | $6$ | $9$ |

> **Exemple.** Pour ce tableau, $\dfrac{3}{0{,}02} = \dfrac{6}{0{,}04} = \dfrac{9}{0{,}06} = 150$. Le quotient est constant : le dipôle suit la loi d'Ohm et $R = 150\ \mathrm{\Omega }$.

## 4. Utiliser la loi d'Ohm dans un circuit

On combine la loi d'Ohm avec les lois des circuits :

- **en série**, l'intensité est la même partout et les tensions s'additionnent ;
- **en dérivation**, la tension est la même et les intensités s'additionnent.

La loi d'Ohm s'applique à **une** résistance : il faut utiliser la tension **à ses bornes**, et non celle du générateur (sauf si elle est seule, ou en dérivation avec lui).

> **Exemple.** Une pile de $9\ \mathrm{V}$ alimente une lampe ($3\ \mathrm{V}$) et une résistance de $30\ \mathrm{\Omega }$ en série. Tension aux bornes de la résistance : $9 - 3 = 6\ \mathrm{V}$. Intensité : $I = \dfrac{6}{30} = 0{,}2\ \mathrm{A}$.

## 5. Effet thermique et sécurité

Une résistance traversée par un courant **s'échauffe** : elle convertit l'énergie électrique en énergie thermique. C'est l'**effet Joule**.

- Il est **utile** dans un radiateur, un grille-pain, un fer à repasser.
- Il est **gênant** dans les fils, les ordinateurs, les lignes électriques, où il fait perdre de l'énergie.

**Risque pour le corps humain.** Le corps conduit le courant. Sa résistance est beaucoup plus faible quand la peau est **mouillée**. D'après $I = \dfrac{U}{R}$, le courant est alors plus intense, et l'électrisation plus grave. Un courant de quelques dizaines de milliampères peut être **mortel**.

> **Exemple.** Sous $230\ \mathrm{V}$, avec une résistance de $1\,000\ \mathrm{\Omega }$ (peau mouillée), l'intensité serait $I = \dfrac{230}{1000} = 0{,}23\ \mathrm{A}$, soit $230\ \mathrm{mA}$ : c'est mortel.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Appliquer la formule

1. $R = 100\ \mathrm{\Omega }$ et $I = 0{,}05\ \mathrm{A}$. Calculer $U$.
2. $U = 12\ \mathrm{V}$ et $R = 60\ \mathrm{\Omega }$. Calculer $I$.
3. $U = 4{,}5\ \mathrm{V}$ et $I = 0{,}15\ \mathrm{A}$. Calculer $R$.

<details><summary>Corrigé</summary>

1. $U = 100 \times  0{,}05 = 5\ \mathrm{V}$.
2. $I = \dfrac{12}{60} = 0{,}2\ \mathrm{A}$.
3. $R = \dfrac{4{,}5}{0{,}15} = 30\ \mathrm{\Omega }$.

</details>

### Exercice 2 · ★☆☆☆☆ — Influence de la résistance

Trois circuits identiques contiennent une pile, une lampe et une résistance en série : $10\ \mathrm{\Omega }$ dans le circuit A, $47\ \mathrm{\Omega }$ dans le circuit B, $220\ \mathrm{\Omega }$ dans le circuit C.

1. Dans quel circuit la lampe brille-t-elle le plus ? Le moins ?
2. Dans le circuit A, change-t-on l'éclat de la lampe si on place la résistance de l'autre côté de la lampe ?

<details><summary>Corrigé</summary>

1. Le plus : A (plus petite résistance, donc plus grande intensité). Le moins : C.
2. Non : en série, l'ordre des dipôles n'a pas d'effet.

</details>

### Exercice 3 · ★★☆☆☆ — Attention aux unités

Une résistance de $2{,}2\ \mathrm{k\Omega }$ est traversée par un courant de $5\ \mathrm{mA}$.

1. Convertir la résistance en ohms et l'intensité en ampères.
2. Calculer la tension à ses bornes.

<details><summary>Corrigé</summary>

1. $2{,}2 \times  1\,000 = 2\,200\ \mathrm{\Omega }$ ; $5 \div 1\,000 = 0{,}005\ \mathrm{A}$.
2. $U = 2\,200 \times  0{,}005 = 11\ \mathrm{V}$.

</details>

### Exercice 4 · ★★★☆☆ — Exploiter une série de mesures

On mesure la tension aux bornes d'un dipôle et l'intensité qui le traverse.

| $I$ ($\mathrm{mA}$) | $0$ | $20$ | $50$ | $80$ | $100$ |
|---|---|---|---|---|---|
| $U$ ($\mathrm{V}$) | $0$ | $1{,}36$ | $3{,}40$ | $5{,}44$ | $6{,}80$ |

1. Montrer que ce dipôle suit la loi d'Ohm.
2. Quelle est sa résistance ?
3. Quelle allure a sa caractéristique ?
4. Quelle serait la tension pour $150\ \mathrm{mA}$ ?

<details><summary>Corrigé</summary>

1. On calcule $\dfrac{U}{I}$ avec $I$ en ampères : $\dfrac{1{,}36}{0{,}020} = \dfrac{3{,}40}{0{,}050} = \dfrac{5{,}44}{0{,}080} = \dfrac{6{,}80}{0{,}100} = 68$. Le quotient est constant : $U$ et $I$ sont proportionnelles.
2. $R = 68\ \mathrm{\Omega }$.
3. Une droite qui passe par l'origine.
4. $U = 68 \times  0{,}150 = 10{,}2\ \mathrm{V}$.

</details>

### Exercice 5 · ★★★☆☆ — Deux résistances en série

Un générateur de $12\ \mathrm{V}$ alimente deux résistances en série, $R_1 = 100\ \mathrm{\Omega }$ et $R_2 = 140\ \mathrm{\Omega }$. L'intensité mesurée est de $50\ \mathrm{mA}$.

1. Quelle intensité traverse chaque résistance ?
2. Calculer la tension aux bornes de chacune.
3. Vérifier la loi d'additivité des tensions.

<details><summary>Corrigé</summary>

1. $50\ \mathrm{mA}$, soit $0{,}050\ \mathrm{A}$, pour les deux : unicité de l'intensité.
2. $U_1 = 100 \times  0{,}050 = 5{,}0\ \mathrm{V}$ ; $U_2 = 140 \times  0{,}050 = 7{,}0\ \mathrm{V}$.
3. $5{,}0 + 7{,}0 = 12\ \mathrm{V}$ : c'est bien la tension du générateur.

</details>

### Exercice 6 · ★★★★☆ — Protéger une DEL

Une DEL (diode électroluminescente) rouge fonctionne avec une tension de $2{,}0\ \mathrm{V}$ et une intensité de $20\ \mathrm{mA}$. On dispose d'une pile de $9{,}0\ \mathrm{V}$.

1. Pourquoi ne peut-on pas brancher la DEL directement sur la pile ?
2. On ajoute une résistance en série. Quelle doit être la tension aux bornes de cette résistance ?
3. Quelle intensité la traverse ?
4. Calculer la valeur de la résistance.
5. On trouve dans le commerce des résistances de $330\ \mathrm{\Omega }$ et de $390\ \mathrm{\Omega }$. Laquelle choisir pour ne pas dépasser $20\ \mathrm{mA}$ ? (On suppose que la tension aux bornes de la DEL reste de $2{,}0\ \mathrm{V}$.)

<details><summary>Corrigé</summary>

1. La tension serait trop grande : l'intensité dépasserait $20\ \mathrm{mA}$ et la DEL serait détruite.
2. $9{,}0 - 2{,}0 = 7{,}0\ \mathrm{V}$.
3. $20\ \mathrm{mA}$, soit $0{,}020\ \mathrm{A}$ : même intensité en série.
4. $R = \dfrac{7{,}0}{0{,}020} = 350\ \mathrm{\Omega }$.
5. Avec $330\ \mathrm{\Omega }$ : $\dfrac{7{,}0}{330} \approx  0{,}0212\ \mathrm{A}$, soit plus de $20\ \mathrm{mA}$. Avec $390\ \mathrm{\Omega }$ : $\dfrac{7{,}0}{390} \approx  0{,}0179\ \mathrm{A}$, soit $18\ \mathrm{mA}$. On choisit $390\ \mathrm{\Omega }$.

</details>

### Exercice 7 · ★★★★★ — Le capteur de température

Une thermistance est une résistance dont la valeur dépend de la température.

| Température ($\mathrm{^\circ C}$) | $0$ | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|---|
| $R$ ($\Omega$) | $1\,630$ | $1\,000$ | $625$ | $400$ | $265$ |

On la branche aux bornes d'un générateur de $5{,}0\ \mathrm{V}$, en série avec un ampèremètre dont on néglige la résistance.

1. Comment varie la résistance quand la température augmente ? Est-elle proportionnelle à la température ?
2. Calculer l'intensité à $20\ \mathrm{^\circ C}$, en milliampères.
3. L'ampèremètre indique $12{,}5\ \mathrm{mA}$. Quelle est la température ?
4. Ce montage commande un ventilateur, qui démarre quand l'intensité dépasse $10\ \mathrm{mA}$. Se met-il en marche à $20\ \mathrm{^\circ C}$ ? À $30\ \mathrm{^\circ C}$ ?
5. Pour le protéger, on ajoute une résistance fixe de $100\ \mathrm{\Omega }$ en série. À $30\ \mathrm{^\circ C}$, l'intensité vaut alors $10\ \mathrm{mA}$. Vérifier ce résultat avec la loi d'additivité des tensions.

<details><summary>Corrigé</summary>

1. Elle diminue. Elle n'est pas proportionnelle à la température : une grandeur proportionnelle augmenterait avec elle et serait nulle à $0\ \mathrm{^\circ C}$.
2. $I = \dfrac{5{,}0}{625} = 0{,}008\ \mathrm{A}$, soit $8\ \mathrm{mA}$.
3. $R = \dfrac{5{,}0}{0{,}0125} = 400\ \mathrm{\Omega }$ : la température est de $30\ \mathrm{^\circ C}$.
4. À $20\ \mathrm{^\circ C}$, $8 < 10$ : non. À $30\ \mathrm{^\circ C}$, $12{,}5 > 10$ : oui.
5. Résistance fixe : $100 \times  0{,}010 = 1{,}0\ \mathrm{V}$. Thermistance : $400 \times  0{,}010 = 4{,}0\ \mathrm{V}$. Somme : $1{,}0 + 4{,}0 = 5{,}0\ \mathrm{V}$, la tension du générateur. C'est cohérent.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Énoncé de la loi d'Ohm <details><summary>Réponse</summary>$U = R \times  I$</details>
2. Unité de la résistance <details><summary>Réponse</summary>L'ohm ($\Omega$)</details>
3. Formule de l'intensité <details><summary>Réponse</summary>$I = \dfrac{U}{R}$</details>
4. Formule de la résistance <details><summary>Réponse</summary>$R = \dfrac{U}{I}$</details>
5. $R = 20\ \mathrm{\Omega }$ et $I = 0{,}5\ \mathrm{A}$ : $U$ ? <details><summary>Réponse</summary>$20 \times  0{,}5 = 10\ \mathrm{V}$</details>
6. $U = 6\ \mathrm{V}$ et $R = 30\ \mathrm{\Omega }$ : $I$ ? <details><summary>Réponse</summary>$\dfrac{6}{30} = 0{,}2\ \mathrm{A}$</details>
7. $U = 10\ \mathrm{V}$ et $I = 0{,}1\ \mathrm{A}$ : $R$ ? <details><summary>Réponse</summary>$\dfrac{10}{0{,}1} = 100\ \mathrm{\Omega }$</details>
8. $4{,}7\ \mathrm{k\Omega }$ en ohms <details><summary>Réponse</summary>$4\,700\ \mathrm{\Omega }$</details>
9. $25\ \mathrm{mA}$ en ampères <details><summary>Réponse</summary>$0{,}025\ \mathrm{A}$</details>
10. Appareil qui mesure une résistance <details><summary>Réponse</summary>L'ohmmètre</details>
11. Caractéristique d'une résistance <details><summary>Réponse</summary>Une droite passant par l'origine</details>
12. La résistance augmente, la tension est fixe : l'intensité… <details><summary>Réponse</summary>diminue</details>
13. Échauffement d'une résistance traversée par un courant <details><summary>Réponse</summary>L'effet Joule</details>
14. Pourquoi l'eau augmente-t-elle le risque électrique ? <details><summary>Réponse</summary>La résistance de la peau mouillée est plus faible, le courant est plus intense</details>

# Fiches méthodes

## Appliquer la loi d'Ohm

1. Repérer les deux grandeurs connues parmi $U$, $R$ et $I$. Vérifier qu'elles concernent bien la **même** résistance.
2. Convertir : $\mathrm{mA}$ en $\mathrm{A}$, $\mathrm{k\Omega}$ en $\Omega$.
3. Choisir $U = R \times  I$, $I = \dfrac{U}{R}$ ou $R = \dfrac{U}{I}$.
4. Calculer et donner l'unité.

**Exemple d'application.** $U = 3{,}0\ \mathrm{V}$ et $R = 1{,}5\ \mathrm{k\Omega } = 1\,500\ \mathrm{\Omega }$ : $I = \dfrac{3{,}0}{1500} = 0{,}002\ \mathrm{A}$, soit $2\ \mathrm{mA}$.

## Déterminer une résistance sur un graphique

1. Vérifier que la caractéristique est une droite passant par l'origine.
2. Choisir un point de la droite éloigné de l'origine et facile à lire.
3. Lire $U$ (en $\mathrm{V}$) et $I$ ; convertir $I$ en **ampères** si l'axe est en $\mathrm{mA}$.
4. Calculer $R = \dfrac{U}{I}$.

**Exemple d'application.** Point lu : $I = 40\ \mathrm{mA}$ et $U = 8\ \mathrm{V}$. $R = \dfrac{8}{0{,}040} = 200\ \mathrm{\Omega }$.

## Choisir une résistance de protection

1. Relever la tension et l'intensité **normales** du dipôle à protéger.
2. Tension aux bornes de la résistance : tension du générateur $-$ tension du dipôle (montage en série).
3. L'intensité est la même dans la résistance et dans le dipôle.
4. Calculer $R = \dfrac{U}{I}$, puis choisir une valeur du commerce égale ou un peu **supérieure**.

**Exemple d'application.** Lampe $6\ \mathrm{V}$, $0{,}1\ \mathrm{A}$, pile de $9\ \mathrm{V}$ : $R = \dfrac{9 - 6}{0{,}1} = 30\ \mathrm{\Omega }$.
