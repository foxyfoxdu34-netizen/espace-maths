// Épreuve type de brevet, physique-chimie, sujet original (format 2027 : 30 min, 9 points + 1 point de langue).
import { R, graphe } from "../../problemes-pc.js";

const signal = graphe({ x: [0, 12, 1], y: [-3, 3, 1], noms: ["temps (ms)", "tension (V)"], alt: "Signal périodique du microphone : trois motifs identiques en 12 millisecondes, chacun dure 4 millisecondes", courbes: [{ f: (t) => 2 * Math.sin((2 * Math.PI * t) / 4) }] });

export default {
  titre: "Sujet type 5 : une soirée de concert",
  duree: 30,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 1,
  consignes: "Les exercices sont indépendants. Toute réponse doit être justifiée, sauf indication contraire. Une démarche, même inachevée, est prise en compte.",
  exercices: [
    {
      titre: "Le son de la scène", points: 4,
      notions: ["Signaux sonores"],
      enonce: R`Avant le concert, un ingénieur du son enregistre une note avec un microphone.

${signal}

**Q1.** Déterminer la période du signal, puis sa fréquence. On rappelle que $1\ \mathrm{ms} = 0{,}001\ \mathrm{s}$.

**Q2.** Ce son est-il audible par un être humain ?

**Q3.** Un spectateur se trouve à $85\ \mathrm{m}$ de la scène. Combien de temps le son met-il pour lui parvenir ? Vitesse du son dans l'air : $340\ \mathrm{m/s}$.

Le tableau indique la durée d'écoute à ne pas dépasser par jour, sans protection.

| Niveau sonore | $85\ \mathrm{dB}$ | $88\ \mathrm{dB}$ | $91\ \mathrm{dB}$ | $94\ \mathrm{dB}$ | $97\ \mathrm{dB}$ | $100\ \mathrm{dB}$ |
|---|---|---|---|---|---|---|
| Durée maximale | $8\ \mathrm{h}$ | $4\ \mathrm{h}$ | $2\ \mathrm{h}$ | $1\ \mathrm{h}$ | $30\ \mathrm{min}$ | $15\ \mathrm{min}$ |

**Q4.** Comment la durée maximale varie-t-elle quand le niveau augmente de $3\ \mathrm{dB}$ ?

**Q5.** Le concert dure $2\ \mathrm{h}$, avec un niveau de $100\ \mathrm{dB}$ près de la scène. Des bouchons d'oreilles réduisent le niveau de $15\ \mathrm{dB}$. Sont-ils utiles ? Sont-ils suffisants ?`,
      corrige: R`**Q1.** (1,25 point) On compte 3 motifs en $12\ \mathrm{ms}$ : $T = \dfrac{12}{3} = 4\ \mathrm{ms} = 0{,}004\ \mathrm{s}$. $f = \dfrac{1}{T} = \dfrac{1}{0{,}004} = 250\ \mathrm{Hz}$.

**Q2.** (0,5 point) Oui : $250\ \mathrm{Hz}$ est compris entre $20\ \mathrm{Hz}$ et $20\,000\ \mathrm{Hz}$.

**Q3.** (0,75 point) $t = \dfrac{d}{v} = \dfrac{85}{340} = 0{,}25\ \mathrm{s}$.

**Q4.** (0,5 point) Elle est divisée par 2 à chaque fois.

**Q5.** (1 point) Sans bouchons, à $100\ \mathrm{dB}$, il ne faudrait pas dépasser $15\ \mathrm{min}$ : ils sont indispensables. Avec eux, le niveau est de $100 - 15 = 85\ \mathrm{dB}$ : la durée maximale est de $8\ \mathrm{h}$, bien plus que les $2\ \mathrm{h}$ du concert. Ils sont suffisants.`,
    },
    {
      titre: "Les lumières", points: 3,
      notions: ["Puissance et énergie électriques", "Lois de l’électricité", "Formes, transferts et conversions d’énergie"],
      enonce: R`La scène est éclairée par 20 projecteurs à LED de $150\ \mathrm{W}$ chacun, branchés en dérivation sur une même ligne de $230\ \mathrm{V}$. Un disjoncteur coupe la ligne si l'intensité dépasse $16\ \mathrm{A}$.

**Q1.** Calculer la puissance totale des projecteurs.

**Q2.** Calculer l'intensité dans la ligne. Le disjoncteur se déclenche-t-il ?

**Q3.** Calculer, en kilowattheures, l'énergie consommée pendant $3\ \mathrm{h}$, puis son coût à $0{,}20$ € le kilowattheure.

**Q4.** Les anciens projecteurs à halogène consommaient $1\,000\ \mathrm{W}$ pour donner autant de lumière. En quelle forme d'énergie convertissaient-ils la plus grande partie de l'énergie reçue ? Citer un inconvénient, en plus du coût.`,
      corrige: R`**Q1.** (0,5 point) $P = 20 \times 150 = 3\,000\ \mathrm{W}$.

**Q2.** (1 point) $I = \dfrac{P}{U} = \dfrac{3\,000}{230} = 13\ \mathrm{A}$. C'est inférieur à $16\ \mathrm{A}$ : le disjoncteur ne se déclenche pas.

**Q3.** (1 point) $E = P \times t = 3 \times 3 = 9\ \mathrm{kWh}$. Coût : $9 \times 0{,}20 = 1{,}80$ €.

**Q4.** (0,5 point) En énergie thermique. Ils chauffaient la scène et les artistes, et il fallait des lignes électriques bien plus puissantes.`,
    },
    {
      titre: "Le brouillard au sol", points: 2,
      notions: ["Masse volumique", "Transformations chimiques et conservation de la masse", "Acidité, basicité et pH"],
      enonce: R`Pour créer un brouillard, on place dans l'eau tiède $1{,}8\ \mathrm{kg}$ de « glace carbonique », c'est-à-dire du dioxyde de carbone $\mathrm{CO_2}$ solide. Il passe directement à l'état gazeux.

**Données :** masse volumique du dioxyde de carbone gazeux : $1{,}8\ \mathrm{kg/m^3}$ ; de l'air : $1{,}2\ \mathrm{kg/m^3}$.

**Q1.** Ce passage de l'état solide à l'état gazeux est-il une transformation physique ou chimique ? Justifier.

**Q2.** Quel volume de dioxyde de carbone gazeux obtient-on ? Expliquer pourquoi il reste près du sol et pourquoi il faut aérer la salle.

**Q3.** Une petite partie du dioxyde de carbone se dissout dans l'eau, dont le pH passe de $7{,}0$ à $5{,}0$. Que peut-on en conclure ?`,
      corrige: R`**Q1.** (0,5 point) C'est une transformation physique : l'espèce chimique reste la même, des molécules $\mathrm{CO_2}$ ; seul l'état change.

**Q2.** (1 point) $V = \dfrac{m}{\rho} = \dfrac{1{,}8}{1{,}8} = 1\ \mathrm{m^3}$. Sa masse volumique est supérieure à celle de l'air : il descend et reste près du sol. Il prend la place de l'air : sans aération, on risquerait de manquer de dioxygène.

**Q3.** (0,5 point) L'eau, neutre au départ, est devenue acide : elle contient alors plus d'ions $\mathrm{H^+}$ que d'ions $\mathrm{OH^-}$.`,
    },
  ],
};
