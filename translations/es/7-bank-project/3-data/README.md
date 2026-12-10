# Crear una aplicación bancaria, parte 3: métodos para obtener y usar datos

Piensa en la computadora de la Enterprise en Star Trek: cuando el capitán Picard pregunta por el estado de la nave, la información aparece al instante, sin que toda la interfaz se cierre y se reconstruya. Ese flujo fluido de información es exactamente lo que construiremos aquí con la obtención dinámica de datos.

Ahora mismo, tu aplicación bancaria es como un periódico impreso: informativo, pero estático. Vamos a transformarla en algo más parecido al centro de control de una misión de la NASA, donde los datos fluyen continuamente y se actualizan en tiempo real sin interrumpir el flujo de trabajo del usuario.

Aprenderás a comunicarte con servidores de forma asíncrona, a gestionar datos que llegan en distintos momentos y a transformar información sin procesar en algo significativo para tus usuarios. Esta es la diferencia entre una demostración y un software listo para producción.

## ⚡ Qué puedes hacer en los próximos 5 minutos

**Ruta rápida para desarrolladores ocupados**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Set up API server]
    B --> C[Test fetch with curl]
    C --> D[Create login function]
    D --> E[See data in action]
```

- **Minutos 1-2**: Inicia tu servidor de API (`cd api && npm start`) y prueba la conexión
- **Minuto 3**: Crea una función `getAccount()` básica usando fetch
- **Minuto 4**: Conecta el formulario de inicio de sesión con `action="javascript:login()"`
- **Minuto 5**: Prueba el inicio de sesión y observa cómo aparecen los datos de la cuenta en la consola

**Comandos de prueba rápida**:
```bash
# Verify API is running
curl http://localhost:5000/api

# Test account data fetch
curl http://localhost:5000/api/accounts/test
```

**Por qué es importante**: En 5 minutos, verás la magia de la obtención asíncrona de datos que impulsa todas las aplicaciones web modernas. Esta es la base que hace que las aplicaciones se sientan ágiles y dinámicas.

## 🗺️ Tu recorrido de aprendizaje por las aplicaciones web basadas en datos

```mermaid
journey
    title From Static Pages to Dynamic Applications
    section Understanding the Evolution
      Traditional page reloads: 3: You
      Discover AJAX/SPA benefits: 5: You
      Master Fetch API patterns: 7: You
    section Building Authentication
      Create login functions: 4: You
      Handle async operations: 6: You
      Manage user sessions: 8: You
    section Dynamic UI Updates
      Learn DOM manipulation: 5: You
      Build transaction displays: 7: You
      Create responsive dashboards: 9: You
    section Professional Patterns
      Template-based rendering: 6: You
      Error handling strategies: 7: You
      Performance optimization: 8: You
```

**Tu destino**: Al final de esta lección, comprenderás cómo las aplicaciones web modernas obtienen, procesan y muestran datos dinámicamente, creando las experiencias fluidas que esperamos de las aplicaciones profesionales.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/45)

### Requisitos previos

Antes de profundizar en la obtención de datos, asegúrate de tener listos estos componentes:

- **Lección anterior**: Completa el [formulario de inicio de sesión y registro](../2-forms/README.md); construiremos sobre esta base
- **Servidor local**: Instala [Node.js](https://nodejs.org) y [ejecuta la API del servidor](../api/README.md) para proporcionar los datos de la cuenta
- **Conexión con la API**: Prueba la conexión con tu servidor usando este comando:

```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

Esta prueba rápida garantiza que todos los componentes se comuniquen correctamente:
- Verifica que Node.js se esté ejecutando correctamente en tu sistema
- Confirma que tu servidor de API esté activo y responda
- Comprueba que tu aplicación pueda comunicarse con el servidor (como verificar el contacto por radio antes de una misión)

## 🧠 Descripción general del ecosistema de gestión de datos

```mermaid
mindmap
  root((Data Management))
    Authentication Flow
      Login Process
        Form Validation
        Credential Verification
        Session Management
      User State
        Global Account Object
        Navigation Guards
        Error Handling
    API Communication
      Fetch Patterns
        GET Requests
        POST Requests
        Error Responses
      Data Formats
        JSON Processing
        URL Encoding
        Response Parsing
    Dynamic UI Updates
      DOM Manipulation
        Safe Text Updates
        Element Creation
        Template Cloning
      User Experience
        Real-time Updates
        Error Messages
        Loading States
    Security Considerations
      XSS Prevention
        textContent Usage
        Input Sanitization
        Safe HTML Creation
      CORS Handling
        Cross-Origin Requests
        Header Configuration
        Development Setup
```

**Principio fundamental**: Las aplicaciones web modernas son sistemas de orquestación de datos: coordinan interfaces de usuario, API de servidores y modelos de seguridad del navegador para crear experiencias fluidas y ágiles.

---

## Comprender la obtención de datos en las aplicaciones web modernas

La forma en que las aplicaciones web gestionan los datos ha evolucionado drásticamente en las últimas dos décadas. Comprender esta evolución te ayudará a apreciar por qué las técnicas modernas como AJAX y la Fetch API son tan potentes y por qué se han convertido en herramientas esenciales para los desarrolladores web.

Exploremos cómo funcionaban los sitios web tradicionales en comparación con las aplicaciones dinámicas y ágiles que creamos hoy.

### Aplicaciones tradicionales de varias páginas (MPA)

En los primeros días de la web, cada clic era como cambiar de canal en un televisor antiguo: la pantalla se quedaba en blanco y luego sintonizaba lentamente el nuevo contenido. Esa era la realidad de las primeras aplicaciones web, donde cada interacción implicaba reconstruir toda la página desde cero.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Server
    
    User->>Browser: Clicks link or submits form
    Browser->>Server: Requests new HTML page
    Note over Browser: Page goes blank
    Server->>Browser: Returns complete HTML page
    Browser->>User: Displays new page (flash/reload)
```

![Flujo de actualización en una aplicación de varias páginas](../../../../translated_images/es/mpa.7f7375a1a2d4aa77.webp)

**Por qué este enfoque resultaba torpe:**
- Cada clic implicaba reconstruir toda la página desde cero
- Los usuarios sufrían interrupciones en mitad de lo que estaban haciendo debido a esos molestos parpadeos de página
- Tu conexión a Internet trabajaba horas extra para descargar una y otra vez el mismo encabezado y pie de página
- Las aplicaciones se parecían más a hojear un archivador que a usar software

### Aplicaciones modernas de una sola página (SPA)

AJAX (JavaScript asíncrono y XML) cambió este paradigma por completo. Al igual que el diseño modular de la Estación Espacial Internacional, donde los astronautas pueden reemplazar componentes individuales sin reconstruir toda la estructura, AJAX nos permite actualizar partes específicas de una página web sin volver a cargarla por completo. Aunque su nombre menciona XML, hoy usamos principalmente JSON, pero el principio fundamental sigue siendo el mismo: actualizar solo lo que debe cambiar.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant JavaScript
    participant Server
    
    User->>Browser: Interacts with page
    Browser->>JavaScript: Triggers event handler
    JavaScript->>Server: Fetches only needed data
    Server->>JavaScript: Returns JSON data
    JavaScript->>Browser: Updates specific page elements
    Browser->>User: Shows updated content (no reload)
```

![Flujo de actualización en una aplicación de una sola página](../../../../translated_images/es/spa.268ec73b41f992c2.webp)

**Por qué las SPA se sienten mucho mejor:**
- Solo se actualizan las partes que realmente cambiaron (inteligente, ¿verdad?)
- Se acabaron las interrupciones bruscas: los usuarios mantienen el ritmo
- Menos datos transmitidos significa una carga más rápida
- Todo se siente ágil y dinámico, como las aplicaciones de tu teléfono

### Evolución hacia la Fetch API moderna

Los navegadores modernos ofrecen la [API `Fetch`](https://developer.mozilla.org/docs/Web/API/Fetch_API), que reemplaza a la antigua [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/Using_XMLHttpRequest). Como la diferencia entre usar un telégrafo y enviar correos electrónicos, la Fetch API usa promesas para lograr un código asíncrono más claro y gestiona JSON de forma natural.

| Característica | XMLHttpRequest | Fetch API |
|---------|----------------|----------|
| **Sintaxis** | Basada en devoluciones de llamada complejas | Basada en promesas, más clara |
| **Gestión de JSON** | Requiere análisis manual | Método `.json()` integrado |
| **Gestión de errores** | Información de error limitada | Detalles completos de errores |
| **Compatibilidad moderna** | Compatibilidad con sistemas heredados | Promesas y async/await de ES6+ |

> 💡 **Compatibilidad con navegadores**: Buenas noticias: ¡la Fetch API funciona en todos los navegadores modernos! Si te interesan las versiones específicas, [caniuse.com](https://caniuse.com/fetch) ofrece información completa sobre compatibilidad.
> 
**En resumen:**
- Funciona muy bien en Chrome, Firefox, Safari y Edge (básicamente, dondequiera que estén tus usuarios)
- Solo Internet Explorer necesita ayuda adicional (y, sinceramente, ya es hora de dejarlo atrás)
- Te prepara a la perfección para los elegantes patrones async/await que usaremos más adelante

### Implementar el inicio de sesión de usuarios y la recuperación de datos

Ahora implementaremos el sistema de inicio de sesión que transforma tu aplicación bancaria de una pantalla estática en una aplicación funcional. Como los protocolos de autenticación que se usan en instalaciones militares seguras, verificaremos las credenciales de los usuarios y luego les daremos acceso a sus datos específicos.

Lo construiremos de forma gradual, empezando por la autenticación básica y luego añadiendo las capacidades de obtención de datos.

#### Paso 1: Crear la base de la función de inicio de sesión

Abre tu archivo `app.js` y añade una nueva función `login`. Esta se encargará del proceso de autenticación del usuario:

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
}
```

**Veamos esto en detalle:**
- ¿Esa palabra clave `async`? Le dice a JavaScript: «Oye, puede que esta función tenga que esperar»
- Obtenemos el formulario de la página (nada complicado, simplemente lo buscamos por su ID)
- Luego extraemos lo que el usuario haya escrito como nombre de usuario
- Aquí tienes un truco ingenioso: puedes acceder a cualquier campo de entrada del formulario por su atributo `name`; ¡no hace falta llamar a getElementById por separado!

> 💡 **Patrón de acceso al formulario**: Se puede acceder a cada control del formulario mediante su nombre (establecido en el HTML usando el atributo `name`) como una propiedad del elemento del formulario. Esto ofrece una forma clara y legible de obtener los datos del formulario.

#### Paso 2: Crear la función para obtener los datos de la cuenta

A continuación, crearemos una función específica para recuperar los datos de la cuenta del servidor. Sigue el mismo patrón que tu función de registro, pero se centra en recuperar datos:

```javascript
async function getAccount(user) {
  try {
    const response = await fetch('//localhost:5000/api/accounts/' + encodeURIComponent(user));
    return await response.json();
  } catch (error) {
    return { error: error.message || 'Unknown error' };
  }
}
```

**Esto es lo que hace este código:**
- **Usa** la API moderna `fetch` para solicitar datos de forma asíncrona
- **Construye** una URL de solicitud GET con el parámetro del nombre de usuario
- **Aplica** `encodeURIComponent()` para gestionar de forma segura los caracteres especiales en las URL
- **Convierte** la respuesta al formato JSON para facilitar la manipulación de datos
- **Gestiona** los errores de forma adecuada devolviendo un objeto de error en lugar de fallar

> ⚠️ **Nota de seguridad**: La función `encodeURIComponent()` gestiona los caracteres especiales en las URL. Como los sistemas de codificación usados en las comunicaciones navales, garantiza que tu mensaje llegue exactamente como se pretende y evita que caracteres como «#» o «&» se interpreten de forma incorrecta.
> 
**Por qué es importante:**
- Evita que los caracteres especiales dañen las URL
- Protege contra ataques de manipulación de URL
- Garantiza que tu servidor reciba los datos previstos
- Sigue prácticas de programación seguras

#### Comprender las solicitudes HTTP GET

Puede que esto te sorprenda: cuando usas `fetch` sin opciones adicionales, crea automáticamente una solicitud [`GET`](https://developer.mozilla.org/docs/Web/HTTP/Methods/GET). Esto es perfecto para lo que estamos haciendo: preguntarle al servidor «Oye, ¿puedo ver los datos de la cuenta de este usuario?».

Piensa en las solicitudes GET como una petición amable para tomar prestado un libro de la biblioteca: solicitas ver algo que ya existe. Las solicitudes POST (que usamos para el registro) se parecen más a entregar un libro nuevo para añadirlo a la colección.

| Aspecto | Solicitud GET | Solicitud POST |
|--------|-------------|-------------|
| **Propósito** | Recuperar datos existentes | Enviar datos nuevos al servidor |
| **Parámetros** | En la ruta o cadena de consulta de la URL | En el cuerpo de la solicitud |
| **Almacenamiento en caché** | Los navegadores pueden almacenarlas en caché | Normalmente no se almacenan en caché |
| **Seguridad** | Visibles en la URL y los registros | Ocultos en el cuerpo de la solicitud |

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    
    Note over B,S: GET Request (Data Retrieval)
    B->>S: GET /api/accounts/test
    S-->>B: 200 OK + Account Data
    
    Note over B,S: POST Request (Data Submission)
    B->>S: POST /api/accounts + New Account Data
    S-->>B: 201 Created + Confirmation
    
    Note over B,S: Error Handling
    B->>S: GET /api/accounts/nonexistent
    S-->>B: 404 Not Found + Error Message
```

#### Paso 3: Unirlo todo

Ahora viene la parte satisfactoria: conectemos la función que obtiene los datos de la cuenta con el proceso de inicio de sesión. Aquí es donde todo encaja:

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
  const data = await getAccount(user);

  if (data.error) {
    return console.log('loginError', data.error);
  }

  account = data;
  navigate('/dashboard');
}
```

Esta función sigue una secuencia clara:
- Extrae el nombre de usuario del campo de entrada del formulario
- Solicita al servidor los datos de la cuenta del usuario
- Gestiona los errores que ocurran durante el proceso
- Guarda los datos de la cuenta y, si todo sale bien, navega al panel

> 🎯 **Patrón async/await**: Como `getAccount` es una función asíncrona, usamos la palabra clave `await` para pausar la ejecución hasta que responda el servidor. Esto impide que el código continúe con datos no definidos.

#### Paso 4: Crear un lugar para tus datos

Tu aplicación necesita un lugar donde recordar la información de la cuenta una vez cargada. Piensa en ello como la memoria a corto plazo de tu aplicación: un lugar donde tener a mano los datos del usuario actual. Añade esta línea al principio de tu archivo `app.js`:

```javascript
// This holds the current user's account data
let account = null;
```

**Por qué lo necesitamos:**
- Mantiene los datos de la cuenta accesibles desde cualquier parte de la aplicación
- Empezar con `null` significa «todavía no ha iniciado sesión nadie»
- Se actualiza cuando alguien inicia sesión o se registra correctamente
- Actúa como fuente única de la verdad: no hay confusión sobre quién ha iniciado sesión

#### Paso 5: Conectar el formulario

Ahora conectaremos tu flamante función de inicio de sesión con el formulario HTML. Actualiza la etiqueta del formulario así:

```html
<form id="loginForm" action="javascript:login()">
  <!-- Your existing form inputs -->
</form>
```

**Qué hace este pequeño cambio:**
- Impide que el formulario realice su acción predeterminada de «volver a cargar toda la página»
- En su lugar, llama a tu función personalizada de JavaScript
- Mantiene todo fluido, como en una aplicación de una sola página
- Te da control total sobre lo que ocurre cuando los usuarios hacen clic en «Iniciar sesión»

#### Paso 6: Mejorar la función de registro

Para mantener la coherencia, actualiza tu función `register` para que también guarde los datos de la cuenta y navegue al panel:

```javascript
// Add these lines at the end of your register function
account = result;
navigate('/dashboard');
```

**Esta mejora ofrece:**
- Una transición **fluida** del registro al panel
- Una experiencia de usuario **coherente** entre los flujos de inicio de sesión y registro
- Acceso **inmediato** a los datos de la cuenta tras registrarse correctamente

#### Probar tu implementación

```mermaid
flowchart TD
    A[User enters credentials] --> B[Login function called]
    B --> C[Fetch account data from server]
    C --> D{Data received successfully?}
    D -->|Yes| E[Store account data globally]
    D -->|No| F[Display error message]
    E --> G[Navigate to dashboard]
    F --> H[User stays on login page]
```

**Es hora de ponerlo a prueba:**
1. Crea una cuenta nueva para asegurarte de que todo funcione
2. Prueba a iniciar sesión con esas mismas credenciales
3. Si algo no parece funcionar, echa un vistazo a la consola del navegador (F12)
4. Asegúrate de llegar al panel después de iniciar sesión correctamente

Si algo no funciona, ¡no te preocupes! La mayoría de los problemas se solucionan fácilmente, por ejemplo, corrigiendo errores tipográficos o iniciando el servidor de API.

#### Unas palabras sobre la magia entre orígenes

Quizá te preguntes: «¿Cómo se comunica mi aplicación web con este servidor de API si se ejecutan en puertos diferentes?». ¡Muy buena pregunta! Esto tiene que ver con algo que todo desarrollador web acaba encontrándose tarde o temprano.

> 🔒 **Seguridad entre orígenes**: Los navegadores aplican una «política del mismo origen» para impedir la comunicación no autorizada entre distintos dominios. Como el sistema de control de acceso del Pentágono, verifican que la comunicación esté autorizada antes de permitir la transferencia de datos.
> 
**En nuestra configuración:**
- Tu aplicación web se ejecuta en `localhost:3000` (servidor de desarrollo)
- Tu servidor de API se ejecuta en `localhost:5000` (servidor de backend)
- El servidor de API incluye [encabezados CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) que autorizan explícitamente la comunicación desde tu aplicación web

Esta configuración refleja el desarrollo en el mundo real, donde las aplicaciones de frontend y backend suelen ejecutarse en servidores distintos.

> 📚 **Más información**: Profundiza en las API y la obtención de datos con este completo [módulo de Microsoft Learn sobre las API](https://learn.microsoft.com/training/modules/use-apis-discover-museum-art/?WT.mc_id=academic-77807-sagibbon).

## Dar vida a tus datos en HTML

Ahora haremos que los datos obtenidos sean visibles para los usuarios mediante la manipulación del DOM. Como al revelar fotografías en un cuarto oscuro, tomaremos datos invisibles y los representaremos para que los usuarios puedan verlos e interactuar con ellos.

La manipulación del DOM es la técnica que transforma páginas web estáticas en aplicaciones dinámicas que actualizan su contenido según las interacciones de los usuarios y las respuestas del servidor.

### Elegir la herramienta adecuada para cada tarea

Cuando se trata de actualizar tu HTML con JavaScript, tienes varias opciones. Piensa en ellas como herramientas diferentes en una caja de herramientas: cada una es perfecta para tareas específicas:

| Método | Para qué es ideal | Cuándo usarlo | Nivel de seguridad |
|--------|---------------------|----------------|--------------|
| `textContent` | Mostrar datos de usuario de forma segura | Siempre que muestres texto | ✅ Sólido como una roca |
| `createElement()` + `append()` | Crear diseños complejos | Crear secciones/listas nuevas | ✅ A prueba de todo |
| `innerHTML` | Establecer contenido HTML | ⚠️ Intenta evitarlo | ❌ Arriesgado |

#### La forma segura de mostrar texto: textContent

La propiedad [`textContent`](https://developer.mozilla.org/docs/Web/API/Node/textContent) es tu mejor aliada al mostrar datos de usuario. Es como tener un portero en tu página web: no deja pasar nada dañino:

```javascript
// The safe, reliable way to update text
const balanceElement = document.getElementById('balance');
balanceElement.textContent = account.balance;
```

**Ventajas de textContent:**
- Trata todo como texto sin formato (evita la ejecución de scripts)
- Borra automáticamente el contenido existente
- Es eficiente para actualizaciones de texto simples
- Proporciona protección integrada contra contenido malicioso

#### Crear elementos HTML dinámicos

Para contenido más complejo, combina [`document.createElement()`](https://developer.mozilla.org/docs/Web/API/Document/createElement) con el método [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append):

```javascript
// Safe way to create new elements
const transactionItem = document.createElement('div');
transactionItem.className = 'transaction-item';
transactionItem.textContent = `${transaction.date}: ${transaction.description}`;
container.append(transactionItem);
```

**Cómo funciona este enfoque:**
- **Crea** elementos DOM nuevos mediante programación
- **Mantiene** el control total sobre los atributos y el contenido de los elementos
- **Permite** estructuras de elementos complejas y anidadas
- **Preserva** la seguridad al separar la estructura del contenido

> ⚠️ **Consideración de seguridad**: Aunque [`innerHTML`](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) aparece en muchos tutoriales, puede ejecutar scripts incrustados. Al igual que los protocolos de seguridad del CERN que impiden la ejecución de código no autorizado, usar `textContent` y `createElement` ofrece alternativas más seguras.
> 
**Riesgos de innerHTML:**
- Ejecuta cualquier etiqueta `<script>` en los datos de usuario
- Es vulnerable a ataques de inyección de código
- Crea posibles vulnerabilidades de seguridad
- Las alternativas más seguras que estamos usando ofrecen una funcionalidad equivalente

### Hacer que los errores sean útiles para los usuarios

Actualmente, los errores de inicio de sesión solo aparecen en la consola del navegador, donde los usuarios no pueden verlos. Al igual que la diferencia entre los diagnósticos internos de un piloto y el sistema de información para pasajeros, necesitamos comunicar la información importante a través del canal adecuado.

Mostrar mensajes de error proporciona a los usuarios comentarios inmediatos sobre lo que salió mal y cómo proceder.

#### Paso 1: Añadir un espacio para los mensajes de error

Primero, vamos a darles un lugar a los mensajes de error en tu HTML. Añade esto justo antes del botón de inicio de sesión para que los usuarios lo vean de forma natural:

```html
<!-- This is where error messages will appear -->
<div id="loginError" role="alert"></div>
<button>Login</button>
```

**Qué está pasando aquí:**
- Estamos creando un contenedor vacío que permanece invisible hasta que se necesita
- Está ubicado donde los usuarios suelen mirar después de hacer clic en «Iniciar sesión»
- Ese `role="alert"` es un buen detalle para los lectores de pantalla: le indica a la tecnología de asistencia «¡oye, esto es importante!»
- El `id` único le da a nuestro JavaScript un objetivo fácil de encontrar

#### Paso 2: Crear una práctica función auxiliar

Vamos a crear una pequeña función de utilidad que pueda actualizar el texto de cualquier elemento. Esta es una de esas funciones que se escriben una vez y se usan en todas partes, y que te ahorrarán tiempo:

```javascript
function updateElement(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
}
```

**Ventajas de la función:**
- Interfaz sencilla que solo requiere el ID de un elemento y el contenido de texto
- Localiza y actualiza elementos del DOM de forma segura
- Patrón reutilizable que reduce la duplicación de código
- Mantiene un comportamiento de actualización coherente en toda la aplicación

#### Paso 3: Mostrar los errores donde los usuarios puedan verlos

Ahora vamos a reemplazar ese mensaje oculto en la consola por algo que los usuarios puedan ver. Actualiza tu función de inicio de sesión:

```javascript
// Instead of just logging to console, show the user what's wrong
if (data.error) {
  return updateElement('loginError', data.error);
}
```

**Este pequeño cambio marca una gran diferencia:**
- Los mensajes de error aparecen justo donde los usuarios están mirando
- Se acabaron los fallos silenciosos y misteriosos
- Los usuarios reciben comentarios inmediatos y útiles
- Tu aplicación empieza a parecer profesional y bien pensada

Ahora, cuando pruebes con una cuenta no válida, verás un mensaje de error útil directamente en la página.

![Captura de pantalla que muestra el mensaje de error durante el inicio de sesión](../../../../translated_images/es/login-error.416fe019b36a6327.webp)

#### Paso 4: Ser inclusivos con la accesibilidad

Aquí hay algo genial sobre ese `role="alert"` que añadimos antes: ¡no es solo decorativo! Este pequeño atributo crea lo que se conoce como una [región activa](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions) que anuncia inmediatamente los cambios a los lectores de pantalla:

```html
<div id="loginError" role="alert"></div>
```

**Por qué esto importa:**
- Los usuarios de lectores de pantalla oyen el mensaje de error en cuanto aparece
- Todos reciben la misma información importante, independientemente de cómo naveguen
- Es una forma sencilla de hacer que tu aplicación funcione para más personas
- Demuestra que te importa crear experiencias inclusivas

¡Pequeños detalles como este distinguen a los buenos desarrolladores de los excelentes!

### 🎯 Pausa pedagógica: patrones de autenticación

**Pausa y reflexión**: Acabas de implementar un flujo de autenticación completo. Este es un patrón fundamental del desarrollo web.

**Autoevaluación rápida**:
- ¿Puedes explicar por qué usamos async/await para las llamadas a la API?
- ¿Qué ocurriría si olvidáramos la función `encodeURIComponent()`?
- ¿Cómo mejora nuestra gestión de errores la experiencia del usuario?

**Conexión con el mundo real**: Los patrones que has aprendido aquí (obtención de datos asíncrona, gestión de errores, comentarios para los usuarios) se utilizan en todas las principales aplicaciones web, desde redes sociales hasta sitios de comercio electrónico. ¡Estás desarrollando habilidades de nivel profesional!

**Pregunta de desafío**: ¿Cómo podrías modificar este sistema de autenticación para gestionar varios roles de usuario (cliente, administrador, cajero)? Piensa en los cambios necesarios en la estructura de datos y la interfaz de usuario.

#### Paso 5: Aplicar el mismo patrón al registro

Para mantener la coherencia, implementa la misma gestión de errores en tu formulario de registro:

1. **Añade** un elemento para mostrar errores en el HTML de registro:
```html
<div id="registerError" role="alert"></div>
```

2. **Actualiza** la función register para que use el mismo patrón para mostrar errores:
```javascript
if (data.error) {
  return updateElement('registerError', data.error);
}
```

**Ventajas de una gestión de errores coherente:**
- **Proporciona** una experiencia de usuario uniforme en todos los formularios
- **Reduce** la carga cognitiva al usar patrones conocidos
- **Simplifica** el mantenimiento con código reutilizable
- **Garantiza** que se cumplan los estándares de accesibilidad en toda la aplicación

## Crear tu panel dinámico

Ahora transformaremos tu panel estático en una interfaz dinámica que muestra datos reales de la cuenta. Al igual que la diferencia entre un horario de vuelos impreso y los paneles de salidas en tiempo real de los aeropuertos, pasamos de la información estática a las pantallas en tiempo real y adaptables.

Usando las técnicas de manipulación del DOM que has aprendido, crearemos un panel que se actualiza automáticamente con la información actual de la cuenta.

### Conocer tus datos

Antes de empezar a construir, echemos un vistazo a los datos que devuelve tu servidor. Cuando alguien inicia sesión correctamente, este es el tesoro de información con el que podrás trabajar:

```json
{
  "user": "test",
  "currency": "$",
  "description": "Test account",
  "balance": 75,
  "transactions": [
    { "id": "1", "date": "2020-10-01", "object": "Pocket money", "amount": 50 },
    { "id": "2", "date": "2020-10-03", "object": "Book", "amount": -10 },
    { "id": "3", "date": "2020-10-04", "object": "Sandwich", "amount": -5 }
  ]
}
```

**Esta estructura de datos proporciona:**
- **`user`**: Ideal para personalizar la experiencia («¡Qué bueno verte de nuevo, Sarah!»)
- **`currency`**: Garantiza que mostremos correctamente las cantidades de dinero
- **`description`**: Un nombre descriptivo para la cuenta
- **`balance`**: El importantísimo saldo actual
- **`transactions`**: El historial completo de transacciones con todos los detalles

¡Todo lo que necesitas para crear un panel bancario de aspecto profesional!

```mermaid
flowchart TD
    A[User Login] --> B[Fetch Account Data]
    B --> C{Data Valid?}
    C -->|Yes| D[Store in Global Variable]
    C -->|No| E[Show Error Message]
    D --> F[Navigate to Dashboard]
    F --> G[Update UI Elements]
    G --> H[Display Balance]
    G --> I[Show Description]
    G --> J[Render Transactions]
    J --> K[Create Table Rows]
    K --> L[Format Currency]
    L --> M[User Sees Live Data]
```

> 💡 **Consejo profesional**: ¿Quieres ver tu panel en acción enseguida? Usa el nombre de usuario `test` al iniciar sesión: ya incluye datos de ejemplo, así que podrás ver todo en funcionamiento sin tener que crear transacciones primero.
> 
**Por qué es práctico usar la cuenta de prueba:**
- Incluye datos de ejemplo realistas
- Es perfecta para ver cómo se muestran las transacciones
- Es ideal para probar las funciones de tu panel
- Te evita tener que crear datos ficticios manualmente

### Crear los elementos de visualización del panel

Vamos a crear la interfaz de tu panel paso a paso, empezando con la información resumida de la cuenta y luego pasando a funciones más complejas, como las listas de transacciones.

#### Paso 1: Actualizar la estructura HTML

Primero, reemplaza la sección estática «Saldo» por elementos de marcador de posición dinámicos que tu JavaScript pueda rellenar:

```html
<section>
  Balance: <span id="balance"></span><span id="currency"></span>
</section>
```

A continuación, añade una sección para la descripción de la cuenta. Como esta sirve de título para el contenido del panel, usa HTML semántico:

```html
<h2 id="description"></h2>
```

**Cómo entender la estructura HTML:**
- **Usa** elementos `<span>` separados para el saldo y la moneda, lo que permite controlarlos individualmente
- **Aplica** IDs únicos a cada elemento para que JavaScript pueda seleccionarlos
- **Sigue** las convenciones del HTML semántico usando `<h2>` para la descripción de la cuenta
- **Crea** una jerarquía lógica para los lectores de pantalla y el SEO

> ✅ **Información sobre accesibilidad**: La descripción de la cuenta funciona como título del contenido del panel, así que está marcada semánticamente como encabezado. Obtén más información sobre cómo la [estructura de encabezados](https://webaim.org/techniques/semanticstructure/) influye en la accesibilidad. ¿Puedes identificar otros elementos de tu página que podrían beneficiarse de las etiquetas de encabezado?

#### Paso 2: Crear la función de actualización del panel

Ahora crea una función que rellene tu panel con datos reales de la cuenta:

```javascript
function updateDashboard() {
  if (!account) {
    return navigate('/login');
  }

  updateElement('description', account.description);
  updateElement('balance', account.balance.toFixed(2));
  updateElement('currency', account.currency);
}
```

**Esto es lo que hace esta función, paso a paso:**
- **Valida** que existan datos de la cuenta antes de continuar
- **Redirige** a los usuarios no autenticados a la página de inicio de sesión
- **Actualiza** la descripción de la cuenta usando la función reutilizable `updateElement`
- **Da formato** al saldo para que siempre muestre dos decimales
- **Muestra** el símbolo de moneda adecuado

> 💰 **Formato del dinero**: ¡El método [`toFixed(2)`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) es un salvavidas! Garantiza que el saldo siempre parezca una cantidad de dinero real: «75.00» en lugar de solo «75». Tus usuarios agradecerán ver un formato monetario familiar.

#### Paso 3: Asegurarse de que el panel se actualice

Para asegurarnos de que el panel se actualice con los datos actuales cada vez que alguien lo visite, tenemos que conectarlo con tu sistema de navegación. Si completaste la [tarea de la lección 1](../1-template-route/assignment.md), esto te resultará familiar. Si no, no te preocupes: esto es lo que necesitas:

Añade esto al final de tu función `updateRoute()`:

```javascript
if (typeof route.init === 'function') {
  route.init();
}
```

Luego actualiza tus rutas para incluir la inicialización del panel:

```javascript
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard', init: updateDashboard }
};
```

**Qué hace esta ingeniosa configuración:**
- Comprueba si una ruta tiene código de inicialización especial
- Ejecuta ese código automáticamente cuando se carga la ruta
- Garantiza que tu panel siempre muestre datos nuevos y actualizados
- Mantiene la lógica de navegación limpia y organizada

#### Probar tu panel

Después de implementar estos cambios, prueba tu panel:

1. **Inicia sesión** con una cuenta de prueba
2. **Verifica** que te redirijan al panel
3. **Comprueba** que la descripción de la cuenta, el saldo y la moneda se muestren correctamente
4. **Prueba a cerrar sesión y volver a iniciarla** para asegurarte de que los datos se actualicen correctamente

¡Tu panel debería mostrar ahora información dinámica de la cuenta que se actualiza según los datos del usuario que ha iniciado sesión!

## Crear listas de transacciones inteligentes con plantillas

En lugar de crear manualmente el HTML de cada transacción, usaremos plantillas para generar automáticamente un formato uniforme. Al igual que los componentes estandarizados que se usan en la fabricación de naves espaciales, las plantillas garantizan que cada fila de transacción tenga la misma estructura y apariencia.

Esta técnica se adapta eficazmente desde unas pocas transacciones hasta miles, manteniendo un rendimiento y una presentación uniformes.

```mermaid
graph LR
    A[HTML Template] --> B[JavaScript Clone]
    B --> C[Populate with Data]
    C --> D[Add to Fragment]
    D --> E[Batch Insert to DOM]
    
    subgraph "Performance Benefits"
        F[Single DOM Update]
        G[Consistent Formatting]
        H[Reusable Pattern]
    end
    
    E --> F
    E --> G
    E --> H
```

```mermaid
flowchart LR
    A[Transaction Data] --> B[HTML Template]
    B --> C[Clone Template]
    C --> D[Populate with Data]
    D --> E[Add to DOM]
    E --> F[Repeat for Each Transaction]
```

### Paso 1: Crear la plantilla de transacción

Primero, añade una plantilla reutilizable para las filas de transacciones en tu HTML `<body>`:

```html
<template id="transaction">
  <tr>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</template>
```

**Cómo entender las plantillas HTML:**
- **Define** la estructura de una sola fila de la tabla
- **Permanece** invisible hasta que se clona y se rellena con JavaScript
- **Incluye** tres celdas para la fecha, la descripción y el importe
- **Proporciona** un patrón reutilizable para mantener un formato uniforme

### Paso 2: Preparar la tabla para el contenido dinámico

A continuación, añade un `id` al cuerpo de la tabla para que JavaScript pueda seleccionarlo fácilmente:

```html
<tbody id="transactions"></tbody>
```

**Qué permite esto:**
- **Crea** un objetivo claro para insertar filas de transacciones
- **Separa** la estructura de la tabla del contenido dinámico
- **Permite** borrar y volver a rellenar fácilmente los datos de las transacciones

### Paso 3: Crear la función generadora de filas de transacciones

Ahora crea una función que transforme los datos de las transacciones en elementos HTML:

```javascript
function createTransactionRow(transaction) {
  const template = document.getElementById('transaction');
  const transactionRow = template.content.cloneNode(true);
  const tr = transactionRow.querySelector('tr');
  tr.children[0].textContent = transaction.date;
  tr.children[1].textContent = transaction.object;
  tr.children[2].textContent = transaction.amount.toFixed(2);
  return transactionRow;
}
```

**Desglose de esta función generadora:**
- **Obtiene** el elemento de plantilla por su ID
- **Clona** el contenido de la plantilla para manipularlo de forma segura
- **Selecciona** la fila de la tabla dentro del contenido clonado
- **Rellena** cada celda con los datos de la transacción
- **Da formato** al importe para mostrar los decimales correctos
- **Devuelve** la fila completa, lista para insertarse

### Paso 4: Generar varias filas de transacciones de forma eficiente

Añade este código a tu función `updateDashboard()` para mostrar todas las transacciones:

```javascript
const transactionsRows = document.createDocumentFragment();
for (const transaction of account.transactions) {
  const transactionRow = createTransactionRow(transaction);
  transactionsRows.appendChild(transactionRow);
}
updateElement('transactions', transactionsRows);
```

**Cómo funciona este enfoque eficiente:**
- **Crea** un fragmento de documento para agrupar operaciones del DOM
- **Recorre** todas las transacciones de los datos de la cuenta
- **Genera** una fila para cada transacción mediante la función generadora
- **Reúne** todas las filas en el fragmento antes de añadirlas al DOM
- **Realiza** una sola actualización del DOM en lugar de múltiples inserciones individuales

> ⚡ **Optimización del rendimiento**: [`document.createDocumentFragment()`](https://developer.mozilla.org/docs/Web/API/Document/createDocumentFragment) funciona como el proceso de ensamblaje de Boeing: los componentes se preparan fuera de la línea principal y luego se instalan como una unidad completa. Este enfoque por lotes minimiza los reflujos del DOM al realizar una sola inserción en lugar de múltiples operaciones individuales.

### Paso 5: Mejora la función de actualización para contenido mixto

Actualmente, tu función `updateElement()` solo maneja contenido de texto. Actualízala para que funcione tanto con texto como con nodos del DOM:

```javascript
function updateElement(id, textOrNode) {
  const element = document.getElementById(id);
  element.textContent = ''; // Removes all children
  element.append(textOrNode);
}
```

**Mejoras clave de esta actualización:**
- **Borra** el contenido existente antes de agregar contenido nuevo
- **Acepta** cadenas de texto o nodos del DOM como parámetros
- **Usa** el método [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) para ofrecer flexibilidad
- **Mantiene** la compatibilidad con versiones anteriores para el uso basado en texto existente

### Pon tu panel a prueba

¡Llegó el momento de la verdad! Veamos tu panel dinámico en acción:

1. Inicia sesión con la cuenta `test` (ya tiene datos de ejemplo)
2. Ve a tu panel
3. Comprueba que las filas de transacciones aparezcan con el formato correcto
4. Asegúrate de que las fechas, descripciones e importes se vean bien

Si todo funciona, ¡deberías ver una lista de transacciones totalmente funcional en tu panel! 🎉

**Lo que has logrado:**
- Creaste un panel que se adapta a cualquier cantidad de datos
- Creaste plantillas reutilizables para mantener un formato coherente
- Implementaste técnicas eficientes de manipulación del DOM
- Desarrollaste una funcionalidad comparable a la de las aplicaciones bancarias de producción

Has transformado correctamente una página web estática en una aplicación web dinámica.

### 🎯 Repaso pedagógico: generación de contenido dinámico

**Comprensión de la arquitectura**: Has implementado una sofisticada canalización de datos a interfaz de usuario que refleja los patrones usados en frameworks como React, Vue y Angular.

**Conceptos clave dominados**:
- **Renderizado basado en plantillas**: crear componentes de interfaz de usuario reutilizables
- **Fragmentos de documento**: optimizar el rendimiento del DOM
- **Manipulación segura del DOM**: prevenir vulnerabilidades de seguridad
- **Transformación de datos**: convertir datos del servidor en interfaces de usuario

**Conexión con la industria**: Estas técnicas conforman la base de los frameworks frontend modernos. El DOM virtual de React, el sistema de plantillas de Vue y la arquitectura de componentes de Angular se basan en estos conceptos fundamentales.

**Pregunta de reflexión**: ¿Cómo ampliarías este sistema para gestionar actualizaciones en tiempo real (como la aparición automática de nuevas transacciones)? Considera los WebSockets o los eventos enviados por el servidor.

---

## 📈 Cronología de tu dominio de la gestión de datos

```mermaid
timeline
    title Data-Driven Development Journey
    
    section Foundation Building
        API Setup & Testing
            : Understand client-server communication
            : Master HTTP request/response cycle
            : Learn debugging techniques
    
    section Authentication Mastery
        Async Function Patterns
            : Write clean async/await code
            : Handle promises effectively
            : Implement error boundaries
        User Session Management
            : Create global state patterns
            : Build navigation guards
            : Design user feedback systems
    
    section Dynamic UI Development
        Safe DOM Manipulation
            : Prevent XSS vulnerabilities
            : Use textContent over innerHTML
            : Create accessibility-friendly interfaces
        Template Systems
            : Build reusable UI components
            : Optimize performance with fragments
            : Scale to handle large datasets
    
    section Professional Patterns
        Production-Ready Code
            : Implement comprehensive error handling
            : Follow security best practices
            : Create maintainable architectures
        Modern Web Standards
            : Master Fetch API patterns
            : Understand CORS configurations
            : Build responsive, accessible UIs
```

**🎓 Hito de graduación**: Has creado correctamente una aplicación web completa basada en datos con patrones modernos de JavaScript. Estas habilidades son directamente aplicables al trabajar con frameworks como React, Vue o Angular.

**🔄 Capacidades de siguiente nivel**:
- Estás listo para explorar frameworks frontend basados en estos conceptos
- Estás preparado para implementar funciones en tiempo real con WebSockets
- Tienes las herramientas para crear aplicaciones web progresivas con capacidades sin conexión
- Tienes una base sólida para aprender patrones avanzados de gestión de estado

## Desafío de agente de GitHub Copilot 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Mejora la aplicación bancaria implementando una función de búsqueda y filtrado de transacciones que permita a los usuarios encontrar transacciones específicas por intervalo de fechas, importe o descripción.

**Prompt:** Crea una función de búsqueda para la aplicación bancaria que incluya: 1) Un formulario de búsqueda con campos de entrada para el intervalo de fechas (desde/hasta), el importe mínimo/máximo y las palabras clave de la descripción de la transacción, 2) Una función `filterTransactions()` que filtre el array account.transactions según los criterios de búsqueda, 3) Actualiza la función `updateDashboard()` para mostrar los resultados filtrados y 4) Agrega un botón «Borrar filtros» para restablecer la vista. Usa métodos modernos de arrays de JavaScript, como `filter()`, y gestiona los casos límite en los que los criterios de búsqueda estén vacíos.

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

¿Listo para llevar tu aplicación bancaria al siguiente nivel? Hagamos que se vea y se sienta como algo que realmente querrías usar. Aquí tienes algunas ideas para despertar tu creatividad:

**Haz que sea atractiva**: Agrega estilos CSS para transformar tu panel funcional en algo visualmente atractivo. Piensa en líneas limpias, buen espaciado e incluso algunas animaciones sutiles.

**Haz que sea adaptable**: Prueba a usar [consultas de medios](https://developer.mozilla.org/docs/Web/CSS/Media_Queries) para crear un [diseño adaptable](https://developer.mozilla.org/docs/Web/Progressive_web_apps/Responsive/responsive_design_building_blocks) que funcione de maravilla en teléfonos, tabletas y computadoras de escritorio. ¡Tus usuarios te lo agradecerán!

**Dale un toque especial**: Considera usar colores para diferenciar las transacciones (verde para ingresos, rojo para gastos), agregar iconos o crear efectos al pasar el cursor que hagan que la interfaz parezca interactiva.

Así podría verse un panel bien acabado:

![Captura de pantalla de un ejemplo del resultado del panel después de aplicarle estilos](../../../../translated_images/es/screen2.123c82a831a1d14a.webp)

No sientas que tienes que reproducirlo exactamente: úsalo como inspiración y hazlo a tu manera.

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/46)

## Tarea

[Refactoriza y comenta tu código](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->