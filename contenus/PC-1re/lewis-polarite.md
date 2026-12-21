# Cours

## 1. Électrons de valence et règles de stabilité

Les **électrons de valence** sont ceux de la dernière couche occupée ; leur nombre se lit dans le tableau périodique (numéro de colonne pour les colonnes 1 et 2, numéro de colonne moins 10 pour les colonnes 13 à 18).

Les atomes s'associent pour acquérir la configuration électronique stable du **gaz noble** le plus proche :

- **règle du duet** : l'hydrogène s'entoure de $2$ électrons (un doublet) ;
- **règle de l'octet** : C, N, O, F, Cl… s'entourent de $8$ électrons (quatre doublets).

Un atome qui partage ses électrons forme des **liaisons covalentes** (un **doublet liant** = deux électrons mis en commun). Les électrons de valence non engagés forment des **doublets non liants**.

| Atome | H | C | N | O | Cl |
|---|---|---|---|---|---|
| Électrons de valence | 1 | 4 | 5 | 6 | 7 |
| Nombre de liaisons usuel | 1 | 4 | 3 | 2 | 1 |
| Doublets non liants | 0 | 0 | 1 | 2 | 3 |

## 2. Schéma de Lewis d'une molécule ou d'un ion

Le **schéma de Lewis** représente tous les doublets de valence : les doublets liants par un trait entre deux atomes, les doublets non liants par un trait placé autour de l'atome.

**Méthode** : compter le nombre total $N_v$ d'électrons de valence (ajouter un électron par charge négative, en retirer un par charge positive), en déduire le nombre de doublets $N_v/2$, puis les répartir pour respecter duet et octet.

> **Exemple.** $\mathrm{H_2O}$ : $N_v = 2 \times 1 + 6 = 8$, soit $4$ doublets : deux liaisons O–H et deux doublets non liants sur O : $\mathrm{H{-}\overline{\underline{O}}{-}H}$. $\mathrm{CO_2}$ : $N_v = 4 + 2 \times 6 = 16$, soit $8$ doublets : $\mathrm{\overline{\underline{O}}{=}C{=}\overline{\underline{O}}}$ (deux doubles liaisons, deux doublets non liants par O). $\mathrm{N_2}$ : $10$ électrons, $\mathrm{|N{\equiv}N|}$.

**Ions.** La charge est portée par l'atome qui a « gagné » ou « perdu » un électron par rapport à son nombre usuel de liaisons :

- $\mathrm{H_3O^+}$ : $N_v = 3 + 6 - 1 = 8$ ; O forme trois liaisons et garde un doublet non liant, il porte la charge $+$ ;
- $\mathrm{NH_4^+}$ : $N_v = 5 + 4 - 1 = 8$ ; quatre liaisons N–H, charge $+$ sur N ;
- $\mathrm{HO^-}$ : $N_v = 6 + 1 + 1 = 8$ ; O a une liaison et trois doublets non liants, charge $-$ sur O ;
- ions monoatomiques : $\mathrm{Cl^-}$ et $\mathrm{O^{2-}}$ ont quatre doublets non liants ; $\mathrm{Na^+}$ n'a plus d'électron de valence.

**Lacune électronique** : absence d'un doublet par rapport à la règle de stabilité, représentée par un **rectangle vide**. Exemple : l'ion $\mathrm{H^+}$ (aucun électron, lacune à la place du doublet du duet), ou le bore dans $\mathrm{BH_3}$ (6 électrons seulement). Une entité possédant une lacune peut accepter un doublet.

## 3. Géométrie des entités

Les doublets (liants et non liants) autour d'un atome central se **repoussent** et s'éloignent le plus possible les uns des autres. Une double ou triple liaison compte comme **une seule direction**.

| Directions autour de l'atome central | Doublets non liants | Géométrie | Exemple | Angle |
|---|---|---|---|---|
| 2 | 0 | linéaire | $\mathrm{CO_2}$ | $180°$ |
| 4 | 0 | tétraédrique | $\mathrm{CH_4}$, $\mathrm{NH_4^+}$ | $109{,}5°$ |
| 4 | 1 | pyramidale | $\mathrm{NH_3}$, $\mathrm{H_3O^+}$ | $\approx 107°$ |
| 4 | 2 | coudée | $\mathrm{H_2O}$ | $\approx 104{,}5°$ |

La géométrie décrit la position des **atomes** : les doublets non liants occupent l'espace mais « ne se voient pas » dans le nom de la forme. Les modèles moléculaires et logiciels de visualisation permettent de vérifier ces géométries.

## 4. Électronégativité et polarisation d'une liaison

L'**électronégativité** $\chi$ d'un élément traduit sa capacité à **attirer vers lui** les électrons d'une liaison covalente. Dans le tableau périodique, elle **augmente de gauche à droite** sur une ligne et **de bas en haut** dans une colonne : le fluor est le plus électronégatif.

Valeurs (échelle de Pauling) : H $2{,}20$ ; C $2{,}55$ ; N $3{,}04$ ; O $3{,}44$ ; Cl $3{,}16$ ; F $3{,}98$.

Une liaison A–B est **polarisée** si $\Delta\chi = |\chi_A - \chi_B|$ est suffisante (en pratique $\Delta\chi \geq 0{,}4$). L'atome le plus électronégatif porte une **charge partielle** $\delta^-$, l'autre une charge partielle $\delta^+$.

> **Exemple.** Liaison O–H : $\Delta\chi = 3{,}44 - 2{,}20 = 1{,}24$, liaison polarisée $\mathrm{O^{\delta-}{-}H^{\delta+}}$. Liaison C–H : $\Delta\chi = 0{,}35$, considérée comme non polarisée.

## 5. Polarité d'une molécule

Dans une molécule, on place le **barycentre des charges partielles positives** $G_+$ et celui des **charges partielles négatives** $G_-$.

- Si $G_+$ et $G_-$ sont **distincts**, la molécule est **polaire**.
- Si $G_+$ et $G_-$ sont **confondus** (ou s'il n'y a pas de liaison polarisée), la molécule est **apolaire**.

> **Exemple.** $\mathrm{CO_2}$ a deux liaisons C=O polarisées, mais la molécule est **linéaire et symétrique** : $G_+$ (sur C) et $G_-$ (au milieu des deux O) sont confondus, $\mathrm{CO_2}$ est **apolaire**. $\mathrm{H_2O}$ est **coudée** : $G_-$ est sur O, $G_+$ au milieu des deux H, la molécule est **polaire**.

Molécules polaires usuelles : $\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{HCl}$. Apolaires : $\mathrm{H_2}$, $\mathrm{O_2}$, $\mathrm{N_2}$, $\mathrm{CO_2}$, $\mathrm{CH_4}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Donner le nombre d'électrons de valence des atomes H ($Z = 1$), C ($Z = 6$), N ($Z = 7$), O ($Z = 8$) et Cl ($Z = 17$), puis le nombre de liaisons covalentes que chacun forme habituellement.

<details><summary>Corrigé</summary>

Configurations : H $1s^1$ ; C $1s^2 2s^2 2p^2$ ; N $1s^2 2s^2 2p^3$ ; O $1s^2 2s^2 2p^4$ ; Cl $1s^2 2s^2 2p^6 3s^2 3p^5$.
Électrons de valence : $1$, $4$, $5$, $6$, $7$. Il manque respectivement $1$ (duet), $4$, $3$, $2$ et $1$ électrons (octet) : H forme $1$ liaison, C $4$, N $3$, O $2$, Cl $1$.

</details>

### Exercice 2 · ★★☆☆☆

Établir le schéma de Lewis de $\mathrm{NH_3}$, $\mathrm{HCl}$ et $\mathrm{O_2}$ en détaillant le décompte des doublets.

<details><summary>Corrigé</summary>

- $\mathrm{NH_3}$ : $N_v = 5 + 3 \times 1 = 8$, soit $4$ doublets : trois liaisons N–H et un doublet non liant sur N.
- $\mathrm{HCl}$ : $N_v = 1 + 7 = 8$, soit $4$ doublets : une liaison H–Cl et trois doublets non liants sur Cl : $\mathrm{H{-}\overline{\underline{Cl}}|}$.
- $\mathrm{O_2}$ : $N_v = 12$, soit $6$ doublets : une double liaison O=O et deux doublets non liants sur chaque O : $\mathrm{\overline{\underline{O}}{=}\overline{\underline{O}}}$.

Chaque O, N, Cl est entouré de $8$ électrons, chaque H de $2$.

</details>

### Exercice 3 · ★★☆☆☆

Établir le schéma de Lewis de l'ion oxonium $\mathrm{H_3O^+}$ et de l'ion hydroxyde $\mathrm{HO^-}$. Sur quel atome se trouve la charge ? Pourquoi l'ion $\mathrm{H^+}$ présente-t-il une lacune électronique ?

<details><summary>Corrigé</summary>

$\mathrm{H_3O^+}$ : $N_v = 3 + 6 - 1 = 8$, soit $4$ doublets : trois liaisons O–H et un doublet non liant. O forme trois liaisons au lieu de deux : il porte la charge $+$.
$\mathrm{HO^-}$ : $N_v = 1 + 6 + 1 = 8$ : une liaison O–H et trois doublets non liants. O n'a qu'une liaison au lieu de deux : il porte la charge $-$.
$\mathrm{H^+}$ n'a plus aucun électron : il lui manque le doublet du duet, d'où une lacune électronique (rectangle vide). Il peut accepter un doublet, par exemple celui de $\mathrm{H_2O}$ pour former $\mathrm{H_3O^+}$.

</details>

### Exercice 4 · ★★★☆☆

Prévoir la géométrie de $\mathrm{CH_4}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$ et $\mathrm{CO_2}$ à partir de leurs schémas de Lewis. Expliquer pourquoi l'angle HOH ($104{,}5°$) est plus petit que l'angle HCH ($109{,}5°$).

<details><summary>Corrigé</summary>

- $\mathrm{CH_4}$ : 4 doublets liants autour de C, tétraédrique.
- $\mathrm{NH_3}$ : 3 liants + 1 non liant, les 4 directions forment un tétraèdre, les atomes dessinent une pyramide à base triangulaire : pyramidale.
- $\mathrm{H_2O}$ : 2 liants + 2 non liants : coudée.
- $\mathrm{CO_2}$ : deux doubles liaisons, soit 2 directions : linéaire.

Les doublets non liants, plus proches du noyau d'oxygène, occupent plus d'espace et repoussent davantage les doublets liants : l'angle entre les liaisons O–H se referme un peu.

</details>

### Exercice 5 · ★★★☆☆

Électronégativités : H $2{,}20$ ; C $2{,}55$ ; N $3{,}04$ ; O $3{,}44$ ; Cl $3{,}16$. Pour chaque liaison C–H, N–H, C–O, C–Cl et O–H, dire si elle est polarisée et indiquer les charges partielles.

<details><summary>Corrigé</summary>

- C–H : $\Delta\chi = 0{,}35 < 0{,}4$ : non polarisée.
- N–H : $\Delta\chi = 0{,}84$ : polarisée, $\mathrm{N^{\delta-}{-}H^{\delta+}}$.
- C–O : $\Delta\chi = 0{,}89$ : polarisée, $\mathrm{C^{\delta+}{-}O^{\delta-}}$.
- C–Cl : $\Delta\chi = 0{,}61$ : polarisée, $\mathrm{C^{\delta+}{-}Cl^{\delta-}}$.
- O–H : $\Delta\chi = 1{,}24$ : fortement polarisée, $\mathrm{O^{\delta-}{-}H^{\delta+}}$.

</details>

### Exercice 6 · ★★★★☆

Le tétrachlorométhane $\mathrm{CCl_4}$ et le chlorométhane $\mathrm{CH_3Cl}$ ont tous deux une géométrie tétraédrique. Montrer que l'un est polaire et l'autre apolaire.

<details><summary>Corrigé</summary>

Les liaisons C–Cl sont polarisées ($\mathrm{C^{\delta+}{-}Cl^{\delta-}}$), les liaisons C–H non.
Dans $\mathrm{CCl_4}$, les quatre Cl occupent les sommets d'un tétraèdre régulier centré sur C : le barycentre $G_-$ des charges négatives est au centre, confondu avec $G_+$ (sur C). La molécule est **apolaire**.
Dans $\mathrm{CH_3Cl}$, une seule liaison est polarisée : $G_-$ est sur Cl et $G_+$ sur C ; ils sont distincts, la molécule est **polaire**.

</details>

### Exercice 7 · ★★★★★

L'ammoniac $\mathrm{NH_3}$ réagit avec l'ion $\mathrm{H^+}$ pour donner l'ion ammonium $\mathrm{NH_4^+}$.

1. Expliquer cette réaction à l'aide des schémas de Lewis (doublet non liant, lacune).
2. Comparer la géométrie de $\mathrm{NH_3}$ et de $\mathrm{NH_4^+}$.
3. $\mathrm{NH_3}$ est polaire. Que peut-on dire de la répartition des charges dans $\mathrm{NH_4^+}$ ?

<details><summary>Corrigé</summary>

1. Le doublet non liant de N dans $\mathrm{NH_3}$ vient combler la lacune électronique de $\mathrm{H^+}$ : il devient un doublet liant N–H. N forme alors 4 liaisons au lieu de 3 et porte la charge $+$.
2. $\mathrm{NH_3}$ (3 liants + 1 non liant) est pyramidale ; $\mathrm{NH_4^+}$ (4 liants) est tétraédrique : les 4 liaisons N–H deviennent équivalentes.
3. Dans $\mathrm{NH_4^+}$, les quatre liaisons N–H polarisées sont disposées symétriquement : les barycentres des charges partielles sont confondus. L'ion porte une charge globale $+$, mais n'a pas de dissymétrie de répartition des charges comme $\mathrm{NH_3}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Électrons de valence de l'oxygène <details><summary>Réponse</summary>$6$</details>
2. Règle suivie par l'hydrogène <details><summary>Réponse</summary>Règle du duet (2 électrons)</details>
3. Nombre de doublets dans le schéma de Lewis de $\mathrm{CH_4}$ <details><summary>Réponse</summary>$4$ (tous liants)</details>
4. Doublets non liants de l'azote dans $\mathrm{NH_3}$ <details><summary>Réponse</summary>$1$</details>
5. Comment représente-t-on une lacune électronique ? <details><summary>Réponse</summary>Par un rectangle vide</details>
6. Géométrie de $\mathrm{H_2O}$ <details><summary>Réponse</summary>Coudée</details>
7. Géométrie de $\mathrm{NH_3}$ <details><summary>Réponse</summary>Pyramidale</details>
8. Géométrie de $\mathrm{CO_2}$ <details><summary>Réponse</summary>Linéaire</details>
9. Élément le plus électronégatif <details><summary>Réponse</summary>Le fluor</details>
10. Sens d'évolution de l'électronégativité dans une ligne du tableau <details><summary>Réponse</summary>Elle augmente de gauche à droite</details>
11. Charge partielle de H dans la liaison O–H <details><summary>Réponse</summary>$\delta^+$</details>
12. $\mathrm{CO_2}$ : polaire ou apolaire ? <details><summary>Réponse</summary>Apolaire (liaisons polarisées mais molécule symétrique)</details>
13. Condition pour qu'une molécule soit polaire <details><summary>Réponse</summary>$G_+$ et $G_-$ non confondus</details>

# Fiches méthodes

## Établir un schéma de Lewis

1. Écrire le nombre d'électrons de valence de chaque atome (colonne du tableau périodique).
2. Faire la somme $N_v$, ajouter un électron par charge $-$, en retirer un par charge $+$ ; calculer $N_v/2$ doublets.
3. Placer les liaisons entre atomes (H et Cl en bout de chaîne, C, N, O au centre), puis compléter avec des doublets non liants pour respecter duet et octet.
4. Pour un ion, repérer l'atome qui forme une liaison de plus ou de moins que d'habitude : il porte la charge.

**Application.** $\mathrm{HO^-}$ : $6 + 1 + 1 = 8$ électrons, $4$ doublets ; une liaison O–H et trois doublets non liants sur O, qui n'a qu'une liaison au lieu de deux : charge $-$ sur O.

## Prévoir la géométrie d'une entité

1. Écrire le schéma de Lewis et choisir l'atome central.
2. Compter les directions autour de lui : chaque liaison (simple, double ou triple) compte une fois, chaque doublet non liant aussi.
3. 2 directions : linéaire. 4 directions : tétraèdre des doublets ; nommer la forme d'après les seuls atomes (tétraédrique, pyramidale, coudée).

**Application.** $\mathrm{H_3O^+}$ : 3 liaisons + 1 doublet non liant, soit 4 directions ; les atomes forment une pyramide : géométrie pyramidale.

## Déterminer la polarité d'une molécule

1. Pour chaque liaison, calculer $\Delta\chi$ ; si $\Delta\chi \geq 0{,}4$, placer $\delta^-$ sur l'atome le plus électronégatif et $\delta^+$ sur l'autre.
2. Prévoir la géométrie de la molécule.
3. Placer $G_+$ et $G_-$ : distincts, la molécule est polaire ; confondus (ou aucune liaison polarisée), elle est apolaire.

**Application.** $\mathrm{HCl}$ : $\Delta\chi = 0{,}96$, liaison polarisée et une seule liaison : $G_-$ sur Cl, $G_+$ sur H, molécule polaire.
