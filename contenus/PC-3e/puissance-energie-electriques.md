# Cours

## 1. La puissance électrique

La **puissance** d'un appareil indique la quantité d'énergie qu'il reçoit (ou fournit) **chaque seconde**. Son unité est le **watt** ($\mathrm{W}$). On utilise aussi le kilowatt : $1\ \mathrm{kW} = 1\,000\ \mathrm{W}$.

La **puissance nominale** est celle que reçoit l'appareil en fonctionnement normal. Elle est inscrite sur l'appareil, avec sa **tension nominale**.

| Appareil | Puissance nominale |
|---|---|
| lampe LED | $8\ \mathrm{W}$ |
| ordinateur portable | $50\ \mathrm{W}$ |
| téléviseur | $100\ \mathrm{W}$ |
| micro-ondes | $1\,000\ \mathrm{W}$ |
| four électrique | $2\,500\ \mathrm{W}$ |

> **Exemple.** Une bouilloire porte l'indication « $230\ \mathrm{V}$ ; $2\,000\ \mathrm{W}$ ». Elle doit être branchée sous $230\ \mathrm{V}$ et reçoit alors une puissance de $2\ \mathrm{kW}$.

## 2. Puissance, tension et intensité

La puissance électrique reçue par un appareil est le produit de la tension à ses bornes par l'intensité qui le traverse :

$$P = U \times  I$$

- $P$ en watts ($\mathrm{W}$) ;
- $U$ en volts ($\mathrm{V}$) ;
- $I$ en ampères ($\mathrm{A}$).

On en déduit $I = \dfrac{P}{U}$ et $U = \dfrac{P}{I}$. (Pour les appareils à moteur branchés sur le secteur, cette relation est seulement approchée.)

> **Exemple.** Le courant qui traverse la bouilloire a une intensité $I = \dfrac{2000}{230} \approx  8{,}7\ \mathrm{A}$.

## 3. Énergie, puissance et durée

L'énergie électrique $E$ reçue par un appareil de puissance $P$ pendant une durée $t$ est :

$$E = P \times  t$$

| | $P$ | $t$ | $E$ |
|---|---|---|---|
| Unités internationales | $\mathrm{W}$ | $\mathrm{s}$ | $\mathrm{J}$ |
| Unités pratiques | $\mathrm{kW}$ | $\mathrm{h}$ | $\mathrm{kWh}$ |

On en déduit $P = \dfrac{E}{t}$ et $t = \dfrac{E}{P}$.

Ne pas confondre : la **puissance** dit à quelle vitesse l'énergie est consommée ; l'**énergie** dépend aussi de la durée d'utilisation.

> **Exemple.** Une lampe de $8\ \mathrm{W}$ allumée pendant $5\ \mathrm{min}$, soit $300\ \mathrm{s}$, reçoit $E = 8 \times  300 = 2\,400\ \mathrm{J}$.

## 4. Le kilowattheure et le coût de l'énergie

Le **kilowattheure** ($\mathrm{kWh}$) est l'énergie reçue par un appareil de $1\ \mathrm{kW}$ pendant $1\ \mathrm{h}$ :

$$1\ \mathrm{kWh} = 1\,000\ \mathrm{W} \times  3\,600\ \mathrm{s} = 3\,600\,000\ \mathrm{J}$$

Le **compteur électrique** mesure l'énergie consommée par une installation, en $\mathrm{kWh}$. Le coût se calcule ainsi :

$$\text{coût} = E \times  \text{prix du kWh}$$

L'énoncé donne toujours le prix du kilowattheure ; dans ce chapitre, on prend $0{,}20$ €.

> **Exemple.** Un four de $2{,}5\ \mathrm{kW}$ fonctionne pendant $2\ \mathrm{h}$. Il consomme $E = 2{,}5 \times  2 = 5\ \mathrm{kWh}$, ce qui coûte $5 \times  0{,}20 = 1{,}00$ €.

## 5. Puissance totale et protection d'une installation

Quand plusieurs appareils fonctionnent en même temps, leurs puissances **s'additionnent** :

$$P_{\text{totale}} = P_1 + P_2 + P_3 + \dots$$

L'intensité totale est alors $I = \dfrac{P_{\text{totale}}}{U}$. Si elle dépasse la valeur permise, il y a **surintensité** : les fils chauffent et peuvent provoquer un incendie.

- Une prise ou une multiprise supporte en général $16\ \mathrm{A}$, soit une puissance maximale de $230 \times  16 = 3\,680\ \mathrm{W}$.
- Un **fusible** ou un **disjoncteur** coupe le circuit si l'intensité est trop grande.
- L'abonnement fixe aussi une puissance maximale pour toute l'habitation (par exemple $6\ \mathrm{kW}$).

**Économiser l'énergie** : éteindre les appareils en veille, choisir des appareils bien classés sur l'étiquette énergie, baisser le chauffage, limiter les usages numériques inutiles.

> **Exemple.** Un radiateur de $2\,000\ \mathrm{W}$ et un four de $2\,500\ \mathrm{W}$ sur la même multiprise : $2\,000 + 2\,500 = 4\,500\ \mathrm{W}$, plus que $3\,680\ \mathrm{W}$. C'est dangereux.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Lire une plaque signalétique

Un aspirateur porte les indications : $230\ \mathrm{V}$ ; $50\ \mathrm{Hz}$ ; $750\ \mathrm{W}$.

1. Que signifient $230\ \mathrm{V}$ et $750\ \mathrm{W}$ ?
2. Convertir $750\ \mathrm{W}$ en kilowatts.

<details><summary>Corrigé</summary>

1. $230\ \mathrm{V}$ : tension nominale. $750\ \mathrm{W}$ : puissance nominale.
2. $750 \div 1\,000 = 0{,}75\ \mathrm{kW}$.

</details>

### Exercice 2 · ★☆☆☆☆ — Calculer une puissance ou une intensité

1. Une lampe de poche fonctionne sous $4{,}5\ \mathrm{V}$ avec une intensité de $0{,}20\ \mathrm{A}$. Calculer sa puissance.
2. Un radiateur de $1\,150\ \mathrm{W}$ est branché sur le secteur ($230\ \mathrm{V}$). Calculer l'intensité qui le traverse.

<details><summary>Corrigé</summary>

1. $P = 4{,}5 \times  0{,}20 = 0{,}90\ \mathrm{W}$.
2. $I = \dfrac{1150}{230} = 5{,}0\ \mathrm{A}$.

</details>

### Exercice 3 · ★★☆☆☆ — Énergie d'un micro-ondes

Un four à micro-ondes de puissance $900\ \mathrm{W}$ fonctionne pendant $4\ \mathrm{min}$.

1. Convertir la durée en secondes.
2. Calculer l'énergie électrique reçue, en joules puis en kilojoules.
3. Convertir $900\ \mathrm{W}$ en $\mathrm{kW}$ et $4\ \mathrm{min}$ en $\mathrm{h}$, puis calculer l'énergie en $\mathrm{kWh}$.

<details><summary>Corrigé</summary>

1. $4 \times  60 = 240\ \mathrm{s}$.
2. $E = 900 \times  240 = 216\,000\ \mathrm{J}$, soit $216\ \mathrm{kJ}$.
3. $E = 0{,}900 \times  \dfrac{4}{60} = 0{,}06\ \mathrm{kWh}$.

</details>

### Exercice 4 · ★★★☆☆ — Les appareils en veille

Une box internet a une puissance de $10\ \mathrm{W}$. Elle reste allumée toute l'année, $24\ \mathrm{h}$ sur $24$. Le kilowattheure coûte $0{,}20$ €.

1. Calculer la durée d'utilisation en un an ($365$ jours), en heures.
2. Calculer l'énergie consommée en un an, en $\mathrm{kWh}$.
3. Calculer le coût annuel.
4. Quelle économie ferait-on en l'éteignant $8\ \mathrm{h}$ chaque nuit ?

<details><summary>Corrigé</summary>

1. $365 \times  24 = 8\,760\ \mathrm{h}$.
2. $E = 0{,}010 \times  8\,760 = 87{,}6\ \mathrm{kWh}$.
3. $87{,}6 \times  0{,}20 = 17{,}52$ €.
4. On l'éteint un tiers du temps : $\dfrac{17{,}52}{3} = 5{,}84$ € par an.

</details>

### Exercice 5 · ★★★☆☆ — La multiprise

Sur une multiprise marquée « $16\ \mathrm{A}$ maximum » ($230\ \mathrm{V}$), on branche un ordinateur ($200\ \mathrm{W}$), une imprimante ($400\ \mathrm{W}$) et un radiateur d'appoint ($2\,000\ \mathrm{W}$).

1. Calculer la puissance totale.
2. Calculer l'intensité dans le cordon de la multiprise. Y a-t-il un danger ?
3. On ajoute une bouilloire de $2\,200\ \mathrm{W}$. Conclure.

<details><summary>Corrigé</summary>

1. $200 + 400 + 2\,000 = 2\,600\ \mathrm{W}$.
2. $I = \dfrac{2600}{230} \approx  11{,}3\ \mathrm{A}$ : c'est moins de $16\ \mathrm{A}$, pas de surintensité.
3. $2\,600 + 2\,200 = 4\,800\ \mathrm{W}$ et $\dfrac{4800}{230} \approx  20{,}9\ \mathrm{A}$ : c'est plus de $16\ \mathrm{A}$. La multiprise risque de surchauffer et de prendre feu.

</details>

### Exercice 6 · ★★★★☆ — Chauffer de l'eau

Pour chauffer un litre d'eau de $20\ \mathrm{^\circ C}$ à $100\ \mathrm{^\circ C}$, il faut fournir à l'eau une énergie de $336\ \mathrm{kJ}$. On utilise une bouilloire de $2\,100\ \mathrm{W}$.

1. En supposant que toute l'énergie électrique est transférée à l'eau, calculer la durée de chauffage.
2. En réalité, il faut $180\ \mathrm{s}$. Calculer l'énergie électrique réellement consommée.
3. Calculer le rendement de la bouilloire.
4. Où est passée l'énergie manquante ? Donner deux conseils pour en perdre moins.

<details><summary>Corrigé</summary>

1. $t = \dfrac{E}{P} = \dfrac{336000}{2100} = 160\ \mathrm{s}$.
2. $E = 2\,100 \times  180 = 378\,000\ \mathrm{J}$, soit $378\ \mathrm{kJ}$.
3. $\dfrac{336}{378} \approx  0{,}89$, soit $89\ \mathrm{\%}$.
4. Elle a chauffé la bouilloire et l'air de la pièce. On peut fermer le couvercle, ne chauffer que la quantité d'eau nécessaire et enlever le calcaire.

</details>

### Exercice 7 · ★★★★★ — Remplacer l'éclairage du collège

Un collège possède $400$ tubes fluorescents de $58\ \mathrm{W}$, allumés $6\ \mathrm{h}$ par jour pendant $180$ jours. On veut les remplacer par des tubes LED de $24\ \mathrm{W}$ qui éclairent autant. Un tube LED coûte $12$ €. Le kilowattheure est facturé $0{,}20$ €.

1. Calculer la puissance totale de l'éclairage actuel, en $\mathrm{kW}$.
2. Calculer l'énergie qu'il consomme en un an, en $\mathrm{kWh}$, puis son coût.
3. Faire les mêmes calculs avec les tubes LED.
4. Calculer l'économie annuelle et le prix d'achat des tubes. Au bout de combien de temps le remplacement est-il rentable ?
5. La production d'un kilowattheure en France rejette environ $50\ \mathrm{g}$ de $\mathrm{CO_{2}}$. Quelle masse de $\mathrm{CO_{2}}$ est évitée chaque année ?

<details><summary>Corrigé</summary>

1. $400 \times  58 = 23\,200\ \mathrm{W}$, soit $23{,}2\ \mathrm{kW}$.
2. Durée : $6 \times  180 = 1\,080\ \mathrm{h}$. $E = 23{,}2 \times  1\,080 = 25\,056\ \mathrm{kWh}$. Coût : $25\,056 \times  0{,}20 = 5\,011{,}20$ €.
3. $400 \times  24 = 9\,600\ \mathrm{W}$, soit $9{,}6\ \mathrm{kW}$. $E = 9{,}6 \times  1\,080 = 10\,368\ \mathrm{kWh}$. Coût : $10\,368 \times  0{,}20 = 2\,073{,}60$ €.
4. Économie : $5\,011{,}20 - 2\,073{,}60 = 2\,937{,}60$ € par an. Achat : $400 \times  12 = 4\,800$ €. $\dfrac{4800}{2937{,}6} \approx  1{,}6$ : le remplacement est rentable après un peu plus d'un an et demi.
5. $25\,056 - 10\,368 = 14\,688\ \mathrm{kWh}$ économisés. $14\,688 \times  50 = 734\,400\ \mathrm{g}$, soit environ $734\ \mathrm{kg}$ de $\mathrm{CO_{2}}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de la puissance <details><summary>Réponse</summary>Le watt ($\mathrm{W}$)</details>
2. Relation entre puissance, tension et intensité <details><summary>Réponse</summary>$P = U \times  I$</details>
3. Relation entre énergie, puissance et durée <details><summary>Réponse</summary>$E = P \times  t$</details>
4. $U = 12\ \mathrm{V}$ et $I = 2\ \mathrm{A}$ : $P$ ? <details><summary>Réponse</summary>$12 \times  2 = 24\ \mathrm{W}$</details>
5. $P = 460\ \mathrm{W}$ sous $230\ \mathrm{V}$ : $I$ ? <details><summary>Réponse</summary>$\dfrac{460}{230} = 2\ \mathrm{A}$</details>
6. $P = 100\ \mathrm{W}$ pendant $10\ \mathrm{s}$ : $E$ ? <details><summary>Réponse</summary>$100 \times  10 = 1\,000\ \mathrm{J}$</details>
7. $P = 2\ \mathrm{kW}$ pendant $3\ \mathrm{h}$ : $E$ ? <details><summary>Réponse</summary>$2 \times  3 = 6\ \mathrm{kWh}$</details>
8. $1\ \mathrm{kWh}$ en joules <details><summary>Réponse</summary>$3\,600\,000\ \mathrm{J}$</details>
9. $1\,500\ \mathrm{W}$ en kilowatts <details><summary>Réponse</summary>$1{,}5\ \mathrm{kW}$</details>
10. $30\ \mathrm{min}$ en heures <details><summary>Réponse</summary>$0{,}5\ \mathrm{h}$</details>
11. $10\ \mathrm{kWh}$ à $0{,}20$ € le kilowattheure <details><summary>Réponse</summary>$10 \times  0{,}20 = 2$ €</details>
12. Que mesure le compteur électrique ? <details><summary>Réponse</summary>L'énergie, en $\mathrm{kWh}$</details>
13. Puissances de $100\ \mathrm{W}$ et $60\ \mathrm{W}$ en même temps <details><summary>Réponse</summary>$100 + 60 = 160\ \mathrm{W}$</details>
14. Rôle d'un disjoncteur <details><summary>Réponse</summary>Couper le courant en cas de surintensité</details>

# Fiches méthodes

## Calculer une énergie électrique

1. Repérer la puissance $P$ et la durée $t$.
2. Choisir l'unité du résultat. Pour des **joules** : $P$ en $\mathrm{W}$ et $t$ en $\mathrm{s}$. Pour des **kilowattheures** : $P$ en $\mathrm{kW}$ et $t$ en $\mathrm{h}$.
3. Convertir, puis calculer $E = P \times  t$.
4. Pour passer de l'un à l'autre : $1\ \mathrm{kWh} = 3\,600\,000\ \mathrm{J}$.

**Exemple d'application.** Lampe de $20\ \mathrm{W}$ pendant $3\ \mathrm{h}$ : $E = 0{,}020 \times  3 = 0{,}06\ \mathrm{kWh}$, soit $0{,}06 \times  3\,600\,000 = 216\,000\ \mathrm{J}$.

## Calculer le coût d'utilisation d'un appareil

1. Convertir la puissance en $\mathrm{kW}$.
2. Calculer la durée totale d'utilisation en heures.
3. Calculer l'énergie en $\mathrm{kWh}$ : $E = P \times  t$.
4. Multiplier par le prix du kilowattheure.

**Exemple d'application.** Téléviseur de $100\ \mathrm{W}$, $3\ \mathrm{h}$ par jour pendant $365$ jours, à $0{,}20$ € : $t = 3 \times  365 = 1\,095\ \mathrm{h}$ ; $E = 0{,}100 \times  1\,095 = 109{,}5\ \mathrm{kWh}$ ; coût : $109{,}5 \times  0{,}20 = 21{,}90$ €.

## Vérifier qu'une multiprise n'est pas en surcharge

1. Additionner les puissances de tous les appareils branchés.
2. Calculer l'intensité totale : $I = \dfrac{P_{\text{totale}}}{U}$, avec $U = 230\ \mathrm{V}$.
3. Comparer à l'intensité maximale inscrite sur la multiprise (souvent $16\ \mathrm{A}$).
4. Conclure : si l'intensité est supérieure, il y a danger.

**Exemple d'application.** Appareils de $1\,200\ \mathrm{W}$ et $900\ \mathrm{W}$ : $\dfrac{1200 + 900}{230} \approx  9{,}1\ \mathrm{A}$. C'est moins de $16\ \mathrm{A}$ : pas de surcharge.
