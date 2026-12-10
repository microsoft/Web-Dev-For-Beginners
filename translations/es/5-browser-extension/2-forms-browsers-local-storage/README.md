# Proyecto de extensión para navegador, parte 2: llamar a una API, usar almacenamiento local

```mermaid
journey
    title Your API Integration & Storage Journey
    section Foundation
      Setup DOM references: 3: Student
      Add event listeners: 4: Student
      Handle form submission: 4: Student
    section Data Management
      Implement local storage: 4: Student
      Build API calls: 5: Student
      Handle async operations: 5: Student
    section User Experience
      Add error handling: 5: Student
      Create loading states: 4: Student
      Polish interactions: 5: Student
```

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/25)

## Introducción

¿Recuerdas esa extensión para navegador que empezaste a crear? Ahora mismo tienes un formulario atractivo, pero es esencialmente estático. Hoy le daremos vida conectándolo con datos reales y haciendo que recuerde información.

Piensa en los ordenadores de control de la misión Apolo: no se limitaban a mostrar información fija. Se comunicaban constantemente con las naves espaciales, se actualizaban con datos de telemetría y recordaban parámetros críticos de la misión. Ese es el tipo de comportamiento dinámico que crearemos hoy. Tu extensión se conectará a Internet, obtendrá datos medioambientales reales y recordará tus ajustes para la próxima vez.

La integración de API puede parecer compleja, pero en realidad solo consiste en enseñar a tu código a comunicarse con otros servicios. Tanto si obtienes datos meteorológicos, publicaciones de redes sociales o información sobre la huella de carbono, como haremos hoy, todo consiste en establecer estas conexiones digitales. También exploraremos cómo los navegadores pueden conservar información, de forma similar a cómo las bibliotecas han usado catálogos de fichas para recordar dónde van los libros.

Al final de esta lección, tendrás una extensión para navegador que obtiene datos reales, almacena las preferencias del usuario y ofrece una experiencia fluida. ¡Empecemos!

```mermaid
mindmap
  root((Dynamic Extensions))
    DOM Manipulation
      Element Selection
      Event Handling
      State Management
      UI Updates
    Local Storage
      Data Persistence
      Key-Value Pairs
      Session Management
      User Preferences
    API Integration
      HTTP Requests
      URL Building
      Data Parsing
      Error Handling
    Async Programming
      Promises
      Async/Await
      Error Catching
      Non-blocking Code
    User Experience
      Loading States
      Error Messages
      Smooth Transitions
      Data Validation
```

✅ Sigue los segmentos numerados en los archivos correspondientes para saber dónde colocar tu código

## Configura los elementos que manipularás en la extensión

Antes de que tu JavaScript pueda manipular la interfaz, necesita referencias a elementos HTML específicos. Piensa en ello como un telescopio que debe apuntar a estrellas concretas: antes de que Galileo pudiera estudiar las lunas de Júpiter, tuvo que localizar y enfocar el propio Júpiter.

En tu archivo `index.js`, crearemos variables `const` que capturen referencias a cada elemento importante del formulario. Es parecido a cómo los científicos etiquetan sus equipos: en vez de buscar por todo el laboratorio cada vez, pueden acceder directamente a lo que necesitan.

```mermaid
flowchart LR
    A[JavaScript Code] --> B[document.querySelector]
    B --> C[CSS Selectors]
    C --> D[HTML Elements]
    
    D --> E[".form-data"]
    D --> F[".region-name"]
    D --> H[".loading"]
    D --> I[".errors"]
    D --> J[".result-container"]
    
    E --> K[Form Element]
    F --> L[Input Field]
    H --> N[UI Element]
    I --> O[UI Element]
    J --> P[UI Element]
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style K fill:#fff3e0
    style L fill:#fff3e0
```

```javascript
// form fields
const form = document.querySelector('.form-data');
const region = document.querySelector('.region-name');

// results
const errors = document.querySelector('.errors');
const loading = document.querySelector('.loading');
const results = document.querySelector('.result-container');
const usage = document.querySelector('.carbon-usage');
const fossilfuel = document.querySelector('.fossil-fuel');
const myregion = document.querySelector('.my-region');
const clearBtn = document.querySelector('.clear-btn');
```

**Esto es lo que hace este código:**
- **Captura** elementos del formulario mediante `document.querySelector()` con selectores de clase CSS
- **Crea** una referencia al campo de entrada de la zona del código postal
- **Establece** conexiones con los elementos que muestran los resultados de los datos sobre el uso de carbono
- **Configura** el acceso a elementos de la interfaz, como los indicadores de carga y los mensajes de error
- **Almacena** la referencia de cada elemento en una variable `const` para reutilizarla fácilmente en todo el código

## Añade detectores de eventos

Ahora haremos que tu extensión responda a las acciones del usuario. Los detectores de eventos son la forma en que tu código supervisa las interacciones del usuario. Piensa en ellos como los operadores de las primeras centrales telefónicas: escuchaban las llamadas entrantes y conectaban los circuitos adecuados cuando alguien quería establecer una comunicación.

```mermaid
sequenceDiagram
    participant User
    participant Form
    participant JavaScript
    participant API
    participant Storage
    
    User->>Form: Fills out postcode area
    User->>Form: Clicks submit
    Form->>JavaScript: Triggers submit event
    JavaScript->>JavaScript: handleSubmit(e)
    JavaScript->>Storage: Save user preferences
    JavaScript->>API: Fetch carbon data
    API->>JavaScript: Returns data
    JavaScript->>Form: Update UI with results
    
    User->>Form: Clicks clear button
    Form->>JavaScript: Triggers click event
    JavaScript->>Storage: Clear saved data
    JavaScript->>Form: Reset to initial state
```

```javascript
form.addEventListener('submit', (e) => handleSubmit(e));
clearBtn.addEventListener('click', (e) => reset(e));
init();
```

**Cómo entender estos conceptos:**
- **Asocia** un detector de envío al formulario que se activa cuando los usuarios pulsan Intro o hacen clic en el botón de envío
- **Conecta** un detector de clics al botón de borrar para restablecer el formulario
- **Pasa** el objeto de evento `(e)` a las funciones controladoras para tener más control
- **Llama** a la función `init()` inmediatamente para configurar el estado inicial de tu extensión

✅ Observa la sintaxis abreviada de las funciones flecha que se usa aquí. Este enfoque moderno de JavaScript es más limpio que las expresiones de función tradicionales, ¡pero ambos funcionan igual de bien!

### 🔄 **Pausa de reflexión pedagógica**
**Comprensión del manejo de eventos**: Antes de pasar a la inicialización, asegúrate de poder:
- ✅ Explicar cómo `addEventListener` conecta las acciones del usuario con las funciones de JavaScript
- ✅ Entender por qué pasamos el objeto de evento `(e)` a las funciones controladoras
- ✅ Reconocer la diferencia entre los eventos `submit` y `click`
- ✅ Describir cuándo se ejecuta la función `init()` y por qué

**Prueba rápida**: ¿Qué pasaría si olvidaras `e.preventDefault()` al enviar un formulario?
*Respuesta: La página se volvería a cargar, se perdería todo el estado de JavaScript y se interrumpiría la experiencia del usuario*

## Crea las funciones de inicialización y restablecimiento

Creemos la lógica de inicialización de tu extensión. La función `init()` es como el sistema de navegación de un barco que comprueba sus instrumentos: determina el estado actual y ajusta la interfaz según corresponda. Comprueba si alguien ya ha usado tu extensión y carga sus ajustes anteriores.

La función `reset()` ofrece a los usuarios un nuevo comienzo, de forma similar a cómo los científicos reinician sus instrumentos entre experimentos para garantizar que los datos estén limpios.

```javascript
function init() {
	// Check if the user has already saved a postcode area
	const storedRegion = localStorage.getItem('regionName');

	// Set extension icon to generic green (placeholder for future lesson)
	// TODO: Implement icon update in next lesson

	if (storedRegion === null) {
		// First-time user: show the setup form
		form.style.display = 'block';
		results.style.display = 'none';
		loading.style.display = 'none';
		clearBtn.style.display = 'none';
		errors.textContent = '';
	} else {
		// Returning user: load their saved data automatically
		displayCarbonUsage(storedRegion);
		results.style.display = 'none';
		form.style.display = 'none';
		clearBtn.style.display = 'block';
	}
}

function reset(e) {
	e.preventDefault();
	// Clear stored region to allow user to choose a new location
	localStorage.removeItem('regionName');
	// Restart the initialization process
	init();
}
```

**Desglose de lo que ocurre aquí:**
- **Recupera** la zona del código postal almacenada en el almacenamiento local del navegador
- **Comprueba** si se trata de un usuario nuevo (todavía no hay nada almacenado) o de un usuario que vuelve
- **Muestra** el formulario de configuración a los usuarios nuevos y oculta los demás elementos de la interfaz
- **Carga** automáticamente los datos guardados de los usuarios que vuelven y muestra la opción de restablecimiento
- **Gestiona** el estado de la interfaz de usuario según los datos disponibles

**Conceptos clave sobre el almacenamiento local:**
- **Conserva** los datos entre sesiones del navegador (a diferencia del almacenamiento de sesión)
- **Almacena** los datos como pares clave-valor mediante `getItem()` y `setItem()`
- **Devuelve** `null` cuando no hay datos para una clave determinada
- **Ofrece** una forma sencilla de recordar las preferencias y los ajustes del usuario

> 💡 **Cómo entender el almacenamiento del navegador**: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) es como darle a tu extensión una memoria persistente. Piensa en cómo la antigua Biblioteca de Alejandría almacenaba rollos: la información seguía disponible incluso cuando los eruditos se marchaban y regresaban.
>
> **Características clave:**
> - **Conserva** los datos incluso después de cerrar el navegador
> - **Sobrevive** a los reinicios del ordenador y a los cierres inesperados del navegador
> - **Ofrece** un espacio de almacenamiento considerable para las preferencias del usuario
> - **Permite** el acceso instantáneo sin demoras de red

> **Nota importante**: La extensión de tu navegador tiene su propio almacenamiento local aislado, separado del de las páginas web normales. Esto aporta seguridad y evita conflictos con otros sitios web.

Puedes ver los datos almacenados abriendo las herramientas para desarrolladores del navegador (F12), yendo a la pestaña **Application** y desplegando la sección **Local Storage**.

```mermaid
stateDiagram-v2
    [*] --> CheckStorage: Extension starts
    CheckStorage --> FirstTime: No stored data
    CheckStorage --> Returning: Data found
    
    FirstTime --> ShowForm: Display setup form
    ShowForm --> UserInput: User enters data
    UserInput --> SaveData: Store in localStorage
    SaveData --> FetchAPI: Get carbon data
    
    Returning --> LoadData: Read from localStorage
    LoadData --> FetchAPI: Get carbon data
    
    FetchAPI --> ShowResults: Display data
    ShowResults --> UserAction: User interacts
    
    UserAction --> Reset: Clear button clicked
    UserAction --> ShowResults: View data
    
    Reset --> ClearStorage: Remove saved data
    ClearStorage --> FirstTime: Back to setup
```

Después de enviar `SW1A`, la sección **Local Storage** muestra una entrada para tu extensión:

| Clave | Valor |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **Consideración de seguridad**: Una zona de código postal no es secreta, por lo que LocalStorage es un lugar adecuado para guardarla. Sin embargo, muchas API necesitan una clave de API, y cualquier JavaScript que se ejecute en la página puede leer LocalStorage. Las aplicaciones reales guardan las claves y otras credenciales en un almacenamiento seguro del lado del servidor.

## Gestiona el envío del formulario

Ahora gestionaremos lo que ocurre cuando alguien envía tu formulario. De forma predeterminada, los navegadores vuelven a cargar la página cuando se envían formularios, pero interceptaremos este comportamiento para crear una experiencia más fluida.

Este enfoque refleja cómo el control de misión gestiona las comunicaciones con las naves espaciales: en lugar de reiniciar todo el sistema con cada transmisión, mantiene el funcionamiento continuo mientras procesa información nueva.

Crea una función que capture el evento de envío del formulario y extraiga la entrada del usuario:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**En el código anterior:**
- **Evita** el comportamiento predeterminado de envío del formulario, que actualizaría la página
- **Limpia** el valor del campo de la zona del código postal: `trim()` elimina los espacios adicionales y `toUpperCase()` convierte las letras a mayúsculas
- **Pasa** los datos del formulario a la función `setUpUser()` para procesarlos
- **Mantiene** el comportamiento de una aplicación de página única al evitar que se vuelva a cargar la página

✅ Recuerda que los campos de tu formulario HTML incluyen el atributo `required`, por lo que el navegador comprueba automáticamente que los usuarios introduzcan una zona de código postal antes de que se ejecute esta función.

## Configura las preferencias del usuario

La función `setUpUser` se encarga de guardar la zona del código postal del usuario e iniciar la primera llamada a la API. Esto crea una transición fluida desde la configuración hasta la visualización de los resultados.

```javascript
function setUpUser(regionName) {
	// Save the postcode area for future sessions
	localStorage.setItem('regionName', regionName);
	
	// Update UI to show loading state
	loading.style.display = 'block';
	errors.textContent = '';
	clearBtn.style.display = 'block';
	
	// Fetch carbon usage data for that area
	displayCarbonUsage(regionName);
}
```

**Paso a paso, esto es lo que ocurre:**
- **Guarda** la zona del código postal en el almacenamiento local para usarla en el futuro
- **Muestra** un indicador de carga para informar a los usuarios de que se están obteniendo los datos
- **Borra** los mensajes de error anteriores de la pantalla
- **Muestra** el botón de borrar para que los usuarios puedan restablecer sus ajustes más adelante
- **Inicia** la llamada a la API para obtener datos reales sobre el uso de carbono

Esta función crea una experiencia de usuario fluida al gestionar tanto la persistencia de los datos como las actualizaciones de la interfaz en una sola acción coordinada.

## Muestra los datos sobre el uso de carbono

Ahora conectaremos tu extensión a fuentes de datos externas mediante API. Esto transforma tu extensión de una herramienta independiente en algo que puede acceder a información en tiempo real de todo Internet.

**Cómo entender las API**

Las [API](https://developer.mozilla.org/en-US/docs/Glossary/API) permiten que distintas aplicaciones se comuniquen entre sí. Piensa en ellas como el sistema de telégrafo que conectaba ciudades lejanas en el siglo XIX: los operadores enviaban solicitudes a estaciones distantes y recibían respuestas con la información solicitada. Cada vez que consultas las redes sociales, haces una pregunta a un asistente de voz o utilizas una aplicación de reparto, las API facilitan estos intercambios de datos.

```mermaid
flowchart TD
    A[Your Extension] --> B[HTTP Request]
    B --> C[Carbon Intensity API]
    C --> D{Valid Request?}
    D -->|Yes| E[Query Database]
    D -->|No| F[Return Error]
    E --> G[Carbon Data]
    G --> H[JSON Response]
    H --> I[Your Extension]
    F --> I
    I --> J[Update UI]
    
    subgraph "API Request"
        K["Path: /regional/postcode/SW1A"]
        L["Header: Accept: application/json"]
        M[Method: GET]
    end
    
    subgraph "API Response"
        N[Carbon Intensity]
        O[Generation Mix]
        P[Time Period]
    end
    
    style C fill:#e8f5e8
    style G fill:#fff3e0
    style I fill:#e1f5fe
```

**Conceptos clave sobre las API REST:**
- **REST** significa «Representational State Transfer» (transferencia de estado representacional)
- **Usa** métodos HTTP estándar (GET, POST, PUT, DELETE) para interactuar con los datos
- **Devuelve** datos en formatos predecibles, normalmente JSON
- **Ofrece** puntos de conexión coherentes basados en URL para distintos tipos de solicitudes

✅ La [API de intensidad de carbono](https://carbon-intensity.github.io/api-definitions/) que usaremos está gestionada por el Operador Nacional del Sistema Energético de Gran Bretaña (NESO). Es gratuita, no necesita clave de API y proporciona la intensidad de carbono y la combinación de combustibles utilizados para producir electricidad en cada región de Gran Bretaña, con actualizaciones cada media hora. ¡Esto ayuda a los usuarios a comprender el impacto medioambiental de su consumo de electricidad!

> 💡 **Cómo entender JavaScript asíncrono**: La [palabra clave `async`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) permite que tu código gestione varias operaciones al mismo tiempo. Cuando solicitas datos a un servidor, no quieres que toda tu extensión se congele; sería como si el control del tráfico aéreo detuviera todas sus operaciones mientras espera la respuesta de un solo avión.
>
> **Ventajas clave:**
> - **Mantiene** la capacidad de respuesta de la extensión mientras se cargan los datos
> - **Permite** que otro código siga ejecutándose durante las solicitudes de red
> - **Mejora** la legibilidad del código en comparación con los patrones tradicionales de devolución de llamada
> - **Permite** gestionar los errores de red de forma adecuada

Aquí tienes un breve vídeo sobre `async`:

[![Async y Await para gestionar promesas](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async y Await para gestionar promesas")

> 🎥 Haz clic en la imagen de arriba para ver un vídeo sobre async/await.

### 🔄 **Pausa de reflexión pedagógica**
**Comprensión de la programación asíncrona**: Antes de abordar la función de la API, comprueba que entiendes:
- ✅ Por qué usamos `async/await` en lugar de bloquear toda la extensión
- ✅ Cómo los bloques `try/catch` gestionan los errores con elegancia
- ✅ La diferencia entre las operaciones síncronas y asíncronas
- ✅ Por qué pueden fallar las llamadas a la API y cómo gestionar esos fallos

**Conexión con la vida real**: Piensa en estos ejemplos cotidianos de operaciones asíncronas:
- **Pedir comida**: No esperas junto a la cocina; recibes un comprobante y sigues con otras actividades
- **Enviar correos electrónicos**: Tu aplicación de correo no se congela mientras envía un mensaje; puedes redactar más correos
- **Cargar páginas web**: Las imágenes se cargan progresivamente mientras ya puedes leer el texto

**Flujo de una solicitud a la API**:
```mermaid
sequenceDiagram
    participant Ext as Extension
    participant API as Carbon Intensity API
    participant DB as Database
    
    Ext->>API: GET /regional/postcode/SW1A
    API->>API: Look up the region for SW1A
    API->>DB: Query carbon data
    DB->>API: Return data
    API->>Ext: JSON response
    Ext->>Ext: Update UI
```

Crea la función para obtener y mostrar datos sobre el uso de carbono:

```javascript
// Modern fetch API approach (no external dependencies needed)
async function displayCarbonUsage(regionName) {
	try {
		// Fetch carbon intensity data for the postcode area (no API key needed)
		const response = await fetch(
			`https://api.carbonintensity.org.uk/regional/postcode/${encodeURIComponent(regionName)}`,
			{ headers: { Accept: 'application/json' } }
		);

		// Check if the API request was successful
		if (!response.ok) {
			throw new Error(`API request failed: ${response.status}`);
		}

		const data = await response.json();
		// The region and its latest reading are the first items in two arrays
		const regionData = data.data[0];
		const reading = regionData.data[0];

		const carbonIntensity = reading.intensity.forecast;
		// Add up the share of electricity made from gas and coal
		const fossilFuelPercentage = reading.generationmix
			.filter((source) => source.fuel === 'gas' || source.fuel === 'coal')
			.reduce((total, source) => total + source.perc, 0);

		// Update the user interface with fetched data
		loading.style.display = 'none';
		form.style.display = 'none';
		myregion.textContent = `${regionData.shortname} (${regionName})`;
		usage.textContent = `${carbonIntensity} grams (grams CO₂ emitted per kilowatt hour)`;
		fossilfuel.textContent = `${fossilFuelPercentage.toFixed(2)}% (percentage of electricity made from gas and coal)`;
		results.style.display = 'block';

		// TODO: calculateColor(carbonIntensity) - implement in next lesson

	} catch (error) {
		console.error('Error fetching carbon data:', error);
		
		// Show user-friendly error message
		loading.style.display = 'none';
		results.style.display = 'none';
		errors.textContent = 'Sorry, we couldn\'t fetch data for that area. Please check the postcode area, for example SW1A.';
	}
}
```

Aquí tienes un ejemplo del JSON que devolvió la API para `SW1A` el 9 de diciembre de 2026. Los números cambian cada media hora:

```json
{
  "data": [
    {
      "regionid": 13,
      "dnoregion": "UKPN London",
      "shortname": "London",
      "postcode": "SW1A",
      "data": [
        {
          "from": "2026-12-09T13:00Z",
          "to": "2026-12-09T13:30Z",
          "intensity": { "forecast": 224, "index": "high" },
          "generationmix": [
            { "fuel": "biomass", "perc": 4.4 },
            { "fuel": "coal", "perc": 0 },
            { "fuel": "imports", "perc": 6.2 },
            { "fuel": "gas", "perc": 48.1 },
            { "fuel": "nuclear", "perc": 8.7 },
            { "fuel": "other", "perc": 0 },
            { "fuel": "hydro", "perc": 0.1 },
            { "fuel": "solar", "perc": 4.3 },
            { "fuel": "wind", "perc": 28.2 }
          ]
        }
      ]
    }
  ]
}
```

El gas y el carbón suman un 48,1 %, por lo que la extensión muestra un 48,10 % de combustibles fósiles para Londres. El `index` es la clasificación propia de la API, que va de «muy baja» a «muy alta».

**Desglose de lo que ocurre aquí:**
- **Usa** la moderna API `fetch()` en lugar de bibliotecas externas como Axios para que el código sea más limpio y no dependa de otras herramientas
- **Implementa** una comprobación adecuada de errores con `response.ok` para detectar pronto los fallos de la API
- **Gestiona** las operaciones asíncronas con `async/await` para lograr un flujo de código más legible
- **Construye** la URL de la solicitud a partir de la zona del código postal con una plantilla literal, usando `encodeURIComponent()` para que el valor se pueda incluir de forma segura en una URL
- **Analiza** los datos de respuesta JSON y extrae la información sobre la intensidad de carbono
- **Suma** las proporciones de gas y carbón de la combinación de generación con `filter()` y `reduce()`
- **Actualiza** varios elementos de la interfaz con datos medioambientales formateados
- **Ofrece** mensajes de error fáciles de entender cuando fallan las llamadas a la API

**Conceptos clave de JavaScript moderno que se muestran:**
- **Plantillas literales** con la sintaxis `${}` para dar formato a cadenas de forma clara
- **Gestión de errores** con bloques try/catch para crear aplicaciones robustas
- **Patrón async/await** para gestionar solicitudes de red de forma adecuada
- **Métodos de matriz** como `filter()` y `reduce()` para trabajar con listas de datos
- **Encadenamiento de métodos** para realizar varias manipulaciones del DOM

✅ Esta función demuestra varios conceptos importantes del desarrollo web: comunicarse con servidores externos, procesar datos, actualizar interfaces y gestionar errores de forma adecuada. Son habilidades fundamentales que los desarrolladores profesionales usan con regularidad.

```mermaid
flowchart TD
    A[Start API Call] --> B[Fetch Request]
    B --> C{Network Success?}
    C -->|No| D[Network Error]
    C -->|Yes| E{Response OK?}
    E -->|No| F[API Error]
    E -->|Yes| G[Parse JSON]
    G --> H{Valid Data?}
    H -->|No| I[Data Error]
    H -->|Yes| J[Update UI]
    
    D --> K[Show Error Message]
    F --> K
    I --> K
    J --> L[Hide Loading]
    K --> L
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style K fill:#ffebee
    style L fill:#f3e5f5
```

### 🔄 **Revisión pedagógica**
**Comprensión completa del sistema**: verifica que dominas todo el flujo:
- ✅ Cómo las referencias del DOM permiten a JavaScript controlar la interfaz
- ✅ Por qué el almacenamiento local permite conservar los datos entre sesiones del navegador
- ✅ Cómo async/await permite realizar llamadas a la API sin congelar la extensión
- ✅ Qué sucede cuando fallan las llamadas a la API y cómo se gestionan los errores
- ✅ Por qué la experiencia del usuario incluye estados de carga y mensajes de error

🎉 **Lo que has logrado:** Has creado una extensión del navegador que:
- **Se conecta** a Internet y obtiene datos ambientales reales
- **Conserva** la configuración del usuario entre sesiones
- **Gestiona** los errores correctamente en lugar de bloquearse
- **Ofrece** una experiencia de usuario fluida y profesional

Prueba tu trabajo ejecutando `npm run build` y actualizando la extensión en el navegador. Ahora tienes un rastreador funcional de la huella de carbono. En la siguiente lección se añadirá la funcionalidad de iconos dinámicos para completar la extensión.

---

## Desafío del agente de GitHub Copilot 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Mejora la extensión del navegador añadiendo mejoras en el manejo de errores y funciones para la experiencia del usuario. Este desafío te ayudará a practicar el trabajo con API, almacenamiento local y manipulación del DOM mediante patrones modernos de JavaScript.

**Instrucción:** Crea una versión mejorada de la función displayCarbonUsage que incluya: 1) Un mecanismo de reintento para las llamadas fallidas a la API con retroceso exponencial, 2) Validación de la entrada del código de región antes de realizar la llamada a la API, 3) Una animación de carga con indicadores de progreso, 4) Almacenamiento en caché de las respuestas de la API en localStorage con marcas de tiempo de expiración (caché de 30 minutos), y 5) Una función para mostrar datos históricos de llamadas anteriores a la API. Añade también comentarios JSDoc al estilo de TypeScript adecuados para documentar todos los parámetros de las funciones y los tipos de retorno.

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

Amplía tus conocimientos sobre las API explorando la gran variedad de API basadas en navegador disponibles para el desarrollo web. Elige una de estas API del navegador y crea una pequeña demostración:

- [API de geolocalización](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - Obtén la ubicación actual del usuario
- [API de notificaciones](https://developer.mozilla.org/docs/Web/API/Notifications_API) - Envía notificaciones de escritorio
- [API de arrastrar y soltar de HTML](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - Crea interfaces interactivas de arrastrar y soltar
- [API de almacenamiento web](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - Técnicas avanzadas de almacenamiento local
- [API Fetch](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Alternativa moderna a XMLHttpRequest

**Preguntas de investigación que puedes considerar:**
- ¿Qué problemas del mundo real resuelve esta API?
- ¿Cómo gestiona la API los errores y los casos límite?
- ¿Qué consideraciones de seguridad hay que tener en cuenta al usar esta API?
- ¿Qué tan ampliamente es compatible esta API con distintos navegadores?

Después de investigar, identifica qué características hacen que una API sea fácil de usar para los desarrolladores y confiable.

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/26)

## Repaso y estudio autónomo

En esta lección aprendiste sobre localStorage y las API, dos recursos muy útiles para los desarrolladores web profesionales. ¿Puedes pensar cómo funcionan juntos? Piensa en cómo diseñarías un sitio web que almacenara elementos para que los utilizara una API.

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Abre la pestaña Application de DevTools y explora localStorage en cualquier sitio web
- [ ] Crea un formulario HTML sencillo y prueba la validación de formularios en el navegador
- [ ] Prueba a almacenar y recuperar datos con localStorage en la consola del navegador
- [ ] Inspecciona los datos del formulario que se envían usando la pestaña Network

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y comprende los conceptos de gestión de formularios
- [ ] Crea un formulario para una extensión del navegador que guarde las preferencias del usuario
- [ ] Implementa la validación de formularios del lado del cliente con mensajes de error útiles
- [ ] Practica el uso de la API chrome.storage para conservar los datos de la extensión
- [ ] Crea una interfaz de usuario que responda a la configuración guardada del usuario

### 📅 **Tu plan semanal para crear extensiones**
- [ ] Completa una extensión del navegador con todas las funciones y funcionalidades de formularios
- [ ] Domina distintas opciones de almacenamiento: local, sync y de sesión
- [ ] Implementa funciones avanzadas para formularios, como autocompletado y validación
- [ ] Añade funciones para importar y exportar los datos del usuario
- [ ] Prueba exhaustivamente tu extensión en distintos navegadores
- [ ] Perfecciona la experiencia de usuario y el manejo de errores de tu extensión

### 🌟 **Tu dominio de las API web en un mes**
- [ ] Crea aplicaciones complejas con varias API de almacenamiento del navegador
- [ ] Aprende sobre patrones de desarrollo que priorizan el funcionamiento sin conexión
- [ ] Contribuye a proyectos de código abierto relacionados con la persistencia de datos
- [ ] Domina el desarrollo centrado en la privacidad y el cumplimiento del RGPD
- [ ] Crea bibliotecas reutilizables para la gestión de formularios y datos
- [ ] Comparte tus conocimientos sobre las API web y el desarrollo de extensiones

## 🎯 Tu cronograma para dominar el desarrollo de extensiones

```mermaid
timeline
    title API Integration & Storage Learning Progression
    
    section DOM Fundamentals (15 minutes)
        Element References: querySelector mastery
                          : Event listener setup
                          : State management basics
        
    section Local Storage (20 minutes)
        Data Persistence: Key-value storage
                        : Session management
                        : User preference handling
                        : Storage inspection tools
        
    section Form Handling (25 minutes)
        User Input: Form validation
                  : Event prevention
                  : Data extraction
                  : UI state transitions
        
    section API Integration (35 minutes)
        External Communication: HTTP requests
                              : Building request URLs
                              : JSON data parsing
                              : Response handling
        
    section Async Programming (40 minutes)
        Modern JavaScript: Promise handling
                         : Async/await patterns
                         : Error management
                         : Non-blocking operations
        
    section Error Handling (30 minutes)
        Robust Applications: Try/catch blocks
                           : User-friendly messages
                           : Graceful degradation
                           : Debugging techniques
        
    section Advanced Patterns (1 week)
        Professional Development: Caching strategies
                                : Rate limiting
                                : Retry mechanisms
                                : Performance optimization
        
    section Production Skills (1 month)
        Enterprise Features: Security best practices
                           : API versioning
                           : Monitoring & logging
                           : Scalable architecture
```

### 🛠️ Resumen de tu conjunto de herramientas de desarrollo full-stack

Al completar esta lección, ahora tienes:
- **Dominio del DOM**: selección precisa y manipulación de elementos
- **Experiencia en almacenamiento**: gestión persistente de datos con localStorage
- **Integración de API**: obtención de datos en tiempo real y análisis de JSON
- **Programación asíncrona**: operaciones no bloqueantes con JavaScript moderno
- **Manejo de errores**: aplicaciones robustas que gestionan fallos correctamente
- **Experiencia de usuario**: estados de carga, validación e interacciones fluidas
- **Patrones modernos**: API Fetch, async/await y funciones de ES6+

**Habilidades profesionales adquiridas**: Has implementado patrones utilizados en:
- **Aplicaciones web**: aplicaciones de una sola página con fuentes de datos externas
- **Desarrollo móvil**: aplicaciones basadas en API con funciones sin conexión
- **Software de escritorio**: aplicaciones Electron con almacenamiento persistente
- **Sistemas empresariales**: autenticación, almacenamiento en caché y manejo de errores
- **Frameworks modernos**: patrones de gestión de datos de React/Vue/Angular

**Siguiente nivel**: Ya estás listo para explorar temas avanzados, como estrategias de almacenamiento en caché, conexiones WebSocket en tiempo real o gestión compleja del estado.

## Tarea

[Adopta una API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->