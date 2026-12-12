'use strict';
// ===== QUÍMICA · 10 класс (Органическая химия) =====
(function () {
  const NOM = [['metano', 'метан'], ['etano', 'этан'], ['propano', 'пропан'], ['butano', 'бутан'], ['pentano', 'пентан'], ['hexano', 'гексан'], ['heptano', 'гептан'], ['octano', 'октан'], ['nonano', 'нонан'], ['decano', 'декан']];
  const CH = (n, h) => `C${n === 1 ? '' : n}H${h}`;
  const forms = (n, h) => (n === 1 ? [`CH${h}`, `C1H${h}`] : [`C${n}H${h}`]);
  const HINT_F = L('Ej.: C3H8', 'Напр.: C3H8');
  const NC = L('CNPT', 'н.у.'); // condiciones normales
  const n2 = (es, ru) => L(es, ru);

  const COMP = [
    ['CH4', n2('metano', 'метана')], ['C2H6', n2('etano', 'этана')], ['C3H8', n2('propano', 'пропана')], ['C4H10', n2('butano', 'бутана')],
    ['C2H4', n2('etileno', 'этилена')], ['C3H6', n2('propeno', 'пропена')], ['C2H2', n2('acetileno', 'ацетилена')], ['C6H6', n2('benceno', 'бензола')],
    ['C7H8', n2('tolueno', 'толуола')], ['CH3OH', n2('metanol', 'метанола')], ['C2H5OH', n2('etanol', 'этанола')], ['C3H5(OH)3', n2('glicerina', 'глицерина')],
    ['C6H5OH', n2('fenol', 'фенола')], ['HCHO', n2('metanal (formaldehído)', 'метаналя')], ['CH3CHO', n2('etanal (acetaldehído)', 'этаналя')],
    ['HCOOH', n2('ácido fórmico', 'муравьиной кислоты')], ['CH3COOH', n2('ácido acético', 'уксусной кислоты')], ['CH3COOC2H5', n2('acetato de etilo', 'этилацетата')],
    ['C6H12O6', n2('glucosa', 'глюкозы')], ['C12H22O11', n2('sacarosa', 'сахарозы')], ['CH3NH2', n2('metilamina', 'метиламина')], ['C6H5NH2', n2('anilina', 'анилина')],
    ['NH2CH2COOH', n2('glicina', 'глицина')], ['CH3Cl', n2('clorometano', 'хлорметана')], ['C2H5Cl', n2('cloroetano', 'хлорэтана')],
  ];
  const GASES = COMP.slice(0, 7);
  const de = (nm, f) => L(`${nm.es} ${fm(f)}`, `${nm.ru} ${fm(f)}`);

  // ---------- 1. Estructura e isomería ----------
  tema({
    materia: 'qui', id: 'estructura', titulo: L('Estructura e isomería', 'Теория строения. Изомерия'), icono: '⌬',
    teoria: [
      L('Teoría de Bútlerov (1861): los átomos se unen según su valencia y en un orden determinado; las propiedades dependen de la estructura', 'Теория Бутлерова (1861): атомы соединены согласно валентности в определённом порядке; свойства зависят от строения'),
      L('Valencia del carbono en los compuestos orgánicos: IV', 'Валентность углерода в органических соединениях: IV'),
      L('Isómeros: misma fórmula molecular, distinta estructura', 'Изомеры: одинаковая молекулярная формула, разное строение'),
      L('Homólogos: difieren en uno o varios grupos CH₂ (diferencia homóloga)', 'Гомологи: отличаются на одну или несколько групп CH₂ (гомологическая разность)'),
      L('Hibridación: sp³ — 109°28′ (tetraedro); sp² — 120° (plana); sp — 180° (lineal)', 'Гибридизация: sp³ — 109°28′ (тетраэдр); sp² — 120° (плоская); sp — 180° (линейная)'),
      L('Enlace simple = σ;  doble = σ + π;  triple = σ + 2π', 'Одинарная связь = σ;  двойная = σ + π;  тройная = σ + 2π'),
    ],
    ej: [
      C(L('Valencia del carbono en los compuestos orgánicos', 'Валентность углерода в органических соединениях'), ['IV', 'II', 'III', 'VI']),
      C(L('Autor de la teoría de la estructura química', 'Автор теории химического строения'), [L('A. M. Bútlerov', 'А. М. Бутлеров'), L('D. I. Mendeléiev', 'Д. И. Менделеев'), L('M. V. Lomonósov', 'М. В. Ломоносов'), L('A. Kekulé', 'А. Кекуле')]),
      C(L('Hibridación de los carbonos en los alcanos', 'Гибридизация атомов углерода в алканах'), ['sp³', 'sp²', 'sp', 'sp³d']),
      C(L('Ángulo de enlace en la hibridación sp²', 'Валентный угол при sp²-гибридизации'), ['120°', '109°28′', '180°', '90°']),
      C(L('Hibridación de los carbonos del acetileno', 'Гибридизация атомов углерода в ацетилене'), ['sp', 'sp²', 'sp³', L('Sin hibridar', 'Негибридные')]),
      C(L('Homólogo del metano', 'Гомолог метана'), [L('Etano', 'Этан'), L('Eteno', 'Этен'), L('Benceno', 'Бензол'), L('Metanol', 'Метанол')]),
      C(L('¿Cuántos isómeros tiene el butano C₄H₁₀?', 'Сколько изомеров у бутана C₄H₁₀?'), ['2', '1', '3', '4']),
      TF(L('Los isómeros tienen la misma masa molar', 'Изомеры имеют одинаковую молярную массу'), true, L('Tienen la misma fórmula molecular.', 'У них одинаковая молекулярная формула.')),
      TF(L('El etano y el etileno son homólogos', 'Этан и этилен — гомологи'), false, L('Son de clases distintas (alcano y alqueno).', 'Это разные классы (алкан и алкен).')),
      IN(L('¿Cuántos isómeros estructurales tiene el pentano C₅H₁₂?', 'Сколько структурных изомеров у пентана C₅H₁₂?'), 3, { e: L('n-pentano, 2-metilbutano y 2,2-dimetilpropano', 'н-пентан, 2-метилбутан, 2,2-диметилпропан') }),
      IN(L('¿Cuántos enlaces σ hay en la molécula de etileno C₂H₄?', 'Сколько σ-связей в молекуле этилена C₂H₄?'), 5, { e: '1 C–C + 4 C–H' }),
      IN(L('¿Cuántos enlaces π hay en la molécula de acetileno C₂H₂?', 'Сколько π-связей в молекуле ацетилена C₂H₂?'), 2),
      IN(L('¿Cuántos enlaces σ hay en la molécula de acetileno C₂H₂?', 'Сколько σ-связей в молекуле ацетилена C₂H₂?'), 3, { e: '1 C–C + 2 C–H' }),
      PR(L('Uní la hibridación con el ángulo', 'Соедините гибридизацию с углом'), [['sp³', '109°28′'], ['sp²', '120°'], ['sp', '180°']]),
    ],
    gen: [
      () => {
        const n = R.int(1, 10);
        return IN(L(`¿Cuántos enlaces σ hay en la molécula de ${NOM[n - 1][0]} ${fm(CH(n, 2 * n + 2))}?`, `Сколько σ-связей в молекуле ${NOM[n - 1][1]}а ${fm(CH(n, 2 * n + 2))}?`), 3 * n + 1, { e: `C–C: ${n - 1}, C–H: ${2 * n + 2} → 3n + 1 = ${3 * n + 1}` });
      },
      () => {
        const n = R.int(2, 8); const alq = Math.random() < 0.5;
        const h = alq ? 2 * n : 2 * n - 2;
        const s = alq ? 3 * n - 1 : 3 * n - 3;
        return IN(L(`${alq ? 'Alqueno' : 'Alquino'} ${fm(CH(n, h))} (un enlace múltiple). ¿Cuántos enlaces σ tiene?`, `${alq ? 'Алкен' : 'Алкин'} ${fm(CH(n, h))} (одна кратная связь). Сколько в нём σ-связей?`), s, { e: `C–C: ${n - 1} + C–H: ${h} = ${s}` });
      },
    ],
  });

  // ---------- 2. Alcanos ----------
  tema({
    materia: 'qui', id: 'alcanos', titulo: L('Alcanos', 'Алканы'), icono: 'CH₄',
    teoria: [
      L('Fórmula general CₙH₂ₙ₊₂; carbonos sp³, solo enlaces σ', 'Общая формула CₙH₂ₙ₊₂; атомы C в sp³, только σ-связи'),
      L('Metano, etano, propano, butano, pentano, hexano, heptano, octano, nonano, decano', 'Метан, этан, пропан, бутан, пентан, гексан, гептан, октан, нонан, декан'),
      L('Reacciones típicas: sustitución (halogenación con luz), combustión, craqueo, isomerización, deshidrogenación', 'Типичные реакции: замещение (галогенирование на свету), горение, крекинг, изомеризация, дегидрирование'),
      'CH₄ + Cl₂ →(hν) CH₃Cl + HCl',
      L('Combustión: CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → n CO₂ + (n+1) H₂O', 'Горение: CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → n CO₂ + (n+1) H₂O'),
      L('No decoloran el agua de bromo ni el KMnO₄', 'Не обесцвечивают бромную воду и KMnO₄'),
      L('Síntesis de Wurtz: 2 CH₃Cl + 2 Na → C₂H₆ + 2 NaCl', 'Реакция Вюрца: 2 CH₃Cl + 2 Na → C₂H₆ + 2 NaCl'),
    ],
    ej: [
      C(L('Reacción típica de los alcanos', 'Типичная реакция алканов'), [L('Sustitución', 'Замещение'), L('Adición', 'Присоединение'), L('Polimerización', 'Полимеризация'), L('Hidratación', 'Гидратация')]),
      C(L('CH₄ + Cl₂ (luz) →', 'CH₄ + Cl₂ (свет) →'), ['CH₃Cl + HCl', 'CH₂Cl₂ + H₂', 'C + 4HCl', 'CH₄Cl₂']),
      C(L('Componente principal del gas natural', 'Основной компонент природного газа'), [L('Metano', 'Метан'), L('Propano', 'Пропан'), L('Etileno', 'Этилен'), L('Butano', 'Бутан')]),
      C(L('Nombre de CH₃–CH(CH₃)–CH₃', 'Название CH₃–CH(CH₃)–CH₃'), [L('2-metilpropano', '2-метилпропан'), L('Butano', 'Бутан'), L('2-metilbutano', '2-метилбутан'), L('Propano', 'Пропан')]),
      C(L('La síntesis de Wurtz con CH₃Cl y Na da...', 'Реакция Вюрца с CH₃Cl и Na даёт...'), [L('Etano', 'Этан'), L('Metano', 'Метан'), L('Propano', 'Пропан'), L('Eteno', 'Этен')]),
      TF(L('Los alcanos decoloran el agua de bromo', 'Алканы обесцвечивают бромную воду'), false, L('Son saturados: no reaccionan con agua de bromo en condiciones normales.', 'Они предельные: с бромной водой при обычных условиях не реагируют.')),
      TF(L('El metano es más liviano que el aire', 'Метан легче воздуха'), true, 'M = 16 < 29'),
      IN(L('¿Cuántos moles de O₂ hacen falta para quemar 1 mol de propano?', 'Сколько моль O₂ нужно для сжигания 1 моль пропана?'), 5, { e: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O' }),
      PR(L('Uní la fórmula con el nombre', 'Соедините формулу с названием'), [[fm('CH4'), L('metano', 'метан')], [fm('C3H8'), L('propano', 'пропан')], [fm('C5H12'), L('pentano', 'пентан')], [fm('C8H18'), L('octano', 'октан')]]),
      PR(L('Uní con el ruso', 'Соедините испанское название с русским'), [['etano', 'этан'], ['hexano', 'гексан'], ['heptano', 'гептан'], ['decano', 'декан']]),
    ],
    gen: [
      () => {
        const n = R.int(1, 10);
        return IN(L(`Escribí la fórmula molecular del ${NOM[n - 1][0]} (${NOM[n - 1][1]})`, `Запишите молекулярную формулу: ${NOM[n - 1][1]}`), forms(n, 2 * n + 2), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n + 2)), e: 'CₙH₂ₙ₊₂' });
      },
      () => {
        const n = R.int(1, 10);
        const otros = R.shuffle(NOM.filter((_, i) => i !== n - 1)).slice(0, 3);
        return C(L(`¿Cómo se llama ${fm(CH(n, 2 * n + 2))}?`, `Как называется ${fm(CH(n, 2 * n + 2))}?`), [NOM[n - 1], ...otros].map(x => L(x[0], x[1])));
      },
      () => {
        const n = R.int(1, 10);
        return IN(L(`Masa molar del ${NOM[n - 1][0]} ${fm(CH(n, 2 * n + 2))} (g/mol)`, `Молярная масса: ${NOM[n - 1][1]} ${fm(CH(n, 2 * n + 2))} (г/моль)`), 14 * n + 2, { e: `12·${n} + 1·${2 * n + 2} = ${14 * n + 2}` });
      },
      () => {
        const n = R.int(1, 9);
        return IN(L(`Un alcano tiene M = ${14 * n + 2} g/mol. Escribí su fórmula`, `Молярная масса алкана ${14 * n + 2} г/моль. Запишите его формулу`), forms(n, 2 * n + 2), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n + 2)), e: `14n + 2 = ${14 * n + 2} → n = ${n}` });
      },
      () => {
        const n = R.int(1, 8);
        return IN(L(`¿Cuántos moles de O₂ hacen falta para quemar 1 mol de ${NOM[n - 1][0]}?`, `Сколько моль O₂ нужно для сжигания 1 моль: ${NOM[n - 1][1]}?`), [(3 * n + 1) / 2], { show: num((3 * n + 1) / 2), e: `(3n + 1)/2 = ${num((3 * n + 1) / 2)}` });
      },
      () => {
        const n = R.int(1, 8); const M = 14 * n + 2; const w = 1200 * n / M; const wr = num(Math.round(w * 10) / 10);
        return IN(L(`Porcentaje en masa del carbono en el ${NOM[n - 1][0]} (%, con un decimal)`, `Массовая доля углерода: ${NOM[n - 1][1]} (%, с одним знаком после запятой)`), [w], { tol: 0.15, show: wr, e: `ω(C) = 12·${n} / ${M} · 100 % ≈ ${wr} %` });
      },
    ],
  });

  // ---------- 3. Insaturados ----------
  tema({
    materia: 'qui', id: 'insat', titulo: L('Alquenos, dienos y alquinos', 'Алкены, алкадиены, алкины'), icono: 'C=C',
    teoria: [
      L('Alquenos CₙH₂ₙ (un C=C);  alquinos y dienos CₙH₂ₙ₋₂', 'Алкены CₙH₂ₙ (одна C=C);  алкины и алкадиены CₙH₂ₙ₋₂'),
      L('Reacciones típicas: adición (H₂, Br₂, HBr, H₂O), polimerización, oxidación', 'Типичные реакции: присоединение (H₂, Br₂, HBr, H₂O), полимеризация, окисление'),
      L('Regla de Markovnikov: el H se une al carbono más hidrogenado', 'Правило Марковникова: H присоединяется к более гидрированному атому C'),
      L('Reacciones de reconocimiento: decoloran el agua de bromo y el KMnO₄', 'Качественные реакции: обесцвечивают бромную воду и KMnO₄'),
      L('Etileno C₂H₄; propeno C₃H₆; acetileno C₂H₂; butadieno-1,3 C₄H₆; isopreno C₅H₈', 'Этилен C₂H₄; пропен C₃H₆; ацетилен C₂H₂; бутадиен-1,3 C₄H₆; изопрен C₅H₈'),
      L('Kucherov: C₂H₂ + H₂O →(Hg²⁺) CH₃CHO', 'Реакция Кучерова: C₂H₂ + H₂O →(Hg²⁺) CH₃CHO'),
      L('Acetileno a partir del carburo: CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂', 'Ацетилен из карбида: CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂'),
    ],
    ej: [
      C(L('Propeno + HBr →', 'Пропен + HBr →'), [L('2-bromopropano', '2-бромпропан'), L('1-bromopropano', '1-бромпропан'), L('1,2-dibromopropano', '1,2-дибромпропан'), L('Propano', 'Пропан')], L('Regla de Markovnikov.', 'Правило Марковникова.')),
      C(L('Reacción para obtener polietileno', 'Реакция получения полиэтилена'), [L('Polimerización', 'Полимеризация'), L('Sustitución', 'Замещение'), L('Hidrólisis', 'Гидролиз'), L('Esterificación', 'Этерификация')]),
      C(L('Producto de la reacción de Kucherov con acetileno', 'Продукт реакции Кучерова с ацетиленом'), [L('Acetaldehído (etanal)', 'Уксусный альдегид (этаналь)'), L('Etanol', 'Этанол'), L('Ácido acético', 'Уксусная кислота'), L('Etileno', 'Этилен')]),
      C(L('Monómeros del caucho', 'Мономеры каучука'), [L('Butadieno-1,3 e isopreno', 'Бутадиен-1,3 и изопрен'), L('Etileno y propeno', 'Этилен и пропен'), L('Glucosa', 'Глюкоза'), L('Benceno', 'Бензол')]),
      C('CaC₂ + H₂O → ...', [L('Acetileno', 'Ацетилен'), L('Metano', 'Метан'), L('Etileno', 'Этилен'), L('Etano', 'Этан')]),
      C(L('Etileno + H₂O (catalizador) →', 'Этилен + H₂O (катализатор) →'), [L('Etanol', 'Этанол'), L('Etanal', 'Этаналь'), L('Etano', 'Этан'), L('Ácido acético', 'Уксусная кислота')]),
      TF(L('El etileno decolora el agua de bromo', 'Этилен обесцвечивает бромную воду'), true),
      TF(L('Los alquinos y los alcadienos con el mismo n son isómeros de función', 'Алкины и алкадиены с одинаковым n — межклассовые изомеры'), true, L('Ambos tienen fórmula CₙH₂ₙ₋₂.', 'У обоих формула CₙH₂ₙ₋₂.')),
      IN(L('¿Cuántos moles de Br₂ puede adicionar 1 mol de acetileno?', 'Сколько моль Br₂ может присоединить 1 моль ацетилена?'), 2),
      IN(L('Masa molar del etileno (g/mol)', 'Молярная масса этилена (г/моль)'), 28),
      PR(L('Uní el nombre con la fórmula', 'Соедините название с формулой'), [[L('Etileno', 'Этилен'), fm('C2H4')], [L('Acetileno', 'Ацетилен'), fm('C2H2')], [L('Propeno', 'Пропен'), fm('C3H6')], [L('Butadieno-1,3', 'Бутадиен-1,3'), fm('C4H6')]]),
    ],
    gen: [
      () => {
        const tipo = R.int(0, 3);
        const n = tipo === 3 ? R.int(6, 9) : R.int(2, 8);
        const h = [2 * n + 2, 2 * n, 2 * n - 2, 2 * n - 6][tipo];
        const O = [L('CₙH₂ₙ₊₂ — alcanos', 'CₙH₂ₙ₊₂ — алканы'), L('CₙH₂ₙ — alquenos o cicloalcanos', 'CₙH₂ₙ — алкены или циклоалканы'), L('CₙH₂ₙ₋₂ — alquinos o alcadienos', 'CₙH₂ₙ₋₂ — алкины или алкадиены'), L('CₙH₂ₙ₋₆ — arenos', 'CₙH₂ₙ₋₆ — арены')];
        return C(L(`¿A qué serie pertenece ${fm(CH(n, h))}?`, `К какому ряду относится ${fm(CH(n, h))}?`), [O[tipo], ...O.filter((_, i) => i !== tipo)]);
      },
      () => {
        const n = R.int(2, 7); const alq = Math.random() < 0.5;
        const h = alq ? 2 * n : 2 * n - 2;
        return IN(L(`Masa molar de ${fm(CH(n, h))} (g/mol)`, `Молярная масса ${fm(CH(n, h))} (г/моль)`), 12 * n + h, { e: `12·${n} + ${h} = ${12 * n + h}` });
      },
      () => {
        const x = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        const v = R.int(0, 2);
        if (v === 0) return IN(L(`¿Qué volumen de H₂ (L, CNPT) hace falta para hidrogenar ${num(x)} mol de etileno?`, `Какой объём H₂ (л, н.у.) нужен для гидрирования ${num(x)} моль этилена?`), [22.4 * x], { tol: 0.05, show: num(22.4 * x), e: `C₂H₄ + H₂ → C₂H₆; ${num(x)} · 22,4 = ${num(22.4 * x)}` });
        if (v === 1) return IN(L(`¿Qué volumen de H₂ (L, CNPT) hace falta para hidrogenar completamente ${num(x)} mol de acetileno?`, `Какой объём H₂ (л, н.у.) нужен для полного гидрирования ${num(x)} моль ацетилена?`), [44.8 * x], { tol: 0.05, show: num(44.8 * x), e: `C₂H₂ + 2H₂ → C₂H₆; ${num(2 * x)} · 22,4 = ${num(44.8 * x)}` });
        return IN(L(`¿Qué masa de Br₂ (g) reacciona con ${num(x)} mol de etileno? (M(Br₂) = 160)`, `Какая масса Br₂ (г) реагирует с ${num(x)} моль этилена? (M(Br₂) = 160)`), [160 * x], { tol: 0.05, show: num(160 * x), e: `1 : 1 → ${num(x)} · 160 = ${num(160 * x)}` });
      },
    ],
  });

  // ---------- 4. Arenos ----------
  tema({
    materia: 'qui', id: 'arenos', titulo: L('Arenos (benceno)', 'Арены'), icono: '⬡',
    teoria: [
      L('Fórmula general CₙH₂ₙ₋₆; benceno C₆H₆, tolueno C₆H₅CH₃', 'Общая формула CₙH₂ₙ₋₆; бензол C₆H₆, толуол C₆H₅CH₃'),
      L('Carbonos sp², anillo plano, ángulos de 120°, sistema π de 6 electrones', 'Атомы C в sp², плоское кольцо, углы 120°, единая π-система из 6 электронов'),
      L('Aunque es insaturado, el benceno prefiere la SUSTITUCIÓN: halogenación (FeBr₃), nitración (HNO₃ + H₂SO₄)', 'Хотя бензол непредельный, для него типично ЗАМЕЩЕНИЕ: галогенирование (FeBr₃), нитрование (HNO₃ + H₂SO₄)'),
      L('Adición en condiciones duras: + 3H₂ → ciclohexano; + 3Cl₂ (luz) → hexaclorociclohexano', 'Присоединение в жёстких условиях: + 3H₂ → циклогексан; + 3Cl₂ (свет) → гексахлорциклогексан'),
      L('No decolora el agua de bromo ni el KMnO₄; el tolueno se oxida → ácido benzoico', 'Не обесцвечивает бромную воду и KMnO₄; толуол окисляется → бензойная кислота'),
      L('Zelinski: 3 C₂H₂ →(C act., t) C₆H₆', 'Зелинский: 3 C₂H₂ →(C акт., t) C₆H₆'),
    ],
    ej: [
      C(L('Fórmula del benceno', 'Формула бензола'), [fm('C6H6'), fm('C6H12'), fm('C6H14'), fm('C6H5OH')]),
      C(L('Reacción más típica del benceno', 'Наиболее типичная реакция бензола'), [L('Sustitución', 'Замещение'), L('Adición de agua', 'Присоединение воды'), L('Polimerización', 'Полимеризация'), L('Hidrólisis', 'Гидролиз')]),
      C(L('Benceno + HNO₃ (H₂SO₄) →', 'Бензол + HNO₃ (H₂SO₄) →'), [L('Nitrobenceno', 'Нитробензол'), L('Anilina', 'Анилин'), L('Fenol', 'Фенол'), L('Tolueno', 'Толуол')]),
      C(L('Tolueno + KMnO₄ (calor) →', 'Толуол + KMnO₄ (t) →'), [L('Ácido benzoico', 'Бензойная кислота'), L('Benceno', 'Бензол'), L('Fenol', 'Фенол'), L('Metanol', 'Метанол')]),
      C(L('La trimerización del acetileno (Zelinski) da...', 'Тримеризация ацетилена (Зелинский) даёт...'), [L('Benceno', 'Бензол'), L('Tolueno', 'Толуол'), L('Etileno', 'Этилен'), L('Ciclohexano', 'Циклогексан')]),
      C(L('Hibridación de los carbonos del benceno', 'Гибридизация атомов углерода в бензоле'), ['sp²', 'sp³', 'sp', 'sp³ + sp²']),
      TF(L('El benceno decolora el agua de bromo', 'Бензол обесцвечивает бромную воду'), false),
      TF(L('Benceno + 3H₂ → ciclohexano', 'Бензол + 3H₂ → циклогексан'), true),
      IN(L('Masa molar del benceno (g/mol)', 'Молярная масса бензола (г/моль)'), 78),
      IN(L('Masa molar del tolueno C₇H₈ (g/mol)', 'Молярная масса толуола C₇H₈ (г/моль)'), 92),
      IN(L('¿Cuántos átomos de hidrógeno tiene el tolueno?', 'Сколько атомов водорода в толуоле?'), 8),
    ],
    gen: [
      () => {
        const n = R.int(6, 10);
        return IN(L(`Masa molar del areno ${fm(CH(n, 2 * n - 6))} (g/mol)`, `Молярная масса арена ${fm(CH(n, 2 * n - 6))} (г/моль)`), 14 * n - 6, { e: `12·${n} + ${2 * n - 6} = ${14 * n - 6}` });
      },
      () => {
        const x = R.pick([0.5, 1, 2, 3, 4, 5]);
        return IN(L(`¿Qué volumen de acetileno (L, CNPT) hace falta para obtener ${num(x)} mol de benceno?`, `Какой объём ацетилена (л, н.у.) нужен для получения ${num(x)} моль бензола?`), [67.2 * x], { tol: 0.05, show: num(67.2 * x), e: `3C₂H₂ → C₆H₆; ${num(3 * x)} · 22,4 = ${num(67.2 * x)}` });
      },
      () => {
        const k = R.pick([0.5, 1, 2, 3]);
        return IN(L(`¿Qué masa de benceno (g) se obtiene a partir de ${num(3 * k)} mol de acetileno?`, `Какая масса бензола (г) получится из ${num(3 * k)} моль ацетилена?`), [78 * k], { tol: 0.05, show: num(78 * k), e: `${num(3 * k)} / 3 = ${num(k)}; ${num(k)} · 78 = ${num(78 * k)}` });
      },
    ],
  });

  // ---------- 5. Alcoholes y fenoles ----------
  const ALC = [[L('metanol', 'метанола'), 'CH3OH', ['CH3OH', 'CH4O']], [L('etanol', 'этанола'), 'C2H5OH', ['C2H5OH', 'C2H6O']], [L('propanol', 'пропанола'), 'C3H7OH', ['C3H7OH', 'C3H8O']], [L('butanol', 'бутанола'), 'C4H9OH', ['C4H9OH', 'C4H10O']]];
  tema({
    materia: 'qui', id: 'alcoholes', titulo: L('Alcoholes y fenoles', 'Спирты и фенолы'), icono: '–OH',
    teoria: [
      L('Alcoholes saturados monohidroxilados: CₙH₂ₙ₊₁OH; grupo –OH (hidroxilo)', 'Предельные одноатомные спирты: CₙH₂ₙ₊₁OH; группа –OH (гидроксил)'),
      L('Metanol (¡muy tóxico!), etanol, etilenglicol (2 OH), glicerina (3 OH)', 'Метанол (очень ядовит!), этанол, этиленгликоль (2 OH), глицерин (3 OH)'),
      '2ROH + 2Na → 2RONa + H₂',
      L('Deshidratación (H₂SO₄, >140 °C): C₂H₅OH → C₂H₄ + H₂O', 'Дегидратация (H₂SO₄, >140 °C): C₂H₅OH → C₂H₄ + H₂O'),
      L('Oxidación con CuO: alcohol primario → aldehído', 'Окисление CuO: первичный спирт → альдегид'),
      L('Polialcoholes + Cu(OH)₂ → solución azul intenso', 'Многоатомные спирты + Cu(OH)₂ → ярко-синий раствор'),
      L('Fenol C₆H₅OH: más ácido que el etanol (reacciona con NaOH); + FeCl₃ → violeta; + agua de bromo → precipitado blanco', 'Фенол C₆H₅OH: кислотнее этанола (реагирует с NaOH); + FeCl₃ → фиолетовый; + бромная вода → белый осадок'),
    ],
    ej: [
      C(L('Reacción de reconocimiento de la glicerina', 'Качественная реакция на глицерин'), [L('Cu(OH)₂ → azul intenso', 'Cu(OH)₂ → ярко-синий'), L('FeCl₃ → violeta', 'FeCl₃ → фиолетовый'), L('Espejo de plata', 'Серебряное зеркало'), L('Yodo → azul', 'Йод → синий')]),
      C(L('Fenol + FeCl₃ →', 'Фенол + FeCl₃ →'), [L('Color violeta', 'Фиолетовая окраска'), L('Precipitado blanco', 'Белый осадок'), L('Color azul', 'Синяя окраска'), L('Espejo de plata', 'Серебряное зеркало')]),
      C(L('La deshidratación intramolecular del etanol da...', 'Внутримолекулярная дегидратация этанола даёт...'), [L('Etileno', 'Этилен'), L('Etano', 'Этан'), L('Acetaldehído', 'Уксусный альдегид'), L('Éter dietílico', 'Диэтиловый эфир')]),
      C(L('Etanol + CuO (calor) →', 'Этанол + CuO (t) →'), [L('Acetaldehído', 'Уксусный альдегид'), L('Ácido acético', 'Уксусная кислота'), L('Etileno', 'Этилен'), L('Metanol', 'Метанол')]),
      C(L('Alcohol muy tóxico', 'Очень ядовитый спирт'), [L('Metanol', 'Метанол'), L('Etanol', 'Этанол'), L('Glicerina', 'Глицерин'), L('Propanol', 'Пропанол')]),
      C(L('¿Cuántos grupos OH tiene la glicerina?', 'Сколько групп OH в глицерине?'), ['3', '2', '1', '4']),
      TF(L('El fenol reacciona con NaOH y el etanol no', 'Фенол реагирует с NaOH, а этанол — нет'), true, L('El fenol es más ácido por la influencia del anillo bencénico.', 'Фенол кислотнее из-за влияния бензольного кольца.')),
      TF(L('Los alcoholes son isómeros de función de los éteres', 'Спирты — межклассовые изомеры простых эфиров'), true, L('Por ejemplo C₂H₅OH y CH₃–O–CH₃.', 'Например, C₂H₅OH и CH₃–O–CH₃.')),
      IN(L('Masa molar del etanol (g/mol)', 'Молярная масса этанола (г/моль)'), 46),
      IN(L('Masa molar de la glicerina C₃H₅(OH)₃ (g/mol)', 'Молярная масса глицерина C₃H₅(OH)₃ (г/моль)'), 92),
      PR(L('Uní el nombre con la fórmula', 'Соедините название с формулой'), [[L('Metanol', 'Метанол'), fm('CH3OH')], [L('Etanol', 'Этанол'), fm('C2H5OH')], [L('Glicerina', 'Глицерин'), fm('C3H5(OH)3')], [L('Fenol', 'Фенол'), fm('C6H5OH')]]),
    ],
    gen: [
      () => {
        const n = R.int(1, 8);
        const f = fm(n === 1 ? 'CH3OH' : `C${n}H${2 * n + 1}OH`);
        return IN(L(`Masa molar del alcohol ${f} (g/mol)`, `Молярная масса спирта ${f} (г/моль)`), 14 * n + 18, { e: `14n + 18 = ${14 * n + 18}` });
      },
      () => {
        const [nom, f, ans] = R.pick(ALC);
        return IN(L(`Escribí la fórmula del ${nom.es}`, `Запишите формулу ${nom.ru}`), ans, { kind: 'chem', hint: L('Ej.: C2H5OH', 'Напр.: C2H5OH'), show: fm(f) });
      },
      () => {
        const x = R.pick([0.2, 0.4, 0.5, 1, 2, 3, 4]);
        return IN(L(`¿Qué volumen de H₂ (L, CNPT) se desprende al reaccionar ${num(x)} mol de etanol con sodio en exceso?`, `Какой объём H₂ (л, н.у.) выделится при реакции ${num(x)} моль этанола с избытком натрия?`), [11.2 * x], { tol: 0.05, show: num(11.2 * x),
          e: `2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂; n(H₂) = ${num(x / 2)}; V = ${num(11.2 * x)}` });
      },
      () => {
        const k = R.pick([0.5, 1, 2, 3]);
        return IN(L(`¿Qué masa de etileno (g) se obtiene al deshidratar ${num(46 * k)} g de etanol?`, `Какая масса этилена (г) получится при дегидратации ${num(46 * k)} г этанола?`), [28 * k], { tol: 0.05, show: num(28 * k), e: `n = ${num(46 * k)} / 46 = ${num(k)}; m = ${num(k)} · 28 = ${num(28 * k)}` });
      },
    ],
  });

  // ---------- 6. Aldehídos, ácidos y ésteres ----------
  const ACIDOS = [[L('fórmico', 'муравьиная'), L('formiato', 'метилформиат|этилформиат|пропилформиат')], [L('acético', 'уксусная'), L('acetato', 'метилацетат|этилацетат|пропилацетат')], [L('propiónico', 'пропионовая'), L('propionato', 'метилпропионат|этилпропионат|пропилпропионат')]];
  const ALQ = [[L('metílico', 'метиловый'), 'metilo', 0], [L('etílico', 'этиловый'), 'etilo', 1], [L('propílico', 'пропиловый'), 'propilo', 2]];
  const esterNom = (ac, al) => L(`${ac[1].es[0].toUpperCase() + ac[1].es.slice(1)} de ${al[1]}`, ac[1].ru.split('|')[al[2]].replace(/^./, c => c.toUpperCase()));
  tema({
    materia: 'qui', id: 'carbonilos', titulo: L('Aldehídos, ácidos y ésteres', 'Альдегиды, кислоты, сложные эфиры'), icono: 'COOH',
    teoria: [
      L('Aldehídos: grupo –CHO; saturados CₙH₂ₙO', 'Альдегиды: группа –CHO; предельные CₙH₂ₙO'),
      L('Espejo de plata (Tollens): R–CHO + Ag₂O (amoniacal) → R–COOH + 2Ag↓', 'Серебряное зеркало: R–CHO + Ag₂O (аммиачный р-р) → R–COOH + 2Ag↓'),
      L('Con Cu(OH)₂ al calentar: precipitado rojo ladrillo de Cu₂O', 'С Cu(OH)₂ при нагревании: кирпично-красный осадок Cu₂O'),
      L('Ácidos carboxílicos: grupo –COOH; saturados monocarboxílicos CₙH₂ₙ₊₁COOH', 'Карбоновые кислоты: группа –COOH; предельные одноосновные CₙH₂ₙ₊₁COOH'),
      L('Esterificación: ácido + alcohol ⇄ éster + agua (H₂SO₄ conc.)', 'Этерификация: кислота + спирт ⇄ сложный эфир + вода (H₂SO₄ конц.)'),
      L('Grasas: ésteres de la glicerina y ácidos grasos superiores', 'Жиры: сложные эфиры глицерина и высших жирных кислот'),
      L('Hidrólisis alcalina de las grasas = saponificación → glicerina + jabones', 'Щелочной гидролиз жиров = омыление → глицерин + мыла'),
    ],
    ej: [
      C(L('El formol es una solución acuosa de...', 'Формалин — водный раствор...'), [L('Metanal (formaldehído)', 'Метаналя (формальдегида)'), L('Etanal', 'Этаналя'), L('Metanol', 'Метанола'), L('Ácido fórmico', 'Муравьиной кислоты')]),
      C(L('El vinagre es una solución de...', 'Столовый уксус — раствор...'), [L('Ácido acético', 'Уксусной кислоты'), L('Ácido fórmico', 'Муравьиной кислоты'), L('Etanol', 'Этанола'), L('Acetaldehído', 'Уксусного альдегида')]),
      C(L('El acetato de etilo se obtiene a partir de...', 'Этилацетат получают из...'), [L('Ácido acético y etanol', 'Уксусной кислоты и этанола'), L('Ácido fórmico y metanol', 'Муравьиной кислоты и метанола'), L('Etanal y etanol', 'Этаналя и этанола'), L('Ácido acético y metanol', 'Уксусной кислоты и метанола')]),
      C(L('Productos de la saponificación de una grasa', 'Продукты омыления жира'), [L('Glicerina y sales de ácidos grasos (jabón)', 'Глицерин и соли жирных кислот (мыло)'), L('Glicerina y agua', 'Глицерин и вода'), L('Etanol y ácido', 'Этанол и кислота'), L('Glucosa', 'Глюкоза')]),
      C(L('La oxidación del acetaldehído da...', 'Окисление уксусного альдегида даёт...'), [L('Ácido acético', 'Уксусную кислоту'), L('Etanol', 'Этанол'), L('Etileno', 'Этилен'), L('Acetona', 'Ацетон')]),
      C(L('Precipitado al calentar un aldehído con Cu(OH)₂', 'Осадок при нагревании альдегида с Cu(OH)₂'), [L('Rojo ladrillo (Cu₂O)', 'Кирпично-красный (Cu₂O)'), L('Azul', 'Синий'), L('Blanco', 'Белый'), L('Negro', 'Чёрный')]),
      TF(L('El ácido fórmico da la reacción del espejo de plata', 'Муравьиная кислота даёт реакцию серебряного зеркала'), true, L('Tiene un grupo aldehído en su estructura.', 'В её строении есть альдегидная группа.')),
      TF(L('La esterificación es una reacción reversible', 'Реакция этерификации обратима'), true),
      IN(L('Masa molar del ácido acético CH₃COOH (g/mol)', 'Молярная масса уксусной кислоты CH₃COOH (г/моль)'), 60),
      PR(L('Uní el grupo funcional con la clase', 'Соедините функциональную группу с классом'), [['–OH', L('Alcoholes', 'Спирты')], ['–CHO', L('Aldehídos', 'Альдегиды')], ['–COOH', L('Ácidos carboxílicos', 'Карбоновые кислоты')], ['–COO–', L('Ésteres', 'Сложные эфиры')], ['–NH₂', L('Aminas', 'Амины')]]),
    ],
    gen: [
      () => {
        const n = R.int(1, 6); const f = fm(`C${n === 1 ? '' : n}H${2 * n}O`);
        return IN(L(`Masa molar del aldehído ${f} (g/mol)`, `Молярная масса альдегида ${f} (г/моль)`), 14 * n + 16, { e: `14n + 16 = ${14 * n + 16}` });
      },
      () => {
        const n = R.int(0, 5);
        const f = fm(n === 0 ? 'HCOOH' : n === 1 ? 'CH3COOH' : `C${n}H${2 * n + 1}COOH`);
        return IN(L(`Masa molar del ácido ${f} (g/mol)`, `Молярная масса кислоты ${f} (г/моль)`), 14 * n + 46, { e: `14n + 46 = ${14 * n + 46}` });
      },
      () => {
        const x = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]);
        return IN(L(`¿Qué masa de plata (g) se forma en la reacción del espejo de plata con ${num(x)} mol de etanal? (Ar(Ag) = 108)`, `Какая масса серебра (г) образуется в реакции серебряного зеркала с ${num(x)} моль этаналя? (Ar(Ag) = 108)`), [216 * x], { tol: 0.05, show: num(216 * x),
          e: L(`1 mol de aldehído → 2 mol de Ag: ${num(2 * x)} · 108 = ${num(216 * x)}`, `1 моль альдегида → 2 моль Ag: ${num(2 * x)} · 108 = ${num(216 * x)}`) });
      },
      () => {
        const ac = R.pick(ACIDOS), al = R.pick(ALQ);
        const dist = R.shuffle([
          ...ACIDOS.filter(x => x !== ac).map(x => esterNom(x, al)),
          ...ALQ.filter(x => x !== al).map(x => esterNom(ac, x)),
        ]).slice(0, 3);
        return C(L(`Ácido ${ac[0].es} + alcohol ${al[0].es} → ?`, `${ac[0].ru.replace(/^./, c => c.toUpperCase())} кислота + ${al[0].ru} спирт → ?`), [esterNom(ac, al), ...dist]);
      },
    ],
  });

  // ---------- 7. Hidratos de carbono, aminas y proteínas ----------
  tema({
    materia: 'qui', id: 'biomol', titulo: L('Hidratos de carbono, aminas y proteínas', 'Углеводы, амины, белки'), icono: 'NH₂',
    teoria: [
      L('Glucosa C₆H₁₂O₆: aldehído-alcohol; da el espejo de plata; isómero de la fructosa', 'Глюкоза C₆H₁₂O₆: альдегидоспирт; даёт серебряное зеркало; изомер фруктозы'),
      L('Sacarosa C₁₂H₂₂O₁₁ = glucosa + fructosa', 'Сахароза C₁₂H₂₂O₁₁ = глюкоза + фруктоза'),
      L('Almidón y celulosa: (C₆H₁₀O₅)ₙ;  almidón + I₂ → azul', 'Крахмал и целлюлоза: (C₆H₁₀O₅)ₙ;  крахмал + I₂ → синий'),
      L('Fermentación alcohólica: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'Спиртовое брожение: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂'),
      L('Aminas: derivados del NH₃, propiedades básicas; anilina C₆H₅NH₂', 'Амины: производные NH₃, основные свойства; анилин C₆H₅NH₂'),
      L('Aminoácidos: –NH₂ y –COOH → anfóteros; forman enlaces peptídicos', 'Аминокислоты: –NH₂ и –COOH → амфотерны; образуют пептидные связи'),
      L('Reacciones de color de las proteínas: biuret (violeta), xantoproteica (amarillo con HNO₃)', 'Цветные реакции белков: биуретовая (фиолетовая), ксантопротеиновая (жёлтая с HNO₃)'),
    ],
    ej: [
      C(L('Almidón + yodo →', 'Крахмал + йод →'), [L('Color azul', 'Синяя окраска'), L('Color rojo', 'Красная окраска'), L('Precipitado blanco', 'Белый осадок'), L('Espejo de plata', 'Серебряное зеркало')]),
      C(L('La reacción del biuret de las proteínas da color...', 'Биуретовая реакция белков даёт окраску...'), [L('Violeta', 'Фиолетовую'), L('Amarillo', 'Жёлтую'), L('Azul', 'Синюю'), L('Rojo', 'Красную')]),
      C(L('Fórmula de la glicina', 'Формула глицина'), [fm('NH2CH2COOH'), fm('CH3NH2'), fm('C6H5NH2'), fm('CH3COOH')]),
      C(L('Fórmula de la anilina', 'Формула анилина'), [fm('C6H5NH2'), fm('C6H5OH'), fm('C6H5NO2'), fm('CH3NH2')]),
      C(L('Isómero de la glucosa', 'Изомер глюкозы'), [L('Fructosa', 'Фруктоза'), L('Sacarosa', 'Сахароза'), L('Almidón', 'Крахмал'), L('Ribosa', 'Рибоза')]),
      C(L('Productos de la fermentación alcohólica de la glucosa', 'Продукты спиртового брожения глюкозы'), [L('Etanol y CO₂', 'Этанол и CO₂'), L('Ácido láctico', 'Молочная кислота'), L('Etanol y H₂', 'Этанол и H₂'), L('Ácido acético y agua', 'Уксусная кислота и вода')]),
      TF(L('Los aminoácidos son compuestos anfóteros', 'Аминокислоты — амфотерные соединения'), true),
      TF(L('Las aminas tienen propiedades ácidas', 'Амины проявляют кислотные свойства'), false, L('Son bases (como el amoníaco).', 'Это основания (как аммиак).')),
      IN(L('Masa molar de la glucosa (g/mol)', 'Молярная масса глюкозы (г/моль)'), 180),
      IN(L('Masa molar de la sacarosa (g/mol)', 'Молярная масса сахарозы (г/моль)'), 342),
      IN(L('Masa molar de la glicina NH₂CH₂COOH (g/mol)', 'Молярная масса глицина NH₂CH₂COOH (г/моль)'), 75),
    ],
    gen: [
      () => {
        const x = R.pick([0.5, 1, 1.5, 2, 3, 4]);
        if (Math.random() < 0.5) return IN(L(`¿Qué masa de etanol (g) se obtiene por fermentación de ${num(x)} mol de glucosa?`, `Какая масса этанола (г) получится при брожении ${num(x)} моль глюкозы?`), [92 * x], { tol: 0.05, show: num(92 * x), e: `C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂; ${num(2 * x)} · 46 = ${num(92 * x)}` });
        return IN(L(`¿Qué volumen de CO₂ (L, CNPT) se libera en la fermentación de ${num(180 * x)} g de glucosa?`, `Какой объём CO₂ (л, н.у.) выделится при брожении ${num(180 * x)} г глюкозы?`), [44.8 * x], { tol: 0.05, show: num(44.8 * x), e: `n = ${num(x)}; CO₂: ${num(2 * x)} · 22,4 = ${num(44.8 * x)}` });
      },
      () => {
        const n = R.int(2, 4);
        return IN(L(`¿Cuántos dipéptidos distintos se pueden formar con ${n} aminoácidos diferentes (se pueden repetir)?`, `Сколько разных дипептидов можно получить из ${n} разных аминокислот (с повторениями)?`), n * n, { e: L(`${n} · ${n} = ${n * n} (el orden importa)`, `${n} · ${n} = ${n * n} (порядок важен)`) });
      },
    ],
  });

  // ---------- 8. Cálculos ----------
  tema({
    materia: 'qui', id: 'calculos', titulo: L('Cálculos químicos', 'Расчётные задачи'), icono: 'n=m/M',
    teoria: [
      L('n = m / M;   V = n · Vm;   Vm = 22,4 L/mol (CNPT)', 'n = m / M;   V = n · Vm;   Vm = 22,4 л/моль (н.у.)'),
      'N = n · Nₐ;   Nₐ = 6,02·10²³ mol⁻¹',
      L('Porcentaje en masa: ω(E) = k · Ar(E) / Mr · 100 %', 'Массовая доля: ω(E) = k · Ar(E) / Mr · 100 %'),
      L('Densidad relativa: D = M₁ / M₂;   M = 2·D(H₂);   M = 29·D(aire)', 'Относительная плотность: D = M₁ / M₂;   M = 2·D(H₂);   M = 29·D(возд.)'),
      L('Masas atómicas: H 1, C 12, N 14, O 16, Cl 35,5', 'Атомные массы: H 1, C 12, N 14, O 16, Cl 35,5'),
      L('Para hallar la fórmula: x : y = ω(C)/12 : ω(H)/1', 'Вывод формулы: x : y = ω(C)/12 : ω(H)/1'),
    ],
    ej: [
      C(L('¿Qué volumen ocupa 1 mol de cualquier gas en CNPT?', 'Какой объём занимает 1 моль любого газа при н.у.?'), [L('22,4 L', '22,4 л'), L('1 L', '1 л'), L('6,02 L', '6,02 л'), L('29 L', '29 л')]),
      C(L('Un hidrocarburo con ω(C) = 85,7 % y D(H₂) = 14 es...', 'Углеводород с ω(C) = 85,7 % и D(H₂) = 14 — это...'), [L('Etileno C₂H₄', 'Этилен C₂H₄'), L('Etano C₂H₆', 'Этан C₂H₆'), L('Acetileno C₂H₂', 'Ацетилен C₂H₂'), L('Propeno C₃H₆', 'Пропен C₃H₆')], L('M = 28; para CₙH₂ₙ ω(C) = 85,7 % → C₂H₄.', 'M = 28; у CₙH₂ₙ ω(C) = 85,7 % → C₂H₄.')),
      IN(L('¿Cuántos moles hay en 88 g de CO₂?', 'Сколько моль в 88 г CO₂?'), 2, { e: 'M(CO₂) = 44; 88/44 = 2' }),
      IN(L('¿Qué masa (g) tienen 11,2 L de metano (CNPT)?', 'Какова масса (г) 11,2 л метана (н.у.)?'), 8, { e: 'n = 0,5; m = 0,5 · 16 = 8' }),
      IN(L('Masa molar de un gas con D(aire) = 2 (g/mol)', 'Молярная масса газа с D(возд.) = 2 (г/моль)'), 58, { e: '29 · 2 = 58' }),
    ],
    gen: [
      () => {
        const [f, nm] = R.pick(COMP);
        return IN(L(`Masa molar de ${nm.es} ${fm(f)} (g/mol)`, `Молярная масса ${nm.ru} ${fm(f)} (г/моль)`), molar(f), { tol: 0.01, show: num(molar(f)), e: `M = ${num(molar(f))}` });
      },
      () => {
        const [f, nm] = R.pick(COMP); const M = molar(f);
        const k = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        return IN(L(`¿Cuántos moles hay en ${num(M * k)} g de ${nm.es}?`, `Сколько моль в ${num(M * k)} г ${nm.ru}?`), [k], { tol: 0.002, show: num(k), e: `n = m/M = ${num(M * k)} / ${num(M)} = ${num(k)}` });
      },
      () => {
        const [f, nm] = R.pick(GASES); const M = molar(f);
        const k = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 3]);
        return IN(L(`¿Qué volumen (L, CNPT) ocupan ${num(M * k)} g de ${nm.es}?`, `Какой объём (л, н.у.) занимают ${num(M * k)} г ${nm.ru}?`), [22.4 * k], { tol: 0.02, show: num(22.4 * k), e: `n = ${num(M * k)}/${M} = ${num(k)}; V = ${num(k)} · 22,4 = ${num(22.4 * k)}` });
      },
      () => {
        const [f, nm] = R.pick(COMP); const a = atoms(f); const M = molar(f);
        const el = R.pick(Object.keys(a).filter(e => e !== 'H' || Math.random() < 0.3));
        const w = a[el] * AR[el] / M * 100; const wr = num(Math.round(w * 10) / 10);
        return IN(L(`Porcentaje en masa de ${el} en ${nm.es} ${fm(f)} (%, con un decimal)`, `Массовая доля ${el} в составе ${nm.ru} ${fm(f)} (%, с одним знаком)`), [w], { tol: 0.15, show: wr,
          e: `ω = ${a[el]}·${num(AR[el])} / ${num(M)} · 100 % ≈ ${wr} %` });
      },
      () => {
        const n = R.int(1, 8); const D = 7 * n + 1;
        return IN(L(`Un alcano tiene densidad relativa respecto del hidrógeno D(H₂) = ${D}. Escribí su fórmula`, `Плотность алкана по водороду D(H₂) = ${D}. Запишите его формулу`), forms(n, 2 * n + 2), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n + 2)),
          e: `M = 2 · ${D} = ${2 * D}; 14n + 2 = ${2 * D} → n = ${n}` });
      },
      () => {
        const n = R.int(2, 6);
        return IN(L(`Un hidrocarburo tiene ω(C) = 85,7 % y D(H₂) = ${7 * n}. Escribí su fórmula`, `Углеводород: ω(C) = 85,7 %, D(H₂) = ${7 * n}. Запишите его формулу`), forms(n, 2 * n), { kind: 'chem', hint: HINT_F, show: fm(CH(n, 2 * n)),
          e: `x : y = 85,7/12 : 14,3/1 = 1 : 2 → (CH₂)ₙ; M = ${14 * n} → n = ${n}` });
      },
      () => {
        const [f, nm] = R.pick(GASES); const M = molar(f);
        return IN(L(`Densidad relativa del ${nm.es} respecto del hidrógeno, D(H₂)`, `Относительная плотность ${nm.ru} по водороду D(H₂)`), [M / 2], { tol: 0.01, show: num(M / 2), e: `D = ${M} / 2 = ${num(M / 2)}` });
      },
    ],
  });
})();
