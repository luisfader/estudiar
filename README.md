# Estudiar · 10 класс

Página de práctica estilo Duolingo para **Matemáticas, Biología y Química** según el programa ruso de 10.º grado (ФГОС).

**Abrir:** `index.html` en el navegador (funciona sin servidor) o desde GitHub Pages.

## Qué hay
- **24 temas** (9 de matemáticas, 7 de biología, 8 de química orgánica), cada uno con chuleta (шпаргалка).
- **Lección mixta** (12 ejercicios): opciones, verdadero/falso, unir parejas y respuestas escritas.
- **✍️ Práctica escrita**: solo ejercicios donde escribes la respuesta. La mayoría salen de generadores con números aleatorios, así que nunca se acaban.
- Los errores se repiten al final de la lección, con explicación paso a paso.
- XP, racha de días y coronas por tema (se guardan en el navegador).

## Cómo escribir respuestas
- Números: `2,5` · `-3/4` · `√3/2` · `2π/3` (hay teclado con π y √)
- ADN/ARN: `ATG-GCC` o en cirílico `АТГ-ГЦЦ`
- Fórmulas: `C2H5OH` (mayúsculas o minúsculas, latino o cirílico)

## Añadir ejercicios
Edita `js/data/*.js`. Formatos:
```js
C('Pregunta', ['correcta', 'falsa 1', 'falsa 2'], 'explicación')   // opciones (la 1.ª es la correcta)
TF('Afirmación', true, 'explicación')                              // verdadero / falso
IN('Pregunta', 42, { e: 'explicación' })                           // respuesta escrita
PR('Une…', [['izq', 'der'], ...])                                  // parejas
```
y en `gen:` funciones que devuelven un ejercicio con números aleatorios.
