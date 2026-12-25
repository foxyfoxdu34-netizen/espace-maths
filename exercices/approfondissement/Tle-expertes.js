// Terminale, approfondissement : maths expertes (proposé seulement aux élèves qui suivent l'option).
import { entier, choix, nb, texFrac, fraction, valeur, expr, arrondi, arrondie } from "../outils.js";
import { complexe, texC } from "../complexes.js";
import { puissMod, inverse, bezout } from "../arithmetique.js";
import { pgcd } from "../outils.js";
import { T, pb, calc, red } from "./aides.js";

const CG = "Nombres complexes : point de vue géométrique", CA = "Nombres complexes : point de vue algébrique";

export default [
  pb(4, ["Nombres premiers", "PGCD, théorèmes de Bézout et de Gauss", "Divisibilité et congruences"], "le chiffrement RSA", () => {
    let p, q, phi, e;
    do { [p, q] = choix([[3, 11], [5, 11], [7, 11], [5, 17], [7, 13], [11, 13], [5, 13], [3, 17], [7, 17]]); phi = (p - 1) * (q - 1); e = choix([3, 5, 7, 11, 13].filter((x) => pgcd(x, phi) === 1)); } while (!e || inverse(e, phi) === e || (e - 1) % (phi / pgcd(p - 1, q - 1)) === 0);
    const n = p * q, d = inverse(e, phi); let M; do M = entier(2, Math.min(n - 2, 30)); while (pgcd(M, n) !== 1 || puissMod(M, e, n) === M);
    const C = puissMod(M, e, n);
    return ["Échanger un secret en public", T`En 1977, Rivest, Shamir et Adleman inventent un chiffrement encore utilisé pour les paiements en ligne : le **chiffrement RSA**. Alice choisit deux nombres premiers différents $p$ et $q$ et calcule $n = pq$ et $m = (p-1)(q-1)$. Elle choisit un entier $e$ premier avec $m$, puis cherche l'entier $d$, compris entre $1$ et $m$, tel que $ed \equiv 1 \pmod{m}$.

- Elle publie $n$ et $e$ : tout le monde peut lui écrire.
- Elle garde $d$ secret.
- Pour lui envoyer un nombre $M$ (avec $0 \leqslant M < n$), on calcule le reste $C$ de $M^e$ dans la division par $n$.
- Alice retrouve $M$ : c'est le reste de $C^d$ dans la division par $n$.

On prend ici $p = ${p}$, $q = ${q}$ et $e = ${e}$. Dans la réalité, $p$ et $q$ ont des centaines de chiffres.`, [
      calc(T`Calculer la clé secrète $d$.`, valeur(d), "bezout", T`$m = ${p - 1} \times ${q - 1} = ${phi}$. L'algorithme d'Euclide étendu donne une relation de Bézout entre $${e}$ et $${phi}$, d'où $d = ${d}$. On vérifie : $${e} \times ${d} = ${e * d} = ${(e * d - 1) / phi} \times ${phi} + 1$.`, T`Remonte l'algorithme d'Euclide pour $${phi}$ et $${e}$.`),
      calc(T`On veut envoyer $M = ${M}$ à Alice. Quel nombre $C$ faut-il lui transmettre ?`, valeur(C), "congruences", T`On calcule $${M}^{${e}}$ modulo $${n}$ en réduisant à chaque étape : $${M}^2 \equiv ${puissMod(M, 2, n)}$, puis on combine les puissances. On trouve $C = ${C}$.`, "Calcule les carrés successifs en réduisant modulo n à chaque étape."),
      red(T`Démontrer que, si $M$ n'est divisible ni par $p$ ni par $q$, alors $C^d \equiv M \pmod{n}$. On pourra utiliser le petit théorème de Fermat.`, [T`J'écris $ed = 1 + km$ avec $k$ entier`, T`J'applique Fermat modulo $p$, puis modulo $q$`, T`Je conclus avec le théorème de Gauss, car $p$ et $q$ sont premiers entre eux`], T`$ed = 1 + k(p-1)(q-1)$. Modulo $p$ : $M^{p-1} \equiv 1$, donc $M^{ed} = M \times \left(M^{p-1}\right)^{k(q-1)} \equiv M$. De même modulo $q$. Donc $p$ et $q$ divisent $M^{ed} - M$ ; comme ils sont premiers entre eux, leur produit $n$ divise $M^{ed} - M$, soit $C^d \equiv M \pmod{n}$.`),
      calc(T`Une espionne connaît $n$ et réussit à apprendre $m = (p-1)(q-1)$. Elle connaît alors $p$ et $q$. Pour $n = ${n}$ et $m = ${phi}$, combien vaut $p + q$ ?`, valeur(p + q), "algebre", T`$m = pq - (p + q) + 1 = n - (p+q) + 1$, donc $p + q = n - m + 1 = ${p + q}$. Les nombres $p$ et $q$ sont alors les solutions de $x^2 - ${p + q}x + ${n} = 0$.`, T`Développe $(p-1)(q-1)$.`),
      red(T`Pourquoi ce chiffrement est-il sûr avec de très grands nombres premiers ? Quel est le danger si $M$ est toujours choisi parmi peu de messages possibles, par exemple « oui » ou « non » ?`, [T`Il faudrait factoriser $n$, ce qu'on ne sait pas faire assez vite pour de grands nombres`, "Avec peu de messages possibles, l'espionne les chiffre tous et compare"], T`Trouver $d$ demande de connaître $m$, donc de factoriser $n$. Aucune méthode connue n'est assez rapide pour un nombre de plus de $600$ chiffres sur un ordinateur classique. Mais la clé $e$ est publique : si seuls « oui » et « non » sont possibles, l'espionne chiffre les deux et compare. En pratique, on ajoute donc une part de hasard au message.`),
    ]];
  }),

  pb(5, [CG, CA, "Suites"], "les similitudes directes", () => {
    const [a, b] = choix([[1, 1], [1, -1]]), k = 2, z0 = [2 * entier(1, 4), 0], w = [entier(-3, 3), entier(1, 3)];
    // a = (1+i)/2 ou (1-i)/2 ; b choisi pour que le point fixe soit w
    const A = [a / k, b / k], un = [1 - A[0], -A[1]], B = [un[0] * w[0] - un[1] * w[1], un[0] * w[1] + un[1] * w[0]];
    const start = [w[0] + z0[0], w[1]], r0 = z0[0], fr = (x) => (Number.isInteger(x) ? x : x), z1 = [A[0] * start[0] - A[1] * start[1] + B[0], A[0] * start[1] + A[1] * start[0] + B[1]];
    const n = choix([8, 12, 16, 20]), eps = choix([0.01, 0.001]);
    const N = Math.ceil((2 * Math.log(r0 / eps)) / Math.log(2) - 1e-9), at = T`\dfrac{1 ${b > 0 ? "+" : "-"} i}{2}`;
    return ["Une spirale vers un trésor", T`Dans le plan complexe, une **similitude directe** est une transformation qui, à un point d'affixe $z$, associe le point d'affixe $z' = az + b$, où $a$ et $b$ sont des complexes et $a \neq 0$. Elle multiplie toutes les distances par $|a|$ et fait tourner les figures de l'angle $\arg(a)$. Si $a \neq 1$, il existe un unique point qui ne bouge pas : c'est son **centre**.

Un robot part du point $M_0$ d'affixe $z_0 = ${texC(...start)}$. À chaque étape, il passe du point $M_n$ d'affixe $z_n$ au point $M_{n+1}$ d'affixe

$$z_{n+1} = ${at}\,z_n ${texC(B[0], B[1], nb).replace(/^(?!-)/, "+ ").replace(/^-/, "- ")}.$$`, [
      calc(T`Calculer $z_1$.`, complexe(z1[0], z1[1]), "calculC", T`On remplace $z_0$ par sa valeur : $z_1 = ${texC(z1[0], z1[1])}$.`),
      calc(T`Déterminer l'affixe $\omega$ du centre $\Omega$ de cette similitude.`, complexe(w[0], w[1]), "calculC", T`On résout $\omega = ${at}\,\omega + b$, soit $\omega = \dfrac{b}{1 - a}$ avec $b = ${texC(B[0], B[1], nb)}$ et $1 - a = \dfrac{1 ${b > 0 ? "-" : "+"} i}{2}$. On trouve $\omega = ${texC(...w)}$.`, "Le centre est un point qui ne bouge pas : quelle équation vérifie son affixe ?"),
      red(T`Démontrer que, pour tout $n$, $z_n - \omega = \left(${at}\right)^n (z_0 - \omega)$. En déduire que la distance $\Omega M_n$ tend vers $0$.`, [T`Je montre que la suite $(z_n - \omega)$ est géométrique`, T`Je calcule le module de la raison : $\dfrac{1}{\sqrt{2}} < 1$`], T`En soustrayant $\omega = a\omega + b$ de $z_{n+1} = az_n + b$, on obtient $z_{n+1} - \omega = a(z_n - \omega)$ : la suite est géométrique de raison $a$. Donc $\Omega M_n = |a|^n\,\Omega M_0 = \left(\dfrac{1}{\sqrt{2}}\right)^n \times ${r0}$, qui tend vers $0$.`),
      calc(T`Le trésor est en $\Omega$. Après combien d'étapes, au minimum, le robot est-il à une distance du trésor inférieure ou égale à $${nb(eps)}$ ?`, valeur(N), "suitesG", T`Il faut $${r0} \times \left(\dfrac{1}{\sqrt{2}}\right)^n \leqslant ${nb(eps)}$, soit $n \geqslant \dfrac{2\ln(${nb(r0 / eps)})}{\ln(2)}$ : $n = ${N}$.`),
      calc(T`Le robot marche en ligne droite entre deux points successifs. Quelle est la longueur exacte du premier trajet $M_0M_1$ ?`, expr(`${r0}/sqrt(2)`, T`\dfrac{${r0}}{\sqrt{2}}`), "geometrieC", T`$z_1 - z_0 = (a - 1)(z_0 - \omega)$ et $|a - 1| = \left|\dfrac{-1 ${b > 0 ? "+" : "-"} i}{2}\right| = \dfrac{1}{\sqrt{2}}$. Donc $M_0M_1 = \dfrac{${r0}}{\sqrt{2}}$.`),
      calc(T`Vers quelle valeur la longueur totale parcourue par le robot tend-elle quand le nombre d'étapes tend vers $+\infty$ ? Donner la valeur exacte.`, expr(`${r0}*(sqrt(2)+1)`, T`${r0}\left(\sqrt{2} + 1\right)`), "suitesG", T`Chaque trajet est $\dfrac{1}{\sqrt{2}}$ fois plus long que le précédent. La longueur totale tend vers $\dfrac{M_0M_1}{1 - \frac{1}{\sqrt{2}}} = \dfrac{${r0}}{\sqrt{2} - 1} = ${r0}(\sqrt{2} + 1)$. Une infinité d'étapes, mais une distance finie !`, "Les longueurs des trajets successifs forment une suite géométrique."),
      red(T`Démontrer que le triangle $\Omega M_nM_{n+1}$ est rectangle isocèle, pour tout $n$.`, [T`Je calcule $\dfrac{z_n - z_{n+1}}{\omega - z_{n+1}}$`, T`Je trouve $i$ ou $-i$`, "J'interprète le module et l'argument"], T`Posons $Z = z_n - \omega$. Alors $\dfrac{z_n - z_{n+1}}{\omega - z_{n+1}} = \dfrac{(1 - a)Z}{-aZ} = \dfrac{a - 1}{a} = \dfrac{-1 ${b > 0 ? "+" : "-"} i}{1 ${b > 0 ? "+" : "-"} i} = ${b > 0 ? "i" : "-i"}$. Le module $1$ donne $M_{n+1}M_n = M_{n+1}\Omega$ et l'argument donne un angle droit en $M_{n+1}$.`),
    ]];
  }),

  pb(4, ["Graphes", "Matrices et calcul matriciel", "Chaînes de Markov"], "le classement des pages Web (PageRank)", () => {
    // A -> B, C ; B -> C ; C -> A ; D -> A ou B ou C selon le tirage. Les visites suivent les liens avec la probabilité d, sinon page au hasard.
    const d = choix([0.8, 0.6, 0.5]), n = 3, c = (1 - d) / n;
    // pi_A = c + d pi_C ; pi_B = c + d pi_A / 2 ; pi_C = c + d (pi_A/2 + pi_B)
    // résolution
    const s = d / 2, A = (c + d * c * (1 + d)) / (1 - d * (s + d * s)), B = c + s * A, C = c + d * (A / 2 + B);
    return ["Comment classer les pages du Web", T`Un moteur de recherche doit classer des pages. L'idée de Larry Page et Sergey Brin, fondateurs de Google : une page est importante si un internaute qui clique au hasard s'y trouve souvent.

On étudie un petit Web de trois pages. La page $A$ a un lien vers $B$ et un lien vers $C$. La page $B$ a un lien vers $C$. La page $C$ a un lien vers $A$. À chaque étape, l'internaute :

- avec la probabilité $${nb(d)}$, clique au hasard sur un des liens de la page où il se trouve ;
- sinon, tape au hasard l'adresse d'une des trois pages (y compris celle où il est).

On note $\pi_n = (a_n \;\; b_n \;\; c_n)$ la matrice ligne des probabilités d'être sur chaque page à l'étape $n$, et $P$ la matrice de transition : $\pi_{n+1} = \pi_nP$.`, [
      calc(T`Quel est le coefficient de $P$ situé à la première ligne et à la deuxième colonne, c'est-à-dire la probabilité de passer de $A$ à $B$ ? Donner la valeur exacte.`, fraction(Math.round((c + d / 2) * 300), 300), "markov", T`Il clique sur le lien vers $B$ avec la probabilité $${nb(d)} \times \dfrac{1}{2}$, ou il tape l'adresse de $B$ avec la probabilité $${nb(1 - d)} \times \dfrac{1}{3}$. Le total est $${texFrac(Math.round((c + d / 2) * 300), 300)}$.`, "Deux chemins mènent de A à B : par un lien, ou en tapant l'adresse."),
      red(T`On cherche une distribution invariante $\pi = (a \;\; b \;\; c)$, telle que $\pi = \pi P$. Démontrer que $a = ${texFrac(Math.round(c * 300), 300)} + ${nb(d)}\,c$, puis écrire de la même façon les égalités vérifiées par $b$ et par $c$.`, [T`J'utilise $a + b + c = 1$ pour la partie « au hasard »`, T`J'obtiens $b = ${texFrac(Math.round(c * 300), 300)} + ${nb(d / 2)}\,a$ et $c = ${texFrac(Math.round(c * 300), 300)} + ${nb(d / 2)}\,a + ${nb(d)}\,b$`], T`On arrive en $A$ par un lien seulement depuis $C$ (probabilité $${nb(d)}$), ou en tapant l'adresse, avec la probabilité $\dfrac{${nb(1 - d)}}{3}$ depuis n'importe quelle page. Comme $a + b + c = 1$, $a = ${texFrac(Math.round(c * 300), 300)} + ${nb(d)}\,c$. De même $b = ${texFrac(Math.round(c * 300), 300)} + ${nb(d / 2)}\,a$ et $c = ${texFrac(Math.round(c * 300), 300)} + ${nb(d / 2)}\,a + ${nb(d)}\,b$.`),
      calc(T`Calculer la probabilité $c$ de la page $C$, arrondie au millième.`, arrondie(C, 3), "markov", T`On remplace $b$ dans la troisième égalité, puis $a$ : on obtient $a \approx ${arrondi(A, 3)}$, $b \approx ${arrondi(B, 3)}$ et $c \approx ${arrondi(C, 3)}$. La somme fait bien $1$ (aux arrondis près).`, "Tu as un système de trois équations : exprime tout en fonction de a."),
      calc(T`Quelle page est classée première ?`, { type: "choix", options: ["La page A", "La page B", "La page C"], bonne: C > A ? 2 : 0 }, "graphes", T`La plus grande probabilité est celle de la page $C$ : elle reçoit deux liens. La page $A$ ne reçoit qu'un lien, mais il vient de $C$, page importante, qui n'a que ce lien. Elle est donc juste derrière.`),
      red(T`Pourquoi ajoute-t-on la possibilité de taper une adresse au hasard ? Imaginer une page sans aucun lien sortant, puis deux pages qui ne pointent que l'une vers l'autre.`, ["Une page sans lien bloque l'internaute", "Deux pages qui se citent entre elles garderaient l'internaute pour toujours", "Avec le hasard, tous les coefficients sont strictement positifs : la suite converge vers une seule distribution"], T`Sans cette possibilité, un internaute arrivé sur une page sans lien ne peut plus avancer, et deux pages qui se citent l'une l'autre le retiennent pour toujours : elles récupèrent toute l'importance. Grâce au saut au hasard, toutes les transitions sont possibles, et la chaîne converge vers une unique distribution, quel que soit le départ.`),
      red(T`Le propriétaire de la page $B$ veut gagner des places. Proposer une façon de tricher et une façon, pour le moteur, de s'en protéger.`, ["Tricherie possible : créer beaucoup de fausses pages qui pointent vers B", "Protection possible : donner moins de poids aux pages peu fiables, repérer les groupes de pages isolés"], T`Il peut créer des milliers de pages artificielles avec un lien vers $B$ : chacune apporte un peu d'importance. Le moteur peut partir de pages sûres pour les sauts au hasard, repérer les groupes de pages qui ne se citent qu'entre elles et réduire le poids de leurs liens.`),
    ]];
  }),

  pb(5, ["Divisibilité et congruences", "Suites de matrices", "Matrices et calcul matriciel"], "l'équation de Pell-Fermat", () => {
    const [D, x1, y1] = choix([[2, 3, 2], [3, 2, 1], [5, 9, 4], [6, 5, 2], [7, 8, 3], [8, 3, 1]]), n = entier(3, 4);
    const v = [[1, 0]]; for (let i = 0; i < 12; i++) { const [x, y] = v[i]; v.push([x1 * x + D * y1 * y, y1 * x + x1 * y]); }
    const lim = choix([1000, 10000, 100000]), i0 = v.findIndex(([x]) => x > lim), prec = 1 / (Math.sqrt(D) * v[n][1] ** 2 * 2);
    return ["Une équation vieille de mille ans", T`On cherche les couples d'entiers naturels $(x\,;y)$ tels que $(E) : x^2 - ${D}y^2 = 1$. Cette équation, étudiée en Inde par Brahmagupta au VIIe siècle, porte le nom d'**équation de Pell-Fermat**.

On pose $X_0 = \begin{pmatrix}1\\0\end{pmatrix}$, $M = \begin{pmatrix}${x1} & ${D * y1}\\${y1} & ${x1}\end{pmatrix}$ et, pour tout entier naturel $n$, $X_{n+1} = MX_n$. On note $X_n = \begin{pmatrix}x_n\\y_n\end{pmatrix}$.`, [
      calc(T`Trouver, en cherchant à la main, la solution de $(E)$ avec le plus petit $y$ strictement positif. Combien vaut son $x$ ?`, valeur(x1), "congruences", T`On essaie $y = 1, 2, 3, \dots$ jusqu'à ce que $${D}y^2 + 1$ soit un carré parfait : pour $y = ${y1}$, $${D} \times ${y1 * y1} + 1 = ${x1 * x1} = ${x1}^2$. Donc $x = ${x1}$.`),
      red(T`Démontrer que, pour tout entier naturel $n$, le couple $(x_n\,;y_n)$ est solution de $(E)$. Que peut-on dire du nombre de solutions ?`, ["Je raisonne par récurrence", T`Je calcule $x_{n+1}^2 - ${D}y_{n+1}^2$ et je factorise`, "Je conclus qu'il y a une infinité de solutions car la suite est strictement croissante"], T`$1^2 - ${D} \times 0^2 = 1$. Si $(x_n\,;y_n)$ est solution, alors $x_{n+1} = ${x1}x_n + ${D * y1}y_n$ et $y_{n+1} = ${y1 === 1 ? "" : y1}x_n + ${x1}y_n$. En développant, $x_{n+1}^2 - ${D}y_{n+1}^2 = (${x1 * x1} - ${D * y1 * y1})(x_n^2 - ${D}y_n^2) = 1$. Comme $x_{n+1} > x_n$, il y a une infinité de solutions.`),
      calc(T`Calculer $x_{${n}}$.`, valeur(v[n][0]), "matrices", T`${v.slice(1, n + 1).map(([x, y], i) => `$X_{${i + 1}} = \\begin{pmatrix}${x}\\\\${y}\\end{pmatrix}$`).join(", ")}.`),
      calc(T`Quel est le plus petit entier $x$ supérieur à $${nb(lim)}$ parmi les nombres $x_n$ ?`, valeur(v[i0][0]), "matrices", T`On continue à multiplier par $M$ à la calculatrice : on obtient $x_{${i0}} = ${v[i0][0]}$, alors que $x_{${i0 - 1}} = ${v[i0 - 1][0]}$.`),
      red(T`Démontrer que, pour tout $n \geqslant 1$, $0 < \dfrac{x_n}{y_n} - \sqrt{${D}} < \dfrac{1}{2\sqrt{${D}}\,y_n^2}$. À quoi servent donc les solutions de $(E)$ ?`, [T`Je factorise : $(x_n - \sqrt{${D}}y_n)(x_n + \sqrt{${D}}y_n) = 1$`, T`J'utilise $x_n > \sqrt{${D}}\,y_n$`, T`Je conclus : ce sont d'excellentes approximations de $\sqrt{${D}}$ par des fractions`], T`$(x_n - \sqrt{${D}}\,y_n)(x_n + \sqrt{${D}}\,y_n) = 1$, donc $x_n - \sqrt{${D}}\,y_n = \dfrac{1}{x_n + \sqrt{${D}}\,y_n} > 0$. Ainsi $x_n > \sqrt{${D}}\,y_n$ et le dénominateur dépasse $2\sqrt{${D}}\,y_n$. On divise par $y_n$. Les quotients $\dfrac{x_n}{y_n}$ sont donc des fractions très proches de $\sqrt{${D}}$.`, "Pense à une identité remarquable avec une racine carrée."),
      red(T`Démontrer que l'équation $x^2 - 3y^2 = 2$ n'a, au contraire, aucune solution entière.`, [T`Je raisonne modulo $3$`, T`Je fais la liste des carrés modulo $3$ : $0$ et $1$`], T`Modulo $3$, l'équation devient $x^2 \equiv 2$. Or, si $x \equiv 0, 1, 2$, alors $x^2 \equiv 0, 1, 1$. Un carré n'est jamais congru à $2$ modulo $3$ : il n'y a aucune solution.`, "Choisis un modulo qui fait disparaître un des deux termes."),
    ]];
  }),
];
