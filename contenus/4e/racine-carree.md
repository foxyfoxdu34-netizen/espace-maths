# Cours

## 1. Définition de la racine carrée

**Définition.** Soit $a$ un nombre positif. La **racine carrée** de $a$, notée $\sqrt{a}$, est le nombre **positif** dont le carré est égal à $a$.

> **Exemple.** $\sqrt{49} = 7$, car $7^2 = 49$ et $7$ est positif. De même, $\sqrt{0{,}25} = 0{,}5$, car $0{,}5^2 = 0{,}25$.

**Avec un carré.** Si un carré a pour aire $a$, alors son côté mesure $\sqrt{a}$.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><svg viewBox="0 0 178 166" width="178" height="166" role="img" aria-label="Carré d'aire a et de côté racine carrée de a" style="max-width:100%;min-width:178px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13"><g transform="translate(34 28)"><line x1="0" y1="0" x2="110" y2="0" stroke="#1e2333" stroke-width="2" /><line x1="110" y1="0" x2="110" y2="110" stroke="#1e2333" stroke-width="2" /><line x1="110" y1="110" x2="0" y2="110" stroke="#1e2333" stroke-width="2" /><line x1="0" y1="110" x2="0" y2="0" stroke="#1e2333" stroke-width="2" /><text x="55" y="60" fill="#27489b" text-anchor="middle" >aire a</text><text x="128" y="60" fill="#27489b" text-anchor="middle" >√a</text><text x="55" y="130" fill="#27489b" text-anchor="middle" >√a</text></g></svg></div>

> **Attention.** $\sqrt{-9}$ n'existe pas : le carré d'un nombre n'est jamais négatif. En revanche, $-\sqrt{9} = -3$ existe.

## 2. Propriétés

**Propriété.** Pour tout nombre positif $a$ :
$$\sqrt{a} \geq 0 \qquad \left(\sqrt{a}\right)^2 = a \qquad \sqrt{a^2} = a.$$

*Démonstration.* Les deux premières égalités sont la définition. Pour la troisième : $a$ est un nombre positif dont le carré est $a^2$, c'est donc la racine carrée de $a^2$.

> **Exemple.** $\left(\sqrt{5}\right)^2 = 5$ ; $\sqrt{13^2} = 13$ ; $\sqrt{(-4)^2} = \sqrt{16} = 4$.

## 3. Carrés parfaits

**Définition.** Un **carré parfait** est le carré d'un nombre entier. Sa racine carrée est un nombre entier.

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $n^2$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ |

| $n$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
|---|---|---|---|---|---|---|
| $n^2$ | $49$ | $64$ | $81$ | $100$ | $121$ | $144$ |

Il faut connaître ces résultats dans les deux sens : $11^2 = 121$ et $\sqrt{121} = 11$.

## 4. Encadrer une racine carrée

**Propriété.** Deux nombres positifs sont rangés dans le même ordre que leurs carrés. Si $a$ et $b$ sont positifs et $a < b$, alors $\sqrt{a} < \sqrt{b}$.

> **Exemple.** Encadrer $\sqrt{30}$ par deux entiers consécutifs. $25 < 30 < 36$, donc $\sqrt{25} < \sqrt{30} < \sqrt{36}$, c'est-à-dire $5 < \sqrt{30} < 6$.

**Affiner.** On teste des décimaux : $5{,}4^2 = 29{,}16$ et $5{,}5^2 = 30{,}25$, donc $5{,}4 < \sqrt{30} < 5{,}5$.

**Calculatrice.** La touche $\sqrt{\phantom{x}}$ donne souvent une valeur **approchée** : $\sqrt{30} \approx 5{,}48$ au centième près. La valeur **exacte** s'écrit $\sqrt{30}$.

## 5. Des nombres qui ne sont pas décimaux

**Propriété.** $\sqrt{2}$ n'est pas un nombre décimal.

*Démonstration (par l'absurde).* $1^2 < 2 < 2^2$, donc $1 < \sqrt{2} < 2$ : $\sqrt{2}$ n'est pas un entier.

Supposons que $\sqrt{2}$ soit un nombre décimal. Son écriture a alors une partie décimale qui se termine par un chiffre différent de $0$ : $1$, $2$, $3$, … ou $9$.

Son carré se termine par le chiffre des unités du carré de ce dernier chiffre. Or :

| Dernier chiffre | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
|---|---|---|---|---|---|---|---|---|---|
| Son carré finit par | $1$ | $4$ | $9$ | $6$ | $5$ | $6$ | $9$ | $4$ | $1$ |

Ce n'est jamais $0$ : le carré de $\sqrt{2}$ aurait donc encore des chiffres après la virgule. C'est impossible, car ce carré vaut $2$. La supposition est fausse : $\sqrt{2}$ n'est pas décimal.

On peut même démontrer que $\sqrt{2}$ n'est pas un nombre rationnel : on dit qu'il est **irrationnel**.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Racines à connaître

Donner la valeur de $\sqrt{64}$, $\sqrt{144}$, $\sqrt{1}$, $\sqrt{0}$ et $\sqrt{100}$.

<details><summary>Corrigé</summary>

$8$ ; $12$ ; $1$ ; $0$ ; $10$.

</details>

### Exercice 2 · ★☆☆☆☆ — Utiliser la définition

Calculer.

- a) $\left(\sqrt{17}\right)^2$
- b) $\sqrt{6^2}$
- c) $\sqrt{0{,}09}$
- d) $\sqrt{\dfrac{25}{49}}$

<details><summary>Corrigé</summary>

a) $17$ ; b) $6$ ; c) $0{,}3$, car $0{,}3^2 = 0{,}09$ ; d) $\dfrac{5}{7}$, car $\left(\dfrac{5}{7}\right)^2 = \dfrac{25}{49}$.

</details>

### Exercice 3 · ★★☆☆☆ — Encadrer

Encadrer chaque nombre par deux entiers consécutifs.

- a) $\sqrt{20}$
- b) $\sqrt{75}$
- c) $\sqrt{130}$

<details><summary>Corrigé</summary>

a) $16 < 20 < 25$, donc $4 < \sqrt{20} < 5$.

b) $64 < 75 < 81$, donc $8 < \sqrt{75} < 9$.

c) $121 < 130 < 144$, donc $11 < \sqrt{130} < 12$.

</details>

### Exercice 4 · ★★☆☆☆ — Existe ou n'existe pas

Dire si le nombre existe et, si oui, le calculer.

- a) $\sqrt{-25}$
- b) $-\sqrt{25}$
- c) $\sqrt{(-5)^2}$
- d) $\sqrt{9 - 13}$

<details><summary>Corrigé</summary>

a) N'existe pas : $-25$ est négatif.

b) Existe : $-5$.

c) Existe : $\sqrt{25} = 5$.

d) N'existe pas : $9 - 13 = -4$ est négatif.

</details>

### Exercice 5 · ★★☆☆☆ — Le terrain carré

Un terrain carré a une aire de $169$ m². Quelle longueur de clôture faut-il pour en faire le tour ?

<details><summary>Corrigé</summary>

Le côté mesure $\sqrt{169} = 13$ m, car $13^2 = 169$. Le périmètre est $4 \times 13 = 52$ m.

</details>

### Exercice 6 · ★★★☆☆ — Comparer sans calculatrice

1. Ranger dans l'ordre croissant : $6$ ; $\sqrt{40}$ ; $\sqrt{33}$ ; $5{,}5$.
2. Quels nombres entiers sont compris entre $\sqrt{10}$ et $\sqrt{60}$ ?

<details><summary>Corrigé</summary>

1. On compare les carrés : $36$ ; $40$ ; $33$ ; $30{,}25$. Donc $5{,}5 < \sqrt{33} < 6 < \sqrt{40}$.
2. $3 < \sqrt{10} < 4$ et $7 < \sqrt{60} < 8$ : les entiers sont $4$, $5$, $6$ et $7$.

</details>

### Exercice 7 · ★★★☆☆ — Calculer avec des racines

Calculer.

- a) $\sqrt{9} + \sqrt{16}$
- b) $\sqrt{9 + 16}$
- c) $3 \times \sqrt{36} - 5$
- d) $\left(\sqrt{7}\right)^2 - \sqrt{4}$

Que montrent les questions a) et b) ?

<details><summary>Corrigé</summary>

a) $3 + 4 = 7$.

b) $\sqrt{25} = 5$.

c) $3 \times 6 - 5 = 13$.

d) $7 - 2 = 5$.

La racine carrée d'une somme n'est pas égale à la somme des racines carrées.

</details>

### Exercice 8 · ★★★☆☆ — Approcher une racine carrée

1. Encadrer $\sqrt{7}$ par deux entiers consécutifs.
2. Calculer $2{,}6^2$ et $2{,}7^2$. En déduire un encadrement plus précis.
3. Calculer $2{,}64^2$ et $2{,}65^2$. Donner la valeur de $\sqrt{7}$ arrondie au dixième.

<details><summary>Corrigé</summary>

1. $4 < 7 < 9$, donc $2 < \sqrt{7} < 3$.
2. $2{,}6^2 = 6{,}76$ et $2{,}7^2 = 7{,}29$, donc $2{,}6 < \sqrt{7} < 2{,}7$.
3. $2{,}64^2 = 6{,}9696$ et $2{,}65^2 = 7{,}0225$, donc $2{,}64 < \sqrt{7} < 2{,}65$. L'arrondi au dixième est $2{,}6$.

</details>

### Exercice 9 · ★★★★☆ — Doubler l'aire

Un carré a un côté de $5$ cm. On veut construire un carré d'aire double.

1. Lou propose de doubler le côté. A-t-elle raison ?
2. Quel est le côté exact du carré cherché ?
3. Donner un encadrement de ce côté par deux entiers consécutifs.

<details><summary>Corrigé</summary>

1. Non : avec un côté de $10$ cm, l'aire est $100$ cm², soit $4$ fois l'aire de départ ($25$ cm²).
2. L'aire cherchée est $50$ cm², donc le côté mesure $\sqrt{50}$ cm.
3. $49 < 50 < 64$, donc $7 < \sqrt{50} < 8$.

</details>

### Exercice 10 · ★★★★☆ — Un carré dans un carré

Un carré $ABCD$ a pour côté $2$ cm. Ses diagonales le partagent en quatre triangles rectangles superposables.

1. Quelle est l'aire de chacun des quatre triangles ?
2. Avec ces quatre triangles, on construit deux petits carrés identiques. Quelle est l'aire d'un petit carré ? Quel est son côté exact ?
3. En déduire la longueur exacte d'une demi-diagonale de $ABCD$.

<details><summary>Corrigé</summary>

1. L'aire de $ABCD$ est $4$ cm², donc chaque triangle a une aire de $1$ cm².
2. Un petit carré est formé de deux triangles assemblés par leur plus grand côté : son aire est $2$ cm² et son côté mesure $\sqrt{2}$ cm.
3. Le côté du petit carré est un côté de l'angle droit d'un triangle, c'est-à-dire une demi-diagonale de $ABCD$ : elle mesure $\sqrt{2}$ cm.

</details>

### Exercice 11 · ★★★★★ — La racine de 10 n'est pas décimale

1. Montrer que $\sqrt{10}$ n'est pas un nombre entier.
2. En regardant le dernier chiffre après la virgule, démontrer par l'absurde que $\sqrt{10}$ n'est pas un nombre décimal.
3. Une calculatrice affiche $\sqrt{10} = 3{,}16227766$. Que faut-il en penser ?

<details><summary>Corrigé</summary>

1. $9 < 10 < 16$, donc $3 < \sqrt{10} < 4$. Il n'y a pas d'entier strictement compris entre $3$ et $4$.
2. Supposons que $\sqrt{10}$ soit décimal. Comme il n'est pas entier, son écriture se termine, après la virgule, par un chiffre de $1$ à $9$. Le carré de ce chiffre se termine par $1$, $4$, $5$, $6$ ou $9$, jamais par $0$. Le carré de $\sqrt{10}$ aurait donc une partie décimale non nulle. Or il vaut $10$, qui est entier : c'est absurde.
3. C'est une valeur approchée : le nombre affiché est décimal, il ne peut pas être égal à $\sqrt{10}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $9^2$ <details><summary>Réponse</summary>$81$</details>
2. $\sqrt{81}$ <details><summary>Réponse</summary>$9$</details>
3. $\sqrt{36}$ <details><summary>Réponse</summary>$6$</details>
4. $\sqrt{121}$ <details><summary>Réponse</summary>$11$</details>
5. $\sqrt{0}$ <details><summary>Réponse</summary>$0$</details>
6. $\left(\sqrt{3}\right)^2$ <details><summary>Réponse</summary>$3$</details>
7. $\sqrt{8^2}$ <details><summary>Réponse</summary>$8$</details>
8. $\sqrt{0{,}01}$ <details><summary>Réponse</summary>$0{,}1$</details>
9. $-\sqrt{16}$ <details><summary>Réponse</summary>$-4$</details>
10. $\sqrt{-4}$ existe-t-il ? <details><summary>Réponse</summary>Non, $-4$ est négatif.</details>
11. Encadrer $\sqrt{12}$ par deux entiers consécutifs <details><summary>Réponse</summary>$3 < \sqrt{12} < 4$</details>
12. Encadrer $\sqrt{50}$ par deux entiers consécutifs <details><summary>Réponse</summary>$7 < \sqrt{50} < 8$</details>
13. Côté d'un carré d'aire $49$ cm² <details><summary>Réponse</summary>$7$ cm</details>
14. $\sqrt{100} - \sqrt{64}$ <details><summary>Réponse</summary>$2$</details>
15. $\sqrt{100 - 64}$ <details><summary>Réponse</summary>$6$</details>

# Fiches méthodes

## Calculer une racine carrée exacte

1. Vérifier que le nombre sous la racine est positif.
2. Chercher un nombre **positif** dont le carré est ce nombre (table des carrés).
3. S'il n'y en a pas de simple, laisser la réponse exacte sous la forme $\sqrt{a}$.

**Exemple.** $\sqrt{0{,}64} = 0{,}8$, car $0{,}8^2 = 0{,}64$ ; $\sqrt{15}$ reste $\sqrt{15}$.

## Encadrer une racine carrée par deux entiers

1. Trouver les deux carrés parfaits qui entourent le nombre.
2. Prendre les racines carrées : l'ordre est conservé.

**Exemple.** $\sqrt{90}$ : $81 < 90 < 100$, donc $9 < \sqrt{90} < 10$.

## Comparer des nombres avec des racines carrées

1. Vérifier que les nombres sont positifs.
2. Calculer leurs carrés.
3. Ranger les nombres dans le même ordre que leurs carrés.

**Exemple.** $7$ et $\sqrt{48}$ : $7^2 = 49$ et $49 > 48$, donc $7 > \sqrt{48}$.

## Trouver le côté d'un carré connaissant son aire

1. Écrire $c^2 = \text{aire}$, avec $c$ positif.
2. En déduire $c = \sqrt{\text{aire}}$.
3. Donner la valeur exacte, puis un arrondi si on le demande.

**Exemple.** Aire $20$ m² : $c = \sqrt{20}$ m $\approx 4{,}47$ m.
