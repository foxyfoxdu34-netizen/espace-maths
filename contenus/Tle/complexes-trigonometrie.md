# Cours

## 1. Formules d'addition et de duplication

Pour tous réels $a$ et $b$ :

$$\cos(a - b) = \cos a\cos b + \sin a\sin b \qquad \cos(a + b) = \cos a\cos b - \sin a\sin b$$

$$\sin(a + b) = \sin a\cos b + \cos a\sin b \qquad \sin(a - b) = \sin a\cos b - \cos a\sin b$$

*Démonstration de la première.* Dans un repère orthonormé, soient $\vec{u}\,(\cos a\,;\sin a)$ et $\vec{v}\,(\cos b\,;\sin b)$, unitaires, avec $(\vec{v}, \vec{u}) = a - b$. D'une part $\vec{u} \cdot \vec{v} = \cos a\cos b + \sin a\sin b$ (coordonnées) ; d'autre part $\vec{u} \cdot \vec{v} = 1 \times 1 \times \cos(a - b)$. Les autres s'en déduisent (remplacer $b$ par $-b$, puis utiliser $\sin x = \cos\left(\frac{\pi}{2} - x\right)$).

**Duplication** : $\cos(2a) = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$ et $\sin(2a) = 2\sin a\cos a$.

> **Exemple.** $\cos\dfrac{\pi}{12} = \cos\left(\dfrac{\pi}{3} - \dfrac{\pi}{4}\right) = \dfrac{1}{2} \cdot \dfrac{\sqrt{2}}{2} + \dfrac{\sqrt{3}}{2} \cdot \dfrac{\sqrt{2}}{2} = \dfrac{\sqrt{2} + \sqrt{6}}{4}$.

## 2. Exponentielle imaginaire

On note $e^{i\theta} = \cos\theta + i\sin\theta$. C'est le complexe de module $1$ et d'argument $\theta$.

**Relation fonctionnelle** : $e^{i\theta}\,e^{i\theta'} = e^{i(\theta + \theta')}$ (c'est la traduction des formules d'addition). On en déduit $\dfrac{1}{e^{i\theta}} = e^{-i\theta} = \overline{e^{i\theta}}$, $\dfrac{e^{i\theta}}{e^{i\theta'}} = e^{i(\theta - \theta')}$ et $\left(e^{i\theta}\right)^n = e^{in\theta}$.

**Valeurs à connaître** : $e^{i0} = 1$, $e^{i\pi/2} = i$, $e^{i\pi} = -1$, $e^{-i\pi/2} = -i$.

## 3. Forme exponentielle

Tout complexe non nul s'écrit $z = re^{i\theta}$ avec $r = |z|$ et $\theta = \arg z$. Cette forme est adaptée aux **produits, quotients et puissances** :

$$re^{i\theta} \times r'e^{i\theta'} = rr'\,e^{i(\theta + \theta')} \qquad \frac{re^{i\theta}}{r'e^{i\theta'}} = \frac{r}{r'}\,e^{i(\theta - \theta')} \qquad \left(re^{i\theta}\right)^n = r^n e^{in\theta}$$

> **Exemple.** $1 + i = \sqrt{2}\,e^{i\pi/4}$, donc $(1 + i)^{10} = (\sqrt{2})^{10}\,e^{i10\pi/4} = 32\,e^{i5\pi/2} = 32\,e^{i\pi/2} = 32i$.

## 4. Formules d'Euler et de Moivre

**Euler** : $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.

**Moivre** : $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$.

**Applications.**
- **Linéariser** (transformer une puissance de $\cos$ ou $\sin$ en somme de $\cos(k\theta)$, $\sin(k\theta)$) avec Euler, par exemple pour intégrer.
- **Exprimer** $\cos(n\theta)$ ou $\sin(n\theta)$ en fonction de $\cos\theta$ et $\sin\theta$ avec Moivre et le binôme.

> **Exemple (linéarisation).** $\cos^2\theta = \left(\dfrac{e^{i\theta} + e^{-i\theta}}{2}\right)^2 = \dfrac{e^{2i\theta} + 2 + e^{-2i\theta}}{4} = \dfrac{1 + \cos(2\theta)}{2}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Écrire sous forme exponentielle : $2i$, $-3$, $1 + i$, $\sqrt{3} - i$.

<details><summary>Corrigé</summary>

$2i = 2e^{i\pi/2}$ ; $-3 = 3e^{i\pi}$ ; $1 + i = \sqrt{2}\,e^{i\pi/4}$ ; $\sqrt{3} - i = 2\left(\frac{\sqrt{3}}{2} - \frac{1}{2}i\right) = 2e^{-i\pi/6}$.

</details>

### Exercice 2 · ★★☆☆☆

Écrire sous forme algébrique : $4e^{i\pi/3}$, $\sqrt{2}\,e^{-3i\pi/4}$, $5e^{i\pi}$.

<details><summary>Corrigé</summary>

$4e^{i\pi/3} = 4\left(\frac{1}{2} + i\frac{\sqrt{3}}{2}\right) = 2 + 2i\sqrt{3}$.

$\sqrt{2}\,e^{-3i\pi/4} = \sqrt{2}\left(-\frac{\sqrt{2}}{2} - i\frac{\sqrt{2}}{2}\right) = -1 - i$.

$5e^{i\pi} = -5$.

</details>

### Exercice 3 · ★★☆☆☆

On pose $z_1 = 2e^{i\pi/3}$ et $z_2 = \sqrt{2}\,e^{-i\pi/4}$. Donner la forme exponentielle de $z_1z_2$, $\dfrac{z_1}{z_2}$ et $z_1^3$, puis la forme algébrique de $z_1^3$.

<details><summary>Corrigé</summary>

$z_1z_2 = 2\sqrt{2}\,e^{i(\pi/3 - \pi/4)} = 2\sqrt{2}\,e^{i\pi/12}$.

$\dfrac{z_1}{z_2} = \dfrac{2}{\sqrt{2}}\,e^{i(\pi/3 + \pi/4)} = \sqrt{2}\,e^{7i\pi/12}$.

$z_1^3 = 8e^{i\pi} = -8$.

</details>

### Exercice 4 · ★★★☆☆

On pose $z_1 = 1 + i\sqrt{3}$ et $z_2 = 1 + i$.

1. Écrire $z_1$, $z_2$ puis $\dfrac{z_1}{z_2}$ sous forme exponentielle.
2. Écrire $\dfrac{z_1}{z_2}$ sous forme algébrique.
3. En déduire les valeurs exactes de $\cos\dfrac{\pi}{12}$ et $\sin\dfrac{\pi}{12}$.

<details><summary>Corrigé</summary>

1. $z_1 = 2e^{i\pi/3}$, $z_2 = \sqrt{2}\,e^{i\pi/4}$, donc $\dfrac{z_1}{z_2} = \sqrt{2}\,e^{i\pi/12}$.
2. $\dfrac{(1 + i\sqrt{3})(1 - i)}{2} = \dfrac{1 - i + i\sqrt{3} + \sqrt{3}}{2} = \dfrac{1 + \sqrt{3}}{2} + i\,\dfrac{\sqrt{3} - 1}{2}$.
3. En identifiant : $\sqrt{2}\cos\dfrac{\pi}{12} = \dfrac{1 + \sqrt{3}}{2}$, donc $\cos\dfrac{\pi}{12} = \dfrac{1 + \sqrt{3}}{2\sqrt{2}} = \dfrac{\sqrt{2} + \sqrt{6}}{4}$, et de même $\sin\dfrac{\pi}{12} = \dfrac{\sqrt{6} - \sqrt{2}}{4}$.

</details>

### Exercice 5 · ★★★★☆

À l'aide de la formule de Moivre et du binôme, exprimer $\cos(3\theta)$ en fonction de $\cos\theta$ et $\sin(3\theta)$ en fonction de $\sin\theta$.

<details><summary>Corrigé</summary>

On note $c = \cos\theta$, $s = \sin\theta$. $\cos(3\theta) + i\sin(3\theta) = (c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3$.

Partie réelle : $\cos(3\theta) = c^3 - 3cs^2 = c^3 - 3c(1 - c^2) = 4\cos^3\theta - 3\cos\theta$.

Partie imaginaire : $\sin(3\theta) = 3c^2s - s^3 = 3(1 - s^2)s - s^3 = 3\sin\theta - 4\sin^3\theta$.

</details>

### Exercice 6 · ★★★★★

1. À l'aide des formules d'Euler, linéariser $\cos^3 x$.
2. En déduire $I = \displaystyle\int_0^{\pi/2} \cos^3 x\,dx$.

<details><summary>Corrigé</summary>

1. $\cos^3 x = \dfrac{(e^{ix} + e^{-ix})^3}{8} = \dfrac{e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}}{8} = \dfrac{2\cos(3x) + 6\cos x}{8} = \dfrac{\cos(3x) + 3\cos x}{4}$.
2. $I = \left[\dfrac{\sin(3x)}{12} + \dfrac{3\sin x}{4}\right]_0^{\pi/2} = \dfrac{\sin(3\pi/2)}{12} + \dfrac{3}{4} = -\dfrac{1}{12} + \dfrac{3}{4} = \dfrac{2}{3}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $e^{i\pi}$ <details><summary>Réponse</summary>$-1$</details>
2. $e^{i\pi/2}$ <details><summary>Réponse</summary>$i$</details>
3. $|e^{i\theta}|$ <details><summary>Réponse</summary>$1$</details>
4. $e^{i\pi/3} \times e^{i\pi/6}$ <details><summary>Réponse</summary>$e^{i\pi/2} = i$</details>
5. $\overline{e^{i\pi/5}}$ <details><summary>Réponse</summary>$e^{-i\pi/5}$</details>
6. $\left(e^{i\pi/4}\right)^4$ <details><summary>Réponse</summary>$e^{i\pi} = -1$</details>
7. Forme exponentielle de $-i$ <details><summary>Réponse</summary>$e^{-i\pi/2}$</details>
8. $\cos(2a)$ en fonction de $\cos a$ <details><summary>Réponse</summary>$2\cos^2 a - 1$</details>
9. $\sin(2a)$ <details><summary>Réponse</summary>$2\sin a\cos a$</details>
10. $e^{i\theta} + e^{-i\theta}$ <details><summary>Réponse</summary>$2\cos\theta$</details>
11. $\sin^2 x$ linéarisé <details><summary>Réponse</summary>$\dfrac{1 - \cos(2x)}{2}$</details>
12. $\left(2e^{i\pi/6}\right)^3$ <details><summary>Réponse</summary>$8e^{i\pi/2} = 8i$</details>

# Fiches méthodes

## Choisir la bonne forme

- **Somme, différence** : forme algébrique.
- **Produit, quotient, puissance** : forme exponentielle (on multiplie les modules, on additionne les arguments).
- Pour une puissance de $a + ib$ : passer en forme exponentielle, calculer, puis revenir en forme algébrique.

## Linéariser $\cos^n x$ ou $\sin^n x$

1. Remplacer par la formule d'Euler.
2. Développer avec le binôme.
3. Regrouper les termes conjugués $e^{ikx} + e^{-ikx} = 2\cos(kx)$ (ou $e^{ikx} - e^{-ikx} = 2i\sin(kx)$).

## Exprimer $\cos(n\theta)$ en fonction de $\cos\theta$

1. Écrire $\cos(n\theta) + i\sin(n\theta) = (\cos\theta + i\sin\theta)^n$ (Moivre).
2. Développer avec le binôme et prendre la partie réelle (ou imaginaire).
3. Remplacer $\sin^2\theta$ par $1 - \cos^2\theta$.

## Obtenir une valeur exacte de cosinus

Écrire l'angle comme somme ou différence d'angles remarquables ($\frac{\pi}{12} = \frac{\pi}{3} - \frac{\pi}{4}$, $\frac{7\pi}{12} = \frac{\pi}{3} + \frac{\pi}{4}$) et appliquer une formule d'addition, ou passer par un quotient de complexes.
