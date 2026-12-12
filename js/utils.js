'use strict';
// ===== Utilidades compartidas por los datos y la app =====

const R = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: arr => arr[Math.floor(Math.random() * arr.length)],
  shuffle: arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  nz: (a, b) => { let x = 0; while (x === 0) x = a + Math.floor(Math.random() * (b - a + 1)); return x; },
};

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
// Fracción reducida como texto evaluable: "-3/2", "4"
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : `${n}/${d}`;
}
// Número para mostrar (coma decimal, signo menos tipográfico)
function num(x) {
  const r = Math.round(x * 10000) / 10000;
  return String(r).replace('.', ',').replace('-', '−');
}
// Signo para ecuaciones: " + 3" / " − 3"
function sg(b) { return b >= 0 ? ` + ${b}` : ` − ${-b}`; }
// Fórmula química con subíndices
function fm(s) { return String(s).replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>'); }
// Expresión evaluable -> bonita
function pretty(e) {
  return String(e)
    .replace(/sqrt\((\d+)\)/g, '√$1')
    .replace(/pi/g, 'π')
    .replace(/\*/g, '·')
    .replace(/-/g, '−')
    .replace(/\./g, ',');
}

// ===== Evaluador seguro de expresiones (sin eval) =====
// Admite: 2,5  3/4  -1/2  √3/2  sqrt(2)  2π/3  pi/6  2^3  (1+2)*3
function evalExpr(input) {
  let s = String(input).toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/[−–—]/g, '-')
    .replace(/[×·]/g, '*')
    .replace(/:/g, '/')
    .replace(/sqrt/g, 'r').replace(/√/g, 'r')
    .replace(/pi/g, 'p').replace(/π/g, 'p')
    .replace(/%$/, '');
  if (!s) throw new Error('vacío');
  let i = 0;
  const peek = () => s[i];
  function expr() {
    let v = term();
    while (peek() === '+' || peek() === '-') {
      const o = s[i++]; const t = term();
      v = o === '+' ? v + t : v - t;
    }
    return v;
  }
  function term() {
    let v = unary();
    for (;;) {
      const c = peek();
      if (c === '*' || c === '/') { i++; const f = unary(); v = c === '*' ? v * f : v / f; }
      else if (c && /[0-9.p(r]/.test(c)) { v *= power(); } // multiplicación implícita: 2π, 2√3
      else break;
    }
    return v;
  }
  function unary() {
    if (peek() === '-') { i++; return -unary(); }
    if (peek() === '+') { i++; return unary(); }
    return power();
  }
  function power() {
    const b = atom();
    if (peek() === '^') { i++; return Math.pow(b, unary()); }
    return b;
  }
  function atom() {
    const c = peek();
    if (c === '(') { i++; const v = expr(); if (peek() !== ')') throw new Error(')'); i++; return v; }
    if (c === 'p') { i++; return Math.PI; }
    if (c === 'r') { i++; return Math.sqrt(atom()); }
    const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
    if (!m) throw new Error('número');
    i += m[0].length;
    return parseFloat(m[0]);
  }
  const v = expr();
  if (i !== s.length) throw new Error('sobra');
  return v;
}

// ===== Normalización de respuestas de texto =====
const CYR = { 'а': 'a', 'с': 'c', 'е': 'e', 'н': 'h', 'о': 'o', 'р': 'p', 'т': 't', 'х': 'x', 'к': 'k', 'м': 'm', 'в': 'b', 'у': 'u', 'г': 'g', 'ц': 'c' };
function norm(v) {
  let s = String(v).toLowerCase().trim()
    .replace(/ё/g, 'е')
    .replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 0x2080))
    .normalize('NFD').replace(/[̀-ͯ]/g, '');
  s = s.replace(/[а-я]/g, c => CYR[c] || c);
  return s.replace(/[\s\-–—.,·'"«»()]/g, '');
}

// ===== Química: masas molares =====
const AR = { H: 1, C: 12, N: 14, O: 16, Cl: 35.5, Br: 80, S: 32, Na: 23, Ag: 108, Cu: 64 };
function atoms(f) {
  const st = [{}];
  const re = /([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g;
  let m;
  while ((m = re.exec(f))) {
    if (m[1]) { const c = st[st.length - 1]; c[m[1]] = (c[m[1]] || 0) + (m[2] ? +m[2] : 1); }
    else if (m[3]) st.push({});
    else {
      const top = st.pop(); const k = m[5] ? +m[5] : 1; const c = st[st.length - 1];
      for (const e in top) c[e] = (c[e] || 0) + top[e] * k;
    }
  }
  return st[0];
}
function molar(f) { const a = atoms(f); let s = 0; for (const e in a) s += AR[e] * a[e]; return s; }

// ===== Atajos para escribir ejercicios =====
// En C (choice) la PRIMERA opción es siempre la correcta (se barajan al mostrar).
const C = (q, o, e) => ({ t: 'choice', q, o, e });
const TF = (q, a, e) => ({ t: 'tf', q, a, e });
const PR = (q, p) => ({ t: 'pairs', q, p });
function IN(q, a, opt = {}) {
  const arr = Array.isArray(a) ? a : [a];
  const o = Object.assign({ t: 'input', q, a: arr }, opt);
  if (o.num === undefined) o.num = arr.every(x => typeof x === 'number');
  if (!o.kind) o.kind = o.num ? 'num' : 'text';
  return o;
}

// ===== Idiomas: español (Argentina) y ruso =====
// L('texto en español', 'текст по-русски'). Los textos sin palabras (fórmulas, números) van como string simple.
const L = (es, ru) => ({ es, ru });
let LANG = 'es';
function setLang(l) { LANG = l === 'ru' ? 'ru' : 'es'; }
function tx(v, lang) {
  if (v && typeof v === 'object' && 'es' in v) return v[lang || LANG] ?? v.es;
  return v;
}

// Plural ruso: plRu(21, 'молекула', 'молекулы', 'молекул') → '21 молекула'
function plRu(n, f1, f2, f5) {
  const a = Math.abs(n) % 100, b = a % 10;
  const w = a > 10 && a < 20 ? f5 : b === 1 ? f1 : b >= 2 && b <= 4 ? f2 : f5;
  return `${n} ${w}`;
}
// Genitivo tras «из»: из 21 аминокислоты / из 25 аминокислот
const izRu = (n, g1, gN) => `${n} ${Math.abs(n) % 10 === 1 && Math.abs(n) % 100 !== 11 ? g1 : gN}`;

const TEMAS = [];
function tema(t) { TEMAS.push(t); }
