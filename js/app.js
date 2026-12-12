'use strict';
(function () {
  const MATERIAS = {
    mat: { nombre: 'Matemáticas', ru: 'Алгебра и геометрия', color: '#1cb0f6', sombra: '#1899d6', emoji: '📐' },
    bio: { nombre: 'Biología', ru: 'Общая биология', color: '#58cc02', sombra: '#46a302', emoji: '🧬' },
    qui: { nombre: 'Química', ru: 'Органическая химия', color: '#ce82ff', sombra: '#a568cc', emoji: '⚗️' },
  };
  const LEN = 12; // ejercicios por lección
  const app = document.getElementById('app');

  // ---------- Guardado ----------
  const KEY = 'estudiar10-v1';
  const BASE = { xp: 0, racha: 0, ultimo: '', prog: {}, materia: 'mat', hechos: 0 };
  let S = (() => { try { return Object.assign({}, BASE, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return Object.assign({}, BASE); } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin almacenamiento */ } };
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
    const m = S.materia, M = MATERIAS[m];
    const temas = TEMAS.filter(t => t.materia === m);
    const OFF = [0, 52, 78, 52, 0, -52, -78, -52];
    document.documentElement.style.setProperty('--mc', M.color);
    document.documentElement.style.setProperty('--mcs', M.sombra);
    app.innerHTML = `
      <header class="top">
        <div class="brand">Estudiar<span>10 класс</span></div>
        <div class="stats">
          <span class="stat fire" title="Racha de días">🔥 ${rachaVisible()}</span>
          <span class="stat xp" title="Experiencia">⚡ ${S.xp}</span>
        </div>
      </header>
      <nav class="tabs">
        ${Object.entries(MATERIAS).map(([k, v]) => `<button class="tab ${k === m ? 'on' : ''}" data-m="${k}" style="--c:${v.color};--s:${v.sombra}"><span>${v.emoji}</span>${v.nombre}</button>`).join('')}
      </nav>
      <section class="banner">
        <div>
          <div class="b-t">${M.nombre}</div>
          <div class="b-s">${M.ru} · ${temas.length} temas</div>
        </div>
        <div class="b-btns">
          <button class="btn sm white" id="mix">🎲 Repaso mixto</button>
          <button class="btn sm white" id="mixw">✍️ Solo escribir</button>
        </div>
      </section>
      <main class="path">
        ${temas.map((t, i) => {
          const p = S.prog[t.id] || { n: 0, best: 0 };
          const lvl = Math.min(5, p.n);
          return `<div class="node-wrap" style="transform:translateX(${OFF[i % OFF.length]}px)">
            <button class="node ${p.n ? 'done' : ''}" data-t="${t.id}" style="--lvl:${lvl * 20}%">
              <span class="ring"></span><span class="ic">${t.icono}</span>
              ${lvl ? `<span class="crown">👑${lvl}</span>` : ''}
            </button>
            <div class="n-t">${t.titulo}</div>
            <div class="n-ru">${t.ru}</div>
          </div>`;
        }).join('')}
        <p class="foot-note">Plan de estudios de 10.º grado (ФГОС). El progreso se guarda en este navegador.</p>
      </main>`;
    app.querySelectorAll('.tab').forEach(b => b.onclick = () => { S.materia = b.dataset.m; save(); home(); window.scrollTo(0, 0); });
    app.querySelectorAll('.node').forEach(b => b.onclick = () => sheet(TEMAS.find(t => t.id === b.dataset.t)));
    app.querySelector('#mix').onclick = () => start(temas, 'mixta', `${M.nombre}: repaso`);
    app.querySelector('#mixw').onclick = () => start(temas, 'escribir', `${M.nombre}: escribir`);
  }

  // ---------- Ficha del tema ----------
  function sheet(t) {
    const p = S.prog[t.id] || { n: 0, best: 0 };
    const nIn = t.ej.filter(e => e.t === 'input').length;
    const div = document.createElement('div');
    div.className = 'sheet-bg';
    div.innerHTML = `
      <div class="sheet" role="dialog" aria-label="${esc(t.titulo)}">
        <div class="grab"></div>
        <div class="sh-head">
          <div class="sh-ic">${t.icono}</div>
          <div><div class="sh-t">${t.titulo}</div><div class="sh-ru">${t.ru}</div></div>
        </div>
        <div class="sh-meta">${t.ej.length} ejercicios fijos · ${nIn} para escribir · ${(t.gen || []).length ? '∞ generados' : ''}${p.n ? ` · ${p.n} lecciones · mejor ${p.best} %` : ''}</div>
        <details class="chuleta" ${p.n ? '' : 'open'}>
          <summary>📖 Chuleta (шпаргалка)</summary>
          <ul>${t.teoria.map(x => `<li>${x}</li>`).join('')}</ul>
        </details>
        <button class="btn big green" id="go">Empezar lección</button>
        <button class="btn big blue" id="gow">✍️ Práctica escrita</button>
        <button class="btn big ghost" id="cl">Cerrar</button>
      </div>`;
    document.body.appendChild(div);
    requestAnimationFrame(() => div.classList.add('on'));
    const close = () => { div.classList.remove('on'); setTimeout(() => div.remove(), 200); };
    div.onclick = e => { if (e.target === div) close(); };
    div.querySelector('#cl').onclick = close;
    div.querySelector('#go').onclick = () => { div.remove(); start([t], 'mixta', t.titulo); };
    div.querySelector('#gow').onclick = () => { div.remove(); start([t], 'escribir', t.titulo); };
  }

  // ---------- Construir lección ----------
  function build(temas, modo) {
    const out = [], seen = new Set();
    const add = ex => { const k = ex.t + '|' + ex.q; if (seen.has(k)) return false; seen.add(k); out.push(ex); return true; };
    const stat = temas.flatMap(t => t.ej);
    const gens = temas.flatMap(t => t.gen || []);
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
  function start(temas, modo, titulo) {
    const items = build(temas, modo);
    L = { temas, modo, titulo, items, i: 0, n0: items.length, ok1: 0, xp: 0, combo: 0, maxCombo: 0, t0: Date.now(), state: null };
    render();
  }

  const KIND = { choice: 'Elige la respuesta correcta', tf: '¿Verdadero o falso?', input: '✍️ Escribe la respuesta', pairs: 'Une las parejas' };
  const KEYPAD = {
    num: ['π', '√', '/', '^', '−', '(', ')', ','],
    dna: null, chem: null, text: null,
  };

  function render() {
    const ex = L.items[L.i];
    const pct = Math.round(L.i / L.items.length * 100);
    app.innerHTML = `
      <div class="lesson">
        <div class="ltop">
          <button class="x" id="quit" aria-label="Salir">✕</button>
          <div class="bar"><div style="width:${pct}%"></div></div>
          <div class="combo">${L.combo >= 3 ? '🔥' + L.combo : ''}</div>
        </div>
        <div class="lbody">
          ${ex._rep ? '<div class="rep">↻ Error anterior</div>' : ''}
          <div class="kind">${KIND[ex.t]}</div>
          <div class="q">${ex.q || ''}</div>
          <div class="area" id="area"></div>
        </div>
        <div class="foot" id="foot">
          <div class="foot-in"><button class="btn big green" id="check" disabled>Comprobar</button></div>
        </div>
      </div>`;
    app.querySelector('#quit').onclick = () => { if (confirm('¿Salir de la lección? Se perderá el progreso de esta lección.')) home(); };
    L.state = { ex, done: false };
    const area = app.querySelector('#area');
    const btn = app.querySelector('#check');
    btn.onclick = check;

    if (ex.t === 'choice' || ex.t === 'tf') {
      const ops = ex.t === 'tf'
        ? [{ h: 'Verdadero', ok: ex.a === true }, { h: 'Falso', ok: ex.a === false }]
        : R.shuffle(ex.o.map((h, i) => ({ h, ok: i === 0 })));
      L.state.ops = ops;
      area.innerHTML = `<div class="opts ${ex.t === 'tf' ? 'two' : ''}">${ops.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span><span class="h">${o.h}</span></button>`).join('')}</div>`;
      area.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (L.state.done) return;
        area.querySelectorAll('.opt').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); L.state.sel = +b.dataset.i; btn.disabled = false;
      });
    } else if (ex.t === 'input') {
      const expr = ex.a.some(a => typeof a === 'string' && /pi|sqrt/.test(a));
      const keys = ex.kind === 'dna' ? (ex.letras || 'ATGC').split('').concat(['-'])
        : ex.kind === 'num' ? (expr ? KEYPAD.num : ['−', '/', ',']) : null;
      area.innerHTML = `
        <input id="inp" class="inp ${ex.kind === 'dna' ? 'mono' : ''}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          inputmode="${ex.kind === 'num' ? 'decimal' : 'text'}" placeholder="${esc(ex.hint || (ex.kind === 'num' ? 'Escribe un número' : 'Tu respuesta'))}">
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
      const left = R.shuffle(ex.p.map((p, i) => ({ h: p[0], i })));
      const right = R.shuffle(ex.p.map((p, i) => ({ h: p[1], i })));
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
    if (ex.t === 'tf') return ex.a ? 'Verdadero' : 'Falso';
    if (ex.t === 'choice') return ex.o[0];
    if (ex.t === 'input') {
      if (ex.show !== undefined) return ex.show;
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
      ok = st.ops[st.sel].ok;
      app.querySelectorAll('.opt').forEach((b, i) => {
        b.disabled = true;
        if (st.ops[i].ok) b.classList.add('ok');
        else if (i === st.sel) b.classList.add('bad');
      });
    } else if (ex.t === 'input') {
      const v = st.inp.value.trim(); if (!v) return;
      ok = grade(ex, v);
      if (ok === null) {
        const msg = app.querySelector('#msg');
        msg.textContent = 'No entiendo ese número. Ejemplos válidos: 2,5   −3/4   √3/2   2π/3';
        st.inp.classList.add('shake'); setTimeout(() => st.inp.classList.remove('shake'), 400);
        return;
      }
      st.inp.readOnly = true; st.inp.classList.add(ok ? 'ok' : 'bad');
    }
    feedback(ok);
  }

  function finishPairs() {
    const st = L.state;
    const ok = st.mist <= 1;
    feedback(ok, st.mist ? `Completado con ${st.mist} ${st.mist === 1 ? 'error' : 'errores'}` : null, true);
  }

  const BIEN = ['¡Excelente!', '¡Correcto!', '¡Muy bien!', '¡Genial!', '¡Perfecto!', 'Отлично!', 'Молодец!'];
  function feedback(ok, extra, isPairs) {
    const st = L.state; const ex = st.ex; st.done = true;
    if (ok) {
      L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo);
      if (!ex._rep) L.ok1++;
      L.xp += ex.t === 'input' ? 2 : 1;
    } else {
      L.combo = 0;
      if (!ex._rep && !isPairs) L.items.push(Object.assign({}, ex, { _rep: true }));
    }
    const foot = app.querySelector('#foot');
    foot.className = 'foot ' + (ok ? 'good' : 'wrong');
    const sol = (!ok && !isPairs) ? `<div class="fb-a">Respuesta correcta: <b>${correctText(ex)}</b></div>` : '';
    foot.innerHTML = `<div class="foot-in">
      <div class="fb">
        <div class="fb-t">${ok ? (extra || R.pick(BIEN)) : (extra || 'Incorrecto')}</div>
        ${sol}
        ${ex.e ? `<div class="fb-e">${ex.e}</div>` : ''}
      </div>
      <button class="btn big ${ok ? 'green' : 'red'}" id="next">Continuar</button>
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
    const acc = Math.round(L.ok1 / L.n0 * 100);
    const bonus = 5 + (acc === 100 ? 5 : 0);
    const xp = L.xp + bonus;
    S.xp += xp; S.hechos = (S.hechos || 0) + 1;
    registrarDia();
    if (L.temas.length === 1) {
      const id = L.temas[0].id; const p = S.prog[id] || { n: 0, best: 0 };
      p.n++; p.best = Math.max(p.best, acc); S.prog[id] = p;
    }
    save();
    const secs = Math.round((Date.now() - L.t0) / 1000);
    const t = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    const emoji = acc === 100 ? '🏆' : acc >= 80 ? '🎉' : acc >= 50 ? '💪' : '📚';
    const msg = acc === 100 ? '¡Lección perfecta!' : acc >= 80 ? '¡Lección completada!' : acc >= 50 ? '¡Bien! Sigue practicando' : 'Repasa la chuleta y vuelve a intentarlo';
    const last = L;
    app.innerHTML = `
      <div class="res">
        <div class="res-e">${emoji}</div>
        <h1>${msg}</h1>
        <div class="res-sub">${esc(L.titulo)}</div>
        <div class="cards">
          <div class="card y"><div class="c-h">XP</div><div class="c-v">⚡ ${xp}</div></div>
          <div class="card g"><div class="c-h">Precisión</div><div class="c-v">🎯 ${acc}%</div></div>
          <div class="card b"><div class="c-h">Tiempo</div><div class="c-v">⏱ ${t}</div></div>
        </div>
        <div class="res-extra">Racha: 🔥 ${S.racha} ${S.racha === 1 ? 'día' : 'días'} · Mejor combo: ${L.maxCombo}</div>
        <div class="res-btns">
          <button class="btn big green" id="again">Otra ronda</button>
          ${last.modo === 'mixta' ? '<button class="btn big blue" id="write">✍️ Ahora solo escribir</button>' : ''}
          <button class="btn big ghost" id="back">Volver al inicio</button>
        </div>
      </div>`;
    app.querySelector('#again').onclick = () => start(last.temas, last.modo, last.titulo);
    const w = app.querySelector('#write'); if (w) w.onclick = () => start(last.temas, 'escribir', last.titulo);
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

  home();
})();
