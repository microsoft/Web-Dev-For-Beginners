# Crear una aplicación bancaria, parte 2: crear un formulario de inicio de sesión y registro

```mermaid
journey
    title Your Form Development Journey
    section HTML Foundation
      Understand form elements: 3: Student
      Learn input types: 4: Student
      Master accessibility: 4: Student
    section JavaScript Integration
      Handle form submission: 4: Student
      Implement AJAX communication: 5: Student
      Process server responses: 5: Student
    section Validation Systems
      Create multi-layer validation: 5: Student
      Enhance user experience: 5: Student
      Ensure data integrity: 5: Student
```

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/43)

¿Alguna vez has rellenado un formulario en línea y este ha rechazado el formato de tu correo electrónico? ¿O has perdido toda tu información al hacer clic en «Enviar»? Todos hemos vivido estas frustrantes experiencias.

Los formularios son el puente entre tus usuarios y las funciones de tu aplicación. Al igual que los cuidadosos protocolos que usan los controladores del tráfico aéreo para guiar los aviones de forma segura hasta su destino, los formularios bien diseñados ofrecen comentarios claros y evitan errores costosos. En cambio, los formularios deficientes pueden alejar a los usuarios más rápido que un malentendido en un aeropuerto concurrido.

En esta lección, transformaremos tu aplicación bancaria estática en una aplicación interactiva. Aprenderás a crear formularios que validan la entrada del usuario, se comunican con los servidores y ofrecen comentarios útiles. Piensa en ello como crear la interfaz de control que permite a los usuarios navegar por las funciones de tu aplicación.

Al final, tendrás un sistema completo de inicio de sesión y registro con validación que guía a los usuarios hacia el éxito en lugar de la frustración.

```mermaid
mindmap
  root((Form Development))
    HTML Foundation
      Semantic Elements
      Input Types
      Accessibility
      Label Association
    User Experience
      Validation Feedback
      Error Prevention
      Loading States
      Success Messaging
    JavaScript Integration
      Event Handling
      AJAX Communication
      Data Processing
      Error Management
    Validation Layers
      HTML5 Validation
      Client-side Logic
      Server-side Security
      Progressive Enhancement
    Modern Patterns
      Fetch API
      Async/Await
      Form Data API
      Promise Handling
```

## Requisitos previos

Antes de empezar a crear formularios, asegurémonos de que todo esté configurado correctamente. Esta lección continúa justo donde terminó la anterior, así que, si te adelantaste, quizá quieras volver atrás y poner en marcha primero los conceptos básicos.

### Configuración necesaria

| Componente | Estado | Descripción |
|-----------|--------|-------------|
| [Plantillas HTML](../1-template-route/README.md) | ✅ Necesario | Estructura básica de tu aplicación bancaria |
| [Node.js](https://nodejs.org) | ✅ Necesario | Entorno de ejecución de JavaScript para el servidor |
| [Servidor de la API bancaria](../api/README.md) | ✅ Necesario | Servicio de backend para almacenar datos |

> 💡 **Consejo de desarrollo**: Ejecutarás dos servidores independientes al mismo tiempo: uno para la aplicación bancaria de front-end y otro para la API de backend. Esta configuración refleja el desarrollo del mundo real, donde los servicios de front-end y back-end funcionan de manera independiente.

### Configuración del servidor

**Tu entorno de desarrollo incluirá:**
- **Servidor de front-end**: sirve tu aplicación bancaria (normalmente el puerto `3000`)
- **Servidor de API de backend**: gestiona el almacenamiento y la recuperación de datos (puerto `5000`)
- **Ambos servidores** pueden ejecutarse simultáneamente sin conflictos

**Probar la conexión con tu API:**
```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

**¡Si ves la respuesta con la versión de la API, ya puedes continuar!**

---

## Comprender los formularios y controles HTML

Los formularios HTML son la forma en que los usuarios se comunican con tu aplicación web. Piensa en ellos como el sistema de telégrafo que conectaba lugares distantes en el siglo XIX: son el protocolo de comunicación entre la intención del usuario y la respuesta de la aplicación. Cuando se diseñan con cuidado, detectan errores, guían el formato de los datos y ofrecen sugerencias útiles.

Los formularios modernos son mucho más sofisticados que los campos de texto básicos. HTML5 introdujo tipos de entrada especializados que gestionan automáticamente la validación del correo electrónico, el formato de los números y la selección de fechas. Estas mejoras benefician tanto a la accesibilidad como a la experiencia de los usuarios móviles.

### Elementos esenciales de un formulario

**Componentes básicos que todo formulario necesita:**

```html
<!-- Basic form structure -->
<form id="userForm" method="POST">
  <label for="username">Username</label>
  <input id="username" name="username" type="text" required>
  
  <button type="submit">Submit</button>
</form>
```

**Esto es lo que hace este código:**
- **Crea** un contenedor de formulario con un identificador único
- **Especifica** el método HTTP para enviar los datos
- **Asocia** las etiquetas con los campos de entrada para facilitar la accesibilidad
- **Define** un botón de envío para procesar el formulario

### Tipos de entrada y atributos modernos

| Tipo de entrada | Propósito | Ejemplo de uso |
|------------|---------|---------------|
| `text` | Entrada de texto general | `<input type="text" name="username">` |
| `email` | Validación del correo electrónico | `<input type="email" name="email">` |
| `password` | Entrada de texto oculta | `<input type="password" name="password">` |
| `number` | Entrada numérica | `<input type="number" name="balance" min="0">` |
| `tel` | Números de teléfono | `<input type="tel" name="phone">` |

> 💡 **Ventaja de HTML5 moderno**: ¡El uso de tipos de entrada específicos proporciona validación automática, teclados móviles adecuados y mejor compatibilidad con la accesibilidad sin necesidad de JavaScript adicional!

### Tipos y comportamiento de los botones

```html
<!-- Different button behaviors -->
<button type="submit">Save Data</button>     <!-- Submits the form -->
<button type="reset">Clear Form</button>    <!-- Resets all fields -->
<button type="button">Custom Action</button> <!-- No default behavior -->
```

**Esto es lo que hace cada tipo de botón:**
- **Botones de envío**: activan el envío del formulario y mandan los datos al punto de conexión especificado
- **Botones para restablecer**: restauran todos los campos del formulario a su estado inicial
- **Botones normales**: no tienen un comportamiento predeterminado y requieren JavaScript personalizado para funcionar

> ⚠️ **Nota importante**: El elemento `<input>` se cierra a sí mismo y no requiere una etiqueta de cierre. La práctica recomendada moderna es escribir `<input>` sin la barra.

### Crear tu formulario de inicio de sesión

Ahora vamos a crear un formulario práctico de inicio de sesión que demuestra las prácticas modernas para formularios HTML. Empezaremos con una estructura básica y la iremos mejorando con funciones de accesibilidad y validación.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <h2>Login</h2>
    <form id="loginForm" novalidate>
      <div class="form-group">
        <label for="username">Username</label>
        <input id="username" name="user" type="text" required 
               autocomplete="username" placeholder="Enter your username">
      </div>
      <button type="submit">Login</button>
    </form>
  </section>
</template>
```

**Desglose de lo que ocurre aquí:**
- **Estructura** el formulario con elementos semánticos de HTML5
- **Agrupa** elementos relacionados mediante contenedores `div` con clases descriptivas
- **Asocia** las etiquetas con los campos de entrada mediante los atributos `for` y `id`
- **Incluye** atributos modernos como `autocomplete` y `placeholder` para mejorar la experiencia de usuario
- **Añade** `novalidate` para gestionar la validación con JavaScript en lugar de usar los valores predeterminados del navegador

### La importancia de las etiquetas adecuadas

**Por qué las etiquetas son importantes en el desarrollo web moderno:**

```mermaid
graph TD
    A[Label Element] --> B[Screen Reader Support]
    A --> C[Click Target Expansion]
    A --> D[Form Validation]
    A --> E[SEO Benefits]
    
    B --> F[Accessible to all users]
    C --> G[Better mobile experience]
    D --> H[Clear error messaging]
    E --> I[Better search ranking]
```

**Qué permiten las etiquetas adecuadas:**
- **Permiten** que los lectores de pantalla anuncien claramente los campos del formulario
- **Amplían** el área en la que se puede hacer clic (al hacer clic en la etiqueta, el campo de entrada recibe el foco)
- **Mejoran** la facilidad de uso en dispositivos móviles con áreas táctiles más grandes
- **Facilitan** la validación del formulario con mensajes de error significativos
- **Mejoran** el SEO al aportar significado semántico a los elementos del formulario

> 🎯 **Objetivo de accesibilidad**: Cada campo de entrada del formulario debe tener una etiqueta asociada. Esta sencilla práctica hace que tus formularios sean accesibles para todo el mundo, incluidas las personas con discapacidades, y mejora la experiencia de todos los usuarios.

### Crear el formulario de registro

El formulario de registro requiere información más detallada para crear una cuenta de usuario completa. Vamos a crearlo con funciones modernas de HTML5 y accesibilidad mejorada.

```html
<hr/>
<h2>Register</h2>
<form id="registerForm" novalidate>
  <div class="form-group">
    <label for="user">Username</label>
    <input id="user" name="user" type="text" required 
           autocomplete="username" placeholder="Choose a username">
  </div>
  
  <div class="form-group">
    <label for="currency">Currency</label>
    <input id="currency" name="currency" type="text" value="$" 
           required maxlength="3" placeholder="USD, EUR, etc.">
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" placeholder="Personal savings, checking, etc.">
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" value="0" 
           min="0" step="0.01" placeholder="0.00">
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**En el ejemplo anterior, hemos:**
- **Organizado** cada campo en elementos div contenedores para facilitar el estilo y la disposición
- **Añadido** atributos `autocomplete` adecuados para que el navegador pueda autocompletar los campos
- **Incluido** texto de marcador de posición útil para orientar la entrada del usuario
- **Establecido** valores predeterminados razonables mediante el atributo `value`
- **Aplicado** atributos de validación como `required`, `maxlength` y `min`
- **Usado** `type="number"` para el campo de saldo, con compatibilidad para decimales

### Explorar los tipos de entrada y su comportamiento

**Los tipos de entrada modernos ofrecen funciones mejoradas:**

| Función | Ventaja | Ejemplo |
|---------|---------|----------|
| `type="number"` | Teclado numérico en el móvil | Introducción de saldos más sencilla |
| `step="0.01"` | Control de la precisión decimal | Permite incluir centavos en los importes |
| `autocomplete` | Autocompletado del navegador | Completar formularios más rápido |
| `placeholder` | Sugerencias contextuales | Orienta las expectativas del usuario |

> 🎯 **Reto de accesibilidad**: ¡Prueba a navegar por los formularios usando solo el teclado! Usa `Tab` para moverte entre los campos, `Space` para marcar casillas y `Enter` para enviar el formulario. Esta experiencia te ayudará a comprender cómo interactúan con tus formularios los usuarios de lectores de pantalla.

### 🔄 **Pausa para comprobar el aprendizaje**
**Comprender los fundamentos de los formularios**: Antes de implementar JavaScript, asegúrate de comprender:
- ✅ Cómo el HTML semántico crea estructuras de formularios accesibles
- ✅ Por qué los tipos de entrada son importantes para los teclados móviles y la validación
- ✅ La relación entre las etiquetas y los controles del formulario
- ✅ Cómo los atributos del formulario afectan al comportamiento predeterminado del navegador

**Autoevaluación rápida**: ¿Qué ocurre si envías un formulario sin gestionar el envío mediante JavaScript?
*Respuesta: El navegador realiza el envío predeterminado, que suele redirigir a la URL de acción*

**Ventajas de los formularios HTML5**: Los formularios modernos ofrecen:
- **Validación integrada**: comprobación automática del formato del correo electrónico y de los números
- **Optimización para móviles**: teclados adecuados para los distintos tipos de entrada
- **Accesibilidad**: compatibilidad con lectores de pantalla y navegación mediante teclado
- **Mejora progresiva**: funciona incluso cuando JavaScript está desactivado

## Comprender los métodos de envío de formularios

Cuando alguien completa tu formulario y pulsa «Enviar», esos datos tienen que ir a algún sitio, normalmente a un servidor que pueda guardarlos. Hay varias formas de hacerlo, y saber cuál usar puede ahorrarte algunos dolores de cabeza más adelante.

Veamos qué ocurre realmente cuando alguien hace clic en ese botón de envío.

### Comportamiento predeterminado de los formularios

Primero, veamos qué ocurre con el envío básico de un formulario:

**Prueba los formularios actuales:**
1. Haz clic en el botón *Registrarse* del formulario
2. Observa los cambios en la barra de direcciones del navegador
3. Fíjate en cómo se vuelve a cargar la página y los datos aparecen en la URL

![Captura de pantalla del cambio de URL del navegador después de hacer clic en el botón Registrarse](../../../../translated_images/es/click-register.e89a30bf0d4bc9ca.webp)

### Comparación de métodos HTTP

```mermaid
graph TD
    A[Form Submission] --> B{HTTP Method}
    B -->|GET| C[Data in URL]
    B -->|POST| D[Data in Request Body]
    
    C --> E[Visible in address bar]
    C --> F[Limited data size]
    C --> G[Bookmarkable]
    
    D --> H[Hidden from URL]
    D --> I[Large data capacity]
    D --> J[More secure]
```

**Comprender las diferencias:**

| Método | Caso de uso | Ubicación de los datos | Nivel de seguridad | Límite de tamaño |
|--------|----------|---------------|----------------|-------------|
| `GET` | Búsquedas, filtros | Parámetros de URL | Bajo (visible) | ~2000 caracteres |
| `POST` | Cuentas de usuario, datos confidenciales | Cuerpo de la solicitud | Más alto (oculto) | Sin límite práctico |

**Comprender las diferencias fundamentales:**
- **GET**: añade los datos del formulario a la URL como parámetros de consulta (adecuado para operaciones de búsqueda)
- **POST**: incluye los datos en el cuerpo de la solicitud (esencial para la información confidencial)
- **Limitaciones de GET**: restricciones de tamaño, datos visibles, historial del navegador persistente
- **Ventajas de POST**: gran capacidad de datos, protección de la privacidad, compatibilidad con la carga de archivos

> 💡 **Práctica recomendada**: Usa `GET` para formularios de búsqueda y filtros (recuperación de datos), y usa `POST` para el registro de usuarios, el inicio de sesión y la creación de datos.

### Configurar el envío del formulario

Vamos a configurar el formulario de registro para que se comunique correctamente con la API de backend mediante el método POST:

```html
<form id="registerForm" action="//localhost:5000/api/accounts" 
      method="POST" novalidate>
```

**Esto es lo que hace esta configuración:**
- **Dirige** el envío del formulario al punto de conexión de tu API
- **Usa** el método POST para transmitir los datos de forma segura
- **Incluye** `novalidate` para gestionar la validación con JavaScript

### Probar el envío del formulario

**Sigue estos pasos para probar el formulario:**
1. **Completa** el formulario de registro con tu información
2. **Haz clic** en el botón «Crear cuenta»
3. **Observa** la respuesta del servidor en tu navegador

![Ventana del navegador en la dirección localhost:5000/api/accounts, que muestra una cadena JSON con datos del usuario](../../../../translated_images/es/form-post.61de4ca1b964d91a.webp)

**Esto es lo que deberías ver:**
- **El navegador redirige** a la URL del punto de conexión de la API
- **Respuesta JSON** que contiene los datos de la cuenta que acabas de crear
- **Confirmación del servidor** de que la cuenta se creó correctamente

> 🧪 **Hora de experimentar**: Prueba a registrarte de nuevo con el mismo nombre de usuario. ¿Qué respuesta recibes? Esto te ayudará a comprender cómo gestiona el servidor los datos duplicados y las condiciones de error.

### Comprender las respuestas JSON

**Cuando el servidor procesa correctamente tu formulario:**
```json
{
  "user": "john_doe",
  "currency": "$",
  "description": "Personal savings",
  "balance": 100,
  "id": "unique_account_id"
}
```

**Esta respuesta confirma que:**
- **Crea** una cuenta nueva con los datos que has especificado
- **Asigna** un identificador único para consultarla en el futuro
- **Devuelve** toda la información de la cuenta para verificarla
- **Indica** que los datos se guardaron correctamente en la base de datos

## Gestión moderna de formularios con JavaScript

Los envíos tradicionales de formularios provocan que se vuelva a cargar la página completa, de forma parecida a las primeras misiones espaciales, que requerían restablecer por completo los sistemas para corregir el rumbo. Este enfoque interrumpe la experiencia del usuario y hace que se pierda el estado de la aplicación.

La gestión de formularios con JavaScript funciona como los sistemas de guía continua que usan las naves espaciales modernas: realiza ajustes en tiempo real sin perder el contexto de navegación. Podemos interceptar los envíos de formularios, ofrecer comentarios inmediatos, gestionar los errores de forma elegante y actualizar la interfaz según las respuestas del servidor, manteniendo al usuario en la misma posición dentro de la aplicación.

### Por qué evitar que se vuelva a cargar la página

```mermaid
sequenceDiagram
    participant User
    participant SPA
    participant Server
    
    User->>SPA: Submits form
    SPA->>Server: AJAX request
    Server-->>SPA: JSON response
    SPA->>User: Updates interface
    
    Note over User,SPA: No page reload!
```

**Ventajas de gestionar formularios con JavaScript:**
- **Mantiene** el estado de la aplicación y el contexto del usuario
- **Ofrece** comentarios inmediatos e indicadores de carga
- **Permite** la gestión dinámica de errores y la validación
- **Crea** experiencias de usuario fluidas, similares a las de una aplicación
- **Permite** lógica condicional basada en las respuestas del servidor

### Pasar de los formularios tradicionales a los modernos

**Desventajas del enfoque tradicional:**
- **Redirige** a los usuarios fuera de tu aplicación
- **Pierde** el estado y el contexto actuales de la aplicación
- **Requiere** volver a cargar la página completa para operaciones sencillas
- **Ofrece** un control limitado sobre los comentarios al usuario

**Ventajas del enfoque moderno con JavaScript:**
- **Mantiene** a los usuarios dentro de tu aplicación
- **Conserva** todo el estado y los datos de la aplicación
- **Permite** la validación y los comentarios en tiempo real
- **Facilita** la mejora progresiva y la accesibilidad

### Implementar la gestión de formularios con JavaScript

Vamos a sustituir el envío tradicional del formulario por la gestión moderna de eventos con JavaScript:

```html
<!-- Remove the action attribute and add event handling -->
<form id="registerForm" method="POST" novalidate>
```

**Añade la lógica de registro a tu archivo `app.js`:**

```javascript
// Modern event-driven form handling
function register() {
  const registerForm = document.getElementById('registerForm');
  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData);
  const jsonData = JSON.stringify(data);
  
  console.log('Form data prepared:', data);
}

// Attach event listener when the page loads
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission
    register();
  });
});
```

**Desglose de lo que ocurre aquí:**
- **Evita** el envío predeterminado del formulario mediante `event.preventDefault()`
- **Recupera** el elemento del formulario mediante la selección moderna del DOM
- **Extrae** los datos del formulario mediante la potente API `FormData`
- **Convierte** FormData en un objeto simple con `Object.fromEntries()`
- **Serializa** los datos en formato JSON para la comunicación con el servidor
- **Registra** los datos procesados para depuración y verificación

### Comprender la API FormData

**La API FormData ofrece capacidades potentes para gestionar formularios:**

```javascript
// Example of what FormData captures
const formData = new FormData(registerForm);

// FormData automatically captures:
// {
//   "user": "john_doe",
//   "currency": "$", 
//   "description": "Personal account",
//   "balance": "100"
// }
```

**Ventajas de la API FormData:**
- **Recopilación integral**: Captura todos los elementos del formulario, incluidos textos, archivos y entradas complejas
- **Reconocimiento de tipos**: Gestiona automáticamente distintos tipos de entrada sin programación personalizada
- **Eficiencia**: Elimina la recopilación manual de campos con una sola llamada a la API
- **Adaptabilidad**: Mantiene la funcionalidad a medida que evoluciona la estructura del formulario

### Crear la función de comunicación con el servidor

Ahora vamos a crear una función robusta para comunicarnos con el servidor de la API usando patrones modernos de JavaScript:

```javascript
async function createAccount(account) {
  try {
    const response = await fetch('//localhost:5000/api/accounts', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: account
    });
    
    // Check if the response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Account creation failed:', error);
    return { error: error.message || 'Network error occurred' };
  }
}
```

**Comprender JavaScript asíncrono:**

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Fetch as Fetch API
    participant Server as Backend Server
    
    JS->>Fetch: fetch() request
    Fetch->>Server: HTTP POST
    Server-->>Fetch: JSON response
    Fetch-->>JS: await response
    JS->>JS: Process data
```

**Lo que consigue esta implementación moderna:**
- **Usa** `async/await` para escribir código asíncrono legible
- **Incluye** un manejo adecuado de errores con bloques try/catch
- **Comprueba** el estado de la respuesta antes de procesar los datos
- **Establece** encabezados adecuados para la comunicación JSON
- **Proporciona** mensajes de error detallados para la depuración
- **Devuelve** una estructura de datos coherente tanto en casos de éxito como de error

### El poder de la API Fetch moderna

**Ventajas de la API Fetch frente a los métodos antiguos:**

| Característica | Ventaja | Implementación |
|---------|---------|----------------|
| Basada en promesas | Código asíncrono limpio | `await fetch()` |
| Personalización de solicitudes | Control HTTP completo | Encabezados, métodos, cuerpo |
| Gestión de respuestas | Análisis flexible de datos | `.json()`, `.text()`, `.blob()` |
| Manejo de errores | Captura integral de errores | Bloques Try/catch |

> 🎥 **Más información**: [Tutorial de Async/Await](https://youtube.com/watch?v=YwmlRkrxvkk) - Comprende los patrones de JavaScript asíncrono para el desarrollo web moderno.

**Conceptos clave para la comunicación con el servidor:**
- **Las funciones asíncronas** permiten pausar la ejecución mientras esperan las respuestas del servidor
- **La palabra clave await** hace que el código asíncrono se lea como código síncrono
- **La API Fetch** ofrece solicitudes HTTP modernas basadas en promesas
- **El manejo de errores** garantiza que tu aplicación responda adecuadamente a los problemas de red

### Completar la función de registro

Vamos a combinarlo todo en una función de registro completa y lista para producción:

```javascript
async function register() {
  const registerForm = document.getElementById('registerForm');
  const submitButton = registerForm.querySelector('button[type="submit"]');
  
  try {
    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Creating Account...';
    
    // Process form data
    const formData = new FormData(registerForm);
    const jsonData = JSON.stringify(Object.fromEntries(formData));
    
    // Send to server
    const result = await createAccount(jsonData);
    
    if (result.error) {
      console.error('Registration failed:', result.error);
      alert(`Registration failed: ${result.error}`);
      return;
    }
    
    console.log('Account created successfully!', result);
    alert(`Welcome, ${result.user}! Your account has been created.`);
    
    // Reset form after successful registration
    registerForm.reset();
    
  } catch (error) {
    console.error('Unexpected error:', error);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    // Restore button state
    submitButton.disabled = false;
    submitButton.textContent = 'Create Account';
  }
}
```

**Esta implementación mejorada incluye:**
- **Proporciona** comentarios visuales durante el envío del formulario
- **Deshabilita** el botón de envío para evitar envíos duplicados
- **Gestiona** adecuadamente tanto los errores previstos como los imprevistos
- **Muestra** mensajes de éxito y error fáciles de entender
- **Restablece** el formulario después de un registro exitoso
- **Restablece** el estado de la interfaz independientemente del resultado

### Probar tu implementación

**Abre las herramientas de desarrollo del navegador y prueba el registro:**

1. **Abre** la consola del navegador (F12 → pestaña Console)
2. **Completa** el formulario de registro
3. **Haz clic** en "Crear cuenta"
4. **Observa** los mensajes de la consola y los comentarios para el usuario

![Captura de pantalla que muestra un mensaje de registro en la consola del navegador](../../../../translated_images/es/browser-console.efaf0b51aaaf6778.webp)

**Lo que deberías ver:**
- **Aparece** un estado de carga en el botón de envío
- **Los registros de la consola** muestran información detallada sobre el proceso
- **Aparece** un mensaje de éxito cuando se crea la cuenta
- **El formulario se restablece** automáticamente después de enviarlo correctamente

> 🔒 **Consideración de seguridad**: Actualmente, los datos se transmiten por HTTP, que no es seguro para producción. En aplicaciones reales, usa siempre HTTPS para cifrar la transmisión de datos. Obtén más información sobre la [seguridad de HTTPS](https://en.wikipedia.org/wiki/HTTPS) y por qué es esencial para proteger los datos de los usuarios.

### 🔄 **Punto de control pedagógico**
**Integración de JavaScript moderno**: Comprueba tu comprensión del manejo asíncrono de formularios:
- ✅ ¿Cómo cambia `event.preventDefault()` el comportamiento predeterminado del formulario?
- ✅ ¿Por qué la API FormData es más eficiente que la recopilación manual de campos?
- ✅ ¿Cómo mejoran los patrones async/await la legibilidad del código?
- ✅ ¿Qué papel desempeña el manejo de errores en la experiencia del usuario?

**Arquitectura del sistema**: El manejo de formularios demuestra:
- **Programación basada en eventos**: Los formularios responden a las acciones del usuario sin recargar la página
- **Comunicación asíncrona**: Las solicitudes al servidor no bloquean la interfaz de usuario
- **Manejo de errores**: Degradación gradual cuando fallan las solicitudes de red
- **Gestión del estado**: Las actualizaciones de la interfaz reflejan adecuadamente las respuestas del servidor
- **Mejora progresiva**: La funcionalidad básica funciona y JavaScript la mejora

**Patrones profesionales**: Has implementado:
- **Responsabilidad única**: Las funciones tienen objetivos claros y específicos
- **Límites de error**: Los bloques Try/catch evitan que la aplicación se bloquee
- **Comentarios para el usuario**: Estados de carga y mensajes de éxito/error
- **Transformación de datos**: De FormData a JSON para la comunicación con el servidor

## Validación integral de formularios

La validación de formularios evita la frustrante experiencia de descubrir errores solo después del envío. Al igual que los múltiples sistemas redundantes de la Estación Espacial Internacional, una validación eficaz emplea varias capas de comprobaciones de seguridad.

El enfoque óptimo combina la validación del navegador para obtener comentarios inmediatos, la validación de JavaScript para mejorar la experiencia del usuario y la validación del servidor para garantizar la seguridad y la integridad de los datos. Esta redundancia garantiza tanto la satisfacción del usuario como la protección del sistema.

### Comprender las capas de validación

```mermaid
graph TD
    A[User Input] --> B[HTML5 Validation]
    B --> C[Custom JavaScript Validation]
    C --> D[Client-Side Complete]
    D --> E[Server-Side Validation]
    E --> F[Data Storage]
    
    B -->|Invalid| G[Browser Error Message]
    C -->|Invalid| H[Custom Error Display]
    E -->|Invalid| I[Server Error Response]
```

**Estrategia de validación multicapa:**
- **Validación HTML5**: Comprobaciones inmediatas realizadas por el navegador
- **Validación de JavaScript**: Lógica personalizada y experiencia del usuario
- **Validación del servidor**: Comprobaciones finales de seguridad e integridad de los datos
- **Mejora progresiva**: Funciona incluso si JavaScript está deshabilitado

### Atributos de validación HTML5

**Herramientas de validación modernas a tu disposición:**

| Atributo | Propósito | Ejemplo de uso | Comportamiento del navegador |
|-----------|---------|---------------|------------------|
| `required` | Campos obligatorios | `<input required>` | Impide el envío con campos vacíos |
| `minlength`/`maxlength` | Límites de longitud del texto | `<input maxlength="20">` | Aplica límites de caracteres |
| `min`/`max` | Rangos numéricos | `<input min="0" max="1000">` | Valida los límites numéricos |
| `pattern` | Reglas regex personalizadas | `<input pattern="[A-Za-z]+">` | Coincide con formatos específicos |
| `type` | Validación del tipo de datos | `<input type="email">` | Validación específica del formato |

### Estilos de validación con CSS

**Crea comentarios visuales para los estados de validación:**

```css
/* Valid input styling */
input:valid {
  border-color: #28a745;
  background-color: #f8fff9;
}

/* Invalid input styling */
input:invalid {
  border-color: #dc3545;
  background-color: #fff5f5;
}

/* Focus states for better accessibility */
input:focus:valid {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}

input:focus:invalid {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
```

**Lo que consiguen estas señales visuales:**
- **Bordes verdes**: Indican una validación correcta, como las luces verdes del control de misión
- **Bordes rojos**: Señalan errores de validación que requieren atención
- **Resaltados de enfoque**: Proporcionan un contexto visual claro de la ubicación actual de la entrada
- **Estilos coherentes**: Establecen patrones de interfaz predecibles que los usuarios pueden aprender

> 💡 **Consejo profesional**: Usa las pseudoclases CSS `:valid` y `:invalid` para proporcionar comentarios visuales inmediatos mientras los usuarios escriben, creando una interfaz adaptable y útil.

### Implementar una validación integral

Vamos a mejorar tu formulario de registro con una validación sólida que ofrezca una excelente experiencia de usuario y datos de calidad:

```html
<form id="registerForm" method="POST" novalidate>
  <div class="form-group">
    <label for="user">Username <span class="required">*</span></label>
    <input id="user" name="user" type="text" required 
           minlength="3" maxlength="20" 
           pattern="[a-zA-Z0-9_]+" 
           autocomplete="username"
           title="Username must be 3-20 characters, letters, numbers, and underscores only">
    <small class="form-text">Choose a unique username (3-20 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="currency">Currency <span class="required">*</span></label>
    <input id="currency" name="currency" type="text" required 
           value="$" maxlength="3" 
           pattern="[A-Z$€£¥₹]+" 
           title="Enter a valid currency symbol or code">
    <small class="form-text">Currency symbol (e.g., $, €, £)</small>
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" 
           placeholder="Personal savings, checking, etc.">
    <small class="form-text">Optional description (up to 100 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" 
           value="0" min="0" step="0.01" 
           title="Enter a positive number for your starting balance">
    <small class="form-text">Initial account balance (minimum $0.00)</small>
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**Comprender la validación mejorada:**
- **Combina** indicadores de campos obligatorios con descripciones útiles
- **Incluye** atributos `pattern` para validar formatos
- **Proporciona** atributos `title` para accesibilidad e información sobre herramientas
- **Añade** texto de ayuda para orientar la entrada del usuario
- **Usa** una estructura HTML semántica para mejorar la accesibilidad

### Reglas de validación avanzadas

**Lo que consigue cada regla de validación:**

| Campo | Reglas de validación | Ventaja para el usuario |
|-------|------------------|--------------|
| Nombre de usuario | `required`, `minlength="3"`, `maxlength="20"`, `pattern="[a-zA-Z0-9_]+"` | Garantiza identificadores válidos y únicos |
| Moneda | `required`, `maxlength="3"`, `pattern="[A-Z$€£¥₹]+"` | Acepta símbolos de moneda comunes |
| Saldo | `min="0"`, `step="0.01"`, `type="number"` | Evita saldos negativos |
| Descripción | `maxlength="100"` | Límites de longitud razonables |

### Probar el comportamiento de la validación

**Prueba estos escenarios de validación:**
1. **Envía** el formulario con los campos obligatorios vacíos
2. **Introduce** un nombre de usuario de menos de 3 caracteres
3. **Prueba** caracteres especiales en el campo del nombre de usuario
4. **Introduce** un saldo negativo

![Captura de pantalla que muestra el error de validación al intentar enviar el formulario](../../../../translated_images/es/validation-error.8bd23e98d416c22f.webp)

**Lo que observarás:**
- **El navegador muestra** mensajes de validación nativos
- **Los estilos cambian** según los estados `:valid` y `:invalid`
- **Se impide el envío del formulario** hasta que se superen todas las validaciones
- **El enfoque se mueve automáticamente** al primer campo no válido

### Validación del lado del cliente frente a la del lado del servidor

```mermaid
graph LR
    A[Client-Side Validation] --> B[Instant Feedback]
    A --> C[Better UX]
    A --> D[Reduced Server Load]
    
    E[Server-Side Validation] --> F[Security]
    E --> G[Data Integrity]
    E --> H[Business Rules]
    
    A -.-> I[Both Required]
    E -.-> I
```

**Por qué necesitas ambas capas:**
- **Validación del lado del cliente**: Proporciona comentarios inmediatos y mejora la experiencia del usuario
- **Validación del lado del servidor**: Garantiza la seguridad y gestiona reglas de negocio complejas
- **Enfoque combinado**: Crea aplicaciones robustas, fáciles de usar y seguras
- **Mejora progresiva**: Funciona incluso cuando JavaScript está deshabilitado

> 🛡️ **Recordatorio de seguridad**: ¡Nunca confíes únicamente en la validación del lado del cliente! Los usuarios malintencionados pueden eludir las comprobaciones del lado del cliente, por lo que la validación del lado del servidor es esencial para la seguridad y la integridad de los datos.

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Prueba tu formulario con datos no válidos para ver los mensajes de validación
- [ ] Intenta enviar el formulario con JavaScript deshabilitado para ver la validación HTML5
- [ ] Abre las DevTools del navegador e inspecciona los datos del formulario que se envían al servidor
- [ ] Experimenta con distintos tipos de entrada para ver los cambios en el teclado móvil

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y comprende los conceptos de gestión de formularios
- [ ] Implementa el desafío de validación integral con comentarios en tiempo real
- [ ] Añade estilos CSS para crear formularios de aspecto profesional
- [ ] Crea un manejo de errores para nombres de usuario duplicados y errores del servidor
- [ ] Añade campos de confirmación de contraseña con validación de coincidencia

### 📅 **Tu recorrido de una semana para dominar los formularios**
- [ ] Completa la aplicación bancaria con funciones avanzadas para formularios
- [ ] Implementa capacidades de carga de archivos para fotos de perfil o documentos
- [ ] Añade formularios de varios pasos con indicadores de progreso y gestión del estado
- [ ] Crea formularios dinámicos que se adapten según las selecciones del usuario
- [ ] Implementa el guardado automático y la recuperación de formularios para mejorar la experiencia del usuario
- [ ] Añade validaciones avanzadas, como verificación de correo electrónico y formato de números de teléfono

### 🌟 **Tu recorrido de un mes para dominar el desarrollo frontend**
- [ ] Crea aplicaciones de formularios complejas con lógica condicional y flujos de trabajo
- [ ] Aprende a usar bibliotecas y frameworks de formularios para desarrollar con rapidez
- [ ] Domina las pautas de accesibilidad y los principios del diseño inclusivo
- [ ] Implementa la internacionalización y localización para formularios globales
- [ ] Crea bibliotecas reutilizables de componentes de formularios y sistemas de diseño
- [ ] Contribuye a proyectos de formularios de código abierto y comparte las mejores prácticas

## 🎯 Cronograma para dominar el desarrollo de formularios

```mermaid
timeline
    title Form Development & User Experience Learning Progression
    
    section HTML Foundation (15 minutes)
        Semantic Forms: Form elements
                      : Input types
                      : Labels and accessibility
                      : Progressive enhancement
        
    section JavaScript Integration (25 minutes)
        Event Handling: Form submission
                      : Data collection
                      : AJAX communication
                      : Async/await patterns
        
    section Validation Systems (35 minutes)
        Multi-layer Security: HTML5 validation
                            : Client-side logic
                            : Server-side verification
                            : Error handling
        
    section User Experience (45 minutes)
        Interface Polish: Loading states
                        : Success messaging
                        : Error recovery
                        : Accessibility features
        
    section Advanced Patterns (1 week)
        Professional Forms: Dynamic validation
                          : Multi-step workflows
                          : File uploads
                          : Real-time feedback
        
    section Enterprise Skills (1 month)
        Production Applications: Form libraries
                               : Testing strategies
                               : Performance optimization
                               : Security best practices
```

### 🛠️ Resumen de tu conjunto de herramientas para desarrollar formularios

Tras completar esta lección, ahora dominas:
- **Formularios HTML5**: Estructura semántica, tipos de entrada y funciones de accesibilidad
- **Gestión de formularios con JavaScript**: Gestión de eventos, recopilación de datos y comunicación AJAX
- **Arquitectura de validación**: Validación multicapa para la seguridad y la experiencia del usuario
- **Programación asíncrona**: API Fetch moderna y patrones async/await
- **Gestión de errores**: Manejo integral de errores y sistemas de comentarios para el usuario
- **Diseño de la experiencia del usuario**: Estados de carga, mensajes de éxito y recuperación ante errores
- **Mejora progresiva**: Formularios que funcionan en todos los navegadores y con todas las capacidades

**Aplicaciones en el mundo real**: Tus habilidades para desarrollar formularios se aplican directamente a:
- **Aplicaciones de comercio electrónico**: Procesos de pago, registro de cuentas y formularios de pago
- **Software empresarial**: Sistemas de introducción de datos, interfaces de informes y aplicaciones de flujos de trabajo
- **Gestión de contenidos**: Plataformas de publicación, contenido generado por usuarios e interfaces administrativas
- **Aplicaciones financieras**: Interfaces bancarias, plataformas de inversión y sistemas de transacciones
- **Sistemas sanitarios**: Portales para pacientes, programación de citas y formularios de historiales médicos
- **Plataformas educativas**: Inscripción en cursos, herramientas de evaluación y gestión del aprendizaje

**Habilidades profesionales adquiridas**: Ahora puedes:
- **Diseñar** formularios accesibles que funcionen para todos los usuarios, incluidas las personas con discapacidades
- **Implementar** validación segura de formularios que evite la corrupción de datos y las vulnerabilidades de seguridad
- **Crear** interfaces de usuario adaptables que proporcionen comentarios y orientación claros
- **Depurar** interacciones complejas de formularios con las herramientas de desarrollo del navegador y el análisis de red
- **Optimizar** el rendimiento de los formularios mediante estrategias eficientes de gestión y validación de datos

**Conceptos de desarrollo frontend dominados**:
- **Arquitectura basada en eventos**: Gestión de la interacción del usuario y sistemas de respuesta
- **Programación asíncrona**: Comunicación no bloqueante con el servidor y manejo de errores
- **Validación de datos**: Comprobaciones de seguridad e integridad del lado del cliente y del servidor
- **Diseño de la experiencia del usuario**: Interfaces intuitivas que guían a los usuarios hacia el éxito
- **Ingeniería de accesibilidad**: Diseño inclusivo que se adapta a las diversas necesidades de los usuarios

**Siguiente nivel**: ¡Estás listo para explorar bibliotecas avanzadas de formularios, implementar reglas de validación complejas o crear sistemas empresariales de recopilación de datos!

🌟 **Logro desbloqueado**: ¡Has creado un sistema completo de gestión de formularios con validación profesional, manejo de errores y patrones de experiencia del usuario!

---



---

## Desafío del agente GitHub Copilot 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Mejora el formulario de registro con una validación completa del lado del cliente y comentarios para el usuario. Este desafío te ayudará a practicar la validación de formularios, el manejo de errores y la mejora de la experiencia del usuario mediante comentarios interactivos.

**Consigna:** Crea un sistema completo de validación del formulario de registro que incluya: 1) Comentarios de validación en tiempo real para cada campo mientras el usuario escribe, 2) Mensajes de validación personalizados que aparezcan debajo de cada campo de entrada, 3) Un campo de confirmación de contraseña con validación de coincidencia, 4) Indicadores visuales (como marcas de verificación verdes para los campos válidos y advertencias rojas para los no válidos), 5) Un botón de envío que solo se habilite cuando todas las validaciones se hayan superado. Usa atributos de validación de HTML5, CSS para aplicar estilos a los estados de validación y JavaScript para el comportamiento interactivo.

Obtén más información sobre el [modo de agente](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

Muestra un mensaje de error en el HTML si el usuario ya existe.

Este es un ejemplo de cómo podría verse la página de inicio de sesión final después de aplicar algunos estilos:

![Captura de pantalla de la página de inicio de sesión después de añadir estilos CSS](../../../../translated_images/es/result.96ef01f607bf856a.webp)

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/44)

## Repaso y estudio autónomo

Los desarrolladores han sido muy creativos al crear formularios, especialmente en lo que respecta a las estrategias de validación. Descubre diferentes flujos de formularios explorando [CodePen](https://codepen.io); ¿puedes encontrar algunos formularios interesantes e inspiradores?

## Tarea

[Aplica estilos a tu aplicación bancaria](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->