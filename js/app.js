'use strict';
(function () {
  // ---------- Textos de la interfaz ----------
  const UI = {
    es: {
      materias: { mat: 'Matemática', bio: 'Biología', qui: 'Química' },
      sub: { mat: 'Álgebra y geometría', bio: 'Biología general', qui: 'Química orgánica' },
      temas: 'temas', mix: '🎲 Repaso mixto', mixw: '✍️ Solo escribir',
      racha: 'Racha de días', xp: 'Experiencia',
      nota: 'Programa de 10.º año de la escuela rusa (ФГОС). Tu progreso se guarda en este navegador.',
      fijos: 'ejercicios fijos', escribir: 'para escribir', gen: '∞ generados', lecc: 'lecciones', mejor: 'mejor',
      machete: '📖 Machete', empezar: 'Empezar lección', practica: '✍️ Práctica escrita', cerrar: 'Cerrar',
      kind: { choice: 'Elegí la respuesta correcta', tf: '¿Verdadero o falso?', input: '✍️ Escribí la respuesta', pairs: 'Uní las parejas' },
      rep: '↻ Error anterior', salir: '¿Salir de la lección? Vas a perder el progreso de esta lección.',
      phNum: 'Escribí un número', phTxt: 'Tu respuesta', comprobar: 'Comprobar', continuar: 'Continuar',
      noEntiendo: 'No entiendo ese número. Ejemplos válidos: 2,5   −3/4   √3/2   2π/3',
      bien: ['¡Bárbaro!', '¡Muy bien!', '¡Genial!', '¡Excelente!', '¡Diez puntos!', '¡Perfecto!', '¡Eso!'],
      mal: 'Incorrecto', correcta: 'Respuesta correcta:', verdadero: 'Verdadero', falso: 'Falso',
      pares: n => `Completado con ${n} ${n === 1 ? 'error' : 'errores'}`,
      r100: '¡Lección perfecta!', r80: '¡Lección completada!', r50: '¡Bien! Seguí practicando', r0: 'Repasá el machete y volvé a intentarlo',
      precision: 'Precisión', tiempo: 'Tiempo', dias: n => (n === 1 ? 'día' : 'días'), combo: 'Mejor combo',
      otra: 'Otra ronda', ahoraEsc: '✍️ Ahora solo escribir', volver: 'Volver al inicio',
      repaso: 'repaso', soloEsc: 'escribir',
      usuario: 'Usuario', contrasena: 'Contraseña', entrar: 'Entrar', entrando: 'Entrando…', cargando: 'Cargando…',
      salirCuenta: 'Salir', loginSub: 'Ingresá con tu usuario y contraseña',
      errCred: 'Usuario o contraseña incorrectos', errMuchos: 'Demasiados intentos. Esperá unos minutos.',
      errRed: 'No hay conexión. Revisá internet y probá de nuevo.', errOtro: 'No se pudo entrar',
      nubeOk: '☁️ Progreso guardado', nubeMal: '⚠️ No se pudo guardar en la nube (quedó guardado en este dispositivo)',
      verPanel: '📊 Panel', locale: 'es-AR',
      p: {
        de: n => `Progreso de ${n}`, actualizar: '↻ Actualizar', xp: 'XP total', racha: 'Racha', lecciones: 'Lecciones',
        ultima: 'Última actividad', nunca: 'Todavía no practicó', prec7: 'Precisión · 7 días', min7: 'Minutos · 7 días',
        actividad: 'Actividad de los últimos 14 días', porTema: 'Progreso por tema', reforzar: 'Temas para reforzar',
        nadaReforzar: 'Nada por ahora 👍', recientes: 'Últimas lecciones', sinErrores: 'Sin errores 🎉',
        respondio: 'Respondió', correcta: 'Correcta', sinPracticar: 'sin practicar', lecc: 'lecc.', prom: 'prom.', mejor: 'mejor',
        hace: d => (d === 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`),
        modo: { mixta: 'Lección', escribir: 'Escritura' }, errores: n => `${n} ${n === 1 ? 'error' : 'errores'}`,
        practicar: '✍️ Practicar yo también', vacio: n => `Todavía no hay lecciones. Cuando ${n} termine una, aparece acá.`,
        errCarga: 'No se pudo cargar el progreso. Revisá la conexión y las reglas de Firestore.', min: 'min',
      },
    },
    ru: {
      materias: { mat: 'Математика', bio: 'Биология', qui: 'Химия' },
      sub: { mat: 'Алгебра и геометрия', bio: 'Общая биология', qui: 'Органическая химия' },
      temas: 'тем', mix: '🎲 Повторение', mixw: '✍️ Только ввод',
      racha: 'Дней подряд', xp: 'Опыт',
      nota: 'Программа 10 класса (ФГОС). Прогресс сохраняется в этом браузере.',
      fijos: 'заданий', escribir: 'с вводом ответа', gen: '∞ генерируемых', lecc: 'уроков', mejor: 'лучший',
      machete: '📖 Шпаргалка', empezar: 'Начать урок', practica: '✍️ Письменная практика', cerrar: 'Закрыть',
      kind: { choice: 'Выберите правильный ответ', tf: 'Верно или неверно?', input: '✍️ Впишите ответ', pairs: 'Соедините пары' },
      rep: '↻ Повтор ошибки', salir: 'Выйти из урока? Прогресс этого урока будет потерян.',
      phNum: 'Введите число', phTxt: 'Ваш ответ', comprobar: 'Проверить', continuar: 'Дальше',
      noEntiendo: 'Не понимаю число. Примеры: 2,5   −3/4   √3/2   2π/3',
      bien: ['Отлично!', 'Верно!', 'Молодец!', 'Супер!', 'Так держать!', 'Великолепно!'],
      mal: 'Неверно', correcta: 'Правильный ответ:', verdadero: 'Верно', falso: 'Неверно',
      pares: n => `Готово, ошибок: ${n}`,
      r100: 'Идеальный урок!', r80: 'Урок пройден!', r50: 'Хорошо! Продолжайте', r0: 'Повторите шпаргалку и попробуйте снова',
      precision: 'Точность', tiempo: 'Время', dias: n => (n % 10 === 1 && n % 100 !== 11 ? 'день' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'дня' : 'дней'), combo: 'Лучшая серия',
      otra: 'Ещё раунд', ahoraEsc: '✍️ Теперь только ввод', volver: 'На главную',
      repaso: 'повторение', soloEsc: 'ввод ответа',
      usuario: 'Логин', contrasena: 'Пароль', entrar: 'Войти', entrando: 'Вход…', cargando: 'Загрузка…',
      salirCuenta: 'Выйти', loginSub: 'Введите логин и пароль',
      errCred: 'Неверный логин или пароль', errMuchos: 'Слишком много попыток. Подождите несколько минут.',
      errRed: 'Нет соединения. Проверьте интернет и попробуйте снова.', errOtro: 'Не удалось войти',
      nubeOk: '☁️ Прогресс сохранён', nubeMal: '⚠️ Не удалось сохранить в облако (сохранено на этом устройстве)',
      verPanel: '📊 Панель', locale: 'ru-RU',
      p: {
        de: n => `Прогресс: ${n}`, actualizar: '↻ Обновить', xp: 'Всего XP', racha: 'Серия', lecciones: 'Уроков',
        ultima: 'Последняя активность', nunca: 'Ещё не занимался', prec7: 'Точность · 7 дней', min7: 'Минут · 7 дней',
        actividad: 'Активность за 14 дней', porTema: 'Прогресс по темам', reforzar: 'Темы, которые стоит подтянуть',
        nadaReforzar: 'Пока всё хорошо 👍', recientes: 'Последние уроки', sinErrores: 'Без ошибок 🎉',
        respondio: 'Ответ', correcta: 'Правильно', sinPracticar: 'не начата', lecc: 'ур.', prom: 'ср.', mejor: 'лучш.',
        hace: d => (d === 0 ? 'сегодня' : d === 1 ? 'вчера' : `${d} дн. назад`),
        modo: { mixta: 'Урок', escribir: 'Ввод' }, errores: n => `ошибок: ${n}`,
        practicar: '✍️ Позаниматься самому', vacio: n => `Уроков пока нет. Когда ${n} закончит урок, он появится здесь.`,
        errCarga: 'Не удалось загрузить прогресс. Проверьте соединение и правила Firestore.', min: 'мин',
      },
    },
  };
  const COLORES = {
    mat: { color: '#1cb0f6', sombra: '#1899d6', emoji: '📐' },
    bio: { color: '#58cc02', sombra: '#46a302', emoji: '🧬' },
    qui: { color: '#ce82ff', sombra: '#a568cc', emoji: '⚗️' },
  };
  const LEN = 12; // ejercicios por lección
  const app = document.getElementById('app');

  // ---------- Guardado ----------
  const KEY = 'estudiar10-v1';
  const BASE = { xp: 0, racha: 0, ultimo: '', prog: {}, materia: 'mat', hechos: 0 };
  let USER = null; // usuario con sesión (si hay nube)
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
  const keyLocal = () => (USER ? `${KEY}-${USER}` : KEY);
  let S = Object.assign({}, BASE);
  function cargarLocal() { try { S = Object.assign({}, BASE, JSON.parse(lsGet(keyLocal()) || '{}')); } catch (e) { S = Object.assign({}, BASE); } }
  const save = () => lsSet(keyLocal(), JSON.stringify(S));
  setLang(lsGet(KEY + '-lang') || (/^ru/i.test(navigator.language || '') ? 'ru' : 'es'));
  const cambiarIdioma = l => { setLang(l); lsSet(KEY + '-lang', LANG); aplicarIdioma(); };
  const langToggle = () => `<div class="lang" role="group" aria-label="Idioma / Язык">
      <button class="lg ${LANG === 'es' ? 'on' : ''}" data-l="es" title="Español (Argentina)">ES</button>
      <button class="lg ${LANG === 'ru' ? 'on' : ''}" data-l="ru" title="Русский">RU</button>
    </div>`;
  const bindLang = rerender => app.querySelectorAll('.lg').forEach(b => b.onclick = () => { cambiarIdioma(b.dataset.l); rerender(); });
  const T = () => UI[LANG];
  const OTRO = () => (LANG === 'es' ? 'ru' : 'es');
  function aplicarIdioma() {
    document.documentElement.lang = LANG === 'ru' ? 'ru' : 'es-AR';
    document.title = LANG === 'ru' ? 'Учёба · 10 класс — математика, биология, химия' : 'Estudiar · 10.º año — Matemática, Biología, Química';
  }
  aplicarIdioma();

  const dia = (ms = 0) => { const d = new Date(Date.now() - ms); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const rachaVisible = () => (S.ultimo === dia() || S.ultimo === dia(864e5) ? S.racha : 0);
  function registrarDia() {
    if (S.ultimo === dia()) return;
    S.racha = S.ultimo === dia(864e5) ? S.racha + 1 : 1;
    S.ultimo = dia();
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Inicio ----------
  function home() {
    L = null;
    const m = S.materia, M = COLORES[m], t = T();
    const temas = TEMAS.filter(x => x.materia === m);
    const OFF = [0, 52, 78, 52, 0, -52, -78, -52];
    document.documentElement.style.setProperty('--mc', M.color);
    document.documentElement.style.setProperty('--mcs', M.sombra);
    app.innerHTML = `
      <header class="top">
        <div class="brand">${LANG === 'ru' ? 'Учёба' : 'Estudiar'}<span>10 класс</span></div>
        <div class="stats">
          ${langToggle()}
          <span class="stat fire" title="${t.racha}">🔥 ${rachaVisible()}</span>
          <span class="stat xp" title="${t.xp}">⚡ ${S.xp}</span>
        </div>
      </header>
      ${USER ? `<div class="userbar"><span>👤 ${esc(USER)}</span>
        ${Nube.rol() === 'padre' ? `<button class="link" id="panel">${t.verPanel}</button>` : ''}
        <button class="link" id="logout">${t.salirCuenta}</button></div>` : ''}
      <nav class="tabs">
        ${Object.entries(COLORES).map(([k, v]) => `<button class="tab ${k === m ? 'on' : ''}" data-m="${k}" style="--c:${v.color};--s:${v.sombra}"><span>${v.emoji}</span>${t.materias[k]}</button>`).join('')}
      </nav>
      <section class="banner">
        <div>
          <div class="b-t">${t.materias[m]}</div>
          <div class="b-s">${t.sub[m]} · ${temas.length} ${t.temas}</div>
        </div>
        <div class="b-btns">
          <button class="btn sm white" id="mix">${t.mix}</button>
          <button class="btn sm white" id="mixw">${t.mixw}</button>
        </div>
      </section>
      <main class="path">
        ${temas.map((x, i) => {
          const p = S.prog[x.id] || { n: 0, best: 0 };
          const lvl = Math.min(5, p.n);
          return `<div class="node-wrap" style="transform:translateX(${OFF[i % OFF.length]}px)">
            <button class="node ${p.n ? 'done' : ''}" data-t="${x.id}" style="--lvl:${lvl * 20}%">
              <span class="ring"></span><span class="ic">${x.icono}</span>
              ${lvl ? `<span class="crown">👑${lvl}</span>` : ''}
            </button>
            <div class="n-t">${tx(x.titulo)}</div>
            <div class="n-ru">${tx(x.titulo, OTRO())}</div>
          </div>`;
        }).join('')}
        <p class="foot-note">${t.nota}</p>
      </main>`;
    bindLang(home);
    const lo = app.querySelector('#logout'); if (lo) lo.onclick = salir;
    const pn = app.querySelector('#panel'); if (pn) pn.onclick = panelPadre;
    app.querySelectorAll('.tab').forEach(b => b.onclick = () => { S.materia = b.dataset.m; save(); home(); window.scrollTo(0, 0); });
    app.querySelectorAll('.node').forEach(b => b.onclick = () => sheet(TEMAS.find(x => x.id === b.dataset.t)));
    app.querySelector('#mix').onclick = () => start(temas, 'mixta', { m, tipo: 'repaso' });
    app.querySelector('#mixw').onclick = () => start(temas, 'escribir', { m, tipo: 'soloEsc' });
  }

  // ---------- Ficha del tema ----------
  function sheet(tm) {
    const t = T();
    const p = S.prog[tm.id] || { n: 0, best: 0 };
    const nIn = tm.ej.filter(e => e.t === 'input').length;
    const div = document.createElement('div');
    div.className = 'sheet-bg';
    div.innerHTML = `
      <div class="sheet" role="dialog" aria-label="${esc(tx(tm.titulo))}">
        <div class="grab"></div>
        <div class="sh-head">
          <div class="sh-ic">${tm.icono}</div>
          <div><div class="sh-t">${tx(tm.titulo)}</div><div class="sh-ru">${tx(tm.titulo, OTRO())}</div></div>
        </div>
        <div class="sh-meta">${tm.ej.length} ${t.fijos} · ${nIn} ${t.escribir} · ${(tm.gen || []).length ? t.gen : ''}${p.n ? ` · ${p.n} ${t.lecc} · ${t.mejor} ${p.best} %` : ''}</div>
        <details class="chuleta" ${p.n ? '' : 'open'}>
          <summary>${t.machete}</summary>
          <ul>${tm.teoria.map(x => `<li>${tx(x)}</li>`).join('')}</ul>
        </details>
        <button class="btn big green" id="go">${t.empezar}</button>
        <button class="btn big blue" id="gow">${t.practica}</button>
        <button class="btn big ghost" id="cl">${t.cerrar}</button>
      </div>`;
    document.body.appendChild(div);
    requestAnimationFrame(() => div.classList.add('on'));
    const close = () => { div.classList.remove('on'); setTimeout(() => div.remove(), 200); };
    div.onclick = e => { if (e.target === div) close(); };
    div.querySelector('#cl').onclick = close;
    div.querySelector('#go').onclick = () => { div.remove(); start([tm], 'mixta', { tema: tm }); };
    div.querySelector('#gow').onclick = () => { div.remove(); start([tm], 'escribir', { tema: tm }); };
  }
  const tituloLeccion = info => (info.tema ? tx(info.tema.titulo) : `${T().materias[info.m]}: ${T()[info.tipo]}`);

  // ---------- Construir lección ----------
  function build(temas, modo) {
    const out = [], seen = new Set();
    const add = ex => { const k = ex.t + '|' + JSON.stringify(ex.q); if (seen.has(k)) return false; seen.add(k); out.push(ex); return true; };
    const stat = temas.flatMap(x => x.ej);
    const gens = temas.flatMap(x => x.gen || []);
    const sIn = R.shuffle(stat.filter(e => e.t === 'input'));
    const sOt = R.shuffle(stat.filter(e => e.t !== 'input'));
    const gen = soloInput => {
      for (let k = 0; k < 40; k++) {
        let ex; try { ex = R.pick(gens)(); } catch (e) { console.error(e); continue; }
        if (soloInput && ex.t !== 'input') continue;
        if (add(ex)) return true;
      }
      return false;
    };
    if (modo === 'escribir') {
      sIn.slice(0, gens.length ? 4 : LEN).forEach(add);
      while (out.length < LEN && gens.length && gen(true));
      for (const e of sIn) { if (out.length >= LEN) break; add(e); }
    } else {
      let pares = 0;
      for (const e of sOt) {
        if (out.length >= 6) break;
        if (e.t === 'pairs') { if (pares) continue; pares++; }
        add(e);
      }
      sIn.slice(0, 2).forEach(add);
      while (out.length < LEN && gens.length && gen(false));
      for (const e of [...sIn, ...sOt]) { if (out.length >= LEN) break; add(e); }
    }
    return R.shuffle(out);
  }

  // ---------- Lección ----------
  let L = null;
  function start(temas, modo, info) {
    const items = build(temas, modo);
    L = { temas, modo, info, items, errores: [], i: 0, n0: items.length, ok1: 0, xp: 0, combo: 0, maxCombo: 0, t0: Date.now(), state: null };
    render();
  }

  const KEYPAD = ['π', '√', '/', '^', '−', '(', ')', ','];

  function render() {
    const ex = L.items[L.i], t = T();
    const pct = Math.round(L.i / L.items.length * 100);
    app.innerHTML = `
      <div class="lesson">
        <div class="ltop">
          <button class="x" id="quit" aria-label="✕">✕</button>
          <div class="bar"><div style="width:${pct}%"></div></div>
          <div class="combo">${L.combo >= 3 ? '🔥' + L.combo : ''}</div>
        </div>
        <div class="lbody">
          ${ex._rep ? `<div class="rep">${t.rep}</div>` : ''}
          <div class="kind">${t.kind[ex.t]}</div>
          <div class="q">${tx(ex.q) || ''}</div>
          <div class="area" id="area"></div>
        </div>
        <div class="foot" id="foot">
          <div class="foot-in"><button class="btn big green" id="check" disabled>${t.comprobar}</button></div>
        </div>
      </div>`;
    app.querySelector('#quit').onclick = () => { if (confirm(t.salir)) home(); };
    L.state = { ex, done: false };
    const area = app.querySelector('#area');
    const btn = app.querySelector('#check');
    btn.onclick = check;

    if (ex.t === 'choice' || ex.t === 'tf') {
      const ops = ex.t === 'tf'
        ? [{ h: t.verdadero, ok: ex.a === true }, { h: t.falso, ok: ex.a === false }]
        : R.shuffle(ex.o.map((h, i) => ({ h: tx(h), ok: i === 0 })));
      L.state.ops = ops;
      area.innerHTML = `<div class="opts ${ex.t === 'tf' ? 'two' : ''}">${ops.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span><span class="h">${o.h}</span></button>`).join('')}</div>`;
      area.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (L.state.done) return;
        area.querySelectorAll('.opt').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); L.state.sel = +b.dataset.i; btn.disabled = false;
      });
    } else if (ex.t === 'input') {
      const expr = ex.a.some(a => typeof a === 'string' && /pi|sqrt/.test(a));
      const keys = ex.kind === 'dna' ? (ex.letras || 'ATGC').split('').map(c => (LANG === 'ru' ? { A: 'А', T: 'Т', G: 'Г', C: 'Ц', U: 'У' }[c] : c)).concat(['-'])
        : ex.kind === 'num' ? (expr ? KEYPAD : ['−', '/', ',']) : null;
      area.innerHTML = `
        <input id="inp" class="inp ${ex.kind === 'dna' ? 'mono' : ''}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          inputmode="${ex.kind === 'num' ? 'decimal' : 'text'}" placeholder="${esc(tx(ex.hint) || (ex.kind === 'num' ? t.phNum : t.phTxt))}">
        ${keys ? `<div class="keys">${keys.map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}<button class="key del" data-k="⌫">⌫</button></div>` : ''}
        <div class="msg" id="msg"></div>`;
      const inp = area.querySelector('#inp');
      const upd = () => { btn.disabled = !inp.value.trim(); };
      inp.oninput = upd;
      area.querySelectorAll('.key').forEach(k => k.onmousedown = e => e.preventDefault()); // no robar el foco
      area.querySelectorAll('.key').forEach(k => k.onclick = e => {
        e.preventDefault();
        if (L.state.done) return;
        const v = k.dataset.k;
        const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? inp.value.length;
        if (v === '⌫') {
          if (s === en && s > 0) { inp.value = inp.value.slice(0, s - 1) + inp.value.slice(en); inp.setSelectionRange(s - 1, s - 1); }
          else { inp.value = inp.value.slice(0, s) + inp.value.slice(en); inp.setSelectionRange(s, s); }
        } else {
          inp.value = inp.value.slice(0, s) + v + inp.value.slice(en);
          inp.setSelectionRange(s + v.length, s + v.length);
        }
        inp.focus({ preventScroll: true });
        upd();
      });
      if (matchMedia('(pointer:fine)').matches) inp.focus();
      L.state.inp = inp;
    } else if (ex.t === 'pairs') {
      const left = R.shuffle(ex.p.map((p, i) => ({ h: tx(p[0]), i })));
      const right = R.shuffle(ex.p.map((p, i) => ({ h: tx(p[1]), i })));
      L.state.mist = 0; L.state.left = 0;
      area.innerHTML = `<div class="pairs">
        <div class="col">${left.map(o => `<button class="pc" data-s="l" data-i="${o.i}">${o.h}</button>`).join('')}</div>
        <div class="col">${right.map(o => `<button class="pc" data-s="r" data-i="${o.i}">${o.h}</button>`).join('')}</div>
      </div>`;
      btn.style.visibility = 'hidden';
      let sl = null, sr = null;
      const tryMatch = () => {
        if (!sl || !sr) return;
        const a = sl, b = sr; sl = sr = null;
        if (a.dataset.i === b.dataset.i) {
          [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
          L.state.left++;
          if (L.state.left === ex.p.length) setTimeout(() => finishPairs(), 250);
        } else {
          L.state.mist++;
          [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 450); });
        }
      };
      area.querySelectorAll('.pc').forEach(b => b.onclick = () => {
        if (b.disabled) return;
        if (b.dataset.s === 'l') { if (sl) sl.classList.remove('sel'); sl = b; } else { if (sr) sr.classList.remove('sel'); sr = b; }
        b.classList.add('sel'); tryMatch();
      });
    }
  }

  function correctText(ex) {
    const t = T();
    if (ex.t === 'tf') return ex.a ? t.verdadero : t.falso;
    if (ex.t === 'choice') return tx(ex.o[0]);
    if (ex.t === 'input') {
      if (ex.show !== undefined) return tx(ex.show);
      const a = ex.a[0];
      if (typeof a === 'number') return num(a);
      return ex.kind === 'chem' ? fm(a) : ex.num ? pretty(a) : esc(a);
    }
    return '';
  }

  function grade(ex, val) {
    if (ex.num) {
      let u; try { u = evalExpr(val); } catch (e) { return null; }
      if (!isFinite(u)) return null;
      return ex.a.some(a => {
        const v = typeof a === 'number' ? a : evalExpr(a);
        const tol = ex.tol !== undefined ? ex.tol : Number.isInteger(v) ? 1e-9 : 0.002 * Math.abs(v); // fracciones: se admite decimal redondeado
        return Math.abs(u - v) <= tol + 1e-9;
      });
    }
    const n = norm(val);
    return ex.a.some(a => norm(a) === n);
  }

  function check() {
    const st = L.state; const ex = st.ex;
    if (st.done) return next();
    let ok;
    if (ex.t === 'choice' || ex.t === 'tf') {
      if (st.sel === undefined) return;
      ok = st.ops[st.sel].ok; st.resp = st.ops[st.sel].h;
      app.querySelectorAll('.opt').forEach((b, i) => {
        b.disabled = true;
        if (st.ops[i].ok) b.classList.add('ok');
        else if (i === st.sel) b.classList.add('bad');
      });
    } else if (ex.t === 'input') {
      const v = st.inp.value.trim(); if (!v) return;
      ok = grade(ex, v);
      if (ok === null) {
        app.querySelector('#msg').textContent = T().noEntiendo;
        st.inp.classList.add('shake'); setTimeout(() => st.inp.classList.remove('shake'), 400);
        return;
      }
      st.inp.readOnly = true; st.inp.classList.add(ok ? 'ok' : 'bad'); st.resp = v;
    }
    feedback(ok);
  }

  function finishPairs() {
    const st = L.state;
    feedback(st.mist <= 1, st.mist ? T().pares(st.mist) : null, true);
  }

  function feedback(ok, extra, isPairs) {
    const st = L.state; const ex = st.ex; const t = T(); st.done = true;
    if (ok) {
      L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo);
      if (!ex._rep) L.ok1++;
      L.xp += ex.t === 'input' ? 2 : 1;
    } else {
      L.combo = 0;
      if (!ex._rep && !isPairs) L.items.push(Object.assign({}, ex, { _rep: true }));
      if (!ex._rep && L.errores.length < 30) {
        L.errores.push({
          q: { es: String(tx(ex.q, 'es') || ''), ru: String(tx(ex.q, 'ru') || '') },
          resp: isPairs ? extra : String(st.resp ?? ''),
          ok: isPairs ? '' : String(correctText(ex)),
        });
      }
    }
    const foot = app.querySelector('#foot');
    foot.className = 'foot ' + (ok ? 'good' : 'wrong');
    const sol = (!ok && !isPairs) ? `<div class="fb-a">${t.correcta} <b>${correctText(ex)}</b></div>` : '';
    foot.innerHTML = `<div class="foot-in">
      <div class="fb">
        <div class="fb-t">${ok ? (extra || R.pick(t.bien)) : (extra || t.mal)}</div>
        ${sol}
        ${ex.e ? `<div class="fb-e">${tx(ex.e)}</div>` : ''}
      </div>
      <button class="btn big ${ok ? 'green' : 'red'}" id="next">${t.continuar}</button>
    </div>`;
    foot.querySelector('#next').onclick = next;
    const bar = app.querySelector('.bar > div');
    if (bar) bar.style.width = Math.round((L.i + 1) / L.items.length * 100) + '%';
    app.querySelector('.combo').textContent = L.combo >= 3 ? '🔥' + L.combo : '';
    foot.querySelector('#next').focus({ preventScroll: true });
  }

  function next() {
    L.i++;
    if (L.i >= L.items.length) return results();
    render();
    window.scrollTo(0, 0);
  }

  function results() {
    const t = T();
    const acc = Math.round(L.ok1 / L.n0 * 100);
    const xp = L.xp + 5 + (acc === 100 ? 5 : 0);
    S.xp += xp; S.hechos = (S.hechos || 0) + 1;
    registrarDia();
    if (L.temas.length === 1) {
      const id = L.temas[0].id; const p = S.prog[id] || { n: 0, best: 0 };
      p.n++; p.best = Math.max(p.best, acc); S.prog[id] = p;
    }
    save();
    const secs = Math.round((Date.now() - L.t0) / 1000);
    if (USER) subirLeccion(L, acc, xp, secs);
    const tiempo = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    const emoji = acc === 100 ? '🏆' : acc >= 80 ? '🎉' : acc >= 50 ? '💪' : '📚';
    const msg = acc === 100 ? t.r100 : acc >= 80 ? t.r80 : acc >= 50 ? t.r50 : t.r0;
    const last = L;
    app.innerHTML = `
      <div class="res">
        <div class="res-e">${emoji}</div>
        <h1>${msg}</h1>
        <div class="res-sub">${esc(tituloLeccion(L.info))}</div>
        <div class="cards">
          <div class="card y"><div class="c-h">XP</div><div class="c-v">⚡ ${xp}</div></div>
          <div class="card g"><div class="c-h">${t.precision}</div><div class="c-v">🎯 ${acc}%</div></div>
          <div class="card b"><div class="c-h">${t.tiempo}</div><div class="c-v">⏱ ${tiempo}</div></div>
        </div>
        <div class="res-extra">🔥 ${S.racha} ${t.dias(S.racha)} · ${t.combo}: ${L.maxCombo}</div>
        ${USER ? `<div class="res-extra" id="nube">☁️ …</div>` : ''}
        <div class="res-btns">
          <button class="btn big green" id="again">${t.otra}</button>
          ${last.modo === 'mixta' ? `<button class="btn big blue" id="write">${t.ahoraEsc}</button>` : ''}
          <button class="btn big ghost" id="back">${t.volver}</button>
        </div>
      </div>`;
    app.querySelector('#again').onclick = () => start(last.temas, last.modo, last.info);
    const w = app.querySelector('#write'); if (w) w.onclick = () => start(last.temas, 'escribir', last.info.tema ? last.info : { m: last.info.m, tipo: 'soloEsc' });
    app.querySelector('#back').onclick = () => { home(); window.scrollTo(0, 0); };
  }

  // ---------- Teclado ----------
  document.addEventListener('keydown', e => {
    if (!L || !L.state) return;
    const st = L.state;
    if (e.key === 'Enter') {
      e.preventDefault();
      if (st.done) { const n = document.getElementById('next'); if (n) n.click(); }
      else { const c = document.getElementById('check'); if (c && !c.disabled) check(); }
      return;
    }
    if (!st.done && (st.ex.t === 'choice' || st.ex.t === 'tf') && /^[1-4]$/.test(e.key)) {
      const b = app.querySelector(`.opt[data-i="${+e.key - 1}"]`); if (b) b.click();
    }
  });

  // ---------- Nube: login, sincronización y panel ----------
  const tituloRec = info => (info.tema ? { es: tx(info.tema.titulo, 'es'), ru: tx(info.tema.titulo, 'ru') }
    : { es: `${UI.es.materias[info.m]}: ${UI.es[info.tipo]}`, ru: `${UI.ru.materias[info.m]}: ${UI.ru[info.tipo]}` });

  function subirLeccion(Lx, acc, xp, secs) {
    const info = Lx.info;
    const rec = {
      tema: info.tema ? info.tema.id : null,
      materia: info.tema ? info.tema.materia : info.m,
      titulo: tituloRec(info), modo: Lx.modo, precision: acc, xp, n: Lx.n0, seg: secs,
      errores: Lx.errores, lang: LANG,
    };
    const marca = (ok) => { const el = document.getElementById('nube'); if (el) el.textContent = ok ? T().nubeOk : T().nubeMal; };
    Promise.all([Nube.guardar(S), Nube.registrar(rec)]).then(() => marca(true), e => { console.error(e); marca(false); });
  }

  function fusionar(r) {
    if (!r) return;
    S.xp = Math.max(S.xp || 0, r.xp || 0);
    S.hechos = Math.max(S.hechos || 0, r.hechos || 0);
    const fnum = x => { const [y, m, d] = String(x || '0-0-0').split('-').map(Number); return (y || 0) * 1e4 + (m || 0) * 100 + (d || 0); };
    if (r.ultimo && fnum(r.ultimo) > fnum(S.ultimo)) { S.ultimo = r.ultimo; S.racha = r.racha || 0; }
    else if (r.ultimo && r.ultimo === S.ultimo) S.racha = Math.max(S.racha || 0, r.racha || 0);
    const P = r.prog || {};
    for (const id in P) {
      const a = S.prog[id] || { n: 0, best: 0 }, b = P[id];
      S.prog[id] = { n: Math.max(a.n || 0, b.n || 0), best: Math.max(a.best || 0, b.best || 0) };
    }
  }

  function cargando() {
    app.innerHTML = `<div class="center"><div class="owl">🦉</div><div class="muted">${T().cargando}</div></div>`;
  }

  function loginScreen(msg) {
    L = null;
    const t = T();
    app.innerHTML = `
      <div class="login">
        <div class="login-lang">${langToggle()}</div>
        <div class="owl big">🦉</div>
        <h1>${LANG === 'ru' ? 'Учёба' : 'Estudiar'} <span>10 класс</span></h1>
        <p class="muted">${t.loginSub}</p>
        <form id="f" autocomplete="on">
          <input class="inp" id="u" name="username" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="${t.usuario}" required>
          <input class="inp" id="p" name="password" type="password" autocomplete="current-password" placeholder="${t.contrasena}" required>
          <div class="msg" id="err">${msg ? esc(msg) : ''}</div>
          <button class="btn big green" id="go" type="submit">${t.entrar}</button>
        </form>
      </div>`;
    bindLang(() => loginScreen());
    const f = app.querySelector('#f');
    f.onsubmit = async e => {
      e.preventDefault();
      const b = app.querySelector('#go'); b.disabled = true; b.textContent = t.entrando;
      try {
        await Nube.login(app.querySelector('#u').value, app.querySelector('#p').value);
        await entrar();
      } catch (er) {
        const c = (er && er.code) || '';
        const m = /too-many/.test(c) ? t.errMuchos : /network/.test(c) ? t.errRed
          : /invalid|wrong-password|user-not-found|missing-password|invalid-email/.test(c) ? t.errCred : `${t.errOtro} (${c || er.message})`;
        loginScreen(m);
      }
    };
  }

  async function entrar() {
    USER = Nube.nombre();
    cargarLocal();
    if (Nube.rol() === 'padre') return panelPadre();
    cargando();
    try { fusionar(await Nube.cargar()); } catch (e) { console.error(e); }
    save();
    home();
  }

  async function salir() {
    try { await Nube.logout(); } catch (e) { /* nada */ }
    USER = null; S = Object.assign({}, BASE);
    loginScreen();
  }

  // ---------- Panel del padre ----------
  let PANEL = null;
  async function panelPadre(recargar) {
    L = null;
    const alumno = Nube.cuentas.alumno;
    if (!PANEL || recargar) {
      cargando();
      try { PANEL = await Nube.panel(alumno); } catch (e) { console.error(e); PANEL = { error: true }; }
    }
    dibujarPanel(alumno);
  }

  function dibujarPanel(alumno) {
    const t = T(), P = t.p;
    const color = '#1cb0f6';
    document.documentElement.style.setProperty('--mc', color);
    document.documentElement.style.setProperty('--mcs', '#1899d6');
    const head = `
      <header class="top">
        <div class="brand">📊 <span>${esc(USER)}</span></div>
        <div class="stats">${langToggle()}<button class="link" id="logout">${t.salirCuenta}</button></div>
      </header>`;
    if (PANEL.error) {
      app.innerHTML = head + `<div class="panel"><p class="msg">${P.errCarga}</p><button class="btn big blue" id="rel">${P.actualizar}</button></div>`;
      bindLang(() => dibujarPanel(alumno));
      app.querySelector('#logout').onclick = salir;
      app.querySelector('#rel').onclick = () => panelPadre(true);
      return;
    }
    const D = PANEL.datos || { xp: 0, racha: 0, ultimo: '', prog: {} };
    const LS = PANEL.lecciones || [];
    const ahora = Date.now(), DIA = 864e5;
    const inicioHoy = new Date(); inicioHoy.setHours(0, 0, 0, 0);
    const diasAtras = ms => Math.max(0, Math.floor((inicioHoy.getTime() + DIA - 1 - ms) / DIA));
    const ult7 = LS.filter(l => l.ms >= inicioHoy.getTime() - 6 * DIA);
    const prec7 = ult7.length ? Math.round(ult7.reduce((a, l) => a + (l.precision || 0), 0) / ult7.length) : null;
    const min7 = Math.round(ult7.reduce((a, l) => a + (l.seg || 0), 0) / 60);
    const rachaV = (D.ultimo === dia() || D.ultimo === dia(DIA)) ? (D.racha || 0) : 0;
    const fmtF = ms => new Date(ms).toLocaleString(t.locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

    // actividad 14 días
    const dias14 = [];
    for (let i = 13; i >= 0; i--) {
      const d0 = inicioHoy.getTime() - i * DIA;
      const del = LS.filter(l => l.ms >= d0 && l.ms < d0 + DIA);
      dias14.push({ d0, n: del.length, min: Math.round(del.reduce((a, l) => a + (l.seg || 0), 0) / 60) });
    }
    const maxN = Math.max(1, ...dias14.map(d => d.n));

    // por tema
    const porTema = {};
    for (const l of LS) if (l.tema) (porTema[l.tema] = porTema[l.tema] || []).push(l);
    const precCol = p => (p >= 85 ? 'g' : p >= 60 ? 'y' : 'r');
    const reforzar = [];
    const bloques = ['mat', 'bio', 'qui'].map(m => {
      const filas = TEMAS.filter(x => x.materia === m).map(x => {
        const ls = porTema[x.id] || [];
        const pr = (D.prog || {})[x.id] || { n: 0, best: 0 };
        const n = Math.max(pr.n || 0, ls.length);
        if (!n) return `<div class="trow off"><div class="tname">${tx(x.titulo)}</div><div class="tmeta">${P.sinPracticar}</div></div>`;
        const ult3 = ls.slice(0, 3);
        const prom = ult3.length ? Math.round(ult3.reduce((a, l) => a + l.precision, 0) / ult3.length) : pr.best;
        if (prom < 70) reforzar.push({ x, prom });
        const best = Math.max(pr.best || 0, ...ls.map(l => l.precision || 0));
        const hace = ls.length ? P.hace(diasAtras(ls[0].ms)) : '';
        return `<div class="trow"><div class="tname">${tx(x.titulo)}</div>
          <div class="tbar"><div class="${precCol(prom)}" style="width:${prom}%"></div></div>
          <div class="tmeta">${n} ${P.lecc} · ${P.prom} ${prom}% · ${P.mejor} ${best}%${hace ? ' · ' + hace : ''}</div></div>`;
      }).join('');
      return `<div class="pblock"><h3 style="color:${COLORES[m].color}">${COLORES[m].emoji} ${t.materias[m]}</h3>${filas}</div>`;
    }).join('');

    const recientes = LS.slice(0, 40).map(l => {
      const errs = (l.errores || []).map(e => `<li><div class="eq">${tx(e.q) || ''}</div>
        <div class="ea">${P.respondio}: <b class="bad">${esc(e.resp || '—')}</b>${e.ok ? ` · ${P.correcta}: <b class="good">${e.ok}</b>` : ''}</div></li>`).join('');
      return `<details class="lrow">
        <summary><span class="pill ${precCol(l.precision)}">${l.precision}%</span>
          <span class="lt">${esc(tx(l.titulo) || '')}<small>${fmtF(l.ms)} · ${P.modo[l.modo] || ''} · ${Math.max(1, Math.round((l.seg || 0) / 60))} ${P.min} · ${(l.errores || []).length ? P.errores((l.errores || []).length) : P.sinErrores}</small></span></summary>
        ${errs ? `<ul class="errs">${errs}</ul>` : `<p class="muted">${P.sinErrores}</p>`}
      </details>`;
    }).join('');

    app.innerHTML = head + `
      <div class="panel">
        <div class="ph"><h2>${P.de(esc(alumno))}</h2><button class="btn sm white" id="rel">${P.actualizar}</button></div>
        <div class="kpis">
          <div class="kpi"><div class="kv">⚡ ${D.xp || 0}</div><div class="kl">${P.xp}</div></div>
          <div class="kpi"><div class="kv">🔥 ${rachaV}</div><div class="kl">${P.racha}</div></div>
          <div class="kpi"><div class="kv">📚 ${Math.max(D.hechos || 0, LS.length)}</div><div class="kl">${P.lecciones}</div></div>
          <div class="kpi"><div class="kv">🎯 ${prec7 === null ? '—' : prec7 + '%'}</div><div class="kl">${P.prec7}</div></div>
          <div class="kpi"><div class="kv">⏱ ${min7}</div><div class="kl">${P.min7}</div></div>
          <div class="kpi"><div class="kv sm">${LS.length ? P.hace(diasAtras(LS[0].ms)) : '—'}</div><div class="kl">${P.ultima}</div></div>
        </div>
        <h3>${P.actividad}</h3>
        <div class="chart">${dias14.map(d => `<div class="col14" title="${new Date(d.d0).toLocaleDateString(t.locale)} · ${d.n} · ${d.min} ${P.min}">
            <div class="cbar" style="height:${Math.round(d.n / maxN * 100)}%">${d.n ? `<span>${d.n}</span>` : ''}</div>
            <div class="clab">${new Date(d.d0).getDate()}</div></div>`).join('')}</div>
        <h3>${P.reforzar}</h3>
        ${reforzar.length ? `<div class="chips">${reforzar.sort((a, b) => a.prom - b.prom).map(r => `<span class="chip r">${tx(r.x.titulo)} · ${r.prom}%</span>`).join('')}</div>` : `<p class="muted">${LS.length ? P.nadaReforzar : P.nunca}</p>`}
        <h3>${P.recientes}</h3>
        ${recientes || `<p class="muted">${P.vacio(esc(alumno))}</p>`}
        <h3>${P.porTema}</h3>
        ${bloques}
        <button class="btn big ghost" id="prac">${P.practicar}</button>
      </div>`;
    bindLang(() => dibujarPanel(alumno));
    app.querySelector('#logout').onclick = salir;
    app.querySelector('#rel').onclick = () => panelPadre(true);
    app.querySelector('#prac').onclick = () => { home(); window.scrollTo(0, 0); };
    window.scrollTo(0, 0);
  }

  // ---------- Arranque ----------
  async function boot() {
    if (!Nube.activo) { cargarLocal(); home(); return; }
    cargando();
    try {
      const n = await Nube.init();
      if (!n) return loginScreen();
      await entrar();
    } catch (e) {
      console.error(e);
      cargarLocal(); home(); // sin conexión: se puede practicar igual
    }
  }
  boot();
})();
