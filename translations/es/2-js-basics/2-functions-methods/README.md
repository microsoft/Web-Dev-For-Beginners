# Fundamentos de JavaScript: métodos y funciones

![Fundamentos de JavaScript - Funciones](../../../../translated_images/es/webdev101-js-functions.be049c4726e94f8b.webp)
> Apunte visual de [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Functions Adventure
    section Foundation
      Function Syntax: 5: You
      Calling Functions: 4: You
      Parameters & Arguments: 5: You
    section Advanced Concepts
      Return Values: 4: You
      Default Parameters: 5: You
      Function Composition: 4: You
    section Modern JavaScript
      Arrow Functions: 5: You
      Anonymous Functions: 4: You
      Higher-Order Functions: 5: You
```

## Cuestionario previo a la lección
[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/9)

Escribir el mismo código una y otra vez es una de las frustraciones más comunes de la programación. Las funciones resuelven este problema al permitirte empaquetar código en bloques reutilizables. Piensa en las funciones como las piezas estandarizadas que hicieron revolucionaria la línea de ensamblaje de Henry Ford: una vez que creas un componente fiable, puedes usarlo donde lo necesites sin tener que reconstruirlo desde cero.

Las funciones te permiten agrupar fragmentos de código para poder reutilizarlos en todo el programa. En lugar de copiar y pegar la misma lógica por todas partes, puedes crear una función una sola vez y llamarla cuando la necesites. Este enfoque mantiene el código organizado y facilita mucho las actualizaciones.

En esta lección, aprenderás a crear tus propias funciones, pasarles información y obtener resultados útiles. Descubrirás la diferencia entre funciones y métodos, aprenderás enfoques de sintaxis modernos y verás cómo las funciones pueden trabajar con otras funciones. Desarrollaremos estos conceptos paso a paso.

[![Métodos y funciones](https://img.youtube.com/vi/XgKsD6Zwvlc/0.jpg)](https://youtube.com/watch?v=XgKsD6Zwvlc "Métodos y funciones")

> 🎥 Haz clic en la imagen de arriba para ver un video sobre métodos y funciones.

> ¡Puedes tomar esta lección en [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-functions/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((JavaScript Functions))
    Basic Concepts
      Declaration
        Traditional syntax
        Arrow function syntax
      Calling
        Using parentheses
        Parentheses required
    Parameters
      Input Values
        Multiple parameters
        Default values
      Arguments
        Values passed in
        Can be any type
    Return Values
      Output Data
        return statement
        Exit function
      Use Results
        Store in variables
        Chain functions
    Advanced Patterns
      Higher-Order
        Functions as parameters
        Callbacks
      Anonymous
        No name needed
        Inline definition
```

## Funciones

Una función es un bloque de código autónomo que realiza una tarea específica. Encapsula lógica que puedes ejecutar cuando la necesites.

En lugar de escribir el mismo código varias veces a lo largo del programa, puedes empaquetarlo en una función y llamar a esa función cuando la necesites. Este enfoque mantiene el código limpio y facilita mucho las actualizaciones. Considera el desafío de mantenimiento que supondría cambiar una lógica dispersa en 20 lugares diferentes de tu código.

Es fundamental asignar nombres descriptivos a las funciones. Una función con un buen nombre comunica claramente su propósito: cuando ves `cancelTimer()`, entiendes de inmediato lo que hace, igual que un botón claramente etiquetado te indica exactamente qué ocurrirá al hacer clic. 

## Crear y llamar a una función

Veamos cómo crear una función. La sintaxis sigue un patrón coherente:

```javascript
function nameOfFunction() { // function definition
 // function definition/body
}
```

Desglosemos esto:
- La palabra clave `function` le dice a JavaScript: «¡Oye, estoy creando una función!»
- `nameOfFunction` es donde le das a la función un nombre descriptivo
- Los paréntesis `()` son donde puedes añadir parámetros (ya llegaremos a eso)
- Las llaves `{}` contienen el código que se ejecuta cuando llamas a la función

Creemos una función de saludo sencilla para verlo en acción:

```javascript
function displayGreeting() {
  console.log('Hello, world!');
}
```

Esta función imprime «Hello, world!» en la consola. Una vez que la hayas definido, puedes usarla tantas veces como necesites.

Para ejecutar (o «llamar») la función, escribe su nombre seguido de paréntesis. JavaScript te permite definir la función antes o después de llamarla: el motor de JavaScript se encargará del orden de ejecución.

```javascript
// calling our function
displayGreeting();
```

Cuando ejecutes esta línea, ejecutará todo el código dentro de tu función `displayGreeting` y mostrará «Hello, world!» en la consola del navegador. Puedes llamar a esta función repetidamente.

### 🧠 **Comprobación de fundamentos de funciones: crea tus primeras funciones**

**Veamos cómo te sientes con las funciones básicas:**
- ¿Puedes explicar por qué usamos llaves `{}` en las definiciones de funciones?
- ¿Qué ocurre si escribes `displayGreeting` sin los paréntesis?
- ¿Por qué querrías llamar a la misma función varias veces?

```mermaid
flowchart TD
    A["✏️ Define Function"] --> B["📦 Package Code"]
    B --> C["🏷️ Give it a Name"]
    C --> D["📞 Call When Needed"]
    D --> E["🔄 Reuse Anywhere"]
    
    F["💡 Benefits"] --> F1["No code repetition"]
    F --> F2["Easy to maintain"]
    F --> F3["Clear organization"]
    F --> F4["Easier testing"]
    
    style A fill:#e3f2fd
    style E fill:#e8f5e8
    style F fill:#fff3e0
```

> **Nota:** Has estado usando **métodos** a lo largo de estas lecciones. `console.log()` es un método; básicamente, una función que pertenece al objeto `console`. La diferencia clave es que los métodos están asociados a objetos, mientras que las funciones son independientes. Muchos desarrolladores usan estos términos indistintamente en conversaciones informales.

### Buenas prácticas para las funciones

Aquí tienes algunos consejos para ayudarte a escribir funciones excelentes:

- Pon nombres claros y descriptivos a tus funciones: ¡tu yo del futuro te lo agradecerá!
- Usa **camelCase** para los nombres de varias palabras (como `calculateTotal` en lugar de `calculate_total`)
- Procura que cada función se centre en hacer bien una sola cosa

## Pasar información a una función

Nuestra función `displayGreeting` es limitada: solo puede mostrar «Hello, world!» para todo el mundo. Los parámetros nos permiten hacer que las funciones sean más flexibles y útiles.

Los **parámetros** actúan como marcadores de posición donde puedes insertar distintos valores cada vez que usas la función. De esta manera, la misma función puede trabajar con información diferente en cada llamada.

Al definir la función, enumeras los parámetros entre paréntesis y separas los varios parámetros con comas:

```javascript
function name(param, param2, param3) {

}
```

Cada parámetro actúa como un marcador de posición: cuando alguien llama a la función, proporciona valores reales que se colocan en esos espacios.

Actualicemos nuestra función de saludo para que acepte el nombre de alguien:

```javascript
function displayGreeting(name) {
  const message = `Hello, ${name}!`;
  console.log(message);
}
```

Fíjate en que usamos acentos graves (`` ` ``) y `${}` para insertar el nombre directamente en el mensaje. Esto se llama literal de plantilla y es una forma muy práctica de crear cadenas de texto con variables.

Ahora, cuando llamemos a la función, podemos pasarle cualquier nombre:

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher!" when run
```

JavaScript toma la cadena `'Christopher'`, la asigna al parámetro `name` y crea el mensaje personalizado «Hello, Christopher!»

```mermaid
flowchart LR
    A["🎯 Function Call"] --> B["📥 Parameters"]
    B --> C["⚙️ Function Body"]
    C --> D["📤 Result"]
    
    A1["displayGreeting('Alice')"] --> A
    B1["name = 'Alice'"] --> B
    C1["Template literal\n\`Hello, \${name}!\`"] --> C
    D1["'Hello, Alice!'"] --> D
    
    E["🔄 Parameter Types"] --> E1["Strings"]
    E --> E2["Numbers"]
    E --> E3["Booleans"]
    E --> E4["Objects"]
    E --> E5["Functions"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#f3e5f5
```

## Valores predeterminados

¿Y si queremos que algunos parámetros sean opcionales? ¡Aquí es donde resultan útiles los valores predeterminados!

Supongamos que queremos que las personas puedan personalizar la palabra del saludo, pero que, si no especifican ninguna, usemos «Hello» como alternativa. Puedes establecer valores predeterminados usando el signo igual, igual que al asignar un valor a una variable:

```javascript
function displayGreeting(name, salutation='Hello') {
  console.log(`${salutation}, ${name}`);
}
```

Aquí, `name` sigue siendo obligatorio, pero `salutation` tiene un valor alternativo de `'Hello'` si nadie proporciona un saludo diferente.

Ahora podemos llamar a esta función de dos maneras diferentes:

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher"

displayGreeting('Christopher', 'Hi');
// displays "Hi, Christopher"
```

En la primera llamada, JavaScript usa «Hello», el valor predeterminado, porque no especificamos ningún saludo. En la segunda llamada, usa «Hi», nuestro saludo personalizado. Esta flexibilidad permite adaptar las funciones a distintas situaciones.

### 🎛️ **Dominio de los parámetros: cómo hacer que las funciones sean flexibles**

**Pon a prueba tu comprensión de los parámetros:**
- ¿Cuál es la diferencia entre un parámetro y un argumento?
- ¿Por qué son útiles los valores predeterminados en la programación del mundo real?
- ¿Puedes predecir qué ocurre si pasas más argumentos que parámetros?

```mermaid
stateDiagram-v2
    [*] --> NoParams: function greet() {}
    [*] --> WithParams: function greet(name) {}
    [*] --> WithDefaults: function greet(name, greeting='Hi') {}
    
    NoParams --> Static: Same output always
    WithParams --> Dynamic: Changes with input
    WithDefaults --> Flexible: Optional customization
    
    Static --> [*]
    Dynamic --> [*]
    Flexible --> [*]
    
    note right of WithDefaults
        Most flexible approach
        Backwards compatible
    end note
```

> **Consejo profesional**: Los parámetros predeterminados hacen que tus funciones sean más fáciles de usar. ¡Los usuarios pueden empezar rápidamente con valores predeterminados razonables y personalizarlos cuando lo necesiten!

## Valores de retorno

Hasta ahora, nuestras funciones solo han estado imprimiendo mensajes en la consola, pero ¿y si quieres que una función calcule algo y te devuelva el resultado?

Aquí es donde entran en juego los **valores de retorno**. En lugar de limitarse a mostrar algo, una función puede devolverte un valor que puedes almacenar en una variable o usar en otras partes del código.

Para devolver un valor, usas la palabra clave `return` seguida de lo que quieras devolver:

```javascript
return myVariable;
```

Esto es importante: cuando una función llega a una instrucción `return`, deja de ejecutarse inmediatamente y devuelve ese valor a quien la haya llamado.

Modifiquemos nuestra función de saludo para que devuelva el mensaje en lugar de imprimirlo:

```javascript
function createGreetingMessage(name) {
  const message = `Hello, ${name}`;
  return message;
}
```

Ahora, en lugar de imprimir el saludo, esta función crea el mensaje y nos lo devuelve.

Para usar el valor devuelto, podemos almacenarlo en una variable, como cualquier otro valor:

```javascript
const greetingMessage = createGreetingMessage('Christopher');
```

Ahora `greetingMessage` contiene «Hello, Christopher» y podemos usarlo en cualquier parte del código: para mostrarlo en una página web, incluirlo en un correo electrónico o pasarlo a otra función.

```mermaid
flowchart TD
    A["🔧 Function Processing"] --> B{"return statement?"}
    B -->|Yes| C["📤 Return Value"]
    B -->|No| D["📭 Return undefined"]
    
    C --> E["💾 Store in Variable"]
    C --> F["🔗 Use in Expression"]
    C --> G["📞 Pass to Function"]
    
    D --> H["⚠️ Usually not useful"]
    
    I["📋 Return Value Uses"] --> I1["Calculate results"]
    I --> I2["Validate input"]
    I --> I3["Transform data"]
    I --> I4["Create objects"]
    
    style C fill:#e8f5e8
    style D fill:#ffebee
    style I fill:#e3f2fd
```

### 🔄 **Comprobación de los valores de retorno: cómo obtener resultados**

**Evalúa tu comprensión de los valores de retorno:**
- ¿Qué ocurre con el código que aparece después de una instrucción `return` en una función?
- ¿Por qué suele ser mejor devolver valores que simplemente imprimirlos en la consola?
- ¿Puede una función devolver distintos tipos de valores (cadena, número, booleano)?

```mermaid
pie title "Common Return Value Types"
    "Strings" : 30
    "Numbers" : 25
    "Objects" : 20
    "Booleans" : 15
    "Arrays" : 10
```

> **Idea clave**: Las funciones que devuelven valores son más versátiles porque quien las llama decide qué hacer con el resultado. ¡Esto hace que el código sea más modular y reutilizable!

## Funciones como parámetros de otras funciones

Se pueden pasar funciones como parámetros a otras funciones. Aunque este concepto pueda parecer complejo al principio, es una característica potente que permite patrones de programación flexibles.

Este patrón es muy común cuando quieres decir «cuando ocurra algo, haz esto otro». Por ejemplo, «cuando termine el temporizador, ejecuta este código» o «cuando el usuario haga clic en el botón, llama a esta función».

Veamos `setTimeout`, que es una función integrada que espera una cantidad de tiempo determinada y luego ejecuta código. Tenemos que indicarle qué código debe ejecutar: ¡es el caso perfecto para pasarle una función!

Prueba este código: después de 3 segundos, verás un mensaje:

```javascript
function displayDone() {
  console.log('3 seconds has elapsed');
}
// timer value is in milliseconds
setTimeout(displayDone, 3000);
```

Fíjate en que pasamos `displayDone` (sin paréntesis) a `setTimeout`. No estamos llamando a la función nosotros mismos; se la estamos pasando a `setTimeout` y le decimos: «llama a esta función dentro de 3 segundos».

### Funciones anónimas

A veces necesitas una función para una sola cosa y no quieres darle un nombre. Piénsalo: si solo vas a usar una función una vez, ¿por qué llenar el código con un nombre adicional?

JavaScript te permite crear **funciones anónimas**: funciones sin nombre que puedes definir justo donde las necesitas.

Así podemos reescribir el ejemplo del temporizador usando una función anónima:

```javascript
setTimeout(function() {
  console.log('3 seconds has elapsed');
}, 3000);
```

Esto consigue el mismo resultado, pero la función se define directamente dentro de la llamada a `setTimeout`, sin necesidad de una declaración de función aparte.

### Funciones de flecha

JavaScript moderno ofrece una forma aún más breve de escribir funciones, llamada **funciones de flecha**. Usan `=>` (que parece una flecha, ¿lo pillas?) y son muy populares entre los desarrolladores.

Las funciones de flecha te permiten omitir la palabra clave `function` y escribir código más conciso.

Este es nuestro ejemplo del temporizador usando una función de flecha:

```javascript
setTimeout(() => {
  console.log('3 seconds has elapsed');
}, 3000);
```

`()` es donde irían los parámetros (vacío en este caso), luego viene la flecha `=>` y, por último, el cuerpo de la función entre llaves. Esto ofrece la misma funcionalidad con una sintaxis más concisa.

```mermaid
flowchart LR
    A["📝 Function Styles"] --> B["Traditional"]
    A --> C["Arrow"]
    A --> D["Anonymous"]
    
    B --> B1["function name() {}"]
    B --> B2["Hoisted"]
    B --> B3["Named"]
    
    C --> C1["const name = () => {}"]
    C --> C2["Concise syntax"]
    C --> C3["Modern style"]
    
    D --> D1["function() {}"]
    D --> D2["No name"]
    D --> D3["One-time use"]
    
    E["⏰ When to Use"] --> E1["Traditional: Reusable functions"]
    E --> E2["Arrow: Short callbacks"]
    E --> E3["Anonymous: Event handlers"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Cuándo usar cada enfoque

¿Cuándo deberías usar cada enfoque? Una recomendación práctica: si vas a usar la función varias veces, asígnale un nombre y defínela por separado. Si es para un uso específico, considera una función anónima. Tanto las funciones de flecha como la sintaxis tradicional son opciones válidas, aunque las funciones de flecha son habituales en las bases de código modernas de JavaScript.

### 🎨 **Dominio de los estilos de función: cómo elegir la sintaxis adecuada**

**Pon a prueba tu comprensión de la sintaxis:**
- ¿Cuándo podrías preferir las funciones de flecha a la sintaxis tradicional de funciones?
- ¿Cuál es la principal ventaja de las funciones anónimas?
- ¿Se te ocurre una situación en la que una función con nombre sea mejor que una anónima?

```mermaid
quadrantChart
    title Function Choice Decision Matrix
    x-axis Simple --> Complex
    y-axis One-time use --> Reusable
    quadrant-1 Arrow Functions
    quadrant-2 Named Functions
    quadrant-3 Anonymous Functions
    quadrant-4 Traditional Functions
    
    Event Handlers: [0.3, 0.2]
    Utility Functions: [0.7, 0.8]
    Callbacks: [0.2, 0.3]
    Class Methods: [0.8, 0.7]
    Mathematical Operations: [0.4, 0.6]
```

> **Tendencia moderna**: Las funciones de flecha se están convirtiendo en la opción predeterminada para muchos desarrolladores por su sintaxis concisa, ¡pero las funciones tradicionales siguen teniendo su lugar!

---



## 🚀 Desafío

¿Puedes explicar en una sola oración la diferencia entre funciones y métodos? ¡Inténtalo!

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea una biblioteca de utilidades con funciones matemáticas que muestre distintos conceptos sobre funciones cubiertos en esta lección, incluidos los parámetros, los valores predeterminados, los valores de retorno y las funciones de flecha.

**Instrucción:** Crea un archivo JavaScript llamado `mathUtils.js` que contenga las siguientes funciones:
1. Una función `add` que acepte dos parámetros y devuelva su suma
2. Una función `multiply` con valores predeterminados para los parámetros (el segundo parámetro tiene 1 como valor predeterminado)
3. Una función de flecha `square` que acepte un número y devuelva su cuadrado
4. Una función `calculate` que acepte otra función como parámetro y dos números, y luego aplique la función a esos números
5. Demuestra cómo llamar a cada función con casos de prueba adecuados

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## Cuestionario posterior a la lección
[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/10)

## Repaso y estudio autónomo

Vale la pena [leer un poco más sobre las funciones de flecha](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions), ya que se usan cada vez más en las bases de código. Practica escribir una función y luego reescribirla con esta sintaxis.

## Tarea

[Diversión con funciones](assignment.md)

---

## 🧰 **Resumen de tu kit de herramientas de funciones de JavaScript**

```mermaid
graph TD
    A["🎯 JavaScript Functions"] --> B["📋 Function Declaration"]
    A --> C["📥 Parameters"]
    A --> D["📤 Return Values"]
    A --> E["🎨 Modern Syntax"]
    
    B --> B1["function name() {}"]
    B --> B2["Descriptive naming"]
    B --> B3["Reusable code blocks"]
    
    C --> C1["Input data"]
    C --> C2["Default values"]
    C --> C3["Multiple parameters"]
    
    D --> D1["return statement"]
    D --> D2["Exit function"]
    D --> D3["Pass data back"]
    
    E --> E1["Arrow functions: () =>"]
    E --> E2["Anonymous functions"]
    E --> E3["Higher-order functions"]
    
    F["⚡ Key Benefits"] --> F1["Code reusability"]
    F --> F2["Better organization"]
    F --> F3["Easier testing"]
    F --> F4["Modular design"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Tu cronología para dominar las funciones de JavaScript

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Escribe una función sencilla que devuelva tu número favorito
- [ ] Crea una función con dos parámetros que los sume
- [ ] Prueba a convertir una función tradicional a la sintaxis de función flecha
- [ ] Practica el desafío: explica la diferencia entre funciones y métodos

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y repasa los conceptos que no te hayan quedado claros
- [ ] Construye la biblioteca de utilidades matemáticas del desafío de GitHub Copilot
- [ ] Crea una función que use otra función como parámetro
- [ ] Practica escribir funciones con parámetros predeterminados
- [ ] Experimenta con literales de plantilla en los valores devueltos por funciones

### 📅 **Domina las funciones en una semana**
- [ ] Completa con creatividad la tarea «Diversión con funciones»
- [ ] Refactoriza parte del código repetitivo que hayas escrito para convertirlo en funciones reutilizables
- [ ] Construye una pequeña calculadora usando solo funciones (sin variables globales)
- [ ] Practica las funciones flecha con métodos de arreglos como `map()` y `filter()`
- [ ] Crea una colección de funciones de utilidad para tareas comunes
- [ ] Estudia las funciones de orden superior y los conceptos de programación funcional

### 🌟 **Tu transformación en un mes**
- [ ] Domina conceptos avanzados de funciones, como los cierres y el ámbito
- [ ] Construye un proyecto que use ampliamente la composición de funciones
- [ ] Contribuye al código abierto mejorando la documentación de las funciones
- [ ] Enséñale a alguien más sobre las funciones y los distintos estilos de sintaxis
- [ ] Explora los paradigmas de programación funcional en JavaScript
- [ ] Crea una biblioteca personal de funciones reutilizables para proyectos futuros

### 🏆 **Revisión final de tu dominio de las funciones**

**Celebra tu dominio de las funciones:**
- ¿Cuál es la función más útil que has creado hasta ahora?
- ¿Cómo ha cambiado tu forma de pensar sobre la organización del código al aprender sobre las funciones?
- ¿Qué sintaxis de funciones prefieres y por qué?
- ¿Qué problema del mundo real resolverías escribiendo una función?

```mermaid
journey
    title Your Function Confidence Evolution
    section Today
      Confused by Syntax: 3: You
      Understanding Basics: 4: You
      Writing Simple Functions: 5: You
    section This Week
      Using Parameters: 4: You
      Returning Values: 5: You
      Modern Syntax: 5: You
    section Next Month
      Function Composition: 5: You
      Advanced Patterns: 5: You
      Teaching Others: 5: You
```

> 🎉 **¡Has dominado uno de los conceptos más poderosos de la programación!** Las funciones son los bloques de construcción de programas más grandes. Todas las aplicaciones que crees usarán funciones para organizar, reutilizar y estructurar el código. Ahora entiendes cómo empaquetar la lógica en componentes reutilizables, lo que te convierte en un programador más eficiente y eficaz. ¡Te damos la bienvenida al mundo de la programación modular! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->