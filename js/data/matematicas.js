'use strict';
// ===== MATEMÁTICA · 10 класс (Алгебра и начала анализа + Геометрия) =====
// Textos: L('español rioplatense', 'русский'). Fórmulas sin palabras van como string simple.
(function () {
  const sup = s => `<sup>${s}</sup>`;
  const rt = (n, x) => (n === 2 ? `√${x}` : `<sup>${n}</sup>√${x}`);
  const LG = (a, x) => (a === 10 ? `lg ${x}` : `log<sub>${a}</sub> ${x}`);
  const neg = x => (x < 0 ? '−' + -x : String(x));
  const fr = (n, d) => frac(n, d).replace('-', '−');
  const SOLO_EXP = L('<br><small>Escribí solo el exponente</small>', '<br><small>Впишите только показатель</small>');
  const cat = (a, b) => L(tx(a, 'es') + tx(b, 'es'), tx(a, 'ru') + tx(b, 'ru'));
  const CALC = x => L(`Calculá ${x}`, `Вычислите ${x}`);
  const RES = x => L(`Resolvé: ${x}`, `Решите: ${x}`);

  // ---------- 1. Raíces y potencias ----------
  tema({
    materia: 'mat', id: 'raices', titulo: L('Raíces y potencias', 'Корень n-й степени. Степени'), icono: '√',
    teoria: [
      L('ⁿ√(aⁿ) = a si a ≥ 0; si n es par, ⁿ√(aⁿ) = |a|', 'ⁿ√(aⁿ) = a при a ≥ 0; при чётном n ⁿ√(aⁿ) = |a|'),
      L('La raíz de índice impar de un negativo existe: ∛(−8) = −2', 'Корень нечётной степени из отрицательного числа существует: ∛(−8) = −2'),
      'a^(m/n) = ⁿ√(aᵐ)   (a > 0)',
      'aᵐ · aⁿ = aᵐ⁺ⁿ;   aᵐ : aⁿ = aᵐ⁻ⁿ;   (aᵐ)ⁿ = aᵐⁿ',
      'a⁻ⁿ = 1/aⁿ;   a⁰ = 1',
      'ⁿ√a · ⁿ√b = ⁿ√(ab)',
    ],
    ej: [
      C(`${rt(3, '(−27)')} = ?`, ['−3', '3', '9', L('No existe', 'Не существует')], L('El índice es impar: (−3)³ = −27.', 'Степень нечётная: (−3)³ = −27.')),
      C(`${rt(4, '(−16)')} = ?`, [L('No existe en ℝ', 'Не существует в ℝ'), '−2', '2', '±2'], L('Una raíz de índice par de un número negativo no existe en ℝ.', 'Корень чётной степени из отрицательного числа в ℝ не существует.')),
      TF(L('√(a²) = a para cualquier número real a', '√(a²) = a для любого действительного a'), false, L('√(a²) = |a|. Por ejemplo, √((−3)²) = 3, no −3.', '√(a²) = |a|. Например, √((−3)²) = 3, а не −3.')),
      C(`16${sup('3/4')} = ?`, ['8', '12', '4', '64'], '16^(3/4) = (⁴√16)³ = 2³ = 8'),
      C(`a${sup('1/2')} · a${sup('1/3')} = ?`, [`a${sup('5/6')}`, `a${sup('1/6')}`, `a${sup('2/5')}`, `a${sup('1/5')}`], L('Se suman los exponentes: 1/2 + 1/3 = 5/6.', 'Показатели складываются: 1/2 + 1/3 = 5/6.')),
      TF(`${rt(5, '(−32)')} = −2`, true, '(−2)⁵ = −32'),
      C(`(a${sup('2/3')})${sup('3')} = ?`, ['a²', `a${sup('5/3')}`, `a${sup('2/9')}`, 'a'], L('Se multiplican los exponentes: 2/3 · 3 = 2.', 'Показатели перемножаются: 2/3 · 3 = 2.')),
      IN(CALC(`27${sup('2/3')}`), 9, { e: '(∛27)² = 3² = 9' }),
      IN(CALC(`(1/8)${sup('−1/3')}`), 2, { e: '(1/8)^(−1/3) = 8^(1/3) = 2' }),
      IN(CALC('√12 · √3'), 6, { e: '√(12·3) = √36 = 6' }),
      IN(CALC(`${rt(3, '2')} · ${rt(3, '32')}`), 4, { e: '∛(2·32) = ∛64 = 4' }),
      IN(CALC('(√5 − 1)(√5 + 1)'), 4, { e: L('Diferencia de cuadrados: 5 − 1 = 4', 'Разность квадратов: 5 − 1 = 4') }),
      IN(CALC(`0,25${sup('−1/2')}`), 2, { e: '0,25 = 1/4;  (1/4)^(−1/2) = 4^(1/2) = 2' }),
      IN(CALC(`32${sup('0,4')}`), 4, { e: '0,4 = 2/5;  (⁵√32)² = 2² = 4' }),
      PR(L('Uní cada expresión con su valor', 'Соедините выражение с его значением'), [[`8${sup('1/3')}`, '2'], [`81${sup('1/4')}`, '3'], [`625${sup('1/4')}`, '5'], [`1000${sup('1/3')}`, '10']]),
    ],
    gen: [
      () => {
        const n = R.pick([2, 3, 4, 5]);
        const b = R.int(2, { 2: 15, 3: 6, 4: 4, 5: 3 }[n]);
        return IN(CALC(rt(n, b ** n)), b, { e: `${b}${sup(n)} = ${b ** n}` });
      },
      () => {
        const n = R.pick([2, 3]);
        const b = R.int(2, n === 2 ? 6 : 4);
        const m = n === 2 ? R.pick([1, 3]) : R.pick([1, 2]);
        const base = b ** n, v = b ** m;
        if (Math.random() < 0.35) {
          return IN(CALC(`${base}${sup(`−${m}/${n}`)}`), [1 / v], { show: `1/${v}`, hint: L('Podés escribir una fracción: 1/8', 'Можно дробью: 1/8'),
            e: `${base}^(−${m}/${n}) = 1 / (${rt(n, base)})${sup(m)} = 1/${v}` });
        }
        return IN(CALC(`${base}${sup(`${m}/${n}`)}`), v, { e: `(${rt(n, base)})${sup(m)} = ${b}${sup(m)} = ${v}` });
      },
      () => {
        const p = R.nz(-4, 7), q = R.nz(-4, 7), r = R.nz(-4, 7);
        const f = x => sup(neg(x));
        return IN(cat(L(`Simplificá: a${f(p)} · a${f(q)} : a${f(r)} = a<sup>?</sup>`, `Упростите: a${f(p)} · a${f(q)} : a${f(r)} = a<sup>?</sup>`), SOLO_EXP), p + q - r,
          { e: `${neg(p)} + (${neg(q)}) − (${neg(r)}) = ${neg(p + q - r)}` });
      },
      () => {
        const p = R.nz(-4, 5), q = R.nz(-3, 4);
        const f = x => sup(neg(x));
        return IN(cat(L(`Simplificá: (a${f(p)})${f(q)} = a<sup>?</sup>`, `Упростите: (a${f(p)})${f(q)} = a<sup>?</sup>`), SOLO_EXP), p * q,
          { e: `${neg(p)} · (${neg(q)}) = ${neg(p * q)}` });
      },
      () => {
        const b = R.int(2, 5), k = R.int(1, b === 2 ? 5 : 3);
        return IN(CALC(`${b}${sup('−' + k)}`), [1 / b ** k], { show: `1/${b ** k}`, hint: L('Fracción: 1/25', 'Дробью: 1/25'), e: `${b}^(−${k}) = 1/${b}${sup(k)} = 1/${b ** k}` });
      },
    ],
  });

  // ---------- 2. Ecuaciones irracionales ----------
  tema({
    materia: 'mat', id: 'irr', titulo: L('Ecuaciones irracionales', 'Иррациональные уравнения'), icono: '√x',
    teoria: [
      L('√f(x) = g(x)  ⇒  f(x) = g(x)²  con la condición g(x) ≥ 0', '√f(x) = g(x)  ⇒  f(x) = g(x)²  при условии g(x) ≥ 0'),
      L('Al elevar al cuadrado pueden aparecer raíces extrañas: ¡verificá siempre!', 'При возведении в квадрат могут появиться посторонние корни: всегда делайте проверку!'),
      L('√f(x) = a con a < 0 no tiene soluciones', '√f(x) = a при a < 0 не имеет решений'),
      L('∛f(x) = a  ⇒  f(x) = a³ (no hace falta condición)', '∛f(x) = a  ⇒  f(x) = a³ (без условий)'),
    ],
    ej: [
      C(RES('√(x + 2) = −3'), [L('No tiene soluciones', 'Нет решений'), 'x = 7', 'x = 11', 'x = −11'], L('Una raíz cuadrada nunca es negativa.', 'Арифметический корень не бывает отрицательным.')),
      C(RES('√x = x − 2'), ['x = 4', 'x = 1', L('x = 1 y x = 4', 'x = 1 и x = 4'), L('No tiene soluciones', 'Нет решений')],
        L('x = (x−2)² → x² − 5x + 4 = 0 → x = 1 o 4. Verificando: x = 1 da 1 = −1 (falso). Solo x = 4.', 'x = (x−2)² → x² − 5x + 4 = 0 → x = 1 или 4. Проверка: x = 1 даёт 1 = −1 (неверно). Ответ: 4.')),
      TF(L('Al elevar al cuadrado ambos miembros pueden aparecer raíces extrañas', 'При возведении обеих частей в квадрат могут появиться посторонние корни'), true,
        L('Por eso hay que verificar las raíces o exigir g(x) ≥ 0.', 'Поэтому нужна проверка или условие g(x) ≥ 0.')),
      C(L('Dominio de √(6 − 2x)', 'Область определения √(6 − 2x)'), ['x ≤ 3', 'x ≥ 3', 'x < 3', 'x ≠ 3'], '6 − 2x ≥ 0 → x ≤ 3'),
      IN(RES('√(2x − 1) = 3'), 5, { e: '2x − 1 = 9 → x = 5' }),
      IN(RES(`${rt(3, '(x − 1)')} = 2`), 9, { e: 'x − 1 = 8 → x = 9' }),
      IN(RES('√(x + 7) = x + 1'), 2, { e: L('x + 7 = x² + 2x + 1 → x² + x − 6 = 0 → x = 2 o −3. Con x = −3: √4 = −2 (falso). Respuesta: 2', 'x + 7 = x² + 2x + 1 → x² + x − 6 = 0 → x = 2 или −3. При x = −3: √4 = −2 (неверно). Ответ: 2') }),
      IN(RES('√(x + 3) = √(2x − 1)'), 4, { e: L('x + 3 = 2x − 1 → x = 4 (las dos raíces existen)', 'x + 3 = 2x − 1 → x = 4 (оба корня существуют)') }),
      IN(RES('√(3x + 1) = x − 3'), 8, { e: L('3x + 1 = x² − 6x + 9 → x² − 9x + 8 = 0 → x = 1 o 8. Con x = 1: 2 = −2 (falso). x = 8', '3x + 1 = x² − 6x + 9 → x² − 9x + 8 = 0 → x = 1 или 8. При x = 1: 2 = −2 (неверно). x = 8') }),
    ],
    gen: [
      () => {
        const x0 = R.int(0, 12), a = R.int(1, 4), c = R.int(1, 7);
        const b = c * c - a * x0;
        const lado = `${a === 1 ? '' : a}x${b === 0 ? '' : sg(b)}`;
        return IN(RES(`√(${lado}) = ${c}`), x0, { e: a === 1 ? `${lado} = ${c * c} → x = ${x0}` : `${lado} = ${c * c} → ${a}x = ${c * c - b} → x = ${x0}` });
      },
      () => {
        const c = R.int(-3, 4), b = R.int(-6, 6);
        const x = c ** 3 - b;
        return IN(RES(`${rt(3, `(x${b === 0 ? '' : sg(b)})`)} = ${neg(c)}`), x, { e: `x${b === 0 ? '' : sg(b)} = ${neg(c ** 3)} → x = ${neg(x)}` });
      },
      () => {
        const d = R.int(0, 4), r = R.int(d + 2, d + 6);
        const s = r - d; const b = s * s - r;
        const otra = 2 * d + 1 - r;
        const dsp = otra !== r;
        return IN(RES(`√(x${b === 0 ? '' : sg(b)}) = x${d === 0 ? '' : sg(-d)}`), r,
          { e: L(`x${sg(b)} = (x − ${d})² → x = ${r}${dsp ? ` o x = ${neg(otra)}; con x = ${neg(otra)} el lado derecho es ${neg(otra - d)} < 0, se descarta` : ''}.`,
            `x${sg(b)} = (x − ${d})² → x = ${r}${dsp ? ` или x = ${neg(otra)}; при x = ${neg(otra)} правая часть ${neg(otra - d)} < 0 — посторонний корень` : ''}.`) });
      },
    ],
  });

  // ---------- 3. Ecuaciones exponenciales ----------
  tema({
    materia: 'mat', id: 'expo', titulo: L('Ecuaciones exponenciales', 'Показательная функция и уравнения'), icono: 'aˣ',
    teoria: [
      L('y = aˣ, a > 0, a ≠ 1.  Dominio ℝ, imagen (0; +∞)', 'y = aˣ, a > 0, a ≠ 1.  D(y) = ℝ,  E(y) = (0; +∞)'),
      L('Si a > 1 la función crece; si 0 < a < 1, decrece', 'При a > 1 функция возрастает; при 0 < a < 1 — убывает'),
      'aᶠ⁽ˣ⁾ = aᵍ⁽ˣ⁾  ⇔  f(x) = g(x)',
      L('Inecuación aᶠ > aᵍ: si a > 1 se conserva el signo (f > g); si 0 < a < 1 se invierte (f < g)', 'Неравенство aᶠ > aᵍ: при a > 1 знак сохраняется (f > g); при 0 < a < 1 меняется (f < g)'),
      L('Cambio de variable: t = aˣ, con t > 0', 'Замена: t = aˣ, где t > 0'),
    ],
    ej: [
      C(L('Imagen (conjunto de valores) de y = 2ˣ', 'Множество значений y = 2ˣ'), ['(0; +∞)', '(−∞; +∞)', '[0; +∞)', '(1; +∞)'], L('aˣ siempre es positivo y nunca llega a 0.', 'aˣ всегда положительно и не достигает 0.')),
      C(L('¿Cuál de estas funciones es decreciente?', 'Какая из функций убывает?'), ['y = 0,5ˣ', 'y = 2ˣ', 'y = 3ˣ', 'y = (√2)ˣ'], L('La base 0,5 está entre 0 y 1.', 'Основание 0,5 лежит между 0 и 1.')),
      C(RES('(1/3)ˣ > 9'), ['x < −2', 'x > −2', 'x > 2', 'x < 2'], L('9 = (1/3)⁻². La base < 1, así que el signo se invierte: x < −2.', '9 = (1/3)⁻². Основание < 1, знак меняется: x < −2.')),
      C(RES('2ˣ ≤ 8'), ['x ≤ 3', 'x ≥ 3', 'x < 3', 'x ≤ 4'], L('Base 2 > 1: se conserva el signo.', 'Основание 2 > 1: знак сохраняется.')),
      TF('0,7⁵ < 0,7³', true, L('La base 0,7 < 1: la función decrece, a mayor exponente, menor valor.', 'Основание 0,7 < 1: функция убывает, больший показатель — меньшее значение.')),
      TF(L('La gráfica de y = aˣ siempre pasa por el punto (0; 1)', 'График y = aˣ всегда проходит через точку (0; 1)'), true, L('a⁰ = 1 para cualquier a > 0.', 'a⁰ = 1 при любом a > 0.')),
      IN(RES('9ˣ = 27'), [1.5], { show: '3/2', e: '3²ˣ = 3³ → 2x = 3 → x = 1,5' }),
      IN(RES('4ˣ − 3·2ˣ − 4 = 0'), 2, { e: L('t = 2ˣ > 0: t² − 3t − 4 = 0 → t = 4 o t = −1 (no sirve). 2ˣ = 4 → x = 2', 't = 2ˣ > 0: t² − 3t − 4 = 0 → t = 4 или t = −1 (не подходит). 2ˣ = 4 → x = 2') }),
      IN(RES('3ˣ⁺¹ + 3ˣ = 108'), 3, { e: '3ˣ(3 + 1) = 108 → 3ˣ = 27 → x = 3' }),
      IN(RES('5²ˣ⁻¹ = 125'), 2, { e: '2x − 1 = 3 → x = 2' }),
      IN(RES('2ˣ⁺² − 2ˣ = 96'), 5, { e: '2ˣ(4 − 1) = 96 → 2ˣ = 32 → x = 5' }),
      IN(L('Resolvé 9ˣ − 4·3ˣ + 3 = 0 y escribí la suma de las raíces', 'Решите 9ˣ − 4·3ˣ + 3 = 0 и запишите сумму корней'), 1, { e: L('t = 3ˣ: t² − 4t + 3 = 0 → t = 1 o 3 → x = 0 o 1. Suma = 1', 't = 3ˣ: t² − 4t + 3 = 0 → t = 1 или 3 → x = 0 или 1. Сумма = 1') }),
    ],
    gen: [
      () => {
        const a = R.pick([2, 3, 5]);
        const p = R.int(1, { 2: 7, 3: 5, 5: 4 }[a]);
        const b = R.nz(-3, 3);
        return IN(RES(`${a}${sup('x' + sg(b))} = ${a ** p}`), p - b, { e: `${a ** p} = ${a}${sup(p)} → x${sg(b)} = ${p} → x = ${neg(p - b)}` });
      },
      () => {
        const a = R.pick([2, 3, 5]);
        const k = R.int(1, { 2: 6, 3: 4, 5: 3 }[a]);
        return IN(RES(`(1/${a})${sup('x')} = ${a ** k}`), -k, { e: `(1/${a})ˣ = ${a}${sup('−x')} = ${a}${sup(k)} → x = −${k}` });
      },
      () => {
        const base = R.pick([2, 3]);
        const i = R.int(1, base === 2 ? 3 : 2);
        let j = R.nz(-3, base === 2 ? 6 : 4);
        if (j === i) j = i + 1;
        const A = base ** i;
        const B = j > 0 ? `${base ** j}` : `1/${base ** -j}`;
        return IN(RES(`${A}${sup('x')} = ${B}`), [frac(j, i)], { num: true, show: fr(j, i), hint: L('Puede ser fracción: 3/2', 'Можно дробью: 3/2'),
          e: `${base}${sup(i + 'x')} = ${base}${sup(neg(j))} → ${i}x = ${neg(j)} → x = ${fr(j, i)}` });
      },
      () => {
        const a = R.pick([2, 3, 0.5]);
        const k = R.int(-2, 3);
        const op = R.pick(['>', '<']);
        const val = k === 0 ? '1' : a === 0.5 ? (k >= 0 ? `1/${2 ** k}` : `${2 ** -k}`) : (k >= 0 ? `${a ** k}` : `1/${a ** -k}`);
        const inv = a < 1;
        const res = (op === '>') !== inv ? '>' : '<';
        const otra = res === '>' ? '<' : '>';
        const A = a === 0.5 ? '0,5' : a;
        return C(RES(`${A}${sup('x')} ${op} ${val}`), [`x ${res} ${neg(k)}`, `x ${otra} ${neg(k)}`, `x ${res} ${neg(-k)}`, `x ${otra} ${neg(-k)}`].filter((v, i, arr) => arr.indexOf(v) === i),
          inv ? L(`${val} = ${A}${sup(neg(k))}. La base es menor que 1: el signo se invierte.`, `${val} = ${A}${sup(neg(k))}. Основание меньше 1: знак меняется.`)
            : L(`${val} = ${A}${sup(neg(k))}. La base es mayor que 1: el signo se conserva.`, `${val} = ${A}${sup(neg(k))}. Основание больше 1: знак сохраняется.`));
      },
    ],
  });

  // ---------- 4. Logaritmos ----------
  tema({
    materia: 'mat', id: 'log', titulo: L('Logaritmos', 'Логарифмы'), icono: 'log',
    teoria: [
      'log_a b = c  ⇔  aᶜ = b    (a > 0, a ≠ 1, b > 0)',
      L('Identidad fundamental: a^(log_a b) = b', 'Основное логарифмическое тождество: a^(log_a b) = b'),
      'log_a(bc) = log_a b + log_a c;   log_a(b/c) = log_a b − log_a c',
      'log_a bᵏ = k · log_a b',
      L('Cambio de base: log_a b = log_c b / log_c a', 'Переход к новому основанию: log_a b = log_c b / log_c a'),
      'lg x = log₁₀ x;   ln x = log_e x',
      L('Ecuación log_a f(x) = c  ⇒  f(x) = aᶜ (y verificar f(x) > 0)', 'Уравнение log_a f(x) = c  ⇒  f(x) = aᶜ (и проверить f(x) > 0)'),
    ],
    ej: [
      C(`${LG(6, 4)} + ${LG(6, 9)} = ?`, ['2', '13', '36', 'log₆ 13'], 'log₆(4·9) = log₆ 36 = 2'),
      C(L('Dominio de y = log₃(x − 4)', 'Область определения y = log₃(x − 4)'), ['x > 4', 'x ≥ 4', 'x > 0', 'x ≠ 4'], L('El argumento tiene que ser positivo: x − 4 > 0.', 'Аргумент должен быть положительным: x − 4 > 0.')),
      TF('log<sub>0,5</sub> 3 < 0', true, L('La base es menor que 1 y el argumento mayor que 1: el logaritmo es negativo.', 'Основание меньше 1, аргумент больше 1 — логарифм отрицателен.')),
      TF('log₂ 5 + log₂ 3 = log₂ 8', false, L('La suma de logaritmos es el logaritmo del PRODUCTO: log₂ 15.', 'Сумма логарифмов — логарифм ПРОИЗВЕДЕНИЯ: log₂ 15.')),
      C('log₂ 7 · log₇ 8 = ?', ['3', '8', '1', '56'], L('Cambio de base: log₂ 7 · log₇ 8 = log₂ 8 = 3.', 'Переход к основанию: log₂ 7 · log₇ 8 = log₂ 8 = 3.')),
      IN(CALC('log₂ 32'), 5),
      IN(CALC('log₃ (1/9)'), -2, { e: '3⁻² = 1/9' }),
      IN(CALC('log<sub>1/2</sub> 8'), -3, { e: '(1/2)⁻³ = 8' }),
      IN(CALC(`5${sup('log₅ 7')}`), 7, { e: L('Identidad logarítmica fundamental', 'Основное логарифмическое тождество') }),
      IN(CALC('lg 0,001'), -3, { e: '10⁻³ = 0,001' }),
      IN(CALC('log₂ 40 − log₂ 5'), 3, { e: 'log₂(40/5) = log₂ 8 = 3' }),
      IN(RES('log₂(x − 3) = 4'), 19, { e: 'x − 3 = 2⁴ = 16 → x = 19' }),
      IN(RES('log₃ x + log₃(x − 8) = 2'), 9, { e: L('x(x − 8) = 9 → x² − 8x − 9 = 0 → x = 9 o −1. −1 no está en el dominio.', 'x(x − 8) = 9 → x² − 8x − 9 = 0 → x = 9 или −1. −1 не входит в ОДЗ.') }),
      IN(CALC('log₃ 54 − log₃ 2'), 3, { e: 'log₃ 27 = 3' }),
      IN(CALC('2·log₅ 10 − log₅ 4'), 2, { e: 'log₅ 100 − log₅ 4 = log₅ 25 = 2' }),
      IN(CALC(`10${sup('2 lg 3')}`), 9, { e: '10^(lg 9) = 9' }),
      PR(L('Uní cada logaritmo con su valor', 'Соедините логарифм с его значением'), [['log₂ 8', '3'], ['lg 100', '2'], ['log₅ 1', '0'], ['log₃ 81', '4']]),
    ],
    gen: [
      () => {
        const a = R.pick([2, 3, 4, 5, 10]);
        const lim = { 2: [-4, 7], 3: [-3, 5], 4: [-2, 4], 5: [-2, 4], 10: [-3, 4] }[a];
        const k = R.int(lim[0], lim[1]);
        const arg = k >= 0 ? `${a ** k}` : `(1/${a ** -k})`;
        const argp = arg.replace(/[()]/g, '');
        if (Math.random() < 0.25 && a !== 10) return IN(CALC(`log<sub>1/${a}</sub> ${arg}`), -k, { e: `(1/${a})${sup(neg(-k))} = ${argp}` });
        return IN(CALC(LG(a, arg)), k, { e: `${a}${sup(neg(k))} = ${argp}` });
      },
      () => {
        const a = R.int(2, 5); let b = R.int(2, 9); if (b === a) b++;
        const v = R.int(0, 2);
        if (v === 0) return IN(CALC(`${a}${sup(`log<sub>${a}</sub> ${b}`)}`), b, { e: 'a^(log_a b) = b' });
        if (v === 1) return IN(CALC(`${a}${sup(`2 log<sub>${a}</sub> ${b}`)}`), b * b, { e: `${a}^(log_${a} ${b}²) = ${b}² = ${b * b}` });
        return IN(CALC(`${a * a}${sup(`log<sub>${a}</sub> ${b}`)}`), b * b, { e: `${a * a} = ${a}² → (${a}^(log_${a} ${b}))² = ${b}² = ${b * b}` });
      },
      () => {
        const a = R.pick([2, 3, 5]);
        const k = R.int(1, { 2: 4, 3: 3, 5: 2 }[a]);
        const c = R.pick([3, 5, 6, 7, 11].filter(x => x !== a && x % a !== 0));
        return IN(CALC(`${LG(a, c * a ** k)} − ${LG(a, c)}`), k, { e: `${LG(a, `(${c * a ** k}/${c})`)} = ${LG(a, a ** k)} = ${k}` });
      },
      () => {
        const [p, q] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [2, 7]]);
        const a = p * q, k = R.int(1, 3);
        return IN(CALC(`${LG(a, p ** k)} + ${LG(a, q ** k)}`), k, { e: `${LG(a, `(${p ** k}·${q ** k})`)} = ${LG(a, a ** k)} = ${k}` });
      },
      () => {
        const a = R.pick([2, 3, 5]);
        const k = R.int(0, { 2: 5, 3: 3, 5: 2 }[a]);
        const b = R.int(-6, 6);
        return IN(RES(`log<sub>${a}</sub>(x${b === 0 ? '' : sg(b)}) = ${k}`), a ** k - b, { e: `x${b === 0 ? '' : sg(b)} = ${a}${sup(k)} = ${a ** k} → x = ${neg(a ** k - b)}` });
      },
      () => {
        const a = R.pick([2, 3]), k = R.int(2, 4), m = R.int(2, 3);
        return IN(RES(`log<sub>${a}</sub> x = ${k}·log<sub>${a}</sub> ${m}`), m ** k, { e: `log_${a} x = log_${a} ${m}${sup(k)} → x = ${m ** k}` });
      },
    ],
  });

  // ---------- 5. Trigonometría ----------
  const TRIG = [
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
  const HINT_T = L('Ej.: √3/2, −1/2, 0', 'Напр.: √3/2, −1/2, 0');
  const CUAD = ['I', 'II', 'III', 'IV'];

  tema({
    materia: 'mat', id: 'trig', titulo: L('Trigonometría', 'Тригонометрические формулы'), icono: 'sin',
    teoria: [
      '180° = π rad;   1 rad ≈ 57,3°',
      'sin²α + cos²α = 1',
      'tg α = sin α / cos α;   tg α · ctg α = 1;   1 + tg²α = 1/cos²α',
      L('Signos: I (+,+), II (sin +, cos −), III (−,−), IV (sin −, cos +)', 'Знаки: I (+,+), II (sin +, cos −), III (−,−), IV (sin −, cos +)'),
      L('Reducción: sin(π − α) = sin α;  cos(π − α) = −cos α;  sin(π/2 + α) = cos α', 'Формулы приведения: sin(π − α) = sin α;  cos(π − α) = −cos α;  sin(π/2 + α) = cos α'),
      'sin 2α = 2 sin α cos α;   cos 2α = cos²α − sin²α = 1 − 2sin²α',
      'sin(α ± β) = sin α cos β ± cos α sin β;   cos(α ± β) = cos α cos β ∓ sin α sin β',
      L('cos(−α) = cos α (par);  sin(−α) = −sin α (impar)', 'cos(−α) = cos α (чётная);  sin(−α) = −sin α (нечётная)'),
    ],
    ej: [
      C('cos(π − α) = ?', ['−cos α', 'cos α', 'sin α', '−sin α'], L('Fórmula de reducción: en el II cuadrante el coseno es negativo.', 'Формула приведения: во II четверти косинус отрицателен.')),
      C('sin(π/2 + α) = ?', ['cos α', '−cos α', 'sin α', '−sin α'], L('Con π/2 la función cambia a la “cofunción”; en el II cuadrante el seno es positivo.', 'При π/2 функция меняется на кофункцию; во II четверти синус положителен.')),
      C('sin 2α = ?', ['2 sin α cos α', 'sin²α − cos²α', '2 sin α', 'sin α + cos α'], L('Fórmula del ángulo doble.', 'Формула двойного угла.')),
      C(L('Período principal de y = tg x', 'Основной период y = tg x'), ['π', '2π', 'π/2', '4π']),
      C(L('La función y = cos x es...', 'Функция y = cos x ...'), [L('Par', 'Чётная'), L('Impar', 'Нечётная'), L('Ni par ni impar', 'Ни чётная, ни нечётная'), L('Periódica de período π', 'С периодом π')], 'cos(−x) = cos x'),
      TF(L('tg 90° no existe', 'tg 90° не существует'), true, L('cos 90° = 0 y no se puede dividir por 0.', 'cos 90° = 0, а на 0 делить нельзя.')),
      TF('sin 100° < 0', false, L('100° está en el II cuadrante, donde el seno es positivo.', '100° — во II четверти, там синус положителен.')),
      IN(CALC('sin 15° · cos 15°'), [0.25], { show: '1/4', e: '½ · sin 30° = ½ · ½ = 1/4' }),
      IN(CALC('cos²(π/8) − sin²(π/8)'), ['sqrt(2)/2'], { num: true, tol: 0.005, show: '√2/2', hint: HINT_T, e: 'cos(π/4) = √2/2' }),
      IN(CALC('sin 75° cos 15° + cos 75° sin 15°'), 1, { e: 'sin(75° + 15°) = sin 90° = 1' }),
      IN(L('Si cos α = 0,6, calculá cos 2α', 'cos α = 0,6. Найдите cos 2α'), [-0.28], { e: 'cos 2α = 2cos²α − 1 = 2·0,36 − 1 = −0,28' }),
      IN(CALC('sin²37° + cos²37°'), 1, { e: L('Identidad fundamental', 'Основное тригонометрическое тождество') }),
      IN(CALC('2 sin 15° cos 15°'), [0.5], { show: '1/2', e: 'sin 30° = 1/2' }),
      IN(CALC('cos 105° cos 15° + sin 105° sin 15°'), [0], { e: 'cos(105° − 15°) = cos 90° = 0' }),
      PR(L('Uní el ángulo en grados con su valor en radianes', 'Соедините градусы с радианами'), [['30°', 'π/6'], ['45°', 'π/4'], ['120°', '2π/3'], ['270°', '3π/2']]),
    ],
    gen: [
      () => {
        const r = R.pick(TRIG.slice(1));
        return IN(L(`Pasá ${r[0]}° a radianes`, `Переведите ${r[0]}° в радианы`), [r[2]], { num: true, tol: 0.002, show: r[1], hint: L('Usá π: 2π/3', 'Через π: 2π/3'), e: `${r[0]}° · π/180° = ${r[1]}` });
      },
      () => {
        const r = R.pick(TRIG.slice(1));
        return IN(L(`Pasá ${r[1]} rad a grados`, `Переведите ${r[1]} рад в градусы`), r[0], { tol: 0.01, e: `${r[1]} · 180°/π = ${r[0]}°` });
      },
      () => {
        const fn = R.pick(['sin', 'cos', 'tg']);
        const r = R.pick(fn === 'tg' ? TRIG.filter(x => x[5] !== null) : TRIG);
        const val = fn === 'sin' ? r[3] : fn === 'cos' ? r[4] : r[5];
        const ang = Math.random() < 0.5 ? `${r[0]}°` : r[1];
        return IN(CALC(`${fn} ${ang}`), [val], { num: true, tol: 0.005, show: pretty(val), hint: HINT_T, e: `${fn} ${r[0]}° = ${pretty(val)}` });
      },
      () => {
        let ang = R.int(1, 359); if (ang % 90 === 0) ang += 7;
        const fn = R.pick(['sin', 'cos', 'tg']);
        const rad = ang * Math.PI / 180;
        const v = fn === 'sin' ? Math.sin(rad) : fn === 'cos' ? Math.cos(rad) : Math.tan(rad);
        const P = L('Positivo (+)', 'Положительный (+)'), N = L('Negativo (−)', 'Отрицательный (−)');
        const q = CUAD[Math.floor(ang / 90)];
        return C(L(`¿Qué signo tiene ${fn} ${ang}°?`, `Какой знак у ${fn} ${ang}°?`), v > 0 ? [P, N] : [N, P], L(`${ang}° está en el cuadrante ${q}.`, `${ang}° — в ${q} четверти.`));
      },
      () => {
        const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const q = R.int(1, 4);
        const sS = q <= 2 ? 1 : -1, sC = (q === 1 || q === 4) ? 1 : -1;
        const sin = sS * a, cos = sC * b;
        const INT = ['(0; π/2)', '(π/2; π)', '(π; 3π/2)', '(3π/2; 2π)'][q - 1];
        const dadoSin = Math.random() < 0.5;
        const dado = dadoSin ? `sin α = ${fr(sin, c)}` : `cos α = ${fr(cos, c)}`;
        const pide = R.pick(dadoSin ? ['cos α', 'tg α', 'sin 2α'] : ['sin α', 'tg α', 'sin 2α']);
        const ans = pide === 'cos α' ? frac(cos, c) : pide === 'sin α' ? frac(sin, c) : pide === 'tg α' ? frac(sin, cos) : frac(2 * sin * cos, c * c);
        return IN(L(`${dado}, α ∈ ${INT}. Calculá ${pide}`, `${dado}, α ∈ ${INT}. Найдите ${pide}`), [ans], { num: true, show: ans.replace('-', '−'), hint: L('Fracción: −4/5', 'Дробью: −4/5'),
          e: L(`Por sin²α + cos²α = 1: sin α = ${fr(sin, c)}, cos α = ${fr(cos, c)} (signos según el cuadrante). ${pide} = ${ans.replace('-', '−')}`,
            `Из sin²α + cos²α = 1: sin α = ${fr(sin, c)}, cos α = ${fr(cos, c)} (знаки по четверти). ${pide} = ${ans.replace('-', '−')}`) });
      },
    ],
  });

  // ---------- 6. Ecuaciones trigonométricas ----------
  const ASIN = [['−1', '-pi/2'], ['−√3/2', '-pi/3'], ['−√2/2', '-pi/4'], ['−1/2', '-pi/6'], ['0', '0'], ['1/2', 'pi/6'], ['√2/2', 'pi/4'], ['√3/2', 'pi/3'], ['1', 'pi/2']];
  const ACOS = [['−1', 'pi'], ['−√3/2', '5pi/6'], ['−√2/2', '3pi/4'], ['−1/2', '2pi/3'], ['0', 'pi/2'], ['1/2', 'pi/3'], ['√2/2', 'pi/4'], ['√3/2', 'pi/6'], ['1', '0']];
  const ATG = [['−√3', '-pi/3'], ['−1', '-pi/4'], ['−√3/3', '-pi/6'], ['0', '0'], ['√3/3', 'pi/6'], ['1', 'pi/4'], ['√3', 'pi/3']];
  const NOSOL = L('No tiene soluciones', 'Нет решений');
  const RAD = L('En radianes', 'В радианах');

  tema({
    materia: 'mat', id: 'trigeq', titulo: L('Ecuaciones trigonométricas', 'Тригонометрические уравнения'), icono: 'arc',
    teoria: [
      'arcsin a ∈ [−π/2; π/2];  arccos a ∈ [0; π];  arctg a ∈ (−π/2; π/2)',
      'sin x = a (|a| ≤ 1):  x = (−1)ⁿ arcsin a + πn',
      'cos x = a (|a| ≤ 1):  x = ± arccos a + 2πn',
      'tg x = a:  x = arctg a + πn',
      L('Casos particulares: sin x = 0 → x = πn;  cos x = 0 → x = π/2 + πn;  sin x = 1 → x = π/2 + 2πn;  cos x = 1 → x = 2πn',
        'Частные случаи: sin x = 0 → x = πn;  cos x = 0 → x = π/2 + πn;  sin x = 1 → x = π/2 + 2πn;  cos x = 1 → x = 2πn'),
      'arcsin(−a) = −arcsin a;   arccos(−a) = π − arccos a',
      L('n ∈ ℤ (número entero)', 'n ∈ ℤ (целое число)'),
    ],
    ej: [
      C(RES('cos x = 1/2'), ['x = ±π/3 + 2πn', 'x = π/3 + πn', 'x = (−1)ⁿ π/6 + πn', 'x = ±π/6 + 2πn']),
      C(RES('sin x = 0'), ['x = πn', 'x = π/2 + πn', 'x = 2πn', 'x = π/2 + 2πn']),
      C(RES('tg x = 1'), ['x = π/4 + πn', 'x = ±π/4 + 2πn', 'x = π/4 + 2πn', 'x = (−1)ⁿ π/4 + πn']),
      C(RES('sin x = 2'), [NOSOL, 'x = arcsin 2 + 2πn', 'x = π/2 + 2πn', 'x = 2 + 2πn'], L('|sin x| ≤ 1 siempre.', '|sin x| ≤ 1 всегда.')),
      C(RES('cos x = −1'), ['x = π + 2πn', 'x = πn', 'x = −π/2 + 2πn', 'x = π + πn']),
      C(RES('sin x = 1'), ['x = π/2 + 2πn', 'x = π/2 + πn', 'x = πn', 'x = 2πn']),
      C(RES('cos x = 0'), ['x = π/2 + πn', 'x = π/2 + 2πn', 'x = πn', 'x = 2πn']),
      C(L('En 2sin²x − sin x − 1 = 0 se pone t = sin x. ¿Qué valores de t salen?', 'В уравнении 2sin²x − sin x − 1 = 0 замена t = sin x. Какие значения t?'),
        [L('1 y −1/2', '1 и −1/2'), L('−1 y 1/2', '−1 и 1/2'), L('2 y −1', '2 и −1'), L('1 y 1/2', '1 и 1/2')], '2t² − t − 1 = 0 → t = (1 ± 3)/4'),
      TF('arccos(−1/2) = −π/3', false, L('arccos(−1/2) = π − π/3 = 2π/3 (el arccos nunca es negativo).', 'arccos(−1/2) = π − π/3 = 2π/3 (арккосинус не бывает отрицательным).')),
      TF(L('La ecuación cos x = 1,5 no tiene soluciones', 'Уравнение cos x = 1,5 не имеет решений'), true, '|cos x| ≤ 1'),
      IN(L('¿Cuántas raíces tiene sin x = 1/2 en [0; 2π]?', 'Сколько корней у sin x = 1/2 на [0; 2π]?'), 2, { e: 'x = π/6, x = 5π/6' }),
      IN(L('Menor raíz positiva de cos x = 0, en grados', 'Наименьший положительный корень cos x = 0 в градусах'), 90),
      IN(L('Calculá arcsin 1 + arccos 1 (en radianes)', 'Вычислите arcsin 1 + arccos 1 (в радианах)'), ['pi/2'], { num: true, tol: 0.002, show: 'π/2', hint: RAD, e: 'π/2 + 0 = π/2' }),
      IN(L('Suma de las raíces de sin x = 0 en [0; 2π] (en radianes)', 'Сумма корней sin x = 0 на [0; 2π] (в радианах)'), ['3pi'], { num: true, tol: 0.002, show: '3π', hint: RAD, e: '0 + π + 2π = 3π' }),
      IN(L('Menor raíz positiva de tg x = √3, en grados', 'Наименьший положительный корень tg x = √3 в градусах'), 60),
      IN(L('¿Cuántas raíces tiene cos x = 1 en [0; 4π]?', 'Сколько корней у cos x = 1 на [0; 4π]?'), 3, { e: 'x = 0, 2π, 4π' }),
    ],
    gen: [
      () => { const [v, r] = R.pick(ASIN); return IN(CALC(`arcsin(${v})`), [r], { num: true, tol: 0.002, show: pretty(r), hint: L('En radianes: −π/6', 'В радианах: −π/6'), e: `arcsin(${v}) = ${pretty(r)} ∈ [−π/2; π/2]` }); },
      () => { const [v, r] = R.pick(ACOS); return IN(CALC(`arccos(${v})`), [r], { num: true, tol: 0.002, show: pretty(r), hint: L('En radianes: 2π/3', 'В радианах: 2π/3'), e: `arccos(${v}) = ${pretty(r)} ∈ [0; π]` }); },
      () => { const [v, r] = R.pick(ATG); return IN(CALC(`arctg(${v})`), [r], { num: true, tol: 0.002, show: pretty(r), hint: L('En radianes: π/3', 'В радианах: π/3'), e: `arctg(${v}) = ${pretty(r)}` }); },
      () => {
        const ok = ACOS.filter(x => !['−1', '0', '1'].includes(x[0]));
        const [v, r] = R.pick(ok);
        const otro = R.pick(ok.filter(x => x[1] !== r))[1];
        const p = pretty(r);
        return C(RES(`cos x = ${v}`), [`x = ±${p} + 2πn`, `x = ${p} + πn`, `x = ±${pretty(otro)} + 2πn`, `x = (−1)ⁿ ${p} + πn`], `x = ± arccos(${v}) + 2πn;  arccos(${v}) = ${p}`);
      },
    ],
  });

  // ---------- 7. Derivadas ----------
  function poly(terms, v = 'x') {
    let s = '';
    terms.forEach(([c, p]) => {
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
    materia: 'mat', id: 'deriv', titulo: L('Derivadas', 'Производная'), icono: 'f′',
    teoria: [
      '(xⁿ)′ = n·xⁿ⁻¹;   (C)′ = 0;   (kx + b)′ = k',
      '(sin x)′ = cos x;   (cos x)′ = −sin x',
      '(√x)′ = 1/(2√x);   (1/x)′ = −1/x²',
      '(u + v)′ = u′ + v′;   (uv)′ = u′v + uv′;   (u/v)′ = (u′v − uv′)/v²',
      L('f′(x₀) = tg α = pendiente de la recta tangente', 'f′(x₀) = tg α = угловой коэффициент касательной'),
      L('Recta tangente: y = f(x₀) + f′(x₀)(x − x₀)', 'Уравнение касательной: y = f(x₀) + f′(x₀)(x − x₀)'),
      L('Velocidad v(t) = s′(t);  f′ > 0 → crece, f′ < 0 → decrece', 'Скорость v(t) = s′(t);  f′ > 0 — возрастает, f′ < 0 — убывает'),
      L('(Según el libro, este tema se ve al final de 10.º o en 11.º)', '(В некоторых учебниках тема в конце 10 или в 11 классе)'),
    ],
    ej: [
      C('(sin x)′ = ?', ['cos x', '−cos x', 'sin x', '−sin x']),
      C('(cos x)′ = ?', ['−sin x', 'sin x', 'cos x', '−cos x']),
      C('(x³)′ = ?', ['3x²', 'x²', '3x³', 'x⁴/4']),
      C('(1/x)′ = ?', ['−1/x²', '1/x²', '−1/x', 'ln x']),
      C('(√x)′ = ?', ['1/(2√x)', '2√x', '√x/2', '1/√x']),
      C(L('El valor f′(x₀) es igual a...', 'Значение f′(x₀) равно...'), [L('la pendiente de la tangente en x₀', 'угловому коэффициенту касательной в x₀'), L('el valor de la función en x₀', 'значению функции в x₀'), L('el área bajo la curva', 'площади под графиком'), L('la ordenada al origen', 'точке пересечения с осью y')]),
      TF(L('Si f′(x) > 0 en un intervalo, f es creciente en él', 'Если f′(x) > 0 на промежутке, то f на нём возрастает'), true),
      TF('(uv)′ = u′v′', false, L('Regla del producto: (uv)′ = u′v + uv′.', 'Производная произведения: (uv)′ = u′v + uv′.')),
      IN(L('Pendiente de la tangente a y = x² en x₀ = 3', 'Угловой коэффициент касательной к y = x² в x₀ = 3'), 6, { e: 'y′ = 2x → 2·3 = 6' }),
      IN(L('f(x) = x · sin x. Calculá f′(0)', 'f(x) = x · sin x. Найдите f′(0)'), 0, { e: 'f′ = sin x + x cos x → 0 + 0 = 0' }),
      IN(L('f(x) = x³ − 3x. ¿En qué x > 0 se anula f′(x)?', 'f(x) = x³ − 3x. При каком x > 0 f′(x) = 0?'), 1, { e: '3x² − 3 = 0 → x = ±1' }),
      IN(L('s(t) = t³ (m). Velocidad en t = 2 s (m/s)', 's(t) = t³ (м). Скорость при t = 2 с (м/с)'), 12, { e: 'v = 3t² = 12' }),
      IN(L('f(x) = 2 sin x + 3x. Calculá f′(0)', 'f(x) = 2 sin x + 3x. Найдите f′(0)'), 5, { e: '2 cos 0 + 3 = 5' }),
      IN(L('f(x) = (x² + 1)·x. Calculá f′(1)', 'f(x) = (x² + 1)·x. Найдите f′(1)'), 4, { e: 'f = x³ + x → f′ = 3x² + 1 = 4' }),
    ],
    gen: [
      () => {
        const a = R.nz(-3, 4), n = R.int(2, 4), b = R.int(-5, 5), c = R.int(-9, 9), x0 = R.int(-2, 3);
        const f = poly([[a, n], [b, 1], [c, 0]]);
        const d = poly([[a * n, n - 1], [b, 0]]);
        const ans = a * n * x0 ** (n - 1) + b;
        return IN(L(`f(x) = ${f}. Calculá f′(${neg(x0)})`, `f(x) = ${f}. Найдите f′(${neg(x0)})`), ans, { e: `f′(x) = ${d} → f′(${neg(x0)}) = ${neg(ans)}` });
      },
      () => {
        const a = R.int(1, 5), b = R.int(-6, 8), c = R.int(0, 10), t0 = R.int(1, 6);
        const s = poly([[a, 2], [b, 1], [c, 0]], 't');
        return IN(L(`Un punto se mueve según s(t) = ${s} (m). Velocidad en t = ${t0} s (m/s)`, `Точка движется по закону s(t) = ${s} (м). Скорость при t = ${t0} с (м/с)`), 2 * a * t0 + b,
          { e: `v(t) = s′(t) = ${poly([[2 * a, 1], [b, 0]], 't')} → v(${t0}) = ${neg(2 * a * t0 + b)}` });
      },
      () => {
        const x0 = R.int(-5, 5), b = -2 * x0, c = R.int(-5, 5);
        const f = poly([[1, 2], [b, 1], [c, 0]]);
        return IN(L(`f(x) = ${f}. ¿En qué punto f′(x) = 0?`, `f(x) = ${f}. В какой точке f′(x) = 0?`), x0, { e: `f′(x) = 2x${b === 0 ? '' : sg(b)} = 0 → x = ${neg(x0)}` });
      },
      () => {
        const k = R.nz(-4, 5), x0 = R.int(-3, 3), a = R.nz(-2, 3);
        const ans = 2 * a * x0 + k;
        const f = poly([[a, 2], [k, 1]]);
        return IN(L(`Pendiente de la tangente a y = ${f} en x₀ = ${neg(x0)}`, `Угловой коэффициент касательной к y = ${f} в x₀ = ${neg(x0)}`), ans, { e: `y′ = ${poly([[2 * a, 1], [k, 0]])} → ${neg(ans)}` });
      },
    ],
  });

  // ---------- 8. Rectas y planos ----------
  tema({
    materia: 'mat', id: 'estereo', titulo: L('Rectas y planos en el espacio', 'Параллельность и перпендикулярность'), icono: '◇',
    teoria: [
      L('Por tres puntos no alineados pasa un único plano', 'Через три точки, не лежащие на одной прямой, проходит единственная плоскость'),
      L('Rectas alabeadas (que se cruzan): no se cortan y no son paralelas', 'Скрещивающиеся прямые: не пересекаются и не параллельны'),
      L('Recta ⟂ plano si es ⟂ a dos rectas del plano que se cortan', 'Прямая ⟂ плоскости, если она ⟂ двум пересекающимся прямым этой плоскости'),
      L('Teorema de las tres perpendiculares: una recta del plano ⟂ a la proyección de la oblicua es ⟂ a la oblicua (y al revés)', 'Теорема о трёх перпендикулярах: прямая в плоскости ⟂ проекции наклонной ⟂ и самой наклонной (и обратно)'),
      L('Oblicua² = perpendicular² + proyección²', 'Наклонная² = перпендикуляр² + проекция²'),
      L('Diagonal del cubo: a√3;  de una cara: a√2;  del prisma rectangular: √(a² + b² + c²)', 'Диагональ куба: a√3;  грани: a√2;  прямоугольного параллелепипеда: √(a² + b² + c²)'),
    ],
    ej: [
      TF(L('Por tres puntos no alineados pasa un único plano', 'Через три точки, не лежащие на одной прямой, проходит одна плоскость'), true, L('Es un axioma de la geometría del espacio.', 'Это аксиома стереометрии.')),
      TF(L('Dos rectas que no se cortan son siempre paralelas', 'Две непересекающиеся прямые всегда параллельны'), false, L('En el espacio pueden ser alabeadas (скрещивающиеся).', 'В пространстве они могут скрещиваться.')),
      C(L('Rectas que no se cortan y no están en un mismo plano se llaman...', 'Прямые, которые не пересекаются и не лежат в одной плоскости, называются...'), [L('Alabeadas (скрещивающиеся)', 'Скрещивающиеся'), L('Paralelas', 'Параллельные'), L('Perpendiculares', 'Перпендикулярные'), L('Secantes', 'Пересекающиеся')]),
      TF(L('Si una recta es perpendicular a dos rectas del plano que se cortan, es perpendicular al plano', 'Если прямая перпендикулярна двум пересекающимся прямым плоскости, она перпендикулярна плоскости'), true, L('Criterio de perpendicularidad recta–plano.', 'Признак перпендикулярности прямой и плоскости.')),
      C(L('Tres perpendiculares: si una recta del plano es ⟂ a la proyección de una oblicua, entonces es ⟂ a...', 'Теорема о трёх перпендикулярах: если прямая в плоскости ⟂ проекции наклонной, то она ⟂ ...'), [L('la propia oblicua', 'самой наклонной'), L('la perpendicular', 'перпендикуляру'), L('el plano', 'плоскости'), L('ninguna recta', 'никакой прямой')]),
      TF(L('Dos planos perpendiculares a una misma recta son paralelos', 'Две плоскости, перпендикулярные одной прямой, параллельны'), true),
      TF(L('Dos rectas perpendiculares a un mismo plano son paralelas', 'Две прямые, перпендикулярные одной плоскости, параллельны'), true),
      TF(L('Si una recta es paralela a un plano, es paralela a cualquier recta de ese plano', 'Если прямая параллельна плоскости, она параллельна любой прямой этой плоскости'), false, L('Puede ser alabeada con muchas rectas del plano.', 'Со многими прямыми плоскости она скрещивается.')),
      C(L('Por un punto exterior a una recta, ¿cuántas rectas paralelas a ella se pueden trazar?', 'Сколько прямых, параллельных данной, можно провести через точку вне её?'), [L('Exactamente una', 'Ровно одну'), L('Ninguna', 'Ни одной'), L('Dos', 'Две'), L('Infinitas', 'Бесконечно много')]),
      C(L('Si dos planos paralelos son cortados por un tercero, las rectas de intersección son...', 'Если две параллельные плоскости пересечены третьей, то линии пересечения...'), [L('Paralelas', 'Параллельны'), L('Perpendiculares', 'Перпендикулярны'), L('Alabeadas', 'Скрещиваются'), L('Coincidentes', 'Совпадают')]),
      IN(L('En un cubo, ¿cuántas aristas son paralelas a una arista dada (sin contarla)?', 'Сколько рёбер куба параллельны данному ребру (не считая его)?'), 3),
      IN(L('¿Cuántas aristas del cubo son alabeadas (se cruzan) con una arista dada?', 'Сколько рёбер куба скрещиваются с данным ребром?'), 4),
      PR(L('Uní cada término con su nombre en ruso', 'Соедините испанский термин с русским'), [['Plano', 'плоскость'], ['Oblicua', 'наклонная'], ['Proyección', 'проекция'], ['Ángulo diedro', 'двугранный угол']]),
    ],
    gen: [
      () => {
        const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
        const v = R.int(0, 2);
        if (v === 0) return IN(L(`Desde el punto A al plano se trazan la perpendicular AH = ${a} y la oblicua AB. La proyección HB = ${b}. Hallá AB`, `Из точки A к плоскости проведены перпендикуляр AH = ${a} и наклонная AB. Проекция HB = ${b}. Найдите AB`), c, { e: `AB = √(${a}² + ${b}²) = ${c}` });
        if (v === 1) return IN(L(`La oblicua AB = ${c} y la perpendicular AH = ${a}. Hallá la proyección HB`, `Наклонная AB = ${c}, перпендикуляр AH = ${a}. Найдите проекцию HB`), b, { e: `HB = √(${c}² − ${a}²) = ${b}` });
        return IN(L(`La oblicua AB = ${c} y su proyección HB = ${b}. Hallá la distancia del punto A al plano`, `Наклонная AB = ${c}, её проекция HB = ${b}. Найдите расстояние от A до плоскости`), a, { e: `AH = √(${c}² − ${b}²) = ${a}` });
      },
      () => {
        const Lg = 2 * R.int(2, 15);
        if (Math.random() < 0.5) return IN(L(`Una oblicua de longitud ${Lg} forma un ángulo de 30° con el plano. Hallá la distancia del punto al plano`, `Наклонная длиной ${Lg} образует с плоскостью угол 30°. Найдите расстояние от точки до плоскости`), Lg / 2, { e: `d = ${Lg} · sin 30° = ${Lg / 2}` });
        return IN(L(`Una oblicua forma 45° con el plano y su proyección mide ${Lg / 2}. Hallá la distancia del punto al plano`, `Наклонная образует с плоскостью 45°, её проекция ${Lg / 2}. Найдите расстояние от точки до плоскости`), Lg / 2, { e: L('Con 45° el triángulo es isósceles: distancia = proyección.', 'При 45° треугольник равнобедренный: расстояние = проекции.') });
      },
      () => {
        const a = R.int(2, 9);
        if (Math.random() < 0.5) return IN(L(`Arista del cubo = ${a}. Hallá la diagonal del cubo`, `Ребро куба = ${a}. Найдите диагональ куба`), [`${a}*sqrt(3)`], { num: true, tol: 0.01, show: `${a}√3`, hint: L('Ej.: 5√3', 'Напр.: 5√3'), e: `d = a√3 = ${a}√3` });
        return IN(L(`Arista del cubo = ${a}. Hallá la diagonal de una cara`, `Ребро куба = ${a}. Найдите диагональ грани`), [`${a}*sqrt(2)`], { num: true, tol: 0.01, show: `${a}√2`, hint: L('Ej.: 5√2', 'Напр.: 5√2'), e: `d = a√2 = ${a}√2` });
      },
      () => {
        const [a, b, c, d] = R.pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15]]);
        const k = R.int(1, 2);
        return IN(L(`Las aristas de un prisma rectangular (ortoedro) miden ${a * k}, ${b * k} y ${c * k}. Hallá su diagonal`, `Измерения прямоугольного параллелепипеда: ${a * k}, ${b * k} и ${c * k}. Найдите его диагональ`), d * k, { e: `√(${a * k}² + ${b * k}² + ${c * k}²) = ${d * k}` });
      },
    ],
  });

  // ---------- 9. Poliedros ----------
  const NG = { 3: ['triangular', 'треугольная'], 4: ['cuadrangular', 'четырёхугольная'], 6: ['hexagonal', 'шестиугольная'] };
  tema({
    materia: 'mat', id: 'poliedros', titulo: L('Poliedros', 'Многогранники'), icono: '⬡',
    teoria: [
      L('Prisma de base n-gonal: caras n + 2, aristas 3n, vértices 2n', 'n-угольная призма: граней n + 2, рёбер 3n, вершин 2n'),
      L('Pirámide de base n-gonal: caras n + 1, aristas 2n, vértices n + 1', 'n-угольная пирамида: граней n + 1, рёбер 2n, вершин n + 1'),
      L('Fórmula de Euler: V − A + C = 2', 'Формула Эйлера: В − Р + Г = 2'),
      L('Área lateral del prisma recto: S = P_base · h', 'Боковая поверхность прямой призмы: S = P_осн · h'),
      L('Área lateral de la pirámide regular: S = ½ · P_base · apotema', 'Боковая поверхность правильной пирамиды: S = ½ · P_осн · апофема'),
      L('Área total = área lateral + área de las bases', 'Полная поверхность = боковая + площади оснований'),
    ],
    ej: [
      TF(L('Todo paralelepípedo recto es rectangular', 'Любой прямой параллелепипед — прямоугольный'), false, L('Su base puede ser un paralelogramo no rectangular.', 'В основании может быть непрямоугольный параллелограмм.')),
      C(L('¿Cuántas diagonales (interiores) tiene un cubo?', 'Сколько диагоналей у куба?'), ['4', '6', '8', '12']),
      C(L('Un tetraedro regular tiene...', 'У правильного тетраэдра...'), [L('4 caras triangulares', '4 треугольные грани'), L('4 caras cuadradas', '4 квадратные грани'), L('6 caras triangulares', '6 треугольных граней'), L('8 caras triangulares', '8 треугольных граней')]),
      C(L('La altura de una cara lateral de una pirámide regular se llama...', 'Высота боковой грани правильной пирамиды называется...'), [L('Apotema (апофема)', 'Апофема'), L('Altura de la pirámide', 'Высота пирамиды'), L('Arista lateral', 'Боковое ребро'), L('Mediana', 'Медиана')]),
      TF(L('Todas las caras laterales de un prisma recto son rectángulos', 'Все боковые грани прямой призмы — прямоугольники'), true),
      IN(L('Pirámide regular cuadrangular: lado de la base 6, apotema 5. Área lateral', 'Правильная четырёхугольная пирамида: сторона основания 6, апофема 5. Площадь боковой поверхности'), 60, { e: '½ · 24 · 5 = 60' }),
      IN(L('Pirámide regular cuadrangular: lado de la base 6, altura 4. Hallá la apotema', 'Правильная четырёхугольная пирамида: сторона основания 6, высота 4. Найдите апофему'), 5, { e: '√(4² + 3²) = 5' }),
      IN(L('Área total del cubo de arista 3', 'Площадь полной поверхности куба с ребром 3'), 54, { e: '6 · 3² = 54' }),
      PR(L('Uní cada poliedro regular con su número de caras', 'Соедините правильный многогранник с числом граней'), [[L('Tetraedro', 'Тетраэдр'), '4'], [L('Cubo', 'Куб'), '6'], [L('Octaedro', 'Октаэдр'), '8'], [L('Dodecaedro', 'Додекаэдр'), '12'], [L('Icosaedro', 'Икосаэдр'), '20']]),
    ],
    gen: [
      () => {
        const n = R.int(3, 12); const prisma = Math.random() < 0.5; const q = R.int(0, 2);
        const v = prisma ? [n + 2, 3 * n, 2 * n] : [n + 1, 2 * n, n + 1];
        const es = [['caras', 'Cuántas'], ['aristas', 'Cuántas'], ['vértices', 'Cuántos']][q];
        const ru = ['граней', 'рёбер', 'вершин'][q];
        return IN(L(`¿${es[1]} ${es[0]} tiene ${prisma ? 'un prisma' : 'una pirámide'} con base de ${n} lados?`, `Сколько ${ru} у ${n}-угольной ${prisma ? 'призмы' : 'пирамиды'}?`), v[q],
          { e: prisma ? L(`Prisma: caras n+2, aristas 3n, vértices 2n (n = ${n})`, `Призма: граней n+2, рёбер 3n, вершин 2n (n = ${n})`) : L(`Pirámide: caras n+1, aristas 2n, vértices n+1 (n = ${n})`, `Пирамида: граней n+1, рёбер 2n, вершин n+1 (n = ${n})`) });
      },
      () => {
        const n = R.pick([3, 4, 6]), a = R.int(2, 10), h = R.int(2, 12);
        return IN(L(`Prisma recto ${NG[n][0]} regular: lado de la base ${a}, altura ${h}. Área lateral`, `Правильная ${NG[n][1]} призма: сторона основания ${a}, высота ${h}. Площадь боковой поверхности`), n * a * h, { e: `S = P·h = ${n}·${a}·${h} = ${n * a * h}` });
      },
      () => {
        const n = R.pick([3, 4, 6]), a = R.int(2, 10), ap = R.int(2, 12);
        return IN(L(`Pirámide ${NG[n][0]} regular: lado de la base ${a}, apotema ${ap}. Área lateral`, `Правильная ${NG[n][1]} пирамида: сторона основания ${a}, апофема ${ap}. Площадь боковой поверхности`), n * a * ap / 2, { e: `S = ½·P·h = ½·${n * a}·${ap} = ${num(n * a * ap / 2)}` });
      },
      () => {
        const V = R.int(4, 20), Cc = R.int(4, 20);
        return IN(L(`Un poliedro tiene ${V} vértices y ${Cc} caras. ¿Cuántas aristas tiene? (Euler)`, `У многогранника ${plRu(V, 'вершина', 'вершины', 'вершин')} и ${plRu(Cc, 'грань', 'грани', 'граней')}. Сколько у него рёбер? (Эйлер)`), V + Cc - 2, { e: L(`A = V + C − 2 = ${V + Cc - 2}`, `Р = В + Г − 2 = ${V + Cc - 2}`) });
      },
      () => {
        const a = R.int(2, 8), b = R.int(2, 8), c = R.int(2, 8);
        return IN(L(`Prisma rectangular de aristas ${a}, ${b} y ${c}. Área total`, `Прямоугольный параллелепипед ${a} × ${b} × ${c}. Площадь полной поверхности`), 2 * (a * b + b * c + a * c), { e: `2(ab + bc + ac) = 2(${a * b} + ${b * c} + ${a * c}) = ${2 * (a * b + b * c + a * c)}` });
      },
    ],
  });
})();
