'use strict';
// ===== BIOLOGÍA · 10 класс (Общая биология) =====
(function () {
  const COMP_ADN = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const TRANSC = { A: 'U', T: 'A', G: 'C', C: 'G' };
  const ANTI = { A: 'U', U: 'A', G: 'C', C: 'G' };
  const seq = (n, Ls) => Array.from({ length: n }, () => R.pick(Ls)).join('');
  const grp = s => s.match(/.{1,3}/g).join('-');
  const mapS = (s, m) => s.split('').map(c => m[c]).join('');
  const CYR = { A: 'А', T: 'Т', G: 'Г', C: 'Ц', U: 'У' };
  const cyr = s => s.replace(/[ATGCU]/g, c => CYR[c]); // en ruso se escriben А Т Г Ц У
  const HINT_ADN = L('Letras A T G C (o А Т Г Ц)', 'Буквы А Т Г Ц (или A T G C)');
  const HINT_ARN = L('Letras A U G C (o А У Г Ц)', 'Буквы А У Г Ц (или A U G C)');
  const HINT_PCT = L('Solo el número: 25', 'Только число: 25');

  // ---------- 1. Química de la célula ----------
  tema({
    materia: 'bio', id: 'quimcel', titulo: L('Química de la célula', 'Химический состав клетки'), icono: '💧',
    teoria: [
      L('Macroelementos: O, C, H, N (≈ 98 %), además P, S, K, Na, Ca, Mg, Cl, Fe', 'Макроэлементы: O, C, H, N (≈ 98 %), а также P, S, K, Na, Ca, Mg, Cl, Fe'),
      L('Agua: 70–80 % de la masa celular; solvente, transporte, regulación térmica', 'Вода: 70–80 % массы клетки; растворитель, транспорт, терморегуляция'),
      L('Proteínas: polímeros de 20 tipos de aminoácidos unidos por enlaces peptídicos', 'Белки: полимеры из 20 видов аминокислот, связанных пептидными связями'),
      L('Estructuras de la proteína: primaria (secuencia), secundaria (hélice α), terciaria (glóbulo), cuaternaria (varias cadenas)', 'Структуры белка: первичная (последовательность), вторичная (α-спираль), третичная (глобула), четвертичная (несколько цепей)'),
      L('Hidratos de carbono: monosacáridos (glucosa, ribosa), disacáridos (sacarosa), polisacáridos (almidón, glucógeno, celulosa, quitina)', 'Углеводы: моносахариды (глюкоза, рибоза), дисахариды (сахароза), полисахариды (крахмал, гликоген, целлюлоза, хитин)'),
      L('Lípidos: energía (1 g → 38,9 kJ), membranas, hormonas', 'Липиды: энергия (1 г → 38,9 кДж), мембраны, гормоны'),
      L('1 g de proteínas o hidratos de carbono → 17,6 kJ', '1 г белков или углеводов → 17,6 кДж'),
      L('Fe — hemoglobina; Mg — clorofila; I — hormonas tiroideas', 'Fe — гемоглобин; Mg — хлорофилл; I — гормоны щитовидной железы'),
    ],
    ej: [
      C(L('Monómeros de las proteínas', 'Мономеры белков'), [L('Aminoácidos', 'Аминокислоты'), L('Nucleótidos', 'Нуклеотиды'), L('Glucosa', 'Глюкоза'), L('Ácidos grasos', 'Жирные кислоты')]),
      C(L('Enlace entre aminoácidos en una proteína', 'Связь между аминокислотами в белке'), [L('Peptídico', 'Пептидная'), L('Puente de hidrógeno', 'Водородная'), L('Iónico', 'Ионная'), L('Glucosídico', 'Гликозидная')]),
      C(L('Polisacárido de reserva en los animales', 'Запасной полисахарид животных'), [L('Glucógeno', 'Гликоген'), L('Almidón', 'Крахмал'), L('Celulosa', 'Целлюлоза'), L('Sacarosa', 'Сахароза')]),
      C(L('Forma la pared celular de las plantas', 'Образует клеточную стенку растений'), [L('Celulosa', 'Целлюлоза'), L('Quitina', 'Хитин'), L('Glucógeno', 'Гликоген'), L('Mureína', 'Муреин')]),
      C(L('La estructura primaria de una proteína es...', 'Первичная структура белка — это...'), [L('La secuencia de aminoácidos', 'Последовательность аминокислот'), L('La hélice α', 'α-спираль'), L('El glóbulo', 'Глобула'), L('La unión de varias cadenas', 'Объединение нескольких цепей')]),
      C(L('Al hervir un huevo, la proteína sufre...', 'При варке яйца белок подвергается...'), [L('Desnaturalización', 'Денатурации'), L('Renaturalización', 'Ренатурации'), L('Replicación', 'Репликации'), L('Hidrólisis del ADN', 'Гидролизу ДНК')]),
      C(L('¿Qué elemento forma parte de la clorofila?', 'Какой элемент входит в состав хлорофилла?'), ['Mg', 'Fe', 'Cu', 'I']),
      C(L('¿Qué elemento forma parte de la hemoglobina?', 'Какой элемент входит в состав гемоглобина?'), ['Fe', 'Mg', 'Ca', 'K']),
      C(L('¿Cuánta energía libera 1 g de grasa?', 'Сколько энергии выделяет 1 г жира?'), [L('38,9 kJ', '38,9 кДж'), L('17,6 kJ', '17,6 кДж'), L('4,2 kJ', '4,2 кДж'), L('100 kJ', '100 кДж')]),
      TF(L('La mayoría de las enzimas son proteínas', 'Большинство ферментов — белки'), true),
      TF(L('La glucosa es un polisacárido', 'Глюкоза — полисахарид'), false, L('Es un monosacárido (C₆H₁₂O₆).', 'Это моносахарид (C₆H₁₂O₆).')),
      TF(L('El agua es un buen solvente porque sus moléculas son polares', 'Вода — хороший растворитель, потому что её молекулы полярны'), true),
      IN(L('¿Cuántos tipos de aminoácidos forman las proteínas?', 'Сколько видов аминокислот входят в состав белков?'), 20),
      IN(L('¿Cuántos carbonos tiene la molécula de glucosa?', 'Сколько атомов углерода в молекуле глюкозы?'), 6, { e: 'C₆H₁₂O₆' }),
      PR(L('Uní cada polisacárido con su función', 'Соедините полисахарид с его функцией'), [[L('Almidón', 'Крахмал'), L('Reserva en plantas', 'Запас у растений')], [L('Glucógeno', 'Гликоген'), L('Reserva en animales', 'Запас у животных')], [L('Celulosa', 'Целлюлоза'), L('Pared celular vegetal', 'Стенка растительной клетки')], [L('Quitina', 'Хитин'), L('Exoesqueleto de artrópodos', 'Покровы членистоногих')]]),
      PR(L('Uní con el ruso', 'Соедините испанское слово с русским'), [['Proteína', 'белок'], ['Agua', 'вода'], ['Grasa', 'жир'], ['Enzima', 'фермент']]),
    ],
    gen: [
      () => {
        const g = R.int(2, 30), t = R.int(0, 2);
        const k = t === 0 ? 38.9 : 17.6;
        const es = ['grasa', 'proteína', 'glucosa'][t], ru = ['жира', 'белка', 'глюкозы'][t];
        return IN(L(`¿Cuánta energía (kJ) se libera al oxidar completamente ${g} g de ${es}?`, `Сколько энергии (кДж) выделится при полном окислении ${g} г ${ru}?`), [g * k], { tol: 0.06, show: num(g * k), e: `${g} · ${num(k)} = ${num(g * k)}` });
      },
      () => {
        const n = R.int(3, 300);
        return R.pick([
          IN(L(`Una proteína tiene ${n} aminoácidos en una cadena. ¿Cuántos enlaces peptídicos tiene?`, `Белок состоит из ${izRu(n, 'аминокислоты', 'аминокислот')} в одной цепи. Сколько в нём пептидных связей?`), n - 1, { e: L('Enlaces = aminoácidos − 1', 'Связей = аминокислот − 1') }),
          IN(L(`Al formarse un péptido de ${n} aminoácidos, ¿cuántas moléculas de agua se liberan?`, `Сколько молекул воды выделится при образовании пептида из ${izRu(n, 'аминокислоты', 'аминокислот')}?`), n - 1, { e: L('Cada enlace peptídico libera una molécula de H₂O: n − 1', 'Каждая пептидная связь — одна молекула H₂O: n − 1') }),
        ]);
      },
    ],
  });

  // ---------- 2. ADN, ARN y ATP ----------
  tema({
    materia: 'bio', id: 'acnuc', titulo: L('ADN, ARN y ATP', 'Нуклеиновые кислоты и АТФ'), icono: '🧬',
    teoria: [
      L('ADN: doble cadena; nucleótidos A, T, G, C (А, Т, Г, Ц); azúcar desoxirribosa', 'ДНК: две цепи; нуклеотиды А, Т, Г, Ц; сахар дезоксирибоза'),
      L('ARN: cadena simple; A, U, G, C; azúcar ribosa', 'РНК: одна цепь; А, У, Г, Ц; сахар рибоза'),
      L('Complementariedad: A–T (2 puentes H), G–C (3 puentes H); en el ARN A–U', 'Комплементарность: А–Т (2 водородные связи), Г–Ц (3 связи); в РНК А–У'),
      L('Regla de Chargaff: A = T, G = C;  A + G = T + C = 50 %', 'Правило Чаргаффа: А = Т, Г = Ц;  А + Г = Т + Ц = 50 %'),
      L('Distancia entre nucleótidos: 0,34 nm', 'Расстояние между нуклеотидами: 0,34 нм'),
      L('ATP = adenina + ribosa + 3 fosfatos; 2 enlaces de alta energía (~40 kJ cada uno)', 'АТФ = аденин + рибоза + 3 остатка фосфорной кислоты; 2 макроэргические связи (~40 кДж каждая)'),
      L('Replicación del ADN: semiconservativa, en la interfase (período S)', 'Репликация ДНК: полуконсервативная, в интерфазе (S-период)'),
    ],
    ej: [
      C(L('Azúcar del ARN', 'Углевод РНК'), [L('Ribosa', 'Рибоза'), L('Desoxirribosa', 'Дезоксирибоза'), L('Glucosa', 'Глюкоза'), L('Fructosa', 'Фруктоза')]),
      C(L('Base nitrogenada que NO está en el ADN', 'Азотистое основание, которого НЕТ в ДНК'), [L('Uracilo', 'Урацил'), L('Timina', 'Тимин'), L('Adenina', 'Аденин'), L('Citosina', 'Цитозин')]),
      C(L('¿Cuántos puentes de hidrógeno hay entre G y C?', 'Сколько водородных связей между Г и Ц?'), ['3', '2', '1', '4']),
      C(L('La replicación del ADN es semiconservativa porque...', 'Репликация ДНК полуконсервативна, потому что...'), [L('cada molécula nueva tiene una cadena vieja y una nueva', 'в каждой новой молекуле одна цепь старая, другая новая'), L('se conservan juntas las dos cadenas viejas', 'обе старые цепи остаются вместе'), L('solo se copia la mitad del gen', 'копируется только половина гена'), L('se pierde la mitad de la información', 'теряется половина информации')]),
      TF(L('El ATP contiene ribosa', 'В состав АТФ входит рибоза'), true),
      TF(L('En el ARN la adenina se aparea con la timina', 'В РНК аденин комплементарен тимину'), false, L('En el ARN la adenina se aparea con el uracilo.', 'В РНК аденин комплементарен урацилу.')),
      IN(L('¿Cuántos enlaces de alta energía (macroérgicos) tiene el ATP?', 'Сколько макроэргических связей в АТФ?'), 2),
      IN(L('¿Cuántos grupos fosfato tiene el ATP?', 'Сколько остатков фосфорной кислоты в АТФ?'), 3),
      PR(L('Uní cada molécula con su función', 'Соедините молекулу с функцией'), [[L('ARNm', 'иРНК'), L('Lleva la información al ribosoma', 'Переносит информацию к рибосоме')], [L('ARNt', 'тРНК'), L('Transporta aminoácidos', 'Переносит аминокислоты')], [L('ARNr', 'рРНК'), L('Forma el ribosoma', 'Входит в состав рибосомы')], [L('ADN', 'ДНК'), L('Guarda la información hereditaria', 'Хранит наследственную информацию')]]),
    ],
    gen: [
      () => {
        const A = R.int(5, 45); const v = R.int(0, 2);
        if (v === 0) return IN(L(`En una molécula de ADN la adenina es el ${A} %. ¿Qué % es la guanina?`, `В молекуле ДНК аденина ${A} %. Сколько % гуанина?`), 50 - A, { hint: HINT_PCT, e: `A = T = ${A} %; G = C = (100 − ${2 * A})/2 = ${50 - A} %` });
        if (v === 1) return IN(L(`En una molécula de ADN la citosina es el ${A} %. ¿Qué % es la timina?`, `В молекуле ДНК цитозина ${A} %. Сколько % тимина?`), 50 - A, { hint: HINT_PCT, e: `C = G = ${A} %; A = T = (100 − ${2 * A})/2 = ${50 - A} %` });
        return IN(L(`En una molécula de ADN la timina es el ${A} %. ¿Qué % es la adenina?`, `В молекуле ДНК тимина ${A} %. Сколько % аденина?`), A, { hint: HINT_PCT, e: L('Chargaff: A = T', 'Чаргафф: А = Т') });
      },
      () => {
        const N = 100 * R.int(2, 30); const a = 10 * R.int(1, N / 20 - 1);
        return IN(L(`Un fragmento de ADN tiene ${N} nucleótidos, de los cuales ${a} son de adenina. ¿Cuántos son de guanina?`, `Фрагмент ДНК содержит ${N} нуклеотидов, из них адениловых — ${a}. Сколько гуаниловых?`), (N - 2 * a) / 2,
          { e: `T = A = ${a}; G + C = ${N} − ${2 * a} = ${N - 2 * a}; G = ${(N - 2 * a) / 2}` });
      },
      () => {
        const a = R.int(10, 200), g = R.int(10, 200);
        return IN(L(`Un fragmento de ADN de doble cadena tiene ${a} nucleótidos de adenina y ${g} de guanina. ¿Cuántos puentes de hidrógeno hay entre las cadenas?`, `В двухцепочечном фрагменте ДНК адениловых нуклеотидов — ${a}, гуаниловых — ${g}. Сколько водородных связей между цепями?`), 2 * a + 3 * g,
          { e: `${a} · 2 (A–T) + ${g} · 3 (G–C) = ${2 * a + 3 * g}` });
      },
      () => {
        const pares = 10 * R.int(3, 300);
        return IN(L(`Un fragmento de ADN de doble cadena tiene ${2 * pares} nucleótidos en total. ¿Cuál es su longitud en nm?`, `Двухцепочечный фрагмент ДНК содержит всего ${2 * pares} нуклеотидов. Какова его длина в нм?`), [pares * 0.34], { tol: 0.01, show: num(pares * 0.34),
          e: `${2 * pares} / 2 = ${pares}; ${pares} · 0,34 = ${num(pares * 0.34)}` });
      },
      () => {
        const s = seq(R.pick([9, 12]), ['A', 'T', 'G', 'C']);
        const c = mapS(s, COMP_ADN);
        return IN(L(`Escribí la cadena complementaria de ADN:<br><b class="seq">${grp(s)}</b>`, `Запишите комплементарную цепь ДНК:<br><b class="seq">${cyr(grp(s))}</b>`), [c], { kind: 'dna', letras: 'ATGC', hint: HINT_ADN, show: L(grp(c), cyr(grp(c))), e: 'A ↔ T, G ↔ C' });
      },
      () => {
        const s = seq(R.pick([9, 12]), ['A', 'T', 'G', 'C']);
        const c = mapS(s, TRANSC);
        return IN(L(`Cadena molde de ADN:<br><b class="seq">${grp(s)}</b><br>Escribí el ARNm que se transcribe`, `Матричная цепь ДНК:<br><b class="seq">${cyr(grp(s))}</b><br>Запишите иРНК`), [c], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: L(grp(c), cyr(grp(c))), e: 'A → U, T → A, G → C, C → G' });
      },
    ],
  });

  // ---------- 3. Síntesis de proteínas ----------
  tema({
    materia: 'bio', id: 'biosint', titulo: L('Síntesis de proteínas', 'Биосинтез белка. Генетический код'), icono: '🔗',
    teoria: [
      L('Transcripción: ADN → ARNm (en el núcleo)', 'Транскрипция: ДНК → иРНК (в ядре)'),
      L('Traducción: ARNm → proteína (en el ribosoma)', 'Трансляция: иРНК → белок (на рибосоме)'),
      L('Codón (triplete) = 3 nucleótidos = 1 aminoácido', 'Кодон (триплет) = 3 нуклеотида = 1 аминокислота'),
      L('64 codones: 61 codifican aminoácidos y 3 son de terminación (UAA, UAG, UGA)', '64 кодона: 61 кодирует аминокислоты, 3 — стоп-кодоны (УАА, УАГ, УГА)'),
      L('Propiedades del código: triplete, degenerado (redundante), específico, universal, sin superposición', 'Свойства кода: триплетность, вырожденность (избыточность), однозначность, универсальность, неперекрываемость'),
      L('Codón de inicio: AUG (metionina)', 'Старт-кодон: АУГ (метионин)'),
      L('El anticodón del ARNt es complementario al codón del ARNm', 'Антикодон тРНК комплементарен кодону иРНК'),
    ],
    ej: [
      C(L('¿Dónde ocurre la traducción?', 'Где происходит трансляция?'), [L('En el ribosoma', 'На рибосоме'), L('En el núcleo', 'В ядре'), L('En el lisosoma', 'В лизосоме'), L('En el aparato de Golgi', 'В комплексе Гольджи')]),
      C(L('¿Dónde ocurre la transcripción en los eucariotas?', 'Где происходит транскрипция у эукариот?'), [L('En el núcleo', 'В ядре'), L('En el ribosoma', 'На рибосоме'), L('En la membrana', 'На мембране'), L('En el lisosoma', 'В лизосоме')]),
      C(L('Un aminoácido puede estar codificado por varios codones. Esta propiedad es...', 'Одна аминокислота может кодироваться несколькими кодонами. Это свойство...'), [L('Degeneración (вырожденность)', 'Вырожденность'), L('Universalidad', 'Универсальность'), L('Especificidad', 'Однозначность'), L('Continuidad', 'Непрерывность')]),
      C(L('Codón de inicio', 'Старт-кодон'), ['AUG', 'UAA', 'UGA', 'AAA']),
      C(L('Un mismo codón codifica el mismo aminoácido en bacterias y en humanos. Propiedad:', 'Один и тот же кодон кодирует одну аминокислоту у бактерий и человека. Свойство:'), [L('Universalidad', 'Универсальность'), L('Degeneración', 'Вырожденность'), L('Triplete', 'Триплетность'), L('Sin superposición', 'Неперекрываемость')]),
      TF(L('Cada codón codifica un único aminoácido (o es de terminación)', 'Каждый кодон кодирует только одну аминокислоту (или это стоп-кодон)'), true, L('Esa propiedad es la especificidad.', 'Это свойство — однозначность.')),
      TF(L('El ARNt lleva el codón y el ARNm el anticodón', 'Кодон находится в тРНК, а антикодон — в иРНК'), false, L('Al revés: el codón está en el ARNm y el anticodón en el ARNt.', 'Наоборот: кодон — в иРНК, антикодон — в тРНК.')),
      IN(L('¿Cuántos codones hay en total en el código genético?', 'Сколько всего кодонов в генетическом коде?'), 64),
      IN(L('¿Cuántos codones de terminación (stop) hay?', 'Сколько стоп-кодонов?'), 3),
      IN(L('¿Cuántos nucleótidos forman un codón?', 'Сколько нуклеотидов в одном кодоне?'), 3),
      PR(L('Uní el proceso con el lugar', 'Соедините процесс с местом'), [[L('Transcripción', 'Транскрипция'), L('Núcleo', 'Ядро')], [L('Traducción', 'Трансляция'), L('Ribosoma', 'Рибосома')], [L('Replicación', 'Репликация'), L('Núcleo (período S)', 'Ядро (S-период)')], [L('Activación de aminoácidos', 'Активация аминокислот'), L('Citoplasma', 'Цитоплазма')]]),
    ],
    gen: [
      () => {
        const n = R.int(20, 400); const v = R.int(0, 3);
        if (v === 0) return IN(L(`Una proteína tiene ${n} aminoácidos. ¿Cuántos nucleótidos tiene su ARNm? (sin codón de terminación)`, `Белок состоит из ${izRu(n, 'аминокислоты', 'аминокислот')}. Сколько нуклеотидов в его иРНК? (без стоп-кодона)`), 3 * n, { e: `${n} · 3 = ${3 * n}` });
        if (v === 1) return IN(L(`Una proteína tiene ${n} aminoácidos. ¿Cuántos nucleótidos tiene el gen (las dos cadenas del ADN)?`, `Белок состоит из ${izRu(n, 'аминокислоты', 'аминокислот')}. Сколько нуклеотидов в гене (обе цепи ДНК)?`), 6 * n, { e: `${3 * n} · 2 = ${6 * n}` });
        if (v === 2) return IN(L(`Una proteína tiene ${n} aminoácidos. ¿Cuántas moléculas de ARNt participan en su síntesis?`, `Белок состоит из ${izRu(n, 'аминокислоты', 'аминокислот')}. Сколько молекул тРНК участвует в синтезе?`), n, { e: L('Cada ARNt trae un aminoácido.', 'Каждая тРНК приносит одну аминокислоту.') });
        return IN(L(`Un ARNm tiene ${3 * n} nucleótidos (todos codificantes). ¿Cuántos aminoácidos tendrá la proteína?`, `иРНК содержит ${plRu(3 * n, 'нуклеотид', 'нуклеотида', 'нуклеотидов')} (все кодирующие). Сколько аминокислот в белке?`), n, { e: `${3 * n} / 3 = ${n}` });
      },
      () => {
        const c = seq(3, ['A', 'U', 'G', 'C']); const a = mapS(c, ANTI);
        return IN(L(`Codón del ARNm: <b class="seq">${c}</b>. Escribí el anticodón del ARNt`, `Кодон иРНК: <b class="seq">${cyr(c)}</b>. Запишите антикодон тРНК`), [a], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: L(a, cyr(a)), e: 'A ↔ U, G ↔ C' });
      },
      () => {
        const t = seq(3, ['A', 'T', 'G', 'C']); const c = mapS(t, TRANSC);
        return IN(L(`Triplete de la cadena molde del ADN: <b class="seq">${t}</b>. Escribí el codón del ARNm`, `Триплет матричной цепи ДНК: <b class="seq">${cyr(t)}</b>. Запишите кодон иРНК`), [c], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: L(c, cyr(c)), e: 'A → U, T → A, G → C, C → G' });
      },
      () => {
        const a = seq(3, ['A', 'U', 'G', 'C']); const c = mapS(a, ANTI);
        return IN(L(`Anticodón del ARNt: <b class="seq">${a}</b>. Escribí el codón del ARNm`, `Антикодон тРНК: <b class="seq">${cyr(a)}</b>. Запишите кодон иРНК`), [c], { kind: 'dna', letras: 'AUGC', hint: HINT_ARN, show: L(c, cyr(c)), e: 'A ↔ U, G ↔ C' });
      },
    ],
  });

  // ---------- 4. Estructura de la célula ----------
  const MEMB = [[L('la mitocondria', 'митохондрии'), 2], [L('el cloroplasto', 'хлоропласта'), 2], [L('el núcleo (envoltura)', 'ядра (оболочка)'), 2], [L('el lisosoma', 'лизосомы'), 1], [L('el aparato de Golgi', 'комплекса Гольджи'), 1], [L('el ribosoma', 'рибосомы'), 0], [L('el centríolo', 'центриоли'), 0], [L('el retículo endoplasmático', 'ЭПС'), 1], [L('la vacuola', 'вакуоли'), 1]];
  const FUN = [
    [L('Mitocondria', 'Митохондрия'), L('Síntesis de ATP', 'Синтез АТФ')],
    [L('Ribosoma', 'Рибосома'), L('Síntesis de proteínas', 'Синтез белка')],
    [L('Cloroplasto', 'Хлоропласт'), L('Fotosíntesis', 'Фотосинтез')],
    [L('Lisosoma', 'Лизосома'), L('Digestión intracelular', 'Внутриклеточное переваривание')],
    [L('Aparato de Golgi', 'Комплекс Гольджи'), L('Empaquetar y secretar sustancias', 'Упаковка и выведение веществ')],
    [L('Centríolos', 'Центриоли'), L('Forman el huso de división', 'Образуют веретено деления')],
    [L('RE rugoso', 'Шероховатая ЭПС'), L('Síntesis y transporte de proteínas', 'Синтез и транспорт белков')],
  ];
  tema({
    materia: 'bio', id: 'celula', titulo: L('Estructura de la célula', 'Строение клетки'), icono: '🦠',
    teoria: [
      L('Teoría celular: Schleiden y Schwann (1838–1839); Virchow: “toda célula proviene de otra célula”', 'Клеточная теория: Шлейден и Шванн (1838–1839); Вирхов: «каждая клетка — из клетки»'),
      L('Procariotas (bacterias): sin núcleo, ADN circular, ribosomas 70S, sin mitocondrias', 'Прокариоты (бактерии): нет ядра, кольцевая ДНК, рибосомы 70S, нет митохондрий'),
      L('Eucariotas: núcleo, organelas con membrana, ribosomas 80S', 'Эукариоты: ядро, мембранные органоиды, рибосомы 80S'),
      L('Dos membranas: núcleo, mitocondrias, cloroplastos (tienen ADN propio)', 'Двумембранные: ядро, митохондрии, хлоропласты (есть своя ДНК)'),
      L('Una membrana: RE, Golgi, lisosomas, vacuolas', 'Одномембранные: ЭПС, комплекс Гольджи, лизосомы, вакуоли'),
      L('Sin membrana: ribosomas, centro celular (centríolos)', 'Немембранные: рибосомы, клеточный центр (центриоли)'),
      L('Membrana: bicapa de lípidos con proteínas (modelo de mosaico fluido)', 'Мембрана: двойной слой липидов с белками (жидкостно-мозаичная модель)'),
    ],
    ej: [
      C(L('Organela con ADN propio', 'Органоид с собственной ДНК'), [L('Mitocondria', 'Митохондрия'), L('Ribosoma', 'Рибосома'), L('Lisosoma', 'Лизосома'), L('Aparato de Golgi', 'Комплекс Гольджи')]),
      C(L('Organela sin membrana', 'Немембранный органоид'), [L('Ribosoma', 'Рибосома'), L('Lisosoma', 'Лизосома'), L('Vacuola', 'Вакуоль'), L('Mitocondria', 'Митохондрия')]),
      C(L('Autores de la teoría celular', 'Авторы клеточной теории'), [L('Schleiden y Schwann', 'Шлейден и Шванн'), L('Mendel y Morgan', 'Мендель и Морган'), L('Watson y Crick', 'Уотсон и Крик'), L('Darwin y Wallace', 'Дарвин и Уоллес')]),
      C(L('Captura de partículas sólidas por la célula', 'Захват клеткой твёрдых частиц'), [L('Fagocitosis', 'Фагоцитоз'), L('Pinocitosis', 'Пиноцитоз'), L('Difusión', 'Диффузия'), L('Ósmosis', 'Осмос')]),
      C(L('Una gran vacuola central es típica de la célula...', 'Крупная центральная вакуоль характерна для клетки...'), [L('Vegetal', 'Растительной'), L('Animal', 'Животной'), L('Bacteriana', 'Бактериальной'), L('De hongo', 'Грибной')]),
      C(L('La membrana celular está formada principalmente por...', 'Клеточная мембрана состоит в основном из...'), [L('Una bicapa de lípidos con proteínas', 'Двойного слоя липидов с белками'), L('Celulosa', 'Целлюлозы'), L('Quitina', 'Хитина'), L('ADN', 'ДНК')]),
      TF(L('Las bacterias no tienen núcleo formado', 'У бактерий нет оформленного ядра'), true),
      TF(L('Los procariotas tienen mitocondrias', 'У прокариот есть митохондрии'), false, L('No tienen organelas con membrana.', 'У них нет мембранных органоидов.')),
      TF(L('La pared celular de los hongos contiene quitina', 'Клеточная стенка грибов содержит хитин'), true),
      PR(L('Uní cada organela con su función', 'Соедините органоид с функцией'), FUN.slice(0, 5)),
      PR(L('Uní con el ruso', 'Соедините испанское слово с русским'), [['Núcleo', 'ядро'], ['Mitocondria', 'митохондрия'], ['Ribosoma', 'рибосома'], ['Membrana', 'мембрана']]),
    ],
    gen: [
      () => {
        const [o, n] = R.pick(MEMB);
        return IN(L(`¿Cuántas membranas tiene ${o.es}?`, `Сколько мембран у ${o.ru}?`), n, { e: L('Dos: núcleo, mitocondria, cloroplasto. Una: RE, Golgi, lisosoma, vacuola. Ninguna: ribosoma, centríolo.', 'Две: ядро, митохондрия, хлоропласт. Одна: ЭПС, Гольджи, лизосома, вакуоль. Нет: рибосома, центриоль.') });
      },
      () => {
        const [o, f] = R.pick(FUN);
        const otros = R.shuffle(FUN.filter(x => x[0] !== o)).slice(0, 3).map(x => x[1]);
        return C(L(`Función principal: ${o.es}`, `Главная функция: ${o.ru}`), [f, ...otros]);
      },
    ],
  });

  // ---------- 5. Energía y fotosíntesis ----------
  tema({
    materia: 'bio', id: 'metab', titulo: L('Energía y fotosíntesis', 'Обмен веществ. Фотосинтез'), icono: '☀️',
    teoria: [
      L('Anabolismo (asimilación) y catabolismo (disimilación)', 'Пластический обмен (ассимиляция) и энергетический обмен (диссимиляция)'),
      L('Etapa preparatoria: polímeros → monómeros, la energía se disipa como calor', 'Подготовительный этап: полимеры → мономеры, энергия рассеивается в виде тепла'),
      L('Glucólisis (citoplasma): glucosa → 2 ácido pirúvico + 2 ATP', 'Гликолиз (цитоплазма): глюкоза → 2 ПВК + 2 АТФ'),
      L('Etapa aeróbica (mitocondrias): 2 ácido pirúvico + 6 O₂ → 6 CO₂ + 6 H₂O + 36 ATP', 'Кислородный этап (митохондрии): 2 ПВК + 6 O₂ → 6 CO₂ + 6 H₂O + 36 АТФ'),
      L('Total por 1 glucosa: 38 ATP; consume 6 O₂ y libera 6 CO₂', 'Итого на 1 глюкозу: 38 АТФ; расходуется 6 O₂, выделяется 6 CO₂'),
      L('Fermentación láctica: glucosa → 2 ácido láctico + 2 ATP', 'Молочнокислое брожение: глюкоза → 2 молочной кислоты + 2 АТФ'),
      L('Fotosíntesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', 'Фотосинтез: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'),
      L('Fase luminosa (tilacoides): fotólisis del agua → O₂; se forman ATP y NADPH', 'Световая фаза (тилакоиды): фотолиз воды → O₂; образуются АТФ и НАДФ·Н'),
      L('Fase oscura (estroma): ciclo de Calvin, se fija CO₂ → glucosa', 'Темновая фаза (строма): цикл Кальвина, фиксация CO₂ → глюкоза'),
    ],
    ej: [
      C(L('¿Dónde ocurre la glucólisis?', 'Где происходит гликолиз?'), [L('Citoplasma', 'Цитоплазма'), L('Mitocondria', 'Митохондрия'), L('Núcleo', 'Ядро'), L('Ribosoma', 'Рибосома')]),
      C(L('¿De dónde viene el O₂ de la fotosíntesis?', 'Откуда берётся O₂ при фотосинтезе?'), [L('Del agua (fotólisis)', 'Из воды (фотолиз)'), L('Del CO₂', 'Из CO₂'), L('De la glucosa', 'Из глюкозы'), L('Del aire', 'Из воздуха')]),
      C(L('¿Dónde ocurre la fase oscura?', 'Где идёт темновая фаза?'), [L('Estroma del cloroplasto', 'Строма хлоропласта'), L('Tilacoides', 'Тилакоиды'), L('Citoplasma', 'Цитоплазма'), L('Mitocondria', 'Митохондрия')]),
      C(L('Producto final de la glucólisis', 'Конечный продукт гликолиза'), [L('Ácido pirúvico', 'Пировиноградная кислота (ПВК)'), 'CO₂ + H₂O', L('Glucosa', 'Глюкоза'), L('Almidón', 'Крахмал')]),
      C(L('ATP totales al oxidar completamente 1 molécula de glucosa', 'Сколько АТФ даёт полное окисление 1 молекулы глюкозы'), ['38', '2', '36', '18']),
      TF(L('La fase oscura solo ocurre de noche', 'Темновая фаза идёт только ночью'), false, L('No necesita luz directamente, pero también ocurre de día.', 'Ей не нужен свет напрямую, но она идёт и днём.')),
      TF(L('En la fermentación láctica se forman 2 ATP por glucosa', 'При молочнокислом брожении образуется 2 АТФ на глюкозу'), true),
      IN(L('¿Cuántas moléculas de O₂ hacen falta para oxidar 1 glucosa?', 'Сколько молекул O₂ нужно для окисления 1 глюкозы?'), 6),
      IN(L('¿Cuántas moléculas de ATP da la glucólisis de 1 glucosa?', 'Сколько АТФ даёт гликолиз 1 глюкозы?'), 2),
      PR(L('Uní cada proceso con su lugar', 'Соедините процесс с местом'), [[L('Fase luminosa', 'Световая фаза'), L('Tilacoides', 'Тилакоиды')], [L('Fase oscura', 'Темновая фаза'), L('Estroma', 'Строма')], [L('Glucólisis', 'Гликолиз'), L('Citoplasma', 'Цитоплазма')], [L('Ciclo de Krebs', 'Цикл Кребса'), L('Matriz mitocondrial', 'Матрикс митохондрий')]]),
    ],
    gen: [
      () => {
        const n = R.int(2, 30); const v = R.int(0, 3);
        if (v === 0) return IN(L(`Se oxidan completamente ${n} moléculas de glucosa. ¿Cuántas moléculas de ATP se forman?`, `Полному окислению подверглось ${plRu(n, 'молекула', 'молекулы', 'молекул')} глюкозы. Сколько молекул АТФ образовалось?`), 38 * n, { e: `${n} · 38 = ${38 * n}` });
        if (v === 1) return IN(L(`Se oxidan completamente ${n} moléculas de glucosa. ¿Cuántas moléculas de O₂ se consumen?`, `Полному окислению подверглось ${plRu(n, 'молекула', 'молекулы', 'молекул')} глюкозы. Сколько молекул O₂ израсходовано?`), 6 * n, { e: `${n} · 6 = ${6 * n}` });
        if (v === 2) return IN(L(`Entran en la glucólisis ${n} moléculas de glucosa. ¿Cuántas moléculas de ácido pirúvico se forman?`, `В гликолиз вступило ${plRu(n, 'молекула', 'молекулы', 'молекул')} глюкозы. Сколько молекул ПВК образовалось?`), 2 * n, { e: `${n} · 2 = ${2 * n}` });
        return IN(L(`Solo ocurre la glucólisis de ${n} moléculas de glucosa (sin O₂). ¿Cuántos ATP se forman?`, `Прошёл только гликолиз глюкозы (${plRu(n, 'молекула', 'молекулы', 'молекул')}, без O₂). Сколько АТФ образовалось?`), 2 * n, { e: `${n} · 2 = ${2 * n}` });
      },
      () => {
        const total = R.int(3, 15), comp = R.int(1, total - 1);
        const ans = total * 2 + comp * 36;
        return IN(L(`Entran en la disimilación ${total} moléculas de glucosa; solo ${comp} se oxidan completamente. ¿Cuántos ATP se forman en total?`, `В диссимиляцию вступило ${plRu(total, 'молекула', 'молекулы', 'молекул')} глюкозы, полному окислению подверглось только ${comp}. Сколько всего АТФ образовалось?`), ans,
          { e: L(`Glucólisis: ${total} · 2 = ${total * 2}; etapa aeróbica: ${comp} · 36 = ${comp * 36}; total ${ans}`, `Гликолиз: ${total} · 2 = ${total * 2}; кислородный этап: ${comp} · 36 = ${comp * 36}; всего ${ans}`) });
      },
      () => {
        const k = R.int(1, 20);
        return R.pick([
          IN(L(`Se formaron ${38 * k} moléculas de ATP por oxidación completa de glucosa. ¿Cuántas glucosas se usaron?`, `При полном окислении глюкозы образовалось ${38 * k} АТФ. Сколько молекул глюкозы израсходовано?`), k, { e: `${38 * k} / 38 = ${k}` }),
          IN(L(`En la fotosíntesis se sintetizan ${k} moléculas de glucosa. ¿Cuántas moléculas de O₂ se liberan?`, `При фотосинтезе синтезировано ${plRu(k, 'молекула', 'молекулы', 'молекул')} глюкозы. Сколько молекул O₂ выделилось?`), 6 * k, { e: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂' }),
          IN(L(`En la fotosíntesis se sintetizan ${k} moléculas de glucosa. ¿Cuántas moléculas de CO₂ se absorben?`, `При фотосинтезе синтезировано ${plRu(k, 'молекула', 'молекулы', 'молекул')} глюкозы. Сколько молекул CO₂ поглощено?`), 6 * k, { e: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂' }),
        ]);
      },
    ],
  });

  // ---------- 6. Mitosis y meiosis ----------
  const ORG = [[L('el ser humano', 'человека'), 46], [L('el perro', 'собаки'), 78], [L('el maíz', 'кукурузы'), 20], [L('la arveja', 'гороха'), 14], [L('la mosca Drosophila', 'дрозофилы'), 8], [L('el gato', 'кошки'), 38], [L('el trigo blando', 'мягкой пшеницы'), 42], [L('la papa', 'картофеля'), 48], [L('la cebolla', 'лука'), 16], [L('el chimpancé', 'шимпанзе'), 48]];
  tema({
    materia: 'bio', id: 'division', titulo: L('Mitosis y meiosis', 'Деление клетки'), icono: '✂️',
    teoria: [
      L('n — juego de cromosomas; c — cantidad de ADN (cromátidas)', 'n — набор хромосом; c — количество ДНК (хроматид)'),
      L('Interfase: en el período S el ADN se duplica: 2n2c → 2n4c', 'Интерфаза: в S-периоде ДНК удваивается: 2n2c → 2n4c'),
      L('Mitosis: profase y metafase 2n4c → anafase 4n4c → 2 células 2n2c', 'Митоз: профаза и метафаза 2n4c → анафаза 4n4c → 2 клетки 2n2c'),
      L('Meiosis I (reduccional): profase I con conjugación y crossing-over; después cada célula n2c', 'Мейоз I (редукционный): в профазе I конъюгация и кроссинговер; затем каждая клетка n2c'),
      L('Meiosis II: metafase II n2c → anafase II 2n2c → 4 células nc', 'Мейоз II: метафаза II n2c → анафаза II 2n2c → 4 клетки nc'),
      L('En la profase I se forman n bivalentes', 'В профазе I образуется n бивалентов'),
      L('Mitosis → células idénticas; meiosis → gametos (animales) o esporas (plantas)', 'Митоз → одинаковые клетки; мейоз → гаметы (животные) или споры (растения)'),
    ],
    ej: [
      C(L('¿Cuándo ocurre el crossing-over?', 'Когда происходит кроссинговер?'), [L('Profase I de la meiosis', 'Профаза I мейоза'), L('Metafase de la mitosis', 'Метафаза митоза'), L('Anafase II', 'Анафаза II'), L('Interfase', 'Интерфаза')]),
      C(L('Los cromosomas se alinean en el ecuador en la...', 'Хромосомы выстраиваются по экватору в...'), [L('Metafase', 'Метафазе'), L('Profase', 'Профазе'), L('Anafase', 'Анафазе'), L('Telofase', 'Телофазе')]),
      C(L('¿Cuándo se duplica el ADN?', 'Когда удваивается ДНК?'), [L('Interfase (período S)', 'Интерфаза (S-период)'), L('Profase', 'Профаза'), L('Metafase', 'Метафаза'), L('Telofase', 'Телофаза')]),
      C(L('Fórmula de la célula en la anafase de la mitosis', 'Формула клетки в анафазе митоза'), ['4n4c', '2n4c', '2n2c', 'n2c']),
      C(L('Fórmula de cada célula al terminar la meiosis', 'Формула каждой клетки после мейоза'), ['nc', '2n2c', 'n2c', '2n4c']),
      TF(L('La mitosis produce células genéticamente idénticas', 'Митоз даёт генетически одинаковые клетки'), true),
      TF(L('La meiosis consiste en una sola división', 'Мейоз — это одно деление'), false, L('Son dos divisiones seguidas, sin replicación entre ellas.', 'Это два деления подряд без репликации между ними.')),
      IN(L('¿Cuántas células se forman a partir de una al terminar la meiosis?', 'Сколько клеток образуется из одной в результате мейоза?'), 4),
      PR(L('Uní cada fase con lo que ocurre', 'Соедините фазу с событием'), [[L('Profase', 'Профаза'), L('Se condensan los cromosomas', 'Спирализация хромосом')], [L('Metafase', 'Метафаза'), L('Placa ecuatorial', 'Экваториальная пластинка')], [L('Anafase', 'Анафаза'), L('Cromátidas a los polos', 'Хроматиды к полюсам')], [L('Telofase', 'Телофаза'), L('Se forman los núcleos', 'Образуются ядра')]]),
    ],
    gen: [
      () => {
        const [org, dn] = R.pick(ORG); const h = dn / 2;
        const F = [
          [L('en la metafase de la mitosis', 'в метафазе митоза'), dn, 2 * dn, '2n4c'],
          [L('en la anafase de la mitosis', 'в анафазе митоза'), 2 * dn, 2 * dn, '4n4c'],
          [L('en cada célula hija después de la mitosis', 'в каждой дочерней клетке после митоза'), dn, dn, '2n2c'],
          [L('en la metafase I de la meiosis', 'в метафазе I мейоза'), dn, 2 * dn, '2n4c'],
          [L('en la metafase II de la meiosis', 'в метафазе II мейоза'), h, dn, 'n2c'],
          [L('en la anafase II de la meiosis (en cada célula)', 'в анафазе II мейоза (в каждой клетке)'), dn, dn, '2n2c'],
          [L('en un gameto', 'в гамете'), h, h, 'nc'],
          [L('en la célula en G₁ (antes de la replicación)', 'в клетке в G₁ (до репликации)'), dn, dn, '2n2c'],
        ];
        const [fase, chr, adn, f] = R.pick(F);
        const e = L(`Fórmula: ${f}, con n = ${h}`, `Формула: ${f}, n = ${h}`);
        if (Math.random() < 0.5) return IN(L(`En ${org.es}, 2n = ${dn}. ¿Cuántos cromosomas hay ${fase.es}?`, `У ${org.ru} 2n = ${dn}. Сколько хромосом ${fase.ru}?`), chr, { e });
        return IN(L(`En ${org.es}, 2n = ${dn}. ¿Cuántas moléculas de ADN (cromátidas) hay ${fase.es}?`, `У ${org.ru} 2n = ${dn}. Сколько молекул ДНК (хроматид) ${fase.ru}?`), adn, { e });
      },
      () => {
        const [org, dn] = R.pick(ORG);
        return IN(L(`En ${org.es}, 2n = ${dn}. ¿Cuántos bivalentes se forman en la profase I?`, `У ${org.ru} 2n = ${dn}. Сколько бивалентов образуется в профазе I?`), dn / 2, { e: L('Cada bivalente es un par de homólogos: n.', 'Бивалент — пара гомологичных хромосом: n.') });
      },
    ],
  });

  // ---------- 7. Genética ----------
  function cruce(p1, p2) {
    const res = [];
    for (const a of p1) for (const b of p2) res.push([a, b].sort().join(''));
    return res;
  }
  tema({
    materia: 'bio', id: 'genetica', titulo: L('Genética de Mendel', 'Законы Менделя'), icono: '🫛',
    teoria: [
      L('El alelo dominante (A) se manifiesta también en el heterocigoto (Aa)', 'Доминантный аллель (A) проявляется и у гетерозиготы (Aa)'),
      L('1.ª ley (uniformidad): AA × aa → 100 % Aa', '1-й закон (единообразия): AA × aa → 100 % Aa'),
      L('2.ª ley (segregación): Aa × Aa → genotipos 1 : 2 : 1, fenotipos 3 : 1', '2-й закон (расщепления): Aa × Aa → генотипы 1 : 2 : 1, фенотипы 3 : 1'),
      L('Cruza de prueba: con el homocigoto recesivo aa', 'Анализирующее скрещивание: с рецессивной гомозиготой aa'),
      L('3.ª ley (segregación independiente): AaBb × AaBb → 9 : 3 : 3 : 1', '3-й закон (независимого наследования): AaBb × AaBb → 9 : 3 : 3 : 1'),
      L('N.º de tipos de gametos = 2ⁿ, n = n.º de genes en heterocigosis', 'Число типов гамет = 2ⁿ, n — число генов в гетерозиготе'),
      L('Dominancia incompleta: Aa × Aa → 1 : 2 : 1 también en el fenotipo', 'Неполное доминирование: Aa × Aa → 1 : 2 : 1 и по фенотипу'),
      L('Morgan: los genes de un mismo cromosoma se heredan ligados', 'Морган: гены одной хромосомы наследуются сцепленно'),
    ],
    ej: [
      C(L('Aa × aa: proporción de fenotipos', 'Aa × aa: расщепление по фенотипу'), ['1 : 1', '3 : 1', '1 : 2 : 1', L('100 % dominante', '100 % доминантные')]),
      C(L('Homocigoto recesivo', 'Рецессивная гомозигота'), ['aa', 'AA', 'Aa', 'AaBb']),
      C(L('Dominancia incompleta, Aa × Aa: fenotipos', 'Неполное доминирование, Aa × Aa: фенотипы'), ['1 : 2 : 1', '3 : 1', '1 : 1', '9 : 3 : 3 : 1']),
      C(L('Autor de la teoría cromosómica de la herencia', 'Автор хромосомной теории наследственности'), [L('Morgan', 'Морган'), L('Mendel', 'Мендель'), L('Darwin', 'Дарвин'), L('Vavílov', 'Вавилов')]),
      C(L('AaBb × AaBb: proporción de fenotipos', 'AaBb × AaBb: расщепление по фенотипу'), ['9 : 3 : 3 : 1', '1 : 1 : 1 : 1', '3 : 1', '1 : 2 : 1']),
      C(L('La hemofilia y el daltonismo se heredan...', 'Гемофилия и дальтонизм наследуются...'), [L('Ligados al cromosoma X', 'Сцепленно с X-хромосомой'), L('Ligados al cromosoma Y', 'Сцепленно с Y-хромосомой'), L('Como autosómicos dominantes', 'Как аутосомно-доминантные'), L('Sin relación con el sexo', 'Независимо от пола')]),
      C(L('Madre portadora XᴴXʰ × padre sano XᴴY. ¿Probabilidad de que un hijo varón sea hemofílico?', 'Мать-носительница XᴴXʰ × здоровый отец XᴴY. Вероятность, что сын болен гемофилией?'), ['50 %', '25 %', '0 %', '100 %'], L('Los varones reciben la X de la madre: XᴴY o XʰY, 1 : 1.', 'Сыновья получают X от матери: XᴴY или XʰY, 1 : 1.')),
      TF(L('El fenotipo depende del genotipo y del ambiente', 'Фенотип зависит от генотипа и среды'), true),
      TF(L('Un individuo Aa produce un solo tipo de gametos', 'Особь Aa образует один тип гамет'), false, L('Produce dos: A y a.', 'Два типа: A и a.')),
      IN(L('¿Cuántos tipos de gametos produce AaBb?', 'Сколько типов гамет образует AaBb?'), 4),
      IN(L('AaBb × AaBb: ¿cuántos genotipos distintos aparecen?', 'AaBb × AaBb: сколько разных генотипов?'), 9, { e: '3 · 3 = 9' }),
      PR(L('Uní el término con su definición', 'Соедините термин с определением'), [[L('Genotipo', 'Генотип'), L('Conjunto de genes', 'Совокупность генов')], [L('Fenotipo', 'Фенотип'), L('Conjunto de rasgos', 'Совокупность признаков')], [L('Alelos', 'Аллели'), L('Variantes de un gen', 'Варианты одного гена')], [L('Homocigoto', 'Гомозигота'), 'AA / aa']]),
    ],
    gen: [
      () => {
        const Ls = ['A', 'B', 'C', 'D', 'E'].slice(0, R.int(2, 5));
        let het = 0;
        const g = Ls.map(x => { const t = R.int(0, 2); if (t === 1) het++; return t === 0 ? x + x : t === 1 ? x + x.toLowerCase() : x.toLowerCase() + x.toLowerCase(); }).join('');
        return IN(L(`¿Cuántos tipos de gametos produce un organismo ${g}?`, `Сколько типов гамет образует организм ${g}?`), 2 ** het, { e: L(`Genes heterocigotos: ${het} → 2<sup>${het}</sup> = ${2 ** het}`, `Гетерозиготных генов: ${het} → 2<sup>${het}</sup> = ${2 ** het}`) });
      },
      () => {
        const G = ['AA', 'Aa', 'aa'];
        const p1 = R.pick(G), p2 = R.pick(G);
        const h = cruce(p1, p2);
        const q = R.int(0, 2);
        const cnt = q === 0 ? h.filter(x => x === 'aa').length : q === 1 ? h.filter(x => x !== 'aa').length : h.filter(x => x === 'Aa').length;
        const es = ['tendrá fenotipo recesivo (aa)', 'tendrá fenotipo dominante', 'será heterocigota (Aa)'][q];
        const ru = ['с рецессивным фенотипом (aa)', 'с доминантным фенотипом', 'гетерозиготных (Aa)'][q];
        return IN(L(`Cruza ${p1} × ${p2} (dominancia completa). ¿Qué % de la descendencia ${es}?`, `Скрещивание ${p1} × ${p2} (полное доминирование). Сколько % потомков ${ru}?`), cnt * 25,
          { hint: HINT_PCT, e: `${h.join(', ')} → ${cnt}/4 = ${cnt * 25} %` });
      },
      () => {
        const k = R.int(2, 40); const N = 16 * k;
        const CL = [[L('amarillas y lisas (A_B_)', 'жёлтых гладких (A_B_)'), 9], [L('amarillas y rugosas (A_bb)', 'жёлтых морщинистых (A_bb)'), 3], [L('verdes y lisas (aaB_)', 'зелёных гладких (aaB_)'), 3], [L('verdes y rugosas (aabb)', 'зелёных морщинистых (aabb)'), 1]];
        const [cl, f] = R.pick(CL);
        return IN(L(`Arvejas: amarillo (A) > verde (a), liso (B) > rugoso (b). Cruza AaBb × AaBb, se obtienen ${N} semillas. ¿Cuántas se esperan ${cl.es}?`, `Горох: жёлтый (A) > зелёный (a), гладкий (B) > морщинистый (b). AaBb × AaBb, получено ${plRu(N, 'семя', 'семени', 'семян')}. Сколько ожидается ${cl.ru}?`), f * k,
          { e: `9 : 3 : 3 : 1 → ${f}/16 · ${N} = ${f * k}` });
      },
      () => {
        const k = R.int(5, 60); const N = 4 * k;
        return R.pick([
          IN(L(`Aa × Aa da ${N} descendientes. ¿Cuántos se esperan con fenotipo recesivo?`, `Aa × Aa дало ${plRu(N, 'потомка', 'потомка', 'потомков')}. Сколько ожидается с рецессивным фенотипом?`), k, { e: `1/4 · ${N} = ${k}` }),
          IN(L(`Aa × Aa da ${N} descendientes. ¿Cuántos se esperan heterocigotos?`, `Aa × Aa дало ${plRu(N, 'потомка', 'потомка', 'потомков')}. Сколько ожидается гетерозигот?`), 2 * k, { e: `2/4 · ${N} = ${2 * k}` }),
          IN(L(`Aa × aa da ${N} descendientes. ¿Cuántos se esperan con fenotipo dominante?`, `Aa × aa дало ${plRu(N, 'потомка', 'потомка', 'потомков')}. Сколько ожидается с доминантным фенотипом?`), 2 * k, { e: `1/2 · ${N} = ${2 * k}` }),
        ]);
      },
    ],
  });
})();
