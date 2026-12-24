# Cours

## 1. Qu'est-ce qu'un signal ?

Un **signal** transporte une **information** d'un endroit à un autre.

- L'**émetteur** envoie le signal.
- Le **récepteur** le reçoit.

<div style="margin:14px 0;text-align:center">
<svg viewBox="0 0 460 110" role="img" aria-label="Un émetteur envoie un signal qui transporte une information vers un récepteur" style="width:100%;max-width:460px;height:auto" font-family="inherit">
<rect x="10" y="35" width="110" height="44" rx="8" fill="var(--accent, #2563eb)" fill-opacity="0.14" stroke="currentColor" stroke-width="1.6"/>
<text x="65" y="62" text-anchor="middle" fill="currentColor" font-size="14">émetteur</text>
<rect x="340" y="35" width="110" height="44" rx="8" fill="var(--accent, #2563eb)" fill-opacity="0.14" stroke="currentColor" stroke-width="1.6"/>
<text x="395" y="62" text-anchor="middle" fill="currentColor" font-size="14">récepteur</text>
<line x1="128" y1="57" x2="323.0" y2="57.0" stroke="#d9480f" stroke-width="2.6"/><polygon points="332,57 323.0,62.0 323.0,52.0" fill="#d9480f"/>
<text x="230" y="46" text-anchor="middle" fill="#d9480f" font-size="13">signal</text>
<text x="230" y="78" text-anchor="middle" fill="currentColor" font-size="12.5">transporte une information</text>
</svg>
</div>

> **Exemple.** Le feu tricolore est l'émetteur, l'œil du conducteur est le récepteur. L'information est « arrête-toi » ou « passe ».

## 2. Différents types de signaux

| Signal | Comment le reçoit-on ? | Exemples |
|---|---|---|
| **lumineux** | avec les yeux ou un capteur | feu tricolore, phare, voyant |
| **sonore** | avec les oreilles ou un micro | sirène, sonnerie, voix |
| **électrique** | avec un appareil | câble du téléphone, écouteurs |
| **radio** | avec une antenne | Wi-Fi, télévision, GPS |

> **Exemple.** Une ambulance envoie deux signaux : un signal **sonore**, la sirène, et un signal **lumineux**, le gyrophare.

## 3. Comprendre un signal : le code

L'émetteur et le récepteur doivent connaître le même **code**.

> **Exemple.** Au feu tricolore, le rouge veut dire « arrêt ». En **morse**, trois points, trois traits, trois points veulent dire « SOS ».

Les ordinateurs utilisent un code avec **deux signes** seulement : $0$ et $1$. Un signe s'appelle un **bit**.

- Avec $1$ bit, on peut former $2$ messages : $0$ ou $1$.
- Avec $2$ bits, on peut en former $4$ : $00$, $01$, $10$, $11$.

## 4. La vitesse des signaux

- Le **son** parcourt environ $340\ \mathrm{m}$ par seconde dans l'air.
- La **lumière** parcourt environ $300\,000\ \mathrm{km}$ par seconde.

La lumière est presque **instantanée** à notre échelle.

> **Exemple.** Pendant un orage, on voit l'éclair, puis on entend le tonnerre. Si l'on compte $3\ \mathrm{s}$ entre les deux, l'orage est à environ $3 \times  340 = 1\,020\ \mathrm{m}$.

## 5. Transmettre loin

- Les **câbles sous-marins** relient les continents : ils contiennent des **fibres optiques** où voyage de la lumière.
- Les **satellites** relaient des signaux radio pour le GPS et la télévision.
- Un téléphone **convertit** les signaux : la voix, signal sonore, devient un signal électrique, puis un signal radio.

> **Exemple.** La plus grande partie des échanges d'Internet entre continents passe par des câbles au fond des mers.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Quel type de signal ?

1. La sonnerie du collège.
2. Le phare d'un port.
3. Le voyant de charge d'un téléphone.
4. Un coup de sifflet de l'arbitre.
5. Le Wi-Fi.

<details><summary>Corrigé</summary>

1. Sonore.
2. Lumineux.
3. Lumineux.
4. Sonore.
5. Radio.

</details>

### Exercice 2 · ★☆☆☆☆ — Émetteur et récepteur

Donner l'émetteur et le récepteur.

1. Une professeure parle à ses élèves.
2. Une télécommande allume un téléviseur.
3. Un détecteur de fumée sonne et réveille une famille.

<details><summary>Corrigé</summary>

1. Émetteur : la bouche de la professeure. Récepteur : les oreilles des élèves.
2. Émetteur : la télécommande. Récepteur : le capteur du téléviseur.
3. Émetteur : le détecteur. Récepteur : les oreilles des personnes.

</details>

### Exercice 3 · ★★☆☆☆ — L'information transmise

Quelle information transmet chaque signal ?

1. Un feu tricolore au vert.
2. Un voyant rouge « batterie » sur un appareil.
3. La sonnerie de $8\ \mathrm{h}$ au collège.
4. Le clignotant droit d'une voiture.

<details><summary>Corrigé</summary>

1. On peut passer.
2. La batterie est presque vide.
3. Les cours commencent.
4. La voiture va tourner à droite.

</details>

### Exercice 4 · ★★☆☆☆ — L'orage

Le son parcourt $340\ \mathrm{m}$ par seconde.

1. On compte $2\ \mathrm{s}$ entre l'éclair et le tonnerre. À quelle distance est l'orage ?
2. Quelques minutes plus tard, on compte $5\ \mathrm{s}$. Quelle est la nouvelle distance ?
3. L'orage se rapproche-t-il ou s'éloigne-t-il ?

<details><summary>Corrigé</summary>

1. $2 \times  340 = 680\ \mathrm{m}$.
2. $5 \times  340 = 1\,700\ \mathrm{m}$.
3. Il s'éloigne.

</details>

### Exercice 5 · ★★★☆☆ — Le code des lampes

Deux amis habitent face à face. Ils utilisent deux lampes, chacune allumée ($1$) ou éteinte ($0$).

| Lampes | Message |
|---|---|
| 00 | rien à dire |
| 01 | je sors |
| 10 | appelle-moi |
| 11 | viens chez moi |

1. Quel type de signal utilisent-ils ?
2. Quel message envoient-ils avec la première lampe allumée et la seconde éteinte ?
3. Combien de messages différents peuvent-ils envoyer ?
4. Combien pourraient-ils en envoyer avec trois lampes ?
5. Que se passe-t-il si l'un des deux perd le tableau ?

<details><summary>Corrigé</summary>

1. Des signaux lumineux.
2. $10$ : « appelle-moi ».
3. $4$ messages.
4. $2 \times  2 \times  2 = 8$ messages.
5. Il ne connaît plus le code : il voit le signal, mais ne comprend pas l'information.

</details>

### Exercice 6 · ★★★★☆ — Le départ de la course

Au stade, un juge placé à $170\ \mathrm{m}$ du départ déclenche son chronomètre au bruit du pistolet. Une petite fumée apparaît aussi quand le coup part. Le son parcourt $340\ \mathrm{m}$ par seconde.

1. Combien de temps le son met-il pour arriver jusqu'au juge ?
2. Le juge déclenche-t-il trop tôt ou trop tard ?
3. Le temps du coureur est-il trop court ou trop long ?
4. Que lui conseiller pour être plus précis ?

<details><summary>Corrigé</summary>

1. $170 \div 340 = 0{,}5\ \mathrm{s}$.
2. Trop tard, d'une demi-seconde.
3. Trop court.
4. Déclencher en voyant la fumée : la lumière arrive presque instantanément.

</details>

### Exercice 7 · ★★★★★ — Le robot sauveteur

Un robot explore une grotte. Il envoie ses informations par un câble. Son code utilise des groupes de $3$ bits.

| Code | Information |
|---|---|
| 000 | tout va bien |
| 001 | obstacle |
| 010 | eau |
| 100 | personne trouvée |

1. Quel type de signal circule dans un câble en cuivre ?
2. Décoder le message : $000$ $001$ $000$ $010$ $100$.
3. Combien de codes différents peut-on former avec $3$ bits ? Combien sont encore libres ?
4. Le robot envoie $1$ groupe toutes les $2\ \mathrm{s}$. Combien de bits envoie-t-il en une minute ?
5. Pourquoi ajouter un capteur de température ?

<details><summary>Corrigé</summary>

1. Un signal électrique.
2. Tout va bien, obstacle, tout va bien, eau, personne trouvée.
3. $2 \times  2 \times  2 = 8$ codes, donc $8 - 4 = 4$ sont libres.
4. $60 \div 2 = 30$ groupes, soit $30 \times  3 = 90$ bits.
5. Pour repérer un danger, ou la chaleur d'une personne.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Ce que transporte un signal <details><summary>Réponse</summary>Une information</details>
2. Celui qui envoie le signal <details><summary>Réponse</summary>L'émetteur</details>
3. Celui qui reçoit le signal <details><summary>Réponse</summary>Le récepteur</details>
4. Type de signal d'une sirène <details><summary>Réponse</summary>Sonore</details>
5. Type de signal d'un phare <details><summary>Réponse</summary>Lumineux</details>
6. Type de signal du Wi-Fi <details><summary>Réponse</summary>Radio</details>
7. Signal dans un câble en cuivre <details><summary>Réponse</summary>Électrique</details>
8. Signal dans une fibre optique <details><summary>Réponse</summary>Lumineux</details>
9. Le plus rapide : le son ou la lumière ? <details><summary>Réponse</summary>La lumière</details>
10. Distance parcourue par le son en $1\ \mathrm{s}$ <details><summary>Réponse</summary>Environ $340\ \mathrm{m}$</details>
11. Les deux signes du code des ordinateurs <details><summary>Réponse</summary>$0$ et $1$</details>
12. Nombre de messages avec $2$ bits <details><summary>Réponse</summary>$4$</details>
13. $4\ \mathrm{s}$ entre l'éclair et le tonnerre : distance ? <details><summary>Réponse</summary>$4 \times  340 = 1\,360\ \mathrm{m}$</details>

# Fiches méthodes

## Analyser une transmission

1. Trouver l'**émetteur** : qui envoie ?
2. Trouver le **récepteur** : qui reçoit ?
3. Donner la **nature** du signal : lumineux, sonore, électrique ou radio.
4. Dire l'**information** transmise.

**Exemple d'application.** Passage piéton : le feu est l'émetteur, le piéton est le récepteur, le signal est **lumineux**, l'information est « traverse » ou « attends ».

## Décoder un message

1. Repérer le **code** et sa légende.
2. **Découper** le message en groupes de la bonne longueur.
3. Traduire chaque groupe **dans l'ordre**.

**Exemple d'application.** Avec le code $0$ = non et $1$ = oui, le message $101$ se lit : oui, non, oui.

## Calculer la distance d'un orage

1. Déclencher le chronomètre en voyant l'**éclair**.
2. L'arrêter en entendant le **tonnerre**.
3. **Multiplier** la durée en secondes par $340\ \mathrm{m}$.

**Exemple d'application.** On mesure $6\ \mathrm{s}$ : $6 \times  340 = 2\,040\ \mathrm{m}$, soit environ $2\ \mathrm{km}$.
