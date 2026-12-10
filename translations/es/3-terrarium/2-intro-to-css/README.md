# Proyecto del terrario, parte 2: Introducción a CSS

```mermaid
journey
    title Your CSS Styling Journey
    section Foundation
      Link CSS file: 3: Student
      Understand cascade: 4: Student
      Learn inheritance: 4: Student
    section Selectors
      Element targeting: 4: Student
      Class patterns: 5: Student
      ID specificity: 5: Student
    section Layout
      Position elements: 4: Student
      Create containers: 5: Student
      Build terrarium: 5: Student
    section Polish
      Add visual effects: 5: Student
      Responsive design: 5: Student
      Glass reflections: 5: Student
```

![Introducción a CSS](../../../../translated_images/es/webdev101-css.3f7af5991bf53a20.webp)
> Nota visual de [Tomomi Imura](https://twitter.com/girlie_mac)

¿Recuerdas que tu terrario en HTML tenía un aspecto bastante básico? Con CSS transformamos esa estructura sencilla en algo visualmente atractivo.

Si HTML es como construir la estructura de una casa, CSS es todo lo que hace que se sienta como un hogar: los colores de la pintura, la disposición de los muebles, la iluminación y la conexión entre las habitaciones. Piensa en cómo el Palacio de Versalles comenzó siendo un sencillo pabellón de caza, pero la atención a la decoración y la distribución lo transformó en uno de los edificios más magníficos del mundo.

Hoy transformaremos tu terrario funcional en uno con un acabado más pulido. Aprenderás a posicionar elementos con precisión, adaptar los diseños a diferentes tamaños de pantalla y crear el atractivo visual que hace que los sitios web resulten interesantes.

Al final de esta lección, verás cómo la aplicación estratégica de estilos CSS puede mejorar enormemente tu proyecto. Añadamos algo de estilo a tu terrario.

```mermaid
mindmap
  root((CSS Fundamentals))
    Cascade
      Specificity Rules
      Inheritance
      Priority Order
      Conflict Resolution
    Selectors
      Element Tags
      Classes (.class)
      IDs (#id)
      Combinators
    Box Model
      Margin
      Border
      Padding
      Content
    Layout
      Positioning
      Display Types
      Flexbox
      Grid
    Visual Effects
      Colors
      Shadows
      Transitions
      Animations
    Responsive Design
      Media Queries
      Flexible Units
      Viewport Meta
      Mobile First
```

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/17)

## Primeros pasos con CSS

A menudo se piensa que CSS solo sirve para «hacer que las cosas se vean bonitas», pero su propósito es mucho más amplio. CSS es como dirigir una película: controlas no solo el aspecto de todo, sino también cómo se mueve, responde a las interacciones y se adapta a diferentes situaciones.

El CSS moderno tiene capacidades extraordinarias. Puedes escribir código que ajuste automáticamente los diseños para teléfonos, tabletas y computadoras de escritorio. Puedes crear animaciones fluidas que dirijan la atención de los usuarios hacia donde sea necesario. Los resultados pueden ser impresionantes cuando todo funciona en conjunto.

> 💡 **Consejo profesional**: CSS evoluciona constantemente con nuevas funciones y capacidades. Consulta siempre [CanIUse.com](https://caniuse.com) para comprobar la compatibilidad de los navegadores con las funciones más recientes de CSS antes de usarlas en proyectos de producción.

**Esto es lo que lograremos en esta lección:**
- **Crear** un diseño visual completo para tu terrario usando técnicas modernas de CSS
- **Explorar** conceptos fundamentales como la cascada, la herencia y los selectores de CSS
- **Implementar** estrategias de posicionamiento y diseño adaptable
- **Construir** el contenedor del terrario usando formas y estilos de CSS

### Requisito previo

Debes haber completado la estructura HTML de tu terrario en la lección anterior y tenerla lista para aplicar estilos.

> 📺 **Recurso de vídeo**: Consulta esta útil guía en vídeo
>
> [![Tutorial de fundamentos de CSS](https://img.youtube.com/vi/6yIdOIV9p1I/0.jpg)](https://www.youtube.com/watch?v=6yIdOIV9p1I)

### Preparación del archivo CSS

Antes de empezar a aplicar estilos, necesitamos conectar CSS con nuestro HTML. Esta conexión le indica al navegador dónde encontrar las instrucciones de estilo para nuestro terrario.

En la carpeta de tu terrario, crea un archivo nuevo llamado `style.css`, y luego enlázalo en la sección `<head>` de tu documento HTML:

```html
<link rel="stylesheet" href="./style.css" />
```

**Esto es lo que hace este código:**
- **Crea** una conexión entre tus archivos HTML y CSS
- **Indica** al navegador que cargue y aplique los estilos de `style.css`
- **Usa** el atributo `rel="stylesheet"` para especificar que se trata de un archivo CSS
- **Indica** la ruta del archivo mediante `href="./style.css"`

## Comprender la cascada de CSS

¿Alguna vez te has preguntado por qué CSS se llama hojas de estilo «en cascada»? Los estilos descienden como una cascada y, a veces, entran en conflicto entre sí.

Piensa en cómo funcionan las estructuras de mando militar: una orden general podría decir «todas las tropas visten de verde», pero una orden específica para tu unidad podría decir «vistan el uniforme azul de gala para la ceremonia». La instrucción más específica tiene prioridad. CSS sigue una lógica similar, y comprender esta jerarquía facilita mucho la depuración.

### Experimentar con la prioridad de la cascada

Veamos la cascada en acción creando un conflicto de estilos. Primero, añade un estilo en línea a tu etiqueta `<h1>` :

```html
<h1 style="color: red">My Terrarium</h1>
```

**Qué hace este código:**
- **Aplica** el color rojo directamente al elemento `<h1>` mediante un estilo en línea
- **Usa** el atributo `style` para insertar CSS directamente en el HTML
- **Crea** la regla de estilo de mayor prioridad para este elemento específico

A continuación, añade esta regla a tu archivo `style.css` :

```css
h1 {
  color: blue;
}
```

**En el ejemplo anterior, hemos:**
- **Definido** una regla CSS dirigida a todos los elementos `<h1>` correspondientes
- **Establecido** el color del texto en azul mediante una hoja de estilo externa
- **Creado** una regla de menor prioridad que los estilos en línea

✅ **Comprobación de conocimientos**: ¿Qué color se muestra en tu aplicación web? ¿Por qué prevalece ese color? ¿Se te ocurren situaciones en las que querrías anular estilos?

```mermaid
flowchart TD
    A["Browser encounters h1 element"] --> B{"Check for inline styles"}
    B -->|Found| C["style='color: red'"] 
    B -->|None| D{"Check for ID rules"}
    C --> E["Apply red color (1000 points)"]
    D -->|Found| F["#heading { color: green }"]
    D -->|None| G{"Check for class rules"}
    F --> H["Apply green color (100 points)"]
    G -->|Found| I[".title { color: blue }"]
    G -->|None| J{"Check element rules"}
    I --> K["Apply blue color (10 points)"]
    J -->|Found| L["h1 { color: purple }"]
    J -->|None| M["Use browser default"]
    L --> N["Apply purple color (1 point)"]
    
    style C fill:#ff6b6b
    style F fill:#51cf66
    style I fill:#339af0
    style L fill:#9775fa
```

> 💡 **Orden de prioridad de CSS (de mayor a menor):**
> 1. **Estilos en línea** (atributo style)
> 2. **IDs** (#myId)
> 3. **Clases** (.myClass) y atributos
> 4. **Selectores de elementos** (h1, div, p)
> 5. **Valores predeterminados del navegador**

## La herencia de CSS en acción

La herencia de CSS funciona como la genética: los elementos heredan ciertas propiedades de sus elementos padre. Si estableces la familia tipográfica en el elemento body, todo el texto que contiene usa automáticamente esa misma fuente. Es parecido a cómo la característica mandíbula de la familia de los Habsburgo apareció a lo largo de generaciones sin tener que especificarla para cada individuo.

Sin embargo, no todo se hereda. Los estilos de texto, como las fuentes y los colores, sí se heredan, pero las propiedades de diseño, como los márgenes y los bordes, no. Es como cuando los hijos heredan rasgos físicos, pero no las preferencias de moda de sus padres.

### Observar la herencia de fuentes

Veamos la herencia en acción estableciendo una familia tipográfica en el elemento `<body>` :

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Desglose de lo que sucede aquí:**
- **Establece** la familia tipográfica de toda la página mediante el selector del elemento `<body>` correspondiente
- **Usa** una lista de fuentes con alternativas para mejorar la compatibilidad con los navegadores
- **Aplica** fuentes modernas del sistema que se ven bien en distintos sistemas operativos
- **Garantiza** que todos los elementos hijos hereden esta fuente, salvo que se anule explícitamente

Abre las herramientas para desarrolladores de tu navegador (F12), ve a la pestaña Elements e inspecciona tu elemento `<h1>` . Verás que hereda la familia tipográfica de body:

![fuente heredada](../../../../translated_images/es/1.cc07a5cbe114ad1d.webp)

✅ **Hora de experimentar**: Prueba a establecer otras propiedades heredables en el elemento `<body>` , como `color`, `line-height`, o `text-align`. ¿Qué sucede con tu encabezado y otros elementos?

> 📝 **Entre las propiedades heredables se incluyen**: `color`, `font-family`, `font-size`, `line-height`, `text-align`, `visibility`
>
> **Entre las propiedades no heredables se incluyen**: `margin`, `padding`, `border`, `width`, `height`, `position`

### 🔄 **Comprobación de aprendizaje**
**Comprensión de los fundamentos de CSS**: Antes de pasar a los selectores, asegúrate de poder:
- ✅ Explicar la diferencia entre cascada y herencia
- ✅ Predecir qué estilo prevalecerá en un conflicto de especificidad
- ✅ Identificar qué propiedades se heredan de los elementos padre
- ✅ Conectar correctamente archivos CSS con HTML

**Prueba rápida**: Si tienes estos estilos, ¿de qué color será un `<h1>` dentro de un `<div class="special">` ?
```css
div { color: blue; }
.special { color: green; }
h1 { color: red; }
```
*Respuesta: Rojo (el selector de elemento apunta directamente a h1)*

## Dominar los selectores de CSS

Los selectores de CSS permiten elegir elementos específicos para aplicarles estilos. Funcionan como indicaciones precisas: en lugar de decir «la casa», podrías decir «la casa azul con la puerta roja en Maple Street».

CSS ofrece distintas formas de ser específico, y elegir el selector adecuado es como elegir la herramienta apropiada para cada tarea. A veces necesitas aplicar estilos a todas las puertas del vecindario y, otras veces, solo a una puerta concreta.

### Selectores de elementos (Etiquetas)

Los selectores de elementos apuntan a elementos HTML por el nombre de su etiqueta. Son ideales para establecer estilos básicos que se aplican de forma general en toda la página:

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
}

h1 {
  color: #3a241d;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
```

**Comprender estos estilos:**
- **Establece** una tipografía uniforme en toda la página con el selector `body` correspondiente
- **Elimina** los márgenes y el relleno predeterminados del navegador para tener un mejor control
- **Aplica estilos** de color, alineación y espaciado a todos los elementos de encabezado
- **Usa** `rem` como unidades para obtener tamaños de fuente escalables y accesibles

Aunque los selectores de elementos funcionan bien para estilos generales, necesitarás selectores más específicos para aplicar estilos a componentes individuales, como las plantas de tu terrario.

### Selectores de ID para elementos únicos

Los selectores de ID usan el símbolo `#` y apuntan a elementos con atributos `id` específicos. Como los ID deben ser únicos en una página, son ideales para aplicar estilos a elementos individuales y especiales, como nuestros contenedores de plantas izquierdo y derecho.

Creemos los estilos para los contenedores laterales de nuestro terrario, donde estarán las plantas:

```css
#left-container {
  background-color: #f5f5f5;
  width: 15%;
  left: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#right-container {
  background-color: #f5f5f5;
  width: 15%;
  right: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}
```

**Esto es lo que logra este código:**
- **Coloca** los contenedores en los extremos izquierdo y derecho usando posicionamiento `absolute` de ese tipo
- **Usa** `vh` (altura de la ventana gráfica) como unidades para una altura adaptable que se ajusta al tamaño de la pantalla
- **Aplica** `box-sizing: border-box` para que el relleno se incluya en el ancho total
- **Elimina** las unidades `px` innecesarias de los valores cero para obtener un código más limpio
- **Establece** un color de fondo sutil que resulta más agradable a la vista que un gris intenso

✅ **Desafío de calidad del código**: Observa cómo este CSS incumple el principio DRY (no te repitas) . ¿Puedes refactorizarlo usando tanto un ID como una clase?

**Enfoque mejorado:**
```html
<div id="left-container" class="container"></div>
<div id="right-container" class="container"></div>
```

```css
.container {
  background-color: #f5f5f5;
  width: 15%;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#left-container {
  left: 0;
}

#right-container {
  right: 0;
}
```

### Selectores de clase para estilos reutilizables

Los selectores de clase usan el símbolo `.` y son ideales cuando quieres aplicar los mismos estilos a varios elementos. A diferencia de los ID, las clases se pueden reutilizar en todo el HTML, lo que las hace ideales para mantener patrones de estilo coherentes.

En nuestro terrario, cada planta necesita estilos similares, pero también un posicionamiento individual. Usaremos una combinación de clases para los estilos compartidos e ID para el posicionamiento único.

**Esta es la estructura HTML de cada planta:**
```html
<div class="plant-holder">
  <img class="plant" alt="Decorative plant for terrarium" id="plant1" src="./images/plant1.png" />
</div>
```

**Explicación de los elementos clave:**
- **Usa** `class="plant-holder"` para aplicar un estilo uniforme a los contenedores de todas las plantas
- **Aplica** `class="plant"` para compartir estilos y comportamiento de las imágenes
- **Incluye** un `id="plant1"` único para el posicionamiento individual y la interacción con JavaScript
- **Proporciona** texto alternativo descriptivo para facilitar el acceso con lectores de pantalla

Ahora añade estos estilos a tu archivo `style.css` :

```css
.plant-holder {
  position: relative;
  height: 13%;
  left: -0.6rem;
}

.plant {
  position: absolute;
  max-width: 150%;
  max-height: 150%;
  z-index: 2;
  transition: transform 0.3s ease;
}

.plant:hover {
  transform: scale(1.05);
}
```

**Desglose de estos estilos:**
- **Crea** un posicionamiento relativo para el soporte de la planta, estableciendo un contexto de posicionamiento
- **Establece** la altura de cada soporte de planta en un 13 %, lo que garantiza que todas las plantas quepan verticalmente sin desplazamiento
- **Desplaza** los soportes ligeramente hacia la izquierda para centrar mejor las plantas dentro de sus contenedores
- **Permite** que las plantas se adapten de forma flexible mediante las propiedades `max-width` y `max-height` correspondientes
- **Usa** `z-index` para colocar las plantas por encima de otros elementos del terrario
- **Añade** un sutil efecto al pasar el cursor mediante transiciones CSS para mejorar la interacción del usuario

✅ **Pensamiento crítico**: ¿Por qué necesitamos tanto los selectores `.plant-holder` como los selectores `.plant` ? ¿Qué pasaría si intentáramos usar solo uno?

> 💡 **Patrón de diseño**: El contenedor (`.plant-holder`) controla la disposición y el posicionamiento, mientras que el contenido (`.plant`) controla la apariencia y la escala. Esta separación hace que el código sea más fácil de mantener y más flexible.

## Comprender el posicionamiento en CSS

El posicionamiento en CSS es como dirigir una obra de teatro: decides dónde se sitúa cada actor y cómo se mueve por el escenario. Algunos actores siguen la disposición habitual, mientras que otros necesitan una posición específica para lograr un efecto dramático.

Una vez que comprendes el posicionamiento, muchos retos de diseño se vuelven manejables. ¿Necesitas una barra de navegación que permanezca en la parte superior mientras los usuarios se desplazan? El posicionamiento se encarga de ello. ¿Quieres una información emergente que aparezca en un lugar específico? Eso también es posicionamiento.

### Los cinco valores de posicionamiento

```mermaid
quadrantChart
    title CSS Positioning Strategy
    x-axis Document Flow --> Removed from Flow
    y-axis Static Position --> Precise Control
    quadrant-1 Absolute
    quadrant-2 Fixed
    quadrant-3 Static
    quadrant-4 Sticky
    
    Static: [0.2, 0.2]
    Relative: [0.3, 0.6]
    Absolute: [0.8, 0.8]
    Fixed: [0.9, 0.7]
    Sticky: [0.5, 0.9]
```

| Valor de posicionamiento | Comportamiento | Caso de uso |
|----------------|----------|----------|
| `static` | Flujo predeterminado, ignora top/left/right/bottom | Diseño normal del documento |
| `relative` | Posicionado respecto a su posición normal | Pequeños ajustes y creación de un contexto de posicionamiento |
| `absolute` | Posicionado respecto al ancestro posicionado más cercano | Ubicación precisa y superposiciones |
| `fixed` | Posicionado respecto a la ventana gráfica | Barras de navegación y elementos flotantes |
| `sticky` | Alterna entre posicionamiento relativo y fijo según el desplazamiento | Encabezados que permanecen visibles al desplazarse |

### Posicionamiento en nuestro terrario

Nuestro terrario utiliza una combinación estratégica de tipos de posicionamiento para crear el diseño deseado:

```css
/* Container positioning */
.container {
  position: absolute; /* Removes from normal flow */
  /* ... other styles ... */
}

/* Plant holder positioning */
.plant-holder {
  position: relative; /* Creates positioning context */
  /* ... other styles ... */
}

/* Plant positioning */
.plant {
  position: absolute; /* Allows precise placement within holder */
  /* ... other styles ... */
}
```

**Comprender la estrategia de posicionamiento:**
- **Contenedores absolutos** se extraen del flujo normal del documento y se fijan a los bordes de la pantalla
- **Soportes de plantas relativos** crean un contexto de posicionamiento mientras permanecen en el flujo del documento
- **Las plantas absolutas** pueden colocarse con precisión dentro de sus contenedores relativos
- **Esta combinación** permite apilar las plantas verticalmente y, a la vez, posicionar cada una de forma individual

> 🎯 **Por qué es importante**: Los elementos `plant` necesitan posicionamiento absoluto para poder arrastrarse en la próxima lección. El posicionamiento absoluto los elimina del flujo normal del diseño, lo que permite las interacciones de arrastrar y soltar.

✅ **Hora de experimentar**: Prueba a cambiar los valores de posicionamiento y observa los resultados:
- ¿Qué ocurre si cambias `.container` de `absolute` a `relative`?
- ¿Cómo cambia el diseño si `.plant-holder` usa `absolute` en lugar de `relative`?
- ¿Qué ocurre cuando cambias `.plant` al posicionamiento `relative`?

### 🔄 **Pausa pedagógica**
**Dominio del posicionamiento CSS**: Haz una pausa para comprobar lo que has aprendido:
- ✅ ¿Puedes explicar por qué las plantas necesitan posicionamiento absoluto para arrastrarse y soltarse?
- ✅ ¿Entiendes cómo los contenedores relativos crean un contexto de posicionamiento?
- ✅ ¿Por qué los contenedores laterales usan posicionamiento absoluto?
- ✅ ¿Qué ocurriría si eliminaras todas las declaraciones de posición?

**Conexión con el mundo real**: Piensa en cómo el posicionamiento CSS refleja la disposición de los objetos en el mundo real:
- **Estático**: Libros en una estantería (orden natural)
- **Relativo**: Mover un libro ligeramente, pero mantenerlo en su sitio
- **Absoluto**: Colocar un marcador en un número de página exacto
- **Fijo**: Una nota adhesiva que permanece visible mientras pasas las páginas

## Construir el terrario con CSS

Ahora construiremos un frasco de vidrio usando solo CSS, sin necesidad de imágenes ni programas de diseño gráfico.

Crear vidrio de aspecto realista, sombras y efectos de profundidad mediante el posicionamiento y la transparencia demuestra las capacidades visuales de CSS. Esta técnica refleja cómo los arquitectos del movimiento Bauhaus usaban formas geométricas sencillas para crear estructuras complejas y hermosas. Una vez que entiendas estos principios, reconocerás las técnicas CSS que hay detrás de muchos diseños web.

```mermaid
flowchart LR
    A[Jar Top] --> E[Complete Terrarium]
    B[Jar Walls] --> E
    C[Dirt Layer] --> E
    D[Jar Bottom] --> E
    F[Glass Effects] --> E
    
    A1["50% width<br/>5% height<br/>Top position"] --> A
    B1["60% width<br/>80% height<br/>Rounded corners<br/>0.5 opacity"] --> B
    C1["60% width<br/>5% height<br/>Dark brown<br/>Bottom layer"] --> C
    D1["50% width<br/>1% height<br/>Bottom position"] --> D
    F1["Subtle shadows<br/>Transparency<br/>Z-index layering"] --> F
    
    style E fill:#d1e1df,stroke:#3a241d
    style A fill:#e8f5e8
    style B fill:#e8f5e8
    style C fill:#8B4513
    style D fill:#e8f5e8
```

### Crear los componentes del frasco de vidrio

Construyamos el frasco del terrario pieza por pieza. Cada parte utiliza posicionamiento absoluto y tamaños basados en porcentajes para lograr un diseño adaptable:

```css
.jar-walls {
  height: 80%;
  width: 60%;
  background: #d1e1df;
  border-radius: 1rem;
  position: absolute;
  bottom: 0.5%;
  left: 20%;
  opacity: 0.5;
  z-index: 1;
  box-shadow: inset 0 0 2rem rgba(0, 0, 0, 0.1);
}

.jar-top {
  width: 50%;
  height: 5%;
  background: #d1e1df;
  position: absolute;
  bottom: 80.5%;
  left: 25%;
  opacity: 0.7;
  z-index: 1;
  border-radius: 0.5rem 0.5rem 0 0;
}

.jar-bottom {
  width: 50%;
  height: 1%;
  background: #d1e1df;
  position: absolute;
  bottom: 0;
  left: 25%;
  opacity: 0.7;
  border-radius: 0 0 0.5rem 0.5rem;
}

.dirt {
  width: 60%;
  height: 5%;
  background: #3a241d;
  position: absolute;
  border-radius: 0 0 1rem 1rem;
  bottom: 1%;
  left: 20%;
  opacity: 0.7;
  z-index: -1;
}
```

**Cómo se construye el terrario:**
- **Usa** dimensiones basadas en porcentajes para adaptarse a todos los tamaños de pantalla
- **Posiciona** los elementos de forma absoluta para apilarlos y alinearlos con precisión
- **Aplica** distintos valores de opacidad para crear el efecto de transparencia del vidrio
- **Implementa** capas con `z-index` para que las plantas parezcan estar dentro del frasco
- **Añade** una sombra sutil y un radio de borde refinado para lograr un aspecto más realista

### Diseño adaptable con porcentajes

Observa cómo todas las dimensiones usan porcentajes en lugar de valores de píxeles fijos:

**Por qué es importante:**
- **Garantiza** que el terrario cambie de tamaño proporcionalmente en cualquier pantalla
- **Mantiene** las relaciones visuales entre los componentes del frasco
- **Ofrece** una experiencia uniforme desde teléfonos móviles hasta grandes monitores de escritorio
- **Permite** que el diseño se adapte sin alterar la composición visual

### Unidades CSS en acción

Usamos unidades `rem` para el radio del borde, que se escalan en relación con el tamaño de fuente raíz. Esto permite crear diseños más accesibles que respetan las preferencias de fuente del usuario. Obtén más información sobre [las unidades relativas de CSS](https://www.w3.org/TR/css-values-3/#font-relative-lengths) en la especificación oficial.

✅ **Experimentación visual**: Prueba a modificar estos valores y observa los efectos:
- Cambia la opacidad del frasco de 0.5 a 0.8: ¿cómo afecta esto al aspecto del vidrio?
- Ajusta el color de la tierra de `#3a241d` a `#8B4513`: ¿qué efecto visual tiene?
- Cambia el `z-index` de la tierra a 2: ¿qué ocurre con las capas?

### 🔄 **Pausa pedagógica**
**Comprensión del diseño visual con CSS**: Comprueba lo que sabes sobre el CSS visual:
- ✅ ¿Cómo permiten las dimensiones basadas en porcentajes crear diseños adaptables?
- ✅ ¿Por qué la opacidad crea el efecto de transparencia del vidrio?
- ✅ ¿Qué función cumple z-index al superponer elementos?
- ✅ ¿Cómo crean los valores de border-radius la forma del frasco?

**Principio de diseño**: Observa cómo creamos elementos visuales complejos a partir de formas sencillas:
1. **Rectángulos** → **Rectángulos redondeados** → **Componentes del frasco**
2. **Colores planos** → **Opacidad** → **Efecto de vidrio**
3. **Elementos individuales** → **Composición en capas** → **Aspecto tridimensional**

---

## Desafío del agente de GitHub Copilot 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea una animación CSS que haga que las plantas del terrario se balanceen suavemente de un lado a otro, simulando el efecto de una brisa natural. Esto te ayudará a practicar animaciones CSS, transformaciones y fotogramas clave, además de realzar el atractivo visual de tu terrario.

**Instrucción:** Añade animaciones de fotogramas clave CSS para que las plantas del terrario se balanceen suavemente de lado a lado. Crea una animación de balanceo que gire ligeramente cada planta (2-3 grados) hacia la izquierda y la derecha, con una duración de 3-4 segundos, y aplícala a la clase `.plant`. Asegúrate de que la animación se repita infinitamente y tenga una función de suavizado para lograr un movimiento natural.

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío: Añadir reflejos al vidrio

¿Listo para realzar tu terrario con reflejos realistas en el vidrio? Esta técnica añadirá profundidad y realismo al diseño.

Crearás destellos sutiles que simulan cómo la luz se refleja en las superficies de vidrio. Este método se parece a cómo pintores renacentistas como Jan van Eyck usaban la luz y los reflejos para que el vidrio pintado pareciera tridimensional. Esto es lo que debes conseguir:

![terrario terminado](../../../../translated_images/es/terrarium-final.2f07047ffc597d0a.webp)

**Tu desafío:**
- **Crea** formas ovaladas sutiles de color blanco o claro para representar los reflejos del vidrio
- **Colócalas** estratégicamente en el lado izquierdo del frasco
- **Aplica** valores de opacidad y efectos de desenfoque adecuados para lograr reflejos de luz realistas
- **Usa** `border-radius` para crear formas orgánicas parecidas a burbujas
- **Experimenta** con degradados o sombras para lograr un mayor realismo

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/18)

## Amplía tus conocimientos de CSS

Al principio, CSS puede parecer complejo, pero comprender estos conceptos básicos proporciona una base sólida para técnicas más avanzadas.

**Tus próximas áreas de aprendizaje de CSS:**
- **Flexbox** - simplifica la alineación y distribución de elementos
- **CSS Grid** - ofrece herramientas potentes para crear diseños complejos
- **Variables CSS** - reducen la repetición y mejoran la facilidad de mantenimiento
- **Diseño adaptable** - garantiza que los sitios funcionen bien en pantallas de distintos tamaños

### Recursos de aprendizaje interactivo

Practica estos conceptos con estos juegos atractivos y prácticos:
- 🐸 [Flexbox Froggy](https://flexboxfroggy.com/) - Domina Flexbox con divertidos desafíos
- 🌱 [Grid Garden](https://codepip.com/games/grid-garden/) - Aprende CSS Grid cultivando zanahorias virtuales
- 🎯 [CSS Battle](https://cssbattle.dev/) - Pon a prueba tus habilidades de CSS con desafíos de programación

### Aprendizaje adicional

Para aprender a fondo los fundamentos de CSS, completa este módulo de Microsoft Learn: [Diseña tu aplicación HTML con CSS](https://learn.microsoft.com/training/modules/build-simple-website/4-css-basics/?WT.mc_id=academic-77807-sagibbon)

### ⚡ **Qué puedes hacer en los próximos 5 minutos**
- [ ] Abre DevTools e inspecciona los estilos CSS de cualquier sitio web con el panel Elements
- [ ] Crea un archivo CSS sencillo y vincúlalo a una página HTML
- [ ] Prueba a cambiar los colores con distintos métodos: hexadecimal, RGB y nombres de colores
- [ ] Practica el modelo de caja añadiendo relleno y margen a un div

### 🎯 **Qué puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y repasa los fundamentos de CSS
- [ ] Aplica fuentes, colores y espaciado a tu página HTML
- [ ] Crea un diseño sencillo con flexbox o grid
- [ ] Experimenta con transiciones CSS para crear efectos suaves
- [ ] Practica el diseño adaptable con consultas de medios

### 📅 **Tu aventura de CSS de una semana**
- [ ] Completa la tarea de estilos del terrario con un toque creativo
- [ ] Domina CSS Grid creando una galería de fotos
- [ ] Aprende animaciones CSS para dar vida a tus diseños
- [ ] Explora preprocesadores de CSS como Sass o Less
- [ ] Estudia principios de diseño y aplícalos a tu CSS
- [ ] Analiza y recrea diseños interesantes que encuentres en línea

### 🌟 **Domina el diseño en un mes**
- [ ] Crea un sistema de diseño completo para un sitio web adaptable
- [ ] Aprende CSS-in-JS o marcos de trabajo de utilidades primero como Tailwind
- [ ] Contribuye a proyectos de código abierto mejorando CSS
- [ ] Domina conceptos avanzados de CSS, como las propiedades personalizadas y el aislamiento de CSS
- [ ] Crea bibliotecas de componentes reutilizables con CSS modular
- [ ] Ayuda a otras personas a aprender CSS y comparte tus conocimientos de diseño

## 🎯 Tu cronograma para dominar CSS

```mermaid
timeline
    title CSS Learning Progression
    
    section Foundation (10 minutes)
        File Connection: Link CSS to HTML
                       : Understand cascade rules
                       : Learn inheritance basics
        
    section Selectors (15 minutes)
        Targeting Elements: Element selectors
                          : Class patterns
                          : ID specificity
                          : Combinators
        
    section Box Model (20 minutes)
        Layout Fundamentals: Margin and padding
                           : Border properties
                           : Content sizing
                           : Box-sizing behavior
        
    section Positioning (25 minutes)
        Element Placement: Static vs relative
                         : Absolute positioning
                         : Z-index layering
                         : Responsive units
        
    section Visual Design (30 minutes)
        Styling Mastery: Colors and opacity
                       : Shadows and effects
                       : Transitions
                       : Transform properties
        
    section Responsive Design (45 minutes)
        Multi-Device Support: Media queries
                            : Flexible layouts
                            : Mobile-first approach
                            : Viewport optimization
        
    section Advanced Techniques (1 week)
        Modern CSS: Flexbox layouts
                  : CSS Grid systems
                  : Custom properties
                  : Animation keyframes
        
    section Professional Skills (1 month)
        CSS Architecture: Component patterns
                        : Maintainable code
                        : Performance optimization
                        : Cross-browser compatibility
```

### 🛠️ Resumen de tu kit de herramientas CSS

Al completar esta lección, ahora tienes:
- **Comprensión de la cascada**: Cómo los estilos se heredan y se sobrescriben entre sí
- **Dominio de los selectores**: Selección precisa mediante elementos, clases e ID
- **Habilidades de posicionamiento**: Colocación estratégica de elementos y superposición de capas
- **Diseño visual**: Creación de efectos de vidrio, sombras y transparencia
- **Técnicas adaptables**: Diseños basados en porcentajes que se adaptan a cualquier pantalla
- **Organización del código**: Estructura CSS limpia y fácil de mantener
- **Prácticas modernas**: Uso de unidades relativas y patrones de diseño accesibles

**Próximos pasos**: Tu terrario ya tiene estructura (HTML) y estilo (CSS). ¡La última lección añadirá interactividad con JavaScript!

## Tarea

[Refactorización de CSS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->