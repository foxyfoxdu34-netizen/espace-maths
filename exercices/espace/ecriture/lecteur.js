// Lecteur d'écriture mathématique : transforme des traits en LaTeX, entièrement dans le navigateur.
// Aucun tracé n'est envoyé : seuls les poids du modèle (modele.bin) sont téléchargés, une fois.
//
// Principe : chaque trait est découpé en petits segments ; un encodeur (transformeur) les compare entre eux
// d'après leur forme et leur position ; un décodeur écrit le LaTeX jeton par jeton. Voir LISEZMOI.md.

// ---------- Des traits aux segments (même calcul que pour l'entraînement) ----------
const NF = 33, MAX_SEGMENTS = 200;
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// traits : [[[x, y], …], …] en pixels, y vers le bas
export function segmenter(traits) {
  const tailles = [];
  for (const t of traits) {
    let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
    for (const [x, y] of t) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
    if (Math.max(b - a, d - c) > 0) tailles.push(Math.max(b - a, d - c));
  }
  tailles.sort((a, b) => a - b);
  const m = tailles.length, unite = m ? (tailles[(m - 1) >> 1] + tailles[m >> 1]) / 2 : 1;
  // Unité = taille médiane d'un trait ; points trop proches écartés
  const S = traits.map((t) => {
    const r = [];
    t.forEach(([x, y], i) => {
      const p = [x / unite, y / unite];
      if (!i || i === t.length - 1 || dist(p, r.at(-1)) >= 0.04) r.push(p);
    });
    return r;
  });
  let x0 = Infinity, y0 = Infinity, y1 = -Infinity;
  for (const s of S) for (const [x, y] of s) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const F = [], P = [];
  for (const s of S) {
    const L = s.length, cum = [0];
    for (let i = 1; i < L; i++) cum.push(cum[i - 1] + dist(s[i], s[i - 1]));
    const T = cum[L - 1];
    let k = Math.max(1, Math.ceil(T / 0.6));
    if (T > 0 && dist(s[0], s[L - 1]) / T > 0.96) k = Math.min(k, 2);
    k = Math.min(k, 24);
    for (let c = 0; c < k; c++) {
      if (P.length >= MAX_SEGMENTS) break;
      const a = T * c / k, b = T * (c + 1) / k, q = [];
      for (let i = 0, j = 0; i < 8; i++) {
        const t = a + (b - a) * i / 7;
        while (j < L - 2 && cum[j + 1] < t) j++;
        if (L === 1) { q.push(s[0]); continue; }
        const dl = cum[j + 1] - cum[j], w = dl > 0 ? Math.min(1, Math.max(0, (t - cum[j]) / dl)) : 0;
        q.push([s[j][0] + (s[j + 1][0] - s[j][0]) * w, s[j][1] + (s[j + 1][1] - s[j][1]) * w]);
      }
      const mx = q.reduce((r, p) => r + p[0] / 8, 0), my = q.reduce((r, p) => r + p[1] / 8, 0), ech = Math.max((b - a) / 2, 1e-3), f = [];
      for (const [x, y] of q) f.push((x - mx) / ech, (y - my) / ech);
      for (let i = 0; i < 8; i += 2) {
        const u = q[i + 1][0] - q[i][0], v = q[i + 1][1] - q[i][1], n = Math.hypot(u, v) + 1e-6;
        f.push(u / n, v / n);
      }
      f.push(Math.log(b - a + 0.05), +(c === 0), +(c === k - 1), Math.log(T + 0.05), Math.min(b - a, 3),
        Math.min(y1 - y0, 20) / 5, (my - y0) / (y1 - y0 + 0.3), q[0][1] - my, q[7][0] - mx);
      F.push(...f); P.push([mx - x0, my - (y0 + y1) / 2, P.length]);
    }
  }
  return { traits: Float32Array.from(F), pos: P };
}

// ---------- Calcul ----------
const GELU = new Float32Array(16001);
for (let i = 0; i <= 16000; i++) { // x·Φ(x) sur [-8 ; 8]
  const x = i / 1000 - 8, z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  GELU[i] = x * 0.5 * (1 + Math.sign(x) * erf);
}
const gelu = (v) => { for (let i = 0; i < v.length; i++) { const x = v[i]; v[i] = x > 7.99 ? x : x < -7.99 ? 0 : GELU[Math.round((x + 8) * 1000)]; } return v; };

// y = x·Wᵀ + b, ligne par ligne (W : sorties × entrées)
function lineaire({ w, b, s, e }, x) {
  const n = x.length / e, y = new Float32Array(n * s), e4 = e - (e % 4);
  for (let i = 0; i < n; i++) {
    const o = i * e;
    for (let j = 0, p = 0; j < s; j++, p += e) {
      let a0 = 0, a1 = 0, a2 = 0, a3 = 0, k = 0;
      for (; k < e4; k += 4) { a0 += x[o + k] * w[p + k]; a1 += x[o + k + 1] * w[p + k + 1]; a2 += x[o + k + 2] * w[p + k + 2]; a3 += x[o + k + 3] * w[p + k + 3]; }
      for (; k < e; k++) a0 += x[o + k] * w[p + k];
      y[i * s + j] = a0 + a1 + a2 + a3 + b[j];
    }
  }
  return y;
}
function norme({ w, b }, x) {
  const d = w.length, y = new Float32Array(x.length);
  for (let o = 0; o < x.length; o += d) {
    let m = 0, v = 0;
    for (let k = 0; k < d; k++) m += x[o + k];
    m /= d;
    for (let k = 0; k < d; k++) v += (x[o + k] - m) ** 2;
    const r = 1 / Math.sqrt(v / d + 1e-5);
    for (let k = 0; k < d; k++) y[o + k] = (x[o + k] - m) * r * w[k] + b[k];
  }
  return y;
}
const plus = (x, y) => { for (let i = 0; i < x.length; i++) x[i] += y[i]; return x; };
// q : n × d ; K, V : listes de lignes (tableaux de d nombres)
function attention(q, K, V, d, h) {
  const n = q.length / d, m = K.length, t = d / h, r = 1 / Math.sqrt(t), y = new Float32Array(n * d), p = new Float32Array(m);
  for (let i = 0; i < n; i++) for (let a = 0; a < h; a++) {
    const o = a * t; let max = -Infinity, somme = 0;
    for (let j = 0; j < m; j++) { const k = K[j]; let z = 0; for (let c = 0; c < t; c++) z += q[i * d + o + c] * k[o + c]; p[j] = z *= r; if (z > max) max = z; }
    for (let j = 0; j < m; j++) somme += p[j] = Math.exp(p[j] - max);
    for (let j = 0; j < m; j++) { const z = p[j] / somme, v = V[j]; if (z > 1e-6) for (let c = 0; c < t; c++) y[i * d + o + c] += z * v[o + c]; }
  }
  return y;
}
const lignes = (x, d, debut = 0, pas = d) => Array.from({ length: x.length / pas }, (_, i) => x.subarray(i * pas + debut, i * pas + debut + d));

// ---------- Modèle ----------
// Fichier : longueur de l'en-tête (uint32), en-tête JSON, puis poids sur 8 bits (une échelle par ligne) ou 32 bits.
export function charger(tampon) {
  const n = new DataView(tampon).getUint32(0, true), entete = JSON.parse(new TextDecoder().decode(new Uint8Array(tampon, 4, n)));
  const T = {};
  let o = 4 + n;
  for (const [nom, l, c, q] of entete.poids) {
    const v = new Float32Array(l * c);
    if (q) {
      const e = new Float32Array(tampon.slice(o, o + 4 * l)), z = new Int8Array(tampon, o + 4 * l, l * c);
      for (let i = 0; i < l; i++) for (let j = 0; j < c; j++) v[i * c + j] = z[i * c + j] * e[i];
      o += 4 * l + l * c;
    } else { v.set(new Float32Array(tampon.slice(o, o + 4 * l * c))); o += 4 * l * c; }
    T[nom] = { v, l, c };
  }
  return creer(entete, T);
}

function creer({ vocabulaire, d, tetes, encodeur, decodeur, exclus }, T) {
  const lin = (n) => ({ w: T[n + ".weight"].v, b: T[n + ".bias"].v, s: T[n + ".weight"].l, e: T[n + ".weight"].c });
  const nor = (n) => ({ w: T[n + ".weight"].v, b: T[n + ".bias"].v });
  const bloc = (n, croise) => ({
    q: lin(n + ".a.q"), kv: lin(n + ".a.kv"), o: lin(n + ".a.o"), n1: nor(n + ".n1"), n2: nor(n + ".n2"), f1: lin(n + ".f.0"), f2: lin(n + ".f.3"),
    ...(croise && { cq: lin(n + ".c.q"), ckv: lin(n + ".c.kv"), co: lin(n + ".c.o"), n3: nor(n + ".n3") }),
  });
  const E = { i1: lin("enc.i.0"), i2: lin("enc.i.2"), y: lin("enc.y"), n: nor("enc.n"), W: T["enc.r.W"].v, fy: T["enc.fy"].v, b: Array.from({ length: encodeur }, (_, i) => bloc("enc.b." + i)) };
  const D = { e: T["dec.e.weight"].v, p: T["dec.p.weight"].v, n: nor("dec.n"), o: lin("dec.o"), b: Array.from({ length: decodeur }, (_, i) => bloc("dec.b." + i, true)) };
  const V = vocabulaire.length, dt = d / tetes, H = dt / 2;
  const feed = (b, x) => plus(x, lineaire(b.f2, gelu(lineaire(b.f1, norme(b.n2, x)))));

  // Rotation selon la position (x, y, rang) du segment
  function tourner(x, C, S, pas, debut) {
    for (let i = 0; i < C.length; i++) for (let a = 0; a < tetes; a++) for (let c = 0; c < H; c++) {
      const u = i * pas + debut + a * dt + c, v = u + H, p = x[u], q = x[v];
      x[u] = p * C[i][c] - q * S[i][c]; x[v] = p * S[i][c] + q * C[i][c];
    }
  }
  function encoder({ traits, pos }) {
    // Position absolue (x, y, rang) en sinus et cosinus de plusieurs périodes
    const x = lineaire(E.i2, gelu(lineaire(E.i1, traits))), N = E.fy.length, n = N / 3, g = new Float32Array(pos.length * 2 * N);
    pos.forEach((p, i) => { for (let k = 0; k < N; k++) { const a = p[Math.floor(k / n)] * E.fy[k]; g[2 * N * i + k] = Math.sin(a); g[2 * N * i + N + k] = Math.cos(a); } });
    plus(x, lineaire(E.y, g));
    const angles = pos.map((p) => Array.from({ length: H }, (_, c) => p[0] * E.W[c] + p[1] * E.W[H + c] + p[2] * E.W[2 * H + c]));
    const C = angles.map((a) => a.map(Math.cos)), S = angles.map((a) => a.map(Math.sin));
    for (const b of E.b) {
      const y = norme(b.n1, x), q = lineaire(b.q, y), kv = lineaire(b.kv, y);
      tourner(q, C, S, d, 0); tourner(kv, C, S, 2 * d, 0);
      plus(x, lineaire(b.o, attention(q, lignes(kv, d, 0, 2 * d), lignes(kv, d, d, 2 * d), d, tetes)));
      feed(b, x);
    }
    const m = norme(E.n, x);
    return D.b.map((b) => { const kv = lineaire(b.ckv, m); return [lignes(kv, d, 0, 2 * d), lignes(kv, d, d, 2 * d)]; });
  }
  // Un jeton de plus ; cache : par bloc, clés et valeurs des jetons précédents
  function etape(jeton, rang, cache, mem) {
    let x = D.e.slice(jeton * d, (jeton + 1) * d);
    for (let k = 0; k < d; k++) x[k] += D.p[rang * d + k];
    const suite = D.b.map((b, i) => {
      const y = norme(b.n1, x), kv = lineaire(b.kv, y), K = [...cache[i][0], kv.subarray(0, d)], U = [...cache[i][1], kv.subarray(d)];
      plus(x, lineaire(b.o, attention(lineaire(b.q, y), K, U, d, tetes)));
      plus(x, lineaire(b.co, attention(lineaire(b.cq, norme(b.n3, x)), ...mem[i], d, tetes)));
      feed(b, x);
      return [K, U];
    });
    return { logits: lineaire(D.o, norme(D.n, x)), suite };
  }

  // Grammaire : ne laisse écrire que du LaTeX bien formé (accolades et environnements fermés)
  const FIN = 2, interdits = new Set([0, 1, ...exclus.map((t) => vocabulaire.indexOf(t))]);
  const effet = vocabulaire.map((t) => t === "\\frac{" || t === "\\binom{" ? "2" : t === "}{" ? "/" : t === "}" ? "-" : t === "\\sqrt[" ? "[" : t === "]{" ? "]"
    : t.startsWith("\\begin{") ? "<" + t.slice(6) : t.startsWith("\\end{") ? ">" + t.slice(4) : /\{$/.test(t) && t !== "\\{" ? "1" : t === "&" || t === "\\\\" ? "&" : "");
  function avancer(pile, j) { // nouvelle pile, ou null si le jeton est impossible ici
    const e = effet[j], haut = pile.at(-1);
    if (j === FIN) return pile.length ? null : pile;
    if (e === "2" || e === "1") return [...pile, e];
    if (e === "[") return [...pile, "["];
    if (e === "/") return haut === "2" ? [...pile.slice(0, -1), "1"] : null;
    if (e === "]") return haut === "[" ? [...pile.slice(0, -1), "1"] : null;
    if (e === "-") return haut === "1" ? pile.slice(0, -1) : null;
    if (e === "&") return haut?.[0] === "<" ? pile : null;
    if (e[0] === "<") return [...pile, e];
    if (e[0] === ">") return haut === "<" + e.slice(1) ? pile.slice(0, -1) : null;
    return pile;
  }

  // Renvoie les lectures possibles, de la plus à la moins probable : [{ jetons, p }]
  function lire(traits, { largeur = 4, max = 78 } = {}) {
    if (!traits.length) return [];
    const mem = encoder(segmenter(traits)), finis = [];
    let faisceau = [{ s: 0, jetons: [], pile: [], cache: D.b.map(() => [[], []]), dernier: 1 }];
    for (let r = 0; r < max && faisceau.length; r++) {
      const c = [];
      for (const f of faisceau) {
        const { logits, suite } = etape(f.dernier, r, f.cache, mem);
        let m = -Infinity, z = 0;
        for (let j = 0; j < V; j++) if (logits[j] > m) m = logits[j];
        for (let j = 0; j < V; j++) z += Math.exp(logits[j] - m);
        const ln = m + Math.log(z), ordre = [];
        for (let j = 0; j < V; j++) if (!interdits.has(j) && logits[j] > m - 9) ordre.push(j);
        ordre.sort((a, b) => logits[b] - logits[a]);
        let gardes = 0;
        for (const j of ordre) {
          const pile = avancer(f.pile, j);
          if (!pile) continue;
          c.push({ s: f.s + logits[j] - ln, jetons: j === FIN ? f.jetons : [...f.jetons, vocabulaire[j]], pile, cache: suite, dernier: j });
          if (++gardes >= largeur) break;
        }
      }
      c.sort((a, b) => b.s - a.s);
      faisceau = [];
      for (const f of c.slice(0, largeur)) (f.dernier === FIN ? finis : faisceau).push(f);
      if (finis.length && (finis.length >= largeur || !faisceau.length || faisceau[0].s < Math.max(...finis.map((f) => f.s)) - 3)) break;
    }
    return finis.sort((a, b) => b.s - a.s).map((f) => ({ jetons: f.jetons, p: Math.exp(f.s) }));
  }
  return { lire, encoder, etape };
}
