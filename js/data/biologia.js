'use strict';
// ===== BIOLOGÍA · 10 класс (Общая биология) =====
(function () {
  const COMP_ADN = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const TRANSC = { A: 'U', T: 'A', G: 'C', C: 'G' };
  const ANTI = { A: 'U', U: 'A', G: 'C', C: 'G' };
  const seq = (n, L) => Array.from({ length: n }, () => R.pick(L)).join('');
  const grp = s => s.match(/.{1,3}/g).join('-');
  const mapS = (s, m) => s.split('').map(c => m[c]).join('');
  const HINT_ADN = 'Letras A T G C (o А Т Г Ц)';
  const HINT_ARN = 'Letras A U G C (o А У Г Ц)';

  // ---------- 1. Composición química ----------
  tema({
    materia: 'bio', id: 'quimcel', titulo: 'Química de la célula', ru: 'Химический состав клетки', icono: '💧',
    teoria: [
      'Macroelementos: O, C, H, N (≈ 98 %), además P, S, K, Na, Ca, Mg, Cl, Fe',
      'Agua: 70–80 % de la masa celular; disolvente, transporte, termorregulación',
      'Proteínas: polímeros de 20 tipos de aminoácidos unidos por enlaces peptídicos',
      'Estructuras de la proteína: primaria (secuencia), secundaria (hélice α), terciaria (glóbulo), cuaternaria (varias cadenas)',
      'Carbohidratos: monosacáridos (glucosa, ribosa), disacáridos (sacarosa), polisacáridos (almidón, glucógeno, celulosa, quitina)',
      'Lípidos: energía (1 g → 38,9 kJ), membranas, hormonas',
      '1 g de proteínas o carbohidratos → 17,6 kJ',
      'Fe — hemoglobina; Mg — clorofila; I — hormonas tiroideas',
    ],
    ej: [
      C('Monómeros de las proteínas', ['Aminoácidos', 'Nucleótidos', 'Glucosa', 'Ácidos grasos']),
      C('Enlace entre aminoácidos en una proteína', ['Peptídico', 'De hidrógeno', 'Iónico', 'Glucosídico']),
      C('Polisacárido de reserva en los animales', ['Glucógeno', 'Almidón', 'Celulosa', 'Sacarosa']),
      C('Forma la pared celular de las plantas', ['Celulosa', 'Quitina', 'Glucógeno', 'Peptidoglucano']),
      C('La estructura primaria de una proteína es...', ['La secuencia de aminoácidos', 'La hélice α', 'El glóbulo', 'La unión de varias cadenas']),
      C('Al cocer un huevo, la proteína sufre...', ['Desnaturalización', 'Renaturalización', 'Replicación', 'Hidrólisis del ADN']),
      C('¿Qué elemento forma parte de la clorofila?', ['Mg', 'Fe', 'Cu', 'I']),
      C('¿Qué elemento forma parte de la hemoglobina?', ['Fe', 'Mg', 'Ca', 'K']),
      C('¿Cuánta energía libera 1 g de grasa?', ['38,9 kJ', '17,6 kJ', '4,2 kJ', '100 kJ']),
      TF('La mayoría de las enzimas son proteínas', true),
      TF('La glucosa es un polisacárido', false, 'Es un monosacárido (C₆H₁₂O₆).'),
      TF('El agua es un buen disolvente porque sus moléculas son polares', true),
      IN('¿Cuántos tipos de aminoácidos forman las proteínas?', 20),
      IN('¿Cuántos carbonos tiene la molécula de glucosa?', 6, { e: 'C₆H₁₂O₆' }),
      PR('Une cada polisacárido con su función', [['Almidón', 'Reserva en plantas'], ['Glucógeno', 'Reserva en animales'], ['Celulosa', 'Pared celular vegetal'], ['Quitina', 'Exoesqueleto de artrópodos']]),
      PR('Une con el ruso', [['Proteína', 'белок'], ['Agua', 'вода'], ['Grasa', 'жир'], ['Enzima', 'фермент']]),
    ],
    gen: [
      () => {
        const g = R.int(2, 30), tipo = R.pick(['grasa', 'proteína', 'glucosa']);
        const k = tipo === 'grasa' ? 38.9 : 17.6;
        return IN(`¿Cuánta energía (kJ) se libera al oxidar completamente ${g} g de ${tipo}?`, [g * k], { tol: 0.06, show: num(g * k), e: `${g} · ${num(k)} kJ = ${num(g * k)} kJ` });
      },
      () => {
        const n = R.int(3, 300);
        return R.pick([
          IN(`Una proteína tiene ${n} aminoácidos en una cadena. ¿Cuántos enlaces peptídicos tiene?`, n - 1, { e: 'Enlaces = aminoácidos − 1' }),
          IN(`Al formarse un péptido de ${n} aminoácidos, ¿cuántas moléculas de agua se liberan?`, n - 1, { e: 'Cada enlace peptídico libera una molécula de H₂O: n − 1' }),
        ]);
      },
    ],
  });

  // ---------- 2. Ácidos nucleicos y ATP ----------
  tema({
    materia: 'bio', id: 'acnuc', titulo: 'ADN, ARN y ATP', ru: 'Нуклеиновые кислоты и АТФ', icono: '🧬',
    teoria: [
      'ADN: doble cadena; nucleótidos A, T, G, C (А, Т, Г, Ц); azúcar desoxirribosa',
      'ARN: cadena simple; A, U, G, C; azúcar ribosa',
      'Complementariedad: A–T (2 enlaces H), G–C (3 enlaces H); en ARN A–U',
      'Regla de Chargaff: A = T, G = C;  A + G = T + C = 50 %',
      'Distancia entre nucleótidos: 0,34 nm',
      'ATP = adenina + ribosa + 3 fosfatos; 2 enlaces macroérgicos (~40 kJ cada uno)',
      'Replicación del ADN: semiconservativa, en la interfase (periodo S)',
    ],
    ej: [
      C('Azúcar del ARN', ['Ribosa', 'Desoxirribosa', 'Glucosa', 'Fructosa']),
      C('Base nitrogenada que NO está en el ADN', ['Uracilo', 'Timina', 'Adenina', 'Citosina']),
      C('¿Cuántos enlaces de hidrógeno hay entre G y C?', ['3', '2', '1', '4']),
      C('La replicación del ADN se llama semiconservativa porque...', ['cada molécula nueva tiene una cadena vieja y una nueva', 'se conservan las dos cadenas viejas juntas', 'solo se copia la mitad del gen', 'se pierde la mitad de la información']),
      TF('El ATP contiene ribosa', true),
      TF('En el ARN la adenina se une con la timina', false, 'En el ARN la adenina se aparea con el uracilo.'),
      IN('¿Cuántos enlaces macroérgicos tiene el ATP?', 2),
      IN('¿Cuántos residuos de fosfato tiene el ATP?', 3),
      PR('Une cada molécula con su función', [['ARNm', 'Lleva la información al ribosoma'], ['ARNt', 'Transporta aminoácidos'], ['ARNr', 'Forma el ribosoma'], ['ADN', 'Guarda la información hereditaria']]),
    ],
    gen: [
      () => {
        const A = R.int(5, 45); const v = R.int(0, 2);
        if (v === 0) return IN(`En una molécula de ADN la adenina es el ${A} %. ¿Qué % es la guanina?`, 50 - A, { e: `A = T = ${A} %; G = C = (100 − ${2 * A})/2 = ${50 - A} %` });
        if (v === 1) return IN(`En una molécula de ADN la citosina es el ${A} %. ¿Qué % es la timina?`, 50 - A, { e: `C = G = ${A} %; A = T = (100 − ${2 * A})/2 = ${50 - A} %` });
        return IN(`En una molécula de ADN la timina es el ${A} %. ¿Qué % es la adenina?`, A, { e: 'Chargaff: A = T' });
      },
      () => {
        const N = 100 * R.int(2, 30); const a = 10 * R.int(1, N / 20 - 1);
        return IN(`Un fragmento de ADN tiene ${N} nucleótidos, de ellos ${a} son de adenina. ¿Cuántos son de guanina?`, (N - 2 * a) / 2,
          { e: `T = A = ${a}; G + C = ${N} − ${2 * a} = ${N - 2 * a}; G = ${(N - 2 * a) / 2}` });
      },
      () => {
        const a = R.int(10, 200), g = R.int(10, 200);
        return IN(`Un fragmento de ADN bicatenario tiene ${a} nucleótidos de adenina y ${g} de guanina. ¿Cuántos enlaces de hidrógeno hay entre las cadenas?`, 2 * a + 3 * g,
          { e: `${a} pares A–T × 2 + ${g} pares G–C × 3 = ${2 * a + 3 * g}` });
      },
      () => {
        const pares = 10 * R.int(3, 300);
        return IN(`Un fragmento de ADN bicatenario tiene ${2 * pares} nucleótidos en total. ¿Cuál es su longitud en nm?`, [pares * 0.34], { tol: 0.01, show: num(pares * 0.34),
          e: `${2 * pares} / 2 = ${pares} pares; ${pares} · 0,34 = ${num(pares * 0.34)} nm` });
      },
      () => {
        const s = seq(R.pick([9, 12]), ['A', 'T', 'G', 'C']);
        const c = mapS(s, COMP_ADN);
        return IN(`Escribe la cadena complementaria de ADN:<br><b class="seq">${grp(s)}</b>`, [c], { kind: 'dna', letras: 'ATGC', hint: HINT_ADN, show: grp(c), e: 'A ↔ T, G ↔ C' });
      },
      () => {
        const s = seq(R.pick([9, 12]), ['A', 'T', 'G', 'C']);
        const c = mapS(s, TRANSC);
        return IN(`Cadena molde de ADN:<br><b class="seq">${grp(s)}</b><br>Escribe el ARNm que se transcribe`, [c], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: grp(c), e: 'A → U, T → A, G → C, C → G' });
      },
    ],
  });

  // ---------- 3. Biosíntesis de proteínas ----------
  tema({
    materia: 'bio', id: 'biosint', titulo: 'Síntesis de proteínas', ru: 'Биосинтез белка. Генетический код', icono: '🔗',
    teoria: [
      'Transcripción: ADN → ARNm (en el núcleo)',
      'Traducción: ARNm → proteína (en el ribosoma)',
      'Codón (триплет) = 3 nucleótidos = 1 aminoácido',
      '64 codones: 61 codifican aminoácidos y 3 son de parada (UAA, UAG, UGA)',
      'Propiedades del código: triplete, degenerado (redundante), específico, universal, no superpuesto',
      'Codón de inicio: AUG (metionina)',
      'El anticodón del ARNt es complementario al codón del ARNm',
    ],
    ej: [
      C('¿Dónde ocurre la traducción?', ['En el ribosoma', 'En el núcleo', 'En el lisosoma', 'En el aparato de Golgi']),
      C('¿Dónde ocurre la transcripción en eucariotas?', ['En el núcleo', 'En el ribosoma', 'En la membrana', 'En el lisosoma']),
      C('Un aminoácido puede ser codificado por varios codones. Esta propiedad es...', ['Degeneración (вырожденность)', 'Universalidad', 'Especificidad', 'Continuidad']),
      C('Codón de inicio', ['AUG', 'UAA', 'UGA', 'AAA']),
      C('Un mismo codón en bacterias y humanos codifica el mismo aminoácido. Propiedad:', ['Universalidad', 'Degeneración', 'Triplicidad', 'No superposición']),
      TF('Cada codón codifica un único aminoácido (o es de parada)', true, 'Esa propiedad es la especificidad.'),
      TF('El ARNt lleva el codón y el ARNm el anticodón', false, 'Al revés: el codón está en el ARNm y el anticodón en el ARNt.'),
      IN('¿Cuántos codones hay en total en el código genético?', 64),
      IN('¿Cuántos codones de parada hay?', 3),
      IN('¿Cuántos nucleótidos forman un codón?', 3),
      PR('Une el proceso con el lugar', [['Transcripción', 'Núcleo'], ['Traducción', 'Ribosoma'], ['Replicación', 'Núcleo (periodo S)'], ['Activación de aminoácidos', 'Citoplasma']]),
    ],
    gen: [
      () => {
        const n = R.int(20, 400); const v = R.int(0, 3);
        if (v === 0) return IN(`Una proteína tiene ${n} aminoácidos. ¿Cuántos nucleótidos tiene su ARNm? (sin codón de parada)`, 3 * n, { e: `${n} · 3 = ${3 * n}` });
        if (v === 1) return IN(`Una proteína tiene ${n} aminoácidos. ¿Cuántos nucleótidos hay en el gen (las dos cadenas del ADN)?`, 6 * n, { e: `ARNm: ${3 * n}; ADN bicatenario: ${3 * n} · 2 = ${6 * n}` });
        if (v === 2) return IN(`Una proteína tiene ${n} aminoácidos. ¿Cuántas moléculas de ARNt participan en su síntesis?`, n, { e: 'Cada ARNt trae un aminoácido.' });
        return IN(`Un ARNm tiene ${3 * n} nucleótidos (todos codificantes). ¿Cuántos aminoácidos tendrá la proteína?`, n, { e: `${3 * n} / 3 = ${n}` });
      },
      () => {
        const c = seq(3, ['A', 'U', 'G', 'C']);
        const a = mapS(c, ANTI);
        return IN(`Codón del ARNm: <b class="seq">${c}</b>. Escribe el anticodón del ARNt`, [a], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: a, e: 'A ↔ U, G ↔ C' });
      },
      () => {
        const t = seq(3, ['A', 'T', 'G', 'C']);
        const c = mapS(t, TRANSC);
        return IN(`Triplete de la cadena molde del ADN: <b class="seq">${t}</b>. Escribe el codón del ARNm`, [c], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: c, e: 'A → U, T → A, G → C, C → G' });
      },
      () => {
        const a = seq(3, ['A', 'U', 'G', 'C']);
        const c = mapS(a, ANTI);
        return IN(`Anticodón del ARNt: <b class="seq">${a}</b>. Escribe el codón del ARNm`, [c], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: c, e: 'Complementariedad: A ↔ U, G ↔ C' });
      },
    ],
  });

  // ---------- 4. Estructura de la célula ----------
  const MEMB = [['la mitocondria', 2], ['el cloroplasto', 2], ['el núcleo (envoltura)', 2], ['el lisosoma', 1], ['el aparato de Golgi', 1], ['el ribosoma', 0], ['el centríolo', 0], ['el retículo endoplasmático', 1], ['la vacuola', 1]];
  tema({
    materia: 'bio', id: 'celula', titulo: 'Estructura de la célula', ru: 'Строение клетки', icono: '🦠',
    teoria: [
      'Teoría celular: Schleiden y Schwann (1838–1839); Virchow: “toda célula procede de otra célula”',
      'Procariotas (bacterias): sin núcleo, ADN circular, ribosomas 70S, sin mitocondrias',
      'Eucariotas: núcleo, organelos membranosos, ribosomas 80S',
      'Dos membranas: núcleo, mitocondrias, cloroplastos (tienen ADN propio)',
      'Una membrana: RE, Golgi, lisosomas, vacuolas',
      'Sin membrana: ribosomas, centro celular (centríolos)',
      'Membrana: bicapa de lípidos con proteínas (modelo de mosaico fluido)',
    ],
    ej: [
      C('Orgánulo con ADN propio', ['Mitocondria', 'Ribosoma', 'Lisosoma', 'Aparato de Golgi']),
      C('Orgánulo sin membrana', ['Ribosoma', 'Lisosoma', 'Vacuola', 'Mitocondria']),
      C('Autores de la teoría celular', ['Schleiden y Schwann', 'Mendel y Morgan', 'Watson y Crick', 'Darwin y Wallace']),
      C('Captura de partículas sólidas por la célula', ['Fagocitosis', 'Pinocitosis', 'Difusión', 'Ósmosis']),
      C('Una gran vacuola central es típica de la célula...', ['Vegetal', 'Animal', 'Bacteriana', 'De hongo']),
      C('La membrana celular está formada principalmente por...', ['Una bicapa de lípidos con proteínas', 'Celulosa', 'Quitina', 'ADN']),
      TF('Las bacterias no tienen núcleo formado', true),
      TF('Los procariotas tienen mitocondrias', false, 'La energía se produce en la membrana; no tienen organelos membranosos.'),
      TF('La pared celular de los hongos contiene quitina', true),
      PR('Une cada orgánulo con su función', [['Mitocondria', 'Síntesis de ATP'], ['Ribosoma', 'Síntesis de proteínas'], ['Cloroplasto', 'Fotosíntesis'], ['Lisosoma', 'Digestión intracelular'], ['Aparato de Golgi', 'Empaqueta y secreta']]),
      PR('Une con el ruso', [['Núcleo', 'ядро'], ['Mitocondria', 'митохондрия'], ['Ribosoma', 'рибосома'], ['Membrana', 'мембрана']]),
    ],
    gen: [
      () => {
        const [o, n] = R.pick(MEMB);
        return IN(`¿Cuántas membranas tiene ${o}?`, n, { e: 'Dos: núcleo, mitocondria, cloroplasto. Una: RE, Golgi, lisosoma, vacuola. Ninguna: ribosoma, centríolo.' });
      },
      () => {
        const F = [['Mitocondria', 'Síntesis de ATP'], ['Ribosoma', 'Síntesis de proteínas'], ['Cloroplasto', 'Fotosíntesis'], ['Lisosoma', 'Digestión intracelular'], ['Aparato de Golgi', 'Empaquetar y secretar sustancias'], ['Centríolos', 'Forman el huso de división'], ['RE rugoso', 'Síntesis y transporte de proteínas']];
        const [o, f] = R.pick(F);
        const otros = R.shuffle(F.filter(x => x[0] !== o)).slice(0, 3).map(x => x[1]);
        return C(`Función principal: ${o}`, [f, ...otros]);
      },
    ],
  });

  // ---------- 5. Metabolismo ----------
  tema({
    materia: 'bio', id: 'metab', titulo: 'Energía y fotosíntesis', ru: 'Обмен веществ. Фотосинтез', icono: '☀️',
    teoria: [
      'Anabolismo (asimilación, пластический обмен) y catabolismo (disimilación, энергетический обмен)',
      'Etapa preparatoria: polímeros → monómeros, la energía se disipa como calor',
      'Glucólisis (citoplasma): glucosa → 2 ácido pirúvico (PVK) + 2 ATP',
      'Etapa aeróbica (mitocondrias): 2 PVK + 6 O₂ → 6 CO₂ + 6 H₂O + 36 ATP',
      'Total de 1 glucosa: 38 ATP; consume 6 O₂ y desprende 6 CO₂',
      'Fermentación láctica: glucosa → 2 ácido láctico + 2 ATP',
      'Fotosíntesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      'Fase luminosa (tilacoides): fotólisis del agua → O₂; se forman ATP y NADPH',
      'Fase oscura (estroma): ciclo de Calvin, se fija CO₂ → glucosa',
    ],
    ej: [
      C('¿Dónde ocurre la glucólisis?', ['Citoplasma', 'Mitocondria', 'Núcleo', 'Ribosoma']),
      C('¿De dónde procede el O₂ de la fotosíntesis?', ['Del agua (fotólisis)', 'Del CO₂', 'De la glucosa', 'Del aire']),
      C('¿Dónde ocurre la fase oscura?', ['Estroma del cloroplasto', 'Tilacoides', 'Citoplasma', 'Mitocondria']),
      C('Producto final de la glucólisis', ['Ácido pirúvico (PVK)', 'CO₂ y H₂O', 'Glucosa', 'Almidón']),
      C('Total de ATP al oxidar completamente 1 molécula de glucosa', ['38', '2', '36', '18']),
      TF('La fase oscura solo ocurre de noche', false, 'No necesita luz directamente, pero ocurre también de día.'),
      TF('En la fermentación láctica se forman 2 ATP por glucosa', true),
      IN('¿Cuántas moléculas de O₂ se necesitan para oxidar 1 glucosa?', 6),
      IN('¿Cuántas moléculas de ATP da la glucólisis de 1 glucosa?', 2),
      PR('Une cada proceso con su lugar', [['Fase luminosa', 'Tilacoides'], ['Fase oscura', 'Estroma'], ['Glucólisis', 'Citoplasma'], ['Ciclo de Krebs', 'Matriz mitocondrial']]),
    ],
    gen: [
      () => {
        const n = R.int(2, 30); const v = R.int(0, 3);
        if (v === 0) return IN(`Se oxidan completamente ${n} moléculas de glucosa. ¿Cuántas moléculas de ATP se forman?`, 38 * n, { e: `${n} · 38 = ${38 * n}` });
        if (v === 1) return IN(`Se oxidan completamente ${n} moléculas de glucosa. ¿Cuántas moléculas de O₂ se consumen?`, 6 * n, { e: `${n} · 6 = ${6 * n}` });
        if (v === 2) return IN(`En la glucólisis entran ${n} moléculas de glucosa. ¿Cuántas moléculas de ácido pirúvico se forman?`, 2 * n, { e: `${n} · 2 = ${2 * n}` });
        return IN(`Solo ocurre la glucólisis de ${n} moléculas de glucosa (sin O₂). ¿Cuántos ATP se forman?`, 2 * n, { e: `${n} · 2 = ${2 * n}` });
      },
      () => {
        const total = R.int(3, 15), comp = R.int(1, total - 1);
        const ans = total * 2 + comp * 36;
        return IN(`Entran en la disimilación ${total} moléculas de glucosa; de ellas solo ${comp} se oxidan completamente. ¿Cuántos ATP se forman en total?`, ans,
          { e: `Glucólisis: ${total} · 2 = ${total * 2}; etapa aeróbica: ${comp} · 36 = ${comp * 36}; total ${ans}` });
      },
      () => {
        const k = R.int(1, 20);
        return R.pick([
          IN(`Se formaron ${38 * k} moléculas de ATP por oxidación completa de glucosa. ¿Cuántas glucosas se gastaron?`, k, { e: `${38 * k} / 38 = ${k}` }),
          IN(`En la fotosíntesis se sintetizan ${k} moléculas de glucosa. ¿Cuántas moléculas de O₂ se liberan?`, 6 * k, { e: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂' }),
          IN(`En la fotosíntesis se sintetizan ${k} moléculas de glucosa. ¿Cuántas moléculas de CO₂ se absorben?`, 6 * k, { e: '6 CO₂ por glucosa' }),
        ]);
      },
    ],
  });

  // ---------- 6. División celular ----------
  const ORG = [['el ser humano', 46], ['el perro', 78], ['el maíz', 20], ['el guisante', 14], ['la mosca Drosophila', 8], ['el gato', 38], ['el trigo blando', 42], ['la patata', 48], ['la cebolla', 16], ['el chimpancé', 48]];
  tema({
    materia: 'bio', id: 'division', titulo: 'Mitosis y meiosis', ru: 'Деление клетки', icono: '✂️',
    teoria: [
      'n — juego de cromosomas; c — cantidad de ADN (cromátidas)',
      'Interfase: en el periodo S el ADN se duplica: 2n2c → 2n4c',
      'Mitosis: profase y metafase 2n4c → anafase 4n4c → 2 células 2n2c',
      'Meiosis I (reduccional): profase I con conjugación y crossing-over; tras ella cada célula n2c',
      'Meiosis II: metafase II n2c → anafase II 2n2c → 4 células nc',
      'En la profase I se forman n bivalentes',
      'Mitosis → células idénticas; meiosis → gametos (animales) o esporas (plantas)',
    ],
    ej: [
      C('¿Cuándo ocurre el crossing-over?', ['Profase I de la meiosis', 'Metafase de la mitosis', 'Anafase II', 'Interfase']),
      C('Los cromosomas se alinean en el ecuador en la...', ['Metafase', 'Profase', 'Anafase', 'Telofase']),
      C('¿Cuándo se duplica el ADN?', ['Interfase (periodo S)', 'Profase', 'Metafase', 'Telofase']),
      C('Fórmula de la célula en la anafase de la mitosis', ['4n4c', '2n4c', '2n2c', 'n2c']),
      C('Fórmula de cada célula al terminar la meiosis', ['nc', '2n2c', 'n2c', '2n4c']),
      TF('La mitosis produce células genéticamente idénticas', true),
      TF('La meiosis consiste en una sola división', false, 'Son dos divisiones seguidas, sin replicación entre ellas.'),
      IN('¿Cuántas células se forman de una célula al final de la meiosis?', 4),
      PR('Une cada fase con lo que ocurre', [['Profase', 'Se condensan los cromosomas'], ['Metafase', 'Placa ecuatorial'], ['Anafase', 'Cromátidas a los polos'], ['Telofase', 'Se forman los núcleos']]),
    ],
    gen: [
      () => {
        const [org, dn] = R.pick(ORG); const h = dn / 2;
        const F = [
          ['en la metafase de la mitosis', dn, 2 * dn, '2n4c'],
          ['en la anafase de la mitosis', 2 * dn, 2 * dn, '4n4c'],
          ['en cada célula hija tras la mitosis', dn, dn, '2n2c'],
          ['en la metafase I de la meiosis', dn, 2 * dn, '2n4c'],
          ['en la metafase II de la meiosis', h, dn, 'n2c'],
          ['en la anafase II de la meiosis (en cada célula)', dn, dn, '2n2c'],
          ['en un gameto', h, h, 'nc'],
          ['en la célula en G₁ (antes de la replicación)', dn, dn, '2n2c'],
        ];
        const [fase, chr, adn, f] = R.pick(F);
        if (Math.random() < 0.5) return IN(`En ${org} 2n = ${dn}. ¿Cuántos cromosomas hay ${fase}?`, chr, { e: `Fórmula: ${f}, con n = ${h}` });
        return IN(`En ${org} 2n = ${dn}. ¿Cuántas moléculas de ADN (cromátidas) hay ${fase}?`, adn, { e: `Fórmula: ${f}, con n = ${h}` });
      },
      () => {
        const [org, dn] = R.pick(ORG);
        return IN(`En ${org} 2n = ${dn}. ¿Cuántos bivalentes se forman en la profase I?`, dn / 2, { e: 'Cada bivalente es un par de homólogos: n.' });
      },
    ],
  });

  // ---------- 7. Genética ----------
  function cruce(p1, p2) {
    const res = [];
    for (const a of p1) for (const b of p2) res.push([a, b].sort().join('')); // 'AA','Aa','aa' ('A' < 'a')
    return res;
  }
  tema({
    materia: 'bio', id: 'genetica', titulo: 'Genética de Mendel', ru: 'Законы Менделя', icono: '🫛',
    teoria: [
      'Alelo dominante (A) se manifiesta también en el heterocigoto (Aa)',
      '1.ª ley (uniformidad): AA × aa → 100 % Aa',
      '2.ª ley (segregación): Aa × Aa → genotipos 1 : 2 : 1, fenotipos 3 : 1',
      'Cruce de prueba (анализирующее): con el homocigoto recesivo aa',
      '3.ª ley (herencia independiente): AaBb × AaBb → 9 : 3 : 3 : 1',
      'Nº de tipos de gametos = 2ⁿ, n = nº de genes en heterocigosis',
      'Dominancia incompleta: Aa × Aa → 1 : 2 : 1 también en fenotipo',
      'Morgan: los genes de un mismo cromosoma se heredan ligados',
    ],
    ej: [
      C('Aa × aa: proporción de fenotipos', ['1 : 1', '3 : 1', '1 : 2 : 1', '100 % dominante']),
      C('Homocigoto recesivo', ['aa', 'AA', 'Aa', 'AaBb']),
      C('Dominancia incompleta, Aa × Aa: fenotipos', ['1 : 2 : 1', '3 : 1', '1 : 1', '9 : 3 : 3 : 1']),
      C('Autor de la teoría cromosómica de la herencia', ['Morgan', 'Mendel', 'Darwin', 'Vavílov']),
      C('AaBb × AaBb: proporción de fenotipos', ['9 : 3 : 3 : 1', '1 : 1 : 1 : 1', '3 : 1', '1 : 2 : 1']),
      C('La hemofilia y el daltonismo se heredan...', ['Ligados al cromosoma X', 'Ligados al cromosoma Y', 'Como autosómicos dominantes', 'Sin relación con el sexo']),
      C('Madre portadora XᴴXʰ × padre sano XᴴY. ¿Probabilidad de que un hijo varón sea hemofílico?', ['50 %', '25 %', '0 %', '100 %'], 'Los hijos reciben la X de la madre: XᴴY o XʰY, 1 : 1.'),
      TF('El fenotipo depende del genotipo y del ambiente', true),
      TF('Un individuo Aa produce un solo tipo de gametos', false, 'Produce dos: A y a.'),
      IN('¿Cuántos tipos de gametos produce AaBb?', 4),
      IN('AaBb × AaBb: ¿cuántos genotipos distintos aparecen?', 9, { e: '3 genotipos por gen · 3 = 9' }),
      PR('Une el término con su definición', [['Genotipo', 'Conjunto de genes'], ['Fenotipo', 'Conjunto de rasgos'], ['Alelos', 'Variantes de un gen'], ['Homocigoto', 'AA o aa']]),
    ],
    gen: [
      () => {
        const L = ['A', 'B', 'C', 'D', 'E'].slice(0, R.int(2, 5));
        let het = 0;
        const g = L.map(x => { const t = R.int(0, 2); if (t === 1) het++; return t === 0 ? x + x : t === 1 ? x + x.toLowerCase() : x.toLowerCase() + x.toLowerCase(); }).join('');
        return IN(`¿Cuántos tipos de gametos produce un organismo ${g}?`, 2 ** het, { e: `Genes heterocigotos: ${het} → 2${'<sup>' + het + '</sup>'} = ${2 ** het}` });
      },
      () => {
        const G = ['AA', 'Aa', 'aa'];
        let p1 = R.pick(G), p2 = R.pick(G);
        const h = cruce(p1, p2);
        const q = R.int(0, 2);
        const cnt = q === 0 ? h.filter(x => x === 'aa').length : q === 1 ? h.filter(x => x !== 'aa').length : h.filter(x => x === 'Aa').length;
        const txt = ['tendrá fenotipo recesivo (aa)', 'tendrá fenotipo dominante', 'será heterocigota (Aa)'][q];
        return IN(`Cruce ${p1} × ${p2} (dominancia completa). ¿Qué % de la descendencia ${txt}?`, cnt * 25, { hint: 'Solo el número: 25', e: `Descendencia: ${h.join(', ')} → ${cnt}/4 = ${cnt * 25} %` });
      },
      () => {
        const k = R.int(2, 40); const N = 16 * k;
        const CL = [['amarillas y lisas (A_B_)', 9], ['amarillas y rugosas (A_bb)', 3], ['verdes y lisas (aaB_)', 3], ['verdes y rugosas (aabb)', 1]];
        const [cl, f] = R.pick(CL);
        return IN(`Guisantes: amarillo (A) > verde (a), liso (B) > rugoso (b). Cruce AaBb × AaBb, se obtienen ${N} semillas. ¿Cuántas se esperan ${cl}?`, f * k,
          { e: `Proporción 9 : 3 : 3 : 1 → ${f}/16 · ${N} = ${f * k}` });
      },
      () => {
        const k = R.int(5, 60); const N = 4 * k;
        return R.pick([
          IN(`Aa × Aa da ${N} descendientes. ¿Cuántos se esperan con fenotipo recesivo?`, k, { e: `1/4 · ${N} = ${k}` }),
          IN(`Aa × Aa da ${N} descendientes. ¿Cuántos se esperan heterocigotos?`, 2 * k, { e: `2/4 · ${N} = ${2 * k}` }),
          IN(`Aa × aa da ${N} descendientes. ¿Cuántos se esperan con fenotipo dominante?`, 2 * k, { e: `1/2 · ${N} = ${2 * k}` }),
        ]);
      },
    ],
  });
})();
