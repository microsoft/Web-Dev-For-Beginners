# Crear un juego usando eventos

¿Alguna vez te has preguntado cómo saben los sitios web cuándo haces clic en un botón o escribes en un cuadro de texto? ¡Esa es la magia de la programación basada en eventos! Qué mejor manera de aprender esta habilidad esencial que creando algo útil: un juego de velocidad de escritura que reacciona a cada pulsación de tecla.

Vas a ver de primera mano cómo los navegadores web «hablan» con tu código JavaScript. Cada vez que haces clic, escribes o mueves el ratón, el navegador envía pequeños mensajes (que llamamos eventos) a tu código, ¡y tú decides cómo responder!

Cuando terminemos, habrás creado un juego de escritura real que registra tu velocidad y precisión. Y lo que es más importante, comprenderás los conceptos fundamentales que impulsan todos los sitios web interactivos que hayas usado. ¡Empecemos!

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/21)

## Programación basada en eventos

Piensa en tu aplicación o sitio web favorito: ¿qué hace que parezca dinámico y receptivo? ¡Todo depende de cómo reacciona a lo que haces! Cada toque, clic, deslizamiento o pulsación de tecla crea lo que llamamos un «evento», y ahí es donde ocurre la verdadera magia del desarrollo web.

Esto es lo que hace tan interesante la programación para la web: nunca sabemos cuándo alguien hará clic en ese botón o empezará a escribir en un cuadro de texto. Puede que haga clic de inmediato, espere cinco minutos o quizá no haga clic nunca. ¡Esta imprevisibilidad significa que tenemos que pensar de otra manera al escribir nuestro código!

En lugar de escribir código que se ejecuta de principio a fin como una receta, escribimos código que espera pacientemente a que ocurra algo. Es parecido a cómo los operadores de telégrafo del siglo XIX se sentaban junto a sus máquinas, listos para responder en el momento en que llegara un mensaje por el cable.

Entonces, ¿qué es exactamente un «evento»? En pocas palabras, ¡es algo que ocurre! Cuando haces clic en un botón, eso es un evento. Cuando escribes una letra, eso es un evento. Cuando mueves el ratón, eso es otro evento.

La programación basada en eventos nos permite configurar nuestro código para escuchar y responder. Creamos funciones especiales llamadas **detectores de eventos** que esperan pacientemente a que ocurran cosas específicas y luego entran en acción cuando suceden.

Piensa en los detectores de eventos como si fueran un timbre para tu código. Configuras el timbre (`addEventListener()`), le indicas qué sonido debe escuchar (como «click» o «keypress») y luego especificas qué debería ocurrir cuando alguien lo toque (tu función personalizada).

**Así funcionan los detectores de eventos:**
- **Escuchan** acciones específicas del usuario, como clics, pulsaciones de teclas o movimientos del ratón
- **Ejecutan** tu código personalizado cuando se produce el evento especificado
- **Responden** de inmediato a las interacciones del usuario, creando una experiencia fluida
- **Gestionan** varios eventos en el mismo elemento mediante distintos detectores

> **NOTA:** Cabe destacar que existen numerosas maneras de crear detectores de eventos. Puedes usar funciones anónimas o crear funciones con nombre. Puedes usar varios atajos, como establecer la propiedad `click` o usar `addEventListener()`. En nuestro ejercicio nos centraremos en `addEventListener()` y las funciones anónimas, ya que probablemente sea la técnica más común que usan los desarrolladores web. También es la más flexible, porque `addEventListener()` funciona para todos los eventos y el nombre del evento se puede proporcionar como parámetro.

### Eventos comunes

Aunque los navegadores web ofrecen docenas de eventos diferentes a los que puedes escuchar, la mayoría de las aplicaciones interactivas dependen solo de unos pocos eventos esenciales. Comprender estos eventos fundamentales te dará la base para crear interacciones sofisticadas con el usuario.

Hay [docenas de eventos](https://developer.mozilla.org/docs/Web/Events) a los que puedes escuchar al crear una aplicación. Básicamente, cualquier cosa que haga un usuario en una página genera un evento, lo que te da mucho poder para garantizar que tenga la experiencia que deseas. Por suerte, normalmente solo necesitarás unos pocos eventos. Aquí tienes algunos comunes (incluidos los dos que usaremos al crear nuestro juego):

| Evento | Descripción | Casos de uso comunes |
|-------|-------------|------------------|
| `click` | El usuario hizo clic en algo | Botones, enlaces, elementos interactivos |
| `contextmenu` | El usuario hizo clic con el botón derecho del ratón | Menús personalizados del botón derecho |
| `select` | El usuario seleccionó un texto | Edición de texto, operaciones de copia |
| `input` | El usuario introdujo texto | Validación de formularios, búsqueda en tiempo real |

**Comprensión de estos tipos de eventos:**
- **Se activan** cuando los usuarios interactúan con elementos específicos de la página
- **Proporcionan** información detallada sobre la acción del usuario mediante objetos de evento
- **Permiten** crear aplicaciones web interactivas y receptivas
- **Funcionan** de manera uniforme en distintos navegadores y dispositivos

## Crear el juego

Ahora que entiendes cómo funcionan los eventos, pongamos en práctica esos conocimientos creando algo útil. Crearemos un juego de velocidad de escritura que demuestra la gestión de eventos y te ayuda a desarrollar una habilidad importante para cualquier desarrollador.

Vamos a crear un juego para explorar cómo funcionan los eventos en JavaScript. Nuestro juego pondrá a prueba la habilidad de escritura del jugador, una de las habilidades más infravaloradas que deberían tener todos los desarrolladores. Dato curioso: la distribución de teclado QWERTY que usamos hoy se diseñó en realidad en la década de 1870 para las máquinas de escribir, ¡y unas buenas habilidades de mecanografía siguen siendo igual de valiosas para los programadores de hoy! El flujo general del juego será así:

```mermaid
flowchart TD
    A[Player clicks Start] --> B[Random quote displays]
    B --> C[Player types in textbox]
    C --> D{Word complete?}
    D -->|Yes| E[Highlight next word]
    D -->|No| F{Correct so far?}
    F -->|Yes| G[Keep normal styling]
    F -->|No| H[Show error styling]
    E --> I{Quote complete?}
    I -->|No| C
    I -->|Yes| J[Show success message with time]
    G --> C
    H --> C
```

**Así funcionará nuestro juego:**
- **Comienza** cuando el jugador hace clic en el botón de inicio y muestra una cita aleatoria
- **Registra** en tiempo real el progreso del jugador palabra por palabra
- **Resalta** la palabra actual para guiar la atención del jugador
- **Proporciona** información visual inmediata sobre los errores de escritura
- **Calcula** y muestra el tiempo total cuando se completa la cita

¡Construyamos nuestro juego y aprendamos sobre eventos!

### Estructura de archivos

Antes de empezar a programar, ¡organicémonos! Tener una estructura de archivos ordenada desde el principio te ahorrará dolores de cabeza más adelante y hará que tu proyecto sea más profesional. 😊

Mantendremos las cosas sencillas con solo tres archivos: `index.html` para la estructura de nuestra página, `index.js` para toda la lógica del juego y `index.css` para que todo tenga un aspecto estupendo. ¡Este es el trío clásico que impulsa gran parte de la web!

**Crea una carpeta nueva para tu trabajo abriendo una consola o ventana de terminal y ejecutando el siguiente comando:**

```bash
# Linux or macOS
mkdir typing-game && cd typing-game

# Windows
md typing-game && cd typing-game
```

**Esto es lo que hacen estos comandos:**
- **Crea** un directorio nuevo llamado `typing-game` para los archivos de tu proyecto
- **Navega** automáticamente al directorio recién creado
- **Configura** un espacio de trabajo limpio para desarrollar tu juego

**Abre Visual Studio Code:**

```bash
code .
```

**Este comando:**
- **Inicia** Visual Studio Code en el directorio actual
- **Abre** la carpeta de tu proyecto en el editor
- **Proporciona** acceso a todas las herramientas de desarrollo que necesitarás

**Añade tres archivos a la carpeta en Visual Studio Code con los siguientes nombres:**
- `index.html` - Contiene la estructura y el contenido del juego
- `index.js` - Gestiona toda la lógica del juego y los detectores de eventos
- `index.css` - Define la apariencia visual y los estilos

## Crear la interfaz de usuario

¡Ahora construyamos el escenario donde tendrá lugar toda la acción del juego! Piensa en esto como diseñar el panel de control de una nave espacial: tenemos que asegurarnos de que todo lo que necesitan nuestros jugadores esté justo donde esperan encontrarlo.

Veamos qué necesita realmente nuestro juego. Si estuvieras jugando a un juego de escritura, ¿qué te gustaría ver en la pantalla? Esto es lo que necesitaremos:

| Elemento de la interfaz | Propósito | Elemento HTML |
|------------|---------|-------------|
| Visualización de la cita | Muestra el texto que hay que escribir | `<p>` con `id="quote"` |
| Área de mensajes | Muestra mensajes de estado y éxito | `<p>` con `id="message"` |
| Entrada de texto | Donde los jugadores escriben la cita | `<input>` con `id="typed-value"` |
| Botón de inicio | Inicia el juego | `<button>` con `id="start"` |

**Comprensión de la estructura de la interfaz:**
- **Organiza** el contenido de forma lógica, de arriba abajo
- **Asigna** identificadores únicos a los elementos para seleccionarlos con JavaScript
- **Proporciona** una jerarquía visual clara para mejorar la experiencia del usuario
- **Incluye** elementos HTML semánticos para facilitar la accesibilidad

Cada uno de esos elementos necesitará identificadores para que podamos trabajar con ellos en JavaScript. También añadiremos referencias a los archivos CSS y JavaScript que vamos a crear.

Crea un archivo nuevo llamado `index.html`. Añade el siguiente HTML:

```html
<!-- inside index.html -->
<html>
<head>
  <title>Typing game</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
  <h1>Typing game!</h1>
  <p>Practice your typing skills with a quote from Sherlock Holmes. Click **start** to begin!</p>
  <p id="quote"></p> <!-- This will display our quote -->
  <p id="message"></p> <!-- This will display any status messages -->
  <div>
    <input type="text" aria-label="current word" id="typed-value" /> <!-- The textbox for typing -->
    <button type="button" id="start">Start</button> <!-- To start the game -->
  </div>
  <script src="index.js"></script>
</body>
</html>
```

**Desglose de lo que consigue esta estructura HTML:**
- **Enlaza** la hoja de estilos CSS en el `<head>` para aplicar estilos
- **Crea** un encabezado claro e instrucciones para los usuarios
- **Establece** párrafos de marcador de posición con identificadores específicos para el contenido dinámico
- **Incluye** un campo de entrada con atributos de accesibilidad
- **Proporciona** un botón de inicio para activar el juego
- **Carga** el archivo JavaScript al final para optimizar el rendimiento

### Iniciar la aplicación

Probar la aplicación con frecuencia durante el desarrollo te ayuda a detectar problemas pronto y ver tu progreso en tiempo real. Live Server es una herramienta invaluable que actualiza automáticamente el navegador cada vez que guardas cambios, lo que hace que el desarrollo sea mucho más eficiente.

Siempre es mejor desarrollar de forma iterativa para ver cómo van quedando las cosas. Iniciemos nuestra aplicación. Hay una maravillosa extensión para Visual Studio Code llamada [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) que alojará tu aplicación localmente y actualizará el navegador cada vez que guardes.

**Instala [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) siguiendo el enlace y haciendo clic en Install:**

**Esto es lo que ocurre durante la instalación:**
- **Solicita** a tu navegador que abra Visual Studio Code
- **Te guía** por el proceso de instalación de la extensión
- **Puede que requiera** reiniciar Visual Studio Code para completar la configuración

**Una vez instalada, en Visual Studio Code, haz clic en Ctrl-Shift-P (o Cmd-Shift-P) para abrir la paleta de comandos:**

**Comprensión de la paleta de comandos:**
- **Proporciona** acceso rápido a todos los comandos de VS Code
- **Busca** comandos mientras escribes
- **Ofrece** atajos de teclado para desarrollar más rápido

**Escribe «Live Server: Open with Live Server»:**

**Qué hace Live Server:**
- **Inicia** un servidor de desarrollo local para tu proyecto
- **Actualiza automáticamente** el navegador cuando guardas archivos
- **Sirve** tus archivos desde una URL local (normalmente `localhost:5500`)

**Abre un navegador y ve a la URL que muestra Live Server (normalmente `http://localhost:5500`):**

¡Ahora deberías ver la página que creaste! Añadamos algunas funcionalidades.

## Añadir el CSS

¡Ahora hagamos que todo se vea bien! La retroalimentación visual ha sido fundamental para las interfaces de usuario desde los primeros días de la informática. En la década de 1980, los investigadores descubrieron que la retroalimentación visual inmediata mejora notablemente el rendimiento de los usuarios y reduce los errores. Eso es exactamente lo que vamos a crear.

Nuestro juego debe dejar muy claro qué está ocurriendo. Los jugadores deberían saber de inmediato qué palabra tienen que escribir y, si cometen un error, deberían verlo enseguida. Vamos a crear unos estilos sencillos pero eficaces:

Crea un archivo nuevo llamado `index.css` y añade la siguiente sintaxis.

```css
/* inside index.css */
.highlight {
  background-color: yellow;
}

.error {
  background-color: lightcoral;
  border: red;
}
```

**Comprensión de estas clases CSS:**
- **Resalta** la palabra actual con un fondo amarillo para guiar visualmente con claridad
- **Señala** los errores de escritura con un fondo coral claro
- **Proporciona** retroalimentación inmediata sin interrumpir el ritmo de escritura del usuario
- **Usa** colores contrastantes para garantizar la accesibilidad y una comunicación visual clara

✅ En cuanto al CSS, puedes diseñar la disposición de tu página como quieras. Dedica un poco de tiempo a hacer que la página resulte más atractiva:

- Elige una fuente diferente
- Da color a los encabezados
- Cambia el tamaño de los elementos

## JavaScript

¡Aquí es donde las cosas se ponen interesantes! 🎉 Tenemos nuestra estructura HTML y nuestros estilos CSS, pero ahora mismo nuestro juego es como un coche precioso sin motor. JavaScript será ese motor: es lo que hace que todo funcione realmente y responda a lo que hacen los jugadores.

Aquí verás cómo tu creación cobra vida. Lo abordaremos paso a paso para que nada parezca abrumador:

| Paso | Propósito | Qué aprenderás |
|------|---------|------------------|
| [Crear las constantes](#add-the-constants) | Configurar las citas y las referencias al DOM | Gestión de variables y selección del DOM |
| [Detector de eventos para iniciar el juego](#add-start-logic) | Gestionar la inicialización del juego | Gestión de eventos y actualizaciones de la interfaz |
| [Detector de eventos para escribir](#add-typing-logic) | Procesar la entrada del usuario en tiempo real | Validación de entradas y retroalimentación dinámica |

**Este enfoque estructurado te ayuda a:**
- **Organizar** tu código en secciones lógicas y manejables
- **Desarrollar** funcionalidades de forma gradual para depurar con más facilidad
- **Comprender** cómo funcionan en conjunto las distintas partes de tu aplicación
- **Crear** patrones reutilizables para futuros proyectos

Pero primero, crea un archivo nuevo llamado `index.js`.

### Añadir las constantes

Antes de meternos de lleno en la acción, ¡reunamos todos nuestros recursos! Igual que el centro de control de misiones de la NASA configura todos sus sistemas de supervisión antes del lanzamiento, todo resulta mucho más fácil cuando tienes todo preparado y listo. Así no tendremos que buscar cosas más tarde y evitaremos errores tipográficos.

Esto es lo primero que tenemos que configurar:

| Tipo de dato | Propósito | Ejemplo |
|-----------|---------|--------|
| Matriz de citas | Almacenar todas las citas posibles para el juego | `['Quote 1', 'Quote 2', ...]` |
| Matriz de palabras | Dividir la cita actual en palabras individuales | `['When', 'you', 'have', ...]` |
| Índice de palabras | Llevar un seguimiento de qué palabra está escribiendo el jugador | `0, 1, 2, 3...` |
| Hora de inicio | Calcular el tiempo transcurrido para la puntuación | `Date.now()` |

**También necesitaremos referencias a los elementos de la interfaz de usuario:**
| Elemento | ID | Propósito |
|---------|----|---------|
| Campo de texto | `typed-value` | Donde escriben los jugadores |
| Visualización de la cita | `quote` | Muestra la cita que hay que escribir |
| Área de mensajes | `message` | Muestra actualizaciones de estado |

```javascript
// inside index.js
// all of our quotes
const quotes = [
    'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
    'There is nothing more deceptive than an obvious fact.',
    'I ought to know by this time that when a fact appears to be opposed to a long train of deductions it invariably proves to be capable of bearing some other interpretation.',
    'I never make exceptions. An exception disproves the rule.',
    'What one man can invent another can discover.',
    'Nothing clears up a case so much as stating it to another person.',
    'Education never ends, Watson. It is a series of lessons, with the greatest for the last.',
];
// store the list of words and the index of the word the player is currently typing
let words = [];
let wordIndex = 0;
// the starting time
let startTime = Date.now();
// page elements
const quoteElement = document.getElementById('quote');
const messageElement = document.getElementById('message');
const typedValueElement = document.getElementById('typed-value');
```

**Desglosemos lo que logra este código de configuración:**
- **Almacena** una matriz de citas de Sherlock Holmes usando `const`, ya que las citas no cambiarán
- **Inicializa** variables de seguimiento con `let`, ya que estos valores se actualizarán durante el juego
- **Captura** referencias a elementos del DOM usando `document.getElementById()` para acceder a ellos de manera eficiente
- **Establece** la base de toda la funcionalidad del juego con nombres de variables claros y descriptivos
- **Organiza** los datos y elementos relacionados de forma lógica para facilitar el mantenimiento del código

✅ Anímate a añadir más citas a tu juego

> 💡 **Consejo profesional**: Podemos recuperar los elementos cuando queramos en el código usando `document.getElementById()`. Como vamos a hacer referencia a estos elementos con regularidad, evitaremos errores tipográficos con literales de cadena usando constantes. Los frameworks como [Vue.js](https://vuejs.org/) o [React](https://reactjs.org/) pueden ayudarte a gestionar mejor la centralización de tu código.
>
**Estas son las razones por las que este enfoque funciona tan bien:**
- **Evita** errores ortográficos al hacer referencia a los elementos varias veces
- **Mejora** la legibilidad del código con nombres de constantes descriptivos
- **Permite** un mejor soporte del IDE con autocompletado y comprobación de errores
- **Facilita** la refactorización si los ID de los elementos cambian más adelante

Tómate un minuto para ver un video sobre el uso de `const`, `let` y `var`

[![Tipos de variables](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Tipos de variables")

> 🎥 Haz clic en la imagen de arriba para ver un video sobre las variables.

### Añade la lógica de inicio

¡Aquí es donde todo encaja! 🚀 Estás a punto de escribir tu primer detector de eventos de verdad, y hay algo muy satisfactorio en ver que tu código responde al hacer clic en un botón.

Piénsalo: en algún lugar, un jugador va a hacer clic en ese botón «Iniciar», y tu código tiene que estar listo para él. No sabemos cuándo hará clic: podría ser inmediatamente o después de tomar un café; pero, cuando lo haga, tu juego cobrará vida.

Cuando el usuario haga clic en `start`, tenemos que seleccionar una cita, configurar la interfaz de usuario y preparar el seguimiento de la palabra actual y el tiempo. A continuación encontrarás el código JavaScript que debes añadir; lo analizaremos justo después del bloque de código.

```javascript
// at the end of index.js
document.getElementById('start').addEventListener('click', () => {
  // get a quote
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[quoteIndex];
  // Put the quote into an array of words
  words = quote.split(' ');
  // reset the word index for tracking
  wordIndex = 0;

  // UI updates
  // Create an array of span elements so we can set a class
  const spanWords = words.map(function(word) { return `<span>${word} </span>`});
  // Convert into string and set as innerHTML on quote display
  quoteElement.innerHTML = spanWords.join('');
  // Highlight the first word
  quoteElement.childNodes[0].className = 'highlight';
  // Clear any prior messages
  messageElement.innerText = '';

  // Setup the textbox
  // Clear the textbox
  typedValueElement.value = '';
  // set focus
  typedValueElement.focus();
  // set the event handler

  // Start the timer
  startTime = new Date().getTime();
});
```

**Desglosemos el código en secciones lógicas:**

**📊 Configuración del seguimiento de palabras:**
- **Selecciona** una cita aleatoria usando `Math.floor()` y `Math.random()` para ofrecer variedad
- **Convierte** la cita en una matriz de palabras individuales usando `split(' ')`
- **Restablece** `wordIndex` a 0, ya que los jugadores empiezan con la primera palabra
- **Prepara** el estado del juego para una nueva ronda

**🎨 Configuración y visualización de la interfaz de usuario:**
- **Crea** una matriz de elementos `<span>`, envolviendo cada palabra para aplicarle estilos individuales
- **Une** los elementos span en una sola cadena para actualizar el DOM de manera eficiente
- **Resalta** la primera palabra añadiendo la clase CSS `highlight`
- **Borra** los mensajes de partidas anteriores para empezar de cero

**⌨️ Preparación del cuadro de texto:**
- **Borra** cualquier texto que haya en el campo de entrada
- **Enfoca** el cuadro de texto para que los jugadores puedan empezar a escribir de inmediato
- **Prepara** el área de entrada para la nueva sesión de juego

**⏱️ Inicialización del temporizador:**
- **Captura** la marca de tiempo actual usando `new Date().getTime()`
- **Permite** calcular con precisión la velocidad de escritura y el tiempo de finalización
- **Inicia** el seguimiento del rendimiento de la sesión de juego

### Añade la lógica de escritura

¡Aquí abordamos el corazón de nuestro juego! No te preocupes si al principio parece mucho: repasaremos cada parte y, al final, verás lo lógico que es todo.

Lo que estamos construyendo aquí es bastante sofisticado: cada vez que alguien escribe una letra, nuestro código comprobará qué escribió, le dará información y decidirá qué debe ocurrir a continuación. Es parecido a cómo los primeros procesadores de texto, como WordStar en la década de 1970, ofrecían información en tiempo real a quienes escribían.

```javascript
// at the end of index.js
typedValueElement.addEventListener('input', () => {
  // Get the current word
  const currentWord = words[wordIndex];
  // get the current value
  const typedValue = typedValueElement.value;

  if (typedValue === currentWord && wordIndex === words.length - 1) {
    // end of sentence
    // Display success
    const elapsedTime = new Date().getTime() - startTime;
    const message = `CONGRATULATIONS! You finished in ${elapsedTime / 1000} seconds.`;
    messageElement.innerText = message;
  } else if (typedValue.endsWith(' ') && typedValue.trim() === currentWord) {
    // end of word
    // clear the typedValueElement for the new word
    typedValueElement.value = '';
    // move to the next word
    wordIndex++;
    // reset the class name for all elements in quote
    for (const wordElement of quoteElement.childNodes) {
      wordElement.className = '';
    }
    // highlight the new word
    quoteElement.childNodes[wordIndex].className = 'highlight';
  } else if (currentWord.startsWith(typedValue)) {
    // currently correct
    // highlight the next word
    typedValueElement.className = '';
  } else {
    // error state
    typedValueElement.className = 'error';
  }
});
```

**Cómo funciona el flujo de la lógica de escritura:**

Esta función sigue un enfoque en cascada, comprobando las condiciones de la más específica a la más general. Desglosemos cada escenario:

```mermaid
flowchart TD
    A[Player types character] --> B[Get current word and typed value]
    B --> C{Quote complete?}
    C -->|Yes| D[Show completion message with time]
    C -->|No| E{Word complete with space?}
    E -->|Yes| F[Clear input, move to next word, update highlight]
    E -->|No| G{Typing correctly so far?}
    G -->|Yes| H[Remove error styling]
    G -->|No| I[Show error styling]
```

**🏁 Cita completada (escenario 1):**
- **Comprueba** si el valor escrito coincide con la palabra actual Y si estamos en la última palabra
- **Calcula** el tiempo transcurrido restando la hora de inicio de la hora actual
- **Convierte** los milisegundos a segundos dividiendo entre 1.000
- **Muestra** un mensaje de felicitación con el tiempo de finalización

**✅ Palabra completada (escenario 2):**
- **Detecta** que se ha completado una palabra cuando la entrada termina con un espacio
- **Valida** que la entrada recortada coincida exactamente con la palabra actual
- **Borra** el campo de entrada para la siguiente palabra
- **Avanza** a la siguiente palabra incrementando `wordIndex`
- **Actualiza** el resaltado visual quitando todas las clases y resaltando la nueva palabra

**📝 Escritura en curso (escenario 3):**
- **Verifica** que la palabra actual empiece con lo que se ha escrito hasta ese momento
- **Quita** cualquier estilo de error para indicar que la entrada es correcta
- **Permite** seguir escribiendo sin interrupciones

**❌ Estado de error (escenario 4):**
- **Se activa** cuando el texto escrito no coincide con el comienzo esperado de la palabra
- **Aplica** la clase CSS de error para proporcionar información visual inmediata
- **Ayuda** a los jugadores a identificar y corregir errores rápidamente

## Prueba tu aplicación

¡Mira todo lo que has logrado! 🎉 Acabas de crear desde cero un juego de mecanografía real y funcional usando programación basada en eventos. Tómate un momento para apreciarlo: ¡no es poca cosa!

¡Ahora viene la fase de pruebas! ¿Funcionará como se espera? ¿Se nos habrá pasado algo? Esto es lo importante: si algo no funciona perfectamente de inmediato, es completamente normal. Hasta los desarrolladores experimentados encuentran errores en su código con regularidad. ¡Todo forma parte del proceso de desarrollo!

Haz clic en `start` y empieza a escribir. Debería verse más o menos como la animación que vimos antes.

![Animación del juego en acción](../../../../4-typing-game/images/demo.gif)

**Qué debes probar en tu aplicación:**
- **Verifica** que al hacer clic en Iniciar se muestre una cita aleatoria
- **Confirma** que al escribir se resalte correctamente la palabra actual
- **Comprueba** que se aplique el estilo de error cuando se escribe algo incorrecto
- **Asegúrate** de que al completar palabras, el resaltado avance correctamente
- **Prueba** que al terminar la cita se muestre el mensaje de finalización con el tiempo

**Consejos habituales para depurar:**
- **Comprueba** la consola del navegador (F12) para ver si hay errores de JavaScript
- **Verifica** que todos los nombres de archivo coincidan exactamente (distinguen entre mayúsculas y minúsculas)
- **Asegúrate** de que Live Server esté ejecutándose y actualice la página correctamente
- **Prueba** distintas citas para verificar que la selección aleatoria funcione

---

## Desafío del agente de GitHub Copilot 🎮

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Amplía el juego de mecanografía implementando un sistema de dificultad que ajuste el juego según el rendimiento del jugador. Este desafío te ayudará a practicar el manejo avanzado de eventos, el análisis de datos y las actualizaciones dinámicas de la interfaz de usuario.

**Instrucción:** Crea un sistema de ajuste de dificultad para el juego de mecanografía que:
1. Lleve un seguimiento de la velocidad de escritura del jugador (palabras por minuto) y del porcentaje de precisión
2. Se ajuste automáticamente a tres niveles de dificultad: Fácil (citas sencillas), Medio (citas actuales), Difícil (citas complejas con signos de puntuación)
3. Muestre en la interfaz de usuario el nivel de dificultad actual y las estadísticas del jugador
4. Implemente un contador de rachas que aumente la dificultad después de 3 buenos resultados consecutivos
5. Añada información visual (colores, animaciones) para indicar los cambios de dificultad

Añade los elementos HTML, los estilos CSS y las funciones JavaScript necesarios para implementar esta característica. Incluye un manejo adecuado de errores y asegúrate de que el juego siga siendo accesible con las etiquetas ARIA apropiadas.

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

¿Listo para llevar tu juego de mecanografía al siguiente nivel? Prueba a implementar estas características avanzadas para profundizar en tu comprensión del manejo de eventos y la manipulación del DOM:

**Añade más funcionalidades:**

| Característica | Descripción | Habilidades que practicarás |
|---------|-------------|------------------------|
| **Control de entrada** | Desactiva el detector de eventos `input` al completar el juego y vuelve a activarlo cuando se haga clic en el botón | Gestión de eventos y control de estado |
| **Gestión del estado de la interfaz** | Desactiva el cuadro de texto cuando el jugador complete la cita | Manipulación de propiedades del DOM |
| **Cuadro de diálogo modal** | Muestra un cuadro de diálogo modal con el mensaje de éxito | Patrones avanzados de interfaz de usuario y accesibilidad |
| **Sistema de récords** | Almacena los récords usando `localStorage` | API de almacenamiento del navegador y persistencia de datos |

**Consejos de implementación:**
- **Investiga** `localStorage.setItem()` y `localStorage.getItem()` para el almacenamiento persistente
- **Practica** cómo añadir y quitar detectores de eventos dinámicamente
- **Explora** los elementos de diálogo de HTML o los patrones de ventanas modales en CSS
- **Ten en cuenta** la accesibilidad al desactivar y activar los controles de formulario

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://ff-quizzes.netlify.app/web/quiz/22)

---

## 🚀 Cronograma para dominar tu juego de mecanografía

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Prueba tu juego de mecanografía con distintas citas para asegurarte de que funciona sin problemas
- [ ] Experimenta con los estilos CSS: prueba a cambiar los colores de resaltado y de error
- [ ] Abre las herramientas de desarrollo de tu navegador (F12) y observa la consola mientras juegas
- [ ] Ponte a prueba para completar una cita lo más rápido posible

### ⏰ **Lo que puedes lograr en esta hora**
- [ ] Añade más citas a la matriz (quizás de tus libros o películas favoritos)
- [ ] Implementa el sistema de récords con localStorage de la sección de desafíos
- [ ] Crea una calculadora de palabras por minuto que se muestre después de cada partida
- [ ] Añade efectos de sonido al escribir correctamente, cometer errores y completar el juego

### 📅 **Tu aventura de una semana**
- [ ] Crea una versión multijugador en la que tus amigos puedan competir codo con codo
- [ ] Crea distintos niveles de dificultad con citas de complejidad variable
- [ ] Añade una barra de progreso que muestre cuánto de la cita se ha completado
- [ ] Implementa cuentas de usuario con seguimiento de estadísticas personales
- [ ] Diseña temas personalizados y permite que los usuarios elijan sus estilos preferidos

### 🗓️ **Tu transformación de un mes**
- [ ] Crea un curso de mecanografía con lecciones que enseñen progresivamente la colocación correcta de los dedos
- [ ] Crea análisis que muestren qué letras o palabras provocan más errores
- [ ] Añade compatibilidad con distintos idiomas y distribuciones de teclado
- [ ] Integra API educativas para obtener citas de bases de datos literarias
- [ ] Publica tu juego de mecanografía mejorado para que otras personas puedan usarlo y disfrutarlo

### 🎯 **Reflexión final**

**Antes de continuar, tómate un momento para celebrar:**
- ¿Cuál fue el momento más satisfactorio al crear este juego?
- ¿Qué opinas ahora de la programación basada en eventos en comparación con cuando empezaste?
- ¿Qué característica te entusiasma añadir para hacer que este juego sea exclusivamente tuyo?
- ¿Cómo podrías aplicar los conceptos de manejo de eventos a otros proyectos?

```mermaid
journey
    title Your Event Programming Confidence Journey
    section Today
      Understanding Events: 3: You
      Building UI: 4: You
      Writing Event Listeners: 5: You
    section This Week
      Adding Features: 4: You
      Debugging Issues: 5: You
      Enhancing UX: 4: You
    section Next Month
      Building Complex Apps: 5: You
      Teaching Others: 5: You
      Creating Frameworks: 5: You
```

> 🌟 **Recuerda**: Acabas de dominar uno de los conceptos fundamentales que impulsa todos los sitios web y aplicaciones interactivos. La programación basada en eventos es lo que hace que la web parezca viva y receptiva. Cada vez que veas un menú desplegable, un formulario que valida lo que escribes o un juego que responde a tus clics, ahora entenderás la magia que hay detrás. No solo estás aprendiendo a programar: ¡estás aprendiendo a crear experiencias intuitivas y atractivas! 🎉

---

## Repaso y estudio autónomo

Lee sobre [todos los eventos disponibles](https://developer.mozilla.org/docs/Web/Events) para los desarrolladores a través del navegador web y piensa en las situaciones en las que usarías cada uno.

## Tarea

[Crea un nuevo juego de teclado](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->