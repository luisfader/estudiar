'use strict';
// ===== MATEMÁTICAS · 10 класс (Алгебра и начала анализа + Геометрия) =====
(function () {
  const sup = s => `<sup>${s}</sup>`;
  const rt = (n, x) => (n === 2 ? `√${x}` : `<sup>${n}</sup>√${x}`);
  const LG = (a, x) => (a === 10 ? `lg ${x}` : `log<sub>${a}</sub> ${x}`);
  const SIGNO = x => (x >= 0 ? '' : '−');

  // ---------- 1. Raíces y potencias ----------
  tema({
    materia: 'mat', id: 'raices', titulo: 'Raíces y potencias', ru: 'Корень n-й степени. Степени', icono: '√',
    teoria: [
      'ⁿ√(aⁿ) = a si a ≥ 0; si n es par, ⁿ√(aⁿ) = |a|',
      'La raíz de índice impar de un negativo existe: ∛(−8) = −2',
      'a^(m/n) = ⁿ√(aᵐ)   (a > 0)',
      'aᵐ · aⁿ = aᵐ⁺ⁿ;   aᵐ : aⁿ = aᵐ⁻ⁿ;   (aᵐ)ⁿ = aᵐⁿ',
      'a⁻ⁿ = 1/aⁿ;   a⁰ = 1',
      'ⁿ√a · ⁿ√b = ⁿ√(ab)',
    ],
    ej: [
      C(`${rt(3, '(−27)')} = ?`, ['−3', '3', '9', 'No existe'], 'El índice es impar: (−3)³ = −27.'),
      C(`${rt(4, '(−16)')} = ?`, ['No existe en ℝ', '−2', '2', '±2'], 'Una raíz de índice par de un número negativo no existe en ℝ.'),
      TF('√(a²) = a para cualquier número real a', false, '√(a²) = |a|. Por ejemplo, √((−3)²) = 3, no −3.'),
      C(`16${sup('3/4')} = ?`, ['8', '12', '4', '64'], '16^(3/4) = (⁴√16)³ = 2³ = 8.'),
      C(`a${sup('1/2')} · a${sup('1/3')} = ?`, [`a${sup('5/6')}`, `a${sup('1/6')}`, `a${sup('2/5')}`, `a${sup('1/5')}`], 'Se suman los exponentes: 1/2 + 1/3 = 5/6.'),
      TF(`${rt(5, '(−32)')} = −2`, true, '(−2)⁵ = −32.'),
      C(`(a${sup('2/3')})${sup('3')} = ?`, ['a²', `a${sup('5/3')}`, `a${sup('2/9')}`, 'a'], 'Se multiplican los exponentes: 2/3 · 3 = 2.'),
      IN(`Calcula 27${sup('2/3')}`, 9, { e: '(∛27)² = 3² = 9' }),
      IN(`Calcula (1/8)${sup('−1/3')}`, 2, { e: '(1/8)^(−1/3) = 8^(1/3) = 2' }),
      IN('Calcula √12 · √3', 6, { e: '√(12·3) = √36 = 6' }),
      IN(`Calcula ${rt(3, '2')} · ${rt(3, '32')}`, 4, { e: '∛(2·32) = ∛64 = 4' }),
      IN('Calcula (√5 − 1)(√5 + 1)', 4, { e: 'Diferencia de cuadrados: 5 − 1 = 4' }),
      IN(`Calcula 0,25${sup('−1/2')}`, 2, { e: '0,25 = 1/4;  (1/4)^(−1/2) = 4^(1/2) = 2' }),
      IN(`Calcula 32${sup('0,4')}`, 4, { e: '0,4 = 2/5;  (⁵√32)² = 2² = 4' }),
      PR('Une cada expresión con su valor', [[`8${sup('1/3')}`, '2'], [`81${sup('1/4')}`, '3'], [`625${sup('1/4')}`, '5'], [`1000${sup('1/3')}`, '10']]),
    ],
    gen: [
      () => {
        const n = R.pick([2, 3, 4, 5]);
        const b = R.int(2, { 2: 15, 3: 6, 4: 4, 5: 3 }[n]);
        const N = b ** n;
        return IN(`Calcula ${rt(n, N)}`, b, { e: `${b}${sup(n)} = ${N}` });
      },
      () => {
        const n = R.pick([2, 3]);
        const b = R.int(2, n === 2 ? 6 : 4);
        const m = n === 2 ? R.pick([1, 3]) : R.pick([1, 2]);
        const base = b ** n, v = b ** m;
        if (Math.random() < 0.35) {
          return IN(`Calcula ${base}${sup(`−${m}/${n}`)}`, [1 / v], { show: `1/${v}`, hint: 'Puedes escribir una fracción: 1/8',
            e: `${base}^(−${m}/${n}) = 1 / (${rt(n, base)})${sup(m)} = 1/${v}` });
        }
        return IN(`Calcula ${base}${sup(`${m}/${n}`)}`, v, { e: `(${rt(n, base)})${sup(m)} = ${b}${sup(m)} = ${v}` });
      },
      () => {
        const p = R.nz(-4, 7), q = R.nz(-4, 7), r = R.nz(-4, 7);
        const f = x => sup(x < 0 ? `−${-x}` : x);
        return IN(`Simplifica: a${f(p)} · a${f(q)} : a${f(r)} = a<sup>?</sup><br><small>Escribe solo el exponente</small>`, p + q - r,
          { e: `${p} + (${q}) − (${r}) = ${p + q - r}` });
      },
      () => {
        const p = R.nz(-4, 5), q = R.nz(-3, 4);
        const f = x => sup(x < 0 ? `−${-x}` : x);
        return IN(`Simplifica: (a${f(p)})${f(q)} = a<sup>?</sup><br><small>Escribe solo el exponente</small>`, p * q,
          { e: `Se multiplican: ${p} · (${q}) = ${p * q}` });
      },
      () => {
        const b = R.int(2, 5), k = R.int(1, b === 2 ? 5 : 3);
        return IN(`Calcula ${b}${sup('−' + k)}`, [1 / b ** k], { show: `1/${b ** k}`, hint: 'Fracción: 1/25', e: `${b}^(−${k}) = 1/${b}${sup(k)} = 1/${b ** k}` });
      },
    ],
  });

  // ---------- 2. Ecuaciones irracionales ----------
  tema({
    materia: 'mat', id: 'irr', titulo: 'Ecuaciones irracionales', ru: 'Иррациональные уравнения', icono: '√x',
    teoria: [
      '√f(x) = g(x)  ⇒  f(x) = g(x)²  con la condición g(x) ≥ 0',
      'Al elevar al cuadrado pueden aparecer raíces extrañas: ¡comprueba siempre!',
      '√f(x) = a con a < 0 no tiene soluciones',
      '∛f(x) = a  ⇒  f(x) = a³ (no hace falta condición)',
    ],
    ej: [
      C('√(x + 2) = −3', ['No tiene soluciones', 'x = 7', 'x = 11', 'x = −11'], 'Una raíz cuadrada nunca es negativa.'),
      C('√x = x − 2', ['x = 4', 'x = 1', 'x = 1 y x = 4', 'No tiene soluciones'], 'x = (x−2)² → x² − 5x + 4 = 0 → x = 1 o 4. Comprobando: x = 1 da 1 = −1 (falso). Solo x = 4.'),
      TF('Al elevar al cuadrado ambos miembros pueden aparecer raíces extrañas', true, 'Por eso hay que comprobar las raíces o exigir g(x) ≥ 0.'),
      C('Dominio de √(6 − 2x)', ['x ≤ 3', 'x ≥ 3', 'x < 3', 'x ≠ 3'], '6 − 2x ≥ 0 → x ≤ 3.'),
      IN('Resuelve: √(2x − 1) = 3', 5, { e: '2x − 1 = 9 → x = 5' }),
      IN(`Resuelve: ${rt(3, '(x − 1)')} = 2`, 9, { e: 'x − 1 = 8 → x = 9' }),
      IN('Resuelve: √(x + 7) = x + 1', 2, { e: 'x + 7 = x² + 2x + 1 → x² + x − 6 = 0 → x = 2 o −3. Con x = −3: √4 = −2 (falso). Respuesta: 2' }),
      IN('Resuelve: √(x + 3) = √(2x − 1)', 4, { e: 'x + 3 = 2x − 1 → x = 4 (ambas raíces existen)' }),
      IN('Resuelve: √(3x + 1) = x − 3', 8, { e: '3x + 1 = x² − 6x + 9 → x² − 9x + 8 = 0 → x = 1 o 8. Con x = 1: 2 = −2 (falso). x = 8' }),
    ],
    gen: [
      () => {
        const x0 = R.int(0, 12), a = R.int(1, 4), c = R.int(1, 7);
        const b = c * c - a * x0;
        const lado = `${a === 1 ? '' : a}x${b === 0 ? '' : sg(b)}`;
        return IN(`Resuelve: √(${lado}) = ${c}`, x0, { e: a === 1 ? `${lado} = ${c * c} → x = ${x0}` : `${lado} = ${c * c} → ${a}x = ${c * c - b} → x = ${x0}` });
      },
      () => {
        const c = R.int(-3, 4), b = R.int(-6, 6);
        const x = c ** 3 - b;
        return IN(`Resuelve: ${rt(3, `(x${b === 0 ? '' : sg(b)})`)} = ${c < 0 ? '−' + -c : c}`, x, { e: `x${b === 0 ? '' : sg(b)} = ${c ** 3} → x = ${x}` });
      },
      () => {
        // √(x + b) = x − d, raíz buena r (r ≥ d)
        const d = R.int(0, 4), r = R.int(d + 2, d + 6);
        const s = r - d; const b = s * s - r; // r + b = (r − d)²
        // la otra raíz: x² − (2d+1)x + d² − b = 0 → suma = 2d+1
        const otra = 2 * d + 1 - r;
        return IN(`Resuelve: √(x${b === 0 ? '' : sg(b)}) = x${d === 0 ? '' : sg(-d)}`, r,
          { e: `Elevando: x${sg(b)} = (x − ${d})² → x = ${r}${otra !== r ? ` o x = ${otra}; pero con x = ${otra} el lado derecho es ${otra - d} < 0, se descarta` : ''}.` });
      },
    ],
  });

  // ---------- 3. Función exponencial ----------
  tema({
    materia: 'mat', id: 'expo', titulo: 'Ecuaciones exponenciales', ru: 'Показательная функция и уравнения', icono: 'aˣ',
    teoria: [
      'y = aˣ, a > 0, a ≠ 1.  D(y) = ℝ,  E(y) = (0; +∞)',
      'Si a > 1 la función crece; si 0 < a < 1, decrece',
      'aᶠ⁽ˣ⁾ = aᵍ⁽ˣ⁾  ⇔  f(x) = g(x)',
      'Inecuación aᶠ > aᵍ: si a > 1 se conserva el signo (f > g); si 0 < a < 1 se invierte (f < g)',
      'Cambio de variable: t = aˣ, con t > 0',
    ],
    ej: [
      C('Conjunto de valores de y = 2ˣ', ['(0; +∞)', '(−∞; +∞)', '[0; +∞)', '(1; +∞)'], 'aˣ siempre es positivo y nunca llega a 0.'),
      C('¿Cuál de estas funciones es decreciente?', ['y = 0,5ˣ', 'y = 2ˣ', 'y = 3ˣ', 'y = (√2)ˣ'], 'La base 0,5 está entre 0 y 1.'),
      C('Resuelve: (1/3)ˣ > 9', ['x < −2', 'x > −2', 'x > 2', 'x < 2'], '9 = (1/3)⁻². La base < 1, así que el signo se invierte: x < −2.'),
      C('Resuelve: 2ˣ ≤ 8', ['x ≤ 3', 'x ≥ 3', 'x < 3', 'x ≤ 4'], 'Base 2 > 1: se conserva el signo.'),
      TF('0,7⁵ < 0,7³', true, 'La base 0,7 < 1: la función decrece, así que a mayor exponente, menor valor.'),
      TF('La gráfica de y = aˣ siempre pasa por el punto (0; 1)', true, 'a⁰ = 1 para cualquier a > 0.'),
      IN('Resuelve: 9ˣ = 27', [1.5], { show: '3/2', e: '3²ˣ = 3³ → 2x = 3 → x = 1,5' }),
      IN('Resuelve: 4ˣ − 3·2ˣ − 4 = 0', 2, { e: 't = 2ˣ > 0: t² − 3t − 4 = 0 → t = 4 o t = −1 (no vale). 2ˣ = 4 → x = 2' }),
      IN('Resuelve: 3ˣ⁺¹ + 3ˣ = 108', 3, { e: '3ˣ(3 + 1) = 108 → 3ˣ = 27 → x = 3' }),
      IN('Resuelve: 5²ˣ⁻¹ = 125', 2, { e: '2x − 1 = 3 → x = 2' }),
      IN('Resuelve: 2ˣ⁺² − 2ˣ = 96', 5, { e: '2ˣ(4 − 1) = 96 → 2ˣ = 32 → x = 5' }),
      IN('Resuelve: 9ˣ − 4·3ˣ + 3 = 0. Escribe la suma de las raíces', 1, { e: 't = 3ˣ: t² − 4t + 3 = 0 → t = 1 o 3 → x = 0 o 1. Suma = 1' }),
    ],
    gen: [
      () => {
        const a = R.pick([2, 3, 5]);
        const p = R.int(1, { 2: 7, 3: 5, 5: 4 }[a]);
        const b = R.nz(-3, 3);
        return IN(`Resuelve: ${a}${sup('x' + sg(b))} = ${a ** p}`, p - b, { e: `${a ** p} = ${a}${sup(p)} → x${sg(b)} = ${p} → x = ${p - b}` });
      },
      () => {
        const a = R.pick([2, 3, 5]);
        const k = R.int(1, { 2: 6, 3: 4, 5: 3 }[a]);
        return IN(`Resuelve: (1/${a})${sup('x')} = ${a ** k}`, -k, { e: `(1/${a})ˣ = ${a}${sup('−x')} = ${a}${sup(k)} → x = −${k}` });
      },
      () => {
        const base = R.pick([2, 3]);
        const i = R.int(1, base === 2 ? 3 : 2);
        let j = R.nz(-3, base === 2 ? 6 : 4);
        if (j === i) j = i + 1;
        const A = base ** i;
        const B = j > 0 ? `${base ** j}` : `1/${base ** -j}`;
        return IN(`Resuelve: ${A}${sup('x')} = ${B}`, [frac(j, i)], { num: true, show: frac(j, i).replace('-', '−'), hint: 'Puede ser fracción: 3/2',
          e: `${base}${sup(i + 'x')} = ${base}${sup(j)} → ${i}x = ${j} → x = ${frac(j, i).replace('-', '−')}` });
      },
      () => {
        const a = R.pick([2, 3, 0.5]);
        const k = R.int(-2, 3);
        const op = R.pick(['>', '<']);
        const val = k === 0 ? '1' : a === 0.5 ? (k >= 0 ? `1/${2 ** k}` : `${2 ** -k}`) : (k >= 0 ? `${a ** k}` : `1/${a ** -k}`);
        const inv = a < 1;
        const res = (op === '>') !== inv ? '>' : '<';
        const otra = res === '>' ? '<' : '>';
        return C(`Resuelve: ${a === 0.5 ? '0,5' : a}${sup('x')} ${op} ${val}`, [`x ${res} ${k < 0 ? '−' + -k : k}`, `x ${otra} ${k < 0 ? '−' + -k : k}`, `x ${res} ${-k < 0 ? '−' + k : -k}`, `x ${otra} ${-k < 0 ? '−' + k : -k}`].filter((v, i, arr) => arr.indexOf(v) === i),
          `${val} = ${a === 0.5 ? '0,5' : a}${sup(k)}. ${inv ? 'La base es menor que 1: el signo se invierte.' : 'La base es mayor que 1: el signo se conserva.'}`);
      },
    ],
  });

  // ---------- 4. Logaritmos ----------
  tema({
    materia: 'mat', id: 'log', titulo: 'Logaritmos', ru: 'Логарифмы', icono: 'log',
    teoria: [
      'log_a b = c  ⇔  aᶜ = b    (a > 0, a ≠ 1, b > 0)',
      'Identidad básica: a^(log_a b) = b',
      'log_a(bc) = log_a b + log_a c;   log_a(b/c) = log_a b − log_a c',
      'log_a bᵏ = k · log_a b',
      'Cambio de base: log_a b = log_c b / log_c a',
      'lg x = log₁₀ x;   ln x = log_e x',
      'Ecuación log_a f(x) = c  ⇒  f(x) = aᶜ (y comprobar f(x) > 0)',
    ],
    ej: [
      C(`${LG(6, 4)} + ${LG(6, 9)} = ?`, ['2', '13', '36', 'log₆ 13'], 'log₆(4·9) = log₆ 36 = 2.'),
      C('Dominio de y = log₃(x − 4)', ['x > 4', 'x ≥ 4', 'x > 0', 'x ≠ 4'], 'El argumento debe ser positivo: x − 4 > 0.'),
      TF('log<sub>0,5</sub> 3 < 0', true, 'La base es menor que 1 y el argumento mayor que 1, así que el logaritmo es negativo.'),
      TF('log₂ 5 + log₂ 3 = log₂ 8', false, 'La suma de logaritmos es el logaritmo del PRODUCTO: log₂ 15.'),
      C('log₂ 7 · log₇ 8 = ?', ['3', '8', '1', '56'], 'Cambio de base: log₂ 7 · log₇ 8 = log₂ 8 = 3.'),
      IN('Calcula log₂ 32', 5),
      IN('Calcula log₃ (1/9)', -2, { e: '3⁻² = 1/9' }),
      IN('Calcula log<sub>1/2</sub> 8', -3, { e: '(1/2)⁻³ = 8' }),
      IN(`Calcula 5${sup('log₅ 7')}`, 7, { e: 'Identidad logarítmica básica' }),
      IN('Calcula lg 0,001', -3, { e: '10⁻³ = 0,001' }),
      IN('Calcula log₂ 40 − log₂ 5', 3, { e: 'log₂(40/5) = log₂ 8 = 3' }),
      IN('Resuelve: log₂(x − 3) = 4', 19, { e: 'x − 3 = 2⁴ = 16 → x = 19' }),
      IN('Resuelve: log₃ x + log₃(x − 8) = 2', 9, { e: 'x(x − 8) = 9 → x² − 8x − 9 = 0 → x = 9 o −1. −1 no está en el dominio.' }),
      IN('Calcula log₃ 54 − log₃ 2', 3, { e: 'log₃ 27 = 3' }),
      IN('Calcula 2·log₅ 10 − log₅ 4', 2, { e: 'log₅ 100 − log₅ 4 = log₅ 25 = 2' }),
      IN(`Calcula 10${sup('2 lg 3')}`, 9, { e: '10^(lg 9) = 9' }),
      PR('Une cada logaritmo con su valor', [['log₂ 8', '3'], ['lg 100', '2'], ['log₅ 1', '0'], ['log₃ 81', '4']]),
    ],
    gen: [
      () => {
        const a = R.pick([2, 3, 4, 5, 10]);
        const lim = { 2: [-4, 7], 3: [-3, 5], 4: [-2, 4], 5: [-2, 4], 10: [-3, 4] }[a];
        const k = R.int(lim[0], lim[1]);
        const arg = k >= 0 ? `${a ** k}` : `(1/${a ** -k})`;
        if (Math.random() < 0.25 && a !== 10) {
          return IN(`Calcula log<sub>1/${a}</sub> ${arg}`, -k, { e: `(1/${a})${sup(-k < 0 ? '−' + k : -k)} = ${arg.replace(/[()]/g, '')}` });
        }
        return IN(`Calcula ${LG(a, arg)}`, k, { e: `${a}${sup(k < 0 ? '−' + -k : k)} = ${arg.replace(/[()]/g, '')}` });
      },
      () => {
        const a = R.int(2, 5); let b = R.int(2, 9); if (b === a) b++;
        const v = R.int(0, 2);
        if (v === 0) return IN(`Calcula ${a}${sup(`log<sub>${a}</sub> ${b}`)}`, b, { e: 'a^(log_a b) = b' });
        if (v === 1) return IN(`Calcula ${a}${sup(`2 log<sub>${a}</sub> ${b}`)}`, b * b, { e: `${a}^(log_${a} ${b}²) = ${b}² = ${b * b}` });
        return IN(`Calcula ${a * a}${sup(`log<sub>${a}</sub> ${b}`)}`, b * b, { e: `${a * a} = ${a}², así que (${a}^(log_${a} ${b}))² = ${b}² = ${b * b}` });
      },
      () => {
        const a = R.pick([2, 3, 5]);
        const k = R.int(1, { 2: 4, 3: 3, 5: 2 }[a]);
        const c = R.pick([3, 5, 6, 7, 11].filter(x => x !== a && x % a !== 0));
        return IN(`Calcula ${LG(a, c * a ** k)} − ${LG(a, c)}`, k, { e: `${LG(a, `(${c * a ** k}/${c})`)} = ${LG(a, a ** k)} = ${k}` });
      },
      () => {
        const [p, q] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [2, 7]]);
        const a = p * q, k = R.int(1, 3);
        return IN(`Calcula ${LG(a, p ** k)} + ${LG(a, q ** k)}`, k, { e: `${LG(a, `(${p ** k}·${q ** k})`)} = ${LG(a, a ** k)} = ${k}` });
      },
      () => {
        const a = R.pick([2, 3, 5]);
        const k = R.int(0, { 2: 5, 3: 3, 5: 2 }[a]);
        const b = R.int(-6, 6);
        return IN(`Resuelve: log<sub>${a}</sub>(x${b === 0 ? '' : sg(b)}) = ${k}`, a ** k - b, { e: `x${b === 0 ? '' : sg(b)} = ${a}${sup(k)} = ${a ** k} → x = ${a ** k - b}` });
      },
      () => {
        const a = R.pick([2, 3]), k = R.int(2, 4), m = R.int(2, 3);
        // log_a x = k·log_a m  → x = m^k
        return IN(`Resuelve: log<sub>${a}</sub> x = ${k}·log<sub>${a}</sub> ${m}`, m ** k, { e: `log_${a} x = log_${a} ${m}${sup(k)} → x = ${m ** k}` });
      },
    ],
  });

  // ---------- 5. Trigonometría ----------
  const TRIG = [
    // grados, mostrar rad, expr rad, sin, cos, tg
    [0, '0', '0', '0', '1', '0'],
    [30, 'π/6', 'pi/6', '1/2', 'sqrt(3)/2', 'sqrt(3)/3'],
    [45, 'π/4', 'pi/4', 'sqrt(2)/2', 'sqrt(2)/2', '1'],
    [60, 'π/3', 'pi/3', 'sqrt(3)/2', '1/2', 'sqrt(3)'],
    [90, 'π/2', 'pi/2', '1', '0', null],
    [120, '2π/3', '2pi/3', 'sqrt(3)/2', '-1/2', '-sqrt(3)'],
    [135, '3π/4', '3pi/4', 'sqrt(2)/2', '-sqrt(2)/2', '-1'],
    [150, '5π/6', '5pi/6', '1/2', '-sqrt(3)/2', '-sqrt(3)/3'],
    [180, 'π', 'pi', '0', '-1', '0'],
    [210, '7π/6', '7pi/6', '-1/2', '-sqrt(3)/2', 'sqrt(3)/3'],
    [225, '5π/4', '5pi/4', '-sqrt(2)/2', '-sqrt(2)/2', '1'],
    [240, '4π/3', '4pi/3', '-sqrt(3)/2', '-1/2', 'sqrt(3)'],
    [270, '3π/2', '3pi/2', '-1', '0', null],
    [300, '5π/3', '5pi/3', '-sqrt(3)/2', '1/2', '-sqrt(3)'],
    [315, '7π/4', '7pi/4', '-sqrt(2)/2', 'sqrt(2)/2', '-1'],
    [330, '11π/6', '11pi/6', '-1/2', 'sqrt(3)/2', '-sqrt(3)/3'],
    [360, '2π', '2pi', '0', '1', '0'],
  ];
  const HINT_T = 'Ej.: √3/2, −1/2, 0';

  tema({
    materia: 'mat', id: 'trig', titulo: 'Trigonometría', ru: 'Тригонометрические формулы', icono: 'sin',
    teoria: [
      '180° = π rad;   1 rad ≈ 57,3°',
      'sin²α + cos²α = 1',
      'tg α = sin α / cos α;   tg α · ctg α = 1;   1 + tg²α = 1/cos²α',
      'Signos: I (+,+), II (sin +, cos −), III (−,−), IV (sin −, cos +)',
      'Reducción: sin(π − α) = sin α;  cos(π − α) = −cos α;  sin(π/2 + α) = cos α',
      'sin 2α = 2 sin α cos α;   cos 2α = cos²α − sin²α = 1 − 2sin²α',
      'sin(α ± β) = sin α cos β ± cos α sin β;   cos(α ± β) = cos α cos β ∓ sin α sin β',
      'cos(−α) = cos α (par);  sin(−α) = −sin α (impar)',
    ],
    ej: [
      C('cos(π − α) = ?', ['−cos α', 'cos α', 'sin α', '−sin α'], 'Fórmula de reducción: en el II cuadrante el coseno es negativo.'),
      C('sin(π/2 + α) = ?', ['cos α', '−cos α', 'sin α', '−sin α'], 'Con π/2 la función cambia a la “co-función”; en el II cuadrante el seno es positivo.'),
      C('sin 2α = ?', ['2 sin α cos α', 'sin²α − cos²α', '2 sin α', 'sin α + cos α'], 'Fórmula del ángulo doble.'),
      C('Periodo principal de y = tg x', ['π', '2π', 'π/2', '4π'], 'La tangente se repite cada π.'),
      C('La función y = cos x es...', ['Par', 'Impar', 'Ni par ni impar', 'Periódica de periodo π'], 'cos(−x) = cos x.'),
      TF('tg 90° no existe', true, 'cos 90° = 0 y no se puede dividir entre 0.'),
      TF('sin 100° < 0', false, '100° está en el II cuadrante, donde el seno es positivo.'),
      IN('Calcula sin 15° · cos 15°', [0.25], { show: '1/4', e: '= ½ · sin 30° = ½ · ½ = 1/4' }),
      IN('Calcula cos²(π/8) − sin²(π/8)', ['sqrt(2)/2'], { num: true, tol: 0.005, show: '√2/2', hint: HINT_T, e: '= cos(π/4) = √2/2' }),
      IN('Calcula sin 75° cos 15° + cos 75° sin 15°', 1, { e: '= sin(75° + 15°) = sin 90° = 1' }),
      IN('Si cos α = 0,6, calcula cos 2α', [-0.28], { e: 'cos 2α = 2cos²α − 1 = 2·0,36 − 1 = −0,28' }),
      IN('Calcula sin²37° + cos²37°', 1, { e: 'Identidad fundamental' }),
      IN('Calcula 2 sin 15° cos 15°', [0.5], { show: '1/2', e: '= sin 30° = 1/2' }),
      IN('Calcula cos 105° cos 15° + sin 105° sin 15°', [0], { e: '= cos(105° − 15°) = cos 90° = 0' }),
      PR('Une el ángulo en grados con radianes', [['30°', 'π/6'], ['45°', 'π/4'], ['120°', '2π/3'], ['270°', '3π/2']]),
    ],
    gen: [
      () => {
        const r = R.pick(TRIG.slice(1));
        return IN(`Pasa ${r[0]}° a radianes`, [r[2]], { num: true, tol: 0.002, show: r[1], hint: 'Usa π: 2π/3', e: `${r[0]}° · π/180° = ${r[1]}` });
      },
      () => {
        const r = R.pick(TRIG.slice(1));
        return IN(`Pasa ${r[1]} rad a grados`, r[0], { tol: 0.01, e: `${r[1]} · 180°/π = ${r[0]}°` });
      },
      () => {
        const cand = TRIG.filter(r => r[5] !== null);
        const fn = R.pick(['sin', 'cos', 'tg']);
        const r = R.pick(fn === 'tg' ? cand : TRIG);
        const val = fn === 'sin' ? r[3] : fn === 'cos' ? r[4] : r[5];
        const ang = Math.random() < 0.5 ? `${r[0]}°` : r[1];
        return IN(`Calcula ${fn} ${ang}`, [val], { num: true, tol: 0.005, show: pretty(val), hint: HINT_T, e: `${fn} ${r[0]}° = ${pretty(val)}` });
      },
      () => {
        let ang = R.int(1, 359); if (ang % 90 === 0) ang += 7;
        const fn = R.pick(['sin', 'cos', 'tg']);
        const rad = ang * Math.PI / 180;
        const v = fn === 'sin' ? Math.sin(rad) : fn === 'cos' ? Math.cos(rad) : Math.tan(rad);
        const cuad = Math.floor(ang / 90) + 1;
        const ok = v > 0 ? 'Positivo (+)' : 'Negativo (−)';
        return C(`¿Qué signo tiene ${fn} ${ang}°?`, [ok, v > 0 ? 'Negativo (−)' : 'Positivo (+)'], `${ang}° está en el cuadrante ${['I', 'II', 'III', 'IV'][cuad - 1]}.`);
      },
      () => {
        const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const q = R.int(1, 4);
        const sS = q <= 2 ? 1 : -1, sC = (q === 1 || q === 4) ? 1 : -1;
        const sin = [sS * a, c], cos = [sC * b, c];
        const INT = ['(0; π/2)', '(π/2; π)', '(π; 3π/2)', '(3π/2; 2π)'][q - 1];
        const dadoSin = Math.random() < 0.5;
        const dado = dadoSin ? `sin α = ${frac(sin[0], c).replace('-', '−')}` : `cos α = ${frac(cos[0], c).replace('-', '−')}`;
        const pide = R.pick(dadoSin ? ['cos α', 'tg α', 'sin 2α'] : ['sin α', 'tg α', 'sin 2α']);
        let ans;
        if (pide === 'cos α') ans = frac(cos[0], c);
        else if (pide === 'sin α') ans = frac(sin[0], c);
        else if (pide === 'tg α') ans = frac(sin[0], cos[0]);
        else ans = frac(2 * sin[0] * cos[0], c * c);
        return IN(`${dado}, α ∈ ${INT}. Calcula ${pide}`, [ans], { num: true, show: ans.replace('-', '−'), hint: 'Fracción: −4/5',
          e: `Por sin²α + cos²α = 1: sin α = ${frac(sin[0], c).replace('-', '−')}, cos α = ${frac(cos[0], c).replace('-', '−')} (signos según el cuadrante). ${pide} = ${ans.replace('-', '−')}` });
      },
    ],
  });

  // ---------- 6. Ecuaciones trigonométricas ----------
  const ASIN = [['−1', '-pi/2'], ['−√3/2', '-pi/3'], ['−√2/2', '-pi/4'], ['−1/2', '-pi/6'], ['0', '0'], ['1/2', 'pi/6'], ['√2/2', 'pi/4'], ['√3/2', 'pi/3'], ['1', 'pi/2']];
  const ACOS = [['−1', 'pi'], ['−√3/2', '5pi/6'], ['−√2/2', '3pi/4'], ['−1/2', '2pi/3'], ['0', 'pi/2'], ['1/2', 'pi/3'], ['√2/2', 'pi/4'], ['√3/2', 'pi/6'], ['1', '0']];
  const ATG = [['−√3', '-pi/3'], ['−1', '-pi/4'], ['−√3/3', '-pi/6'], ['0', '0'], ['√3/3', 'pi/6'], ['1', 'pi/4'], ['√3', 'pi/3']];

  tema({
    materia: 'mat', id: 'trigeq', titulo: 'Ecuaciones trigonométricas', ru: 'Тригонометрические уравнения', icono: 'arc',
    teoria: [
      'arcsin a ∈ [−π/2; π/2];  arccos a ∈ [0; π];  arctg a ∈ (−π/2; π/2)',
      'sin x = a (|a| ≤ 1):  x = (−1)ⁿ arcsin a + πn',
      'cos x = a (|a| ≤ 1):  x = ± arccos a + 2πn',
      'tg x = a:  x = arctg a + πn',
      'Casos particulares: sin x = 0 → x = πn;  cos x = 0 → x = π/2 + πn;  sin x = 1 → x = π/2 + 2πn;  cos x = 1 → x = 2πn',
      'arcsin(−a) = −arcsin a;   arccos(−a) = π − arccos a',
      'n ∈ ℤ (número entero)',
    ],
    ej: [
      C('Resuelve: cos x = 1/2', ['x = ±π/3 + 2πn', 'x = π/3 + πn', 'x = (−1)ⁿ π/6 + πn', 'x = ±π/6 + 2πn']),
      C('Resuelve: sin x = 0', ['x = πn', 'x = π/2 + πn', 'x = 2πn', 'x = π/2 + 2πn']),
      C('Resuelve: tg x = 1', ['x = π/4 + πn', 'x = ±π/4 + 2πn', 'x = π/4 + 2πn', 'x = (−1)ⁿ π/4 + πn']),
      C('Resuelve: sin x = 2', ['No tiene soluciones', 'x = arcsin 2 + 2πn', 'x = π/2 + 2πn', 'x = 2 + 2πn'], '|sin x| ≤ 1 siempre.'),
      C('Resuelve: cos x = −1', ['x = π + 2πn', 'x = πn', 'x = −π/2 + 2πn', 'x = π + πn']),
      C('Resuelve: sin x = 1', ['x = π/2 + 2πn', 'x = π/2 + πn', 'x = πn', 'x = 2πn']),
      C('Resuelve: cos x = 0', ['x = π/2 + πn', 'x = π/2 + 2πn', 'x = πn', 'x = 2πn']),
      C('En 2sin²x − sin x − 1 = 0 se pone t = sin x. ¿Qué valores de t salen?', ['1 y −1/2', '−1 y 1/2', '2 y −1', '1 y 1/2'], '2t² − t − 1 = 0 → t = (1 ± 3)/4.'),
      TF('arccos(−1/2) = −π/3', false, 'arccos(−1/2) = π − π/3 = 2π/3 (el arccos nunca es negativo).'),
      TF('La ecuación cos x = 1,5 no tiene soluciones', true, '|cos x| ≤ 1.'),
      IN('¿Cuántas raíces tiene sin x = 1/2 en [0; 2π]?', 2, { e: 'x = π/6 y x = 5π/6' }),
      IN('Menor raíz positiva de cos x = 0, en grados', 90),
      IN('Calcula arcsin 1 + arccos 1 (en radianes)', ['pi/2'], { num: true, tol: 0.002, show: 'π/2', hint: 'Usa π', e: 'π/2 + 0 = π/2' }),
      IN('Suma de las raíces de sin x = 0 en [0; 2π] (en radianes)', ['3pi'], { num: true, tol: 0.002, show: '3π', hint: 'Usa π', e: '0 + π + 2π = 3π' }),
      IN('Menor raíz positiva de tg x = √3, en grados', 60),
      IN('¿Cuántas raíces tiene cos x = 1 en [0; 4π]?', 3, { e: 'x = 0, 2π, 4π' }),
    ],
    gen: [
      () => {
        const [v, r] = R.pick(ASIN);
        return IN(`Calcula arcsin(${v})`, [r], { num: true, tol: 0.002, show: pretty(r), hint: 'En radianes: −π/6', e: `arcsin(${v}) = ${pretty(r)}, porque está en [−π/2; π/2]` });
      },
      () => {
        const [v, r] = R.pick(ACOS);
        return IN(`Calcula arccos(${v})`, [r], { num: true, tol: 0.002, show: pretty(r), hint: 'En radianes: 2π/3', e: `arccos(${v}) = ${pretty(r)}, porque está en [0; π]` });
      },
      () => {
        const [v, r] = R.pick(ATG);
        return IN(`Calcula arctg(${v})`, [r], { num: true, tol: 0.002, show: pretty(r), hint: 'En radianes: π/3', e: `arctg(${v}) = ${pretty(r)}` });
      },
      () => {
        const ok = ACOS.filter(x => !['−1', '0', '1'].includes(x[0]));
        const [v, r] = R.pick(ok);
        const otro = R.pick(ok.filter(x => x[1] !== r))[1];
        const p = pretty(r);
        return C(`Resuelve: cos x = ${v}`, [`x = ±${p} + 2πn`, `x = ${p} + πn`, `x = ±${pretty(otro)} + 2πn`, `x = (−1)ⁿ ${p} + πn`], `x = ± arccos(${v}) + 2πn, y arccos(${v}) = ${p}.`);
      },
    ],
  });

  // ---------- 7. Derivadas ----------
  function poly(terms, v = 'x') {
    let s = '';
    terms.forEach(([c, p], i) => {
      if (c === 0) return;
      const abs = Math.abs(c);
      const sign = c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '');
      const cs = p === 0 ? String(abs) : (abs === 1 ? '' : String(abs));
      const xs = p === 0 ? '' : p === 1 ? v : `${v}${sup(p)}`;
      s += sign + cs + xs;
    });
    return s || '0';
  }
  tema({
    materia: 'mat', id: 'deriv', titulo: 'Derivadas', ru: 'Производная', icono: 'f′',
    teoria: [
      '(xⁿ)′ = n·xⁿ⁻¹;   (C)′ = 0;   (kx + b)′ = k',
      '(sin x)′ = cos x;   (cos x)′ = −sin x',
      '(√x)′ = 1/(2√x);   (1/x)′ = −1/x²',
      '(u + v)′ = u′ + v′;   (uv)′ = u′v + uv′;   (u/v)′ = (u′v − uv′)/v²',
      'f′(x₀) = tg α = pendiente de la tangente',
      'Tangente: y = f(x₀) + f′(x₀)(x − x₀)',
      'Velocidad v(t) = s′(t);  f′ > 0 → crece, f′ < 0 → decrece',
      '(En algunos programas este tema se ve al final de 10.º o en 11.º)',
    ],
    ej: [
      C('(sin x)′ = ?', ['cos x', '−cos x', 'sin x', '−sin x']),
      C('(cos x)′ = ?', ['−sin x', 'sin x', 'cos x', '−cos x']),
      C('(x³)′ = ?', ['3x²', 'x²', '3x³', 'x⁴/4']),
      C('(1/x)′ = ?', ['−1/x²', '1/x²', '−1/x', 'ln x']),
      C('(√x)′ = ?', ['1/(2√x)', '2√x', '√x/2', '1/√x']),
      C('El valor f′(x₀) es igual a...', ['la pendiente de la tangente en x₀', 'el valor de la función en x₀', 'el área bajo la curva', 'la ordenada en el origen']),
      TF('Si f′(x) > 0 en un intervalo, f es creciente en él', true),
      TF('(uv)′ = u′v′', false, 'Regla del producto: (uv)′ = u′v + uv′.'),
      IN('Pendiente de la tangente a y = x² en x₀ = 3', 6, { e: 'y′ = 2x → 2·3 = 6' }),
      IN('f(x) = x · sin x. Calcula f′(0)', 0, { e: 'f′ = sin x + x cos x → 0 + 0 = 0' }),
      IN('f(x) = x³ − 3x. ¿En qué x > 0 se anula f′(x)?', 1, { e: '3x² − 3 = 0 → x = ±1' }),
      IN('s(t) = t³ (m). Velocidad en t = 2 s (m/s)', 12, { e: 'v = 3t² = 12' }),
      IN('f(x) = 2 sin x + 3x. Calcula f′(0)', 5, { e: '2 cos 0 + 3 = 5' }),
      IN('f(x) = (x² + 1)·x. Calcula f′(1)', 4, { e: 'f = x³ + x → f′ = 3x² + 1 = 4' }),
    ],
    gen: [
      () => {
        const a = R.nz(-3, 4), n = R.int(2, 4), b = R.int(-5, 5), c = R.int(-9, 9), x0 = R.int(-2, 3);
        const f = poly([[a, n], [b, 1], [c, 0]]);
        const d = poly([[a * n, n - 1], [b, 0]]);
        const ans = a * n * x0 ** (n - 1) + b;
        return IN(`f(x) = ${f}. Calcula f′(${x0 < 0 ? '−' + -x0 : x0})`, ans, { e: `f′(x) = ${d} → f′(${x0}) = ${ans}` });
      },
      () => {
        const a = R.int(1, 5), b = R.int(-6, 8), c = R.int(0, 10), t0 = R.int(1, 6);
        return IN(`Un punto se mueve según s(t) = ${poly([[a, 2], [b, 1], [c, 0]], 't')} (m). Velocidad en t = ${t0} s (m/s)`, 2 * a * t0 + b,
          { e: `v(t) = s′(t) = ${poly([[2 * a, 1], [b, 0]], 't')} → v(${t0}) = ${2 * a * t0 + b}` });
      },
      () => {
        const x0 = R.int(-5, 5), b = -2 * x0, c = R.int(-5, 5);
        return IN(`f(x) = ${poly([[1, 2], [b, 1], [c, 0]])}. ¿En qué punto f′(x) = 0?`, x0, { e: `f′(x) = 2x${b === 0 ? '' : sg(b)} = 0 → x = ${x0}` });
      },
      () => {
        const k = R.nz(-4, 5), x0 = R.int(-3, 3), a = R.nz(-2, 3);
        // pendiente de y = a·x² + k·x en x0
        const ans = 2 * a * x0 + k;
        return IN(`Pendiente (coeficiente angular) de la tangente a y = ${poly([[a, 2], [k, 1]])} en x₀ = ${x0 < 0 ? '−' + -x0 : x0}`, ans, { e: `y′ = ${poly([[2 * a, 1], [k, 0]])} → ${ans}` });
      },
    ],
  });

  // ---------- 8. Estereometría ----------
  tema({
    materia: 'mat', id: 'estereo', titulo: 'Rectas y planos en el espacio', ru: 'Параллельность и перпендикулярность', icono: '◇',
    teoria: [
      'Por tres puntos no alineados pasa un único plano',
      'Rectas que se cruzan (скрещивающиеся): no se cortan y no son paralelas',
      'Recta ⟂ plano si es ⟂ a dos rectas del plano que se cortan',
      'Teorema de las tres perpendiculares: una recta del plano ⟂ a la proyección de la oblicua es ⟂ a la oblicua (y al revés)',
      'Oblicua² = perpendicular² + proyección²',
      'Diagonal del cubo: a√3;  de la cara: a√2;  del ortoedro: √(a² + b² + c²)',
    ],
    ej: [
      TF('Por tres puntos no alineados pasa un único plano', true, 'Es un axioma de la estereometría.'),
      TF('Dos rectas que no se cortan son siempre paralelas', false, 'En el espacio pueden cruzarse (скрещивающиеся).'),
      C('Rectas que no se cortan y no están en un mismo plano se llaman...', ['Que se cruzan (скрещивающиеся)', 'Paralelas', 'Perpendiculares', 'Secantes']),
      TF('Si una recta es perpendicular a dos rectas del plano que se cortan, es perpendicular al plano', true, 'Criterio de perpendicularidad recta–plano.'),
      C('Teorema de las tres perpendiculares: si una recta del plano es ⟂ a la proyección de una oblicua, entonces es ⟂ a...', ['la propia oblicua', 'la perpendicular', 'el plano', 'ninguna recta']),
      TF('Dos planos perpendiculares a una misma recta son paralelos', true),
      TF('Dos rectas perpendiculares a un mismo plano son paralelas', true),
      TF('Si una recta es paralela a un plano, es paralela a cualquier recta de ese plano', false, 'Puede cruzarse con muchas rectas del plano.'),
      C('Por un punto exterior a una recta, ¿cuántas rectas paralelas a ella se pueden trazar?', ['Exactamente una', 'Ninguna', 'Dos', 'Infinitas']),
      C('Si dos planos paralelos son cortados por un tercero, las rectas de intersección son...', ['Paralelas', 'Perpendiculares', 'Que se cruzan', 'Coincidentes']),
      IN('Arista del cubo = 4. ¿Cuántas aristas son paralelas a una arista dada (sin contarla)?', 3),
      IN('¿Cuántas aristas del cubo se cruzan (скрещиваются) con una arista dada?', 4),
      PR('Une cada término con su nombre en ruso', [['Plano', 'плоскость'], ['Oblicua', 'наклонная'], ['Proyección', 'проекция'], ['Ángulo diedro', 'двугранный угол']]),
    ],
    gen: [
      () => {
        const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
        const v = R.int(0, 2);
        if (v === 0) return IN(`Desde el punto A al plano se trazan la perpendicular AH = ${a} y la oblicua AB. La proyección HB = ${b}. Halla AB`, c, { e: `AB = √(${a}² + ${b}²) = ${c}` });
        if (v === 1) return IN(`La oblicua AB = ${c} y la perpendicular AH = ${a}. Halla la proyección HB`, b, { e: `HB = √(${c}² − ${a}²) = ${b}` });
        return IN(`La oblicua AB = ${c} y su proyección HB = ${b}. Halla la distancia del punto A al plano`, a, { e: `AH = √(${c}² − ${b}²) = ${a}` });
      },
      () => {
        const L = 2 * R.int(2, 15);
        if (Math.random() < 0.5) return IN(`Una oblicua de longitud ${L} forma un ángulo de 30° con el plano. Halla la distancia del punto al plano`, L / 2, { e: `d = ${L} · sin 30° = ${L / 2}` });
        return IN(`Una oblicua forma 45° con el plano y su proyección mide ${L / 2}. Halla la distancia del punto al plano`, L / 2, { e: 'Con 45° el triángulo es isósceles: distancia = proyección.' });
      },
      () => {
        const a = R.int(2, 9);
        if (Math.random() < 0.5) return IN(`Arista del cubo = ${a}. Halla la diagonal del cubo`, [`${a}*sqrt(3)`], { num: true, tol: 0.01, show: `${a}√3`, hint: 'Ej.: 5√3', e: `d = a√3 = ${a}√3` });
        return IN(`Arista del cubo = ${a}. Halla la diagonal de una cara`, [`${a}*sqrt(2)`], { num: true, tol: 0.01, show: `${a}√2`, hint: 'Ej.: 5√2', e: `d = a√2 = ${a}√2` });
      },
      () => {
        const [a, b, c, d] = R.pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15]]);
        const k = R.int(1, 2);
        return IN(`Las aristas de un ortoedro son ${a * k}, ${b * k} y ${c * k}. Halla su diagonal`, d * k, { e: `√(${a * k}² + ${b * k}² + ${c * k}²) = ${d * k}` });
      },
    ],
  });

  // ---------- 9. Poliedros ----------
  tema({
    materia: 'mat', id: 'poliedros', titulo: 'Poliedros', ru: 'Многогранники', icono: '⬡',
    teoria: [
      'Prisma de base n-gonal: caras n + 2, aristas 3n, vértices 2n',
      'Pirámide de base n-gonal: caras n + 1, aristas 2n, vértices n + 1',
      'Fórmula de Euler: V − A + C = 2  (В − Р + Г = 2)',
      'Área lateral del prisma recto: S = P_base · h',
      'Área lateral de la pirámide regular: S = ½ · P_base · apotema',
      'Área total = área lateral + área de las bases',
    ],
    ej: [
      TF('Todo paralelepípedo recto es rectangular', false, 'Su base puede ser un paralelogramo no rectangular.'),
      C('¿Cuántas diagonales (interiores) tiene un cubo?', ['4', '6', '8', '12']),
      C('Un tetraedro regular tiene...', ['4 caras triangulares', '4 caras cuadradas', '6 caras triangulares', '8 caras triangulares']),
      C('Altura de una cara lateral de una pirámide regular:', ['Apotema (апофема)', 'Altura de la pirámide', 'Arista lateral', 'Mediana']),
      TF('Todas las caras laterales de un prisma recto son rectángulos', true),
      IN('Pirámide regular cuadrangular: lado de la base 6, apotema 5. Área lateral', 60, { e: '½ · 24 · 5 = 60' }),
      IN('Pirámide regular cuadrangular: lado de la base 6, altura 4. Halla la apotema', 5, { e: '√(4² + 3²) = 5' }),
      IN('Área total del cubo con arista 3', 54, { e: '6 · 3² = 54' }),
      PR('Une cada poliedro regular con su número de caras', [['Tetraedro', '4'], ['Cubo', '6'], ['Octaedro', '8'], ['Dodecaedro', '12'], ['Icosaedro', '20']]),
    ],
    gen: [
      () => {
        const n = R.int(3, 12); const tipo = R.pick(['prisma', 'pirámide']); const q = R.pick(['caras', 'aristas', 'vértices']);
        const v = tipo === 'prisma' ? { caras: n + 2, aristas: 3 * n, 'vértices': 2 * n } : { caras: n + 1, aristas: 2 * n, 'vértices': n + 1 };
        return IN(`¿${q === 'vértices' ? 'Cuántos' : 'Cuántas'} ${q} tiene ${tipo === 'prisma' ? 'un prisma' : 'una pirámide'} de base ${n}-gonal?`, v[q],
          { e: tipo === 'prisma' ? `Prisma: caras n+2, aristas 3n, vértices 2n (n = ${n})` : `Pirámide: caras n+1, aristas 2n, vértices n+1 (n = ${n})` });
      },
      () => {
        const n = R.pick([3, 4, 6]), a = R.int(2, 10), h = R.int(2, 12);
        return IN(`Prisma regular ${n === 3 ? 'triangular' : n === 4 ? 'cuadrangular' : 'hexagonal'} recto: lado de la base ${a}, altura ${h}. Área lateral`, n * a * h, { e: `S = P·h = ${n}·${a}·${h} = ${n * a * h}` });
      },
      () => {
        const n = R.pick([3, 4, 6]), a = R.int(2, 10), ap = R.int(2, 12);
        return IN(`Pirámide regular ${n === 3 ? 'triangular' : n === 4 ? 'cuadrangular' : 'hexagonal'}: lado de la base ${a}, apotema ${ap}. Área lateral`, n * a * ap / 2, { e: `S = ½·P·apotema = ½·${n * a}·${ap} = ${num(n * a * ap / 2)}` });
      },
      () => {
        const V = R.int(4, 20), C_ = R.int(4, 20);
        return IN(`Un poliedro tiene ${V} vértices y ${C_} caras. ¿Cuántas aristas tiene? (Euler)`, V + C_ - 2, { e: `A = V + C − 2 = ${V + C_ - 2}` });
      },
      () => {
        const a = R.int(2, 8), b = R.int(2, 8), c = R.int(2, 8);
        return IN(`Ortoedro de aristas ${a}, ${b} y ${c}. Área total`, 2 * (a * b + b * c + a * c), { e: `2(ab + bc + ac) = 2(${a * b} + ${b * c} + ${a * c}) = ${2 * (a * b + b * c + a * c)}` });
      },
    ],
  });
})();
