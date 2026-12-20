# Cours

## 1. Ensembles, appartenance, inclusion

Un **ensemble** est une collection d'**éléments**, décrite **en extension** (liste des éléments), par exemple $E = \{1\,;2\,;3\,;4\,;5\,;6\}$, ou **en compréhension** (par une propriété), par exemple $\{x \in \mathbb{R} \mid x^2 \leq 4\} = [-2\,;2]$.

- $x \in A$ : $x$ **appartient** à $A$ ; $x \notin A$ : $x$ n'appartient pas à $A$.
- $A \subset B$ : $A$ est **inclus** dans $B$ (tout élément de $A$ est dans $B$) ; $A$ est un **sous-ensemble** de $B$.
- L'**ensemble vide**, noté $\varnothing$, ne contient aucun élément.

**Ensembles de nombres.** $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$, et les **intervalles** $[a\,;b]$, $]a\,;b[$, $[a\,;+\infty[$, $]-\infty\,;b]$…

## 2. Intersection, réunion, complémentaire

Soit $A$ et $B$ deux parties d'un ensemble $E$.

**Définitions.**
- **Intersection** $A \cap B$ : éléments qui sont dans $A$ **et** dans $B$.
- **Réunion** $A \cup B$ : éléments qui sont dans $A$ **ou** dans $B$ (éventuellement les deux).
- **Complémentaire** de $A$ dans $E$, noté $\overline{A}$ ou $E \setminus A$ : éléments de $E$ qui ne sont **pas** dans $A$.

En probabilités : « $A$ et $B$ », « $A$ ou $B$ », événement contraire.

> **Exemple.** On lance un dé : $E = \{1\,;2\,;3\,;4\,;5\,;6\}$, $A = \{2\,;4\,;6\}$ (« pair ») et $B = \{4\,;5\,;6\}$ (« au moins 4 »). Alors $A \cap B = \{4\,;6\}$, $A \cup B = \{2\,;4\,;5\,;6\}$ et $\overline{A} = \{1\,;3\,;5\}$.

## 3. Couples et produit cartésien

**Définition.** Le **produit cartésien** $A \times B$ est l'ensemble des **couples** $(a\,;b)$ avec $a \in A$ et $b \in B$. L'ordre compte : $(1\,;2) \neq (2\,;1)$.

Si $A$ a $n$ éléments et $B$ en a $p$, alors $A \times B$ a $n \times p$ éléments.

> **Exemple.** On lance deux dés (un rouge, un bleu). Les issues sont les $6 \times 6 = 36$ couples de $\{1\,;\dots\,;6\}^2$.

## 4. Propositions, connecteurs « et », « ou »

Une **proposition** est un énoncé mathématique qui est soit vrai, soit faux.

- « $P$ **et** $Q$ » est vraie lorsque $P$ et $Q$ sont **toutes les deux** vraies.
- « $P$ **ou** $Q$ » est vraie lorsque **au moins une** des deux est vraie (« ou » inclusif).
- La **négation** de $P$, « non $P$ », est vraie lorsque $P$ est fausse.

**Propriété.** non($P$ et $Q$) est (non $P$) **ou** (non $Q$) ; non($P$ ou $Q$) est (non $P$) **et** (non $Q$).

> **Exemple.** La négation de « $x \geq 2$ et $x < 5$ » (c'est-à-dire $x \in [2\,;5[$) est « $x < 2$ ou $x \geq 5$ » : c'est le complémentaire de $[2\,;5[$.

**Statut des égalités et des lettres.** $(x + 1)^2 = x^2 + 2x + 1$ est une **identité** (vraie pour tout $x$) ; $x^2 + 2x + 1 = 0$ est une **équation** ($x$ est une **inconnue**). Dans $f(x) = mx^2 + 1$, $x$ est une **variable** et $m$ un **paramètre**.

## 5. Quantificateurs et contre-exemple

Les quantificateurs sont **« pour tout »** ($\forall$) et **« il existe »** ($\exists$, au moins un). Ils sont souvent **implicites** : « si $n$ est pair, alors $n^2$ est pair » signifie « **pour tout** entier $n$, … ».

**Négation d'une proposition quantifiée.** On échange « pour tout » et « il existe » et on nie la propriété :
- non(pour tout $x$, $P(x)$) est « il existe $x$ tel que non $P(x)$ » ;
- non(il existe $x$ tel que $P(x)$) est « pour tout $x$, non $P(x)$ ».

**Contre-exemple.** Pour montrer qu'une proposition « pour tout $x$, $P(x)$ » est **fausse**, il suffit de trouver **un** $x$ qui ne vérifie pas $P(x)$.

> **Exemple (suites).** « La suite $(u_n)$ est majorée par $10$ » signifie « pour tout $n \in \mathbb{N}$, $u_n \leq 10$ ». Sa négation : « il existe $n \in \mathbb{N}$ tel que $u_n > 10$ ».

## 6. Implication, réciproque, contraposée, équivalence

**Définitions.** Soit $P$ et $Q$ deux propositions.
- L'**implication** $P \Rightarrow Q$ se lit « si $P$, alors $Q$ ». Elle est fausse seulement quand $P$ est vraie et $Q$ fausse.
- La **réciproque** de $P \Rightarrow Q$ est $Q \Rightarrow P$. Elle peut être fausse même si l'implication est vraie.
- La **contraposée** de $P \Rightarrow Q$ est (non $Q$) $\Rightarrow$ (non $P$). **Elle a toujours la même valeur de vérité que l'implication.**
- Si $P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies, $P$ et $Q$ sont **équivalentes** : $P \iff Q$ (« si et seulement si »).

**Condition nécessaire, condition suffisante.** Quand $P \Rightarrow Q$ est vraie :
- $P$ est une **condition suffisante** pour $Q$ (il suffit que $P$ soit vraie) ;
- $Q$ est une **condition nécessaire** pour $P$ (il faut que $Q$ soit vraie).

> **Exemple (second degré).** Pour $ax^2 + bx + c$ ($a \neq 0$) : « $a$ et $c$ sont de signes contraires » $\Rightarrow$ « $\Delta > 0$ », car $ac < 0$ donne $\Delta = b^2 - 4ac > 0$. La réciproque est fausse : $x^2 - 3x + 2$ a $\Delta = 1 > 0$ avec $a = 1$, $c = 2$. Donc $ac < 0$ est une condition suffisante, mais pas nécessaire, pour avoir deux racines distinctes.

## 7. Types de raisonnement

- **Par contraposée** : pour démontrer $P \Rightarrow Q$, on démontre (non $Q$) $\Rightarrow$ (non $P$).
- **Par disjonction des cas** : on traite séparément plusieurs cas qui couvrent toutes les possibilités.
- **Par l'absurde** : on suppose que la proposition à démontrer est fausse et on aboutit à une contradiction.

> **Exemple (par l'absurde).** Une suite géométrique de premier terme $u_0 = 1$ et de raison $q \neq 1$ n'est pas arithmétique. Sinon, $u_1 - u_0 = u_2 - u_1$, soit $q - 1 = q^2 - q$, d'où $(q - 1)^2 = 0$ et $q = 1$ : contradiction.

# Exercices

### Exercice 1 · ★☆☆☆☆

1. Soit $A = [-3\,;2]$ et $B = \,]0\,;5[$. Déterminer $A \cap B$, $A \cup B$ et le complémentaire $\overline{A}$ de $A$ dans $\mathbb{R}$.
2. Soit $E = \{1\,;2\,;\dots\,;12\}$, $P$ l'ensemble des nombres pairs de $E$ et $T$ celui des multiples de $3$ de $E$. Déterminer $P \cap T$, $P \cup T$ et $\overline{T}$.

<details><summary>Corrigé</summary>

1. $A \cap B = \,]0\,;2]$, $A \cup B = [-3\,;5[$ et $\overline{A} = \,]-\infty\,;-3[\, \cup \,]2\,;+\infty[$.
2. $P = \{2\,;4\,;6\,;8\,;10\,;12\}$ et $T = \{3\,;6\,;9\,;12\}$, donc $P \cap T = \{6\,;12\}$, $P \cup T = \{2\,;3\,;4\,;6\,;8\,;9\,;10\,;12\}$ et $\overline{T} = \{1\,;2\,;4\,;5\,;7\,;8\,;10\,;11\}$.

</details>

### Exercice 2 · ★★☆☆☆

Écrire la négation de chaque proposition.

1. « Pour tout entier naturel $n$, $u_n \leq 5$. »
2. « Il existe un réel $x$ tel que $f(x) = 0$. »
3. « $\Delta > 0$ et $a > 0$. »

<details><summary>Corrigé</summary>

1. « Il existe un entier naturel $n$ tel que $u_n > 5$. »
2. « Pour tout réel $x$, $f(x) \neq 0$. »
3. « $\Delta \leq 0$ ou $a \leq 0$. »

</details>

### Exercice 3 · ★★☆☆☆

Les propositions suivantes sont-elles vraies ou fausses ? Justifier.

1. Pour tout réel $x$, $x^2 + 1 > 2x$.
2. Si une suite est croissante, alors tous ses termes sont positifs.

<details><summary>Corrigé</summary>

1. Faux : pour $x = 1$, $x^2 + 1 = 2$ et $2x = 2$, et $2 > 2$ est faux. (En fait $x^2 + 1 - 2x = (x - 1)^2 \geq 0$, avec égalité seulement en $1$.)
2. Faux : la suite $u_n = n - 5$ est croissante mais $u_0 = -5 < 0$.

</details>

### Exercice 4 · ★★★☆☆

Soit $(u_n)$ une suite.

1. L'implication « si $(u_n)$ est géométrique de raison $2$ et de premier terme $u_0 = 3$, alors $u_2 = 12$ » est-elle vraie ? Écrire sa réciproque ; est-elle vraie ?
2. « $u_1 > u_0$ » est-elle une condition nécessaire, suffisante, pour que $(u_n)$ soit strictement croissante ?

<details><summary>Corrigé</summary>

1. Vraie : $u_2 = u_0 \times 2^2 = 3 \times 4 = 12$. Réciproque : « si $u_2 = 12$, alors $(u_n)$ est géométrique de raison $2$ et de premier terme $3$ ». Fausse : la suite arithmétique $u_n = 6n$ vérifie $u_2 = 12$ mais n'est pas géométrique de raison $2$ ($u_0 = 0$).
2. Condition **nécessaire** : si $(u_n)$ est strictement croissante, alors en particulier $u_1 > u_0$. Elle n'est pas suffisante : la suite $u_n = -(n - 1)^2$ vérifie $u_0 = -1 < u_1 = 0$, mais $u_2 = -1 < u_1$, donc elle n'est pas croissante.

</details>

### Exercice 5 · ★★★☆☆

On lance deux dés équilibrés à six faces, un rouge et un bleu ; une issue est un couple (résultat rouge ; résultat bleu).

1. Combien y a-t-il d'issues ? De quel ensemble sont-elles les éléments ?
2. Soit $A$ : « la somme vaut $7$ » et $B$ : « le dé rouge donne un nombre pair ». Écrire $A$ en extension, puis $A \cap B$.
3. Calculer $P(A)$, $P(B)$ et $P(A \cap B)$. Les événements $A$ et $B$ sont-ils indépendants ?

<details><summary>Corrigé</summary>

1. Les issues sont les $6 \times 6 = 36$ couples (équiprobables) de $\{1\,;\dots\,;6\} \times \{1\,;\dots\,;6\}$.
2. $A = \{(1\,;6)\,,(2\,;5)\,,(3\,;4)\,,(4\,;3)\,,(5\,;2)\,,(6\,;1)\}$ et $A \cap B = \{(2\,;5)\,,(4\,;3)\,,(6\,;1)\}$.
3. $P(A) = \dfrac{6}{36} = \dfrac{1}{6}$, $P(B) = \dfrac{18}{36} = \dfrac{1}{2}$ et $P(A \cap B) = \dfrac{3}{36} = \dfrac{1}{12}$. Comme $P(A) \times P(B) = \dfrac{1}{12} = P(A \cap B)$, les événements sont **indépendants**.

</details>

### Exercice 6 · ★★★★☆

Pour tout réel $m$, on considère le trinôme $f_m(x) = x^2 + mx + 4$.

1. Montrer l'équivalence : « $f_m$ admet deux racines distinctes » $\iff$ « $m < -4$ ou $m > 4$ ».
2. Écrire la négation de chacun des deux membres de cette équivalence.
3. « $m > 5$ » est-elle une condition suffisante pour que $f_m$ ait deux racines distinctes ? Une condition nécessaire ?

<details><summary>Corrigé</summary>

1. $f_m$ a deux racines distinctes $\iff \Delta > 0$, avec $\Delta = m^2 - 16 = (m - 4)(m + 4)$. Ce trinôme en $m$ ($a = 1 > 0$) est strictement positif à l'extérieur de ses racines $-4$ et $4$ : $\Delta > 0 \iff m < -4$ ou $m > 4$.
2. « $f_m$ n'admet pas deux racines distinctes » (au plus une racine) $\iff$ « $m \geq -4$ et $m \leq 4$ », c'est-à-dire $m \in [-4\,;4]$.
3. Suffisante : si $m > 5$, alors $m > 4$, donc $f_m$ a deux racines distinctes. Pas nécessaire : $m = -6$ convient aussi ($\Delta = 20 > 0$) sans que $m > 5$.

</details>

### Exercice 7 · ★★★★★

Soit $b$ et $c$ deux entiers **impairs**. On veut montrer que le trinôme $x^2 + bx + c$ n'a **aucune racine entière**.

1. On raisonne par l'absurde : quelle hypothèse fait-on ?
2. En distinguant les cas « $n$ pair » et « $n$ impair », aboutir à une contradiction et conclure.
3. Application : justifier que $x^2 + 5x + 3$ n'a pas de racine entière.

<details><summary>Corrigé</summary>

1. On suppose qu'il existe un entier $n$ tel que $n^2 + bn + c = 0$.
2. Disjonction des cas :
   - si $n$ est pair, $n^2$ et $bn$ sont pairs, donc $n^2 + bn$ est pair et $n^2 + bn + c$ est **impair** (pair + impair) ;
   - si $n$ est impair, $n^2$ est impair et $bn$ est impair (produit de deux impairs), donc $n^2 + bn$ est pair et $n^2 + bn + c$ est encore **impair**.

   Dans les deux cas, $n^2 + bn + c$ est impair, donc non nul : contradiction. Il n'y a aucune racine entière.
3. $b = 5$ et $c = 3$ sont impairs : d'après le 2, pas de racine entière (en effet $\Delta = 13$ et $\sqrt{13}$ n'est pas entier).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $[0\,;3] \cap [2\,;5]$ ? <details><summary>Réponse</summary>$[2\,;3]$</details>
2. $[0\,;3] \cup [2\,;5]$ ? <details><summary>Réponse</summary>$[0\,;5]$</details>
3. Complémentaire de $[1\,;+\infty[$ dans $\mathbb{R}$ ? <details><summary>Réponse</summary>$]-\infty\,;1[$</details>
4. Nombre d'éléments de $\{0\,;1\} \times \{1\,;2\,;3\}$ ? <details><summary>Réponse</summary>$2 \times 3 = 6$</details>
5. A-t-on $\mathbb{Z} \subset \mathbb{N}$ ? <details><summary>Réponse</summary>Non : $-1 \in \mathbb{Z}$ mais $-1 \notin \mathbb{N}$.</details>
6. Négation de « $x > 0$ ou $y > 0$ » ? <details><summary>Réponse</summary>« $x \leq 0$ et $y \leq 0$ »</details>
7. Négation de « pour tout $n$, $u_n > 0$ » ? <details><summary>Réponse</summary>« il existe $n$ tel que $u_n \leq 0$ »</details>
8. Contraposée de « si $\Delta < 0$, alors $f$ n'a pas de racine » ? <details><summary>Réponse</summary>« si $f$ a une racine, alors $\Delta \geq 0$ »</details>
9. Réciproque de « si $x = 2$, alors $x^2 = 4$ » ? Vraie ? <details><summary>Réponse</summary>« si $x^2 = 4$, alors $x = 2$ » : fausse ($x = -2$).</details>
10. « $x > 3$ » est-elle une condition nécessaire ou suffisante pour « $x > 1$ » ? <details><summary>Réponse</summary>Suffisante (pas nécessaire).</details>
11. Un contre-exemple à « pour tout réel $x$, $x^2 > 0$ » ? <details><summary>Réponse</summary>$x = 0$</details>
12. $(x + 2)^2 = x^2 + 4x + 4$ : identité ou équation ? <details><summary>Réponse</summary>Identité (vraie pour tout $x$).</details>

# Fiches méthodes

## Écrire la négation d'une proposition

1. Repérer les **quantificateurs**, y compris implicites (« si $n$ est pair… » cache un « pour tout $n$ »).
2. Échanger « pour tout » et « il existe ».
3. Échanger « et » et « ou ».
4. Nier les relations : $<$ devient $\geq$, $=$ devient $\neq$, « $\in A$ » devient « $\in \overline{A}$ ».

## Montrer qu'une proposition est fausse

1. Repérer sa forme : « pour tout $x$, $P(x)$ » ou « si $P$, alors $Q$ ».
2. Chercher **un seul** cas où l'hypothèse est vraie et la conclusion fausse (essayer $0$, $1$, $-1$, $\dfrac{1}{2}$…).
3. Attention : un exemple qui marche ne **prouve pas** qu'un « pour tout » est vrai.

## Raisonner par l'absurde ou par disjonction des cas

1. **Absurde** : écrire « Supposons que [négation de ce qu'on veut montrer] ».
2. En déduire une **contradiction** (avec l'hypothèse ou un fait connu), puis conclure.
3. **Disjonction des cas** : lister des cas qui couvrent **toutes** les possibilités (pair/impair, signe de $x$…), traiter chacun, puis conclure.
