// Épreuve type bac n° 2 : sujet original, format de la session 2027.
import { repere, COULEURS } from "../../college-maths.js";
const T = String.raw;

export default {
  titre: "Épreuve type n° 2", duree: 240, langue: 2,
  calculatrice: "L'usage de la calculatrice est autorisé.",
  exercices: [
    {
      titre: "Perfusion ou comprimé ?", points: 6,
      notions: ["Primitives, équations différentielles", "Compléments sur la dérivation", "Continuité des fonctions", "Calcul intégral", "Limites des fonctions"],
      enonce: T`On étudie la concentration d'un médicament dans le sang d'une patiente, en mg/L, en fonction du temps $t$, en heures. Le médicament est efficace lorsque sa concentration est supérieure ou égale à $2$ mg/L.

### Partie A : la perfusion

Avec une perfusion, la concentration est une fonction $y$ solution de l'équation différentielle $(E)$ : $y' = -0{,}5y + 3$. À l'instant $t = 0$, la concentration est nulle.

**1.** Résoudre l'équation différentielle $(E)$ sur $[0\,;+\infty[$.

**2.** Montrer que la concentration est donnée par $y(t) = 6\left(1 - \mathrm{e}^{-0{,}5t}\right)$.

**3.** Déterminer la limite de $y$ en $+\infty$ et l'interpréter.

**4.** Au bout de combien de temps le médicament devient-il efficace ? Donner la valeur exacte, puis une valeur arrondie à la minute.

### Partie B : le comprimé

Avec un comprimé, la concentration est donnée par $c(t) = 6t\,\mathrm{e}^{-0{,}5t}$ pour $t \geqslant 0$.
${repere({ x: [0, 12], y: [0, 5], ux: 34, uy: 40, courbes: [{ f: (t) => 6 * t * Math.exp(-t / 2), couleur: COULEURS.bleu, nom: "c", en: 3 }], segments: [[0, 2, 12, 2, COULEURS.rouge, true]], noms: ["t (h)", "c(t)"], alt: "Courbe de la concentration c en fonction du temps et droite horizontale à 2 mg par litre" })}
**1.** Déterminer la limite de $c$ en $+\infty$.

**2.** Montrer que $c'(t) = 3(2 - t)\,\mathrm{e}^{-0{,}5t}$. Dresser le tableau de variations de $c$ et donner la concentration maximale, arrondie au dixième.

**3.** Montrer que l'équation $c(t) = 2$ a exactement deux solutions, $t_1$ et $t_2$ avec $t_1 < t_2$. Donner leurs valeurs arrondies au centième. Pendant combien de temps environ le médicament est-il efficace ?

**4.** Étudier la convexité de $c$. À quel instant la concentration diminue-t-elle le plus vite ?

**5. a.** À l'aide d'une intégration par parties, montrer que $\displaystyle\int_0^8 c(t)\,\mathrm{d}t = 24 - 120\,\mathrm{e}^{-4}$.

**b.** En déduire la concentration moyenne pendant les huit premières heures, arrondie au dixième.

### Partie C : comparaison

Citer un avantage du comprimé et un avantage de la perfusion, en utilisant les résultats précédents.`,
      corrige: T`### Partie A

**1.** (0,5 point) La fonction constante $6$ est solution, car $0 = -0{,}5 \times 6 + 3$. Les solutions sont les fonctions $t \mapsto C\mathrm{e}^{-0{,}5t} + 6$, où $C$ est un réel.

**2.** (0,25 point) $y(0) = 0$ donne $C + 6 = 0$, donc $C = -6$ et $y(t) = 6 - 6\mathrm{e}^{-0{,}5t} = 6\left(1 - \mathrm{e}^{-0{,}5t}\right)$.

**3.** (0,25 point) $\mathrm{e}^{-0{,}5t} \to 0$, donc $y(t) \to 6$. À long terme, la concentration se stabilise autour de $6$ mg/L.

**4.** (0,75 point) On résout $6\left(1 - \mathrm{e}^{-0{,}5t}\right) \geqslant 2$, soit $\mathrm{e}^{-0{,}5t} \leqslant \dfrac{2}{3}$, puis $-0{,}5t \leqslant \ln\dfrac{2}{3}$ et $t \geqslant 2\ln\dfrac{3}{2}$. Or $2\ln\dfrac{3}{2} \approx 0{,}811$ h, soit environ $49$ minutes.

### Partie B

**1.** (0,25 point) $c(t) = 12 \times \dfrac{0{,}5t}{\mathrm{e}^{0{,}5t}}$. Par croissances comparées, $c(t) \to 0$.

**2.** (0,75 point) $c'(t) = 6\mathrm{e}^{-0{,}5t} + 6t \times (-0{,}5)\mathrm{e}^{-0{,}5t} = (6 - 3t)\mathrm{e}^{-0{,}5t} = 3(2 - t)\mathrm{e}^{-0{,}5t}$. Une exponentielle est positive, donc $c'(t)$ est du signe de $2 - t$. La fonction $c$ croît de $0$ à $c(2)$ sur $[0\,;2]$, puis décroît vers $0$ sur $[2\,;+\infty[$. Le maximum est $c(2) = 12\mathrm{e}^{-1} \approx 4{,}4$ mg/L.

**3.** (1 point) Sur $[0\,;2]$, $c$ est continue et strictement croissante, $c(0) = 0$ et $c(2) > 2$. D'après le corollaire du théorème des valeurs intermédiaires, l'équation a une unique solution $t_1$ dans cet intervalle. Sur $[2\,;+\infty[$, $c$ est continue et strictement décroissante, de $c(2) > 2$ vers $0$ : il y a une unique solution $t_2$.

À la calculatrice, $t_1 \approx 0{,}41$ et $t_2 \approx 5{,}67$. Le médicament est efficace pendant environ $5{,}67 - 0{,}41 = 5{,}26$ h, soit à peu près $5$ h $15$ min.

**4.** (0,75 point) $c''(t) = -3\mathrm{e}^{-0{,}5t} + 3(2 - t)(-0{,}5)\mathrm{e}^{-0{,}5t} = 1{,}5(t - 4)\mathrm{e}^{-0{,}5t}$. Donc $c$ est concave sur $[0\,;4]$ et convexe sur $[4\,;+\infty[$. La dérivée $c'$ décroît jusqu'à $t = 4$ puis croît : elle est minimale, et négative, pour $t = 4$. La concentration diminue le plus vite au bout de $4$ heures.

**5. a.** (0,75 point) On pose $u(t) = 6t$ et $v'(t) = \mathrm{e}^{-0{,}5t}$, donc $u'(t) = 6$ et $v(t) = -2\mathrm{e}^{-0{,}5t}$. Ces fonctions sont dérivables et leurs dérivées sont continues.

$\displaystyle\int_0^8 c(t)\,\mathrm{d}t = \left[-12t\,\mathrm{e}^{-0{,}5t}\right]_0^8 + 12\int_0^8 \mathrm{e}^{-0{,}5t}\,\mathrm{d}t = -96\mathrm{e}^{-4} + 12\left[-2\mathrm{e}^{-0{,}5t}\right]_0^8 = -96\mathrm{e}^{-4} - 24\mathrm{e}^{-4} + 24 = 24 - 120\mathrm{e}^{-4}$.

**b.** (0,25 point) La concentration moyenne est $\dfrac{1}{8}\left(24 - 120\mathrm{e}^{-4}\right) = 3 - 15\mathrm{e}^{-4} \approx 2{,}7$ mg/L.

### Partie C

(0,5 point) Le comprimé agit plus vite : le seuil est atteint en $0{,}41$ h, soit environ $25$ minutes, contre $49$ minutes pour la perfusion. Mais son effet s'arrête après moins de $6$ heures. La perfusion garde une concentration efficace aussi longtemps que nécessaire, et cette concentration ne dépasse jamais $6$ mg/L.`,
    },
    {
      titre: "Vrai ou faux", points: 4,
      notions: ["Fonction logarithme", "Suites", "Combinatoire et dénombrement", "Représentations paramétriques et équations cartésiennes"],
      enonce: T`Pour chacune des affirmations suivantes, dire si elle est vraie ou fausse et justifier la réponse. Une réponse non justifiée ne rapporte aucun point.

**Affirmation 1.** L'équation $\ln(x) + \ln(x - 2) = \ln(8)$ a exactement une solution réelle.

**Affirmation 2.** La suite $(u_n)$ définie pour tout entier naturel $n$ par $u_n = \dfrac{(-1)^n\,n}{n^2 + 1}$ n'a pas de limite, car son signe change sans cesse.

**Affirmation 3.** Dans un repère orthonormé de l'espace, les droites $d$ et $d'$ de représentations paramétriques

$$d : \begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3 + 2t \end{cases} (t \in \mathbb{R}) \qquad d' : \begin{cases} x = 2s \\ y = 1 + s \\ z = 5 - s \end{cases} (s \in \mathbb{R})$$

sont sécantes.

**Affirmation 4.** Un club compte $7$ filles et $5$ garçons. Il y a $460$ façons de former une équipe de $4$ personnes qui contient au moins un garçon.`,
      corrige: T`**Affirmation 1 : vraie.** (1 point) L'équation n'a de sens que si $x > 0$ et $x - 2 > 0$, donc pour $x > 2$. Sur cet intervalle, elle équivaut à $\ln(x(x-2)) = \ln 8$, soit $x^2 - 2x - 8 = 0$. Le discriminant est $36$ et les racines sont $4$ et $-2$. Seul $4$ est supérieur à $2$ : il y a exactement une solution.

**Affirmation 2 : fausse.** (1 point) Pour tout $n \geqslant 1$, $-\dfrac{n}{n^2 + 1} \leqslant u_n \leqslant \dfrac{n}{n^2 + 1}$. Or $\dfrac{n}{n^2 + 1} = \dfrac{1}{n + \frac{1}{n}}$ tend vers $0$. D'après le théorème des gendarmes, $(u_n)$ converge vers $0$. Changer de signe n'empêche pas de converger.

**Affirmation 3 : fausse.** (1 point) On cherche $t$ et $s$ tels que $1 + t = 2s$, $2 - t = 1 + s$ et $3 + 2t = 5 - s$. En ajoutant les deux premières égalités, $3 = 1 + 3s$, donc $s = \dfrac{2}{3}$ et $t = \dfrac{1}{3}$. La troisième donnerait $3 + \dfrac{2}{3} = 5 - \dfrac{2}{3}$, soit $\dfrac{11}{3} = \dfrac{13}{3}$, ce qui est faux. Les droites n'ont aucun point commun : elles ne sont pas sécantes.

**Affirmation 4 : vraie.** (1 point) Il y a $\dbinom{12}{4} = 495$ équipes en tout, et $\dbinom{7}{4} = 35$ équipes sans garçon. Il reste $495 - 35 = 460$ équipes qui contiennent au moins un garçon.`,
    },
    {
      titre: "Le monte-charge", points: 4,
      notions: ["Succession d’épreuves indépendantes, schéma de Bernoulli", "Sommes de variables aléatoires", "Concentration, loi des grands nombres"],
      enonce: T`Un entrepôt expédie des colis. On choisit un colis au hasard. La probabilité qu'il soit fragile est $0{,}15$. Un colis fragile porte une étiquette rouge avec la probabilité $0{,}9$. Un colis qui n'est pas fragile porte cette étiquette par erreur avec la probabilité $0{,}02$.

*Les probabilités seront arrondies à $10^{-3}$ si nécessaire.*

**1.** On note $F$ l'évènement « le colis est fragile » et $R$ l'évènement « le colis porte une étiquette rouge ».

**a.** Montrer que $P(R) = 0{,}152$.

**b.** Un colis porte une étiquette rouge. Quelle est la probabilité qu'il soit fragile ?

**2.** Un monte-charge transporte $50$ colis. Les colis sont choisis de façon indépendante. On note $X$ le nombre de colis fragiles.

**a.** Donner la loi de $X$, son espérance et sa variance.

**b.** Calculer la probabilité qu'il y ait au moins $10$ colis fragiles.

**3.** La masse d'un colis, en kg, est une variable aléatoire d'espérance $12$ et d'écart type $1{,}5$. On note $M_1, M_2, \dots, M_{50}$ les masses des $50$ colis, supposées indépendantes, et $S = M_1 + M_2 + \dots + M_{50}$.

**a.** Calculer l'espérance et la variance de $S$.

**b.** Le monte-charge se bloque si la masse totale atteint $650$ kg. Montrer que la probabilité de blocage est inférieure ou égale à $0{,}045$.

**c.** La responsable veut transporter $55$ colis à la fois. La même méthode permet-elle encore de garantir une probabilité de blocage inférieure à $0{,}05$ ? Que lui conseiller ?`,
      corrige: T`**1. a.** (0,5 point) D'après la formule des probabilités totales, $P(R) = 0{,}15 \times 0{,}9 + 0{,}85 \times 0{,}02 = 0{,}135 + 0{,}017 = 0{,}152$.

**b.** (0,5 point) $P_R(F) = \dfrac{0{,}135}{0{,}152} \approx 0{,}888$.

**2. a.** (0,75 point) On répète $50$ épreuves de Bernoulli identiques et indépendantes, de succès « le colis est fragile ». $X$ suit la loi $\mathcal{B}(50\,;0{,}15)$. $E(X) = 50 \times 0{,}15 = 7{,}5$ et $V(X) = 50 \times 0{,}15 \times 0{,}85 = 6{,}375$.

**b.** (0,5 point) $P(X \geqslant 10) = 1 - P(X \leqslant 9) \approx 0{,}209$.

**3. a.** (0,5 point) Par linéarité, $E(S) = 50 \times 12 = 600$. Les masses sont indépendantes, donc les variances s'ajoutent : $V(S) = 50 \times 1{,}5^2 = 112{,}5$.

**b.** (0,5 point) Si $S \geqslant 650$, alors $|S - 600| \geqslant 50$. Donc $P(S \geqslant 650) \leqslant P(|S - 600| \geqslant 50) \leqslant \dfrac{112{,}5}{50^2} = 0{,}045$, d'après l'inégalité de Bienaymé-Tchebychev.

**c.** (0,75 point) Avec $55$ colis, l'espérance est $55 \times 12 = 660$ kg : en moyenne, la limite de $650$ kg est déjà dépassée. La méthode ne garantit plus rien, et le blocage est même probable. Il ne faut pas dépasser $50$ colis environ.

Pour vérifier, avec $51$ colis, on obtient $E(S) = 612$, $V(S) = 114{,}75$ et la majoration $\dfrac{114{,}75}{38^2} \approx 0{,}079$, qui dépasse $0{,}05$. Avec cette méthode, $50$ colis est donc le plus grand nombre que l'on peut garantir.`,
    },
    {
      titre: "Le drone et les antennes", points: 4,
      notions: ["Vecteurs, droites et plans de l’espace", "Orthogonalité et distances dans l’espace", "Représentations paramétriques et équations cartésiennes"],
      enonce: T`Dans un repère orthonormé de l'espace, l'unité est le kilomètre. Un drone se déplace en ligne droite à vitesse constante. À l'instant $t$, en minutes, avec $t \geqslant 0$, il se trouve au point $M_t$ de coordonnées $(2t\,;1 + t\,;2 + 2t)$. Une antenne est installée au sommet d'une montagne, au point $P(4\,;0\,;3)$.

**1. a.** Donner la position $A$ du drone à l'instant $t = 0$ et un vecteur directeur $\vec{u}$ de sa trajectoire $d$.

**b.** Quelle est la vitesse du drone, en km par minute ?

**2. a.** Montrer que, pour tout $t \geqslant 0$, $PM_t^{\,2} = 9(t - 1)^2 + 9$.

**b.** À quel instant le drone est-il le plus proche de l'antenne ? Quelle est alors la distance ? On note $H$ la position du drone à cet instant.

**c.** Vérifier que $H$ est le projeté orthogonal de $P$ sur la droite $d$.

**d.** L'antenne capte le signal du drone jusqu'à $5$ km. Pendant combien de temps le signal est-il capté à partir de l'instant $t = 0$ ?

**3. a.** Montrer que le plan $\mathcal{P}$ qui contient la droite $d$ et le point $P$ a pour équation $x + 2y - 2z + 2 = 0$.

**b.** Une seconde antenne est placée au point $Q(6\,;5\,;0)$. Calculer sa distance au plan $\mathcal{P}$.

**4.** On note $B$ la position du drone à l'instant $t = 2$. Calculer le volume du tétraèdre $ABPQ$, en km³.`,
      corrige: T`**1. a.** (0,25 point) $A(0\,;1\,;2)$ et $\vec{u}(2\,;1\,;2)$.

**b.** (0,25 point) En une minute, le déplacement est $\vec{u}$, de norme $\sqrt{4 + 1 + 4} = 3$. La vitesse est de $3$ km par minute.

**2. a.** (0,5 point) $\overrightarrow{PM_t}(2t - 4\,;1 + t\,;2t - 1)$. Donc $PM_t^{\,2} = (2t-4)^2 + (1+t)^2 + (2t-1)^2 = 9t^2 - 18t + 18 = 9(t^2 - 2t + 1) + 9 = 9(t-1)^2 + 9$.

**b.** (0,5 point) Cette expression est minimale quand $(t-1)^2 = 0$, donc pour $t = 1$. La distance minimale est $\sqrt{9} = 3$ km, et $H(2\,;2\,;4)$.

**c.** (0,25 point) $H \in d$ et $\overrightarrow{PH}(-2\,;2\,;1)$. $\overrightarrow{PH}\cdot\vec{u} = -4 + 2 + 2 = 0$ : la droite $(PH)$ est perpendiculaire à $d$. $H$ est bien le projeté orthogonal de $P$ sur $d$.

**d.** (0,5 point) $9(t-1)^2 + 9 \leqslant 25$ équivaut à $(t-1)^2 \leqslant \dfrac{16}{9}$, soit $-\dfrac{1}{3} \leqslant t \leqslant \dfrac{7}{3}$. Comme $t \geqslant 0$, le signal est capté pendant $\dfrac{7}{3}$ de minute, soit $2$ min $20$ s.

**3. a.** (0,75 point) Les points de $d$ vérifient l'équation : $2t + 2(1 + t) - 2(2 + 2t) + 2 = 2t + 2 + 2t - 4 - 4t + 2 = 0$ pour tout $t$. Le point $P$ aussi : $4 + 0 - 6 + 2 = 0$. Le point $P$ n'est pas sur $d$, car la distance de $P$ à $d$ est $3$. Il existe donc un seul plan qui contient $d$ et $P$, et c'est le plan d'équation $x + 2y - 2z + 2 = 0$.

**b.** (0,5 point) La distance est $\dfrac{|6 + 10 - 0 + 2|}{\sqrt{1 + 4 + 4}} = \dfrac{18}{3} = 6$ km.

**4.** (0,5 point) $A$, $B$ et $P$ sont dans le plan $\mathcal{P}$. Le triangle $ABP$ a pour base $AB = 2 \times 3 = 6$ et pour hauteur $PH = 3$ : son aire est $9$ km². La hauteur du tétraèdre issue de $Q$ est $6$. Le volume est $\dfrac{1}{3} \times 9 \times 6 = 18$ km³.`,
    },
  ],
};
