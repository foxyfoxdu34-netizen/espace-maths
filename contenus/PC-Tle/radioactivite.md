# Cours

## 1. Stabilité des noyaux et diagramme (N,Z)

Un noyau ${}^{A}_{Z}\mathrm{X}$ contient $Z$ protons et $N = A - Z$ neutrons. Des **isotopes** ont le même $Z$ mais des $A$ différents.

Dans le **diagramme $(N,Z)$**, les noyaux stables forment la **vallée de stabilité** : proche de $N = Z$ pour les noyaux légers, puis $N > Z$ pour les noyaux lourds. Les autres noyaux sont **radioactifs** : ils se désintègrent spontanément.

- Noyaux **au-dessus** de la vallée (trop de neutrons) : radioactivité $\beta^-$.
- Noyaux **en dessous** (trop de protons) : radioactivité $\beta^+$.
- Noyaux **lourds** ($A > 200$ environ) : radioactivité $\alpha$.

## 2. Équations de désintégration

**Lois de conservation (lois de Soddy)** : conservation du **nombre de nucléons** $A$ et de la **charge électrique** $Z$.

| Type | Particule émise | Équation |
|---|---|---|
| $\alpha$ | noyau d'hélium ${}^{4}_{2}\mathrm{He}$ | ${}^{A}_{Z}\mathrm{X} \to {}^{A-4}_{Z-2}\mathrm{Y} + {}^{4}_{2}\mathrm{He}$ |
| $\beta^-$ | électron ${}^{0}_{-1}\mathrm{e}$ | ${}^{A}_{Z}\mathrm{X} \to {}^{A}_{Z+1}\mathrm{Y} + {}^{0}_{-1}\mathrm{e}$ |
| $\beta^+$ | positon ${}^{0}_{1}\mathrm{e}$ | ${}^{A}_{Z}\mathrm{X} \to {}^{A}_{Z-1}\mathrm{Y} + {}^{0}_{1}\mathrm{e}$ |

Le noyau fils est souvent dans un état excité et émet un rayonnement **$\gamma$** (photon de haute énergie).

> **Exemple.** ${}^{226}_{88}\mathrm{Ra} \to {}^{222}_{86}\mathrm{Rn} + {}^{4}_{2}\mathrm{He}$ (désintégration $\alpha$).

## 3. Loi de décroissance radioactive

La désintégration d'un noyau est **aléatoire**. Pour une population de $N$ noyaux, le nombre de désintégrations pendant $\mathrm{d}t$ est proportionnel à $N$ et à $\mathrm{d}t$ :

$$\frac{\mathrm{d}N}{\mathrm{d}t} = -\lambda N \qquad\Longrightarrow\qquad N(t) = N_0\,\mathrm{e}^{-\lambda t}$$

$\lambda$ est la **constante radioactive** (en $\mathrm{s^{-1}}$), propre à chaque noyau.

**Temps de demi-vie** $t_{1/2}$ : durée au bout de laquelle la moitié des noyaux initialement présents se sont désintégrés.

$$N(t_{1/2}) = \frac{N_0}{2} \iff t_{1/2} = \frac{\ln 2}{\lambda}$$

Après $n$ demi-vies, il reste $\dfrac{N_0}{2^n}$ noyaux.

## 4. Activité

L'**activité** $A$ d'un échantillon est le nombre de désintégrations par seconde, en becquerels ($\mathrm{Bq}$) :

$$A(t) = -\frac{\mathrm{d}N}{\mathrm{d}t} = \lambda N(t) = A_0\,\mathrm{e}^{-\lambda t}$$

> **Exemple.** $10^{15}$ noyaux d'iode 131 ($t_{1/2} = 8{,}02$ jours). $\lambda = \dfrac{\ln 2}{8{,}02 \times 86\,400} \approx 1{,}0 \times 10^{-6}\ \mathrm{s^{-1}}$ et $A = \lambda N \approx 1{,}0 \times 10^9\ \mathrm{Bq}$.

## 5. Datation, médecine, protection

**Datation au carbone 14** ($t_{1/2} = 5730$ ans) : un être vivant garde une proportion constante de ${}^{14}\mathrm{C}$ ; après sa mort, ce ${}^{14}\mathrm{C}$ décroît. En mesurant $\dfrac{A}{A_0}$, on obtient l'âge :

$$t = \frac{1}{\lambda}\ln\left(\frac{A_0}{A}\right)$$

On utilise aussi le couple uranium-plomb ou potassium-argon pour les roches.

**Médecine** : imagerie (scintigraphie au technétium 99m, TEP au fluor 18, émetteur $\beta^+$), radiothérapie (destruction de cellules cancéreuses).

**Protection contre les rayonnements ionisants** : s'**éloigner** de la source, réduire la **durée** d'exposition, utiliser des **écrans** (papier pour $\alpha$, aluminium pour $\beta$, plomb ou béton épais pour $\gamma$).

# Exercices

### Exercice 1 · ★☆☆☆☆

Compléter les équations et indiquer le type de radioactivité :

- a) ${}^{14}_{6}\mathrm{C} \to {}^{14}_{7}\mathrm{N} + \ldots$
- b) ${}^{238}_{92}\mathrm{U} \to \ldots + {}^{4}_{2}\mathrm{He}$
- c) ${}^{18}_{9}\mathrm{F} \to {}^{18}_{8}\mathrm{O} + \ldots$

<details><summary>Corrigé</summary>

a) ${}^{0}_{-1}\mathrm{e}$ : $\beta^-$. b) ${}^{234}_{90}\mathrm{Th}$ : $\alpha$. c) ${}^{0}_{1}\mathrm{e}$ : $\beta^+$.

</details>

### Exercice 2 · ★★☆☆☆

Le cobalt 60 ($Z = 27$) est radioactif $\beta^-$. Écrire l'équation de sa désintégration. Le noyau fils est-il un isotope du cobalt ? Donnée : le nickel a pour numéro atomique $28$.

<details><summary>Corrigé</summary>

${}^{60}_{27}\mathrm{Co} \to {}^{60}_{28}\mathrm{Ni} + {}^{0}_{-1}\mathrm{e}$. Le noyau fils a $Z = 28$ : c'est du nickel, pas un isotope du cobalt.

</details>

### Exercice 3 · ★★☆☆☆

Le technétium 99m utilisé en scintigraphie a une demi-vie de $6{,}0\ \mathrm{h}$. Quelle fraction des noyaux injectés reste-t-il au bout de $24\ \mathrm{h}$ ?

<details><summary>Corrigé</summary>

$24\ \mathrm{h} = 4\,t_{1/2}$ : il reste $\dfrac{1}{2^4} = \dfrac{1}{16} \approx 6{,}3\ \%$ des noyaux.

</details>

### Exercice 4 · ★★★☆☆

Un échantillon contient $N_0 = 1{,}0 \times 10^{15}$ noyaux d'iode 131 ($t_{1/2} = 8{,}02$ jours).

1. Calculer $\lambda$ en $\mathrm{s^{-1}}$ et l'activité initiale.
2. Quelle est l'activité au bout de $24$ jours ?

<details><summary>Corrigé</summary>

1. $\lambda = \dfrac{\ln 2}{8{,}02 \times 86\,400} \approx 1{,}00 \times 10^{-6}\ \mathrm{s^{-1}}$, $A_0 = \lambda N_0 \approx 1{,}0 \times 10^{9}\ \mathrm{Bq}$.

2. $A = A_0 \times \left(\dfrac{1}{2}\right)^{24/8{,}02} \approx 0{,}126\,A_0 \approx 1{,}3 \times 10^8\ \mathrm{Bq}$.

</details>

### Exercice 5 · ★★★☆☆

Établir la loi $N(t) = N_0\,\mathrm{e}^{-\lambda t}$ à partir de l'équation différentielle $\dfrac{\mathrm{d}N}{\mathrm{d}t} = -\lambda N$, puis en déduire l'expression de $t_{1/2}$.

<details><summary>Corrigé</summary>

Les solutions de $y' = ay$ sont $y = C\,\mathrm{e}^{at}$. Ici $a = -\lambda$, donc $N(t) = C\,\mathrm{e}^{-\lambda t}$ et $N(0) = N_0$ donne $C = N_0$.
$N(t_{1/2}) = \dfrac{N_0}{2} \iff \mathrm{e}^{-\lambda t_{1/2}} = \dfrac{1}{2} \iff -\lambda t_{1/2} = -\ln 2 \iff t_{1/2} = \dfrac{\ln 2}{\lambda}$.

</details>

### Exercice 6 · ★★★★☆

Dans un fragment de bois ancien, l'activité due au carbone 14 ne vaut plus que $35\ \%$ de celle d'un bois récent. Donnée : $t_{1/2}({}^{14}\mathrm{C}) = 5730$ ans. Dater ce bois.

<details><summary>Corrigé</summary>

$\lambda = \dfrac{\ln 2}{5730} \approx 1{,}21 \times 10^{-4}\ \mathrm{an^{-1}}$. $\dfrac{A}{A_0} = 0{,}35 = \mathrm{e}^{-\lambda t}$, donc $t = \dfrac{\ln(1/0{,}35)}{\lambda} \approx 8{,}7 \times 10^3$ ans (environ 8 700 ans).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Particule émise lors d'une désintégration $\alpha$ <details><summary>Réponse</summary>${}^{4}_{2}\mathrm{He}$</details>
2. Particule émise lors d'une désintégration $\beta^-$ <details><summary>Réponse</summary>Un électron ${}^{0}_{-1}\mathrm{e}$</details>
3. Deux grandeurs conservées dans une réaction nucléaire <details><summary>Réponse</summary>Nombre de nucléons $A$ et charge $Z$</details>
4. Définition de l'activité <details><summary>Réponse</summary>Nombre de désintégrations par seconde</details>
5. Unité de l'activité <details><summary>Réponse</summary>Le becquerel ($\mathrm{Bq}$)</details>
6. Loi de décroissance <details><summary>Réponse</summary>$N(t) = N_0\,\mathrm{e}^{-\lambda t}$</details>
7. Lien entre $t_{1/2}$ et $\lambda$ <details><summary>Réponse</summary>$t_{1/2} = \dfrac{\ln 2}{\lambda}$</details>
8. Fraction restante après $3$ demi-vies <details><summary>Réponse</summary>$\dfrac{1}{8}$</details>
9. Noyau avec trop de neutrons : type de radioactivité <details><summary>Réponse</summary>$\beta^-$</details>
10. Écran arrêtant les particules $\alpha$ <details><summary>Réponse</summary>Une feuille de papier</details>
11. $A$ en fonction de $N$ <details><summary>Réponse</summary>$A = \lambda N$</details>

# Fiches méthodes

## Écrire l'équation d'une désintégration

1. Écrire le noyau père et la particule émise (${}^{4}_{2}\mathrm{He}$, ${}^{0}_{-1}\mathrm{e}$ ou ${}^{0}_{1}\mathrm{e}$).
2. Trouver $A$ et $Z$ du noyau fils par **conservation** : sommes des $A$ égales, sommes des $Z$ égales.
3. Identifier l'élément fils grâce à $Z$ (tableau périodique).

## Calculer une durée avec la loi de décroissance

1. Écrire $\dfrac{N}{N_0} = \dfrac{A}{A_0} = \mathrm{e}^{-\lambda t}$.
2. Appliquer $\ln$ : $t = \dfrac{1}{\lambda}\ln\dfrac{N_0}{N}$, avec $\lambda = \dfrac{\ln 2}{t_{1/2}}$.
3. Garder $\lambda$ et $t$ dans des **unités cohérentes** (ans avec $\mathrm{an^{-1}}$, secondes avec $\mathrm{s^{-1}}$).
4. Contrôle : si $\dfrac{A}{A_0}$ est entre $\dfrac{1}{4}$ et $\dfrac{1}{2}$, l'âge est entre $t_{1/2}$ et $2\,t_{1/2}$.
