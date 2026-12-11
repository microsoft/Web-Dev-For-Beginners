# Conceptos básicos de JavaScript: tomar decisiones

![Conceptos básicos de JavaScript - Tomar decisiones](../../../../translated_images/es/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> Sketchnote de [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Decision-Making Adventure
    section Foundation
      Boolean Values: 5: You
      Comparison Operators: 4: You
      Logical Thinking: 5: You
    section Basic Decisions
      If Statements: 4: You
      If-Else Logic: 5: You
      Switch Statements: 4: You
    section Advanced Logic
      Logical Operators: 5: You
      Complex Conditions: 4: You
      Ternary Expressions: 5: You
```

¿Alguna vez te has preguntado cómo las aplicaciones toman decisiones inteligentes? Por ejemplo, ¿cómo elige un sistema de navegación la ruta más rápida o cómo decide un termostato cuándo encender la calefacción? Este es el concepto fundamental de la toma de decisiones en programación.

Al igual que el motor analítico de Charles Babbage se diseñó para seguir distintas secuencias de operaciones según las condiciones, los programas modernos de JavaScript deben tomar decisiones en función de distintas circunstancias. Esta capacidad de ramificarse y tomar decisiones es lo que transforma el código estático en aplicaciones receptivas e inteligentes.

En esta lección, aprenderás a implementar lógica condicional en tus programas. Exploraremos las instrucciones condicionales, los operadores de comparación y las expresiones lógicas que permiten que tu código evalúe situaciones y responda adecuadamente.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/11)

La capacidad de tomar decisiones y controlar el flujo del programa es un aspecto fundamental de la programación. En esta sección se explica cómo controlar la ruta de ejecución de tus programas JavaScript mediante valores booleanos y lógica condicional.

[![Tomar decisiones](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Tomar decisiones")

> 🎥 Haz clic en la imagen de arriba para ver un video sobre cómo tomar decisiones.

> ¡Puedes seguir esta lección en [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Decision Making))
    Boolean Logic
      true/false
      Comparison results
      Logical expressions
    Conditional Statements
      if statements
        Single condition
        Code execution
      if-else
        Two paths
        Alternative actions
      switch
        Multiple options
        Clean structure
    Operators
      Comparison
        === !== < > <= >=
        Value relationships
      Logical
        && || !
        Combine conditions
    Advanced Patterns
      Ternary
        ? : syntax
        Inline decisions
      Complex Logic
        Nested conditions
        Multiple criteria
```

## Breve repaso de los valores booleanos

Antes de explorar la toma de decisiones, repasemos los valores booleanos de la lección anterior. Estos valores, cuyo nombre proviene del matemático George Boole, representan estados binarios: `true` o `false`. No hay ambigüedades ni términos medios.

Estos valores binarios son la base de toda lógica computacional. En última instancia, cada decisión que toma tu programa se reduce a una evaluación booleana.

Crear variables booleanas es sencillo:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

Esto crea dos variables con valores booleanos explícitos.

✅ Los valores booleanos llevan el nombre del matemático, filósofo y lógico inglés George Boole (1815–1864).

## Operadores de comparación y valores booleanos

En la práctica, rara vez establecerás valores booleanos manualmente. En su lugar, los generarás al evaluar condiciones: «¿Este número es mayor que aquel?» o «¿Estos valores son iguales?».

Los operadores de comparación permiten realizar estas evaluaciones. Comparan valores y devuelven resultados booleanos según la relación entre los operandos.

| Símbolo | Descripción                                                                                                                                                   | Ejemplo            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **Menor que**: Compara dos valores y devuelve el tipo de dato booleano `true` si el valor de la izquierda es menor que el de la derecha                              | `5 < 6 // true`    |
| `<=`   | **Menor o igual que**: Compara dos valores y devuelve el tipo de dato booleano `true` si el valor de la izquierda es menor o igual que el de la derecha      | `5 <= 6 // true`   |
| `>`    | **Mayor que**: Compara dos valores y devuelve el tipo de dato booleano `true` si el valor de la izquierda es mayor que el de la derecha                         | `5 > 6 // false`   |
| `>=`   | **Mayor o igual que**: Compara dos valores y devuelve el tipo de dato booleano `true` si el valor de la izquierda es mayor o igual que el de la derecha | `5 >= 6 // false`  |
| `===`  | **Igualdad estricta**: Compara dos valores y devuelve el tipo de dato booleano `true` si los valores de la derecha y de la izquierda son iguales Y del mismo tipo de dato.       | `5 === 6 // false` |
| `!==`  | **Desigualdad**: Compara dos valores y devuelve el valor booleano opuesto al que devolvería un operador de igualdad estricta                                    | `5 !== 6 // true`  |

✅ Comprueba lo que sabes escribiendo algunas comparaciones en la consola del navegador. ¿Te sorprende alguno de los datos devueltos?

```mermaid
flowchart LR
    A["🔢 Values"] --> B["⚖️ Comparison"]
    B --> C["✅ Boolean Result"]
    
    D["5"] --> E["< 6"]
    E --> F["true"]
    
    G["10"] --> H["=== '10'"]
    H --> I["false"]
    
    J["'hello'"] --> K["!== 'world'"]
    K --> L["true"]
    
    M["📋 Operator Types"] --> M1["Equality: === !=="]
    M --> M2["Relational: < > <= >="]
    M --> M3["Strict vs Loose"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style M fill:#fff3e0
```

### 🧠 **Comprueba tu dominio de las comparaciones: entender la lógica booleana**

**Pon a prueba tus conocimientos sobre las comparaciones:**
- ¿Por qué crees que generalmente se prefiere `===` (igualdad estricta) a `==` (igualdad débil)?
- ¿Puedes predecir qué devuelve `5 === '5'`? ¿Y `5 == '5'`?
- ¿Cuál es la diferencia entre `!==` y `!=`?

```mermaid
stateDiagram-v2
    [*] --> Comparison: Two values
    Comparison --> StrictEqual: === or !==
    Comparison --> Relational: < > <= >=
    
    StrictEqual --> TypeCheck: Check type AND value
    Relational --> NumberCompare: Convert to numbers
    
    TypeCheck --> BooleanResult: true or false
    NumberCompare --> BooleanResult
    
    note right of StrictEqual
        Preferred approach
        No type conversion
    end note
    
    note right of Relational
        Useful for ranges
        Numerical comparisons
    end note
```

> **Consejo profesional**: Usa siempre `===` y `!==` para comprobar la igualdad, a menos que necesites específicamente una conversión de tipos. ¡Así evitarás comportamientos inesperados!

## Instrucción if

La instrucción `if` es como hacer una pregunta en tu código: «Si esta condición es verdadera, haz esto». Probablemente sea la herramienta más importante que usarás para tomar decisiones en JavaScript.

Así funciona:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

La condición va entre paréntesis y, si es `true`, JavaScript ejecuta el código entre llaves. Si es `false`, JavaScript simplemente omite todo ese bloque.

A menudo usarás operadores de comparación para crear estas condiciones. Veamos un ejemplo práctico:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

Como `1000 >= 800` se evalúa como `true`, se ejecuta el código del bloque y se muestra «¡Conseguir una laptop nueva!» en la consola.

```mermaid
flowchart TD
    A["🚀 Program Start"] --> B{"💰 currentMoney >= laptopPrice?"}
    B -->|true| C["🎉 'Getting a new laptop!'"]
    B -->|false| D["⏭️ Skip code block"]
    C --> E["📋 Continue program"]
    D --> E
    
    F["📊 If Statement Structure"] --> F1["if (condition) {"]
    F1 --> F2["  // code to run if true"]
    F2 --> F3["}"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
    style F fill:#e3f2fd
```

## Instrucción if..else

Pero ¿y si quieres que tu programa haga algo diferente cuando la condición es falsa? Ahí es donde entra `else`: es como tener un plan alternativo.

La instrucción `else` te permite decir: «Si esta condición no es verdadera, haz esto otro en su lugar».

```javascript
let currentMoney = 500;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

Como ahora `500 >= 800` es `false`, JavaScript omite el primer bloque y ejecuta el bloque `else` en su lugar. Verás «¡Todavía no puedo permitirme una laptop nueva!» en la consola.

✅ Comprueba que entiendes este código y el siguiente ejecutándolos en la consola del navegador. Cambia los valores de las variables currentMoney y laptopPrice para cambiar el `console.log()` devuelto.

### 🎯 **Comprueba la lógica if-else: rutas alternativas**

**Evalúa tu comprensión de la lógica condicional:**
- ¿Qué ocurre si `currentMoney` es exactamente igual a `laptopPrice`?
- ¿Se te ocurre una situación de la vida real en la que sería útil la lógica if-else?
- ¿Cómo podrías ampliar esto para manejar varios rangos de precios?

```mermaid
flowchart TD
    A["🔍 Evaluate Condition"] --> B{"Condition True?"}
    B -->|Yes| C["📤 Execute IF block"]
    B -->|No| D["📥 Execute ELSE block"]
    
    C --> E["✅ One path taken"]
    D --> E
    
    F["🌐 Real-world Examples"] --> F1["User login status"]
    F --> F2["Age verification"]
    F --> F3["Form validation"]
    F --> F4["Game state changes"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#e3f2fd
    style F fill:#f3e5f5
```

> **Idea clave**: if-else garantiza que se siga exactamente una ruta. ¡Así te aseguras de que tu programa siempre tenga una respuesta para cualquier condición!

## Instrucción switch

A veces necesitas comparar un valor con varias opciones. Aunque podrías encadenar varias instrucciones `if..else`, este enfoque se vuelve complicado. La instrucción `switch` ofrece una estructura más clara para manejar varios valores discretos.

Este concepto se parece a los sistemas de conmutación mecánica que se usaban en las primeras centrales telefónicas: un valor de entrada determina la ruta específica que seguirá la ejecución.

```javascript
switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
    // code block
}
```

Así está estructurado:
- JavaScript evalúa la expresión una vez
- Revisa cada `case` para encontrar una coincidencia
- Cuando encuentra una coincidencia, ejecuta ese bloque de código
- `break` le indica a JavaScript que se detenga y salga del switch
- Si ningún caso coincide, ejecuta el bloque `default` (si lo hay)

```javascript
// Program using switch statement for day of week
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown day";
    break;
}
console.log(`Today is ${dayName}`);
```

En este ejemplo, JavaScript comprueba que `dayNumber` es `2`, encuentra el `case 2` correspondiente, asigna «Tuesday» a `dayName` y luego sale del switch. ¿El resultado? «Today is Tuesday» se registra en la consola.

```mermaid
flowchart TD
    A["📥 switch(expression)"] --> B["🔍 Evaluate once"]
    B --> C{"Match case 1?"}
    C -->|Yes| D["📋 Execute case 1"]
    C -->|No| E{"Match case 2?"}
    E -->|Yes| F["📋 Execute case 2"]
    E -->|No| G{"Match case 3?"}
    G -->|Yes| H["📋 Execute case 3"]
    G -->|No| I["📋 Execute default"]
    
    D --> J["🛑 break"]
    F --> K["🛑 break"]
    H --> L["🛑 break"]
    
    J --> M["✅ Exit switch"]
    K --> M
    L --> M
    I --> M
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style M fill:#e8f5e8
```

✅ Comprueba que entiendes este código y el siguiente ejecutándolos en la consola del navegador. Cambia los valores de la variable a para cambiar el `console.log()` devuelto.

### 🔄 **Domina la instrucción switch: varias opciones**

**Pon a prueba tus conocimientos sobre switch:**
- ¿Qué ocurre si olvidas una instrucción `break`?
- ¿Cuándo usarías `switch` en lugar de varias instrucciones `if-else`?
- ¿Por qué es útil el caso `default`, incluso si crees haber cubierto todas las posibilidades?

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **Práctica recomendada**: Usa `switch` al comparar una variable con varios valores específicos. ¡Usa `if-else` para comprobar rangos o condiciones complejas!

## Operadores lógicos y valores booleanos

Las decisiones complejas suelen requerir evaluar varias condiciones simultáneamente. Así como el álgebra booleana permite a los matemáticos combinar expresiones lógicas, la programación proporciona operadores lógicos para conectar varias condiciones booleanas.

Estos operadores permiten crear lógica condicional sofisticada al combinar evaluaciones sencillas de verdadero/falso.

| Símbolo | Descripción                                                                                     | Ejemplo                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **AND lógico**: Compara dos expresiones booleanas. Devuelve verdadero **solo** si ambos lados son verdaderos | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **OR lógico**: Compara dos expresiones booleanas. Devuelve verdadero si al menos uno de los lados es verdadero     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **NOT lógico**: Devuelve el valor opuesto de una expresión booleana                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

Estos operadores permiten combinar condiciones de formas útiles:
- AND (`&&`) significa que ambas condiciones deben ser verdaderas
- OR (`||`) significa que al menos una condición debe ser verdadera  
- NOT (`!`) invierte verdadero y falso (y viceversa)

```mermaid
flowchart LR
    A["🔗 Logical Operators"] --> B["&& AND"]
    A --> C["|| OR"]
    A --> D["! NOT"]
    
    B --> B1["Both must be true"]
    B --> B2["true && true = true"]
    B --> B3["true && false = false"]
    
    C --> C1["At least one true"]
    C --> C2["true || false = true"]
    C --> C3["false || false = false"]
    
    D --> D1["Flips the value"]
    D --> D2["!true = false"]
    D --> D3["!false = true"]
    
    E["🌍 Real Examples"] --> E1["Age >= 18 && hasLicense"]
    E --> E2["isWeekend || isHoliday"]
    E --> E3["!isLoggedIn"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

## Condiciones y decisiones con operadores lógicos

Veamos estos operadores lógicos en acción con un ejemplo más realista:

```javascript
let currentMoney = 600;
let laptopPrice = 800;
let laptopDiscountPrice = laptopPrice - (laptopPrice * 0.2); // Laptop price at 20 percent off

if (currentMoney >= laptopPrice || currentMoney >= laptopDiscountPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

En este ejemplo, calculamos un precio con un descuento del 20 % (640) y luego evaluamos si los fondos disponibles cubren el precio completo O el precio con descuento. Como 600 alcanza el umbral del precio con descuento de 640, la condición se evalúa como verdadera.

### 🧮 **Comprueba los operadores lógicos: combinar condiciones**

**Pon a prueba tus conocimientos sobre los operadores lógicos:**
- En la expresión `A && B`, ¿qué ocurre si A es falso? ¿Se evalúa siquiera B?
- ¿Se te ocurre una situación en la que necesitarías usar juntos los tres operadores (&&, ||, !)?
- ¿Cuál es la diferencia entre `!user.isActive` y `user.isActive !== true`?

```mermaid
stateDiagram-v2
    [*] --> EvaluateA: A && B
    EvaluateA --> CheckB: A is true
    EvaluateA --> ReturnFalse: A is false
    CheckB --> ReturnTrue: B is true
    CheckB --> ReturnFalse: B is false
    
    [*] --> EvaluateC: A || B
    EvaluateC --> ReturnTrue: A is true
    EvaluateC --> CheckD: A is false
    CheckD --> ReturnTrue: B is true
    CheckD --> ReturnFalse: B is false
    
    note right of EvaluateA
        Short-circuit evaluation:
        If A is false, B is never checked
    end note
```

> **Consejo de rendimiento**: JavaScript usa la «evaluación de cortocircuito»: en `A && B`, si A es falso, ni siquiera se evalúa B. ¡Aprovéchalo!

### Operador de negación

A veces es más fácil pensar en cuándo algo NO es verdadero. Por ejemplo, en vez de preguntar «¿El usuario inició sesión?», quizá quieras preguntar «¿El usuario NO inició sesión?». El operador de signo de exclamación (`!`) invierte la lógica por ti.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

El operador `!` es como decir «lo contrario de...»: si algo es `true`, `!` lo convierte en `false`, y viceversa.

### Expresiones ternarias

Para asignaciones condicionales sencillas, JavaScript ofrece el **operador ternario**. Esta sintaxis concisa permite escribir una expresión condicional en una sola línea, algo útil cuando necesitas asignar uno de dos valores según una condición.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

Se lee como una pregunta: «¿Esta condición es verdadera? Si sí, usa este valor. Si no, usa aquel valor».

Aquí tienes un ejemplo más concreto:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ Tómate un minuto para leer este código varias veces. ¿Entiendes cómo funcionan estos operadores?

Esta línea dice: «¿`firstNumber` es mayor que `secondNumber`? Si sí, coloca `firstNumber` en `biggestNumber`. Si no, coloca `secondNumber` en `biggestNumber`».

El operador ternario es simplemente una forma más breve de escribir la instrucción tradicional `if..else`:

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

Ambos enfoques producen resultados idénticos. El operador ternario es conciso, mientras que la estructura tradicional if-else puede ser más legible para condiciones complejas.

```mermaid
flowchart LR
    A["🤔 Ternary Operator"] --> B["condition ?"]
    B --> C["valueIfTrue :"]
    C --> D["valueIfFalse"]
    
    E["📝 Traditional If-Else"] --> F["if (condition) {"]
    F --> G["  return valueIfTrue"]
    G --> H["} else {"]
    H --> I["  return valueIfFalse"]
    I --> J["}"]
    
    K["⚡ When to Use"] --> K1["Simple assignments"]
    K --> K2["Short conditions"]
    K --> K3["Inline decisions"]
    K --> K4["Return statements"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style K fill:#e8f5e8
```

---



## 🚀 Desafío

Crea un programa primero con operadores lógicos y luego reescríbelo usando una expresión ternaria. ¿Qué sintaxis prefieres?

---

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea una calculadora de calificaciones completa que demuestre varios conceptos de toma de decisiones de esta lección, incluidas las instrucciones if-else, las instrucciones switch, los operadores lógicos y las expresiones ternarias.

**Instrucción:** Escribe un programa JavaScript que reciba la puntuación numérica de un estudiante (0-100) y determine su calificación con letra usando los siguientes criterios:
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: Menos de 60

Requisitos:
1. Usa una instrucción if-else para determinar la calificación con letra
2. Usa operadores lógicos para comprobar si el estudiante aprueba (calificación >= 60) Y tiene honores (calificación >= 90)
3. Usa una instrucción switch para proporcionar comentarios específicos para cada calificación con letra
4. Usa un operador ternario para determinar si el estudiante puede inscribirse en el siguiente curso (calificación >= 70)
5. Incluye validación de entrada para garantizar que la puntuación esté entre 0 y 100

Prueba tu programa con varias puntuaciones, incluidos casos límite como 59, 60, 89, 90 y entradas no válidas.

Obtén más información sobre el [modo agente](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.


## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://ff-quizzes.netlify.app/web/quiz/12)

## Repaso y estudio autodidacta

Lee más sobre los numerosos operadores disponibles para el usuario [en MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

¡Prueba la maravillosa [guía de consulta de operadores](https://joshwcomeau.com/operator-lookup/) de Josh Comeau!

## Tarea

[Operadores](assignment.md)

---

## 🧠 **Resumen de tu kit de herramientas para la toma de decisiones**

```mermaid
graph TD
    A["🎯 JavaScript Decisions"] --> B["🔍 Boolean Logic"]
    A --> C["📊 Conditional Statements"]
    A --> D["🔗 Logical Operators"]
    A --> E["⚡ Advanced Patterns"]
    
    B --> B1["true/false values"]
    B --> B2["Comparison operators"]
    B --> B3["Truthiness concepts"]
    
    C --> C1["if statements"]
    C --> C2["if-else chains"]
    C --> C3["switch statements"]
    
    D --> D1["&& (AND)"]
    D --> D2["|| (OR)"]
    D --> D3["! (NOT)"]
    
    E --> E1["Ternary operator"]
    E --> E2["Short-circuit evaluation"]
    E --> E3["Complex conditions"]
    
    F["💡 Key Principles"] --> F1["Clear readable conditions"]
    F --> F2["Consistent comparison style"]
    F --> F3["Proper operator precedence"]
    F --> F4["Efficient evaluation order"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Cronología de tu dominio de la toma de decisiones en JavaScript

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Practica los operadores de comparación en la consola de tu navegador
- [ ] Escribe una instrucción if-else sencilla que compruebe tu edad
- [ ] Prueba el desafío: reescribe una instrucción if-else usando un operador ternario
- [ ] Prueba qué ocurre con diferentes valores «truthy» y «falsy»

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y repasa cualquier concepto que te resulte confuso
- [ ] Crea la calculadora de calificaciones completa del desafío de GitHub Copilot
- [ ] Crea un árbol de decisiones sencillo para una situación del mundo real (como elegir qué ponerte)
- [ ] Practica la combinación de varias condiciones con operadores lógicos
- [ ] Experimenta con instrucciones switch para distintos casos de uso

### 📅 **Tu dominio de la lógica en una semana**
- [ ] Completa la tarea sobre operadores con ejemplos creativos
- [ ] Crea una aplicación de cuestionario pequeña usando varias estructuras condicionales
- [ ] Crea un validador de formularios que compruebe varias condiciones de entrada
- [ ] Practica los ejercicios de la [guía de consulta de operadores](https://joshwcomeau.com/operator-lookup/) de Josh Comeau
- [ ] Refactoriza el código existente para usar estructuras condicionales más adecuadas
- [ ] Estudia la evaluación de cortocircuito y sus implicaciones en el rendimiento

### 🌟 **Tu transformación en un mes**
- [ ] Domina las condiciones anidadas complejas y mantén la legibilidad del código
- [ ] Crea una aplicación con una lógica sofisticada para la toma de decisiones
- [ ] Contribuye al código abierto mejorando la lógica condicional de proyectos existentes
- [ ] Enseña a otra persona las distintas estructuras condicionales y cuándo usar cada una
- [ ] Explora enfoques de programación funcional para la lógica condicional
- [ ] Crea una guía de referencia personal sobre las mejores prácticas para las condiciones

### 🏆 **Evaluación final como campeón de la toma de decisiones**

**Celebra tu dominio del pensamiento lógico:**
- ¿Cuál es la lógica de decisión más compleja que has implementado correctamente?
- ¿Qué estructura condicional te resulta más natural y por qué?
- ¿Cómo ha cambiado tu enfoque para resolver problemas al aprender sobre los operadores lógicos?
- ¿Qué aplicación del mundo real se beneficiaría de una lógica sofisticada para la toma de decisiones?

```mermaid
journey
    title Your Logical Thinking Evolution
    section Today
      Boolean Confusion: 3: You
      If-Else Understanding: 4: You
      Operator Recognition: 5: You
    section This Week
      Complex Conditions: 4: You
      Switch Mastery: 5: You
      Logical Combinations: 5: You
    section Next Month
      Advanced Patterns: 5: You
      Performance Awareness: 5: You
      Teaching Others: 5: You
```

> 🧠 **¡Has dominado el arte de la toma de decisiones digitales!** Todas las aplicaciones interactivas dependen de la lógica condicional para responder de forma inteligente a las acciones de los usuarios y a las condiciones cambiantes. Ahora comprendes cómo hacer que tus programas piensen, evalúen y elijan las respuestas adecuadas. ¡Esta base lógica impulsará todas las aplicaciones dinámicas que crees! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->