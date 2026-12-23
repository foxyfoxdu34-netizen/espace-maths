# Cours

## 1. Circuits en série et en dérivation

Un circuit électrique comporte un **générateur** (pile, batterie, prise) et des **récepteurs** (lampe, moteur, résistance…) reliés par des fils. Le courant ne circule que si le circuit est **fermé**. Par convention, il sort de la borne $+$ du générateur et y revient par la borne $-$.

- Dipôles **en série** : ils sont branchés les uns à la suite des autres et forment une **seule boucle**.
- Dipôles **en dérivation** (ou en parallèle) : ils sont branchés aux bornes l'un de l'autre et forment **plusieurs boucles**.

Vocabulaire du circuit en dérivation :

- un **nœud** est un point où se rejoignent au moins trois fils ;
- la **branche principale** contient le générateur ;
- les **branches dérivées** contiennent les récepteurs.

| | En série | En dérivation |
|---|---|---|
| Une lampe grille | toutes s'éteignent | les autres restent allumées |
| Exemple | interrupteur et lampe | appareils d'une maison |

> **Exemple.** Dans une maison, débrancher la télévision n'éteint pas le réfrigérateur : les appareils sont branchés en dérivation.

## 2. L'intensité et la tension

| Grandeur | Intensité du courant $I$ | Tension $U$ |
|---|---|---|
| Unité | ampère ($\mathrm{A}$) | volt ($\mathrm{V}$) |
| Appareil | **ampèremètre** | **voltmètre** |
| Branchement | en **série** | en **dérivation** |

- L'intensité mesure le « débit » des charges électriques qui circulent. $1\ \mathrm{A} = 1\,000\ \mathrm{mA}$.
- La tension existe **entre deux points** du circuit. Elle peut exister sans courant : aux bornes d'une pile non branchée, elle n'est pas nulle.

> **Exemple.** Un ampèremètre placé à côté d'une lampe, dans la même boucle, indique $0{,}25\ \mathrm{A}$, soit $250\ \mathrm{mA}$. Un voltmètre branché aux bornes de cette lampe indique $6\ \mathrm{V}$.

## 3. Lois du circuit en série

Dans un circuit en **série** :

- **Unicité de l'intensité** : l'intensité est la même en tout point du circuit.

$$I_1 = I_2 = I_3$$

- **Additivité des tensions** : la tension aux bornes du générateur est égale à la somme des tensions aux bornes des récepteurs.

$$U_{\text{générateur}} = U_1 + U_2$$

L'ordre des dipôles ne change ni l'intensité ni les tensions.

> **Exemple.** Une pile de $9\ \mathrm{V}$ alimente une lampe et un moteur en série. Si la tension aux bornes de la lampe est de $3{,}5\ \mathrm{V}$, celle aux bornes du moteur est $9 - 3{,}5 = 5{,}5\ \mathrm{V}$.

## 4. Lois du circuit en dérivation

Dans un circuit en **dérivation** :

- **Unicité des tensions** : la tension est la même aux bornes de dipôles branchés en dérivation.

$$U_{\text{générateur}} = U_1 = U_2$$

- **Additivité des intensités** : l'intensité dans la branche principale est égale à la somme des intensités dans les branches dérivées.

$$I = I_1 + I_2$$

> **Exemple.** Deux lampes en dérivation sont traversées par $I_1 = 0{,}30\ \mathrm{A}$ et $I_2 = 0{,}20\ \mathrm{A}$. Le générateur délivre $I = 0{,}30 + 0{,}20 = 0{,}50\ \mathrm{A}$.

## 5. Court-circuit et sécurité

Un dipôle est en **court-circuit** quand ses deux bornes sont reliées directement par un fil. Court-circuiter un **générateur** est très dangereux : l'intensité devient très grande, les fils chauffent, un incendie peut se déclarer.

Dans une maison ($230\ \mathrm{V}$) :

- plus on branche d'appareils en dérivation, plus l'intensité dans la branche principale est grande (**additivité des intensités**) : c'est la **surintensité** ;
- les **fusibles** et les **disjoncteurs** coupent le circuit quand l'intensité est trop grande ;
- le **disjoncteur différentiel** et la **prise de terre** protègent les personnes ;
- une tension supérieure à $24\ \mathrm{V}$ peut être dangereuse pour le corps humain, surtout s'il est mouillé.

> **Exemple.** Quatre appareils traversés par $8$, $5$, $4$ et $2\ \mathrm{A}$ sont branchés sur la même multiprise. Elle est traversée par $8 + 5 + 4 + 2 = 19\ \mathrm{A}$, plus que les $16\ \mathrm{A}$ permis : elle risque de fondre.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Série ou dérivation ?

Pour chaque situation, dire si les dipôles sont en série ou en dérivation.

1. Dans une guirlande, une lampe grille et toutes s'éteignent.
2. Les deux phares d'une voiture : l'un grille, l'autre continue d'éclairer.
3. Un interrupteur commande une lampe.
4. Une bouilloire et un grille-pain sont branchés dans la cuisine.

<details><summary>Corrigé</summary>

1. Série. 2. Dérivation. 3. Série. 4. Dérivation.

</details>

### Exercice 2 · ★☆☆☆☆ — Choisir l'appareil

Recopier et compléter.

1. L'intensité se mesure avec un …, branché en … .
2. La tension se mesure avec un …, branché en … .
3. $0{,}35\ \mathrm{A} =$ … $\mathrm{mA}$ ; $80\ \mathrm{mA} =$ … $\mathrm{A}$.

<details><summary>Corrigé</summary>

1. **ampèremètre**, branché en **série**.
2. **voltmètre**, branché en **dérivation**.
3. $0{,}35 \times  1\,000 = 350\ \mathrm{mA}$ ; $80 \div 1\,000 = 0{,}08\ \mathrm{A}$.

</details>

### Exercice 3 · ★★☆☆☆ — Un circuit en série

Une pile de $4{,}5\ \mathrm{V}$ alimente deux lampes en série, $L_1$ et $L_2$. On mesure $I = 0{,}15\ \mathrm{A}$ à la sortie de la pile et $U_1 = 2{,}0\ \mathrm{V}$ aux bornes de $L_1$.

1. Quelle est l'intensité du courant qui traverse $L_1$ ? Et $L_2$ ? Quelle loi utilise-t-on ?
2. Calculer la tension $U_2$ aux bornes de $L_2$.
3. On échange les places de $L_1$ et $L_2$. Que devient $U_1$ ?

<details><summary>Corrigé</summary>

1. $0{,}15\ \mathrm{A}$ pour les deux : unicité de l'intensité dans un circuit en série.
2. $U_2 = 4{,}5 - 2{,}0 = 2{,}5\ \mathrm{V}$ (additivité des tensions).
3. Rien ne change : $U_1 = 2{,}0\ \mathrm{V}$.

</details>

### Exercice 4 · ★★★☆☆ — Un circuit en dérivation

Un générateur de $12\ \mathrm{V}$ alimente trois lampes branchées en dérivation. L'intensité dans la branche principale est $I = 1{,}2\ \mathrm{A}$. On mesure $I_1 = 0{,}50\ \mathrm{A}$ et $I_2 = 0{,}30\ \mathrm{A}$.

1. Quelle est la tension aux bornes de chaque lampe ?
2. Calculer $I_3$.
3. On dévisse la lampe $L_3$. Quelle est la nouvelle intensité dans la branche principale ?

<details><summary>Corrigé</summary>

1. $12\ \mathrm{V}$ aux bornes de chacune : unicité des tensions en dérivation.
2. $I_3 = 1{,}2 - 0{,}50 - 0{,}30 = 0{,}40\ \mathrm{A}$.
3. $L_1$ et $L_2$ fonctionnent comme avant : $I = 0{,}50 + 0{,}30 = 0{,}80\ \mathrm{A}$.

</details>

### Exercice 5 · ★★★☆☆ — La panne

Un circuit en série comporte une pile de $6\ \mathrm{V}$, un interrupteur fermé et deux lampes identiques. Rien ne s'allume. Une élève mesure les tensions avec un voltmètre : pile $6\ \mathrm{V}$ ; interrupteur $0\ \mathrm{V}$ ; lampe $L_1$ $0\ \mathrm{V}$ ; lampe $L_2$ $6\ \mathrm{V}$.

1. La pile est-elle usée ?
2. Quelle serait la tension aux bornes de chaque lampe si tout fonctionnait ?
3. Un dipôle « grillé » se comporte comme un interrupteur ouvert, aux bornes duquel on mesure toute la tension du générateur. Quel est le dipôle en panne ?
4. Pourquoi l'autre lampe est-elle éteinte alors qu'elle n'est pas en panne ?

<details><summary>Corrigé</summary>

1. Non : la tension à ses bornes est bien de $6\ \mathrm{V}$.
2. Les lampes sont identiques : $\dfrac{6}{2} = 3\ \mathrm{V}$ chacune.
3. La lampe $L_2$.
4. Le circuit est ouvert au niveau de $L_2$ : aucun courant ne circule dans la boucle unique.

</details>

### Exercice 6 · ★★★★☆ — Un circuit mixte

Une pile de $9{,}0\ \mathrm{V}$ est reliée à une lampe $L_1$, en série avec un ensemble de deux lampes identiques $L_2$ et $L_3$ branchées en dérivation. On mesure $U_1 = 5{,}0\ \mathrm{V}$ et $I_1 = 0{,}40\ \mathrm{A}$.

1. Quelle est l'intensité du courant délivré par la pile ?
2. Calculer l'intensité qui traverse $L_2$ et $L_3$.
3. Calculer la tension aux bornes de $L_2$, puis de $L_3$.
4. On dévisse $L_1$. Que se passe-t-il ?

<details><summary>Corrigé</summary>

1. $L_1$ est en série avec la pile : $I = I_1 = 0{,}40\ \mathrm{A}$.
2. Les lampes sont identiques, le courant se partage en deux parts égales : $\dfrac{0{,}40}{2} = 0{,}20\ \mathrm{A}$.
3. $9{,}0 - 5{,}0 = 4{,}0\ \mathrm{V}$. $L_2$ et $L_3$ sont en dérivation : $4{,}0\ \mathrm{V}$ aux bornes de chacune.
4. Tout s'éteint : la branche principale est ouverte.

</details>

### Exercice 7 · ★★★★★ — L'installation d'une cuisine

Dans une cuisine ($230\ \mathrm{V}$), la même ligne, protégée par un disjoncteur de $20\ \mathrm{A}$, alimente plusieurs prises.

| Appareil | four à micro-ondes | bouilloire | cafetière | grille-pain |
|---|---|---|---|---|
| Intensité ($\mathrm{A}$) | $5{,}2$ | $9{,}6$ | $4{,}3$ | $3{,}9$ |

1. Comment les appareils sont-ils branchés entre eux ? Donner deux raisons.
2. Quelle est la tension aux bornes de chaque appareil ?
3. La bouilloire, la cafetière et le grille-pain fonctionnent ensemble. Calculer l'intensité dans la ligne. Le disjoncteur se déclenche-t-il ?
4. On met aussi le micro-ondes en marche. Que se passe-t-il ?
5. Où le disjoncteur est-il placé par rapport aux appareils ? Pourquoi ?
6. Quelqu'un propose de remplacer le disjoncteur par un modèle de $32\ \mathrm{A}$ sans changer les fils. Pourquoi est-ce dangereux ?

<details><summary>Corrigé</summary>

1. En **dérivation** : chaque appareil fonctionne indépendamment des autres et reçoit la tension de $230\ \mathrm{V}$.
2. $230\ \mathrm{V}$.
3. $9{,}6 + 4{,}3 + 3{,}9 = 17{,}8\ \mathrm{A}$. C'est moins de $20\ \mathrm{A}$ : il ne se déclenche pas.
4. $17{,}8 + 5{,}2 = 23{,}0\ \mathrm{A}$ : plus de $20\ \mathrm{A}$, le disjoncteur coupe le circuit.
5. Dans la **branche principale**, en série : il est traversé par la somme des intensités et peut tout couper.
6. Les fils sont prévus pour $20\ \mathrm{A}$. Avec $32\ \mathrm{A}$, ils chaufferaient trop sans que rien ne coupe le courant : risque d'**incendie**.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Unité de l'intensité <details><summary>Réponse</summary>L'ampère ($\mathrm{A}$)</details>
2. Unité de la tension <details><summary>Réponse</summary>Le volt ($\mathrm{V}$)</details>
3. Branchement d'un ampèremètre <details><summary>Réponse</summary>En série</details>
4. Branchement d'un voltmètre <details><summary>Réponse</summary>En dérivation</details>
5. En série, l'intensité est… <details><summary>Réponse</summary>la même partout</details>
6. En dérivation, la tension est… <details><summary>Réponse</summary>la même aux bornes de chaque branche</details>
7. Série : $U_1 = 4\ \mathrm{V}$ et $U_2 = 5\ \mathrm{V}$. Tension du générateur ? <details><summary>Réponse</summary>$4 + 5 = 9\ \mathrm{V}$</details>
8. Dérivation : $I_1 = 0{,}2\ \mathrm{A}$ et $I_2 = 0{,}5\ \mathrm{A}$. $I$ ? <details><summary>Réponse</summary>$0{,}2 + 0{,}5 = 0{,}7\ \mathrm{A}$</details>
9. Dérivation : $I = 0{,}9\ \mathrm{A}$ et $I_1 = 0{,}6\ \mathrm{A}$. $I_2$ ? <details><summary>Réponse</summary>$0{,}9 - 0{,}6 = 0{,}3\ \mathrm{A}$</details>
10. $450\ \mathrm{mA}$ en ampères <details><summary>Réponse</summary>$0{,}45\ \mathrm{A}$</details>
11. Un point où se rejoignent au moins trois fils <details><summary>Réponse</summary>Un nœud</details>
12. Dans une maison, les appareils sont branchés… <details><summary>Réponse</summary>en dérivation</details>
13. Tension du secteur en France <details><summary>Réponse</summary>$230\ \mathrm{V}$</details>
14. Appareil qui coupe le circuit si l'intensité est trop grande <details><summary>Réponse</summary>Le disjoncteur ou le fusible</details>

# Fiches méthodes

## Reconnaître un montage en série ou en dérivation

1. Partir de la borne $+$ du générateur et suivre le fil avec le doigt.
2. Si on revient à la borne $-$ sans jamais avoir à choisir un chemin, il n'y a qu'une boucle : montage **en série**.
3. Si on rencontre un **nœud** (choix entre plusieurs chemins), il y a une **dérivation**.
4. Vérifier en imaginant qu'on dévisse une lampe : si l'autre reste allumée, elles sont en dérivation.

**Exemple d'application.** Un moteur et une lampe reliés chacun directement aux deux bornes de la pile : deux boucles, donc montage en dérivation.

## Appliquer les lois des intensités

1. Identifier le type de montage.
2. **En série** : écrire que toutes les intensités sont égales.
3. **En dérivation** : repérer un nœud, puis écrire : intensité de la branche principale = somme des intensités des branches dérivées.
4. Convertir toutes les intensités dans la même unité, puis calculer.

**Exemple d'application.** $I = 0{,}8\ \mathrm{A}$ et $I_1 = 300\ \mathrm{mA} = 0{,}3\ \mathrm{A}$ en dérivation : $I_2 = 0{,}8 - 0{,}3 = 0{,}5\ \mathrm{A}$.

## Appliquer les lois des tensions

1. Identifier le type de montage.
2. **En série** : tension du générateur = somme des tensions des récepteurs.
3. **En dérivation** : toutes les tensions sont égales.
4. Isoler la tension cherchée et calculer.

**Exemple d'application.** Pile de $6\ \mathrm{V}$, lampe ($2{,}5\ \mathrm{V}$) et résistance en série : tension aux bornes de la résistance $6 - 2{,}5 = 3{,}5\ \mathrm{V}$.
