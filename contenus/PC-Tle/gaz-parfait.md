# Cours

## 1. Grandeurs macroscopiques et échelle microscopique

Un gaz est formé d'entités (molécules, atomes) très éloignées les unes des autres, en **mouvement désordonné** incessant. Les grandeurs mesurables à notre échelle traduisent ce comportement microscopique :

- **Masse volumique** $\rho = \dfrac{m}{V}$ ($\mathrm{kg\cdot m^{-3}}$) : liée au **nombre d'entités par unité de volume** et à leur masse.
- **Pression** $P$ ($\mathrm{Pa}$) : liée aux **chocs** des entités sur les parois ; plus les chocs sont nombreux et violents, plus la pression est grande. $1\ \mathrm{bar} = 10^5\ \mathrm{Pa}$.
- **Température thermodynamique** $T$ ($\mathrm{K}$) : liée à l'**agitation** des entités (leur énergie cinétique moyenne). $T(\mathrm{K}) = \theta(\mathrm{°C}) + 273{,}15$. Au **zéro absolu** ($0\ \mathrm{K}$), l'agitation est minimale.

## 2. Modèle et équation d'état du gaz parfait

Le **modèle du gaz parfait** suppose les entités **ponctuelles** et **sans interaction** entre elles (sauf lors des chocs). Il décrit bien les gaz réels à **faible pression**.

**Équation d'état :**

$$P\,V = n\,R\,T$$

| Grandeur | Unité SI |
|---|---|
| $P$ pression | pascal ($\mathrm{Pa}$) |
| $V$ volume | $\mathrm{m^3}$ |
| $n$ quantité de matière | $\mathrm{mol}$ |
| $T$ température | kelvin ($\mathrm{K}$) |
| $R = 8{,}314\ \mathrm{J\cdot K^{-1}\cdot mol^{-1}}$ | constante des gaz parfaits |

**Conséquences :**

- à $n$ et $T$ fixés : $PV = \text{cste}$ (**loi de Mariotte**, vue en première) ;
- à $n$ et $V$ fixés : $\dfrac{P}{T} = \text{cste}$ ;
- à $n$ et $P$ fixés : $\dfrac{V}{T} = \text{cste}$ ;
- **volume molaire** $V_m = \dfrac{V}{n} = \dfrac{RT}{P}$ : le même pour tous les gaz parfaits ($\approx 22{,}4\ \mathrm{L\cdot mol^{-1}}$ à $0\ \mathrm{°C}$ et $1{,}013\ \mathrm{bar}$, $\approx 24\ \mathrm{L\cdot mol^{-1}}$ à $20\ \mathrm{°C}$) ;
- masse volumique : $\rho = \dfrac{m}{V} = \dfrac{nM}{V} = \dfrac{PM}{RT}$.

> **Exemple.** L'air ($M = 29\ \mathrm{g\cdot mol^{-1}}$) à $1{,}013 \times 10^5\ \mathrm{Pa}$ et $20\ \mathrm{°C}$ : $\rho = \dfrac{1{,}013 \times 10^5 \times 29 \times 10^{-3}}{8{,}314 \times 293} \approx 1{,}2\ \mathrm{kg\cdot m^{-3}}$.

## 3. Limites du modèle

Le modèle du gaz parfait **n'est plus valable** :

- à **haute pression** : les entités sont proches, leur volume propre et leurs **interactions** ne sont plus négligeables ;
- à **basse température**, près de la liquéfaction : les interactions deviennent importantes.

On le constate quand $\dfrac{PV}{nT}$ s'écarte nettement de $R$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Convertir : a) $25\ \mathrm{°C}$ en kelvins ; b) $2{,}5\ \mathrm{bar}$ en pascals ; c) $500\ \mathrm{mL}$ en $\mathrm{m^3}$.

<details><summary>Corrigé</summary>

a) $298\ \mathrm{K}$ (298,15). b) $2{,}5 \times 10^5\ \mathrm{Pa}$. c) $5{,}00 \times 10^{-4}\ \mathrm{m^3}$.

</details>

### Exercice 2 · ★★☆☆☆

Calculer la pression de $0{,}50\ \mathrm{mol}$ de gaz parfait enfermé dans un récipient de $10\ \mathrm{L}$ à $300\ \mathrm{K}$.

<details><summary>Corrigé</summary>

$P = \dfrac{nRT}{V} = \dfrac{0{,}50 \times 8{,}314 \times 300}{10 \times 10^{-3}} \approx 1{,}25 \times 10^5\ \mathrm{Pa}$.

</details>

### Exercice 3 · ★★☆☆☆

Un pneu est gonflé à $2{,}2 \times 10^5\ \mathrm{Pa}$ à $20\ \mathrm{°C}$. Après un long trajet, l'air du pneu est à $50\ \mathrm{°C}$. Quelle est la nouvelle pression (volume supposé constant) ?

<details><summary>Corrigé</summary>

À $n$ et $V$ constants : $\dfrac{P_2}{T_2} = \dfrac{P_1}{T_1}$, $P_2 = 2{,}2 \times 10^5 \times \dfrac{323}{293} \approx 2{,}4 \times 10^5\ \mathrm{Pa}$.

</details>

### Exercice 4 · ★★★☆☆

Une bouteille d'hélium de $50\ \mathrm{L}$ contient du gaz à $200\ \mathrm{bar}$ et $20\ \mathrm{°C}$. Calculer la quantité de matière puis la masse d'hélium ($M = 4{,}0\ \mathrm{g\cdot mol^{-1}}$), en supposant le gaz parfait. Ce modèle est-il fiable ici ?

<details><summary>Corrigé</summary>

$n = \dfrac{PV}{RT} = \dfrac{200 \times 10^5 \times 50 \times 10^{-3}}{8{,}314 \times 293} \approx 4{,}1 \times 10^2\ \mathrm{mol}$, $m \approx 1{,}6\ \mathrm{kg}$. À $200\ \mathrm{bar}$, la pression est élevée : le modèle n'est qu'approché.

</details>

### Exercice 5 · ★★★☆☆

Expliquer, à l'échelle microscopique, pourquoi la pression d'un gaz enfermé augmente quand on le chauffe.

<details><summary>Corrigé</summary>

Quand la température augmente, l'agitation des entités augmente : elles frappent les parois plus souvent et avec plus de vitesse. Les forces exercées sur les parois augmentent, donc la pression aussi.

</details>

### Exercice 6 · ★★★★☆

Montrer que la masse volumique d'un gaz parfait s'écrit $\rho = \dfrac{PM}{RT}$. Calculer celle de l'air ($M = 29\ \mathrm{g\cdot mol^{-1}}$) à $1{,}013 \times 10^5\ \mathrm{Pa}$ et $20\ \mathrm{°C}$. Expliquer pourquoi une montgolfière s'élève.

<details><summary>Corrigé</summary>

$\rho = \dfrac{m}{V} = \dfrac{nM}{V}$ et $\dfrac{n}{V} = \dfrac{P}{RT}$, d'où $\rho = \dfrac{PM}{RT} \approx 1{,}2\ \mathrm{kg\cdot m^{-3}}$.
Dans le ballon, l'air chauffé (à la même pression) est moins dense : la poussée d'Archimède exercée par l'air extérieur dépasse le poids du ballon.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Équation d'état du gaz parfait <details><summary>Réponse</summary>$PV = nRT$</details>
2. Valeur de $R$ <details><summary>Réponse</summary>$8{,}314\ \mathrm{J\cdot K^{-1}\cdot mol^{-1}}$</details>
3. Unité de $V$ dans $PV = nRT$ <details><summary>Réponse</summary>$\mathrm{m^3}$</details>
4. $0\ \mathrm{°C}$ en kelvins <details><summary>Réponse</summary>$273{,}15\ \mathrm{K}$</details>
5. $1\ \mathrm{bar}$ en pascals <details><summary>Réponse</summary>$10^5\ \mathrm{Pa}$</details>
6. Hypothèses du modèle du gaz parfait <details><summary>Réponse</summary>Entités ponctuelles, sans interaction</details>
7. Origine microscopique de la pression <details><summary>Réponse</summary>Les chocs des entités sur les parois</details>
8. Signification microscopique de la température <details><summary>Réponse</summary>Agitation des entités</details>
9. $T$ doublée à $V$ et $n$ fixés : $P$… <details><summary>Réponse</summary>double</details>
10. Quand le modèle est-il mis en défaut ? <details><summary>Réponse</summary>Haute pression, basse température</details>
11. $1\ \mathrm{L}$ en $\mathrm{m^3}$ <details><summary>Réponse</summary>$10^{-3}\ \mathrm{m^3}$</details>

# Fiches méthodes

## Exploiter l'équation d'état

1. Faire la liste des grandeurs connues et de l'inconnue.
2. **Convertir en SI** : $P$ en $\mathrm{Pa}$, $V$ en $\mathrm{m^3}$, $T$ en $\mathrm{K}$.
3. Isoler l'inconnue : $n = \dfrac{PV}{RT}$, $P = \dfrac{nRT}{V}$, etc.
4. Si le gaz passe d'un état 1 à un état 2 avec $n$ constant : $\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}$ (pas besoin de $R$).

## Discuter la validité du modèle

- Comparer $\dfrac{PV}{nT}$ à $R$ pour des mesures à différentes pressions.
- Repérer les conditions extrêmes : pression de plusieurs dizaines de bars, température proche de la liquéfaction.
