# Cours

## 1. Trois modes de transfert thermique

- **Conduction** : transfert de proche en proche, **sans déplacement de matière**, par les chocs entre entités voisines. Exemple : une cuillère dans un bol chaud. Principal mode dans les solides.
- **Convection** : transfert **avec déplacement de matière** (fluide chaud qui monte, fluide froid qui descend). Exemple : radiateur qui chauffe l'air d'une pièce, eau qui bout.
- **Rayonnement** : transfert par **ondes électromagnétiques**, possible **dans le vide**. Exemple : énergie reçue du Soleil, chaleur ressentie devant un feu.

## 2. Flux thermique et résistance thermique

Le **flux thermique** $\Phi$ est l'énergie transférée par unité de temps : $\Phi = \dfrac{Q}{\Delta t}$, en watts ($\mathrm{W}$).

Pour une paroi dont les faces sont à $T_1 > T_2$ :

$$\Phi = \frac{T_1 - T_2}{R_{th}}$$

La **résistance thermique** $R_{th}$ (en $\mathrm{K\cdot W^{-1}}$) mesure la capacité de la paroi à **freiner** le transfert. Pour une paroi plane d'épaisseur $e$, de surface $S$, de conductivité thermique $\lambda$ (expression donnée) :

$$R_{th} = \frac{e}{\lambda S}$$

Des parois **successives** (en série) : les résistances s'**additionnent**. Un bon isolant a une faible conductivité $\lambda$ (laine de verre $\approx 0{,}04$, béton $\approx 1{,}5\ \mathrm{W\cdot m^{-1}\cdot K^{-1}}$).

> **Exemple.** Mur de béton ($e = 20\ \mathrm{cm}$, $\lambda = 1{,}5$, $S = 10\ \mathrm{m^2}$) : $R_{th} \approx 1{,}3 \times 10^{-2}\ \mathrm{K\cdot W^{-1}}$ ; pour $15\ \mathrm{°C}$ d'écart, $\Phi \approx 1{,}1\ \mathrm{kW}$. Avec $10\ \mathrm{cm}$ de laine de verre en plus ($R = 0{,}25\ \mathrm{K\cdot W^{-1}}$), $\Phi \approx 57\ \mathrm{W}$.

## 3. Bilan thermique du système Terre-atmosphère

**Loi de Stefan-Boltzmann** (donnée) : un corps à la température $T$ émet une puissance surfacique $p = \sigma T^4$, avec $\sigma = 5{,}67 \times 10^{-8}\ \mathrm{W\cdot m^{-2}\cdot K^{-4}}$.

**Modèle simple sans atmosphère.** La Terre reçoit du Soleil une puissance surfacique $S_0 \approx 1361\ \mathrm{W\cdot m^{-2}}$ sur un disque de surface $\pi R^2$ ; elle en **réfléchit** une fraction $\alpha$ (l'**albédo**, $\approx 0{,}30$). Elle émet sur toute sa sphère $4\pi R^2$. À l'équilibre :

$$(1 - \alpha)\,S_0\,\pi R^2 = \sigma T^4 \times 4\pi R^2 \quad\Longrightarrow\quad T = \left(\frac{(1-\alpha)S_0}{4\sigma}\right)^{1/4} \approx 255\ \mathrm{K}$$

soit environ $-18\ \mathrm{°C}$, alors que la température moyenne réelle est d'environ $15\ \mathrm{°C}$ ($288\ \mathrm{K}$).

**Effet de serre.** L'atmosphère (vapeur d'eau, $\mathrm{CO_2}$, méthane…) absorbe une partie du rayonnement infrarouge émis par le sol et en renvoie une partie vers lui : la température du sol augmente. Une **augmentation de l'albédo** fait baisser la température ; une **augmentation de l'effet de serre** la fait monter.

## 4. Loi de Newton et évolution de la température

Un système incompressible de capacité thermique $C = mc$, à la température $T$, est en contact avec un **thermostat** (milieu de température $T_{\text{ext}}$ constante). La **loi phénoménologique de Newton** (donnée) modélise le flux cédé :

$$\Phi = h\,S\,(T - T_{\text{ext}})$$

**Bilan d'énergie** pendant $\mathrm{d}t$ : $C\,\mathrm{d}T = -\Phi\,\mathrm{d}t$, d'où l'équation différentielle

$$\frac{\mathrm{d}T}{\mathrm{d}t} + \frac{1}{\tau}T = \frac{T_{\text{ext}}}{\tau} \qquad \tau = \frac{mc}{hS}$$

**Solution** avec $T(0) = T_0$ :

$$T(t) = T_{\text{ext}} + (T_0 - T_{\text{ext}})\,\mathrm{e}^{-t/\tau}$$

$\tau$ est le **temps caractéristique** : à $t = \tau$, l'écart à $T_{\text{ext}}$ a été divisé par $\mathrm{e}$ (il en reste $37\ \%$) ; après $5\tau$, l'équilibre est pratiquement atteint.

> **Exemple.** Un café à $80\ \mathrm{°C}$ dans une pièce à $20\ \mathrm{°C}$, $\tau = 10\ \mathrm{min}$ : $T(10\ \mathrm{min}) = 20 + 60\,\mathrm{e}^{-1} \approx 42\ \mathrm{°C}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Identifier le mode de transfert thermique principal : a) la main sur une rampe métallique froide ; b) l'air chaud qui monte au-dessus d'un radiateur ; c) l'énergie du Soleil qui atteint la Terre.

<details><summary>Corrigé</summary>

a) Conduction. b) Convection. c) Rayonnement.

</details>

### Exercice 2 · ★★☆☆☆

Une paroi a une résistance thermique de $0{,}50\ \mathrm{K\cdot W^{-1}}$. Il fait $20\ \mathrm{°C}$ dedans et $-5\ \mathrm{°C}$ dehors. Calculer le flux thermique et l'énergie perdue en $24\ \mathrm{h}$.

<details><summary>Corrigé</summary>

$\Phi = \dfrac{25}{0{,}50} = 50\ \mathrm{W}$, de l'intérieur vers l'extérieur. $Q = \Phi\,\Delta t = 50 \times 86\,400 \approx 4{,}3 \times 10^6\ \mathrm{J}$.

</details>

### Exercice 3 · ★★☆☆☆

Calculer le flux à travers un mur de béton ($e = 20\ \mathrm{cm}$, $\lambda = 1{,}5\ \mathrm{W\cdot m^{-1}\cdot K^{-1}}$, $S = 10\ \mathrm{m^2}$) pour un écart de $15\ \mathrm{°C}$, puis avec $10\ \mathrm{cm}$ de laine de verre ($\lambda = 0{,}04$) ajoutée. Conclure.

<details><summary>Corrigé</summary>

$R_{\text{béton}} = \dfrac{0{,}20}{1{,}5 \times 10} \approx 0{,}013\ \mathrm{K\cdot W^{-1}}$, $\Phi \approx 1{,}1 \times 10^3\ \mathrm{W}$.
$R_{\text{laine}} = \dfrac{0{,}10}{0{,}04 \times 10} = 0{,}25\ \mathrm{K\cdot W^{-1}}$, $R_{\text{tot}} \approx 0{,}263$, $\Phi \approx 57\ \mathrm{W}$ : l'isolant divise les pertes par environ 20.

</details>

### Exercice 4 · ★★★☆☆

En utilisant le modèle sans atmosphère, calculer la température moyenne de la Terre pour un albédo de $0{,}30$ puis de $0{,}40$ ($S_0 = 1361\ \mathrm{W\cdot m^{-2}}$, $\sigma = 5{,}67 \times 10^{-8}$ SI). Commenter l'écart avec la valeur réelle $288\ \mathrm{K}$.

<details><summary>Corrigé</summary>

$T = \left(\dfrac{(1-\alpha)S_0}{4\sigma}\right)^{1/4}$ : $\alpha = 0{,}30$ donne $T \approx 255\ \mathrm{K}$ ; $\alpha = 0{,}40$ donne $T \approx 245\ \mathrm{K}$ (plus d'énergie réfléchie, Terre plus froide).
L'écart d'environ $33\ \mathrm{K}$ avec la réalité est dû à l'effet de serre, absent du modèle.

</details>

### Exercice 5 · ★★★☆☆

Un café à $80\ \mathrm{°C}$ refroidit dans une pièce à $20\ \mathrm{°C}$ ; $\tau = 10\ \mathrm{min}$.

1. Donner $T(t)$.
2. Au bout de combien de temps le café est-il à $50\ \mathrm{°C}$ ? à $25\ \mathrm{°C}$ ?

<details><summary>Corrigé</summary>

1. $T(t) = 20 + 60\,\mathrm{e}^{-t/10}$ ($t$ en min).

2. $50\ \mathrm{°C}$ : $\mathrm{e}^{-t/10} = \dfrac{1}{2}$, $t = 10\ln 2 \approx 6{,}9\ \mathrm{min}$. $25\ \mathrm{°C}$ : $\mathrm{e}^{-t/10} = \dfrac{1}{12}$, $t = 10\ln 12 \approx 25\ \mathrm{min}$.

</details>

### Exercice 6 · ★★★★☆

Établir l'équation différentielle vérifiée par la température $T$ d'un système incompressible ($m$, $c$) échangeant avec un thermostat à $T_{\text{ext}}$ selon la loi de Newton $\Phi = hS(T - T_{\text{ext}})$, puis la résoudre. Calculer $\tau$ pour $m = 0{,}25\ \mathrm{kg}$ d'eau, $h = 10\ \mathrm{W\cdot m^{-2}\cdot K^{-1}}$, $S = 0{,}030\ \mathrm{m^2}$.

<details><summary>Corrigé</summary>

Entre $t$ et $t + \mathrm{d}t$ : $\mathrm{d}U = mc\,\mathrm{d}T = -\Phi\,\mathrm{d}t$, d'où $mc\,\dfrac{\mathrm{d}T}{\mathrm{d}t} = -hS(T - T_{\text{ext}})$, soit $\dfrac{\mathrm{d}T}{\mathrm{d}t} = -\dfrac{1}{\tau}(T - T_{\text{ext}})$ avec $\tau = \dfrac{mc}{hS}$.
Solution particulière constante $T_{\text{ext}}$, solutions de l'équation homogène $K\mathrm{e}^{-t/\tau}$ ; avec $T(0) = T_0$ : $T(t) = T_{\text{ext}} + (T_0 - T_{\text{ext}})\mathrm{e}^{-t/\tau}$.
$\tau = \dfrac{0{,}25 \times 4180}{10 \times 0{,}030} \approx 3{,}5 \times 10^3\ \mathrm{s}$ (environ $58\ \mathrm{min}$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Mode de transfert possible dans le vide <details><summary>Réponse</summary>Le rayonnement</details>
2. Mode de transfert avec déplacement de matière <details><summary>Réponse</summary>La convection</details>
3. Relation flux – résistance thermique <details><summary>Réponse</summary>$\Phi = \dfrac{T_1 - T_2}{R_{th}}$</details>
4. Unité de la résistance thermique <details><summary>Réponse</summary>$\mathrm{K\cdot W^{-1}}$</details>
5. Résistances de parois successives <details><summary>Réponse</summary>Elles s'additionnent</details>
6. Définition de l'albédo <details><summary>Réponse</summary>Fraction du rayonnement solaire réfléchie</details>
7. Loi de Stefan-Boltzmann <details><summary>Réponse</summary>$p = \sigma T^4$</details>
8. Température de la Terre sans effet de serre <details><summary>Réponse</summary>Environ $255\ \mathrm{K}$ ($-18\ \mathrm{°C}$)</details>
9. Solution $T(t)$ avec la loi de Newton <details><summary>Réponse</summary>$T_{\text{ext}} + (T_0 - T_{\text{ext}})\mathrm{e}^{-t/\tau}$</details>
10. Pourcentage de l'écart initial restant à $t = \tau$ <details><summary>Réponse</summary>Environ $37\ \%$</details>
11. Durée pour atteindre pratiquement l'équilibre <details><summary>Réponse</summary>Environ $5\tau$</details>

# Fiches méthodes

## Calculer un flux thermique à travers une paroi

1. Calculer chaque résistance $R = \dfrac{e}{\lambda S}$ (épaisseur en mètres).
2. Additionner les résistances des couches successives.
3. $\Phi = \dfrac{\Delta T}{R_{\text{tot}}}$ ; énergie perdue $Q = \Phi\,\Delta t$.

## Modéliser le refroidissement (loi de Newton)

1. Bilan pendant $\mathrm{d}t$ : $mc\,\mathrm{d}T = -hS(T - T_{\text{ext}})\,\mathrm{d}t$.
2. Mettre sous la forme $\dfrac{\mathrm{d}T}{\mathrm{d}t} = -\dfrac{1}{\tau}(T - T_{\text{ext}})$ et identifier $\tau = \dfrac{mc}{hS}$.
3. Solution : $T = T_{\text{ext}} + (T_0 - T_{\text{ext}})\mathrm{e}^{-t/\tau}$.
4. Pour une durée : isoler l'exponentielle puis appliquer $\ln$.
5. Graphiquement : la tangente à l'origine coupe l'asymptote $T = T_{\text{ext}}$ à $t = \tau$.
