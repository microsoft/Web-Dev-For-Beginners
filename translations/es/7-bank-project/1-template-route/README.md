# Crear una aplicación bancaria, parte 1: plantillas HTML y rutas en una aplicación web

```mermaid
journey
    title Your Banking App Development Journey
    section SPA Fundamentals
      Understand single-page apps: 3: Student
      Learn template concepts: 4: Student
      Master DOM manipulation: 4: Student
    section Routing Systems
      Implement client-side routing: 4: Student
      Handle browser history: 5: Student
      Create navigation systems: 5: Student
    section Professional Patterns
      Build modular architecture: 5: Student
      Apply best practices: 5: Student
      Create user experiences: 5: Student
```

Cuando la computadora de guiado del Apolo 11 navegó hasta la Luna en 1969, tuvo que cambiar entre distintos programas sin reiniciar todo el sistema. Las aplicaciones web modernas funcionan de manera similar: cambian lo que ves sin volver a cargar todo desde cero. Esto crea la experiencia fluida y adaptable que los usuarios esperan hoy en día.

A diferencia de los sitios web tradicionales, que vuelven a cargar páginas enteras con cada interacción, las aplicaciones web modernas actualizan únicamente las partes que necesitan cambiar. Este enfoque, muy parecido a cómo el control de la misión cambia entre distintas pantallas mientras mantiene una comunicación constante, crea esa experiencia fluida que hemos llegado a esperar.

Esto es lo que hace que la diferencia sea tan notable:

| Aspecto | Aplicaciones tradicionales de varias páginas | Aplicaciones modernas de una sola página |
|--------|----------------------------|-------------------------|
| **Navegación** | Recarga completa de la página para cada pantalla | Cambio instantáneo de contenido |
| **Rendimiento** | Más lento debido a las descargas completas de HTML | Más rápido con actualizaciones parciales |
| **Experiencia de usuario** | Cambios abruptos de página | Transiciones fluidas, similares a las de una aplicación |
| **Intercambio de datos** | Difícil entre páginas | Fácil gestión del estado |
| **Desarrollo** | Varios archivos HTML que mantener | Un único HTML con plantillas dinámicas |

**Comprender la evolución:**
- **Las aplicaciones tradicionales** requieren solicitudes al servidor para cada acción de navegación
- **Las SPA modernas** se cargan una vez y actualizan el contenido dinámicamente mediante JavaScript
- **Las expectativas de los usuarios** ahora favorecen las interacciones instantáneas y fluidas
- **Las ventajas de rendimiento** incluyen un menor uso de ancho de banda y respuestas más rápidas

En esta lección, crearemos una aplicación bancaria con varias pantallas que se integran a la perfección. Al igual que los científicos utilizan instrumentos modulares que se pueden reconfigurar para distintos experimentos, usaremos plantillas HTML como componentes reutilizables que se pueden mostrar según sea necesario.

Trabajarás con plantillas HTML (planos reutilizables para distintas pantallas), enrutamiento JavaScript (el sistema que cambia entre pantallas) y la API de historial del navegador (que mantiene el funcionamiento esperado del botón Atrás). Estas son las mismas técnicas fundamentales que utilizan frameworks como React, Vue y Angular.

Al terminar, tendrás una aplicación bancaria funcional que demuestra los principios profesionales de las aplicaciones de una sola página.

```mermaid
mindmap
  root((Single-Page Applications))
    Architecture
      Template System
      Client-side Routing
      State Management
      Event Handling
    Templates
      Reusable Components
      Dynamic Content
      DOM Manipulation
      Content Switching
    Routing
      URL Management
      History API
      Navigation Logic
      Browser Integration
    User Experience
      Fast Navigation
      Smooth Transitions
      Consistent State
      Modern Interactions
    Performance
      Reduced Server Requests
      Faster Page Transitions
      Efficient Resource Usage
      Better Responsiveness
```

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/41)

### Lo que necesitarás

Necesitaremos un servidor web local para probar nuestra aplicación bancaria. Instala [Node.js](https://nodejs.org) y ejecuta `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"` desde la carpeta que contiene tu `index.html`. Abre `http://localhost:3000` en tu navegador. La opción de proxy sirve tu aplicación incluso si actualizas una ruta como `/login`.

### Preparación

En tu computadora, crea una carpeta llamada `bank` con un archivo llamado `index.html` dentro. Empezaremos con este [esqueleto](https://en.wikipedia.org/wiki/Boilerplate_code) de HTML:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bank App</title>
  </head>
  <body>
    <!-- This is where you'll work -->
  </body>
</html>
```

**Esto es lo que proporciona este esqueleto:**
- **Establece** la estructura del documento HTML5 con una declaración DOCTYPE correcta
- **Configura** la codificación de caracteres como UTF-8 para admitir texto internacional
- **Habilita** el diseño adaptable con la etiqueta meta viewport para garantizar la compatibilidad con dispositivos móviles
- **Establece** un título descriptivo que aparece en la pestaña del navegador
- **Crea** una sección body limpia donde construiremos nuestra aplicación

> 📁 **Vista previa de la estructura del proyecto**
> 
> **Al terminar esta lección, tu proyecto contendrá:**
> ```
> bank/
> ├── index.html      <!-- Main HTML with templates -->
> ├── app.js          <!-- Routing and navigation logic -->
> └── style.css       <!-- (Optional for future lessons) -->
> ```
> 
> **Responsabilidades de los archivos:**
> - **index.html**: Contiene todas las plantillas y proporciona la estructura de la aplicación
> - **app.js**: Gestiona el enrutamiento, la navegación y la administración de plantillas
> - **Plantillas**: Definen la interfaz de usuario para el inicio de sesión, el panel y otras pantallas

---

## Plantillas HTML

Las plantillas resuelven un problema fundamental del desarrollo web. Cuando Gutenberg inventó la imprenta de tipos móviles en la década de 1440, se dio cuenta de que, en vez de tallar páginas enteras, podía crear bloques de letras reutilizables y organizarlos según fuera necesario. Las plantillas HTML funcionan con el mismo principio: en vez de crear archivos HTML separados para cada pantalla, defines estructuras reutilizables que se pueden mostrar cuando sea necesario.

```mermaid
flowchart TD
    A["📋 Template Definition"] --> B["💬 Hidden in DOM"]
    B --> C["🔍 JavaScript Finds Template"]
    C --> D["📋 Clone Template Content"]
    D --> E["🔗 Attach to Visible DOM"]
    E --> F["👁️ User Sees Content"]
    
    G["Login Template"] --> A
    H["Dashboard Template"] --> A
    I["Future Templates"] --> A
    
    style A fill:#e3f2fd
    style D fill:#e8f5e8
    style F fill:#fff3e0
    style B fill:#f3e5f5
```

Piensa en las plantillas como planos para distintas partes de tu aplicación. Así como un arquitecto crea un plano y lo utiliza varias veces en lugar de volver a dibujar habitaciones idénticas, nosotros creamos las plantillas una sola vez y las instanciamos según sea necesario. El navegador mantiene estas plantillas ocultas hasta que JavaScript las activa.

Si quieres crear varias pantallas para una página web, una solución sería crear un archivo HTML para cada pantalla que quieras mostrar. Sin embargo, esta solución tiene algunos inconvenientes:

- Tienes que volver a cargar todo el HTML al cambiar de pantalla, lo cual puede ser lento.
- Es difícil compartir datos entre las distintas pantallas.

Otro enfoque consiste en tener un solo archivo HTML y definir varias [plantillas HTML](https://developer.mozilla.org/docs/Web/HTML/Element/template) con el elemento `<template>`. Una plantilla es un bloque HTML reutilizable que el navegador no muestra y que debe instanciarse en tiempo de ejecución mediante JavaScript.

### Vamos a construirlo

Vamos a crear una aplicación bancaria con dos pantallas principales: una página de inicio de sesión y un panel. Primero, añadamos un elemento de marcador de posición al body de nuestro HTML: aquí aparecerán todas nuestras distintas pantallas:

```html
<div id="app">Loading...</div>
```

**Cómo entender este marcador de posición:**
- **Crea** un contenedor con el ID "app" donde se mostrarán todas las pantallas
- **Muestra** un mensaje de carga hasta que JavaScript inicialice la primera pantalla
- **Proporciona** un único punto de montaje para nuestro contenido dinámico
- **Permite** seleccionarlo fácilmente desde JavaScript mediante `document.getElementById()`

> 💡 **Consejo profesional**: Como el contenido de este elemento se reemplazará, podemos incluir un mensaje o indicador de carga que se mostrará mientras se carga la aplicación.

A continuación, añadamos debajo la plantilla HTML para la página de inicio de sesión. Por ahora solo incluiremos un título y una sección con un enlace que usaremos para realizar la navegación.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <a href="/dashboard">Login</a>
  </section>
</template>
```

**Desglose de esta plantilla de inicio de sesión:**
- **Define** una plantilla con el identificador único "login" para seleccionarla desde JavaScript
- **Incluye** un encabezado principal que establece la marca de la aplicación
- **Contiene** un elemento semántico `<section>` para agrupar contenido relacionado
- **Proporciona** un enlace de navegación que llevará a los usuarios al panel

Luego añadiremos otra plantilla HTML para la página del panel. Esta página contendrá distintas secciones:

- Un encabezado con un título y un enlace para cerrar sesión
- El saldo actual de la cuenta bancaria
- Una lista de transacciones, mostrada en una tabla

```html
<template id="dashboard">
  <header>
    <h1>Bank App</h1>
    <a href="/login">Logout</a>
  </header>
  <section>
    Balance: 100$
  </section>
  <section>
    <h2>Transactions</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Object</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </section>
</template>
```

**Veamos cada parte de este panel:**
- **Estructura** la página con un elemento semántico `<header>` que contiene la navegación
- **Muestra** el título de la aplicación de manera uniforme en todas las pantallas para establecer la marca
- **Proporciona** un enlace para cerrar sesión que vuelve a la pantalla de inicio de sesión
- **Muestra** el saldo actual de la cuenta en una sección específica
- **Organiza** los datos de las transacciones mediante una tabla HTML correctamente estructurada
- **Define** encabezados de tabla para las columnas Fecha, Objeto e Importe
- **Deja** vacío el cuerpo de la tabla para insertar contenido dinámico más adelante

> 💡 **Consejo profesional**: Al crear plantillas HTML, si quieres ver cómo se verán, puedes comentar las líneas `<template>` y `</template>` encerrándolas entre `<!-- -->`.

### 🔄 **Pausa pedagógica**
**Comprensión del sistema de plantillas**: Antes de implementar JavaScript, asegúrate de entender:
- ✅ En qué se diferencian las plantillas de los elementos HTML normales
- ✅ Por qué las plantillas permanecen ocultas hasta que JavaScript las activa
- ✅ La importancia de la estructura semántica de HTML en las plantillas
- ✅ Cómo las plantillas permiten crear componentes de interfaz de usuario reutilizables

**Autoevaluación rápida**: ¿Qué ocurre si eliminas las etiquetas `<template>` que rodean tu HTML?
*Respuesta: El contenido se vuelve visible de inmediato y pierde su funcionalidad de plantilla*

**Ventajas de la arquitectura**: Las plantillas ofrecen:
- **Reutilización**: Una definición, varias instancias
- **Rendimiento**: Sin análisis redundante de HTML
- **Facilidad de mantenimiento**: Estructura de interfaz de usuario centralizada
- **Flexibilidad**: Cambio dinámico de contenido

✅ ¿Por qué crees que usamos atributos `id` en las plantillas? ¿Podríamos usar algo más, como clases?

## Dar vida a las plantillas con JavaScript

Ahora tenemos que hacer que nuestras plantillas funcionen. Así como una impresora 3D toma un plano digital y crea un objeto físico, JavaScript toma nuestras plantillas ocultas y crea elementos visibles e interactivos que los usuarios pueden ver y utilizar.

El proceso sigue tres pasos constantes que forman los cimientos del desarrollo web moderno. Una vez que entiendas este patrón, lo reconocerás en muchos frameworks y bibliotecas.

Si pruebas tu archivo HTML actual en un navegador, verás que se queda mostrando `Loading...`. Esto se debe a que tenemos que añadir código JavaScript para instanciar y mostrar las plantillas HTML.

La instanciación de una plantilla suele realizarse en 3 pasos:

1. Recuperar el elemento de plantilla en el DOM, por ejemplo, mediante [`document.getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById).
2. Clonar el elemento de plantilla mediante [`cloneNode`](https://developer.mozilla.org/docs/Web/API/Node/cloneNode).
3. Añadirlo al DOM dentro de un elemento visible, por ejemplo, mediante [`appendChild`](https://developer.mozilla.org/docs/Web/API/Node/appendChild).

```mermaid
flowchart TD
    A[🔍 Step 1: Find Template] --> B[📋 Step 2: Clone Template]
    B --> C[🔗 Step 3: Attach to DOM]
    
    A1["document.getElementById('login')"] --> A
    B1["template.content.cloneNode(true)"] --> B  
    C1["app.appendChild(view)"] --> C
    
    C --> D[👁️ Template Visible to User]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
```

**Desglose visual del proceso:**
- **Paso 1** localiza la plantilla oculta en la estructura del DOM
- **Paso 2** crea una copia de trabajo que se puede modificar de forma segura
- **Paso 3** inserta la copia en el área visible de la página
- **El resultado** es una pantalla funcional con la que los usuarios pueden interactuar

✅ ¿Por qué tenemos que clonar la plantilla antes de añadirla al DOM? ¿Qué crees que ocurriría si omitiéramos este paso?

### Tarea

Crea un archivo nuevo llamado `app.js` en la carpeta de tu proyecto e impórtalo en la sección `<head>` de tu HTML:

```html
<script src="app.js" defer></script>
```

**Cómo entender esta importación de script:**
- **Vincula** el archivo JavaScript con nuestro documento HTML
- **Usa** el atributo `defer` para garantizar que el script se ejecute después de que termine el análisis del HTML
- **Permite** acceder a todos los elementos del DOM, ya que se cargan por completo antes de ejecutar el script
- **Sigue** las prácticas recomendadas modernas para la carga y el rendimiento de scripts

Ahora, en `app.js`, crearemos una nueva función `updateRoute`:

```js
function updateRoute(templateId) {
  const template = document.getElementById(templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Paso a paso, esto es lo que ocurre:**
- **Localiza** el elemento de plantilla mediante su ID único
- **Crea** una copia profunda del contenido de la plantilla mediante `cloneNode(true)`
- **Encuentra** el contenedor de la aplicación donde se mostrará el contenido
- **Borra** todo el contenido existente del contenedor de la aplicación
- **Inserta** el contenido de la plantilla clonada en el DOM visible

Ahora llama a esta función con una de las plantillas y observa el resultado.

```js
updateRoute('login');
```

**Lo que consigue esta llamada a la función:**
- **Activa** la plantilla de inicio de sesión al pasar su ID como parámetro
- **Demuestra** cómo cambiar programáticamente entre las distintas pantallas de la aplicación
- **Muestra** la pantalla de inicio de sesión en lugar del mensaje "Loading..."

✅ ¿Cuál es el propósito de este código `app.innerHTML = '';`? ¿Qué ocurre si no está?

## Crear rutas

El enrutamiento consiste, esencialmente, en conectar las URL con el contenido adecuado. Piensa en cómo los primeros operadores telefónicos utilizaban centralitas para conectar llamadas: recibían una solicitud entrante y la dirigían al destino correcto. El enrutamiento web funciona de manera similar: recibe una solicitud de URL y determina qué contenido mostrar.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📌 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

Tradicionalmente, los servidores web se encargaban de esto sirviendo distintos archivos HTML para distintas URL. Como estamos creando una aplicación de una sola página, tenemos que gestionar este enrutamiento nosotros mismos con JavaScript. Este enfoque nos da más control sobre la experiencia de usuario y el rendimiento.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📄 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

**Cómo entender el flujo de enrutamiento:**
- **Los cambios de URL** activan una búsqueda en la configuración de nuestras rutas
- **Las rutas válidas** se corresponden con ID de plantillas específicos para su representación
- **Las rutas no válidas** activan un comportamiento alternativo para evitar estados no válidos
- **La representación de plantillas** sigue el proceso de tres pasos que aprendimos antes

Al hablar de una aplicación web, llamamos *enrutamiento* a la intención de asignar **URL** a pantallas específicas que se deben mostrar. En un sitio web con varios archivos HTML, esto se hace automáticamente, ya que las rutas de los archivos se reflejan en la URL. Por ejemplo, con estos archivos en la carpeta de tu proyecto:

```
mywebsite/index.html
mywebsite/login.html
mywebsite/admin/index.html
```

Si creas un servidor web con `mywebsite` como raíz, la correspondencia de URL será:

```
https://site.com            --> mywebsite/index.html
https://site.com/login.html --> mywebsite/login.html
https://site.com/admin/     --> mywebsite/admin/index.html
```

Sin embargo, nuestra aplicación web utiliza un único archivo HTML que contiene todas las pantallas, por lo que este comportamiento predeterminado no nos servirá. Tenemos que crear este mapa manualmente y actualizar la plantilla mostrada mediante JavaScript.

### Tarea

Usaremos un objeto sencillo para implementar un [mapa](https://en.wikipedia.org/wiki/Associative_array) entre las rutas de URL y nuestras plantillas. Añade este objeto al principio del archivo `app.js`.

```js
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard' },
};
```

**Cómo entender esta configuración de rutas:**
- **Define** una correspondencia entre las rutas de URL y los identificadores de plantilla
- **Usa** la sintaxis de objetos, donde las claves son rutas de URL y los valores contienen información de las plantillas
- **Permite** encontrar fácilmente qué plantilla mostrar para cualquier URL
- **Proporciona** una estructura escalable para añadir nuevas rutas en el futuro

Ahora modifiquemos un poco la función `updateRoute`. En lugar de pasar directamente `templateId` como argumento, queremos obtenerlo consultando primero la URL actual y luego usar nuestro mapa para obtener el valor correspondiente del ID de plantilla. Podemos usar [`window.location.pathname`](https://developer.mozilla.org/docs/Web/API/Location/pathname) para obtener solo la sección de ruta de la URL.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Desglose de lo que sucede aquí:**
- **Extrae** la ruta actual de la URL del navegador mediante `window.location.pathname`
- **Busca** la configuración de ruta correspondiente en nuestro objeto routes
- **Obtiene** el ID de plantilla de la configuración de ruta
- **Sigue** el mismo proceso de renderizado de plantillas que antes
- **Crea** un sistema dinámico que responde a los cambios de URL

Aquí asignamos las rutas que declaramos a la plantilla correspondiente. Puedes comprobar que funciona correctamente cambiando la URL manualmente en tu navegador.

✅ ¿Qué ocurre si introduces una ruta desconocida en la URL? ¿Cómo podríamos resolverlo?

## Añadir navegación

Una vez configurado el enrutamiento, los usuarios necesitan una forma de navegar por la aplicación. Los sitios web tradicionales vuelven a cargar páginas enteras al hacer clic en los enlaces, pero nosotros queremos actualizar tanto la URL como el contenido sin recargar la página. Esto crea una experiencia más fluida, similar a cómo las aplicaciones de escritorio cambian entre distintas vistas.

Tenemos que coordinar dos cosas: actualizar la URL del navegador para que los usuarios puedan guardar páginas en marcadores y compartir enlaces, y mostrar el contenido adecuado. Si se implementa correctamente, esto crea la navegación fluida que los usuarios esperan de las aplicaciones modernas.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

### 🔄 **Repaso pedagógico**
**Arquitectura de aplicaciones de una sola página**: comprueba que entiendes el sistema completo:
- ✅ ¿En qué se diferencia el enrutamiento del lado del cliente del enrutamiento tradicional del lado del servidor?
- ✅ ¿Por qué es esencial la API History para una navegación correcta en una SPA?
- ✅ ¿Cómo permiten las plantillas crear contenido dinámico sin recargar la página?
- ✅ ¿Qué papel desempeña el manejo de eventos en la interceptación de la navegación?

**Integración del sistema**: tu SPA demuestra:
- **Gestión de plantillas**: componentes de interfaz de usuario reutilizables con contenido dinámico
- **Enrutamiento del lado del cliente**: gestión de URL sin solicitudes al servidor
- **Arquitectura basada en eventos**: navegación adaptable e interacciones con el usuario
- **Integración con el navegador**: compatibilidad adecuada con el historial y los botones de atrás y adelante
- **Optimización del rendimiento**: transiciones rápidas y menor carga del servidor

**Patrones profesionales**: has implementado:
- **Separación del modelo y la vista**: plantillas separadas de la lógica de la aplicación
- **Gestión del estado**: estado de la URL sincronizado con el contenido mostrado
- **Mejora progresiva**: JavaScript mejora la funcionalidad básica de HTML
- **Experiencia del usuario**: navegación fluida, similar a la de una aplicación, sin recargas de página

> � **Perspectiva sobre la arquitectura**: componentes del sistema de navegación
>
> **Lo que estás creando:**
> - **🔄 Gestión de URL**: actualiza la barra de direcciones del navegador sin recargar la página
> - **📋 Sistema de plantillas**: intercambia contenido dinámicamente según la ruta actual  
> - **📚 Integración del historial**: conserva la funcionalidad de los botones de atrás y adelante del navegador
> - **🛡️ Manejo de errores**: alternativas adecuadas para rutas no válidas o inexistentes
>
> **Cómo funcionan juntos los componentes:**
> - **Escucha** los eventos de navegación (clics, cambios en el historial)
> - **Actualiza** la URL mediante la API History
> - **Renderiza** la plantilla adecuada para la nueva ruta
> - **Mantiene** una experiencia de usuario fluida en todo momento

El siguiente paso para nuestra aplicación es añadir la posibilidad de navegar entre páginas sin tener que cambiar la URL manualmente. Esto implica dos cosas:

  1. Actualizar la URL actual
  2. Actualizar la plantilla mostrada según la nueva URL

Ya nos ocupamos de la segunda parte con la función `updateRoute`, así que tenemos que averiguar cómo actualizar la URL actual.

Tendremos que usar JavaScript y, más concretamente, [`history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState), que permite actualizar la URL y crear una nueva entrada en el historial de navegación sin volver a cargar el HTML.

> ⚠️ **Nota importante**: aunque el elemento de anclaje HTML [`<a href>`](https://developer.mozilla.org/docs/Web/HTML/Element/a) puede usarse por sí solo para crear hipervínculos a distintas URL, hará que el navegador vuelva a cargar el HTML de forma predeterminada. Al gestionar el enrutamiento con JavaScript personalizado, es necesario evitar este comportamiento usando la función preventDefault() en el evento de clic.

### Tarea

Creemos una nueva función que podamos usar para navegar por nuestra aplicación:

```js
function navigate(path) {
  window.history.pushState({}, path, path);
  updateRoute();
}
```

**Cómo funciona esta función de navegación:**
- **Actualiza** la URL del navegador a la nueva ruta mediante `history.pushState`
- **Añade** una nueva entrada a la pila del historial del navegador para permitir correctamente el uso de los botones de atrás y adelante
- **Activa** la función `updateRoute()` para mostrar la plantilla correspondiente
- **Mantiene** la experiencia de aplicación de una sola página sin recargar la página

Este método primero actualiza la URL actual según la ruta proporcionada y luego actualiza la plantilla. La propiedad `window.location.origin` devuelve la raíz de la URL, lo que nos permite reconstruir una URL completa a partir de una ruta determinada.

Ahora que tenemos esta función, podemos resolver el problema que surge cuando una ruta no coincide con ninguna de las rutas definidas. Modificaremos la función `updateRoute` añadiendo una alternativa a una de las rutas existentes si no encontramos ninguna coincidencia.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    return navigate('/login');
  }

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Puntos clave que debes recordar:**
- **Comprueba** si existe una ruta para la ruta actual
- **Redirige** a la página de inicio de sesión cuando se accede a una ruta no válida
- **Proporciona** un mecanismo alternativo que evita que la navegación se interrumpa
- **Garantiza** que los usuarios siempre vean una pantalla válida, incluso con URL incorrectas

Si no se encuentra una ruta, ahora redirigiremos a la página `login`.

Ahora creemos una función que obtenga la URL al hacer clic en un enlace y evite el comportamiento predeterminado de los enlaces del navegador:

```js
function onLinkClick(event) {
  event.preventDefault();
  navigate(event.target.href);
}
```

**Desglose de este controlador de clics:**
- **Evita** el comportamiento predeterminado de los enlaces del navegador mediante `preventDefault()`
- **Extrae** la URL de destino del elemento de enlace en el que se hizo clic
- **Llama** a nuestra función de navegación personalizada en lugar de volver a cargar la página
- **Mantiene** la experiencia fluida de una aplicación de una sola página

```html
<a href="/dashboard" onclick="onLinkClick(event)">Login</a>
...
<a href="/login" onclick="onLinkClick(event)">Logout</a>
```

**Qué consigue esta asignación de onclick:**
- **Conecta** cada enlace con nuestro sistema de navegación personalizado
- **Pasa** el evento de clic a nuestra función `onLinkClick` para procesarlo
- **Permite** una navegación fluida sin recargar la página
- **Mantiene** una estructura de URL adecuada que los usuarios pueden guardar en marcadores o compartir

El atributo [`onclick`](https://developer.mozilla.org/docs/Web/API/GlobalEventHandlers/onclick) vincula el evento `click` con código JavaScript; en este caso, la llamada a la función `navigate()`.

Prueba a hacer clic en estos enlaces; ahora deberías poder navegar entre las distintas pantallas de tu aplicación.

✅ El método `history.pushState` forma parte del estándar HTML5 y está implementado en [todos los navegadores modernos](https://caniuse.com/?search=pushState). Si estás creando una aplicación web para navegadores antiguos, hay un truco que puedes usar en lugar de esta API: usando una [almohadilla (`#`)](https://en.wikipedia.org/wiki/URI_fragment) antes de la ruta, puedes implementar un enrutamiento que funcione con la navegación habitual mediante anclajes y no vuelva a cargar la página, ya que su propósito era crear enlaces internos dentro de una página.

## Hacer que funcionen los botones de atrás y adelante

Los botones de atrás y adelante son fundamentales para navegar por la web, como cuando los controladores de misiones de la NASA revisan estados anteriores del sistema durante las misiones espaciales. Los usuarios esperan que estos botones funcionen y, si no lo hacen, se interrumpe la experiencia de navegación esperada.

Nuestra aplicación de una sola página necesita configuración adicional para admitir esta función. El navegador mantiene una pila del historial (a la que hemos estado añadiendo entradas con `history.pushState`), pero cuando los usuarios navegan por este historial, nuestra aplicación debe responder actualizando el contenido mostrado.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

**Puntos clave de interacción:**
- **Las acciones del usuario** activan la navegación mediante clics o los botones del navegador
- **La aplicación intercepta** los clics en los enlaces para evitar que se recargue la página
- **La API History** gestiona los cambios de URL y la pila del historial del navegador
- **Las plantillas** proporcionan la estructura de contenido para cada pantalla
- **Los detectores de eventos** garantizan que la aplicación responda a todos los tipos de navegación

Usar `history.pushState` crea nuevas entradas en el historial de navegación del navegador. Puedes comprobarlo manteniendo pulsado el *botón de atrás* del navegador; debería aparecer algo como esto:

![Captura de pantalla del historial de navegación](../../../../translated_images/es/history.7fdabbafa521e064.webp)

Si pruebas a hacer clic varias veces en el botón de atrás, verás que la URL actual cambia y el historial se actualiza, pero se sigue mostrando la misma plantilla.

Esto ocurre porque la aplicación no sabe que debemos llamar a `updateRoute()` cada vez que cambia el historial. Si consultas la [documentación de `history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState), verás que cuando cambia el estado —es decir, cuando pasamos a una URL diferente— se activa el evento [`popstate`](https://developer.mozilla.org/docs/Web/API/Window/popstate_event). Lo usaremos para solucionar este problema.

### Tarea

Para asegurarnos de que la plantilla mostrada se actualice cuando cambie el historial del navegador, añadiremos una nueva función que llame a `updateRoute()`. Lo haremos al final de nuestro archivo `app.js`:

```js
window.onpopstate = () => updateRoute();
updateRoute();
```

**Cómo funciona esta integración del historial:**
- **Escucha** los eventos `popstate` que se producen cuando los usuarios navegan con los botones del navegador
- **Usa** una función flecha para una sintaxis concisa del controlador de eventos
- **Llama** a `updateRoute()` automáticamente cada vez que cambia el estado del historial
- **Inicializa** la aplicación llamando a `updateRoute()` cuando se carga la página por primera vez
- **Garantiza** que se muestre la plantilla correcta independientemente de cómo naveguen los usuarios

> 💡 **Consejo profesional**: aquí usamos una [función flecha](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions) para declarar nuestro controlador de eventos `popstate` de forma concisa, pero una función normal también funcionaría.

Aquí tienes un video para repasar las funciones flecha:

[![Funciones flecha](https://img.youtube.com/vi/OP6eEbOj2sc/0.jpg)](https://youtube.com/watch?v=OP6eEbOj2sc "Funciones flecha")

> 🎥 Haz clic en la imagen de arriba para ver un video sobre las funciones flecha.

Ahora prueba a usar los botones de atrás y adelante del navegador y comprueba que esta vez la ruta mostrada se actualiza correctamente.

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Prueba la navegación de tu aplicación bancaria con los botones de atrás y adelante del navegador
- [ ] Prueba a escribir manualmente distintas URL en la barra de direcciones para comprobar el enrutamiento
- [ ] Abre las herramientas de desarrollo del navegador e inspecciona cómo se clonan las plantillas en el DOM
- [ ] Experimenta añadiendo instrucciones console.log para seguir el flujo de enrutamiento

### 🎯 **Lo que puedes conseguir en una hora**
- [ ] Completa el cuestionario posterior a la lección y comprende los conceptos de la arquitectura SPA
- [ ] Añade estilos CSS para que las plantillas de tu aplicación bancaria tengan un aspecto profesional
- [ ] Implementa el desafío de la página de error 404 con un manejo de errores adecuado
- [ ] Crea la página de créditos del desafío con funcionalidades de enrutamiento adicionales
- [ ] Añade estados de carga y transiciones entre cambios de plantilla

### 📅 **Tu aventura de desarrollo de una SPA durante una semana**
- [ ] Completa la aplicación bancaria con formularios, gestión de datos y persistencia
- [ ] Añade funciones avanzadas de enrutamiento, como parámetros de ruta y rutas anidadas
- [ ] Implementa controles de navegación y enrutamiento basado en la autenticación
- [ ] Crea componentes de plantilla reutilizables y una biblioteca de componentes
- [ ] Añade animaciones y transiciones para una experiencia de usuario más fluida
- [ ] Despliega tu SPA en una plataforma de alojamiento y configura correctamente el enrutamiento

### 🌟 **Domina la arquitectura frontend en un mes**
- [ ] Crea SPA complejas con frameworks modernos como React, Vue o Angular
- [ ] Aprende patrones y bibliotecas avanzados de gestión del estado
- [ ] Domina las herramientas de compilación y los flujos de desarrollo para crear SPA
- [ ] Implementa funciones de aplicaciones web progresivas y funcionalidades sin conexión
- [ ] Estudia técnicas de optimización del rendimiento para SPA a gran escala
- [ ] Contribuye a proyectos SPA de código abierto y comparte tus conocimientos

## 🎯 Cronograma para dominar las aplicaciones de una sola página

```mermaid
timeline
    title SPA Development & Modern Web Architecture Learning Progression
    
    section Foundation (20 minutes)
        Template Systems: HTML template elements
                        : DOM manipulation
                        : Content cloning
                        : Dynamic rendering
        
    section Routing Basics (30 minutes)
        Client-side Navigation: URL management
                              : History API
                              : Route mapping
                              : Event handling
        
    section User Experience (40 minutes)
        Navigation Polish: Browser integration
                         : Back button support
                         : Error handling
                         : Smooth transitions
        
    section Architecture Patterns (50 minutes)
        Professional SPAs: Component systems
                         : State management
                         : Performance optimization
                         : Error boundaries
        
    section Advanced Techniques (1 week)
        Framework Integration: React Router
                             : Vue Router
                             : Angular Router
                             : State libraries
        
    section Production Skills (1 month)
        Enterprise Development: Build systems
                              : Testing strategies
                              : Deployment pipelines
                              : Performance monitoring
```

### 🛠️ Resumen de tu conjunto de herramientas para desarrollar SPA

Al completar esta lección, ya dominas:
- **Arquitectura de plantillas**: componentes HTML reutilizables con renderizado de contenido dinámico
- **Enrutamiento del lado del cliente**: gestión de URL y navegación sin recargar la página
- **Integración con el navegador**: uso de la API History y compatibilidad con los botones de atrás y adelante
- **Sistemas basados en eventos**: gestión de la navegación y de las interacciones con el usuario
- **Manipulación del DOM**: clonación de plantillas, cambio de contenido y gestión de elementos
- **Manejo de errores**: alternativas adecuadas para rutas no válidas y contenido inexistente
- **Patrones de rendimiento**: estrategias eficientes para cargar y renderizar contenido

**Aplicaciones en el mundo real**: tus habilidades de desarrollo de SPA se aplican directamente a:
- **Aplicaciones web modernas**: desarrollo con React, Vue, Angular y otros frameworks
- **Aplicaciones web progresivas**: aplicaciones con capacidad para funcionar sin conexión y experiencias similares a las de una aplicación
- **Paneles empresariales**: aplicaciones empresariales complejas con múltiples vistas
- **Plataformas de comercio electrónico**: catálogos de productos, carritos de compra y flujos de pago
- **Gestión de contenido**: interfaces dinámicas para crear y editar contenido
- **Desarrollo móvil**: aplicaciones híbridas que utilizan tecnologías web

**Habilidades profesionales adquiridas**: Ahora puedes:
- **Diseñar la arquitectura** de aplicaciones de página única con una separación adecuada de responsabilidades
- **Implementar** sistemas de enrutamiento del lado del cliente que escalen con la complejidad de la aplicación
- **Depurar** flujos de navegación complejos usando las herramientas para desarrolladores del navegador
- **Optimizar** el rendimiento de las aplicaciones mediante una gestión eficiente de plantillas
- **Diseñar** experiencias de usuario que se sientan nativas y adaptables

**Conceptos de desarrollo frontend dominados**:
- **Arquitectura de componentes**: patrones de interfaz de usuario reutilizables y sistemas de plantillas
- **Sincronización de estado**: gestión del estado de la URL e historial del navegador
- **Programación basada en eventos**: gestión de interacciones del usuario y navegación
- **Optimización del rendimiento**: manipulación eficiente del DOM y carga de contenido
- **Diseño de experiencia de usuario**: transiciones fluidas y navegación intuitiva

**Siguiente nivel**: ¡Estás listo para explorar frameworks frontend modernos, la gestión avanzada del estado o crear aplicaciones empresariales complejas!

🌟 **Logro desbloqueado**: ¡Has construido una base profesional para una aplicación de página única con patrones modernos de arquitectura web!

---

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Mejora la aplicación bancaria implementando el manejo de errores y una plantilla de página 404 para las rutas no válidas, mejorando la experiencia del usuario al navegar a páginas inexistentes.

**Indicación:** Crea una nueva plantilla HTML con el id "not-found" que muestre una página de error 404 con estilo y fácil de usar. Luego modifica la lógica de enrutamiento de JavaScript para mostrar esta plantilla cuando los usuarios naveguen a URL no válidas, y añade un botón "Ir al inicio" que navegue de vuelta a la página de inicio de sesión.

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

Añade una nueva plantilla y ruta para una tercera página que muestre los créditos de esta aplicación.

**Objetivos del desafío:**
- **Crea** una nueva plantilla HTML con una estructura de contenido adecuada
- **Añade** la nueva ruta al objeto de configuración de rutas
- **Incluye** enlaces de navegación hacia y desde la página de créditos
- **Prueba** que toda la navegación funcione correctamente con el historial del navegador

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/42)

## Repaso y estudio autónomo

El enrutamiento es una de las partes sorprendentemente complicadas del desarrollo web, especialmente a medida que la web pasa de comportamientos de actualización de página a actualizaciones de página de aplicaciones de página única. Lee un poco sobre [cómo el servicio Azure Static Web App](https://learn.microsoft.com/azure/static-web-apps/configuration?WT.mc_id=academic-77807-sagibbon) gestiona el enrutamiento. ¿Puedes explicar por qué son necesarias algunas de las decisiones descritas en ese documento?

**Recursos de aprendizaje adicionales:**
- **Explora** cómo frameworks populares como React Router y Vue Router implementan el enrutamiento del lado del cliente
- **Investiga** las diferencias entre el enrutamiento basado en hash y el enrutamiento mediante la API de historial
- **Aprende** sobre la representación del lado del servidor (SSR) y cómo afecta a las estrategias de enrutamiento
- **Investiga** cómo las aplicaciones web progresivas (PWA) gestionan el enrutamiento y la navegación

## Tarea

[Mejora el enrutamiento](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->