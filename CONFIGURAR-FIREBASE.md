# Activar el login y el panel de progreso (Firebase)

Sin estos pasos la página igual funciona, pero sin login: el progreso queda solo en el navegador de cada dispositivo.
Con Firebase, **vasiaf** practica desde cualquier dispositivo y **luisf** ve su progreso en un panel.
Para una familia es gratis (plan Spark). Lleva unos 10 minutos.

## 1. Crear el proyecto
1. Entrá a <https://console.firebase.google.com> con tu cuenta de Google.
2. **Crear un proyecto** → nombre, por ejemplo `estudiar-familia`. Google Analytics no hace falta.

## 2. Activar el login con usuario y contraseña
1. En el menú: **Compilación → Authentication → Comenzar**.
2. Pestaña **Método de acceso** → **Correo electrónico/contraseña** → Habilitar → Guardar.
3. Pestaña **Usuarios** → **Agregar usuario**, dos veces:
   - Correo: `vasiaf@estudiar.local` · Contraseña: la que elijas para tu hijo
   - Correo: `luisf@estudiar.local` · Contraseña: la tuya

   En la página se entra solo con `vasiaf` o `luisf`; la parte `@estudiar.local` se agrega sola.
   Si la consola no acepta ese correo, usá otro dominio (por ejemplo `@estudiar-familia.com`)
   y cambiá `dominio` en `js/config.js` para que coincida.
4. (Recomendado) **Configuración → Acciones del usuario**: desactivá **Habilitar creación (registro)**,
   así nadie más puede crearse una cuenta.

## 3. Crear la base de datos
1. **Compilación → Firestore Database → Crear base de datos**.
2. Ubicación: la que quieras (por ejemplo `eur3`). Empezá en **modo de producción**.
3. Pestaña **Reglas**: borrá lo que hay, pegá el contenido de [`firestore.rules`](firestore.rules) y tocá **Publicar**.

## 4. Conectar la página
1. **⚙️ Configuración del proyecto → General → Tus apps → `</>` (Web)** → apodo `estudiar` → Registrar.
2. Copiá el objeto `firebaseConfig` que te muestra.
3. En GitHub, editá [`js/config.js`](js/config.js) y reemplazá `window.FIREBASE_CONFIG = null;` por:
   ```js
   window.FIREBASE_CONFIG = {
     apiKey: "…",
     authDomain: "estudiar-familia.firebaseapp.com",
     projectId: "estudiar-familia",
     appId: "…"
   };
   ```
   Estos datos no son secretos (identifican el proyecto); lo que protege los datos son las contraseñas y las reglas del paso 3.
4. **Authentication → Configuración → Dominios autorizados** → agregá `luisfader.github.io`.

## 5. Probar
- Abrí la página → aparece el login.
- Entrá como `vasiaf`, hacé una lección → al final dice «☁️ Progreso guardado».
- Salí y entrá como `luisf` → ves el panel: XP, racha, actividad de los últimos 14 días, temas para reforzar,
  cada lección con sus errores (pregunta, qué respondió y la respuesta correcta) y el avance por tema.

## Cambiar una contraseña
Authentication → Usuarios → ⋮ junto al usuario → **Restablecer contraseña** no sirve (el correo no existe);
usá **Borrar usuario** y crealo de nuevo con la contraseña nueva. El progreso no se pierde, porque se guarda por nombre de usuario.
