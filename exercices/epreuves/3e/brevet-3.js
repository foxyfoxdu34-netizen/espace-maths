// Épreuve type brevet n° 3 : sujet original, fil rouge « l'énergie et la lumière ».
import { repere, schema, boites, tableau, COULEURS } from "../../college-maths.js";
import { brevet } from "./commun.js";
const T = String.raw;

export default brevet(3, [
  [T`Calculer $\dfrac{2}{3} - \dfrac{5}{9}$.`, T`$\dfrac{6}{9} - \dfrac{5}{9} = \dfrac{1}{9}$.`],
  [T`Donner l'écriture décimale de $3{,}2 \times 10^5$.`, T`$320\,000$.`],
  [T`Le nombre $117$ est-il premier ?`, T`Non : $1 + 1 + 7 = 9$, donc $117$ est divisible par $3$. On a $117 = 3 \times 39$.`],
  [T`Développer et réduire $3(2x - 5) + 4x$.`, T`$6x - 15 + 4x = 10x - 15$.`],
  [T`Résoudre l'inéquation $3x \geqslant -12$.`, T`$x \geqslant -4$.`],
  [T`Par quel nombre faut-il multiplier un prix pour l'augmenter de $8\,\%$ ?`, T`Par $1{,}08$.`],
  [T`$f$ est une fonction linéaire telle que $f(4) = 10$. Calculer $f(6)$.`, T`Le coefficient est $10 \div 4 = 2{,}5$, donc $f(6) = 6 \times 2{,}5 = 15$.`],
  [T`Calculer le volume d'un pavé droit de dimensions $5$ cm, $4$ cm et $3$ cm.`, T`$5 \times 4 \times 3 = 60$ cm³.`],
  [T`Le triangle $ABC$ est rectangle en $A$. Exprimer $\cos \widehat{ABC}$ à l'aide de deux longueurs du triangle.`, T`$\cos \widehat{ABC} = \dfrac{AB}{BC}$ : côté adjacent sur hypoténuse.`],
  [T`Lire la médiane et l'étendue de la série représentée ci-dessous.${boites({ a: 0, b: 20, pas: 2, series: [{ nom: "Série", v: [2, 6, 10, 14, 18] }] })}`, T`La médiane est $10$ et l'étendue est $18 - 2 = 16$.`],
  [T`La probabilité qu'il pleuve demain est $0{,}35$. Quelle est la probabilité qu'il ne pleuve pas ?`, T`$1 - 0{,}35 = 0{,}65$.`],
  [T`Une voiture parcourt $45$ km en $30$ minutes à vitesse constante. Quelle est sa vitesse en km/h ?`, T`En $1$ h, elle parcourt deux fois plus : $90$ km/h.`],
], ["Nombres rationnels", "Puissances", "Multiples et diviseurs", "Calcul littéral et algébrique", "Proportionnalité", "Fonctions", "Statistiques", "Probabilités", "Triangles"], [
  {
    titre: "Un toit solaire", points: 3, notions: ["Triangles", "Calcul littéral et algébrique", "Proportionnalité"],
    enonce: T`La façade d'une maison se termine par un triangle isocèle $ABC$ de sommet $A$. Le point $H$ est le milieu de $[BC]$. On donne $BC = 10$ m et $\widehat{ABC} = 35$°.
${schema({ points: { B: [0, 110], C: [280, 110], A: [140, 12], H: [140, 110] }, segments: ["AB", "AC", "BC", "AH"], droits: [["A", "H", "C"]], codes: [["AB", 2], ["AC", 2]], arcs: [["H", "B", "A", "35°"]], textes: [[210, 128, "BC = 10 m"]], places: { H: [0, 16] }, alt: "Triangle isocèle ABC de sommet A, hauteur [AH], angle de 35 degrés en B" })}
*La figure n'est pas à l'échelle.*

**1.** Montrer que la longueur $AB$ est d'environ $6{,}10$ m.

**2.** Le toit a deux pans rectangulaires de largeur $AB$ et de longueur $12$ m. On veut poser des panneaux solaires sur un seul pan. Un panneau est un rectangle de $1{,}9$ m sur $1$ m. Le vendeur affirme : « On peut poser $40$ panneaux sur ce pan. » Les panneaux sont posés en $3$ rangées, avec leur grand côté dans le sens de $[AB]$. A-t-il raison ?

**3.** L'installation de $36$ panneaux coûte $13\,500$ €. Une aide couvre $20\,\%$ de ce prix. Combien reste-t-il à payer ?

**4.** Les panneaux font économiser $850$ € par an. Au bout de combien d'années entières les économies dépassent-elles la somme payée ? On pourra résoudre une inéquation.`,
    corrige: T`**1.** (1 point) $ABC$ est isocèle en $A$, donc la médiane $(AH)$ est aussi une hauteur : le triangle $ABH$ est rectangle en $H$, avec $BH = 5$ m. $\cos \widehat{ABH} = \dfrac{BH}{AB}$, donc $AB = \dfrac{5}{\cos 35°} \approx 6{,}10$ m.

**2.** (0,75 point) Trois rangées occupent $3 \times 1{,}9 = 5{,}7$ m, ce qui est inférieur à $6{,}10$ m : cela tient dans la largeur. Dans la longueur, on place $12$ panneaux de $1$ m par rangée. On peut donc poser $3 \times 12 = 36$ panneaux : le vendeur se trompe.

**3.** (0,5 point) $13\,500 \times 0{,}8 = 10\,800$ €.

**4.** (0,75 point) Soit $n$ le nombre d'années. On veut $850n > 10\,800$, donc $n > \dfrac{10\,800}{850} \approx 12{,}7$. Il faut $13$ années.`,
  },
  {
    titre: "Deux échelles de température", points: 3, notions: ["Fonctions", "Calcul littéral et algébrique"],
    enonce: T`Aux États-Unis, la température se mesure en degrés Fahrenheit (°F). Pour convertir une température $x$ en degrés Celsius (°C), on utilise la fonction $f$ définie par $f(x) = 1{,}8x + 32$.
${repere({ x: [-50, 50], y: [-60, 120], ux: 4, uy: 1.5, px: 10, py: 20, courbes: [{ f: (x) => 1.8 * x + 32, couleur: COULEURS.bleu, nom: "", en: 30 }], noms: ["°C", "°F"], alt: "Droite représentant la fonction f" })}
**1.** Calculer $f(20)$ et interpréter le résultat.

**2.** À quelle température en °C correspondent $14$ °F ?

**3.** La température en °F est-elle proportionnelle à la température en °C ? Justifier.

**4.** Un thermomètre indique le même nombre en °C et en °F. Quelle est cette température ?

**5.** Pour convertir de tête, une voyageuse double la température en °C, puis ajoute $30$. Pour quelle température en °C sa méthode donne-t-elle le résultat exact ?`,
    corrige: T`**1.** (0,5 point) $f(20) = 1{,}8 \times 20 + 32 = 68$. Une température de $20$ °C correspond à $68$ °F.

**2.** (0,75 point) On résout $1{,}8x + 32 = 14$, donc $1{,}8x = -18$ et $x = -10$. La température est $-10$ °C.

**3.** (0,5 point) Non. $f$ est une fonction affine qui n'est pas linéaire : sa droite ne passe pas par l'origine, car $f(0) = 32$.

**4.** (0,75 point) On résout $1{,}8x + 32 = x$, donc $0{,}8x = -32$ et $x = -40$. La température est $-40$ °C, soit $-40$ °F.

**5.** (0,5 point) On résout $2x + 30 = 1{,}8x + 32$, donc $0{,}2x = 2$ et $x = 10$. La méthode est exacte pour $10$ °C, et elle donne $50$ °F.`,
  },
  {
    titre: "Voyager avec la lumière", points: 3, notions: ["Puissances", "Proportionnalité"],
    enonce: T`La lumière parcourt environ $3 \times 10^8$ mètres par seconde. La distance entre la Terre et le Soleil est d'environ $1{,}5 \times 10^8$ km.

**1.** Montrer que la lumière du Soleil met $500$ secondes pour arriver sur la Terre. Donner cette durée en minutes et secondes.

**2.** Proxima du Centaure est l'étoile la plus proche du Soleil. Elle se trouve à environ $4 \times 10^{13}$ km. On prendra $1$ année $\approx 3{,}15 \times 10^7$ secondes. Combien d'années la lumière met-elle pour venir de cette étoile ? Arrondir au dixième.

**3.** Une sonde spatiale s'éloigne à $17$ km par seconde. Combien d'années mettrait-elle pour parcourir la même distance ? Donner un ordre de grandeur.

**4.** On veut fabriquer une maquette dans laquelle la Terre est une bille de $1$ cm de diamètre. Le diamètre de la Terre est d'environ $12\,800$ km. À quelle distance de la bille faut-il placer le Soleil ? Arrondir au mètre.`,
    corrige: T`**1.** (1 point) $1{,}5 \times 10^8$ km $= 1{,}5 \times 10^{11}$ m. La durée est $\dfrac{1{,}5 \times 10^{11}}{3 \times 10^8} = 0{,}5 \times 10^3 = 500$ s. Or $500 = 8 \times 60 + 20$ : cela fait $8$ min $20$ s.

**2.** (0,75 point) $4 \times 10^{13}$ km $= 4 \times 10^{16}$ m. La durée est $\dfrac{4 \times 10^{16}}{3 \times 10^8} \approx 1{,}33 \times 10^8$ s, soit $\dfrac{1{,}33 \times 10^8}{3{,}15 \times 10^7} \approx 4{,}2$ années.

**3.** (0,5 point) $\dfrac{4 \times 10^{13}}{17} \approx 2{,}35 \times 10^{12}$ s, soit $\dfrac{2{,}35 \times 10^{12}}{3{,}15 \times 10^7} \approx 75\,000$ années.

**4.** (0,75 point) Les distances de la maquette sont proportionnelles aux distances réelles : $1$ cm représente $12\,800$ km. $\dfrac{1{,}5 \times 10^8}{12\,800} \approx 11\,719$ cm, soit environ $117$ m.`,
  },
  {
    titre: "Une famille économe", points: 3, notions: ["Statistiques", "Proportionnalité", "Probabilités"],
    enonce: T`Une famille a relevé sa consommation d'électricité pendant les douze mois de l'année 2025, en kWh.
${tableau(["Mois", "J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["kWh", "$620$", "$540$", "$480$", "$350$", "$240$", "$180$", "$170$", "$160$", "$210$", "$330$", "$470$", "$600$"])}
**1.** Calculer la consommation moyenne par mois.

**2.** Déterminer la médiane, le premier quartile et le troisième quartile de cette série.

**3.** Le diagramme ci-dessous résume les consommations de l'année 2024. Construire sur le même modèle la boîte à moustaches de l'année 2025, puis comparer les deux années.
${boites({ a: 100, b: 800, pas: 100, series: [{ nom: "2024", v: [200, 240, 420, 620, 760] }] })}
**4.** En 2024, la consommation totale était de $5\,000$ kWh. De quel pourcentage a-t-elle baissé ?

**5.** On choisit au hasard un mois de l'année 2025. Quelle est la probabilité que la consommation de ce mois soit supérieure à $450$ kWh ?`,
    corrige: T`**1.** (0,5 point) La consommation totale est $4\,350$ kWh. La moyenne est $4\,350 \div 12 = 362{,}5$ kWh.

**2.** (1 point) On range les valeurs : $160$ ; $170$ ; $180$ ; $210$ ; $240$ ; $330$ ; $350$ ; $470$ ; $480$ ; $540$ ; $600$ ; $620$. Il y a $12$ valeurs : la médiane est la moyenne de la 6e et de la 7e, soit $\dfrac{330 + 350}{2} = 340$ kWh. Le premier quartile est la 3e valeur, $180$ kWh, et le troisième quartile est la 9e, $480$ kWh.

**3.** (0,75 point) La boîte de 2025 va du minimum $160$ au maximum $620$, avec les valeurs $180$, $340$ et $480$.
${boites({ a: 100, b: 800, pas: 100, series: [{ nom: "2024", v: [200, 240, 420, 620, 760] }, { nom: "2025", v: [160, 180, 340, 480, 620] }] })}
Les cinq valeurs sont toutes plus petites en 2025 : la famille a consommé moins. L'étendue est aussi plus petite ($460$ kWh contre $560$ kWh).

**4.** (0,5 point) $\dfrac{5\,000 - 4\,350}{5\,000} = \dfrac{650}{5\,000} = 0{,}13$. La consommation a baissé de $13\,\%$.

**5.** (0,25 point) Cinq mois conviennent : janvier, février, mars, novembre et décembre. La probabilité est $\dfrac{5}{12}$.`,
  },
]);
