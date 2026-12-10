# Proyecto de extensión para navegador, parte 3: aprende sobre las tareas en segundo plano y el rendimiento

```mermaid
journey
    title Your Performance Optimization Journey
    section Foundation
      Learn browser tools: 3: Student
      Understand profiling: 4: Student
      Identify bottlenecks: 4: Student
    section Extension Features
      Build color system: 4: Student
      Create background tasks: 5: Student
      Update icons dynamically: 5: Student
    section Optimization
      Monitor performance: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

¿Alguna vez te has preguntado por qué algunas extensiones de navegador se sienten rápidas y ágiles, mientras que otras parecen lentas? El secreto está en lo que ocurre entre bastidores. Mientras los usuarios hacen clic en la interfaz de tu extensión, todo un mundo de procesos en segundo plano se encarga silenciosamente de obtener datos, actualizar iconos y administrar los recursos del sistema.

Esta es la última lección de nuestra serie sobre extensiones de navegador, y vamos a hacer que tu rastreador de huella de carbono funcione sin problemas. Añadirás actualizaciones dinámicas del icono y aprenderás a detectar problemas de rendimiento antes de que se conviertan en inconvenientes. Es como poner a punto un auto de carreras: unas pequeñas optimizaciones pueden marcar una gran diferencia en el funcionamiento general.

Al terminar, tendrás una extensión pulida y comprenderás los principios de rendimiento que distinguen las buenas aplicaciones web de las excelentes. Adentrémonos en el mundo de la optimización de navegadores.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/27)

### Introducción

En las lecciones anteriores, creaste un formulario, lo conectaste a una API y abordaste la obtención asíncrona de datos. Tu extensión está tomando forma.

Ahora tenemos que darle los toques finales, como hacer que el icono de la extensión cambie de color según los datos de carbono. Esto me recuerda cómo la NASA tuvo que optimizar todos los sistemas de la nave espacial Apolo. No podían permitirse desperdiciar ciclos de procesamiento ni memoria, porque había vidas que dependían del rendimiento. Aunque nuestra extensión de navegador no es tan crítica, se aplican los mismos principios: un código eficiente crea mejores experiencias para los usuarios.

```mermaid
mindmap
  root((Performance & Background Tasks))
    Browser Performance
      Rendering Pipeline
      Asset Optimization
      DOM Manipulation
      JavaScript Execution
    Profiling Tools
      Developer Tools
      Performance Tab
      Timeline Analysis
      Bottleneck Detection
    Extension Architecture
      Background Scripts
      Content Scripts
      Message Passing
      Icon Management
    Optimization Strategies
      Code Splitting
      Lazy Loading
      Caching
      Resource Compression
    Visual Feedback
      Dynamic Icons
      Color Coding
      Real-time Updates
      User Experience
```

## Conceptos básicos del rendimiento web

Cuando tu código se ejecuta de forma eficiente, la gente puede realmente *sentir* la diferencia. ¿Conoces ese momento en que una página carga al instante o una animación se reproduce con fluidez? Eso es el buen rendimiento en acción.

El rendimiento no se trata solo de velocidad, sino de crear experiencias web que se sientan naturales en lugar de torpes y frustrantes. En los primeros días de la informática, Grace Hopper solía tener un nanosegundo (un trozo de cable de unos treinta centímetros de largo) en su escritorio para mostrar qué distancia recorre la luz en una milmillonésima de segundo. Era su manera de explicar por qué cada microsegundo importa en informática. Exploremos las herramientas de investigación que te ayudan a descubrir qué está ralentizando las cosas.

> «El rendimiento de un sitio web se refiere a dos cosas: la rapidez con la que carga la página y la rapidez con la que se ejecuta el código en ella». -- [Zack Grossbart](https://www.smashingmagazine.com/2012/06/javascript-profiling-chrome-developer-tools/)

Como era de esperar, el tema de cómo hacer que tus sitios web sean extremadamente rápidos en todo tipo de dispositivos, para todo tipo de usuarios y en todo tipo de situaciones es muy amplio. Estos son algunos puntos que debes tener en cuenta al crear un proyecto web estándar o una extensión de navegador.

El primer paso para optimizar tu sitio es entender qué sucede realmente bajo el capó. Por suerte, tu navegador incluye potentes herramientas de investigación.

```mermaid
flowchart LR
    A[HTML] --> B[Parse]
    B --> C[DOM Tree]
    D[CSS] --> E[Parse]
    E --> F[CSSOM]
    G[JavaScript] --> H[Execute]
    
    C --> I[Render Tree]
    F --> I
    H --> I
    
    I --> J[Layout]
    J --> K[Paint]
    K --> L[Composite]
    L --> M[Display]
    
    subgraph "Critical Rendering Path"
        N["1. Parse HTML"]
        O["2. Parse CSS"]
        P["3. Execute JS"]
        Q["4. Build Render Tree"]
        R["5. Layout Elements"]
        S["6. Paint Pixels"]
        T["7. Composite Layers"]
    end
    
    style M fill:#e8f5e8
    style I fill:#fff3e0
    style H fill:#ffebee
```

Para abrir las herramientas para desarrolladores en Edge, haz clic en los tres puntos de la esquina superior derecha y luego ve a Más herramientas > Herramientas para desarrolladores. O usa el atajo de teclado: `Ctrl` + `Shift` + `I` en Windows o `Option` + `Command` + `I` en Mac. Una vez allí, haz clic en la pestaña Rendimiento: aquí es donde investigarás.

**Estas son tus herramientas de investigación del rendimiento:**
- **Abre** las herramientas para desarrolladores (las usarás constantemente como desarrollador!)
- **Ve** a la pestaña Rendimiento: piensa en ella como el monitor de actividad física de tu aplicación web
- **Pulsa** el botón Grabar y observa tu página en acción
- **Analiza** los resultados para detectar qué está ralentizando las cosas

Vamos a probarlo. Abre un sitio web (Microsoft.com funciona bien para esto) y haz clic en el botón «Grabar». Ahora actualiza la página y observa cómo el generador de perfiles registra todo lo que sucede. Cuando detengas la grabación, verás un desglose detallado de cómo el navegador ejecuta los scripts, renderiza y pinta el sitio. Me recuerda cómo el control de misión supervisa todos los sistemas durante el lanzamiento de un cohete: obtienes datos en tiempo real sobre qué sucede exactamente y cuándo.

![Generador de perfiles de Edge](../../../../translated_images/es/profiler.5a4a62479c5df01c.webp)

✅ La [documentación de Microsoft](https://learn.microsoft.com/microsoft-edge/devtools-guide-chromium/performance/?WT.mc_id=academic-77807-sagibbon) tiene muchos más detalles si quieres profundizar

> Consejo profesional: borra la caché del navegador antes de hacer pruebas para ver cómo funciona tu sitio para quienes lo visitan por primera vez; suele ser bastante distinto a las visitas posteriores!

Selecciona elementos de la línea de tiempo del perfil para acercarte a los eventos que ocurren mientras carga la página.

Obtén una instantánea del rendimiento de tu página seleccionando una parte de la línea de tiempo del perfil y consultando el panel de resumen:

![Instantánea del generador de perfiles de Edge](../../../../translated_images/es/snapshot.97750180ebcad737.webp)

Consulta el panel Registro de eventos para ver si algún evento tardó más de 15 ms:

![Registro de eventos de Edge](../../../../translated_images/es/log.804026979f3707e0.webp)

✅ Familiarízate con el generador de perfiles! Abre las herramientas para desarrolladores en este sitio y comprueba si hay cuellos de botella. ¿Qué recurso tarda más en cargar? ¿Cuál carga más rápido?

```mermaid
flowchart TD
    A[Open DevTools] --> B[Navigate to Performance Tab]
    B --> C[Click Record Button]
    C --> D[Perform Actions]
    D --> E[Stop Recording]
    E --> F{Analyze Results}
    
    F --> G[Check Timeline]
    F --> H[Review Network]
    F --> I[Examine Scripts]
    F --> J[Identify Paint Events]
    
    G --> K{Long Tasks?}
    H --> L{Large Assets?}
    I --> M{Render Blocking?}
    J --> N{Expensive Paints?}
    
    K -->|Yes| O[Optimize JavaScript]
    L -->|Yes| P[Compress Assets]
    M -->|Yes| Q[Add Async/Defer]
    N -->|Yes| R[Simplify Styles]
    
    O --> S[Test Again]
    P --> S
    Q --> S
    R --> S
    
    style A fill:#e1f5fe
    style F fill:#fff3e0
    style S fill:#e8f5e8
```

## Qué buscar al analizar el rendimiento

Ejecutar el generador de perfiles es solo el comienzo: la verdadera habilidad está en saber qué te dicen esos coloridos gráficos. No te preocupes, aprenderás a interpretarlos. Los desarrolladores con experiencia saben detectar las señales de advertencia antes de que se conviertan en problemas graves.

Hablemos de los sospechosos habituales: los causantes de problemas de rendimiento que suelen colarse en los proyectos web. Así como Marie Curie tenía que vigilar cuidadosamente los niveles de radiación en su laboratorio, nosotros debemos estar atentos a ciertos patrones que indican que se avecinan problemas. Detectarlos pronto te ahorrará a ti (y a tus usuarios) muchas frustraciones.

**Tamaño de los recursos**: Con los años, los sitios web se han vuelto más «pesados», y gran parte de ese peso adicional proviene de las imágenes. Es como si cada vez metiéramos más cosas en nuestras maletas digitales.

✅ Consulta el [Internet Archive](https://httparchive.org/reports/page-weight) para ver cómo han aumentado los tamaños de las páginas con el tiempo; es muy revelador.

**Así puedes mantener tus recursos optimizados:**
- **Comprime** esas imágenes! Los formatos modernos como WebP pueden reducir drásticamente el tamaño de los archivos
- **Ofrece** el tamaño de imagen adecuado para cada dispositivo; no hace falta enviar imágenes enormes para computadoras a los teléfonos
- **Minimiza** tu CSS y JavaScript: cada byte cuenta
- **Usa** la carga diferida para que las imágenes se descarguen solo cuando los usuarios se desplacen hasta ellas

**Recorridos del DOM**: El navegador tiene que construir su Modelo de Objetos del Documento basándose en el código que escribes, así que para lograr un buen rendimiento de la página conviene mantener al mínimo las etiquetas y usar y aplicar estilos solo a lo que la página necesita. Por ejemplo, se puede optimizar el CSS sobrante asociado a una página; los estilos que solo se necesitan en una página no tienen que incluirse en la hoja de estilos principal.

**Estrategias clave para optimizar el DOM:**
- **Reduce** la cantidad de elementos HTML y niveles de anidamiento
- **Elimina** las reglas CSS sin usar y consolida las hojas de estilos de forma eficiente
- **Organiza** el CSS para cargar solo lo necesario en cada página
- **Estructura** el HTML de manera semántica para que el navegador lo procese mejor

**JavaScript**: Todos los desarrolladores de JavaScript deberían prestar atención a los scripts que bloquean el renderizado y que deben cargarse antes de que el resto del DOM pueda recorrerse y dibujarse en el navegador. Considera usar `defer` con tus scripts integrados (como se hace en el módulo Terrarium).

**Técnicas modernas de optimización de JavaScript:**
- **Usa** el `defer` atributo para cargar los scripts después de analizar el DOM
- **Implementa** la división del código para cargar solo el JavaScript necesario
- **Aplica** la carga diferida a las funciones que no son esenciales
- **Reduce** el uso de bibliotecas y marcos de trabajo pesados cuando sea posible

✅ Prueba algunos sitios en un [sitio web de prueba de velocidad](https://www.webpagetest.org/) para aprender más sobre las comprobaciones habituales que se realizan para determinar el rendimiento de un sitio.

### 🔄 **Punto de control pedagógico**
**Comprensión del rendimiento**: Antes de crear funciones para la extensión, asegúrate de poder:
- ✅ Explicar la ruta crítica de renderizado, desde el HTML hasta los píxeles
- ✅ Identificar los cuellos de botella comunes del rendimiento en las aplicaciones web
- ✅ Usar las herramientas para desarrolladores del navegador para analizar el rendimiento de una página
- ✅ Comprender cómo afectan a la velocidad el tamaño de los recursos y la complejidad del DOM

**Autoevaluación rápida**: ¿Qué ocurre cuando tienes JavaScript que bloquea el renderizado?
*Respuesta: El navegador debe descargar y ejecutar el script antes de poder seguir analizando el HTML y renderizando la página*

**Impacto del rendimiento en el mundo real**:
- **Retraso de 100 ms**: Los usuarios notan la lentitud
- **Retraso de 1 segundo**: Los usuarios empiezan a perder la concentración
- **Más de 3 segundos**: El 40 % de los usuarios abandona la página
- **Redes móviles**: El rendimiento importa aún más

Ahora que ya sabes cómo el navegador renderiza los recursos que le envías, veamos las últimas cosas que debes hacer para completar tu extensión:

### Crea una función para calcular el color

Ahora crearemos una función que convierta datos numéricos en colores significativos. Piensa en ella como un semáforo: verde para la energía limpia y rojo para una alta intensidad de carbono.

Esta función tomará los datos de CO2 de nuestra API y determinará qué color representa mejor el impacto ambiental. Es similar a cómo los científicos usan códigos de color en mapas de calor para visualizar patrones de datos complejos, desde las temperaturas del océano hasta la formación de estrellas. Añadamos esto a `/src/index.js`, justo después de esas `const` variables que configuramos antes:

```mermaid
flowchart LR
    A[CO2 Value] --> B[Find Closest Scale Point]
    B --> C[Get Scale Index]
    C --> D[Map to Color]
    D --> E[Send to Background]
    
    subgraph "Color Scale"
        F["0-150: Green (Clean)"]
        G["150-600: Yellow (Moderate)"]
        H["600-750: Orange (High)"]
        I["750+: Brown (Very High)"]
    end
    
    subgraph "Message Passing"
        J[Content Script]
        K[chrome.runtime.sendMessage]
        L[Background Script]
        M[Icon Update]
    end
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style E fill:#fff3e0
```

```javascript
function calculateColor(value) {
	// Define CO2 intensity scale (grams per kWh)
	const co2Scale = [0, 150, 600, 750, 800];
	// Corresponding colors from green (clean) to dark brown (high carbon)
	const colors = ['#2AA364', '#F5EB4D', '#9E4229', '#381D02', '#381D02'];

	// Find the closest scale value to our input
	const closestNum = co2Scale.sort((a, b) => {
		return Math.abs(a - value) - Math.abs(b - value);
	})[0];
	
	console.log(`${value} is closest to ${closestNum}`);
	
	// Find the index for color mapping
	const num = (element) => element > closestNum;
	const scaleIndex = co2Scale.findIndex(num);

	const closestColor = colors[scaleIndex];
	console.log(scaleIndex, closestColor);

	// Send color update message to background script
	chrome.runtime.sendMessage({ action: 'updateIcon', value: { color: closestColor } });
}
```

**Desglosemos esta ingeniosa función:**
- **Configura** dos matrices: una para los niveles de CO2 y otra para los colores (verde = limpio, marrón = contaminado!)
- **Encuentra** la coincidencia más cercana a nuestro valor real de CO2 mediante una ordenación ingeniosa de matrices
- **Obtiene** el color correspondiente mediante el método findIndex() método
- **Envía** un mensaje al script en segundo plano de Chrome con el color que elegimos
- **Usa** literales de plantilla (esas comillas invertidas) para dar formato a las cadenas de forma más clara
- **Mantiene** todo organizado con declaraciones const

La `chrome.runtime` [API](https://developer.chrome.com/extensions/runtime) es como el sistema nervioso de tu extensión: se encarga de toda la comunicación y las tareas que ocurren entre bastidores:

> «Usa la API chrome.runtime para recuperar la página en segundo plano, devolver detalles sobre el manifiesto y escuchar y responder a eventos del ciclo de vida de la aplicación o la extensión. También puedes usar esta API para convertir rutas relativas de URL en URL completas».

**Por qué la API Chrome Runtime es tan útil:**
- **Permite** que las distintas partes de tu extensión se comuniquen entre sí
- **Gestiona** el trabajo en segundo plano sin congelar la interfaz de usuario
- **Administra** los eventos del ciclo de vida de tu extensión
- **Facilita** enormemente el intercambio de mensajes entre scripts

✅ Si estás desarrollando esta extensión de navegador para Edge, quizá te sorprenda que estés usando una API de Chrome. Las versiones más recientes del navegador Edge funcionan con el motor de navegador Chromium, así que puedes aprovechar estas herramientas.

```mermaid
architecture-beta
    group browser(logos:chrome)[Browser]
    
    service popup(logos:html5)[Popup UI] in browser
    service content(logos:javascript)[Content Script] in browser
    service background(database)[Background Script] in browser
    service api(logos:api)[External API] in browser
    
    popup:R -- L:content
    content:R -- L:background
    background:T -- B:api
    content:T -- B:api
    
    junction junctionCenter in browser
    popup:R -- L:junctionCenter
    junctionCenter:R -- L:background
```

> **Consejo profesional**: Si quieres analizar el rendimiento de una extensión de navegador, abre las herramientas para desarrolladores desde la propia extensión, ya que funciona como una instancia de navegador independiente. Así tendrás acceso a métricas de rendimiento específicas de la extensión.

### Establece un color predeterminado para el icono

Antes de empezar a obtener datos reales, vamos a darle a nuestra extensión un punto de partida. A nadie le gusta quedarse mirando un icono en blanco o que parece estar dañado. Empezaremos con el color verde para que los usuarios sepan que la extensión funciona desde el momento en que la instalan.

En tu `init()` función, configuremos ese color verde predeterminado para el icono:

```javascript
chrome.runtime.sendMessage({
	action: 'updateIcon',
	value: {
		color: 'green',
	},
});
```

**Lo que consigue esta inicialización:**
- **Establece** un color verde neutro como estado predeterminado
- **Proporciona** confirmación visual inmediata cuando se carga la extensión
- **Establece** el patrón de comunicación con el script en segundo plano
- **Garantiza** que los usuarios vean una extensión funcional antes de que se carguen los datos
### Llama a la función, ejecuta la llamada

Ahora conectemos todo para que, cuando lleguen datos nuevos de CO2, el icono se actualice automáticamente con el color adecuado. Es como conectar el último circuito de un dispositivo electrónico: de pronto, todos los componentes individuales funcionan como un solo sistema.

En `displayCarbonUsage()`, reemplaza el `// TODO: calculateColor(carbonIntensity)` comentario con esta línea, justo después de leer los datos de CO2 de la API:

```javascript
// carbonIntensity comes from reading.intensity.forecast
calculateColor(carbonIntensity);
```

**Esta integración consigue lo siguiente:**
- **Conecta** el flujo de datos de la API con el sistema de indicadores visuales
- **Activa** las actualizaciones del icono automáticamente cuando llegan datos nuevos
- **Garantiza** confirmación visual en tiempo real según la intensidad de carbono actual
- **Mantiene** la separación entre la obtención de datos y la lógica de visualización

Y, por último, en `/dist/background.js`, añade el oyente para estas llamadas de acción en segundo plano:

```javascript
// Listen for messages from the content script
chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
	if (msg.action === 'updateIcon') {
		chrome.action.setIcon({ imageData: drawIcon(msg.value) });
	}
});

// Draw dynamic icon using Canvas API
// Borrowed from energy lollipop extension - nice feature!
function drawIcon(value) {
	// Create an offscreen canvas for better performance
	const canvas = new OffscreenCanvas(200, 200);
	const context = canvas.getContext('2d');

	// Draw a colored circle representing carbon intensity
	context.beginPath();
	context.fillStyle = value.color;
	context.arc(100, 100, 50, 0, 2 * Math.PI);
	context.fill();

	// Return the image data for the browser icon
	return context.getImageData(50, 50, 100, 100);
}
```

**Esto es lo que hace este script en segundo plano:**
- **Escucha** los mensajes del script principal (como una recepcionista que atiende llamadas)
- **Procesa** esas solicitudes «updateIcon» para cambiar el icono de la barra de herramientas
- **Crea** iconos sobre la marcha mediante la API Canvas
- **Dibuja** un círculo de color sencillo que muestra la intensidad de carbono actual
- **Actualiza** la barra de herramientas del navegador con el nuevo icono
- **Usa** OffscreenCanvas para ofrecer un rendimiento fluido (sin bloquear la interfaz de usuario)

✅ Aprenderás más sobre la API Canvas en las [lecciones de Space Game](../../6-space-game/2-drawing-to-canvas/README.md).

```mermaid
sequenceDiagram
    participant CS as Content Script
    participant BG as Background Script
    participant Canvas as OffscreenCanvas
    participant Browser as Browser Icon
    
    CS->>BG: sendMessage({action: 'updateIcon', color})
    BG->>Canvas: new OffscreenCanvas(200, 200)
    Canvas->>Canvas: getContext('2d')
    Canvas->>Canvas: beginPath() + fillStyle + arc()
    Canvas->>Canvas: fill() + getImageData()
    Canvas->>BG: Return image data
    BG->>Browser: chrome.action.setIcon(imageData)
    Browser->>Browser: Update toolbar icon
```

### 🔄 **Punto de control pedagógico**
**Comprensión completa de la extensión**: Comprueba que dominas todo el sistema:
- ✅ ¿Cómo funciona el intercambio de mensajes entre los distintos scripts de una extensión?
- ✅ ¿Por qué usamos OffscreenCanvas en vez de Canvas normal para mejorar el rendimiento?
- ✅ ¿Qué función desempeña la API de Chrome Runtime en la arquitectura de extensiones?
- ✅ ¿Cómo asigna el algoritmo de cálculo de colores los datos a la retroalimentación visual?

**Consideraciones de rendimiento**: Tu extensión ahora demuestra:
- **Mensajería eficiente**: Comunicación clara entre contextos de scripts
- **Renderizado optimizado**: OffscreenCanvas evita bloquear la interfaz de usuario
- **Actualizaciones en tiempo real**: Cambios dinámicos del icono basados en datos en vivo
- **Gestión de memoria**: Limpieza y gestión de recursos adecuadas

**Es hora de probar tu extensión:**
- **Compila** todo con `npm run build`
- **Vuelve a cargar** tu extensión en el navegador (no olvides este paso)
- **Abre** tu extensión y observa cómo cambia el color del icono
- **Comprueba** cómo responde a datos reales de carbono cambiando la región a otras áreas postales, como `RG41` o `TF8`

Ahora podrás saber de un vistazo si es buen momento para poner la lavadora o si deberías esperar a que haya energía más limpia. Acabas de crear algo realmente útil y, de paso, has aprendido sobre el rendimiento del navegador.

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Mejora las capacidades de supervisión del rendimiento de la extensión del navegador añadiendo una función que registre y muestre los tiempos de carga de los distintos componentes de la extensión.

**Prompt:** Crea un sistema de supervisión del rendimiento para la extensión del navegador que mida y registre el tiempo que se tarda en obtener datos de CO2 de la API, calcular los colores y actualizar el icono. Añade una función llamada `performanceTracker` que use la API Performance para medir estas operaciones y muestre los resultados en la consola del navegador con marcas de tiempo y métricas de duración.

Obtén más información sobre el [modo agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

Aquí tienes una interesante misión de investigación: elige algunos sitios web de código abierto que lleven años existiendo (por ejemplo, Wikipedia, GitHub o Stack Overflow) y examina su historial de commits. ¿Puedes detectar dónde hicieron mejoras de rendimiento? ¿Qué problemas se repetían?

**Cómo llevar a cabo tu investigación:**
- **Busca** mensajes de commit con palabras como "optimize", "performance" o "faster"
- **Busca** patrones: ¿siguen solucionando los mismos tipos de problemas?
- **Identifica** las causas más comunes de la lentitud de los sitios web
- **Comparte** tus hallazgos: otros desarrolladores aprenden de ejemplos del mundo real

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/28)

## Repaso y estudio autónomo

Considera suscribirte a un [boletín informativo sobre rendimiento](https://perf.email/)

Investiga algunas de las formas en que los navegadores evalúan el rendimiento web consultando las pestañas de rendimiento de sus herramientas web. ¿Encuentras diferencias importantes?

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Abre el Administrador de tareas del navegador (Shift+Esc en Chrome) para ver el uso de recursos de las extensiones
- [ ] Usa la pestaña Performance de DevTools para grabar y analizar el rendimiento de una página web
- [ ] Consulta la página de extensiones del navegador para ver cuáles afectan al tiempo de inicio
- [ ] Prueba a desactivar temporalmente las extensiones para observar las diferencias de rendimiento

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y comprende los conceptos de rendimiento
- [ ] Implementa un script en segundo plano para tu extensión del navegador
- [ ] Aprende a usar browser.alarms para tareas en segundo plano eficientes
- [ ] Practica el envío de mensajes entre scripts de contenido y scripts en segundo plano
- [ ] Mide y optimiza el uso de recursos de tu extensión

### 📅 **Tu recorrido de una semana para mejorar el rendimiento**
- [ ] Completa una extensión de navegador de alto rendimiento con funcionalidad en segundo plano
- [ ] Domina los service workers y la arquitectura moderna de extensiones
- [ ] Implementa estrategias eficientes de sincronización de datos y almacenamiento en caché
- [ ] Aprende técnicas avanzadas de depuración del rendimiento de extensiones
- [ ] Optimiza tu extensión tanto en funcionalidad como en eficiencia de recursos
- [ ] Crea pruebas exhaustivas para escenarios de rendimiento de extensiones

### 🌟 **Tu dominio de la optimización a lo largo de un mes**
- [ ] Crea extensiones de navegador de nivel empresarial con un rendimiento óptimo
- [ ] Aprende sobre Web Workers, Service Workers y el rendimiento web moderno
- [ ] Contribuye a proyectos de código abierto centrados en la optimización del rendimiento
- [ ] Domina los componentes internos del navegador y las técnicas avanzadas de depuración
- [ ] Crea herramientas de supervisión del rendimiento y guías de buenas prácticas
- [ ] Conviértete en experto en rendimiento y ayuda a optimizar aplicaciones web

## 🎯 Cronograma para dominar las extensiones del navegador

```mermaid
timeline
    title Complete Extension Development Progression
    
    section Performance Fundamentals (20 minutes)
        Browser Profiling: DevTools mastery
                         : Timeline analysis
                         : Bottleneck identification
                         : Critical rendering path
        
    section Background Tasks (25 minutes)
        Extension Architecture: Message passing
                              : Background scripts
                              : Runtime API usage
                              : Cross-context communication
        
    section Visual Feedback (30 minutes)
        Dynamic UI: Color calculation algorithms
                  : Canvas API integration
                  : Icon generation
                  : Real-time updates
        
    section Performance Optimization (35 minutes)
        Efficient Code: Async operations
                      : Memory management
                      : Resource cleanup
                      : Performance monitoring
        
    section Production Ready (45 minutes)
        Polish & Testing: Cross-browser compatibility
                        : Error handling
                        : User experience
                        : Performance validation
        
    section Advanced Features (1 week)
        Extension Ecosystem: Chrome Web Store
                           : User feedback
                           : Analytics integration
                           : Update management
        
    section Professional Development (2 weeks)
        Enterprise Extensions: Team collaboration
                             : Code reviews
                             : CI/CD pipelines
                             : Security audits
        
    section Expert Mastery (1 month)
        Platform Expertise: Advanced Chrome APIs
                          : Performance optimization
                          : Architecture patterns
                          : Open source contribution
```

### 🛠️ Tu conjunto completo de herramientas para desarrollar extensiones

Después de completar esta trilogía, ya dominas:
- **Arquitectura del navegador**: Comprensión profunda de cómo se integran las extensiones con los sistemas del navegador
- **Análisis del rendimiento**: Capacidad para identificar y corregir cuellos de botella usando herramientas para desarrolladores
- **Programación asíncrona**: Patrones modernos de JavaScript para operaciones con capacidad de respuesta y no bloqueantes
- **Integración de API**: Obtención de datos externos y gestión de errores
- **Diseño visual**: Actualizaciones dinámicas de la interfaz de usuario y generación de gráficos mediante Canvas
- **Envío de mensajes**: Comunicación entre scripts en arquitecturas de extensiones
- **Experiencia del usuario**: Estados de carga, gestión de errores e interacciones intuitivas
- **Habilidades para producción**: Pruebas, depuración y optimización para implementaciones en el mundo real

**Aplicaciones del mundo real**: Tus habilidades de desarrollo de extensiones se aplican directamente a:
- **Aplicaciones web progresivas**: Arquitectura y patrones de rendimiento similares
- **Aplicaciones de escritorio con Electron**: Aplicaciones multiplataforma que usan tecnologías web
- **Aplicaciones híbridas móviles**: Desarrollo con Cordova/PhoneGap usando API web
- **Aplicaciones web empresariales**: Herramientas complejas de paneles y productividad
- **Extensiones de Chrome DevTools**: Herramientas avanzadas para desarrolladores y depuración
- **Integración de API web**: Cualquier aplicación que se comunique con servicios externos

**Impacto profesional**: Ahora puedes:
- **Crear** extensiones de navegador listas para producción, desde la idea hasta la implementación
- **Optimizar** el rendimiento de aplicaciones web usando herramientas de análisis estándar del sector
- **Diseñar la arquitectura** de sistemas escalables con una separación adecuada de responsabilidades
- **Depurar** operaciones asíncronas complejas y la comunicación entre contextos
- **Contribuir** a proyectos de extensiones de código abierto y estándares de navegadores

**Oportunidades para avanzar**:
- **Desarrollador de Chrome Web Store**: Publica extensiones para millones de usuarios
- **Ingeniero de rendimiento web**: Especialízate en optimización y experiencia del usuario
- **Desarrollador de plataformas de navegador**: Contribuye al desarrollo de motores de navegador
- **Creador de frameworks de extensiones**: Crea herramientas que ayuden a otros desarrolladores
- **Relaciones con desarrolladores**: Comparte conocimientos mediante la enseñanza y la creación de contenido

🌟 **Logro desbloqueado**: ¡Has creado una extensión de navegador completa y funcional que demuestra prácticas profesionales de desarrollo y estándares web modernos!

## Tarea

[Analiza el rendimiento de un sitio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->