# Crear un juego espacial, parte 3: añadir movimiento

```mermaid
journey
    title Your Game Animation Journey
    section Movement Basics
      Understand motion principles: 3: Student
      Learn coordinate updates: 4: Student
      Implement basic movement: 4: Student
    section Player Controls
      Handle keyboard events: 4: Student
      Prevent default behaviors: 5: Student
      Create responsive controls: 5: Student
    section Game Systems
      Build game loop: 5: Student
      Manage object lifecycle: 5: Student
      Implement pub/sub pattern: 5: Student
```

Piensa en tus juegos favoritos: lo que los hace cautivadores no son solo los gráficos bonitos, sino la forma en que todo se mueve y responde a tus acciones. Ahora mismo, tu juego espacial es como una hermosa pintura, pero estamos a punto de añadir movimiento para darle vida.

Cuando los ingenieros de la NASA programaron la computadora de guiado para las misiones Apolo, se enfrentaron a un reto parecido: ¿cómo hacer que una nave espacial responda a las instrucciones del piloto mientras corrige automáticamente el rumbo? Los principios que aprenderemos hoy reflejan esos mismos conceptos: gestionar el movimiento controlado por el jugador junto con los comportamientos automáticos del sistema.

En esta lección, aprenderás a hacer que las naves espaciales se deslicen por la pantalla, respondan a las instrucciones del jugador y sigan patrones de movimiento fluidos. Desglosaremos todo en conceptos manejables que se complementan de forma natural.

Al final, los jugadores podrán pilotar su nave principal por la pantalla mientras las naves enemigas patrullan por encima. Y lo que es más importante, entenderás los principios fundamentales que impulsan los sistemas de movimiento de los juegos.

```mermaid
mindmap
  root((Game Animation))
    Movement Types
      Player Controlled
      Automatic Motion
      Physics Based
      Scripted Paths
    Event Handling
      Keyboard Input
      Mouse Events
      Touch Controls
      Default Prevention
    Game Loop
      Update Logic
      Render Frame
      Clear Canvas
      Frame Rate Control
    Object Management
      Position Updates
      Collision Detection
      Lifecycle Management
      State Tracking
    Communication
      Pub/Sub Pattern
      Event Emitters
      Message Passing
      Loose Coupling
```

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/33)

## Comprender el movimiento en los juegos

Los juegos cobran vida cuando las cosas empiezan a moverse, y esto sucede fundamentalmente de dos maneras:

- **Movimiento controlado por el jugador**: Cuando pulsas una tecla o haces clic con el ratón, algo se mueve. Esta es la conexión directa entre tú y el mundo del juego.
- **Movimiento automático**: Cuando el propio juego decide mover las cosas, como esas naves enemigas que deben patrullar la pantalla, hagas lo que hagas.

Hacer que los objetos se muevan en la pantalla de una computadora es más sencillo de lo que imaginas. ¿Recuerdas las coordenadas x e y de las clases de matemáticas? Eso es exactamente lo que usaremos aquí. Cuando Galileo observó las lunas de Júpiter en 1610, en esencia hacía lo mismo: trazaba posiciones a lo largo del tiempo para comprender los patrones de movimiento.

Mover cosas por la pantalla es como crear una animación con un folioscopio: debes seguir estos tres sencillos pasos:

```mermaid
flowchart LR
    A["Frame N"] --> B["Update Positions"]
    B --> C["Clear Canvas"]
    C --> D["Draw Objects"]
    D --> E["Frame N+1"]
    E --> F{Continue?}
    F -->|Yes| B
    F -->|No| G["Game Over"]
    
    subgraph "Animation Cycle"
        H["1. Calculate new positions"]
        I["2. Erase previous frame"]
        J["3. Render new frame"]
    end
    
    style B fill:#e1f5fe
    style C fill:#ffebee
    style D fill:#e8f5e8
```

1. **Actualizar la posición** – Cambiar dónde debería estar el objeto (por ejemplo, moverlo 5 píxeles a la derecha)
2. **Borrar el fotograma anterior** – Limpiar la pantalla para que no queden rastros fantasmales por todas partes
3. **Dibujar el fotograma nuevo** – Colocar el objeto en su nueva posición

Hazlo lo bastante rápido y, ¡listo! ! Tendrás un movimiento fluido que les parecerá natural a los jugadores.

Así es como podría verse en código:

```javascript
// Set the hero's location
hero.x += 5;
// Clear the rectangle that hosts the hero
ctx.clearRect(0, 0, canvas.width, canvas.height);
// Redraw the game background and hero
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = "black";
ctx.drawImage(heroImg, hero.x, hero.y);
```

**Esto es lo que hace este código:**
- **Actualiza** la coordenada x de la nave principal en 5 píxeles para moverla horizontalmente
- **Limpia** toda el área del lienzo para eliminar el fotograma anterior
- **Rellena** el lienzo con un fondo negro
- **Vuelve a dibujar** la imagen de la nave principal en su nueva posición

✅ ¿Se te ocurre por qué volver a dibujar tu nave principal muchas veces por segundo podría generar un costo de rendimiento? Lee sobre [alternativas a este patrón](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## Gestionar los eventos del teclado

Aquí es donde conectamos las entradas del jugador con las acciones del juego. Cuando alguien pulsa la barra espaciadora para disparar un láser o toca una tecla de flecha para esquivar un asteroide, el juego debe detectar esa entrada y responder a ella.

Los eventos del teclado ocurren en el nivel de la ventana, es decir, toda la ventana del navegador escucha esas pulsaciones. Los clics del ratón, en cambio, pueden asociarse a elementos específicos (como hacer clic en un botón). En nuestro juego espacial, nos centraremos en los controles del teclado, ya que son los que dan a los jugadores esa sensación clásica de los juegos arcade.

Esto me recuerda a cómo los operadores de telégrafo del siglo XIX tenían que traducir las entradas en código morse a mensajes con sentido: nosotros hacemos algo parecido al traducir las pulsaciones de teclas en comandos del juego.

Para gestionar un evento, debes usar el `addEventListener()` método de window y proporcionarle dos parámetros de entrada. El primer parámetro es el nombre del evento, por ejemplo `keyup`. El segundo parámetro es la función que debe ejecutarse cuando se produce el evento.

Aquí tienes un ejemplo:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**Desglose de lo que ocurre aquí:**
- **Escucha** los eventos del teclado en toda la ventana
- **Captura** el objeto de evento, que contiene información sobre la tecla que se pulsó
- **Comprueba** si la tecla pulsada coincide con una tecla específica (en este caso, la flecha hacia arriba)
- **Ejecuta** el código cuando se cumple la condición

Para los eventos de teclado, puedes usar dos propiedades del evento para saber qué tecla se pulsó:

- `key` - es una representación en forma de cadena de la tecla pulsada, por ejemplo `'ArrowUp'`
- `keyCode` - es una representación numérica, por ejemplo `37`, corresponde a `ArrowLeft`

✅ La manipulación de eventos de teclado es útil fuera del desarrollo de juegos. ¿Qué otros usos se te ocurren para esta técnica?

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant EventSystem
    participant GameLogic
    participant Hero
    
    User->>Browser: Presses ArrowUp key
    Browser->>EventSystem: keydown event
    EventSystem->>EventSystem: preventDefault()
    EventSystem->>GameLogic: emit('KEY_EVENT_UP')
    GameLogic->>Hero: hero.y -= 5
    Hero->>Hero: Update position
    
    Note over Browser,GameLogic: Event flow prevents browser defaults
    Note over GameLogic,Hero: Pub/sub pattern enables clean communication
```

### Teclas especiales: un aviso!

Algunas teclas tienen comportamientos integrados en el navegador que pueden interferir con el juego. Las teclas de flecha desplazan la página y la barra espaciadora baja por ella; no quieres que eso ocurra cuando alguien intenta pilotar su nave espacial.

Podemos impedir estos comportamientos predeterminados y dejar que el juego gestione la entrada. Esto es parecido a cómo los primeros programadores de computadoras tenían que anular las interrupciones del sistema para crear comportamientos personalizados; nosotros simplemente lo hacemos en el nivel del navegador. Así es como:

```javascript
const onKeyDown = function (e) {
  console.log(e.keyCode);
  switch (e.keyCode) {
    case 37:
    case 39:
    case 38:
    case 40: // Arrow keys
    case 32:
      e.preventDefault();
      break; // Space
    default:
      break; // do not block other keys
  }
};

window.addEventListener('keydown', onKeyDown);
```

**Cómo funciona este código para impedirlo:**
- **Comprueba** si hay códigos de tecla específicos que podrían causar comportamientos no deseados en el navegador
- **Impide** la acción predeterminada del navegador para las teclas de flecha y la barra espaciadora
- **Permite** que las demás teclas funcionen con normalidad
- **Usa** `e.preventDefault()` para detener el comportamiento integrado del navegador

### 🔄 **Pausa pedagógica**
**Comprensión de la gestión de eventos**: Antes de pasar al movimiento automático, asegúrate de poder:
- ✅ Explicar la diferencia entre los eventos `keydown` y los eventos `keyup` de teclado
- ✅ Comprender por qué impedimos los comportamientos predeterminados del navegador
- ✅ Describir cómo los escuchadores de eventos conectan la entrada del usuario con la lógica del juego
- ✅ Identificar qué teclas podrían interferir con los controles del juego

**Autoevaluación rápida**: ¿Qué ocurriría si no impidieras el comportamiento predeterminado de las teclas de flecha?
*Respuesta: el navegador desplazaría la página e interferiría con el movimiento del juego*

**Arquitectura del sistema de eventos**: Ahora comprendes:
- **Escucha en el nivel de window**: Captura de eventos en el nivel del navegador
- **Propiedades del objeto de evento**: `key` cadenas frente a `keyCode` números
- **Prevención del comportamiento predeterminado**: Detención de comportamientos no deseados del navegador
- **Lógica condicional**: Respuesta a combinaciones específicas de teclas

## Movimiento generado por el juego

Ahora hablemos de objetos que se mueven sin que intervenga el jugador. Piensa en naves enemigas que recorren la pantalla, balas que vuelan en línea recta o nubes que se desplazan por el fondo. Este movimiento autónomo hace que el mundo del juego parezca vivo, incluso cuando nadie toca los controles.

Usamos los temporizadores integrados de JavaScript para actualizar las posiciones a intervalos regulares. Este concepto es parecido al funcionamiento de los relojes de péndulo: un mecanismo regular que activa acciones constantes y cronometradas. Así de sencillo puede ser:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**Esto es lo que hace este código de movimiento:**
- **Crea** un temporizador que se ejecuta cada 100 milisegundos
- **Actualiza** la coordenada y del enemigo en 10 píxeles cada vez
- **Guarda** el ID del intervalo para poder detenerlo más tarde si hace falta
- **Mueve** automáticamente al enemigo hacia abajo en la pantalla

## El bucle del juego

Este es el concepto que lo une todo: el bucle del juego. Si tu juego fuera una película, el bucle del juego sería el proyector, mostrando fotograma tras fotograma tan rápido que todo parece moverse con fluidez.

Todos los juegos tienen uno de estos bucles ejecutándose en segundo plano. Es una función que actualiza todos los objetos del juego, vuelve a dibujar la pantalla y repite este proceso continuamente. Lleva el control de tu nave principal, de todos los enemigos, de los láseres que vuelan por ahí: de todo el estado del juego.

Este concepto me recuerda a cómo los primeros animadores de cine, como Walt Disney, tenían que volver a dibujar los personajes fotograma a fotograma para crear la ilusión de movimiento. Nosotros hacemos lo mismo, solo que con código en lugar de lápices.

Este es el aspecto que suele tener un bucle de juego expresado en código:

```mermaid
flowchart TD
    A["Start Game Loop"] --> B["Clear Canvas"]
    B --> C["Fill Background"]
    C --> D["Update Game Objects"]
    D --> E["Draw Hero"]
    E --> F["Draw Enemies"]
    F --> G["Draw UI Elements"]
    G --> H["Wait for Next Frame"]
    H --> I{Game Running?}
    I -->|Yes| B
    I -->|No| J["End Game"]
    
    subgraph "Frame Rate Control"
        K["60 FPS = 16.67ms"]
        L["30 FPS = 33.33ms"]
        M["10 FPS = 100ms"]
    end
    
    style B fill:#ffebee
    style D fill:#e1f5fe
    style E fill:#e8f5e8
    style F fill:#e8f5e8
```

```javascript
const gameLoopId = setInterval(() => {
  function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawHero();
    drawEnemies();
    drawStaticObjects();
  }
  gameLoop();
}, 200);
```

**Comprender la estructura del bucle del juego:**
- **Limpia** todo el lienzo para eliminar el fotograma anterior
- **Rellena** el fondo con un color uniforme
- **Dibuja** todos los objetos del juego en sus posiciones actuales
- **Repite** este proceso cada 200 milisegundos para crear una animación fluida
- **Gestiona** la velocidad de fotogramas controlando el intervalo entre ejecuciones

## Continuar con el juego espacial

Ahora añadiremos movimiento a la escena estática que creaste antes. La transformaremos de una captura de pantalla en una experiencia interactiva. Avanzaremos paso a paso para asegurarnos de que cada elemento se construya sobre el anterior.

Recupera el código de donde lo dejamos en la lección anterior (o empieza con el código de la carpeta [Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) si necesitas empezar de cero).

**Esto es lo que construiremos hoy:**
- **Controles de la nave principal**: Las teclas de flecha pilotarán tu nave espacial por la pantalla
- **Movimiento de los enemigos**: Esas naves alienígenas comenzarán su avance

Empecemos a implementar estas funciones.

## Pasos recomendados

Localiza los archivos que se han creado para ti en la `your-work` subcarpeta. Debería contener lo siguiente:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

Inicia el proyecto en la carpeta `your-work` escribiendo:

```bash
cd your-work
npm start
```

**Qué hace este comando:**
- **Navega** hasta el directorio del proyecto
- **Inicia** un servidor HTTP en la dirección `http://localhost:5000`
- **Sirve** los archivos del juego para que puedas probarlos en un navegador

Lo anterior iniciará un servidor HTTP en la dirección `http://localhost:5000`. Abre un navegador e introduce esa dirección; ahora mismo debería mostrar la nave principal y todos los enemigos, pero todavía no se mueve nada!

### Añadir código

1. **Añade objetos específicos** para `hero`, `enemy` y `game object`. Deberían tener las propiedades `x` y `y` . Vuelve a consultar la [introducción a la herencia y la composición](../1-introduction/README.md) si necesitas refrescar la memoria.

   *PISTA* `game object` debería ser el que tenga `x` y `y` y la capacidad de dibujarse a sí mismo en un lienzo.

   > **Consejo**: Empieza añadiendo una nueva clase `GameObject` con el constructor definido como se muestra abajo y luego dibújala en el lienzo:

    ```javascript
    class GameObject {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.dead = false;
        this.type = "";
        this.width = 0;
        this.height = 0;
        this.img = undefined;
      }
    
      draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
      }
    }
    ```

    **Comprender esta clase base:**
    - **Define** las propiedades comunes que comparten todos los objetos del juego (posición, tamaño e imagen)
    - **Incluye** una `dead` marca para controlar si se debe eliminar el objeto
    - **Proporciona** un `draw()` método que representa el objeto en el lienzo
    - **Establece** valores predeterminados para todas las propiedades que las clases derivadas pueden sobrescribir

    ```mermaid
    classDiagram
        class GameObject {
            +x: number
            +y: number
            +dead: boolean
            +type: string
            +width: number
            +height: number
            +img: Image
            +draw(ctx)
        }
        
        class Hero {
            +speed: number
            +type: "Hero"
            +width: 98
            +height: 75
        }
        
        class Enemy {
            +type: "Enemy"
            +width: 98
            +height: 50
            +setInterval()
        }
        
        GameObject <|-- Hero
        GameObject <|-- Enemy
        
        class EventEmitter {
            +listeners: object
            +on(message, listener)
            +emit(message, payload)
        }
    ```

    Ahora extiende esta clase `GameObject` para crear `Hero` y `Enemy`:
    
    ```javascript
    class Hero extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 75;
        this.type = "Hero";
        this.speed = 5;
      }
    }
    ```

    ```javascript
    class Enemy extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 50;
        this.type = "Enemy";
        const id = setInterval(() => {
          if (this.y < canvas.height - this.height) {
            this.y += 5;
          } else {
            console.log('Stopped at', this.y);
            clearInterval(id);
          }
        }, 300);
      }
    }
    ```

    **Conceptos clave de estas clases:**
    - **Hereda** de `GameObject` usando la palabra clave `extends` de herencia
    - **Llama** al constructor padre con `super(x, y)`
    - **Establece** dimensiones y propiedades específicas para cada tipo de objeto
    - **Implementa** el movimiento automático de los enemigos usando `setInterval()`

2. **Añadir controladores de eventos de teclado** para gestionar la navegación mediante el teclado (mover la nave principal hacia arriba/abajo, a la izquierda/y a la derecha)

   *RECUERDA* que es un sistema cartesiano: la esquina superior izquierda es `0,0`. Recuerda también añadir código para detener el *comportamiento predeterminado*

   > **Consejo**: Crea tu función `onKeyDown` y asígnala a window:

   ```javascript
   const onKeyDown = function (e) {
     console.log(e.keyCode);
     // Add the code from the lesson above to stop default behavior
     switch (e.keyCode) {
       case 37:
       case 39:
       case 38:
       case 40: // Arrow keys
       case 32:
         e.preventDefault();
         break; // Space
       default:
         break; // do not block other keys
     }
   };

   window.addEventListener("keydown", onKeyDown);
   ```
    
   **Qué hace este controlador de eventos:**
   - **Escucha** los eventos keydown en toda la ventana
   - **Registra** el código de tecla para ayudarte a depurar qué teclas se están pulsando
   - **Impide** el comportamiento predeterminado del navegador para las teclas de flecha y la barra espaciadora
   - **Permite** que las demás teclas funcionen con normalidad
   
   En este punto, revisa la consola del navegador y observa cómo se registran las pulsaciones. 

3. **Implementa** el patrón [de publicación-suscripción](../README.md), así mantendrás el código ordenado mientras completas las secciones restantes.

   El patrón de publicación-suscripción ayuda a organizar el código separando la detección de eventos de su gestión. Esto hace que el código sea más modular y fácil de mantener.

   Para completar esta última parte, puedes:

   1. **Añadir un escuchador de eventos** en window:

       ```javascript
       window.addEventListener("keyup", (evt) => {
         if (evt.key === "ArrowUp") {
           eventEmitter.emit(Messages.KEY_EVENT_UP);
         } else if (evt.key === "ArrowDown") {
           eventEmitter.emit(Messages.KEY_EVENT_DOWN);
         } else if (evt.key === "ArrowLeft") {
           eventEmitter.emit(Messages.KEY_EVENT_LEFT);
         } else if (evt.key === "ArrowRight") {
           eventEmitter.emit(Messages.KEY_EVENT_RIGHT);
         }
       });
       ```

   **Qué hace este sistema de eventos:**
   - **Detecta** la entrada del teclado y la convierte en eventos personalizados del juego
   - **Separa** la detección de entradas de la lógica del juego
   - **Facilita** cambiar los controles más adelante sin afectar al código del juego
   - **Permite** que varios sistemas respondan a la misma entrada

   ```mermaid
   flowchart TD
       A["Keyboard Input"] --> B["Window Event Listener"]
       B --> C["Event Emitter"]
       C --> D["KEY_EVENT_UP"]
       C --> E["KEY_EVENT_DOWN"]
       C --> F["KEY_EVENT_LEFT"]
       C --> G["KEY_EVENT_RIGHT"]
       
       D --> H["Hero Movement"]
       D --> I["Sound System"]
       D --> J["Visual Effects"]
       
       E --> H
       F --> H
       G --> H
       
       style A fill:#e1f5fe
       style C fill:#e8f5e8
       style H fill:#fff3e0
   ```

   2. **Crear una clase EventEmitter** para publicar mensajes y suscribirse a ellos:

       ```javascript
       class EventEmitter {
         constructor() {
           this.listeners = {};
         }
       
         on(message, listener) {
           if (!this.listeners[message]) {
             this.listeners[message] = [];
           }
           this.listeners[message].push(listener);
         }

         emit(message, payload = null) {
           if (this.listeners[message]) {
             this.listeners[message].forEach(listener => listener(message, payload));
           }
         }
       }
       ```

   3. **Añadir constantes** y configurar EventEmitter:

       ```javascript
       const Messages = {
         KEY_EVENT_UP: "KEY_EVENT_UP",
         KEY_EVENT_DOWN: "KEY_EVENT_DOWN",
         KEY_EVENT_LEFT: "KEY_EVENT_LEFT",
         KEY_EVENT_RIGHT: "KEY_EVENT_RIGHT",
       };
       
       let heroImg, 
           enemyImg, 
           laserImg,
           canvas, ctx, 
           gameObjects = [], 
           hero, 
           eventEmitter = new EventEmitter();
       ```

   **Comprender la configuración:**
   - **Define** constantes de mensaje para evitar errores tipográficos y facilitar la refactorización
   - **Declara** variables para imágenes, el contexto del lienzo y el estado del juego
   - **Crea** un emisor de eventos global para el sistema pub/sub
   - **Inicializa** una matriz para contener todos los objetos del juego

   4. **Inicializar el juego**

       ```javascript
       function initGame() {
         gameObjects = [];
         createEnemies();
         createHero();
       
         eventEmitter.on(Messages.KEY_EVENT_UP, () => {
           hero.y -= 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_DOWN, () => {
           hero.y += 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_LEFT, () => {
           hero.x -= 5;
         });

         eventEmitter.on(Messages.KEY_EVENT_RIGHT, () => {
           hero.x += 5;
         });
       }
       ```

4. **Configurar el bucle del juego**

   Refactoriza la `window.onload` función para inicializar el juego y configurar un bucle de juego con un intervalo adecuado. También añadirás un rayo láser:

    ```javascript
    window.onload = async () => {
      canvas = document.getElementById("canvas");
      ctx = canvas.getContext("2d");
      heroImg = await loadTexture("assets/player.png");
      enemyImg = await loadTexture("assets/enemyShip.png");
      laserImg = await loadTexture("assets/laserRed.png");
    
      initGame();
      const gameLoopId = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawGameObjects(ctx);
      }, 100);
    };
    ```

   **Comprender la configuración del juego:**
   - **Espera** a que la página se cargue por completo antes de empezar
   - **Obtiene** el elemento canvas y su contexto de renderizado 2D
   - **Carga** todos los recursos de imagen de forma asíncrona mediante `await`
   - **Inicia** el bucle del juego, que se ejecuta a intervalos de 100 ms (10 FPS)
   - **Borra** y vuelve a dibujar toda la pantalla en cada fotograma

5. **Añadir código** para mover a los enemigos a intervalos determinados

    Refactoriza la `createEnemies()` función para crear los enemigos y añadirlos a la nueva clase gameObjects:

    ```javascript
    function createEnemies() {
      const MONSTER_TOTAL = 5;
      const MONSTER_WIDTH = MONSTER_TOTAL * 98;
      const START_X = (canvas.width - MONSTER_WIDTH) / 2;
      const STOP_X = START_X + MONSTER_WIDTH;
    
      for (let x = START_X; x < STOP_X; x += 98) {
        for (let y = 0; y < 50 * 5; y += 50) {
          const enemy = new Enemy(x, y);
          enemy.img = enemyImg;
          gameObjects.push(enemy);
        }
      }
    }
    ```

    **Qué hace la creación de enemigos:**
    - **Calcula** las posiciones para centrar a los enemigos en la pantalla
    - **Crea** una cuadrícula de enemigos mediante bucles anidados
    - **Asigna** la imagen del enemigo a cada objeto enemigo
    - **Añade** cada enemigo a la matriz global de objetos del juego
    
    and add a `createHero()` function to do a similar process for the hero.
    
    ```javascript
    function createHero() {
      hero = new Hero(
        canvas.width / 2 - 45,
        canvas.height - canvas.height / 4
      );
      hero.img = heroImg;
      gameObjects.push(hero);
    }
    ```

    **Qué hace la creación del héroe:**
    - **Coloca** al héroe en el centro de la parte inferior de la pantalla
    - **Asigna** la imagen del héroe al objeto del héroe
    - **Añade** al héroe a la matriz de objetos del juego para renderizarlo

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **Comprender la función de dibujo:**
    - **Recorre** todos los objetos del juego en la matriz
    - **Llama** al `draw()` método en cada objeto
    - **Pasa** el contexto del lienzo para que los objetos puedan renderizarse

    **🔄 Pedagogical Check-in**
    **Complete Game System Understanding**: Verify your mastery of the entire architecture:
    - ✅ How does inheritance allow Hero and Enemy to share common GameObject properties?
    - ✅ Why does the pub/sub pattern make your code more maintainable?
    - ✅ What role does the game loop play in creating smooth animation?
    - ✅ How do event listeners connect user input to game object behavior?

    **System Integration**: Your game now demonstrates:
    - **Object-Oriented Design**: Base classes with specialized inheritance
    - **Event-Driven Architecture**: Pub/sub pattern for loose coupling
    - **Animation Framework**: Game loop with consistent frame updates
    - **Input Handling**: Keyboard events with default prevention
    - **Asset Management**: Image loading and sprite rendering

    **Professional Patterns**: You've implemented:
    - **Separation of Concerns**: Input, logic, and rendering separated
    - **Polymorphism**: All game objects share common drawing interface
    - **Message Passing**: Clean communication between components
    - **Resource Management**: Efficient sprite and animation handling

    Your enemies should start advancing on your hero spaceship!

---

## Desafío del agente de GitHub Copilot 🚀

Aquí tienes un desafío para mejorar el acabado de tu juego: añadir límites y controles fluidos. Actualmente, tu héroe puede salir de la pantalla y el movimiento puede resultar entrecortado.

**Tu misión:** Haz que tu nave espacial se sienta más realista implementando límites de pantalla y movimiento fluido. Esto es similar a cómo los sistemas de control de vuelo de la NASA impiden que las naves espaciales superen los parámetros operativos seguros.

**Esto es lo que vas a crear:** Crea un sistema que mantenga tu nave espacial del héroe dentro de la pantalla y haz que los controles se sientan fluidos. Cuando los jugadores mantengan pulsada una tecla de flecha, la nave debería deslizarse continuamente en lugar de moverse en pasos discretos. Considera añadir una respuesta visual cuando la nave alcance los límites de la pantalla, quizá un efecto sutil que indique el borde del área de juego.

Obtén más información sobre [el modo de agente](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

La organización del código cobra cada vez más importancia a medida que crecen los proyectos. Quizá hayas notado que tu archivo se está llenando de funciones, variables y clases mezcladas. Esto me recuerda cómo los ingenieros que organizaron el código de la misión Apolo tuvieron que crear sistemas claros y fáciles de mantener en los que pudieran trabajar simultáneamente varios equipos.

**Tu misión:**
Piensa como un arquitecto de software. ¿Cómo organizarías tu código para que, dentro de seis meses, tú (o un compañero de equipo) pudieran entender qué está pasando? Aunque por ahora todo siga en un solo archivo, puedes organizarlo mejor:

- **Agrupar funciones relacionadas** juntas, con encabezados de comentarios claros
- **Separar responsabilidades** - mantener la lógica del juego separada del renderizado
- **Usar convenciones de nomenclatura** coherentes para las variables y las funciones
- **Crear módulos** o espacios de nombres para organizar distintos aspectos del juego
- **Añadir documentación** que explique el propósito de cada sección importante

**Preguntas de reflexión:**
- ¿Qué partes de tu código te resultan más difíciles de entender cuando vuelves a ellas?
- ¿Cómo podrías organizar tu código para que a otra persona le resulte más fácil contribuir?
- ¿Qué pasaría si quisieras añadir nuevas funciones, como mejoras o distintos tipos de enemigos?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/34)

## Repaso y estudio autónomo

Hemos creado todo desde cero, lo cual es fantástico para aprender, pero aquí va un pequeño secreto: existen algunos marcos de JavaScript increíbles que pueden encargarse de gran parte del trabajo pesado por ti. Cuando te sientas cómodo con los fundamentos que hemos visto, vale la pena [explorar las opciones disponibles](https://github.com/collections/javascript-game-engines).

Piensa en los marcos como si tuvieras una caja de herramientas bien surtida, en lugar de fabricar cada herramienta a mano. Pueden resolver muchos de los problemas de organización del código de los que hablamos y, además, ofrecer funciones que te llevaría semanas crear por tu cuenta.

**Aspectos que vale la pena explorar:**
- Cómo organizan el código los motores de juego: te sorprenderán los ingeniosos patrones que utilizan
- Trucos de rendimiento para que los juegos de canvas funcionen con gran fluidez  
- Funciones modernas de JavaScript que pueden hacer que tu código sea más limpio y fácil de mantener
- Distintos enfoques para administrar los objetos del juego y sus relaciones

## 🎯 Cronograma para dominar las animaciones de juegos

```mermaid
timeline
    title Game Animation & Interaction Learning Progression
    
    section Movement Fundamentals (20 minutes)
        Animation Principles: Frame-based animation
                            : Position updates
                            : Coordinate systems
                            : Smooth movement
        
    section Event Systems (25 minutes)
        User Input: Keyboard event handling
                  : Default behavior prevention
                  : Event object properties
                  : Window-level listening
        
    section Game Architecture (30 minutes)
        Object Design: Inheritance patterns
                     : Base class creation
                     : Specialized behaviors
                     : Polymorphic interfaces
        
    section Communication Patterns (35 minutes)
        Pub/Sub Implementation: Event emitters
                              : Message constants
                              : Loose coupling
                              : System integration
        
    section Game Loop Mastery (40 minutes)
        Real-time Systems: Frame rate control
                         : Update/render cycle
                         : State management
                         : Performance optimization
        
    section Advanced Techniques (45 minutes)
        Professional Features: Collision detection
                             : Physics simulation
                             : State machines
                             : Component systems
        
    section Game Engine Concepts (1 week)
        Framework Understanding: Entity-component systems
                               : Scene graphs
                               : Asset pipelines
                               : Performance profiling
        
    section Production Skills (1 month)
        Professional Development: Code organization
                                : Team collaboration
                                : Testing strategies
                                : Deployment optimization
```

### 🛠️ Resumen de tu conjunto de herramientas para el desarrollo de juegos

Al completar esta lección, ya dominas lo siguiente:
- **Principios de animación**: Movimiento basado en fotogramas y transiciones fluidas
- **Programación basada en eventos**: Gestión de la entrada del teclado con una administración adecuada de eventos
- **Diseño orientado a objetos**: Jerarquías de herencia e interfaces polimórficas
- **Patrones de comunicación**: Pub/sub, una arquitectura para código fácil de mantener
- **Arquitectura del bucle del juego**: Ciclos de actualización y renderizado en tiempo real
- **Sistemas de entrada**: Asignación de controles del usuario con prevención del comportamiento predeterminado
- **Gestión de recursos**: Carga de sprites y técnicas de renderizado eficientes

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Abre la consola del navegador e intenta `addEventListener('keydown', console.log)` ver los eventos del teclado
- [ ] Crea un elemento div sencillo y muévelo con las teclas de flecha
- [ ] Experimenta con `setInterval` para crear un movimiento continuo
- [ ] Prueba a evitar el comportamiento predeterminado con `event.preventDefault()`

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y comprende la programación basada en eventos
- [ ] Crea la nave espacial del héroe en movimiento con controles completos del teclado
- [ ] Implementa patrones de movimiento fluidos para los enemigos
- [ ] Añade límites para impedir que los objetos del juego salgan de la pantalla
- [ ] Crea una detección básica de colisiones entre los objetos del juego

### 📅 **Tu recorrido de una semana por el mundo de la animación**
- [ ] Completa el juego espacial con movimientos e interacciones pulidos
- [ ] Añade patrones de movimiento avanzados, como curvas, aceleración y física
- [ ] Implementa transiciones fluidas y funciones de aceleración gradual
- [ ] Crea efectos de partículas y sistemas de respuesta visual
- [ ] Optimiza el rendimiento del juego para una experiencia fluida a 60 fps
- [ ] Añade controles táctiles para móviles y diseño adaptable

### 🌟 **Tu mes de desarrollo interactivo**
- [ ] Crea aplicaciones interactivas complejas con sistemas de animación avanzados
- [ ] Aprende a usar bibliotecas de animación como GSAP o crea tu propio motor de animación
- [ ] Contribuye al desarrollo de juegos de código abierto y a proyectos de animación
- [ ] Domina la optimización del rendimiento para aplicaciones con uso intensivo de gráficos
- [ ] Crea contenido educativo sobre desarrollo de juegos y animación
- [ ] Crea un portafolio que muestre tus habilidades avanzadas de programación interactiva

**Aplicaciones en el mundo real**: Tus habilidades de animación de juegos se aplican directamente a:
- **Aplicaciones web interactivas**: Paneles dinámicos e interfaces en tiempo real
- **Visualización de datos**: Gráficos animados e interactivos
- **Software educativo**: Simulaciones interactivas y herramientas de aprendizaje
- **Desarrollo para móviles**: Juegos táctiles y gestión de gestos
- **Aplicaciones de escritorio**: Aplicaciones de Electron con animaciones fluidas
- **Animaciones web**: Bibliotecas de animación CSS y JavaScript

**Habilidades profesionales adquiridas**: Ahora puedes:
- **Diseñar la arquitectura de** sistemas basados en eventos que escalen con la complejidad
- **Implementar** animaciones fluidas mediante principios matemáticos
- **Depurar** sistemas de interacción complejos con las herramientas de desarrollo del navegador
- **Optimizar** el rendimiento de juegos en distintos dispositivos y navegadores
- **Diseñar** estructuras de código fáciles de mantener mediante patrones probados

**Conceptos de desarrollo de juegos dominados**:
- **Gestión de la frecuencia de fotogramas**: Comprender los FPS y los controles de temporización
- **Gestión de entradas**: Sistemas multiplataforma de teclado y eventos
- **Ciclo de vida de los objetos**: Patrones de creación, actualización y destrucción
- **Sincronización del estado**: Mantener coherente el estado del juego entre fotogramas
- **Arquitectura de eventos**: Comunicación desacoplada entre los sistemas del juego

**Siguiente nivel**: Ya estás listo para añadir detección de colisiones, sistemas de puntuación o efectos de sonido, o explorar marcos de trabajo modernos para juegos, como Phaser o Three.js!

🌟 **Logro desbloqueado**: Has creado un sistema de juego interactivo completo con patrones de arquitectura profesionales!

## Tarea

[Comenta tu código](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->