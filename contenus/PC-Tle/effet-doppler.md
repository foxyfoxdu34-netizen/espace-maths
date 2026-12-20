# Cours

## 1. Observations

Quand une ambulance s'approche, sa sirène paraît plus **aiguë** ; quand elle s'éloigne, plus **grave**. C'est l'**effet Doppler** : la fréquence **perçue** par un récepteur est différente de la fréquence **émise** lorsque l'émetteur et le récepteur sont en mouvement l'un par rapport à l'autre.

- Émetteur et récepteur se **rapprochent** : $f_R > f_E$ (son plus aigu, lumière décalée vers le bleu).
- Ils s'**éloignent** : $f_R < f_E$ (son plus grave, lumière décalée vers le rouge).

**Interprétation.** Pendant une période $T_E$, l'émetteur qui avance vers le récepteur « rattrape » en partie l'onde qu'il vient d'émettre : les fronts d'onde sont **resserrés** devant lui et **espacés** derrière lui.

## 2. Établir l'expression du décalage Doppler

Cas à une dimension : récepteur **fixe**, émetteur se déplaçant vers lui à la vitesse $v_E$, onde de célérité $v$ dans le milieu (immobile).

Deux crêtes successives sont émises à $T_E$ d'intervalle. Pendant ce temps, la première crête parcourt $v\,T_E$ et l'émetteur avance de $v_E\,T_E$. La distance entre les deux crêtes, c'est-à-dire la longueur d'onde perçue, vaut :

$$\lambda_R = v T_E - v_E T_E = (v - v_E)\,T_E$$

Comme $f_R = \dfrac{v}{\lambda_R}$ et $f_E = \dfrac{1}{T_E}$ :

$$f_R = f_E \times \frac{v}{v - v_E} \quad\text{(rapprochement)} \qquad f_R = f_E \times \frac{v}{v + v_E} \quad\text{(éloignement)}$$

Le **décalage Doppler** est $\Delta f = f_R - f_E$.

**Approximation** pour $v_E \ll v$ : $\dfrac{|\Delta f|}{f_E} \approx \dfrac{v_E}{v}$. Pour la lumière : $\dfrac{|\Delta \lambda|}{\lambda} \approx \dfrac{v_E}{c}$.

> **Exemple.** Sirène à $440\ \mathrm{Hz}$, véhicule à $25\ \mathrm{m\cdot s^{-1}}$ ($90\ \mathrm{km\cdot h^{-1}}$), $v = 340\ \mathrm{m\cdot s^{-1}}$ : $f_R \approx 475\ \mathrm{Hz}$ à l'approche, $f_R \approx 410\ \mathrm{Hz}$ en éloignement.

## 3. Applications

- **Mesure de vitesses** : radars routiers (ondes électromagnétiques réfléchies), vélocimétrie.
- **Médecine** : échographie Doppler pour mesurer la vitesse du sang dans les vaisseaux.
- **Astronomie** : le **décalage vers le rouge** (redshift) des raies spectrales des galaxies montre qu'elles s'éloignent (expansion de l'Univers) ; détection d'exoplanètes par les oscillations de la vitesse de leur étoile.
- **Météorologie** : radars Doppler pour la vitesse des précipitations.

# Exercices

### Exercice 1 · ★☆☆☆☆

Une moto approche d'un piéton immobile, puis s'éloigne. Décrire l'évolution du son perçu par le piéton.

<details><summary>Corrigé</summary>

À l'approche, le son perçu est plus aigu que le son émis ($f_R > f_E$) ; au passage, il devient brusquement plus grave ($f_R < f_E$) pendant l'éloignement.

</details>

### Exercice 2 · ★★☆☆☆

Une ambulance émet un son de $440\ \mathrm{Hz}$ et roule à $25\ \mathrm{m\cdot s^{-1}}$ ($v_{\text{son}} = 340\ \mathrm{m\cdot s^{-1}}$). Calculer la fréquence perçue par un observateur fixe quand elle s'approche, puis quand elle s'éloigne.

<details><summary>Corrigé</summary>

Approche : $f_R = 440 \times \dfrac{340}{340 - 25} \approx 475\ \mathrm{Hz}$. Éloignement : $f_R = 440 \times \dfrac{340}{340 + 25} \approx 410\ \mathrm{Hz}$.

</details>

### Exercice 3 · ★★★☆☆

Établir l'expression de $f_R$ dans le cas d'un émetteur qui **s'éloigne** d'un observateur fixe.

<details><summary>Corrigé</summary>

Pendant $T_E$, la première crête parcourt $vT_E$ vers l'observateur, et l'émetteur recule de $v_ET_E$. La distance entre deux crêtes successives vaut donc $\lambda_R = (v + v_E)T_E$. Ainsi $f_R = \dfrac{v}{\lambda_R} = f_E\dfrac{v}{v + v_E}$.

</details>

### Exercice 4 · ★★★☆☆

Un train klaxonne à $440\ \mathrm{Hz}$. Un observateur sur le quai perçoit $470\ \mathrm{Hz}$ à son approche. Déterminer la vitesse du train ($v = 340\ \mathrm{m\cdot s^{-1}}$).

<details><summary>Corrigé</summary>

$f_R = f_E\dfrac{v}{v - v_E} \iff v - v_E = \dfrac{f_E v}{f_R} \iff v_E = v\left(1 - \dfrac{f_E}{f_R}\right) = 340 \times \dfrac{30}{470} \approx 21{,}7\ \mathrm{m\cdot s^{-1}}$, soit environ $78\ \mathrm{km\cdot h^{-1}}$.

</details>

### Exercice 5 · ★★★☆☆

La raie $\mathrm{H\alpha}$ de l'hydrogène a une longueur d'onde de $656{,}3\ \mathrm{nm}$ au laboratoire. Dans le spectre d'une galaxie, on la mesure à $658{,}5\ \mathrm{nm}$. La galaxie s'approche-t-elle ou s'éloigne-t-elle ? Estimer sa vitesse ($c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$).

<details><summary>Corrigé</summary>

$\lambda$ augmente (décalage vers le rouge) : la galaxie s'éloigne. $v \approx c\dfrac{\Delta\lambda}{\lambda} = 3{,}00 \times 10^8 \times \dfrac{2{,}2}{656{,}3} \approx 1{,}0 \times 10^6\ \mathrm{m\cdot s^{-1}}$, soit environ $1000\ \mathrm{km\cdot s^{-1}}$.

</details>

### Exercice 6 · ★★★★☆

En échographie Doppler, une onde ultrasonore de $5{,}0\ \mathrm{MHz}$ est réfléchie par des globules rouges se déplaçant à $0{,}50\ \mathrm{m\cdot s^{-1}}$ vers la sonde. On admet $|\Delta f| = \dfrac{2 f_E v_{\text{sang}}}{v}$ avec $v = 1540\ \mathrm{m\cdot s^{-1}}$. Calculer le décalage. Pourquoi est-il audible ?

<details><summary>Corrigé</summary>

$|\Delta f| = \dfrac{2 \times 5{,}0 \times 10^6 \times 0{,}50}{1540} \approx 3{,}2 \times 10^3\ \mathrm{Hz}$. Ce décalage est dans le domaine audible ($20\ \mathrm{Hz}$ – $20\ \mathrm{kHz}$) : l'appareil le transforme en son.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Émetteur qui s'approche : $f_R$ comparée à $f_E$ <details><summary>Réponse</summary>$f_R > f_E$</details>
2. Son perçu quand la source s'éloigne <details><summary>Réponse</summary>Plus grave</details>
3. $f_R$ pour un émetteur qui s'approche <details><summary>Réponse</summary>$f_E\dfrac{v}{v - v_E}$</details>
4. $f_R$ pour un émetteur qui s'éloigne <details><summary>Réponse</summary>$f_E\dfrac{v}{v + v_E}$</details>
5. Longueur d'onde perçue devant l'émetteur mobile <details><summary>Réponse</summary>$\lambda_R = (v - v_E)T_E$</details>
6. Définition du décalage Doppler <details><summary>Réponse</summary>$\Delta f = f_R - f_E$</details>
7. Galaxie dont les raies sont décalées vers le rouge <details><summary>Réponse</summary>Elle s'éloigne</details>
8. Approximation pour $v_E \ll v$ <details><summary>Réponse</summary>$\dfrac{|\Delta f|}{f_E} \approx \dfrac{v_E}{v}$</details>
9. Deux applications de l'effet Doppler <details><summary>Réponse</summary>Radar routier, échographie Doppler, astronomie…</details>
10. L'effet Doppler concerne-t-il la lumière ? <details><summary>Réponse</summary>Oui, toutes les ondes</details>

# Fiches méthodes

## Exploiter l'expression du décalage Doppler

1. Identifier qui bouge (ici l'émetteur), s'il **s'approche** ($v - v_E$) ou **s'éloigne** ($v + v_E$).
2. Vérifier la cohérence : à l'approche, $f_R$ doit être **plus grande** que $f_E$.
3. Pour une vitesse inconnue : isoler $v_E$, par exemple $v_E = v\left(1 - \dfrac{f_E}{f_R}\right)$ à l'approche.
4. Convertir les vitesses en $\mathrm{m\cdot s^{-1}}$ ($\div 3{,}6$ depuis les $\mathrm{km\cdot h^{-1}}$).

## Établir l'expression (méthode des crêtes)

1. Deux crêtes successives émises à $T_E$ d'intervalle.
2. Distance parcourue par la première crête : $vT_E$ ; déplacement de l'émetteur : $v_ET_E$.
3. Distance entre les crêtes $= \lambda_R$ ; puis $f_R = v / \lambda_R$.
