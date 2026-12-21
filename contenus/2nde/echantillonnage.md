# Cours

## 1. Échantillon d'une expérience à deux issues

On considère une expérience aléatoire à **deux issues** : « succès » de probabilité $p$, et « échec » de probabilité $1 - p$.

**Définition.** Un **échantillon aléatoire de taille $n$** est la liste des résultats obtenus en répétant $n$ fois cette expérience, de façon **identique et indépendante**. Si l'échantillon contient $k$ succès, la **fréquence observée** du succès est
$$f = \frac{k}{n}.$$

> **Exemple.** On lance $50$ fois une pièce équilibrée (succès : « pile », $p = 0{,}5$) et on obtient $23$ piles : $f = \dfrac{23}{50} = 0{,}46$.

Le prélèvement au hasard de $n$ individus dans une grande population, où une proportion $p$ possède un caractère, est assimilé à un tel échantillon.

## 2. Fluctuation d'échantillonnage

D'un échantillon à l'autre, la fréquence observée $f$ **varie** : c'est la **fluctuation d'échantillonnage**. La probabilité $p$, elle, est fixée par le modèle.

> **Exemple.** Trois séries de $100$ lancers d'une pièce équilibrée peuvent donner $f = 0{,}47$, puis $f = 0{,}55$, puis $f = 0{,}51$. Aucune n'est « fausse » : $f$ fluctue autour de $p = 0{,}5$.

## 3. Loi des grands nombres

**Loi des grands nombres (version vulgarisée).** *Lorsque $n$ est grand, sauf exception, la fréquence observée $f$ est proche de la probabilité $p$.*

« Sauf exception » signifie qu'un échantillon très éloigné de $p$ reste possible, mais devient de plus en plus rare quand $n$ augmente. C'est ce principe qui justifie de **construire un modèle à partir de fréquences observées** sur un grand nombre d'expériences.

## 4. Ordre de grandeur de la fluctuation : $\dfrac{1}{\sqrt{n}}$

**Constat expérimental.** Pour des échantillons de taille $n$ (avec $n$ assez grand, par exemple $n \geq 25$), dans la grande majorité des cas — en général au moins $95\,\%$ des échantillons — l'écart entre $f$ et $p$ vérifie
$$|f - p| \leq \frac{1}{\sqrt{n}}, \qquad \text{c'est-à-dire} \qquad p - \frac{1}{\sqrt{n}} \leq f \leq p + \frac{1}{\sqrt{n}}.$$

| $n$ | $25$ | $100$ | $400$ | $2\,500$ | $10\,000$ |
|---|---|---|---|---|---|
| $\dfrac{1}{\sqrt{n}}$ | $0{,}2$ | $0{,}1$ | $0{,}05$ | $0{,}02$ | $0{,}01$ |

Pour diviser l'ordre de grandeur de la fluctuation par $2$, il faut multiplier la taille de l'échantillon par $4$.

> **Exemple.** Pour $100$ lancers d'une pièce équilibrée, on s'attend, sauf exception, à $f \in [0{,}4\,;0{,}6]$, soit entre $40$ et $60$ piles.

## 5. Estimer une probabilité ou une proportion

**Principe de l'estimation.** Lorsque la probabilité $p$ (ou la proportion $p$ d'un caractère dans une population) est **inconnue**, on l'estime par la fréquence $f$ observée sur un échantillon de taille $n$. D'après le §4, sauf exception, $p$ est dans l'intervalle
$$\left[f - \frac{1}{\sqrt{n}}\,;f + \frac{1}{\sqrt{n}}\right].$$
Plus $n$ est grand, plus l'estimation est précise.

> **Exemple.** Sur $400$ personnes interrogées au hasard, $240$ connaissent une marque : $f = 0{,}6$ et $\dfrac{1}{\sqrt{400}} = 0{,}05$. La proportion de la population qui connaît la marque est estimée entre $0{,}55$ et $0{,}65$.

## 6. Algorithme : simuler un échantillon

La fonction `random()` du module `random` renvoie un nombre décimal au hasard dans $[0\,;1[$ ; la condition `random() < p` est donc réalisée avec une probabilité $p$.

```python
from random import random

def nb_succes(n, p):
    k = 0
    for i in range(n):
        if random() < p:
            k = k + 1
    return k

def frequence(n, p):
    return nb_succes(n, p) / n

print(frequence(1000, 0.3))   # par exemple 0.291
```

## 7. Algorithme : observer la loi des grands nombres

On affiche la fréquence de « pile » pour des échantillons de plus en plus grands : les valeurs se rapprochent de $0{,}5$.

```python
for n in [10, 100, 1000, 10000, 100000]:
    print(n, frequence(n, 0.5))
```

## 8. Algorithme : simuler $N$ échantillons

La fonction suivante simule $N$ échantillons de taille $n$ et renvoie la proportion des échantillons pour lesquels $|f - p| \leq \dfrac{1}{\sqrt{n}}$.

```python
from math import sqrt

def proportion_proches(N, n, p):
    c = 0
    for j in range(N):
        f = frequence(n, p)
        if abs(f - p) <= 1 / sqrt(n):
            c = c + 1
    return c / N

print(proportion_proches(1000, 100, 0.5))   # par exemple 0.966
```

On constate que le résultat est en général supérieur ou proche de $0{,}95$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Fréquences observées

1. Sur $120$ lancers d'un dé, on a obtenu $24$ fois le $6$. Calculer la fréquence observée du $6$ et la comparer à la probabilité théorique.
2. Un sondage auprès de $250$ personnes compte $135$ réponses « oui ». Quelle est la fréquence des « oui » ?

<details><summary>Corrigé</summary>

1. $f = \dfrac{24}{120} = 0{,}2$. La probabilité (dé équilibré) est $\dfrac{1}{6} \approx 0{,}167$ : la fréquence est un peu supérieure, ce qui s'explique par la fluctuation d'échantillonnage.
2. $f = \dfrac{135}{250} = 0{,}54$.

</details>

### Exercice 2 · ★☆☆☆☆ — Calculer $\dfrac{1}{\sqrt{n}}$

1. Calculer $\dfrac{1}{\sqrt{n}}$ pour $n = 25$, $n = 100$, $n = 900$ et $n = 10\,000$.
2. Quelle taille $n$ donne $\dfrac{1}{\sqrt{n}} = 0{,}05$ ?

<details><summary>Corrigé</summary>

1. $\dfrac{1}{5} = 0{,}2$ ; $\dfrac{1}{10} = 0{,}1$ ; $\dfrac{1}{30} \approx 0{,}033$ ; $\dfrac{1}{100} = 0{,}01$.
2. $\sqrt{n} = \dfrac{1}{0{,}05} = 20$, donc $n = 400$.

</details>

### Exercice 3 · ★★☆☆☆ — Lire une fonction Python

```python
from random import randint

def experience(n):
    k = 0
    for i in range(n):
        if randint(1, 6) == 6:
            k = k + 1
    return k
```

`randint(1, 6)` renvoie un entier au hasard entre $1$ et $6$.

1. Quelle expérience aléatoire est simulée ? Quel est le « succès » et sa probabilité ?
2. Que renvoie `experience(60)` ? Quelle valeur « attend-on » environ ?
3. Modifier la fonction pour qu'elle renvoie la fréquence de succès.

<details><summary>Corrigé</summary>

1. On lance $n$ fois un dé équilibré ; le succès est « obtenir $6$ », de probabilité $\dfrac{1}{6}$.
2. Le nombre de $6$ obtenus en $60$ lancers : un entier entre $0$ et $60$, en général proche de $60 \times \dfrac{1}{6} = 10$, mais qui fluctue.
3. Remplacer la dernière ligne par `return k / n`.

</details>

### Exercice 4 · ★★☆☆☆ — Fluctuation attendue

On lance $100$ fois une pièce équilibrée.

1. Dans quel intervalle doit se trouver, sauf exception, la fréquence de « pile » ?
2. Un élève obtient $43$ piles, un autre $38$. Commenter.

<details><summary>Corrigé</summary>

1. $p = 0{,}5$ et $\dfrac{1}{\sqrt{100}} = 0{,}1$ : intervalle $[0{,}4\,;0{,}6]$.
2. $f = 0{,}43 \in [0{,}4\,;0{,}6]$ : résultat conforme à la fluctuation attendue. $f = 0{,}38$ est en dehors : c'est rare (moins de $5\,\%$ des échantillons environ) mais pas impossible ; à lui seul, il ne prouve pas que la pièce est truquée.

</details>

### Exercice 5 · ★★★☆☆ — Une pièce suspecte

On lance $400$ fois une pièce et on obtient $230$ piles.

1. Calculer la fréquence observée et l'écart $|f - 0{,}5|$.
2. Comparer à $\dfrac{1}{\sqrt{400}}$. Que peut-on penser de l'hypothèse « la pièce est équilibrée » ?

<details><summary>Corrigé</summary>

1. $f = \dfrac{230}{400} = 0{,}575$ et $|f - 0{,}5| = 0{,}075$.
2. $\dfrac{1}{\sqrt{400}} = 0{,}05 < 0{,}075$. Un tel écart est exceptionnel pour une pièce équilibrée : on peut **douter** de l'hypothèse (sans en avoir la certitude).

</details>

### Exercice 6 · ★★★☆☆ — Estimer une proportion par sondage

Avant une élection, on interroge $900$ électeurs choisis au hasard : $486$ déclarent voter pour le candidat A.

1. Calculer la fréquence observée $f$.
2. Donner un intervalle (bornes arrondies au millième) dans lequel se trouve, sauf exception, la proportion $p$ d'électeurs favorables à A dans toute la population.
3. Peut-on penser que A sera élu (majorité absolue) ?

<details><summary>Corrigé</summary>

1. $f = \dfrac{486}{900} = 0{,}54$.
2. $\dfrac{1}{\sqrt{900}} = \dfrac{1}{30} \approx 0{,}033$. Intervalle : $\left[0{,}54 - \dfrac{1}{30}\,;0{,}54 + \dfrac{1}{30}\right] \approx [0{,}507\,;0{,}573]$.
3. L'intervalle est entièrement au-dessus de $0{,}5$ : sauf exception, A obtiendrait la majorité absolue (sous réserve que les intentions de vote ne changent pas).

</details>

### Exercice 7 · ★★★☆☆ — Compléter une simulation

On veut simuler $N$ échantillons de taille $n$ d'une expérience de probabilité de succès $p$ et compter ceux pour lesquels $|f - p| \leq \dfrac{1}{\sqrt{n}}$. Compléter les pointillés (la fonction `frequence` est celle du cours).

```python
from math import sqrt

def proportion_proches(N, n, p):
    c = 0
    for j in range(...):
        f = frequence(..., ...)
        if ... <= 1 / sqrt(n):
            c = c + 1
    return ...
```

<details><summary>Corrigé</summary>

```python
from math import sqrt

def proportion_proches(N, n, p):
    c = 0
    for j in range(N):
        f = frequence(n, p)
        if abs(f - p) <= 1 / sqrt(n):
            c = c + 1
    return c / N
```

On répète $N$ fois ; chaque passage simule un échantillon de taille $n$ ; `abs(f - p)` est l'écart $|f - p|$ ; on renvoie la **proportion** $\dfrac{c}{N}$ et non le nombre $c$.

</details>

### Exercice 8 · ★★★★☆ — Observer la loi des grands nombres

Un programme a simulé des lancers d'un dé équilibré et affiché la fréquence du $6$ :

| $n$ | $10$ | $100$ | $1\,000$ | $10\,000$ | $100\,000$ |
|---|---|---|---|---|---|
| $f$ | $0{,}3$ | $0{,}12$ | $0{,}181$ | $0{,}1652$ | $0{,}16712$ |

1. Vers quelle valeur semblent se rapprocher les fréquences ? Justifier par la loi des grands nombres.
2. Pour chaque $n$, la condition $|f - p| \leq \dfrac{1}{\sqrt{n}}$ est-elle vérifiée ?
3. Un élève affirme : « pour $n = 100\,000$, on obtiendra exactement $\dfrac{1}{6}$ ». Que lui répondre ?

<details><summary>Corrigé</summary>

1. Vers $p = \dfrac{1}{6} \approx 0{,}1667$ : quand $n$ est grand, sauf exception, la fréquence est proche de la probabilité.
2. Écarts : $0{,}133 \leq 0{,}316$ ; $0{,}047 \leq 0{,}1$ ; $0{,}014 \leq 0{,}032$ ; $0{,}0015 \leq 0{,}01$ ; $0{,}0005 \leq 0{,}0032$ (valeurs arrondies). Elle est vérifiée à chaque fois.
3. C'est impossible : $\dfrac{100\,000}{6}$ n'est pas entier, donc $f$ ne peut pas valoir exactement $\dfrac{1}{6}$. La loi des grands nombres dit seulement que $f$ est **proche** de $p$, pas égale.

</details>

### Exercice 9 · ★★★★☆ — Choisir la taille d'un échantillon

Un institut veut estimer une proportion avec une précision $\dfrac{1}{\sqrt{n}}$.

1. Quelle taille d'échantillon faut-il pour une précision de $0{,}02$ ?
2. Un premier sondage portait sur $1\,000$ personnes. Combien faudrait-il en interroger pour diviser la précision par $2$ ?
3. Pourquoi les sondages nationaux portent-ils souvent sur environ $1\,000$ personnes, et rarement sur $100\,000$ ?

<details><summary>Corrigé</summary>

1. $\dfrac{1}{\sqrt{n}} = 0{,}02 \iff \sqrt{n} = 50 \iff n = 2\,500$.
2. Diviser $\dfrac{1}{\sqrt{n}}$ par $2$ demande de multiplier $\sqrt{n}$ par $2$, donc $n$ par $4$ : $4\,000$ personnes.
3. Avec $n = 1\,000$, $\dfrac{1}{\sqrt{1\,000}} \approx 0{,}03$, précision souvent suffisante. Avec $100\,000$ personnes (coût $100$ fois plus élevé), on ne gagne qu'un facteur $10$ : $\dfrac{1}{\sqrt{100\,000}} \approx 0{,}003$.

</details>

### Exercice 10 · ★★★★☆ — Naissances de garçons

On admet que la probabilité qu'un nouveau-né soit un garçon est $p = 0{,}512$ (modèle construit à partir des fréquences observées sur des millions de naissances).

1. Dans une maternité, sur $100$ naissances, il y a eu $55$ garçons. Ce résultat est-il surprenant ?
2. Dans une région, sur $10\,000$ naissances, il y a eu $5\,450$ garçons. Même question.

<details><summary>Corrigé</summary>

1. $f = 0{,}55$, $|f - p| = 0{,}038 \leq \dfrac{1}{\sqrt{100}} = 0{,}1$ : pas surprenant, c'est une fluctuation normale.
2. $f = 0{,}545$, $|f - p| = 0{,}033 > \dfrac{1}{\sqrt{10\,000}} = 0{,}01$ : c'est très inhabituel. On peut s'interroger sur une particularité de cette région (ou sur le recueil des données). Le même écart n'a pas la même signification selon la taille de l'échantillon.

</details>

### Exercice 11 · ★★★★★ — Simulation complète

On s'intéresse à une expérience de probabilité de succès $p = 0{,}3$.

1. Écrire, sans utiliser les fonctions du cours, une fonction `simulation(N, n, p)` qui simule $N$ échantillons de taille $n$ et renvoie la proportion d'échantillons pour lesquels $|f - p| \leq \dfrac{1}{\sqrt{n}}$.
2. Pour $n = 100$, traduire la condition $|f - p| \leq \dfrac{1}{\sqrt{n}}$ en un encadrement du nombre $k$ de succès.
3. On exécute `simulation(1000, 100, 0.3)` et on obtient $0{,}971$. Interpréter. Le résultat sera-t-il le même à la prochaine exécution ?
4. On exécute `simulation(1000, 100, 0.3)` en remplaçant par erreur `random() < p` par `random() < 0.4`. On obtient $0{,}46$. Expliquer pourquoi la proportion chute.

<details><summary>Corrigé</summary>

1. Une solution :

```python
from random import random
from math import sqrt

def simulation(N, n, p):
    c = 0
    for j in range(N):
        k = 0
        for i in range(n):
            if random() < p:
                k = k + 1
        f = k / n
        if abs(f - p) <= 1 / sqrt(n):
            c = c + 1
    return c / N
```

2. $\dfrac{1}{\sqrt{100}} = 0{,}1$ : $0{,}2 \leq f \leq 0{,}4$, soit $0{,}2 \leq \dfrac{k}{100} \leq 0{,}4$, donc $20 \leq k \leq 40$.
3. Sur $1\,000$ échantillons de $100$ expériences, environ $97\,\%$ ont une fréquence à moins de $0{,}1$ de $p = 0{,}3$ : cela confirme que l'écart dépasse rarement $\dfrac{1}{\sqrt{n}}$. Une nouvelle exécution donnera une valeur légèrement différente (fluctuation des simulations elles-mêmes), mais en général proche de $0{,}97$.
4. Les échantillons sont alors simulés avec une probabilité de succès $0{,}4$ : leurs fréquences fluctuent autour de $0{,}4$, qui est à la limite de l'intervalle $[0{,}2\,;0{,}4]$. Environ la moitié des fréquences dépassent $0{,}4$, d'où une proportion voisine de $0{,}5$ (un peu moins ici : en Python, `0.4 - 0.3` vaut `0.10000000000000003`, donc $k = 40$ n'est pas compté). Cela illustre qu'un échantillon permet de **détecter** qu'un modèle ne convient pas.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Fréquence de $30$ succès sur $120$ essais <details><summary>Réponse</summary>$0{,}25$</details>
2. $\dfrac{1}{\sqrt{64}}$ <details><summary>Réponse</summary>$0{,}125$</details>
3. $\dfrac{1}{\sqrt{n}}$ pour $n = 2\,500$ <details><summary>Réponse</summary>$\dfrac{1}{50} = 0{,}02$</details>
4. Pour quel $n$ a-t-on $\dfrac{1}{\sqrt{n}} = 0{,}1$ ? <details><summary>Réponse</summary>$n = 100$</details>
5. $p = 0{,}5$ et $n = 100$ : intervalle de fluctuation $[p - \frac{1}{\sqrt{n}}\,;p + \frac{1}{\sqrt{n}}]$ ? <details><summary>Réponse</summary>$[0{,}4\,;0{,}6]$</details>
6. $f = 0{,}52$ sur $n = 100$ : estimation de $p$ ? <details><summary>Réponse</summary>$[0{,}42\,;0{,}62]$</details>
7. Dans quel intervalle `random()` prend-elle ses valeurs ? <details><summary>Réponse</summary>$[0\,;1[$</details>
8. Probabilité que `random() < 0.3` soit vrai <details><summary>Réponse</summary>$0{,}3$</details>
9. Probabilité que `randint(1, 6) == 6` soit vrai <details><summary>Réponse</summary>$\dfrac{1}{6}$</details>
10. La fréquence observée est-elle toujours égale à la probabilité ? <details><summary>Réponse</summary>Non, elle fluctue autour de $p$</details>
11. Si on multiplie $n$ par $4$, que devient $\dfrac{1}{\sqrt{n}}$ ? <details><summary>Réponse</summary>Il est divisé par $2$</details>
12. Pièce équilibrée, $400$ lancers, $212$ piles : résultat normal ? <details><summary>Réponse</summary>Oui : $f = 0{,}53$ et $|f - 0{,}5| = 0{,}03 \leq 0{,}05$</details>
13. Énoncer la loi des grands nombres (version vulgarisée) <details><summary>Réponse</summary>Lorsque $n$ est grand, sauf exception, la fréquence observée est proche de la probabilité.</details>
14. $\dfrac{1}{\sqrt{n}}$ pour $n = 10\,000$ <details><summary>Réponse</summary>$0{,}01$</details>

# Fiches méthodes

## Simuler un échantillon en Python

1. Identifier le succès et sa probabilité $p$.
2. Simuler une expérience : `random() < p` (ou `randint(1, 6) == 6` pour un dé…).
3. Répéter $n$ fois avec une boucle `for` en comptant les succès dans une variable `k`.
4. Renvoyer `k` (nombre de succès) ou `k / n` (fréquence).

**Exemple.** Succès « obtenir $1$ ou $2$ avec un dé » : `randint(1, 6) <= 2`, probabilité $\dfrac{1}{3}$.

## Juger si un échantillon est conforme à un modèle

1. Calculer la fréquence observée $f = \dfrac{k}{n}$.
2. Calculer l'écart $|f - p|$ et le seuil $\dfrac{1}{\sqrt{n}}$.
3. Si $|f - p| \leq \dfrac{1}{\sqrt{n}}$ : fluctuation normale, rien d'anormal.
4. Sinon : écart exceptionnel, on peut douter du modèle (sans certitude).

**Exemple.** Dé, $n = 900$, $165$ fois le $6$ : $f \approx 0{,}183$, $\left|f - \frac{1}{6}\right| = \frac{1}{60} \approx 0{,}017 \leq \frac{1}{30} \approx 0{,}033$ : échantillon conforme au modèle du dé équilibré.

## Estimer une proportion inconnue

1. Calculer la fréquence observée $f$ sur l'échantillon de taille $n$.
2. Calculer $\dfrac{1}{\sqrt{n}}$.
3. Donner l'intervalle $\left[f - \dfrac{1}{\sqrt{n}}\,;f + \dfrac{1}{\sqrt{n}}\right]$ qui contient $p$ sauf exception.
4. Conclure en contexte (par exemple : l'intervalle est-il au-dessus de $0{,}5$ ?).

**Exemple.** $n = 2\,500$, $f = 0{,}31$ : $p \in [0{,}29\,;0{,}33]$ sauf exception.

## Choisir la taille d'un échantillon

1. Fixer la précision souhaitée $e$.
2. Résoudre $\dfrac{1}{\sqrt{n}} \leq e$, soit $n \geq \dfrac{1}{e^2}$.
3. Retenir : précision divisée par $2$ $\iff$ taille multipliée par $4$.

**Exemple.** Précision $0{,}04$ : $n \geq \dfrac{1}{0{,}0016} = 625$.
