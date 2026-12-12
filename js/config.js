// ===== Configuración de cuentas y de la nube =====
// Seguí la guía de CONFIGURAR-FIREBASE.md.
//
// 1) Pegá acá la configuración web de tu proyecto Firebase
//    (Consola de Firebase → ⚙️ Configuración del proyecto → Tus apps → Web → firebaseConfig).
//    Mientras quede en null, la página funciona sin login y guarda el progreso solo en el navegador.
window.FIREBASE_CONFIG = null;
/* Ejemplo (los valores reales son otros):
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "estudiar-familia.firebaseapp.com",
  projectId: "estudiar-familia",
  appId: "1:123:web:abc"
};
*/

// 2) Usuarios. En Firebase cada usuario se crea como  usuario@dominio
//    (por ejemplo vasiaf@estudiar.local). Las contraseñas las elegís vos en la consola de Firebase;
//    no se escriben en ningún archivo.
window.CUENTAS = {
  alumno: 'vasiaf',   // el que practica
  padre: 'luisf',     // ve el panel de progreso del alumno
  dominio: 'estudiar.local',
};
