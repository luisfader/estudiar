'use strict';
// ===== Nube: login y progreso compartido (Firebase Auth + Firestore) =====
// Estructura en Firestore:
//   progreso/{usuario}                  → { xp, racha, ultimo, prog, hechos, actualizado }
//   progreso/{usuario}/lecciones/{id}   → una lección terminada (tema, precisión, errores, ...)
const Nube = (() => {
  const cfg = window.FIREBASE_CONFIG;
  const C = window.CUENTAS || { alumno: 'vasiaf', padre: 'luisf', dominio: 'estudiar.local' };
  const activo = !!(cfg && cfg.apiKey);
  const VER = '10.12.2';
  let auth = null, db = null, user = null;

  function script(src) {
    return new Promise((ok, err) => {
      const s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = () => err(new Error('red'));
      document.head.appendChild(s);
    });
  }

  async function init() {
    if (!activo) return null;
    const b = `https://www.gstatic.com/firebasejs/${VER}/`;
    await script(b + 'firebase-app-compat.js');
    await Promise.all([script(b + 'firebase-auth-compat.js'), script(b + 'firebase-firestore-compat.js')]);
    firebase.initializeApp(cfg);
    auth = firebase.auth();
    db = firebase.firestore();
    return new Promise(res => {
      const off = auth.onAuthStateChanged(u => { off(); user = u; res(nombre()); });
    });
  }

  const nombre = () => (user && user.email ? user.email.split('@')[0].toLowerCase() : null);
  const rol = () => (!nombre() ? null : nombre() === C.padre ? 'padre' : 'alumno');

  async function login(usuario, pass) {
    const u = String(usuario).trim().toLowerCase().replace(/@.*$/, '');
    const cred = await auth.signInWithEmailAndPassword(`${u}@${C.dominio}`, pass);
    user = cred.user;
    return nombre();
  }
  async function logout() { if (auth) await auth.signOut(); user = null; }

  const doc = u => db.collection('progreso').doc(u);
  const ts = () => firebase.firestore.FieldValue.serverTimestamp();

  async function cargar() {
    const d = await doc(nombre()).get();
    return d.exists ? d.data() : null;
  }
  function guardar(S) {
    return doc(nombre()).set({
      xp: S.xp, racha: S.racha, ultimo: S.ultimo, prog: S.prog, hechos: S.hechos || 0, actualizado: ts(),
    }, { merge: true });
  }
  function registrar(rec) {
    return doc(nombre()).collection('lecciones').add(Object.assign({}, rec, { fecha: ts(), ms: Date.now() }));
  }
  async function panel(alumno = C.alumno) {
    const [d, q] = await Promise.all([
      doc(alumno).get(),
      doc(alumno).collection('lecciones').orderBy('ms', 'desc').limit(300).get(),
    ]);
    return { datos: d.exists ? d.data() : null, lecciones: q.docs.map(x => x.data()) };
  }

  return { activo, cuentas: C, init, nombre, rol, login, logout, cargar, guardar, registrar, panel };
})();
