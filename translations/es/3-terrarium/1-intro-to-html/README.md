# Proyecto Terrario Parte 1: Introducción a HTML

```mermaid
journey
    title Your HTML Learning Journey
    section Foundation
      Create HTML file: 3: Student
      Add DOCTYPE: 4: Student
      Structure document: 5: Student
    section Content
      Add metadata: 4: Student
      Include images: 5: Student
      Organize layout: 5: Student
    section Semantics
      Use proper tags: 4: Student
      Enhance accessibility: 5: Student
      Build terrarium: 5: Student
```

![Introducción a HTML](../../../../translated_images/es/webdev101-html.4389c2067af68e98.webp)
> Apunte visual de [Tomomi Imura](https://twitter.com/girlie_mac)

HTML, o lenguaje de marcado de hipertexto, es la base de todos los sitios web que has visitado. Piensa en HTML como el esqueleto que da estructura a las páginas web: define dónde va el contenido, cómo se organiza y qué representa cada elemento. Mientras que CSS más adelante «vestirá» tu HTML con colores y diseños, y JavaScript le dará vida con interactividad, HTML proporciona la estructura esencial que hace posible todo lo demás.

En esta lección, crearás la estructura HTML de una interfaz de terrario virtual. Este proyecto práctico te enseñará conceptos fundamentales de HTML mientras creas algo visualmente atractivo. Aprenderás a organizar el contenido con elementos semánticos, trabajar con imágenes y crear los cimientos de una aplicación web interactiva.

Al final de esta lección, tendrás una página HTML funcional que muestra imágenes de plantas en columnas organizadas, lista para aplicar estilos en la próxima lección. No te preocupes si al principio se ve básica: eso es exactamente lo que debe hacer HTML antes de que CSS le dé el acabado visual.

```mermaid
mindmap
  root((HTML Fundamentals))
    Structure
      DOCTYPE Declaration
      HTML Element
      Head Section
      Body Content
    Elements
      Tags & Attributes
      Self-closing Tags
      Nested Elements
      Block vs Inline
    Content
      Text Elements
      Images
      Containers (div)
      Lists
    Semantics
      Meaningful Tags
      Accessibility
      Screen Readers
      SEO Benefits
    Best Practices
      Proper Nesting
      Valid Markup
      Descriptive Alt Text
      Organized Structure
```

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/15)

> 📺 **Mira y aprende**: Echa un vistazo a este útil video de introducción
> 
> [![Video sobre los fundamentos de HTML](https://img.youtube.com/vi/1TvxJKBzhyQ/0.jpg)](https://www.youtube.com/watch?v=1TvxJKBzhyQ)

## Configuración del proyecto

Antes de empezar a escribir código HTML, configuremos un espacio de trabajo adecuado para tu proyecto de terrario. Crear una estructura de archivos organizada desde el principio es un hábito fundamental que te será útil durante todo tu recorrido en el desarrollo web.

### Tarea: Crea la estructura de tu proyecto

Crearás una carpeta específica para tu proyecto de terrario y añadirás tu primer archivo HTML. Aquí tienes dos métodos que puedes utilizar:

**Opción 1: Usar Visual Studio Code**
1. Abre Visual Studio Code
2. Haz clic en «File» → «Open Folder» o usa `Ctrl+K, Ctrl+O` (Windows/Linux) o `Cmd+K, Cmd+O` (Mac)
3. Crea una carpeta nueva llamada `terrarium` y selecciónala
4. En el panel Explorer, haz clic en el icono «New File»
5. Ponle a tu archivo el nombre `index.html`

![El explorador de VS Code muestra cómo crear un archivo nuevo](../../../../translated_images/es/vs-code-index.e2986cf919471eb9.webp)

**Opción 2: Usar comandos de terminal**
```bash
mkdir terrarium
cd terrarium
touch index.html
code index.html
```

**Esto es lo que hacen estos comandos:**
- **Crea** un directorio nuevo llamado `terrarium` para tu proyecto
- **Navega** al directorio del terrario 
- **Crea** un archivo `index.html` vacío
- **Abre** el archivo en Visual Studio Code para editarlo

> En Windows, `touch` no está disponible en PowerShell ni en el Símbolo del sistema. Usa `New-Item index.html` en PowerShell o `type nul > index.html` en el Símbolo del sistema.

> 💡 **Consejo profesional**: El nombre de archivo `index.html` es especial en el desarrollo web. Cuando alguien visita un sitio web, los navegadores buscan automáticamente `index.html` como página predeterminada para mostrar. Esto significa que una URL como `https://mysite.com/projects/` servirá automáticamente el archivo `index.html` de la carpeta `projects` sin necesidad de especificar el nombre del archivo en la URL.

## Comprender la estructura de un documento HTML

Todos los documentos HTML siguen una estructura específica que los navegadores necesitan comprender para mostrarlos correctamente. Piensa en esta estructura como en una carta formal: tiene elementos necesarios en un orden particular que ayudan al destinatario (en este caso, el navegador) a procesar el contenido correctamente.

```mermaid
flowchart TD
    A["<!DOCTYPE html>"] --> B["<html>"]
    B --> C["<head>"]
    C --> D["<title>"]
    C --> E["<meta charset>"]
    C --> F["<meta viewport>"]
    B --> G["<body>"]
    G --> H["<h1> Heading"]
    G --> I["<div> Containers"]
    G --> J["<img> Images"]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#fff3e0
    style G fill:#e8f5e8
```

Empecemos añadiendo los cimientos esenciales que necesita todo documento HTML.

### La declaración DOCTYPE y el elemento raíz

Las dos primeras líneas de cualquier archivo HTML sirven como «introducción» del documento al navegador:

```html
<!DOCTYPE html>
<html></html>
```

**Qué hace este código:**
- **Declara** el tipo de documento como HTML5 mediante `<!DOCTYPE html>`
- **Crea** el elemento raíz `<html>` que contendrá todo el contenido de la página
- **Establece** los estándares web modernos para que los navegadores representen la página correctamente
- **Garantiza** una visualización uniforme en distintos navegadores y dispositivos

> 💡 **Consejo para VS Code**: Pasa el cursor sobre cualquier etiqueta HTML en VS Code para ver información útil de MDN Web Docs, incluidos ejemplos de uso y detalles de compatibilidad con navegadores.

> 📚 **Más información**: La declaración DOCTYPE evita que los navegadores entren en el «modo de peculiaridades», que se usaba para admitir sitios web muy antiguos. El desarrollo web moderno utiliza la sencilla declaración `<!DOCTYPE html>` para garantizar una [representación conforme a los estándares](https://developer.mozilla.org/docs/Web/HTML/Quirks_Mode_and_Standards_Mode).

### 🔄 **Pausa pedagógica**
**Haz una pausa y reflexiona**: Antes de continuar, asegúrate de comprender:
- ✅ Por qué todo documento HTML necesita una declaración DOCTYPE
- ✅ Qué contiene el elemento raíz `<html>`
- ✅ Cómo esta estructura ayuda a los navegadores a representar las páginas correctamente

**Autoevaluación rápida**: ¿Puedes explicar con tus propias palabras qué significa «representación conforme a los estándares»?

## Añadir metadatos esenciales al documento

La sección `<head>` de un documento HTML contiene información crucial que los navegadores y los motores de búsqueda necesitan, pero que los visitantes no ven directamente en la página. Piensa en ella como la información «entre bastidores» que ayuda a que tu página web funcione correctamente y se visualice bien en distintos dispositivos y plataformas.

Estos metadatos indican a los navegadores cómo mostrar la página, qué codificación de caracteres utilizar y cómo manejar distintos tamaños de pantalla; todo ello es esencial para crear páginas web profesionales y accesibles.

### Tarea: Añade el encabezado del documento

Inserta esta sección `<head>` entre las etiquetas `<html>` de apertura y de cierre:

```html
<head>
	<title>Welcome to my Virtual Terrarium</title>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

**Qué hace cada elemento:**
- **Establece** el título de la página que aparece en las pestañas del navegador y en los resultados de búsqueda
- **Especifica** la codificación de caracteres UTF-8 para mostrar correctamente el texto en todo el mundo
- **Garantiza** la compatibilidad con las versiones modernas de Internet Explorer
- **Configura** el diseño adaptable al establecer que el ancho de la ventana gráfica coincida con el del dispositivo
- **Controla** el nivel de zoom inicial para mostrar el contenido en su tamaño natural

> 🤔 **Piénsalo**: ¿Qué ocurriría si establecieras una etiqueta meta de ventana gráfica como esta: `<meta name="viewport" content="width=600">`? ¡Esto obligaría a que la página siempre tuviera 600 píxeles de ancho y rompería el diseño adaptable! Obtén más información sobre la [configuración correcta de la ventana gráfica](https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag).

## Crear el cuerpo del documento

El elemento `<body>` contiene todo el contenido visible de tu página web: todo lo que los usuarios verán y con lo que interactuarán. Mientras que la sección `<head>` proporcionaba instrucciones al navegador, la sección `<body>` contiene el contenido propiamente dicho: texto, imágenes, botones y otros elementos que conforman la interfaz de usuario.

Añadamos la estructura del cuerpo y veamos cómo funcionan juntas las etiquetas HTML para crear contenido significativo.

### Comprender la estructura de las etiquetas HTML

HTML utiliza etiquetas en pares para definir elementos. La mayoría de las etiquetas tienen una etiqueta de apertura como `<p>` y una etiqueta de cierre como `</p>`, con contenido entre ellas: `<p>Hello, world!</p>`. Esto crea un elemento de párrafo que contiene el texto «¡Hola, mundo!».

### Tarea: Añade el elemento body

Actualiza tu archivo HTML para incluir el elemento `<body>`:

```html
<!DOCTYPE html>
<html>
	<head>
		<title>Welcome to my Virtual Terrarium</title>
		<meta charset="utf-8" />
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
	</head>
	<body></body>
</html>
```

**Esto es lo que proporciona esta estructura completa:**
- **Establece** el marco básico de un documento HTML5
- **Incluye** los metadatos esenciales para que el navegador represente la página correctamente
- **Crea** un cuerpo vacío, listo para tu contenido visible
- **Sigue** las prácticas recomendadas modernas de desarrollo web

Ya estás listo para añadir los elementos visibles de tu terrario. Utilizaremos elementos `<div>` como contenedores para organizar distintas secciones de contenido y elementos `<img>` para mostrar las imágenes de las plantas.

### Trabajar con imágenes y contenedores de diseño

Las imágenes son especiales en HTML porque utilizan etiquetas «autocerradas». A diferencia de elementos como `<p></p>`, que rodean el contenido, la etiqueta `<img>` contiene toda la información que necesita dentro de la propia etiqueta, mediante atributos como `src` para la ruta del archivo de imagen y `alt` para la accesibilidad.

Antes de añadir imágenes a tu HTML, tendrás que organizar correctamente los archivos del proyecto creando una carpeta de imágenes y añadiendo los gráficos de las plantas.

**Primero, prepara tus imágenes:**
1. Crea una carpeta llamada `images` dentro de la carpeta de tu proyecto de terrario
2. Descarga las imágenes de las plantas desde la [carpeta de soluciones](../../../../3-terrarium/solution/images) (14 imágenes de plantas en total)
3. Copia todas las imágenes de las plantas en tu nueva carpeta `images`

### Tarea: Crea el diseño para mostrar las plantas

Ahora añade las imágenes de las plantas organizadas en dos columnas entre tus etiquetas `<body></body>`:

```html
<div id="page">
	<div id="left-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant1" src="./images/plant1.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant2" src="./images/plant2.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant3" src="./images/plant3.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant4" src="./images/plant4.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant5" src="./images/plant5.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant6" src="./images/plant6.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant7" src="./images/plant7.png" />
		</div>
	</div>
	<div id="right-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant8" src="./images/plant8.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant9" src="./images/plant9.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant10" src="./images/plant10.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant11" src="./images/plant11.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant12" src="./images/plant12.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant13" src="./images/plant13.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant14" src="./images/plant14.png" />
		</div>
	</div>
</div>
```

**Paso a paso, esto es lo que ocurre en este código:**
- **Crea** un contenedor principal de página con `id="page"` para incluir todo el contenido
- **Establece** dos contenedores de columna: `left-container` y `right-container`
- **Organiza** 7 plantas en la columna izquierda y 7 plantas en la derecha
- **Envuelve** cada imagen de planta en un div `plant-holder` para posicionarla individualmente
- **Aplica** nombres de clase coherentes para dar estilo con CSS en la próxima lección
- **Asigna** identificadores únicos a cada imagen de planta para interactuar con ellas mediante JavaScript más adelante
- **Incluye** las rutas de archivo correctas que apuntan a la carpeta de imágenes

> 🤔 **Ten en cuenta**: Observa que todas las imágenes tienen actualmente el mismo texto alternativo, «plant». Esto no es ideal para la accesibilidad. Los usuarios de lectores de pantalla oirían «plant» repetido 14 veces sin saber qué planta específica muestra cada imagen. ¿Se te ocurre un texto alternativo mejor y más descriptivo para cada imagen?

> 📝 **Tipos de elementos HTML**: Los elementos `<div>` son de «nivel de bloque» y ocupan todo el ancho, mientras que los elementos `<span>` son «en línea» y solo ocupan el ancho necesario. ¿Qué crees que ocurriría si cambiaras todas estas etiquetas `<div>` por etiquetas `<span>`?

### 🔄 **Pausa pedagógica**
**Comprender la estructura**: Tómate un momento para revisar la estructura de tu HTML:
- ✅ ¿Puedes identificar los contenedores principales de tu diseño?
- ✅ ¿Entiendes por qué cada imagen tiene un identificador único?
- ✅ ¿Cómo describirías la función de los divs `plant-holder`?

**Inspección visual**: Abre tu archivo HTML en un navegador. Deberías ver:
- Una lista básica de imágenes de plantas
- Imágenes organizadas en dos columnas
- Un diseño sencillo, sin estilos

**Recuerda**: ¡Este aspecto sencillo es exactamente cómo debe verse HTML antes de aplicarle estilos CSS!

Con este marcado añadido, las plantas aparecerán en pantalla, aunque todavía no tendrán un aspecto pulido: ¡para eso sirve CSS en la próxima lección! Por ahora, tienes una base sólida de HTML que organiza correctamente tu contenido y sigue las prácticas recomendadas de accesibilidad.

## Usar HTML semántico para la accesibilidad

HTML semántico significa elegir elementos HTML según su significado y propósito, no solo por su apariencia. Cuando utilizas marcado semántico, comunicas la estructura y el significado de tu contenido a los navegadores, los motores de búsqueda y las tecnologías de asistencia, como los lectores de pantalla.

```mermaid
flowchart TD
    A[Need to add content?] --> B{What type?}
    B -->|Main heading| C["<h1>"]
    B -->|Subheading| D["<h2>, <h3>, etc."]
    B -->|Paragraph| E["<p>"]
    B -->|List| F["<ul>, <ol>"]
    B -->|Navigation| G["<nav>"]
    B -->|Article| H["<article>"]
    B -->|Section| I["<section>"]
    B -->|Generic container| J["<div>"]
    
    C --> K[Screen readers announce as main title]
    D --> L[Creates proper heading hierarchy]
    E --> M[Provides proper text spacing]
    F --> N[Enables list navigation shortcuts]
    G --> O[Identifies navigation landmarks]
    H --> P[Marks standalone content]
    I --> Q[Groups related content]
    J --> R[Use only when no semantic tag fits]
    
    style C fill:#4caf50
    style D fill:#4caf50
    style E fill:#4caf50
    style F fill:#4caf50
    style G fill:#2196f3
    style H fill:#2196f3
    style I fill:#2196f3
    style J fill:#ff9800
```

Este enfoque hace que tus sitios web sean más accesibles para las personas con discapacidad y ayuda a los motores de búsqueda a comprender mejor tu contenido. Es un principio fundamental del desarrollo web moderno que crea mejores experiencias para todos.

### Añadir un título de página semántico

Añadamos un encabezado adecuado a la página de tu terrario. Inserta esta línea justo después de la etiqueta `<body>` de apertura:

```html
<h1>My Terrarium</h1>
```

**Por qué es importante el marcado semántico:**
- **Ayuda** a los lectores de pantalla a navegar y comprender la estructura de la página
- **Mejora** la optimización para motores de búsqueda (SEO) al aclarar la jerarquía del contenido
- **Mejora** la accesibilidad para usuarios con discapacidades visuales o diferencias cognitivas
- **Crea** mejores experiencias de usuario en todos los dispositivos y plataformas
- **Sigue** los estándares web y las prácticas recomendadas para el desarrollo profesional

**Ejemplos de opciones semánticas y no semánticas:**

| Propósito | ✅ Opción semántica | ❌ Opción no semántica |
|---------|-------------------|------------------------|
| Encabezado principal | `<h1>Title</h1>` | `<div class="big-text">Title</div>` |
| Navegación | `<nav><ul><li></li></ul></nav>` | `<div class="menu"><div></div></div>` |
| Botón | `<button>Click me</button>` | `<span onclick="...">Click me</span>` |
| Contenido del artículo | `<article><p></p></article>` | `<div class="content"><div></div></div>` |

> 🎥 **Míralo en acción**: Mira [cómo interactúan los lectores de pantalla con las páginas web](https://www.youtube.com/watch?v=OUDV1gqs9GA) para entender por qué el marcado semántico es crucial para la accesibilidad. Observa cómo una estructura HTML adecuada ayuda a los usuarios a navegar de forma eficiente.

## Crear el contenedor del terrario

Ahora añadamos la estructura HTML del terrario propiamente dicho: el recipiente de vidrio donde se colocarán las plantas. Esta sección demuestra un concepto importante: HTML proporciona la estructura, pero sin estilos CSS, estos elementos todavía no serán visibles.

El marcado del terrario utiliza nombres de clase descriptivos que harán que aplicar estilos CSS resulte intuitivo y fácil de mantener en la próxima lección.

### Tarea: Añade la estructura del terrario

Inserta este marcado encima de la última etiqueta `</div>` (antes de la etiqueta de cierre del contenedor de la página):

```html
<div id="terrarium">
	<div class="jar-top"></div>
	<div class="jar-walls">
		<div class="jar-glossy-long"></div>
		<div class="jar-glossy-short"></div>
	</div>
	<div class="dirt"></div>
	<div class="jar-bottom"></div>
</div>
```

**Comprender esta estructura de terrario:**
- **Crea** un contenedor principal de terrario con un ID único para aplicar estilos
- **Define** elementos separados para cada componente visual (parte superior, paredes, tierra, base)
- **Incluye** elementos anidados para los efectos de reflejo del vidrio (elementos brillantes)
- **Usa** nombres de clase descriptivos que indican claramente el propósito de cada elemento
- **Prepara** la estructura para aplicar estilos CSS que crearán la apariencia de un terrario de vidrio

> 🤔 **¿Notas algo?**: Aunque agregaste este marcado, ¡no ves nada nuevo en la página! Esto ilustra perfectamente cómo HTML proporciona estructura, mientras que CSS proporciona apariencia. Estos elementos `<div>` existen, pero aún no tienen estilos visuales; ¡eso llegará en la próxima lección!

```mermaid
flowchart TD
    A[HTML Document] --> B[Document Head]
    A --> C[Document Body]
    B --> D[Title Element]
    B --> E[Meta Charset]
    B --> F[Meta Viewport]
    C --> G[Main Heading]
    C --> H[Page Container]
    H --> I[Left Container with 7 plants]
    H --> J[Right Container with 7 plants]
    H --> K[Terrarium Structure]
    
    style A fill:#e1f5fe
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style H fill:#f3e5f5
```

### 🔄 **Pausa de reflexión pedagógica**
**Dominio de la estructura HTML**: Antes de continuar, asegúrate de poder:
- ✅ Explicar la diferencia entre la estructura HTML y la apariencia visual
- ✅ Identificar elementos HTML semánticos y no semánticos
- ✅ Describir cómo un marcado correcto beneficia la accesibilidad
- ✅ Reconocer la estructura completa del árbol del documento

**Pon a prueba lo que sabes**: Intenta abrir tu archivo HTML en un navegador con JavaScript desactivado y CSS eliminado. ¡Así podrás ver la estructura semántica pura que creaste!

---

## Desafío de GitHub Copilot Agent

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea una estructura HTML semántica para una sección de guía sobre el cuidado de plantas que se pueda agregar al proyecto del terrario.

**Instrucción:** Crea una sección HTML semántica que incluya un encabezado principal «Guía para el cuidado de las plantas», tres subsecciones con los encabezados «Riego», «Requisitos de luz» y «Cuidado del suelo», cada una con un párrafo de información sobre el cuidado de las plantas. Usa etiquetas HTML semánticas adecuadas como `<section>`, `<h2>`, `<h3>` y `<p>` para estructurar el contenido correctamente.

Obtén más información sobre [el modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## Desafío: Explora la historia de HTML

**Aprende sobre la evolución de la web**

HTML ha evolucionado considerablemente desde que Tim Berners-Lee creó el primer navegador web en el CERN en 1990. Algunas etiquetas antiguas, como `<marquee>`, ahora están obsoletas porque no funcionan bien con los estándares modernos de accesibilidad ni con los principios del diseño adaptable.

**Prueba este experimento:**
1. Envuelve temporalmente tu título `<h1>` en una etiqueta `<marquee>`: `<marquee><h1>My Terrarium</h1></marquee>`
2. Abre tu página en un navegador y observa el efecto de desplazamiento
3. Piensa por qué esta etiqueta quedó obsoleta (pista: piensa en la experiencia del usuario y la accesibilidad)
4. Quita la etiqueta `<marquee>` y vuelve al marcado semántico

**Preguntas para reflexionar:**
- ¿Cómo podría afectar un título desplazable a las personas con discapacidad visual o sensibilidad al movimiento?
- ¿Qué técnicas modernas de CSS podrían lograr efectos visuales similares de forma más accesible?
- ¿Por qué es importante usar los estándares web actuales en lugar de elementos obsoletos?

Explora más sobre [los elementos HTML obsoletos y en desuso](https://developer.mozilla.org/docs/Web/HTML/Element#Obsolete_and_deprecated_elements) para comprender cómo evolucionan los estándares web con el fin de mejorar la experiencia del usuario.


## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/16)

## Repaso y estudio autodidacta

**Profundiza tus conocimientos de HTML**

HTML ha sido la base de la web durante más de 30 años y ha evolucionado de un sencillo lenguaje de marcado de documentos a una plataforma sofisticada para crear aplicaciones interactivas. Comprender esta evolución te ayuda a valorar los estándares web modernos y a tomar mejores decisiones de desarrollo.

**Rutas de aprendizaje recomendadas:**

1. **Historia y evolución de HTML**
   - Investiga la cronología desde HTML 1.0 hasta HTML5
   - Explora por qué algunas etiquetas quedaron obsoletas (accesibilidad, compatibilidad con dispositivos móviles, facilidad de mantenimiento)
   - Investiga las funciones y propuestas emergentes de HTML

2. **Profundización en HTML semántico**
   - Estudia la lista completa de [elementos semánticos de HTML5](https://developer.mozilla.org/docs/Web/HTML/Element)
   - Practica cómo identificar cuándo usar `<article>`, `<section>`, `<aside>` y `<main>`
   - Aprende sobre los atributos ARIA para mejorar la accesibilidad

3. **Desarrollo web moderno**
   - Explora [cómo crear sitios web adaptables](https://learn.microsoft.com/training/modules/build-simple-website/?WT.mc_id=academic-77807-sagibbon) en Microsoft Learn
   - Comprende cómo se integra HTML con CSS y JavaScript
   - Aprende sobre el rendimiento web y las prácticas recomendadas de SEO

**Preguntas para reflexionar:**
- ¿Qué etiquetas HTML obsoletas descubriste y por qué se eliminaron?
- ¿Qué nuevas funciones HTML se están proponiendo para futuras versiones?
- ¿Cómo contribuye el HTML semántico a la accesibilidad web y al SEO?

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Abre las herramientas para desarrolladores (F12) e inspecciona la estructura HTML de tu sitio web favorito
- [ ] Crea un archivo HTML sencillo con etiquetas básicas: `<h1>`, `<p>` y `<img>`
- [ ] Valida tu HTML en línea con el validador HTML del W3C
- [ ] Prueba a agregar un comentario a tu HTML usando `<!-- comment -->`

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y repasa los conceptos de HTML semántico
- [ ] Crea una página web sencilla sobre ti con una estructura HTML adecuada
- [ ] Experimenta con distintos niveles de encabezado y etiquetas de formato de texto
- [ ] Agrega imágenes y enlaces para practicar la integración de contenido multimedia
- [ ] Investiga las funciones de HTML5 que aún no has probado

### 📅 **Tu recorrido de una semana por HTML**
- [ ] Completa la tarea del proyecto del terrario con marcado semántico
- [ ] Crea una página web accesible usando etiquetas y roles ARIA
- [ ] Practica la creación de formularios con varios tipos de entrada
- [ ] Explora API de HTML5 como localStorage o la geolocalización
- [ ] Estudia patrones HTML adaptables y diseño con prioridad para móviles
- [ ] Revisa el código HTML de otros desarrolladores para conocer las prácticas recomendadas

### 🌟 **Tu base web para todo un mes**
- [ ] Crea un sitio web de portafolio que muestre tu dominio de HTML
- [ ] Aprende a usar plantillas HTML con un framework como Handlebars
- [ ] Contribuye a proyectos de código abierto mejorando la documentación HTML
- [ ] Domina conceptos avanzados de HTML, como los elementos personalizados
- [ ] Integra HTML con frameworks CSS y bibliotecas de JavaScript
- [ ] Ayuda a otras personas a aprender los fundamentos de HTML

## 🎯 Tu cronograma para dominar HTML

```mermaid
timeline
    title HTML Learning Progression
    
    section Foundation (5 minutes)
        Document Structure: DOCTYPE declaration
                         : HTML root element
                         : Head vs Body understanding
        
    section Metadata (10 minutes)
        Essential Meta Tags: Character encoding
                           : Viewport configuration
                           : Browser compatibility
        
    section Content Creation (15 minutes)
        Image Integration: Proper file paths
                         : Alt text importance
                         : Self-closing tags
        
    section Layout Organization (20 minutes)
        Container Strategy: Div elements for structure
                          : Class and ID naming
                          : Nested element hierarchy
        
    section Semantic Mastery (30 minutes)
        Meaningful Markup: Heading hierarchy
                         : Screen reader navigation
                         : Accessibility best practices
        
    section Advanced Concepts (1 hour)
        HTML5 Features: Modern semantic elements
                      : ARIA attributes
                      : Performance considerations
        
    section Professional Skills (1 week)
        Code Organization: File structure patterns
                         : Maintainable markup
                         : Team collaboration
        
    section Expert Level (1 month)
        Modern Web Standards: Progressive enhancement
                            : Cross-browser compatibility
                            : HTML specification updates
```

### 🛠️ Resumen de tus herramientas de HTML

Al completar esta lección, ahora cuentas con:
- **Estructura del documento**: Una base completa de HTML5 con DOCTYPE correcto
- **Marcado semántico**: Etiquetas con significado que mejoran la accesibilidad y el SEO
- **Integración de imágenes**: Organización correcta de archivos y buenas prácticas para el texto alternativo
- **Contenedores de diseño**: Uso estratégico de divs con nombres de clase descriptivos
- **Conciencia sobre accesibilidad**: Comprensión de la navegación con lectores de pantalla
- **Estándares modernos**: Prácticas actuales de HTML5 y conocimiento de las etiquetas obsoletas
- **Base del proyecto**: Una base sólida para aplicar estilos CSS y agregar interactividad con JavaScript

**Próximos pasos**: ¡Tu estructura HTML está lista para aplicar estilos CSS! La base semántica que creaste hará que la próxima lección sea mucho más fácil de entender.


## Tarea

[Practica HTML: crea una maqueta de blog](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->