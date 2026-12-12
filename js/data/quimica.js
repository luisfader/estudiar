'use strict';
// ===== QUÍMICA · 10 класс (Органическая химия) =====
(function () {
  const NOMBRES = ['metano', 'etano', 'propano', 'butano', 'pentano', 'hexano', 'heptano', 'octano', 'nonano', 'decano'];
  const RU = ['метан', 'этан', 'пропан', 'бутан', 'пентан', 'гексан', 'гептан', 'октан', 'нонан', 'декан'];
  const CH = (n, h) => `C${n === 1 ? '' : n}H${h}`;
  const forms = (n, h) => (n === 1 ? [`CH${h}`, `C1H${h}`] : [`C${n}H${h}`]);
  const HINT_F = 'Ej.: C3H8';

  const COMP = [
    ['CH4', 'metano'], ['C2H6', 'etano'], ['C3H8', 'propano'], ['C4H10', 'butano'], ['C2H4', 'etileno'], ['C3H6', 'propeno'],
    ['C2H2', 'acetileno'], ['C6H6', 'benceno'], ['C7H8', 'tolueno'], ['CH3OH', 'metanol'], ['C2H5OH', 'etanol'],
    ['C3H5(OH)3', 'glicerina'], ['C6H5OH', 'fenol'], ['HCHO', 'metanal (formaldehído)'], ['CH3CHO', 'etanal (acetaldehído)'],
    ['HCOOH', 'ácido fórmico'], ['CH3COOH', 'ácido acético'], ['CH3COOC2H5', 'acetato de etilo'], ['C6H12O6', 'glucosa'],
    ['C12H22O11', 'sacarosa'], ['CH3NH2', 'metilamina'], ['C6H5NH2', 'anilina'], ['NH2CH2COOH', 'glicina'], ['CH3Cl', 'clorometano'], ['C2H5Cl', 'cloroetano'],
  ];
  const GASES = [['CH4', 'metano'], ['C2H6', 'etano'], ['C3H8', 'propano'], ['C4H10', 'butano'], ['C2H4', 'etileno'], ['C3H6', 'propeno'], ['C2H2', 'acetileno']];

  // ---------- 1. Teoría de la estructura ----------
  tema({
    materia: 'qui', id: 'estructura', titulo: 'Estructura e isomería', ru: 'Теория строения. Изомерия', icono: '⌬',
    teoria: [
      'Teoría de Bútlerov (1861): los átomos se unen según su valencia y en un orden determinado; las propiedades dependen de la estructura',
      'Valencia del carbono en compuestos orgánicos: IV',
      'Isómeros: misma fórmula molecular, distinta estructura',
      'Homólogos: difieren en uno o varios grupos CH₂ (diferencia homológica)',
      'Hibridación: sp³ — 109°28′ (tetraedro); sp² — 120° (plana); sp — 180° (lineal)',
      'Enlace simple = σ;  doble = σ + π;  triple = σ + 2π',
    ],
    ej: [
      C('Valencia del carbono en compuestos orgánicos', ['IV', 'II', 'III', 'VI']),
      C('Autor de la teoría de la estructura química', ['A. M. Bútlerov', 'D. I. Mendeléiev', 'M. V. Lomonósov', 'A. Kekulé']),
      C('Hibridación de los carbonos en los alcanos', ['sp³', 'sp²', 'sp', 'sp³d']),
      C('Ángulo de enlace en la hibridación sp²', ['120°', '109°28′', '180°', '90°']),
      C('Hibridación de los carbonos del acetileno', ['sp', 'sp²', 'sp³', 'No hibridados']),
      C('Homólogo del metano', ['Etano', 'Eteno', 'Benceno', 'Metanol']),
      C('¿Cuántos isómeros tiene el butano C₄H₁₀?', ['2', '1', '3', '4']),
      TF('Los isómeros tienen la misma masa molar', true, 'Tienen la misma fórmula molecular.'),
      TF('El etano y el etileno son homólogos', false, 'Pertenecen a clases distintas (alcano y alqueno).'),
      IN('¿Cuántos isómeros estructurales tiene el pentano C₅H₁₂?', 3, { e: 'n-pentano, 2-metilbutano y 2,2-dimetilpropano' }),
      IN('¿Cuántos enlaces σ hay en la molécula de etileno C₂H₄?', 5, { e: '1 C–C + 4 C–H' }),
      IN('¿Cuántos enlaces π hay en la molécula de acetileno C₂H₂?', 2),
      IN('¿Cuántos enlaces σ hay en la molécula de acetileno C₂H₂?', 3, { e: '1 C–C + 2 C–H' }),
      PR('Une la hibridación con el ángulo', [['sp³', '109°28′'], ['sp²', '120°'], ['sp', '180°']]),
    ],
    gen: [
      () => {
        const n = R.int(1, 10);
        return IN(`¿Cuántos enlaces σ hay en la molécula de ${NOMBRES[n - 1]} ${fm(CH(n, 2 * n + 2))}?`, 3 * n + 1, { e: `C–C: ${n - 1}, C–H: ${2 * n + 2}; total 3n + 1 = ${3 * n + 1}` });
      },
      () => {
        const n = R.int(2, 8); const alq = Math.random() < 0.5;
        const h = alq ? 2 * n : 2 * n - 2;
        const s = alq ? 3 * n - 1 : 3 * n - 3;
        return IN(`${alq ? 'Alqueno' : 'Alquino'} ${fm(CH(n, h))} (un enlace múltiple). ¿Cuántos enlaces σ tiene?`, s, { e: `C–C: ${n - 1} (cada uno con un σ) + C–H: ${h} = ${s}` });
      },
    ],
  });

  // ---------- 2. Alcanos ----------
  tema({
    materia: 'qui', id: 'alcanos', titulo: 'Alcanos', ru: 'Алканы', icono: 'CH₄',
    teoria: [
      'Fórmula general CₙH₂ₙ₊₂; carbonos sp³, solo enlaces σ',
      'Metano, etano, propano, butano, pentano, hexano, heptano, octano, nonano, decano',
      'Reacciones típicas: sustitución (halogenación con luz), combustión, cracking, isomerización, deshidrogenación',
      'CH₄ + Cl₂ →(hν) CH₃Cl + HCl',
      'Combustión: CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → n CO₂ + (n+1) H₂O',
      'No decoloran el agua de bromo ni el KMnO₄',
      'Síntesis de Wurtz: 2 CH₃Cl + 2 Na → C₂H₆ + 2 NaCl',
    ],
    ej: [
      C('Reacción típica de los alcanos', ['Sustitución', 'Adición', 'Polimerización', 'Hidratación']),
      C('CH₄ + Cl₂ (luz) →', ['CH₃Cl + HCl', 'CH₂Cl₂ + H₂', 'C + 4HCl', 'CH₄Cl₂']),
      C('Componente principal del gas natural', ['Metano', 'Propano', 'Etileno', 'Butano']),
      C('Nombre de CH₃–CH(CH₃)–CH₃', ['2-metilpropano', 'Butano', '2-metilbutano', 'Propano']),
      C('Síntesis de Wurtz con CH₃Cl y Na da...', ['Etano', 'Metano', 'Propano', 'Eteno']),
      TF('Los alcanos decoloran el agua de bromo', false, 'Son saturados: no reaccionan con agua de bromo en condiciones normales.'),
      TF('El metano es más ligero que el aire', true, 'M = 16 < 29.'),
      IN('¿Cuántos moles de O₂ se necesitan para quemar 1 mol de propano?', 5, { e: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O' }),
      PR('Une la fórmula con el nombre', [[fm('CH4'), 'metano'], [fm('C3H8'), 'propano'], [fm('C5H12'), 'pentano'], [fm('C8H18'), 'octano']]),
      PR('Une con el ruso', [['etano', 'этан'], ['hexano', 'гексан'], ['heptano', 'гептан'], ['decano', 'декан']]),
    ],
    gen: [
      () => {
        const n = R.int(1, 10);
        return IN(`Escribe la fórmula molecular del ${NOMBRES[n - 1]} (${RU[n - 1]})`, forms(n, 2 * n + 2), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n + 2)), e: 'CₙH₂ₙ₊₂' });
      },
      () => {
        const n = R.int(1, 10);
        const otros = R.shuffle(NOMBRES.filter((_, i) => i !== n - 1)).slice(0, 3);
        return C(`¿Cómo se llama ${fm(CH(n, 2 * n + 2))}?`, [NOMBRES[n - 1], ...otros]);
      },
      () => {
        const n = R.int(1, 10);
        return IN(`Masa molar del ${NOMBRES[n - 1]} ${fm(CH(n, 2 * n + 2))} (g/mol)`, 14 * n + 2, { e: `12·${n} + 1·${2 * n + 2} = ${14 * n + 2}` });
      },
      () => {
        const n = R.int(1, 9);
        return IN(`Un alcano tiene M = ${14 * n + 2} g/mol. Escribe su fórmula`, forms(n, 2 * n + 2), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n + 2)), e: `14n + 2 = ${14 * n + 2} → n = ${n}` });
      },
      () => {
        const n = R.int(1, 8);
        return IN(`¿Cuántos moles de O₂ se necesitan para quemar 1 mol de ${NOMBRES[n - 1]}?`, [(3 * n + 1) / 2], { show: num((3 * n + 1) / 2), e: `(3n + 1)/2 = ${num((3 * n + 1) / 2)}` });
      },
      () => {
        const n = R.int(1, 8); const M = 14 * n + 2; const w = 1200 * n / M;
        return IN(`Fracción de masa del carbono en el ${NOMBRES[n - 1]} (%, con un decimal)`, [w], { tol: 0.15, show: num(Math.round(w * 10) / 10), e: `ω(C) = 12·${n} / ${M} · 100 % ≈ ${num(Math.round(w * 10) / 10)} %` });
      },
    ],
  });

  // ---------- 3. Hidrocarburos insaturados ----------
  tema({
    materia: 'qui', id: 'insat', titulo: 'Alquenos, dienos y alquinos', ru: 'Алкены, алкадиены, алкины', icono: 'C=C',
    teoria: [
      'Alquenos CₙH₂ₙ (un C=C);  alquinos y dienos CₙH₂ₙ₋₂',
      'Reacciones típicas: adición (H₂, Br₂, HBr, H₂O), polimerización, oxidación',
      'Regla de Markovnikov: el H se une al carbono más hidrogenado',
      'Reacciones cualitativas: decoloran el agua de bromo y el KMnO₄',
      'Etileno C₂H₄; propeno C₃H₆; acetileno C₂H₂; butadieno-1,3 C₄H₆; isopreno C₅H₈',
      'Kucherov: C₂H₂ + H₂O →(Hg²⁺) CH₃CHO',
      'Acetileno a partir de carburo: CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂',
    ],
    ej: [
      C('Propeno + HBr →', ['2-bromopropano', '1-bromopropano', '1,2-dibromopropano', 'Propano']),
      C('Reacción para obtener polietileno', ['Polimerización', 'Sustitución', 'Hidrólisis', 'Esterificación']),
      C('Producto de la reacción de Kucherov con acetileno', ['Acetaldehído (etanal)', 'Etanol', 'Ácido acético', 'Etileno']),
      C('Monómeros del caucho', ['Butadieno-1,3 e isopreno', 'Etileno y propeno', 'Glucosa', 'Benceno']),
      C('CaC₂ + H₂O → ...', ['Acetileno', 'Metano', 'Etileno', 'Etano']),
      C('Etileno + H₂O (catalizador) →', ['Etanol', 'Etanal', 'Etano', 'Ácido acético']),
      TF('El etileno decolora el agua de bromo', true),
      TF('Alquinos y alcadienos con el mismo n son isómeros de clase', true, 'Ambos tienen fórmula CₙH₂ₙ₋₂.'),
      IN('¿Cuántos moles de Br₂ puede adicionar 1 mol de acetileno?', 2),
      IN('Masa molar del etileno (g/mol)', 28),
      PR('Une el nombre con la fórmula', [['Etileno', fm('C2H4')], ['Acetileno', fm('C2H2')], ['Propeno', fm('C3H6')], ['Butadieno-1,3', fm('C4H6')]]),
    ],
    gen: [
      () => {
        const tipo = R.int(0, 3);
        const n = tipo === 3 ? R.int(6, 9) : R.int(2, 8);
        const h = [2 * n + 2, 2 * n, 2 * n - 2, 2 * n - 6][tipo];
        const O = ['CₙH₂ₙ₊₂ — alcanos', 'CₙH₂ₙ — alquenos o cicloalcanos', 'CₙH₂ₙ₋₂ — alquinos o alcadienos', 'CₙH₂ₙ₋₆ — arenos'];
        return C(`¿A qué serie pertenece ${fm(CH(n, h))}?`, [O[tipo], ...O.filter((_, i) => i !== tipo)]);
      },
      () => {
        const n = R.int(2, 7); const alq = Math.random() < 0.5;
        const M = alq ? 14 * n : 14 * n - 2;
        return IN(`Masa molar de ${fm(CH(n, alq ? 2 * n : 2 * n - 2))} (g/mol)`, M, { e: `12·${n} + ${alq ? 2 * n : 2 * n - 2} = ${M}` });
      },
      () => {
        const x = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        const v = R.int(0, 2);
        if (v === 0) return IN(`¿Qué volumen de H₂ (L, c.n.) se necesita para hidrogenar ${num(x)} mol de etileno?`, [22.4 * x], { tol: 0.05, show: num(22.4 * x), e: `C₂H₄ + H₂ → C₂H₆; ${num(x)} · 22,4 = ${num(22.4 * x)} L` });
        if (v === 1) return IN(`¿Qué volumen de H₂ (L, c.n.) se necesita para hidrogenar completamente ${num(x)} mol de acetileno?`, [44.8 * x], { tol: 0.05, show: num(44.8 * x), e: `C₂H₂ + 2H₂ → C₂H₆; ${num(2 * x)} · 22,4 = ${num(44.8 * x)} L` });
        return IN(`¿Qué masa de Br₂ (g) reacciona con ${num(x)} mol de etileno? (M(Br₂) = 160)`, [160 * x], { tol: 0.05, show: num(160 * x), e: `1 : 1 → ${num(x)} · 160 = ${num(160 * x)} g` });
      },
    ],
  });

  // ---------- 4. Arenos ----------
  tema({
    materia: 'qui', id: 'arenos', titulo: 'Arenos (benceno)', ru: 'Арены', icono: '⬡',
    teoria: [
      'Fórmula general CₙH₂ₙ₋₆; benceno C₆H₆, tolueno C₆H₅CH₃',
      'Carbonos sp², anillo plano, ángulos 120°, sistema π común de 6 electrones',
      'Aunque es insaturado, el benceno prefiere la SUSTITUCIÓN: halogenación (FeBr₃), nitración (HNO₃ + H₂SO₄)',
      'Adición en condiciones duras: + 3H₂ → ciclohexano; + 3Cl₂ (luz) → hexaclorociclohexano',
      'No decolora el agua de bromo ni el KMnO₄; el tolueno sí oxida → ácido benzoico',
      'Zelinski: 3 C₂H₂ →(C act., t) C₆H₆',
    ],
    ej: [
      C('Fórmula del benceno', [fm('C6H6'), fm('C6H12'), fm('C6H14'), fm('C6H5OH')]),
      C('Reacción más típica del benceno', ['Sustitución', 'Adición de agua', 'Polimerización', 'Hidrólisis']),
      C('Benceno + HNO₃ (H₂SO₄) →', ['Nitrobenceno', 'Anilina', 'Fenol', 'Tolueno']),
      C('Tolueno + KMnO₄ (calor) →', ['Ácido benzoico', 'Benceno', 'Fenol', 'Metanol']),
      C('Trimerización del acetileno (Zelinski) da...', ['Benceno', 'Tolueno', 'Etileno', 'Ciclohexano']),
      C('Hibridación de los carbonos del benceno', ['sp²', 'sp³', 'sp', 'sp³ y sp²']),
      TF('El benceno decolora el agua de bromo', false),
      TF('Benceno + 3H₂ → ciclohexano', true),
      IN('Masa molar del benceno (g/mol)', 78),
      IN('Masa molar del tolueno C₇H₈ (g/mol)', 92),
      IN('¿Cuántos átomos de hidrógeno tiene el tolueno?', 8),
    ],
    gen: [
      () => {
        const n = R.int(6, 10);
        return IN(`Masa molar del areno ${fm(CH(n, 2 * n - 6))} (g/mol)`, 14 * n - 6, { e: `12·${n} + ${2 * n - 6} = ${14 * n - 6}` });
      },
      () => {
        const x = R.pick([0.5, 1, 2, 3, 4, 5]);
        return IN(`¿Qué volumen de acetileno (L, c.n.) se necesita para obtener ${num(x)} mol de benceno?`, [67.2 * x], { tol: 0.05, show: num(67.2 * x), e: `3C₂H₂ → C₆H₆; ${num(3 * x)} mol · 22,4 = ${num(67.2 * x)} L` });
      },
      () => {
        const k = R.pick([0.5, 1, 2, 3]);
        return IN(`¿Qué masa de benceno (g) se obtiene de ${num(3 * k)} mol de acetileno?`, [78 * k], { tol: 0.05, show: num(78 * k), e: `${num(3 * k)} / 3 = ${num(k)} mol · 78 = ${num(78 * k)} g` });
      },
    ],
  });

  // ---------- 5. Alcoholes y fenoles ----------
  const ALC = [['metanol', 'CH3OH', ['CH3OH', 'CH4O']], ['etanol', 'C2H5OH', ['C2H5OH', 'C2H6O']], ['propanol', 'C3H7OH', ['C3H7OH', 'C3H8O']], ['butanol', 'C4H9OH', ['C4H9OH', 'C4H10O']]];
  tema({
    materia: 'qui', id: 'alcoholes', titulo: 'Alcoholes y fenoles', ru: 'Спирты и фенолы', icono: '–OH',
    teoria: [
      'Alcoholes saturados monohídricos: CₙH₂ₙ₊₁OH; grupo –OH (hidroxilo)',
      'Metanol (¡muy tóxico!), etanol, etilenglicol (2 OH), glicerina (3 OH)',
      '2ROH + 2Na → 2RONa + H₂',
      'Deshidratación (H₂SO₄, >140 °C): C₂H₅OH → C₂H₄ + H₂O',
      'Oxidación con CuO: alcohol primario → aldehído',
      'Polialcoholes + Cu(OH)₂ → disolución azul intensa',
      'Fenol C₆H₅OH: más ácido que el etanol (reacciona con NaOH); + FeCl₃ → violeta; + agua de bromo → precipitado blanco',
    ],
    ej: [
      C('Reacción cualitativa de la glicerina', ['Cu(OH)₂ → azul intenso', 'FeCl₃ → violeta', 'Espejo de plata', 'Yodo → azul']),
      C('Fenol + FeCl₃ →', ['Color violeta', 'Precipitado blanco', 'Color azul', 'Espejo de plata']),
      C('Deshidratación intramolecular del etanol da...', ['Etileno', 'Etano', 'Acetaldehído', 'Éter dietílico']),
      C('Etanol + CuO (calor) →', ['Acetaldehído', 'Ácido acético', 'Etileno', 'Metanol']),
      C('Alcohol muy tóxico', ['Metanol', 'Etanol', 'Glicerina', 'Propanol']),
      C('¿Cuántos grupos OH tiene la glicerina?', ['3', '2', '1', '4']),
      TF('El fenol reacciona con NaOH y el etanol no', true, 'El fenol es más ácido por la influencia del anillo bencénico.'),
      TF('Los alcoholes son isómeros de clase de los éteres', true, 'Por ejemplo C₂H₅OH y CH₃–O–CH₃.'),
      IN('Masa molar del etanol (g/mol)', 46),
      IN('Masa molar de la glicerina C₃H₅(OH)₃ (g/mol)', 92),
      PR('Une el nombre con la fórmula', [['Metanol', fm('CH3OH')], ['Etanol', fm('C2H5OH')], ['Glicerina', fm('C3H5(OH)3')], ['Fenol', fm('C6H5OH')]]),
    ],
    gen: [
      () => {
        const n = R.int(1, 8);
        return IN(`Masa molar del alcohol ${fm(n === 1 ? 'CH3OH' : `C${n}H${2 * n + 1}OH`)} (g/mol)`, 14 * n + 18, { e: `14n + 18 = ${14 * n + 18}` });
      },
      () => {
        const [nom, f, ans] = R.pick(ALC);
        return IN(`Escribe la fórmula del ${nom}`, ans, { kind: 'chem', hint: 'Ej.: C2H5OH', show: fm(f) });
      },
      () => {
        const x = R.pick([0.2, 0.4, 0.5, 1, 2, 3, 4]);
        return IN(`¿Qué volumen de H₂ (L, c.n.) se desprende al reaccionar ${num(x)} mol de etanol con sodio en exceso?`, [11.2 * x], { tol: 0.05, show: num(11.2 * x),
          e: `2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂; n(H₂) = ${num(x / 2)} mol · 22,4 = ${num(11.2 * x)} L` });
      },
      () => {
        const k = R.pick([0.5, 1, 2, 3]);
        return IN(`¿Qué masa de etileno (g) se obtiene por deshidratación de ${num(46 * k)} g de etanol?`, [28 * k], { tol: 0.05, show: num(28 * k), e: `n = ${num(46 * k)} / 46 = ${num(k)} mol; m = ${num(k)} · 28 = ${num(28 * k)} g` });
      },
    ],
  });

  // ---------- 6. Aldehídos, ácidos y ésteres ----------
  const ACIDOS = [['fórmico', 'formiato'], ['acético', 'acetato'], ['propiónico', 'propionato'], ['butírico', 'butirato']];
  const ALQ = [['metílico', 'metilo'], ['etílico', 'etilo'], ['propílico', 'propilo']];
  tema({
    materia: 'qui', id: 'carbonilos', titulo: 'Aldehídos, ácidos y ésteres', ru: 'Альдегиды, кислоты, сложные эфиры', icono: 'COOH',
    teoria: [
      'Aldehídos: grupo –CHO; saturados CₙH₂ₙO',
      'Espejo de plata: R–CHO + Ag₂O (amoniacal) → R–COOH + 2Ag↓',
      'Con Cu(OH)₂ al calentar: precipitado rojo ladrillo de Cu₂O',
      'Ácidos carboxílicos: grupo –COOH; saturados monobásicos CₙH₂ₙ₊₁COOH',
      'Esterificación: ácido + alcohol ⇄ éster + agua (H₂SO₄ conc.)',
      'Grasas: ésteres de la glicerina y ácidos grasos superiores',
      'Hidrólisis alcalina de las grasas = saponificación → glicerina + jabones',
    ],
    ej: [
      C('Formalina es una disolución acuosa de...', ['Metanal (formaldehído)', 'Etanal', 'Metanol', 'Ácido fórmico']),
      C('El vinagre es una disolución de...', ['Ácido acético', 'Ácido fórmico', 'Etanol', 'Acetaldehído']),
      C('El acetato de etilo se obtiene de...', ['Ácido acético y etanol', 'Ácido fórmico y metanol', 'Etanal y etanol', 'Ácido acético y metanol']),
      C('Productos de la saponificación de una grasa', ['Glicerina y sales de ácidos grasos (jabón)', 'Glicerina y agua', 'Etanol y ácido', 'Glucosa']),
      C('Oxidación del acetaldehído da...', ['Ácido acético', 'Etanol', 'Etileno', 'Acetona']),
      C('Precipitado al calentar un aldehído con Cu(OH)₂', ['Rojo ladrillo (Cu₂O)', 'Azul', 'Blanco', 'Negro']),
      TF('El ácido fórmico da la reacción del espejo de plata', true, 'Contiene un grupo aldehído en su estructura.'),
      TF('La esterificación es una reacción reversible', true),
      IN('Masa molar del ácido acético CH₃COOH (g/mol)', 60),
      PR('Une el grupo funcional con la clase', [['–OH', 'Alcoholes'], ['–CHO', 'Aldehídos'], ['–COOH', 'Ácidos carboxílicos'], ['–COO–', 'Ésteres'], ['–NH₂', 'Aminas']]),
    ],
    gen: [
      () => {
        const n = R.int(1, 6);
        return IN(`Masa molar del aldehído ${fm(`C${n === 1 ? '' : n}H${2 * n}O`)} (g/mol)`, 14 * n + 16, { e: `14n + 16 = ${14 * n + 16}` });
      },
      () => {
        const n = R.int(0, 5);
        const f = n === 0 ? 'HCOOH' : n === 1 ? 'CH3COOH' : `C${n}H${2 * n + 1}COOH`;
        return IN(`Masa molar del ácido ${fm(f)} (g/mol)`, 14 * n + 46, { e: `14n + 46 = ${14 * n + 46}` });
      },
      () => {
        const x = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]);
        return IN(`¿Qué masa de plata (g) se forma en la reacción del espejo de plata con ${num(x)} mol de etanal? (Ar(Ag) = 108)`, [216 * x], { tol: 0.05, show: num(216 * x),
          e: `1 mol de aldehído → 2 mol de Ag: ${num(2 * x)} · 108 = ${num(216 * x)} g` });
      },
      () => {
        const [ac, est] = R.pick(ACIDOS); const [al, rad] = R.pick(ALQ);
        const ok = `${est[0].toUpperCase() + est.slice(1)} de ${rad}`;
        const dist = R.shuffle([
          ...ACIDOS.filter(x => x[1] !== est).map(x => `${x[1][0].toUpperCase() + x[1].slice(1)} de ${rad}`),
          ...ALQ.filter(x => x[1] !== rad).map(x => `${est[0].toUpperCase() + est.slice(1)} de ${x[1]}`),
        ]).slice(0, 3);
        return C(`Ácido ${ac} + alcohol ${al} → ?`, [ok, ...dist]);
      },
    ],
  });

  // ---------- 7. Carbohidratos, aminas, proteínas ----------
  tema({
    materia: 'qui', id: 'biomol', titulo: 'Carbohidratos, aminas y proteínas', ru: 'Углеводы, амины, белки', icono: 'NH₂',
    teoria: [
      'Glucosa C₆H₁₂O₆: aldehído-alcohol; da el espejo de plata; isómero de la fructosa',
      'Sacarosa C₁₂H₂₂O₁₁ = glucosa + fructosa',
      'Almidón y celulosa: (C₆H₁₀O₅)ₙ;  almidón + I₂ → azul',
      'Fermentación alcohólica: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
      'Aminas: derivados del NH₃, propiedades básicas; anilina C₆H₅NH₂',
      'Aminoácidos: –NH₂ y –COOH → anfóteros; forman enlaces peptídicos',
      'Proteínas: reacción biuret (violeta), xantoproteica (amarillo con HNO₃)',
    ],
    ej: [
      C('Almidón + yodo →', ['Color azul', 'Color rojo', 'Precipitado blanco', 'Espejo de plata']),
      C('Reacción biuret de las proteínas da color...', ['Violeta', 'Amarillo', 'Azul', 'Rojo']),
      C('Fórmula de la glicina', [fm('NH2CH2COOH'), fm('CH3NH2'), fm('C6H5NH2'), fm('CH3COOH')]),
      C('Fórmula de la anilina', [fm('C6H5NH2'), fm('C6H5OH'), fm('C6H5NO2'), fm('CH3NH2')]),
      C('Isómero de la glucosa', ['Fructosa', 'Sacarosa', 'Almidón', 'Ribosa']),
      C('Productos de la fermentación alcohólica de la glucosa', ['Etanol y CO₂', 'Ácido láctico', 'Etanol y H₂', 'Ácido acético y agua']),
      TF('Los aminoácidos son compuestos anfóteros', true),
      TF('Las aminas tienen propiedades ácidas', false, 'Son bases (como el amoníaco).'),
      IN('Masa molar de la glucosa (g/mol)', 180),
      IN('Masa molar de la sacarosa (g/mol)', 342),
      IN('Masa molar de la glicina NH₂CH₂COOH (g/mol)', 75),
    ],
    gen: [
      () => {
        const x = R.pick([0.5, 1, 1.5, 2, 3, 4]);
        const v = R.int(0, 1);
        if (v === 0) return IN(`¿Qué masa de etanol (g) se obtiene por fermentación de ${num(x)} mol de glucosa?`, [92 * x], { tol: 0.05, show: num(92 * x), e: `C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂; ${num(2 * x)} mol · 46 = ${num(92 * x)} g` });
        return IN(`¿Qué volumen de CO₂ (L, c.n.) se libera en la fermentación de ${num(180 * x)} g de glucosa?`, [44.8 * x], { tol: 0.05, show: num(44.8 * x), e: `n = ${num(x)} mol; CO₂: ${num(2 * x)} mol · 22,4 = ${num(44.8 * x)} L` });
      },
      () => {
        const n = R.int(2, 4);
        return IN(`¿Cuántos dipéptidos distintos se pueden formar con ${n} aminoácidos diferentes (se permite repetir)?`, n * n, { e: `${n} · ${n} = ${n * n} (el orden importa)` });
      },
    ],
  });

  // ---------- 8. Cálculos ----------
  tema({
    materia: 'qui', id: 'calculos', titulo: 'Cálculos químicos', ru: 'Расчётные задачи', icono: 'n=m/M',
    teoria: [
      'n = m / M;   V = n · Vm;   Vm = 22,4 L/mol (c.n.)',
      'N = n · Nₐ;   Nₐ = 6,02·10²³ mol⁻¹',
      'ω(E) = k · Ar(E) / Mr · 100 %',
      'Densidad relativa: D = M₁ / M₂;   M = 2·D(H₂);   M = 29·D(aire)',
      'Masas atómicas: H 1, C 12, N 14, O 16, Cl 35,5',
      'Para hallar la fórmula: x : y = ω(C)/12 : ω(H)/1',
    ],
    ej: [
      C('¿Qué volumen ocupa 1 mol de cualquier gas en c.n.?', ['22,4 L', '1 L', '6,02 L', '29 L']),
      C('Un hidrocarburo con ω(C) = 85,7 % y D(H₂) = 14 es...', ['Etileno C₂H₄', 'Etano C₂H₆', 'Acetileno C₂H₂', 'Propeno C₃H₆'], 'M = 28; para CₙH₂ₙ ω(C) = 85,7 % → C₂H₄.'),
      IN('¿Cuántos moles hay en 88 g de CO₂?', 2, { e: 'M(CO₂) = 44; 88/44 = 2' }),
      IN('¿Qué masa (g) tienen 11,2 L de metano (c.n.)?', 8, { e: 'n = 0,5 mol; m = 0,5 · 16 = 8 g' }),
      IN('Masa molar de un gas con D(aire) = 2 (g/mol)', 58, { e: '29 · 2 = 58' }),
    ],
    gen: [
      () => {
        const [f, nom] = R.pick(COMP);
        return IN(`Masa molar de ${nom} ${fm(f)} (g/mol)`, molar(f), { tol: 0.01, show: num(molar(f)), e: `M(${fm(f)}) = ${num(molar(f))} g/mol` });
      },
      () => {
        const [f, nom] = R.pick(COMP); const M = molar(f);
        const k = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        return IN(`¿Cuántos moles hay en ${num(M * k)} g de ${nom}?`, [k], { tol: 0.002, show: num(k), e: `n = m/M = ${num(M * k)} / ${num(M)} = ${num(k)} mol` });
      },
      () => {
        const [f, nom] = R.pick(GASES); const M = molar(f);
        const k = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 3]);
        return IN(`¿Qué volumen (L, c.n.) ocupan ${num(M * k)} g de ${nom}?`, [22.4 * k], { tol: 0.02, show: num(22.4 * k), e: `n = ${num(M * k)}/${M} = ${num(k)} mol; V = ${num(k)} · 22,4 = ${num(22.4 * k)} L` });
      },
      () => {
        const [f, nom] = R.pick(COMP); const a = atoms(f); const M = molar(f);
        const el = R.pick(Object.keys(a).filter(e => e !== 'H' || Math.random() < 0.3));
        const w = a[el] * AR[el] / M * 100;
        return IN(`Fracción de masa de ${el} en ${nom} ${fm(f)} (%, con un decimal)`, [w], { tol: 0.15, show: num(Math.round(w * 10) / 10),
          e: `ω = ${a[el]}·${num(AR[el])} / ${num(M)} · 100 % ≈ ${num(Math.round(w * 10) / 10)} %` });
      },
      () => {
        const n = R.int(1, 8); const D = 7 * n + 1;
        return IN(`Un alcano tiene densidad relativa respecto al hidrógeno D(H₂) = ${D}. Escribe su fórmula`, forms(n, 2 * n + 2), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n + 2)),
          e: `M = 2 · ${D} = ${2 * D}; 14n + 2 = ${2 * D} → n = ${n}` });
      },
      () => {
        const n = R.int(2, 6);
        return IN(`Un hidrocarburo tiene ω(C) = 85,7 % y D(H₂) = ${7 * n}. Escribe su fórmula`, forms(n, 2 * n), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n)),
          e: `x : y = 85,7/12 : 14,3/1 = 1 : 2 → (CH₂)ₙ; M = ${14 * n} → n = ${n}` });
      },
      () => {
        const [f, nom] = R.pick(GASES); const M = molar(f);
        return IN(`Densidad relativa del ${nom} respecto al hidrógeno D(H₂)`, [M / 2], { tol: 0.01, show: num(M / 2), e: `D = ${M} / 2 = ${num(M / 2)}` });
      },
    ],
  });
})();
