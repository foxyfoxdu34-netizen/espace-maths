# Cours

## 1. Émission d'un son

Un **son** est produit par un objet qui **vibre** : corde de guitare, membrane d'un haut-parleur, cordes vocales, lame d'un diapason. L'objet en vibration met en mouvement les couches d'air qui le touchent : il crée une succession de **compressions** et de **dilatations** de l'air.

- Une **source sonore** est donc toujours un objet mis en **vibration**.
- Un objet qui vibre seul (corde tendue, diapason) met en mouvement très peu d'air : le son est faible.
- Une **caisse de résonance** (caisse d'une guitare, boîte du diapason, corps d'un violon) vibre avec l'objet et met en mouvement une plus grande quantité d'air : elle **amplifie** le son émis.

> **Exemple.** Un diapason tenu à la main s'entend à peine. Posé sur sa caisse de résonance en bois, il s'entend dans toute la salle : la caisse vibre à la même fréquence que le diapason et transmet beaucoup plus d'énergie à l'air.

## 2. Propagation d'un signal sonore

Le signal sonore se propage de **proche en proche** : chaque couche d'air mise en vibration fait vibrer la couche voisine. Il y a propagation d'une perturbation, **sans transport de matière** (l'air ne « voyage » pas de la source jusqu'à l'oreille).

- Le son a besoin d'un **milieu matériel** pour se propager : gaz, liquide ou solide.
- Le son **ne se propage pas dans le vide** : une sonnette placée sous une cloche dans laquelle on fait le vide n'est plus entendue.

La **vitesse de propagation** du son dépend du milieu :

| Milieu | air ($20\ \mathrm{^\circ C}$) | eau | acier |
|---|---|---|---|
| Vitesse du son ($\mathrm{m\cdot s^{-1}}$) | environ $340$ | environ $1500$ | environ $5000$ à $6000$ |

$$v = \frac{d}{\Delta t}$$

avec $d$ la distance parcourue (en m) pendant la durée $\Delta t$ (en s).

**Comparaison** : $340\ \mathrm{m\cdot s^{-1}}$ correspond à environ $1200\ \mathrm{km\cdot h^{-1}}$. C'est beaucoup plus rapide qu'une voiture sur autoroute ($130\ \mathrm{km\cdot h^{-1}} \approx 36\ \mathrm{m\cdot s^{-1}}$), plus rapide qu'un avion de ligne (environ $250\ \mathrm{m\cdot s^{-1}}$), mais environ un million de fois plus lent que la lumière ($3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$).

**Mesurer la vitesse du son** : deux microphones placés à une distance $d$ l'un de l'autre, alignés avec la source, enregistrent un même son bref (clap). Le décalage $\Delta t$ entre les deux enregistrements donne $v = \dfrac{d}{\Delta t}$.

> **Exemple.** Deux microphones sont distants de $1{,}00\ \mathrm{m}$ ; le clap arrive au second $2{,}94\ \mathrm{ms}$ après le premier : $v = \dfrac{1{,}00}{2{,}94 \times 10^{-3}} \approx 340\ \mathrm{m\cdot s^{-1}}$.

## 3. Signal sonore périodique : période et fréquence

Un microphone relié à un oscilloscope (ou à une interface d'acquisition) donne la **représentation temporelle** du signal : la tension en fonction du temps, image de la vibration de l'air.

Un signal est **périodique** si son motif se répète identique à lui-même à intervalles de temps réguliers.

- La **période** $T$ (en s) est la durée d'un motif élémentaire.
- La **fréquence** $f$ (en hertz, $\mathrm{Hz}$) est le nombre de motifs par seconde :

$$f = \frac{1}{T}$$

**Lire une période sur un oscillogramme** : compter plusieurs périodes entières, mesurer leur durée totale grâce à la sensibilité horizontale (en $\mathrm{ms/div}$), puis diviser par le nombre de périodes. Mesurer plusieurs périodes rend la mesure plus précise.

> **Exemple.** Sur l'écran, $3$ périodes occupent $6{,}8$ divisions avec une sensibilité horizontale de $1{,}0\ \mathrm{ms/div}$. Durée totale : $6{,}8\ \mathrm{ms}$, donc $T = \dfrac{6{,}8}{3} \approx 2{,}3\ \mathrm{ms}$ et $f = \dfrac{1}{2{,}27 \times 10^{-3}} \approx 4{,}4 \times 10^2\ \mathrm{Hz}$ : c'est le la du diapason ($440\ \mathrm{Hz}$).

Un signal dont le motif est une courbe sinusoïdale est un **son pur** (diapason). Un instrument de musique émet un **son complexe** : signal périodique mais de forme non sinusoïdale.

## 4. Produire un son avec un microcontrôleur

Un microcontrôleur peut produire un son en alimentant un buzzer par une tension qui alterne entre deux valeurs : on obtient un signal périodique « en créneaux ». Pour une fréquence $f$, chaque palier dure une **demi-période** $\dfrac{T}{2} = \dfrac{1}{2f}$.

```python
# MicroPython : un buzzer branché sur la broche 15 joue un la à 440 Hz
from machine import Pin
import time

buzzer = Pin(15, Pin.OUT)
f = 440                                 # fréquence en Hz
demi_periode = int(1_000_000 / (2 * f)) # en microsecondes : 1136
for i in range(f):                      # f périodes, soit environ 1 s de son
    buzzer.on()
    time.sleep_us(demi_periode)
    buzzer.off()
    time.sleep_us(demi_periode)
```

Avec $f = 440\ \mathrm{Hz}$ : $T = \dfrac{1}{440} \approx 2{,}27\ \mathrm{ms}$, donc chaque palier dure environ $1136\ \mathrm{\mu s}$. Doubler `f` donne un son plus aigu (une octave au-dessus).

## 5. Perception du son : domaines de fréquences, hauteur, timbre

L'oreille humaine ne perçoit que les sons dont la fréquence est comprise entre environ $20\ \mathrm{Hz}$ et $20\ \mathrm{kHz}$ (cette limite haute diminue avec l'âge).

| Domaine | **infrasons** | **sons audibles** | **ultrasons** |
|---|---|---|---|
| Fréquence | $f < 20\ \mathrm{Hz}$ | $20\ \mathrm{Hz} < f < 20\ \mathrm{kHz}$ | $f > 20\ \mathrm{kHz}$ |
| Exemples | éléphants, séismes | voix, musique | chauve-souris, dauphins, échographie, sonar |

- La **hauteur** d'un son est liée à sa **fréquence** : plus la fréquence est grande, plus le son est **aigu** ; plus elle est petite, plus il est **grave**. Doubler la fréquence fait monter le son d'une **octave**.
- Le **timbre** est lié à la **forme** du signal : deux instruments jouant la même note (même fréquence) ont des signaux de formes différentes, et l'oreille les distingue.

> **Exemple.** Un la joué par une flûte et par une guitare a la même fréquence $440\ \mathrm{Hz}$ (même hauteur), mais des oscillogrammes de formes différentes (timbres différents). Le la de l'octave supérieure a une fréquence de $880\ \mathrm{Hz}$.

## 6. Intensité sonore, niveau d'intensité sonore et dangers

Plus l'**amplitude** de la vibration est grande, plus le son transporte d'énergie : son **intensité sonore** $I$ (en $\mathrm{W\cdot m^{-2}}$) est plus grande et le son est perçu plus **fort**.

L'oreille perçoit des intensités très différentes (rapport de plus de mille milliards entre le plus faible et le plus fort). On utilise donc une grandeur plus commode, le **niveau d'intensité sonore** $L$, exprimé en **décibels** ($\mathrm{dB}$), mesuré avec un **sonomètre**. Quand l'intensité sonore augmente, le niveau augmente, mais **pas proportionnellement** : c'est une **échelle non linéaire**.

| Situation | Niveau ($\mathrm{dB}$) |
|---|---|
| seuil d'audibilité | $0$ |
| chuchotement | $30$ |
| conversation | $60$ |
| rue animée | $70$ à $80$ |
| **seuil de risque** | $80$ à $85$ |
| baladeur à fond, discothèque | $100$ à $105$ |
| **seuil de douleur** | $120$ |
| avion au décollage (proche) | $130$ à $140$ |

À retenir sur cette échelle : **doubler** l'intensité sonore (par exemple deux sources identiques au lieu d'une) n'ajoute qu'environ $3\ \mathrm{dB}$ au niveau ; il ne double pas.

**Dangers** : une exposition à un niveau élevé fatigue puis détruit les cellules ciliées de l'oreille interne, de façon **irréversible** (surdité, acouphènes). Le risque dépend du niveau **et** de la durée : on admet environ $8\ \mathrm{h}$ par jour à $80\ \mathrm{dB}$, et cette durée est **divisée par deux** chaque fois que le niveau augmente de $3\ \mathrm{dB}$. Protections : bouchons d'oreille, éloignement des enceintes, pauses, volume du baladeur limité.

> **Exemple.** À $89\ \mathrm{dB}$, soit $3 \times 3\ \mathrm{dB}$ au-dessus de $80\ \mathrm{dB}$, la durée admissible est divisée par $2 \times 2 \times 2 = 8$ : $\dfrac{8\ \mathrm{h}}{8} = 1\ \mathrm{h}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Sur l'oscillogramme d'un son, on compte $4$ périodes en $10{,}0\ \mathrm{ms}$.

1. Calculer la période puis la fréquence.
2. Ce son est-il audible par l'être humain ?

<details><summary>Corrigé</summary>

1. $T = \dfrac{10{,}0}{4} = 2{,}50\ \mathrm{ms} = 2{,}50 \times 10^{-3}\ \mathrm{s}$, donc $f = \dfrac{1}{T} = \dfrac{1}{2{,}50 \times 10^{-3}} = 400\ \mathrm{Hz}$.

2. $20\ \mathrm{Hz} < 400\ \mathrm{Hz} < 20\ \mathrm{kHz}$ : le son est audible.

</details>

### Exercice 2 · ★★☆☆☆

On considère quatre sons de fréquences $15\ \mathrm{Hz}$, $440\ \mathrm{Hz}$, $12\ \mathrm{kHz}$ et $40\ \mathrm{kHz}$.

1. Classer chacun dans le bon domaine (infrason, son audible, ultrason).
2. Calculer la période du premier et du dernier.
3. Parmi les sons audibles, lequel est le plus aigu ?

<details><summary>Corrigé</summary>

1. $15\ \mathrm{Hz}$ : infrason ; $440\ \mathrm{Hz}$ et $12\ \mathrm{kHz}$ : sons audibles ; $40\ \mathrm{kHz}$ : ultrason.

2. $T = \dfrac{1}{15} \approx 6{,}7 \times 10^{-2}\ \mathrm{s}$ ($67\ \mathrm{ms}$) ; $T = \dfrac{1}{40 \times 10^3} = 2{,}5 \times 10^{-5}\ \mathrm{s}$ ($25\ \mathrm{\mu s}$).

3. Le son de $12\ \mathrm{kHz}$ : la fréquence la plus grande correspond au son le plus aigu.

</details>

### Exercice 3 · ★★☆☆☆

Pour mesurer la vitesse du son, deux microphones sont alignés avec la source et séparés de $2{,}00\ \mathrm{m}$. Un clap est enregistré par le second microphone $5{,}85\ \mathrm{ms}$ après le premier.

1. Calculer la vitesse du son.
2. Expliquer pourquoi cette expérience serait impossible sur la Lune, qui n'a pas d'atmosphère.

<details><summary>Corrigé</summary>

1. $v = \dfrac{d}{\Delta t} = \dfrac{2{,}00}{5{,}85 \times 10^{-3}} \approx 342\ \mathrm{m\cdot s^{-1}}$, valeur proche de $340\ \mathrm{m\cdot s^{-1}}$.

2. Le son a besoin d'un milieu matériel pour se propager (les couches d'air se mettent en mouvement de proche en proche). Sans air, aucun son n'atteint les microphones.

</details>

### Exercice 4 · ★★★☆☆

On enregistre trois sons avec la même sensibilité horizontale.

- Son A : signal sinusoïdal, $1$ période dure $4{,}0\ \mathrm{ms}$.
- Son B : signal sinusoïdal, $5$ périodes en $10{,}0\ \mathrm{ms}$.
- Son C : signal non sinusoïdal, $1$ période dure $4{,}0\ \mathrm{ms}$.

1. Calculer la fréquence de chaque son.
2. Quels sons ont la même hauteur ? Lequel est le plus aigu ? De combien d'octaves est-il au-dessus des autres ?
3. Comparer les timbres de A et C. Lequel peut provenir d'un diapason ?

<details><summary>Corrigé</summary>

1. A : $f = \dfrac{1}{4{,}0 \times 10^{-3}} = 250\ \mathrm{Hz}$. B : $T = \dfrac{10{,}0}{5} = 2{,}0\ \mathrm{ms}$, $f = 500\ \mathrm{Hz}$. C : $f = 250\ \mathrm{Hz}$.

2. A et C ont la même fréquence, donc la même hauteur. B est le plus aigu ; sa fréquence est le double : il est **une octave** au-dessus.

3. A et C ont la même période mais des formes différentes : leurs timbres sont différents. A, sinusoïdal, est un son pur : c'est celui du diapason ; C est un son complexe (instrument, voix).

</details>

### Exercice 5 · ★★★☆☆

On rappelle : la durée d'exposition admissible est d'environ $8\ \mathrm{h}$ par jour à $80\ \mathrm{dB}$, et elle est divisée par deux chaque fois que le niveau augmente de $3\ \mathrm{dB}$.

1. Un élève écoute de la musique au baladeur à $95\ \mathrm{dB}$. Quelle durée d'écoute quotidienne ne devrait-il pas dépasser ?
2. Lors d'un concert, le niveau près des enceintes atteint $104\ \mathrm{dB}$. Estimer la durée admissible. Conclure.
3. Une enceinte seule produit $85\ \mathrm{dB}$ à un endroit donné. On ajoute une seconde enceinte identique. Le niveau devient-il $170\ \mathrm{dB}$ ? Justifier.

<details><summary>Corrigé</summary>

1. $95 - 80 = 15\ \mathrm{dB}$, soit $5$ fois $3\ \mathrm{dB}$ : durée divisée par $2^5 = 32$. $\dfrac{8\ \mathrm{h}}{32} = 0{,}25\ \mathrm{h}$, soit $15\ \mathrm{min}$.

2. $104 - 80 = 24\ \mathrm{dB}$, soit $8$ fois $3\ \mathrm{dB}$ : durée divisée par $2^8 = 256$. $\dfrac{8 \times 60\ \mathrm{min}}{256} \approx 1{,}9\ \mathrm{min}$, soit environ $2\ \mathrm{min}$. Il faut s'éloigner des enceintes et porter des bouchons d'oreille.

3. Non. L'intensité sonore double, mais le niveau ne double pas : il augmente seulement d'environ $3\ \mathrm{dB}$ et vaut environ $88\ \mathrm{dB}$. L'échelle des décibels n'est pas proportionnelle à l'intensité.

</details>

### Exercice 6 · ★★★★☆

Lors d'un feu d'artifice, une spectatrice voit une fusée exploser et entend la détonation $2{,}5\ \mathrm{s}$ plus tard. Vitesse du son dans l'air : $340\ \mathrm{m\cdot s^{-1}}$ ; vitesse de la lumière : $3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$.

1. Calculer la distance entre la spectatrice et l'explosion, en supposant que la lumière arrive instantanément.
2. Justifier cette hypothèse par un calcul.
3. Combien de fois la lumière est-elle plus rapide que le son ?
4. Un avion de ligne vole à $900\ \mathrm{km\cdot h^{-1}}$. Va-t-il plus vite ou moins vite que le son ?

<details><summary>Corrigé</summary>

1. $d = v\,\Delta t = 340 \times 2{,}5 = 850\ \mathrm{m}$.

2. La lumière parcourt $850\ \mathrm{m}$ en $\dfrac{850}{3{,}00 \times 10^8} \approx 2{,}8 \times 10^{-6}\ \mathrm{s}$, durée totalement négligeable devant $2{,}5\ \mathrm{s}$.

3. $\dfrac{3{,}00 \times 10^8}{340} \approx 8{,}8 \times 10^5$ : la lumière est près d'un million de fois plus rapide.

4. $900\ \mathrm{km\cdot h^{-1}} = \dfrac{900 \times 1000}{3600} = 250\ \mathrm{m\cdot s^{-1}} < 340\ \mathrm{m\cdot s^{-1}}$ : il va moins vite que le son.

</details>

### Exercice 7 · ★★★★★

Un élève utilise le programme MicroPython de la partie 4 du cours, mais remplace la ligne `demi_periode = ...` par `demi_periode = 1136`. Il enregistre le son du buzzer avec un smartphone.

1. Calculer la période, puis la fréquence du signal produit.
2. Quelle valeur de `demi_periode` faut-il écrire pour obtenir la note une octave au-dessus ? Quelle est cette fréquence ?
3. Le son enregistré est en créneaux, alors qu'un diapason donne une sinusoïde à la même fréquence. Quelle grandeur perçue est identique ? Laquelle diffère ?
4. Avec `demi_periode = 15`, l'élève n'entend plus rien, alors qu'un récepteur à ultrasons placé à côté détecte un signal. Expliquer.
5. Le sonomètre du smartphone affiche $70\ \mathrm{dB}$ à $1\ \mathrm{m}$ du buzzer. En le rapprochant, l'affichage augmente. Interpréter qualitativement.

<details><summary>Corrigé</summary>

1. $T = 2 \times 1136\ \mathrm{\mu s} = 2272\ \mathrm{\mu s} = 2{,}272 \times 10^{-3}\ \mathrm{s}$, donc $f = \dfrac{1}{T} \approx 440\ \mathrm{Hz}$ (le la).

2. Une octave au-dessus correspond à une fréquence doublée : $880\ \mathrm{Hz}$. La période et la demi-période sont divisées par deux : `demi_periode = 568`.

3. Même fréquence, donc même **hauteur**. Formes différentes, donc **timbres** différents.

4. $T = 2 \times 15\ \mathrm{\mu s} = 30\ \mathrm{\mu s}$, donc $f = \dfrac{1}{30 \times 10^{-6}} \approx 33\ \mathrm{kHz}$ (un peu moins en réalité, car les instructions de la boucle prennent elles aussi du temps). Dans tous les cas $f > 20\ \mathrm{kHz}$ : c'est un **ultrason**, inaudible pour l'oreille humaine mais détecté par le récepteur à ultrasons.

5. Plus près de la source, l'amplitude de la vibration de l'air est plus grande : l'intensité sonore reçue augmente, donc le niveau d'intensité sonore en $\mathrm{dB}$ augmente aussi.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Que faut-il pour qu'un objet émette un son ? <details><summary>Réponse</summary>Qu'il vibre</details>
2. Rôle d'une caisse de résonance <details><summary>Réponse</summary>Amplifier le son en mettant en vibration plus d'air</details>
3. Le son se propage-t-il dans le vide ? <details><summary>Réponse</summary>Non, il faut un milieu matériel</details>
4. Vitesse du son dans l'air <details><summary>Réponse</summary>Environ $340\ \mathrm{m\cdot s^{-1}}$</details>
5. Le son va-t-il plus vite dans l'eau ou dans l'air ? <details><summary>Réponse</summary>Dans l'eau (environ $1500\ \mathrm{m\cdot s^{-1}}$)</details>
6. Relation entre $f$ et $T$ <details><summary>Réponse</summary>$f = 1/T$</details>
7. $T = 2{,}0\ \mathrm{ms}$ : $f$ ? <details><summary>Réponse</summary>$500\ \mathrm{Hz}$</details>
8. $f = 1{,}0\ \mathrm{kHz}$ : $T$ ? <details><summary>Réponse</summary>$1{,}0\ \mathrm{ms}$</details>
9. Domaine des sons audibles <details><summary>Réponse</summary>De $20\ \mathrm{Hz}$ à $20\ \mathrm{kHz}$</details>
10. Un son de $30\ \mathrm{kHz}$ est un… <details><summary>Réponse</summary>ultrason</details>
11. Quelle grandeur détermine la hauteur d'un son ? <details><summary>Réponse</summary>La fréquence (plus elle est grande, plus le son est aigu)</details>
12. Quelle caractéristique du signal détermine le timbre ? <details><summary>Réponse</summary>Sa forme</details>
13. Unité du niveau d'intensité sonore <details><summary>Réponse</summary>Le décibel ($\mathrm{dB}$)</details>
14. Deux sources identiques au lieu d'une : le niveau sonore… <details><summary>Réponse</summary>augmente d'environ $3\ \mathrm{dB}$ (il ne double pas)</details>
15. Seuil de douleur <details><summary>Réponse</summary>Environ $120\ \mathrm{dB}$</details>

# Fiches méthodes

## Déterminer la période et la fréquence sur un oscillogramme

1. Repérer un motif élémentaire (portion du signal qui se répète).
2. Compter un nombre $n$ de périodes **entières** le plus grand possible sur l'écran.
3. Mesurer leur durée totale : nombre de divisions $\times$ sensibilité horizontale.
4. En déduire $T = \dfrac{\text{durée totale}}{n}$, convertir en secondes, puis calculer $f = \dfrac{1}{T}$.

**Exemple d'application.** $5$ périodes sur $8{,}0$ divisions à $0{,}5\ \mathrm{ms/div}$ : durée $4{,}0\ \mathrm{ms}$, $T = 0{,}80\ \mathrm{ms} = 8{,}0 \times 10^{-4}\ \mathrm{s}$, $f = 1{,}25 \times 10^3\ \mathrm{Hz}$.

## Mesurer la vitesse du son

1. Aligner la source et deux microphones, séparés d'une distance $d$ mesurée au mètre ruban (la plus grande possible).
2. Produire un son bref et enregistrer les deux signaux avec la même base de temps.
3. Mesurer le décalage $\Delta t$ entre les débuts des deux signaux.
4. Calculer $v = \dfrac{d}{\Delta t}$ en unités SI et comparer à $340\ \mathrm{m\cdot s^{-1}}$.

**Exemple d'application.** $d = 1{,}50\ \mathrm{m}$, $\Delta t = 4{,}4\ \mathrm{ms}$ : $v = \dfrac{1{,}50}{4{,}4 \times 10^{-3}} \approx 3{,}4 \times 10^2\ \mathrm{m\cdot s^{-1}}$.

## Exploiter une échelle de niveaux d'intensité sonore

1. Situer le niveau mesuré par rapport aux repères : $0\ \mathrm{dB}$ (seuil d'audibilité), $80\ \mathrm{dB}$ (seuil de risque), $120\ \mathrm{dB}$ (seuil de douleur).
2. Calculer l'écart au niveau de référence $80\ \mathrm{dB}$ et compter combien de fois il contient $3\ \mathrm{dB}$.
3. Diviser la durée de référence ($8\ \mathrm{h}$) par $2$ autant de fois.
4. Conclure sur le risque et proposer une protection.

**Exemple d'application.** Discothèque à $101\ \mathrm{dB}$ : écart $21\ \mathrm{dB} = 7 \times 3\ \mathrm{dB}$, durée $\dfrac{480\ \mathrm{min}}{2^7} \approx 3{,}8\ \mathrm{min}$. Une soirée entière sans protection expose à des lésions irréversibles.
