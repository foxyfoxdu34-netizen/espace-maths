# Cours

## 1. Porteurs de charge et intensité

Un courant électrique est un **déplacement d'ensemble de porteurs de charge** :

- dans les **métaux** : des **électrons** libres (charge $-e$) ;
- dans les **solutions** (électrolytes) : des **ions** positifs et négatifs.

Par convention, le courant circule de la borne $+$ vers la borne $-$ du générateur à l'extérieur de celui-ci ; les électrons se déplacent en sens inverse.

L'**intensité** d'un courant continu est le **débit de charges** : la charge $Q$ qui traverse une section du conducteur pendant $\Delta t$, divisée par $\Delta t$.

$$I = \frac{Q}{\Delta t} \qquad (I \text{ en A},\ Q \text{ en C},\ \Delta t \text{ en s})$$

> **Exemple.** Un courant de $0{,}50\ \mathrm{A}$ pendant $1{,}0\ \mathrm{min}$ transporte $Q = 0{,}50 \times 60 = 30\ \mathrm{C}$, soit $N = \dfrac{30}{1{,}60 \times 10^{-19}} \approx 1{,}9 \times 10^{20}$ électrons.

## 2. Source réelle de tension

Une **source idéale** de tension maintient entre ses bornes une tension $E$ constante, quelle que soit l'intensité débitée. Une source **réelle** (pile, batterie) est modélisée par l'association **en série** d'une source idéale de tension $E$ et d'une **résistance interne** $r$ :

$$U_{PN} = E - r\,I$$

- $E$ est la **tension à vide** (mesurée quand $I = 0$) ;
- la **caractéristique** $U_{PN} = f(I)$ est une **droite décroissante** d'ordonnée à l'origine $E$ et de pente $-r$.

**Conséquences pratiques** de la résistance interne : la tension disponible **diminue** quand l'intensité augmente ; la source **chauffe** ; en court-circuit, l'intensité est limitée à $I_{cc} = E/r$ (mais reste dangereuse pour une batterie de faible $r$).

> **Exemple.** Une pile de $E = 4{,}5\ \mathrm{V}$ et $r = 1{,}5\ \Omega$ débitant $0{,}30\ \mathrm{A}$ : $U_{PN} = 4{,}5 - 1{,}5 \times 0{,}30 = 4{,}05\ \mathrm{V}$.

## 3. Puissance et énergie

La **puissance électrique** reçue (ou fournie) par un dipôle soumis à la tension $U$ et traversé par $I$ :

$$P = U \times I \qquad (\mathrm{W})$$

L'**énergie** transférée pendant $\Delta t$ :

$$\mathcal{E} = P \times \Delta t \qquad (\mathrm{J}) \qquad 1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$$

**Ordres de grandeur** : DEL $\sim 0{,}1\ \mathrm{W}$ ; chargeur de téléphone $\sim 10\ \mathrm{W}$ ; ordinateur portable $\sim 50\ \mathrm{W}$ ; bouilloire ou four $\sim 2\ \mathrm{kW}$ ; voiture électrique $\sim 100\ \mathrm{kW}$ ; TGV $\sim 10\ \mathrm{MW}$ ; réacteur nucléaire $\sim 1\ \mathrm{GW}$.

> **Exemple.** Un radiateur de $1500\ \mathrm{W}$ fonctionnant $2{,}0\ \mathrm{h}$ consomme $\mathcal{E} = 1{,}5 \times 2{,}0 = 3{,}0\ \mathrm{kWh} = 1{,}08 \times 10^{7}\ \mathrm{J}$.

## 4. Effet Joule

Un conducteur traversé par un courant **s'échauffe** : c'est l'**effet Joule**, conversion d'énergie électrique en énergie thermique. Pour un **dipôle ohmique** ($U = R I$) :

$$P_J = U I = R\,I^2 = \frac{U^2}{R}$$

- **Utile** : radiateurs, bouilloires, fusibles, plaques de cuisson.
- **Nuisible** : pertes dans les câbles, échauffement des composants électroniques ; on transporte l'électricité sous **haute tension** pour réduire $I$, donc les pertes $R I^2$.

> **Exemple.** Une résistance de $100\ \Omega$ traversée par $0{,}20\ \mathrm{A}$ dissipe $P_J = 100 \times 0{,}20^2 = 4{,}0\ \mathrm{W}$.

## 5. Bilan de puissance dans un circuit

**Pour une source réelle** : en multipliant $U_{PN} = E - rI$ par $I$ :

$$U_{PN}\,I = E\,I - r\,I^2$$

La source convertit la puissance $E I$ (d'origine chimique pour une pile) ; elle en perd $r I^2$ par effet Joule et **fournit** $U_{PN} I$ au reste du circuit.

**Pour un récepteur** (moteur, électrolyseur…) : la puissance électrique reçue $U I$ se répartit en puissance **utile** (mécanique, chimique…) et puissance **perdue** (effet Joule, frottements) :

$$P_{\text{reçue}} = P_{\text{utile}} + P_{\text{perdue}}$$

**Conservation** : dans un circuit, la puissance fournie par le générateur est égale à la somme des puissances reçues par les autres dipôles.

## 6. Rendement d'un convertisseur

Un **convertisseur** transforme une forme d'énergie en une autre. Son **rendement** :

$$\eta = \frac{P_{\text{utile}}}{P_{\text{reçue}}} = \frac{\mathcal{E}_{\text{utile}}}{\mathcal{E}_{\text{reçue}}} \qquad 0 \leq \eta < 1$$

Il est sans unité, souvent exprimé en %. Il n'atteint jamais 100 % : une partie de l'énergie est toujours dissipée, le plus souvent sous forme thermique.

> **Exemple.** Une lampe DEL reçoit $10\ \mathrm{W}$ et émet $2{,}5\ \mathrm{W}$ de puissance lumineuse : $\eta = \dfrac{2{,}5}{10} = 25\ \%$ (contre environ $5\ \%$ pour une lampe à incandescence).

# Exercices

### Exercice 1 · ★☆☆☆☆

Une batterie de téléphone porte l'indication « $2000\ \mathrm{mAh}$ ».

1. Montrer que cette indication correspond à une charge électrique et la convertir en coulombs.
2. Combien d'électrons cela représente-t-il ?

<details><summary>Corrigé</summary>

1. Le $\mathrm{mAh}$ est le produit d'une intensité par une durée ; or $Q = I \times \Delta t$ : c'est une charge. $Q = 2{,}000\ \mathrm{A} \times 3600\ \mathrm{s} = 7{,}2 \times 10^{3}\ \mathrm{C}$.

2. $N = \dfrac{7{,}2 \times 10^{3}}{1{,}60 \times 10^{-19}} = 4{,}5 \times 10^{22}$ électrons.

</details>

### Exercice 2 · ★★☆☆☆

On relève la caractéristique d'une pile :

| $I$ (A) | 0 | 0,20 | 0,40 | 0,60 |
|---|---|---|---|---|
| $U_{PN}$ (V) | 6,0 | 5,6 | 5,2 | 4,8 |

1. Justifier qu'on peut la modéliser par une source réelle de tension. Déterminer $E$ et $r$.
2. Calculer l'intensité de court-circuit.

<details><summary>Corrigé</summary>

1. Les points sont alignés sur une droite décroissante : $U_{PN} = E - rI$. $E = 6{,}0\ \mathrm{V}$ (pour $I = 0$) ; $r = \dfrac{6{,}0 - 4{,}8}{0{,}60} = 2{,}0\ \Omega$.

2. $I_{cc} = \dfrac{E}{r} = \dfrac{6{,}0}{2{,}0} = 3{,}0\ \mathrm{A}$.

</details>

### Exercice 3 · ★★☆☆☆

Une bouilloire de $2000\ \mathrm{W}$ fonctionne $3{,}0\ \mathrm{min}$. Calculer l'énergie consommée en joules et en kWh, puis le coût, le kWh étant facturé $0{,}25$ €.

<details><summary>Corrigé</summary>

$\mathcal{E} = P\,\Delta t = 2000 \times 180 = 3{,}6 \times 10^{5}\ \mathrm{J}$ ; en kWh : $2{,}0\ \mathrm{kW} \times 0{,}050\ \mathrm{h} = 0{,}10\ \mathrm{kWh}$. Coût : $0{,}10 \times 0{,}25 = 0{,}025$ €, soit 2,5 centimes.

</details>

### Exercice 4 · ★★★☆☆

Un conducteur ohmique de $47\ \Omega$ supporte au maximum une puissance de $0{,}25\ \mathrm{W}$.

1. On le fait traverser par $0{,}10\ \mathrm{A}$. Calculer la puissance dissipée. Que risque-t-il ?
2. Quelle intensité maximale peut-il supporter ?

<details><summary>Corrigé</summary>

1. $P_J = R I^2 = 47 \times 0{,}10^2 = 0{,}47\ \mathrm{W} > 0{,}25\ \mathrm{W}$ : il surchauffe et risque d'être détruit.

2. $R I_{\max}^2 = 0{,}25$, soit $I_{\max} = \sqrt{\dfrac{0{,}25}{47}} \approx 7{,}3 \times 10^{-2}\ \mathrm{A} = 73\ \mathrm{mA}$.

</details>

### Exercice 5 · ★★★☆☆

Une pile ($E = 4{,}5\ \mathrm{V}$, $r = 1{,}5\ \Omega$) alimente un conducteur ohmique de résistance $R = 13{,}5\ \Omega$.

1. Montrer que $I = \dfrac{E}{R + r}$ et calculer $I$, puis $U_{PN}$.
2. Faire le bilan de puissance de la pile.
3. Calculer le rendement de la pile dans ce circuit.

<details><summary>Corrigé</summary>

1. $U_{PN} = E - rI$ et $U_{PN} = RI$ donnent $RI = E - rI$, d'où $I = \dfrac{4{,}5}{15} = 0{,}30\ \mathrm{A}$ et $U_{PN} = 13{,}5 \times 0{,}30 = 4{,}05\ \mathrm{V}$.

2. Puissance convertie : $EI = 1{,}35\ \mathrm{W}$ ; perdue par effet Joule interne : $rI^2 \approx 0{,}135\ \mathrm{W}$ ; fournie au circuit : $U_{PN} I \approx 1{,}22\ \mathrm{W}$ (et $1{,}35 = 0{,}135 + 1{,}215$).

3. $\eta = \dfrac{U_{PN} I}{E I} = \dfrac{1{,}215}{1{,}35} = 0{,}90$, soit $90\ \%$.

</details>

### Exercice 6 · ★★★★☆

Un petit moteur de treuil est alimenté sous $U = 12\ \mathrm{V}$ et traversé par $I = 2{,}0\ \mathrm{A}$. Ses bobinages ont une résistance $R = 0{,}80\ \Omega$ ; on néglige les autres pertes.

1. Calculer la puissance électrique reçue et la puissance perdue par effet Joule.
2. En déduire la puissance mécanique utile et le rendement du moteur.
3. Quelle énergie mécanique fournit-il en une minute ? Représenter la chaîne énergétique.

<details><summary>Corrigé</summary>

1. $P_{\text{reçue}} = UI = 24\ \mathrm{W}$ ; $P_J = RI^2 = 0{,}80 \times 2{,}0^2 = 3{,}2\ \mathrm{W}$.

2. $P_{\text{méca}} = 24 - 3{,}2 = 20{,}8\ \mathrm{W}$ ; $\eta = \dfrac{20{,}8}{24} \approx 0{,}87$, soit $87\ \%$.

3. $\mathcal{E}_{\text{méca}} = 20{,}8 \times 60 \approx 1{,}25 \times 10^{3}\ \mathrm{J}$. Chaîne : énergie électrique reçue → moteur → énergie mécanique (utile) + énergie thermique (perdue, transférée à l'air).

</details>

### Exercice 7 · ★★★★★

La batterie d'un smartphone a une tension nominale de $3{,}85\ \mathrm{V}$ et une capacité de $4000\ \mathrm{mAh}$. Son chargeur prélève $18\ \mathrm{W}$ sur le secteur, avec un rendement de $85\ \%$ (chargeur et batterie compris).

1. Calculer l'énergie stockée dans la batterie pleine, en joules et en wattheures.
2. Estimer la durée d'une charge complète.
3. Quelle énergie est dissipée pendant cette charge ? Sous quelle forme ?

<details><summary>Corrigé</summary>

1. $Q = 4{,}000 \times 3600 = 1{,}44 \times 10^{4}\ \mathrm{C}$ ; $\mathcal{E} = U Q = 3{,}85 \times 1{,}44 \times 10^{4} \approx 5{,}54 \times 10^{4}\ \mathrm{J}$, soit $3{,}85 \times 4{,}000 = 15{,}4\ \mathrm{Wh}$.

2. Puissance effectivement stockée : $0{,}85 \times 18 = 15{,}3\ \mathrm{W}$. $\Delta t = \dfrac{5{,}54 \times 10^{4}}{15{,}3} \approx 3{,}6 \times 10^{3}\ \mathrm{s}$, environ $1\ \mathrm{h}$.

3. Énergie prélevée : $18 \times 3{,}6 \times 10^{3} \approx 6{,}5 \times 10^{4}\ \mathrm{J}$ ; dissipée : $6{,}5 \times 10^{4} - 5{,}5 \times 10^{4} \approx 1{,}0 \times 10^{4}\ \mathrm{J}$ (15 %), sous forme thermique (le chargeur et le téléphone tiédissent).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Porteurs de charge dans un métal ; dans une solution <details><summary>Réponse</summary>Électrons libres ; ions</details>
2. Relation entre intensité et charge <details><summary>Réponse</summary>$I = Q / \Delta t$</details>
3. Modèle d'une source réelle de tension <details><summary>Réponse</summary>Source idéale $E$ en série avec une résistance $r$ : $U_{PN} = E - rI$</details>
4. Comment mesurer $E$ ? <details><summary>Réponse</summary>Tension à vide ($I = 0$)</details>
5. Allure de la caractéristique d'une source réelle <details><summary>Réponse</summary>Droite décroissante de pente $-r$</details>
6. Puissance électrique reçue par un dipôle <details><summary>Réponse</summary>$P = UI$</details>
7. $1\ \mathrm{kWh}$ en joules <details><summary>Réponse</summary>$3{,}6 \times 10^{6}\ \mathrm{J}$</details>
8. Puissance dissipée par effet Joule dans un conducteur ohmique <details><summary>Réponse</summary>$P_J = RI^2$</details>
9. Si $I$ double dans un conducteur ohmique, $P_J$ est… <details><summary>Réponse</summary>multipliée par 4</details>
10. Définition du rendement <details><summary>Réponse</summary>$\eta = P_{\text{utile}} / P_{\text{reçue}}$</details>
11. Ordre de grandeur de la puissance d'un four <details><summary>Réponse</summary>Quelques kW</details>
12. Pourquoi transporter l'électricité sous haute tension ? <details><summary>Réponse</summary>Pour réduire $I$ donc les pertes par effet Joule</details>
13. Énergie fournie par un appareil de $60\ \mathrm{W}$ en $10\ \mathrm{s}$ <details><summary>Réponse</summary>$600\ \mathrm{J}$</details>

# Fiches méthodes

## Modéliser une source réelle de tension

1. Relever $U_{PN}$ pour plusieurs valeurs de $I$ (rhéostat ou résistances variées, voltmètre et ampèremètre).
2. Tracer $U_{PN} = f(I)$ et vérifier que les points sont alignés sur une droite décroissante.
3. Lire $E$ à l'ordonnée à l'origine et calculer $r = -\text{pente} = \dfrac{U_1 - U_2}{I_2 - I_1}$.
4. Écrire le modèle $U_{PN} = E - rI$.

> **Exemple.** $U = 9{,}0\ \mathrm{V}$ à vide et $8{,}0\ \mathrm{V}$ pour $0{,}50\ \mathrm{A}$ : $E = 9{,}0\ \mathrm{V}$, $r = \dfrac{1{,}0}{0{,}50} = 2{,}0\ \Omega$.

## Faire un bilan de puissance

1. Identifier le dipôle étudié et les conversions qu'il réalise (chaîne énergétique).
2. Calculer la puissance reçue (ou convertie) : $UI$ pour un récepteur, $EI$ pour une source.
3. Calculer les pertes par effet Joule : $RI^2$ (ou $rI^2$).
4. Écrire la conservation : $P_{\text{reçue}} = P_{\text{utile}} + P_{\text{perdue}}$ et en déduire l'inconnue.

> **Exemple.** Un électrolyseur reçoit $U I = 3{,}0 \times 0{,}50 = 1{,}5\ \mathrm{W}$ ; avec une résistance interne de $2{,}0\ \Omega$, il perd $2{,}0 \times 0{,}50^2 = 0{,}50\ \mathrm{W}$ : la puissance chimique utile vaut $1{,}0\ \mathrm{W}$.

## Calculer un rendement ou une énergie

1. Repérer la puissance (ou l'énergie) **utile** et la puissance (ou l'énergie) **reçue**.
2. Utiliser des unités cohérentes : W et s pour des J, ou kW et h pour des kWh.
3. Calculer $\eta = \dfrac{P_{\text{utile}}}{P_{\text{reçue}}}$ et vérifier que $\eta < 1$.
4. Si $\eta$ est connu : $P_{\text{utile}} = \eta\,P_{\text{reçue}}$ et $P_{\text{perdue}} = (1 - \eta)\,P_{\text{reçue}}$.

> **Exemple.** Un moteur de rendement $75\ \%$ recevant $12\ \mathrm{W}$ fournit $9{,}0\ \mathrm{W}$ de puissance mécanique et en perd $3{,}0\ \mathrm{W}$.
