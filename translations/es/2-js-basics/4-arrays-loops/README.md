# Fundamentos de JavaScript: arreglos y bucles

![Fundamentos de JavaScript - Arreglos](../../../../translated_images/es/webdev101-js-arrays.439d7528b8a29455.webp)
> Apunte visual de [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Arrays & Loops Adventure
    section Array Fundamentals
      Creating Arrays: 5: You
      Accessing Elements: 4: You
      Array Methods: 5: You
    section Loop Mastery
      For Loops: 4: You
      While Loops: 5: You
      Modern Syntax: 4: You
    section Data Processing
      Array + Loops: 5: You
      Real-world Applications: 4: You
      Performance Optimization: 5: You
```

## Cuestionario previo a la lección
[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/13)

¿Alguna vez te has preguntado cómo los sitios web llevan la cuenta de los artículos del carrito de compras o muestran la lista de amigos? Ahí es donde entran en juego los arreglos y los bucles. Los arreglos son como contenedores digitales que guardan varios datos, mientras que los bucles te permiten trabajar con todos esos datos de forma eficiente, sin código repetitivo.

Juntos, estos dos conceptos forman los cimientos para gestionar información en tus programas. Aprenderás a pasar de escribir manualmente cada paso a crear código inteligente y eficiente que puede procesar cientos o incluso miles de elementos rápidamente.

Al final de esta lección, comprenderás cómo realizar tareas complejas con datos usando solo unas pocas líneas de código. Exploremos estos conceptos esenciales de programación.

[![Arreglos](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Arreglos")

[![Bucles](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Bucles")

> 🎥 Haz clic en las imágenes de arriba para ver videos sobre arreglos y bucles.

> ¡Puedes tomar esta lección en [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Data Processing))
    Arrays
      Structure
        Square brackets syntax
        Zero-based indexing
        Dynamic sizing
      Operations
        push/pop
        shift/unshift
        indexOf/includes
      Types
        Numbers array
        Strings array
        Mixed types
    Loops
      For Loops
        Counting iterations
        Array processing
        Predictable flow
      While Loops
        Condition-based
        Unknown iterations
        User input
      Modern Syntax
        for...of
        forEach
        Functional methods
    Applications
      Data Analysis
        Statistics
        Filtering
        Transformations
      User Interfaces
        Lists
        Menus
        Galleries
```

## Arreglos

Piensa en los arreglos como un archivador digital: en lugar de guardar un documento en cada cajón, puedes organizar varios elementos relacionados en un único contenedor estructurado. En términos de programación, los arreglos te permiten guardar varios datos en un paquete organizado.

Tanto si estás creando una galería de fotos, gestionando una lista de tareas o llevando la cuenta de los puntajes más altos de un juego, los arreglos sientan las bases para organizar datos. Veamos cómo funcionan.

✅ ¡Los arreglos están por todas partes! ¿Se te ocurre un ejemplo de arreglo de la vida real, como un conjunto de paneles solares?

### Crear arreglos

¡Crear un arreglo es muy sencillo: solo usa corchetes!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**¿Qué está pasando aquí?**
Acabas de crear un contenedor vacío usando esos corchetes `[]`. Piensa en él como un estante vacío de una biblioteca: está listo para guardar los libros que quieras organizar ahí.

También puedes llenar el arreglo con valores iniciales desde el principio:

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**Detalles interesantes:**
- Puedes guardar texto, números o incluso valores verdadero/falso en el mismo arreglo
- Solo separa cada elemento con una coma: ¡así de fácil!
- Los arreglos son perfectos para mantener junta la información relacionada

```mermaid
flowchart LR
    A["📦 Arrays"] --> B["Create [ ]"]
    A --> C["Store Multiple Items"]
    A --> D["Access by Index"]
    
    B --> B1["const arr = []"]
    B --> B2["const arr = [1,2,3]"]
    
    C --> C1["Numbers"]
    C --> C2["Strings"]
    C --> C3["Booleans"]
    C --> C4["Mixed Types"]
    
    D --> D1["arr[0] = first"]
    D --> D2["arr[1] = second"]
    D --> D3["arr[2] = third"]
    
    E["📊 Array Index"] --> E1["Index 0: First"]
    E --> E2["Index 1: Second"]
    E --> E3["Index 2: Third"]
    E --> E4["Index n-1: Last"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Índices de los arreglos

Esto podría parecer inusual al principio: los arreglos numeran sus elementos empezando desde 0, no desde 1. Esta indexación basada en cero tiene sus raíces en el funcionamiento de la memoria de las computadoras; ha sido una convención de programación desde los primeros días de lenguajes como C. Cada posición del arreglo tiene su propio número de dirección, llamado **índice**.

| Índice | Valor | Descripción |
|-------|-------|-------------|
| 0 | "Chocolate" | Primer elemento |
| 1 | "Fresa" | Segundo elemento |
| 2 | "Vainilla" | Tercer elemento |
| 3 | "Pistacho" | Cuarto elemento |
| 4 | "Rocky Road" | Quinto elemento |

✅ ¿Te sorprende que los arreglos empiecen en el índice cero? En algunos lenguajes de programación, los índices empiezan en 1. Hay una historia interesante detrás de esto, que puedes [leer en Wikipedia](https://en.wikipedia.org/wiki/Zero-based_numbering).

**Acceder a los elementos de un arreglo:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**Desglosemos lo que ocurre aquí:**
- **Usa** la notación de corchetes con el número de índice para acceder a los elementos
- **Devuelve** el valor guardado en esa posición específica del arreglo
- **Empieza** a contar desde 0, por lo que el índice del primer elemento es 0

**Modificar elementos de un arreglo:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**En el ejemplo anterior, hemos:**
- **Modificado** el elemento en el índice 4 de "Rocky Road" a "Mantequilla y nuez pecana"
- **Añadido** un nuevo elemento, "Masa de galleta", en el índice 5
- **Ampliado** automáticamente la longitud del arreglo al añadir un elemento más allá de los límites actuales

### Longitud de los arreglos y métodos comunes

Los arreglos incluyen propiedades y métodos integrados que facilitan mucho el trabajo con datos.

**Encontrar la longitud de un arreglo:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**Puntos clave para recordar:**
- **Devuelve** el número total de elementos del arreglo
- **Se actualiza** automáticamente cuando se añaden o eliminan elementos
- **Proporciona** un recuento dinámico útil para los bucles y la validación

**Métodos esenciales de los arreglos:**

```javascript
const fruits = ["apple", "banana", "orange"];

// Add elements
fruits.push("grape");           // Adds to end: ["apple", "banana", "orange", "grape"]
fruits.unshift("strawberry");   // Adds to beginning: ["strawberry", "apple", "banana", "orange", "grape"]

// Remove elements
const lastFruit = fruits.pop();        // Removes and returns "grape"
const firstFruit = fruits.shift();     // Removes and returns "strawberry"

// Find elements
const index = fruits.indexOf("banana"); // Returns 1 (position of "banana")
const hasApple = fruits.includes("apple"); // Returns true
```

**Cómo funcionan estos métodos:**
- **Añade** elementos con `push()` (al final) y `unshift()` (al principio)
- **Elimina** elementos con `pop()` (al final) y `shift()` (al principio)
- **Ubica** elementos con `indexOf()` y comprueba si existen con `includes()`
- **Devuelve** valores útiles, como los elementos eliminados o los índices de posición

✅ ¡Pruébalo tú mismo! Usa la consola de tu navegador para crear y manipular un arreglo propio.

### 🧠 **Comprobación de los fundamentos de los arreglos: organiza tus datos**

**Pon a prueba lo que sabes sobre los arreglos:**
- ¿Por qué crees que los arreglos empiezan a contar desde 0 en lugar de 1?
- ¿Qué ocurre si intentas acceder a un índice que no existe (como `arr[100]` en un arreglo de 5 elementos)?
- ¿Se te ocurren tres situaciones de la vida real en las que los arreglos serían útiles?

```mermaid
stateDiagram-v2
    [*] --> EmptyArray: const arr = []
    EmptyArray --> WithItems: Add elements
    WithItems --> Accessing: Use indexes
    Accessing --> Modifying: Change values
    Modifying --> Processing: Use methods
    
    WithItems --> WithItems: push(), unshift()
    Processing --> Processing: pop(), shift()
    
    note right of Accessing
        Zero-based indexing
        arr[0] = first element
    end note
    
    note right of Processing
        Built-in methods
        Dynamic operations
    end note
```

> **Perspectiva del mundo real**: ¡Los arreglos están por todas partes en la programación! Las noticias de redes sociales, los carritos de compras, las galerías de fotos y las canciones de las listas de reproducción: ¡todos son arreglos tras bambalinas!

## Bucles

Piensa en el famoso castigo de las novelas de Charles Dickens, en el que los estudiantes tenían que escribir repetidamente frases en una pizarra. Imagina que pudieras simplemente decirle a alguien «escribe esta oración 100 veces» y que lo hiciera automáticamente. Eso es exactamente lo que hacen los bucles con tu código.

Los bucles son como tener un asistente incansable que puede repetir tareas sin equivocarse. Tanto si necesitas revisar cada elemento de un carrito de compras como mostrar todas las fotos de un álbum, los bucles gestionan las repeticiones de forma eficiente.

JavaScript ofrece varios tipos de bucles entre los que puedes elegir. Veamos cada uno y entendamos cuándo usarlos.

```mermaid
flowchart TD
    A["🔄 Loop Types"] --> B["For Loop"]
    A --> C["While Loop"]
    A --> D["For...of Loop"]
    A --> E["forEach Method"]
    
    B --> B1["Known iterations"]
    B --> B2["Counter-based"]
    B --> B3["for(init; condition; increment)"]
    
    C --> C1["Unknown iterations"]
    C --> C2["Condition-based"]
    C --> C3["while(condition)"]
    
    D --> D1["Modern ES6+"]
    D --> D2["Array iteration"]
    D --> D3["for(item of array)"]
    
    E --> E1["Functional style"]
    E --> E2["Array method"]
    E --> E3["array.forEach(callback)"]
    
    F["⏰ When to Use"] --> F1["For: Counting, indexes"]
    F --> F2["While: User input, searching"]
    F --> F3["For...of: Simple iteration"]
    F --> F4["forEach: Functional programming"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### Bucle for

El bucle `for` es como programar un temporizador: sabes exactamente cuántas veces quieres que ocurra algo. Está muy organizado y es predecible, por lo que es perfecto cuando trabajas con arreglos o necesitas contar elementos.

**Estructura del bucle for:**

| Componente | Propósito | Ejemplo |
|-----------|---------|----------|
| **Inicialización** | Establece el punto de inicio | `let i = 0` |
| **Condición** | Indica cuándo continuar | `i < 10` |
| **Incremento** | Indica cómo actualizar | `i++` |

```javascript
// Counting from 0 to 9
for (let i = 0; i < 10; i++) {
  console.log(`Count: ${i}`);
}

// More practical example: processing scores
const testScores = [85, 92, 78, 96, 88];
for (let i = 0; i < testScores.length; i++) {
  console.log(`Student ${i + 1}: ${testScores[i]}%`);
}
```

**Esto es lo que ocurre, paso a paso:**
- **Inicializa** la variable de contador `i` en 0 al comienzo
- **Comprueba** la condición `i < 10` antes de cada iteración
- **Ejecuta** el bloque de código cuando la condición es verdadera
- **Incrementa** `i` en 1 después de cada iteración con `i++`
- **Se detiene** cuando la condición se vuelve falsa (cuando `i` llega a 10)

✅ Ejecuta este código en la consola del navegador. ¿Qué ocurre cuando haces pequeños cambios en el contador, la condición o la expresión de iteración? ¿Puedes hacer que se ejecute hacia atrás y cree una cuenta regresiva?

### 🗓️ **Comprobación del dominio del bucle for: repetición controlada**

**Evalúa lo que sabes sobre el bucle for:**
- ¿Cuáles son las tres partes de un bucle for y qué hace cada una?
- ¿Cómo recorrerías un arreglo hacia atrás?
- ¿Qué ocurre si olvidas la parte del incremento (`i++`)?

```mermaid
flowchart TD
    A["🚀 Start For Loop"] --> B["Initialize: let i = 0"]
    B --> C{"Condition: i < array.length?"}
    C -->|true| D["Execute code block"]
    D --> E["Increment: i++"]
    E --> C
    C -->|false| F["✅ Exit loop"]
    
    G["📋 Common Patterns"] --> G1["for(let i=0; i<n; i++)"]
    G --> G2["for(let i=n-1; i>=0; i--)"]
    G --> G3["for(let i=0; i<arr.length; i+=2)"]
    
    style A fill:#e3f2fd
    style F fill:#e8f5e8
    style G fill:#fff3e0
```

> **Sabiduría sobre los bucles**: Los bucles for son perfectos cuando sabes exactamente cuántas veces necesitas repetir algo. ¡Son la opción más habitual para procesar arreglos!

### Bucle while

El bucle `while` es como decir «sigue haciendo esto hasta que...»: quizá no sepas exactamente cuántas veces se ejecutará, pero sabes cuándo detenerte. Es perfecto para cosas como pedirle información a un usuario hasta que te dé lo que necesitas o buscar en datos hasta encontrar lo que buscas.

**Características del bucle while:**
- **Sigue** ejecutándose mientras la condición sea verdadera
- **Requiere** gestionar manualmente las variables de contador
- **Comprueba** la condición antes de cada iteración
- **Corre el riesgo** de crear bucles infinitos si la condición nunca se vuelve falsa

```javascript
// Basic counting example
let i = 0;
while (i < 10) {
  console.log(`While count: ${i}`);
  i++; // Don't forget to increment!
}

// More practical example: processing user input
let userInput = "";
let attempts = 0;
const maxAttempts = 3;

while (userInput !== "quit" && attempts < maxAttempts) {
  userInput = prompt(`Enter 'quit' to exit (attempt ${attempts + 1}):`);
  attempts++;
}

if (attempts >= maxAttempts) {
  console.log("Maximum attempts reached!");
}
```

**Cómo funcionan estos ejemplos:**
- **Gestiona** manualmente la variable de contador `i` dentro del cuerpo del bucle
- **Incrementa** el contador para evitar bucles infinitos
- **Demuestra** un caso de uso práctico con la entrada del usuario y un límite de intentos
- **Incluye** mecanismos de seguridad para evitar una ejecución interminable

### ♾️ **Comprobación de la sabiduría sobre el bucle while: repetición basada en condiciones**

**Pon a prueba lo que sabes sobre el bucle while:**
- ¿Cuál es el principal peligro de usar bucles while?
- ¿Cuándo elegirías un bucle while en lugar de un bucle for?
- ¿Cómo puedes evitar los bucles infinitos?

```mermaid
flowchart LR
    A["🔄 While vs For"] --> B["While Loop"]
    A --> C["For Loop"]
    
    B --> B1["Unknown iterations"]
    B --> B2["Condition-driven"]
    B --> B3["User input, searching"]
    B --> B4["⚠️ Risk: infinite loops"]
    
    C --> C1["Known iterations"]
    C --> C2["Counter-driven"]
    C --> C3["Array processing"]
    C --> C4["✅ Safe: predictable end"]
    
    D["🛡️ Safety Tips"] --> D1["Always modify condition variable"]
    D --> D2["Include escape conditions"]
    D --> D3["Set maximum iteration limits"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
```

> **La seguridad es lo primero**: Los bucles while son potentes, pero requieren una gestión cuidadosa de las condiciones. ¡Asegúrate siempre de que la condición de tu bucle acabe siendo falsa!

### Alternativas modernas para los bucles

JavaScript ofrece una sintaxis moderna para los bucles que puede hacer que tu código sea más legible y menos propenso a errores.

**Bucle for...of (ES6+):**

```javascript
const colors = ["red", "green", "blue", "yellow"];

// Modern approach - cleaner and safer
for (const color of colors) {
  console.log(`Color: ${color}`);
}

// Compare with traditional for loop
for (let i = 0; i < colors.length; i++) {
  console.log(`Color: ${colors[i]}`);
}
```

**Ventajas clave de for...of:**
- **Elimina** la gestión de índices y los posibles errores de desfase
- **Proporciona** acceso directo a los elementos del arreglo
- **Mejora** la legibilidad del código y reduce la complejidad de la sintaxis

**Método forEach:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**Lo que debes saber sobre forEach:**
- **Ejecuta** una función para cada elemento del arreglo
- **Proporciona** tanto el valor del elemento como el índice entre los parámetros
- **No se puede** detener antes de tiempo (a diferencia de los bucles tradicionales)
- **Devuelve** undefined (no crea un arreglo nuevo)

✅ ¿Cuándo elegirías un bucle `for` en lugar de un bucle `while`? Compara los dos ejemplos de [la guía de MDN sobre bucles e iteración](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration). ¿Cuál elegirías para recorrer todos los elementos de un arreglo?

### 🎨 **Comprobación de la sintaxis moderna de bucles: adopta ES6+**

**Evalúa lo que sabes de JavaScript moderno:**
- ¿Qué ventajas tiene `for...of` sobre los bucles for tradicionales?
- ¿En qué casos podrías seguir prefiriendo los bucles for tradicionales?
- ¿Cuál es la diferencia entre `forEach` y `map`?

```mermaid
quadrantChart
    title Loop Selection Guide
    x-axis Traditional --> Modern
    y-axis Simple --> Complex
    quadrant-1 Modern Complex
    quadrant-2 Traditional Complex
    quadrant-3 Traditional Simple
    quadrant-4 Modern Simple
    
    Traditional For: [0.2, 0.7]
    While Loop: [0.3, 0.6]
    For...of: [0.8, 0.3]
    forEach: [0.9, 0.4]
    Array Methods: [0.8, 0.8]
```

> **Tendencia moderna**: La sintaxis de ES6+, como `for...of` y `forEach`, se está convirtiendo en el método preferido para iterar sobre arreglos porque es más clara y menos propensa a errores.

## Bucles y arreglos

Combinar arreglos con bucles ofrece potentes capacidades para procesar datos. Esta combinación es fundamental en muchas tareas de programación, desde mostrar listas hasta calcular estadísticas.

**Procesamiento tradicional de arreglos:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Classic for loop approach
for (let i = 0; i < iceCreamFlavors.length; i++) {
  console.log(`Flavor ${i + 1}: ${iceCreamFlavors[i]}`);
}

// Modern for...of approach
for (const flavor of iceCreamFlavors) {
  console.log(`Available flavor: ${flavor}`);
}
```

**Entendamos cada enfoque:**
- **Usa** la propiedad de longitud del arreglo para determinar el límite del bucle
- **Accede** a los elementos por índice en los bucles for tradicionales
- **Proporciona** acceso directo a los elementos en los bucles for...of
- **Procesa** cada elemento del arreglo exactamente una vez

**Ejemplo práctico de procesamiento de datos:**

```javascript
const studentGrades = [85, 92, 78, 96, 88, 73, 89];
let total = 0;
let highestGrade = studentGrades[0];
let lowestGrade = studentGrades[0];

// Process all grades with a single loop
for (let i = 0; i < studentGrades.length; i++) {
  const grade = studentGrades[i];
  total += grade;
  
  if (grade > highestGrade) {
    highestGrade = grade;
  }
  
  if (grade < lowestGrade) {
    lowestGrade = grade;
  }
}

const average = total / studentGrades.length;
console.log(`Average: ${average.toFixed(1)}`);
console.log(`Highest: ${highestGrade}`);
console.log(`Lowest: ${lowestGrade}`);
```

**Así funciona este código:**
- **Inicializa** variables para llevar la cuenta de la suma y los valores extremos
- **Procesa** cada calificación con un único bucle eficiente
- **Acumula** el total para calcular el promedio
- **Registra** los valores más altos y más bajos durante la iteración
- **Calcula** las estadísticas finales al terminar el bucle

✅ Experimenta con un bucle sobre un arreglo creado por ti en la consola de tu navegador.

```mermaid
flowchart TD
    A["📦 Array Data"] --> B["🔄 Loop Processing"]
    B --> C["📈 Results"]
    
    A1["[85, 92, 78, 96, 88]"] --> A
    
    B --> B1["Calculate total"]
    B --> B2["Find min/max"]
    B --> B3["Count conditions"]
    B --> B4["Transform data"]
    
    C --> C1["Average: 87.8"]
    C --> C2["Highest: 96"]
    C --> C3["Passing: 5/5"]
    C --> C4["Letter grades"]
    
    D["⚡ Processing Patterns"] --> D1["Accumulation (sum)"]
    D --> D2["Comparison (min/max)"]
    D --> D3["Filtering (conditions)"]
    D --> D4["Mapping (transformation)"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#f3e5f5
```

---

## Desafío del agente de GitHub Copilot 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea una función completa de procesamiento de datos que combine arreglos y bucles para analizar un conjunto de datos y generar información útil.

**Instrucción:** Crea una función llamada `analyzeGrades` que reciba un arreglo de objetos con las calificaciones de estudiantes (cada uno con propiedades de nombre y puntaje) y devuelva un objeto con estadísticas que incluyan el puntaje más alto, el puntaje más bajo, el puntaje promedio, la cantidad de estudiantes que aprobaron (puntaje >= 70) y un arreglo con los nombres de los estudiantes cuyo puntaje fue superior al promedio. Usa al menos dos tipos diferentes de bucles en tu solución.

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

JavaScript ofrece varios métodos modernos para arreglos que pueden reemplazar los bucles tradicionales en tareas específicas. Explora [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) y [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**Tu reto:** Refactoriza el ejemplo de calificaciones de estudiantes usando al menos tres métodos diferentes de arreglos. Observa cuánto más limpio y legible queda el código con la sintaxis moderna de JavaScript.

## Cuestionario posterior a la lección
[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/14)


## Repaso y estudio independiente

Los arreglos en JavaScript tienen muchos métodos asociados, que son extremadamente útiles para manipular datos. [Lee sobre estos métodos](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) y prueba algunos (como push, pop, slice y splice) con un arreglo que hayas creado.

## Tarea

[Recorrer un arreglo](assignment.md)

---

## 📊 **Resumen de tus herramientas para arreglos y bucles**

```mermaid
graph TD
    A["🎯 Arrays & Loops Mastery"] --> B["📦 Array Fundamentals"]
    A --> C["🔄 Loop Types"]
    A --> D["🔗 Data Processing"]
    A --> E["🎨 Modern Techniques"]
    
    B --> B1["Creation: [ ]"]
    B --> B2["Indexing: arr[0]"]
    B --> B3["Methods: push, pop"]
    B --> B4["Properties: length"]
    
    C --> C1["For: Known iterations"]
    C --> C2["While: Condition-based"]
    C --> C3["For...of: Direct access"]
    C --> C4["forEach: Functional"]
    
    D --> D1["Statistics calculation"]
    D --> D2["Data transformation"]
    D --> D3["Filtering & searching"]
    D --> D4["Real-time processing"]
    
    E --> E1["Arrow functions"]
    E --> E2["Method chaining"]
    E --> E3["Destructuring"]
    E --> E4["Template literals"]
    
    F["💡 Key Benefits"] --> F1["Efficient data handling"]
    F --> F2["Reduced code repetition"]
    F --> F3["Scalable solutions"]
    F --> F4["Cleaner syntax"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Tu cronograma de dominio de arreglos y bucles

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Crea un arreglo con tus películas favoritas y accede a elementos específicos
- [ ] Escribe un bucle for que cuente del 1 al 10
- [ ] Prueba el reto de métodos modernos de arreglos de la lección
- [ ] Practica la indexación de arreglos en la consola de tu navegador

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y repasa cualquier concepto que te haya resultado difícil
- [ ] Crea el analizador integral de calificaciones del reto de GitHub Copilot
- [ ] Crea un carrito de compras sencillo que permita agregar y quitar artículos
- [ ] Practica cómo convertir entre distintos tipos de bucles
- [ ] Experimenta con métodos de arreglos como `push`, `pop`, `slice` y `splice`

### 📅 **Tu recorrido de procesamiento de datos de una semana**
- [ ] Completa la tarea «Recorrer un arreglo» con mejoras creativas
- [ ] Crea una aplicación de lista de tareas pendientes usando arreglos y bucles
- [ ] Crea una calculadora sencilla de estadísticas para datos numéricos
- [ ] Practica con [los métodos de arreglos de MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ ] Crea una galería de fotos o una interfaz de lista de reproducción de música
- [ ] Explora la programación funcional con `map`, `filter` y `reduce`

### 🌟 **Tu transformación de un mes**
- [ ] Domina las operaciones avanzadas con arreglos y la optimización del rendimiento
- [ ] Crea un panel completo de visualización de datos
- [ ] Contribuye a proyectos de código abierto relacionados con el procesamiento de datos
- [ ] Enseña a otra persona sobre arreglos y bucles con ejemplos prácticos
- [ ] Crea una biblioteca personal de funciones reutilizables para procesar datos
- [ ] Explora algoritmos y estructuras de datos basados en arreglos

### 🏆 **Registro final de campeón del procesamiento de datos**

**Celebra tu dominio de los arreglos y los bucles:**
- ¿Cuál es la operación con arreglos más útil que has aprendido para aplicaciones del mundo real?
- ¿Qué tipo de bucle te resulta más natural y por qué?
- ¿Cómo ha cambiado tu forma de organizar datos al comprender los arreglos y los bucles?
- ¿Qué tarea compleja de procesamiento de datos te gustaría abordar a continuación?

```mermaid
journey
    title Your Data Processing Evolution
    section Today
      Array Confusion: 3: You
      Loop Basics: 4: You
      Index Understanding: 5: You
    section This Week
      Method Mastery: 4: You
      Efficient Processing: 5: You
      Modern Syntax: 5: You
    section Next Month
      Complex Algorithms: 5: You
      Performance Optimization: 5: You
      Teaching Others: 5: You
```

> 📦 **¡Has desbloqueado el poder de organizar y procesar datos!** Los arreglos y los bucles son la base de casi todas las aplicaciones que crearás. Desde listas sencillas hasta análisis de datos complejos, ahora tienes las herramientas para manejar la información de forma eficiente y elegante. Todos los sitios web dinámicos, las aplicaciones móviles y las aplicaciones basadas en datos dependen de estos conceptos fundamentales. ¡Te damos la bienvenida al mundo del procesamiento de datos escalable! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->