# Estudiar · 10 класс

Práctica estilo Duolingo de **Matemática, Biología y Química** según el programa ruso de 10.º año (ФГОС).
Toda la página está en **español (Argentina)** y en **ruso**; se cambia con el botón ES / RU.

**Abrir:** <https://luisfader.github.io/estudiar/> (con GitHub Pages activado) o `index.html` en el navegador.

## Qué hay
- **24 temas** (9 de matemática, 7 de biología, 8 de química orgánica), cada uno con su **machete** (шпаргалка).
- **Lección** (12 ejercicios): opciones, verdadero/falso, unir parejas y respuestas escritas.
- **✍️ Práctica escrita**: solo ejercicios donde se escribe la respuesta. Casi todos se generan con números al azar, así que nunca se acaban.
- Los errores se repiten al final de la lección, con la explicación paso a paso.
- XP, racha de días y coronas por tema.

## Cuentas y panel del padre
- **vasiaf** practica; **luisf** ve un panel con XP, racha, actividad de los últimos 14 días, temas para reforzar,
  cada lección con sus errores y el avance por tema.
- Necesita un proyecto gratuito de Firebase: seguí [CONFIGURAR-FIREBASE.md](CONFIGURAR-FIREBASE.md).
  Las contraseñas se eligen en la consola de Firebase y no se guardan en este repositorio.
- Mientras `js/config.js` no tenga la configuración, la página funciona sin login y guarda el progreso en el navegador.

## Cómo escribir respuestas
- Números: `2,5` · `-3/4` · `√3/2` · `2π/3` (hay teclado con π y √)
- ADN/ARN: `ATG-GCC` o en cirílico `АТГ-ГЦЦ`
- Fórmulas: `C2H5OH` (mayúsculas o minúsculas, letras latinas o cirílicas)

## Agregar ejercicios
Editá `js/data/*.js`. Cada texto va en los dos idiomas con `L('español', 'русский')`:
```js
C(L('Pregunta', 'Вопрос'), [L('correcta', 'верно'), L('falsa', 'неверно')], L('explicación', 'пояснение')) // la 1.ª opción es la correcta
TF(L('Afirmación', 'Утверждение'), true)
IN(L('Pregunta', 'Вопрос'), 42, { e: 'explicación' })
PR(L('Uní…', 'Соедините…'), [['izq', 'der'], ...])
```
Las fórmulas sin palabras pueden ir como texto simple. En `gen:` van funciones que devuelven un ejercicio con números al azar.
