# Conceptos básicos de JavaScript: tipos de datos

![Conceptos básicos de JavaScript: tipos de datos](../../../../translated_images/es/webdev101-js-datatypes.4cc470179730702c.webp)
> Apunte visual de [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Data Types Adventure
    section Foundation
      Variables & Constants: 5: You
      Declaration Syntax: 4: You
      Assignment Concepts: 5: You
    section Core Types
      Numbers & Math: 4: You
      Strings & Text: 5: You
      Booleans & Logic: 4: You
    section Apply Knowledge
      Type Conversion: 4: You
      Real-world Examples: 5: You
      Best Practices: 5: You
```

Los tipos de datos son uno de los conceptos fundamentales de JavaScript con los que te encontrarás en cada programa que escribas. Piensa en los tipos de datos como el sistema de clasificación que usaban los antiguos bibliotecarios de Alejandría: tenían lugares específicos para los rollos que contenían poesía, matemáticas y registros históricos. JavaScript organiza la información de forma parecida, con distintas categorías para distintos tipos de datos.

En esta lección, exploraremos los tipos de datos básicos que hacen funcionar JavaScript. Aprenderás a manejar números, texto y valores true/false, y entenderás por qué elegir el tipo correcto es esencial para tus programas. Estos conceptos pueden parecer abstractos al principio, pero con la práctica se volverán algo natural.

Comprender los tipos de datos hará que todo lo demás en JavaScript sea mucho más claro. Así como los arquitectos necesitan conocer los distintos materiales de construcción antes de levantar una catedral, estos fundamentos respaldarán todo lo que construyas de ahora en adelante.

## Cuestionario previo a la lección
[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/7)

Esta lección cubre los conceptos básicos de JavaScript, el lenguaje que proporciona interactividad en la web.

> Puedes realizar esta lección en [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-variables/?WT.mc_id=academic-77807-sagibbon)!

[![Variables](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Variables in JavaScript")

[![Tipos de datos en JavaScript](https://img.youtube.com/vi/AWfA95eLdq8/0.jpg)](https://youtube.com/watch?v=AWfA95eLdq8 "Data Types in JavaScript")

> 🎥 Haz clic en las imágenes de arriba para ver videos sobre variables y tipos de datos

Empecemos con las variables y los tipos de datos que contienen!

```mermaid
mindmap
  root((JavaScript Data))
    Variables
      let myVar
      const PI = 3.14
      var oldStyle
    Primitive Types
      number
        42
        3.14
        -5
      string
        "Hello"
        'World'
        `Template`
      boolean
        true
        false
      undefined
      null
    Operations
      Arithmetic
        + - * / %
      String Methods
        concatenation
        template literals
      Type Conversion
        implicit
        explicit
```

## Variables

Las variables son componentes fundamentales de la programación. Como los frascos etiquetados que los alquimistas medievales usaban para guardar distintas sustancias, las variables te permiten almacenar información y darle un nombre descriptivo para que puedas consultarla más adelante. ¿Necesitas recordar la edad de alguien? Guárdala en una variable llamada `age`. ¿Quieres llevar un registro del nombre de una persona usuaria? Guárdalo en una variable llamada `userName`.

Nos centraremos en el enfoque moderno para crear variables en JavaScript. Las técnicas que aprenderás aquí representan años de evolución del lenguaje y las mejores prácticas desarrolladas por la comunidad de programación.

Crear y **declarar** una variable tiene la siguiente sintaxis **[keyword] [name]**. Se compone de dos partes:

- **Palabra clave**. Usa `let` para las variables que pueden cambiar, o `const` para los valores que permanecen constantes.
- **El nombre de la variable**, es un nombre descriptivo que eliges tú.

✅ La palabra clave `let` se introdujo en ES6 y le da a tu variable lo que se conoce como _alcance de bloque_. Se recomienda usar `let` o `const` en lugar de la palabra clave más antigua `var` . En futuras secciones trataremos los alcances de bloque con más profundidad.

### Tarea: trabajar con variables

1. **Declara una variable**. Empecemos creando nuestra primera variable:

    ```javascript
    let myVariable;
    ```

   **Qué logra esto:**
   - Esto indica a JavaScript que cree una ubicación de almacenamiento llamada `myVariable`
   - JavaScript asigna espacio en la memoria para esta variable
   - La variable actualmente no tiene ningún valor (undefined)

2. **Asígnale un valor**. Ahora pongamos algo en nuestra variable:

    ```javascript
    myVariable = 123;
    ```

   **Cómo funciona la asignación:**
   - El `=` operador asigna el valor 123 a nuestra variable
   - La variable ahora contiene este valor en lugar de estar indefinida
   - Puedes hacer referencia a este valor en cualquier parte de tu código usando `myVariable`

   > Nota: el uso de `=` en esta lección significa que usamos un «operador de asignación», que sirve para asignar un valor a una variable. No indica igualdad.

3. **Hazlo de forma inteligente**. En realidad, combinemos esos dos pasos:

    ```javascript
    let myVariable = 123;
    ```

    **Este enfoque es más eficiente:**
    - Declaras la variable y le asignas un valor en una sola instrucción
    - Esta es la práctica habitual entre los desarrolladores
    - Reduce la longitud del código sin perder claridad

4. **Cambia de opinión**. ¿Y si queremos almacenar un número distinto?

   ```javascript
   myVariable = 321;
   ```

   **Entender la reasignación:**
   - La variable ahora contiene 321 en lugar de 123
   - El valor anterior se reemplaza: las variables solo almacenan un valor a la vez
   - Esta mutabilidad es la característica clave de las variables declaradas con `let`

   ✅ Pruébalo! Puedes escribir JavaScript directamente en tu navegador. Abre una ventana del navegador y ve a las herramientas para desarrolladores. En la consola, encontrarás una línea de comandos; escribe `let myVariable = 123`, pulsa Intro y luego escribe `myVariable`. ¿Qué ocurre? Ten en cuenta que aprenderás más sobre estos conceptos en las próximas lecciones.

### 🧠 **Dominio de las variables: familiarízate con ellas**

**Veamos cómo te sientes con respecto a las variables:**
- ¿Puedes explicar la diferencia entre declarar una variable y asignarle un valor?
- ¿Qué ocurre si intentas usar una variable antes de declararla?
- ¿Cuándo elegirías `let` en lugar de `const` para una variable?

```mermaid
stateDiagram-v2
    [*] --> Declared: let myVar
    Declared --> Assigned: myVar = 123
    Assigned --> Reassigned: myVar = 456
    Assigned --> [*]: Variable ready!
    Reassigned --> [*]: Updated value
    
    note right of Declared
        Variable exists but
        has no value (undefined)
    end note
    
    note right of Assigned
        Variable contains
        the value 123
    end note
```

> **Consejo rápido**: Piensa en las variables como cajas de almacenamiento etiquetadas. Creas la caja (`let`), colocas algo dentro (`=`)y luego puedes reemplazar su contenido si es necesario!

## Constantes

A veces necesitas almacenar información que nunca debería cambiar durante la ejecución de un programa. Piensa en las constantes como los principios matemáticos que Euclides estableció en la antigua Grecia: una vez demostrados y documentados, permanecieron fijos para futuras consultas.

Las constantes funcionan de forma similar a las variables, pero con una restricción importante: una vez que asignas su valor, no se puede cambiar. Esta inmutabilidad ayuda a evitar modificaciones accidentales de valores fundamentales en tu programa.

La declaración e inicialización de una constante siguen los mismos conceptos que una variable, con la excepción de la palabra clave `const` . Normalmente, las constantes se declaran con todas las letras en mayúscula.

```javascript
const MY_VARIABLE = 123;
```

**Esto es lo que hace este código:**
- **Crea** una constante llamada `MY_VARIABLE` con el valor 123
- **Usa** la convención de nombres en mayúsculas para las constantes
- **Impide** cualquier cambio futuro de este valor

Las constantes tienen dos reglas principales:

- **Debes asignarles un valor de inmediato** ; no se permiten constantes vacías!
- **Nunca puedes cambiar ese valor** ; JavaScript generará un error si lo intentas. Veamos a qué me refiero:

   **Valor simple** - Lo siguiente NO está permitido:
   
      ```javascript
      const PI = 3;
      PI = 4; // not allowed
      ```

   **Lo que debes recordar:**
   - **Intentar** reasignar una constante provocará un error
   - **Protege** los valores importantes frente a cambios accidentales
   - **Garantiza** que el valor permanezca constante en todo el programa
 
   **La referencia al objeto está protegida** - Lo siguiente NO está permitido:
   
      ```javascript
      const obj = { a: 3 };
      obj = { b: 5 } // not allowed
      ```

   **Comprender estos conceptos:**
   - **Impide** reemplazar el objeto completo por uno nuevo
   - **Protege** la referencia al objeto original
   - **Mantiene** la identidad del objeto en la memoria

    **Object value is not protected** - The following IS allowed:
    
      ```javascript
      const obj = { a: 3 };
      obj.a = 5;  // allowed
      ```

      **Breaking down what happens here:**
      - **Modifies** the property value inside the object
      - **Keeps** the same object reference
      - **Demonstrates** that object contents can change while the reference stays constant

   > Ten en cuenta que un `const` significa que la referencia está protegida frente a la reasignación. Sin embargo, el valor no es _inmutable_ y puede cambiar, especialmente si se trata de una estructura compleja como un objeto.

## Tipos de datos

JavaScript organiza la información en distintas categorías llamadas tipos de datos. Este concepto se asemeja a la forma en que los antiguos eruditos clasificaban el conocimiento: Aristóteles distinguía entre distintos tipos de razonamiento, sabiendo que los principios lógicos no podían aplicarse de manera uniforme a la poesía, las matemáticas y la filosofía natural.

Los tipos de datos son importantes porque las distintas operaciones funcionan con diferentes clases de información. Así como no puedes hacer operaciones aritméticas con el nombre de una persona ni ordenar alfabéticamente una ecuación matemática, JavaScript requiere el tipo de dato adecuado para cada operación. Comprender esto evita errores y hace que tu código sea más fiable.

Las variables pueden almacenar muchos tipos de valores, como números y texto. Estos distintos tipos de valores se conocen como **tipo de dato**. Los tipos de datos son una parte importante del desarrollo de software porque ayudan a los desarrolladores a decidir cómo se debe escribir el código y cómo debe ejecutarse el software. Además, algunos tipos de datos tienen características únicas que ayudan a transformar un valor o extraer información adicional de él.

✅ A los tipos de datos también se les llama tipos primitivos de datos de JavaScript, ya que son los tipos de datos de más bajo nivel que proporciona el lenguaje. Hay 7 tipos de datos primitivos: string, number, bigint, boolean, undefined, null y symbol. Tómate un momento para imaginar qué podría representar cada uno de estos tipos primitivos. ¿Qué es un `zebra`? ¿Y qué tal `0`? `true`?

### Números

Los números son el tipo de dato más sencillo de JavaScript. Ya sea que trabajes con números enteros como 42, decimales como 3.14 o números negativos como -5, JavaScript los maneja de manera uniforme.

¿Recuerdas la variable de antes? El 123 que almacenamos era, en realidad, un tipo de dato numérico:

```javascript
let myVariable = 123;
```

**Características principales:**
- JavaScript reconoce automáticamente los valores numéricos
- Puedes realizar operaciones matemáticas con estas variables
- No se requiere una declaración explícita del tipo

Las variables pueden almacenar todo tipo de números, incluidos decimales y negativos. También se pueden usar números con operadores aritméticos, que se explican en la [siguiente sección](#arithmetic-operators).

```mermaid
flowchart LR
    A["🔢 Numbers"] --> B["➕ Addition"]
    A --> C["➖ Subtraction"]
    A --> D["✖️ Multiplication"]
    A --> E["➗ Division"]
    A --> F["📊 Remainder %"]
    
    B --> B1["1 + 2 = 3"]
    C --> C1["5 - 3 = 2"]
    D --> D1["4 * 3 = 12"]
    E --> E1["10 / 2 = 5"]
    F --> F1["7 % 3 = 1"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### Operadores aritméticos

Los operadores aritméticos te permiten realizar cálculos matemáticos en JavaScript. Estos operadores siguen los mismos principios que los matemáticos han usado durante siglos: los mismos símbolos que aparecían en las obras de eruditos como Al-Juarismi, quien desarrolló la notación algebraica.

Los operadores funcionan como cabría esperar según las matemáticas tradicionales: más para sumar, menos para restar, etcétera.

Hay varios tipos de operadores que se pueden usar para realizar operaciones aritméticas; aquí se muestran algunos:

| Símbolo | Descripción                                                              | Ejemplo                          |
| ------ | ------------------------------------------------------------------------ | -------------------------------- |
| `+`    | **Suma**: Calcula la suma de dos números                          | `1 + 2 //expected answer is 3`   |
| `-`    | **Resta**: Calcula la diferencia entre dos números                | `1 - 2 //expected answer is -1`  |
| `*`    | **Multiplicación**: Calcula el producto de dos números                | `1 * 2 //expected answer is 2`   |
| `/`    | **División**: Calcula el cociente de dos números                     | `1 / 2 //expected answer is 0.5` |
| `%`    | **Resto**: Calcula el resto de la división de dos números | `1 % 2 //expected answer is 1`   |

✅ Pruébalo! Prueba una operación aritmética en la consola de tu navegador. ¿Te sorprenden los resultados?

### 🧮 **Comprueba tus conocimientos de matemáticas: calcula con confianza**

**Pon a prueba tus conocimientos de aritmética:**
- ¿Cuál es la diferencia entre `/` (la división) y `%` (el resto)?
- ¿Puedes predecir cuánto `10 % 3` es igual a? (Pista: no es 3,33...)
- ¿Por qué podría ser útil el operador de resto en programación?

```mermaid
pie title "JavaScript Number Operations Usage"
    "Addition (+)" : 35
    "Subtraction (-)" : 20
    "Multiplication (*)" : 20
    "Division (/)" : 15
    "Remainder (%)" : 10
```

> **Aplicación práctica**: El operador de resto (%) es muy útil para comprobar si los números son pares/o impares, crear patrones o recorrer matrices en ciclo!

### Cadenas de texto

En JavaScript, los datos textuales se representan como cadenas. El término «cadena» proviene de la idea de caracteres enlazados en secuencia, de forma parecida a como los escribas de los monasterios medievales unían letras para formar palabras y oraciones en sus manuscritos.

Las cadenas son fundamentales para el desarrollo web. Todo el texto que se muestra en un sitio web —nombres de usuario, etiquetas de botones, mensajes de error y contenido— se maneja como datos de cadena. Comprender las cadenas es esencial para crear interfaces de usuario funcionales.

Las cadenas son conjuntos de caracteres delimitados por comillas simples o dobles.

```javascript
'This is a string'
"This is also a string"
let myString = 'This is a string value stored in a variable';
```

**Comprender estos conceptos:**
- **Usa** comillas simples `'` o comillas dobles `"` para definir cadenas
- **Almacena** datos de texto que pueden incluir letras, números y símbolos
- **Asigna** valores de cadena a variables para usarlos más adelante
- **Requiere** comillas para distinguir el texto de los nombres de variables

Recuerda usar comillas al escribir una cadena; de lo contrario, JavaScript supondrá que se trata del nombre de una variable.

```mermaid
flowchart TD
    A["📝 Strings"] --> B["Single Quotes"]
    A --> C["Double Quotes"]
    A --> D["Template Literals"]
    
    B --> B1["'Hello World'"]
    C --> C1["\"Hello World\""]
    D --> D1["`Hello \${name}`"]
    
    E["String Operations"] --> F["Concatenation"]
    E --> G["Template Insertion"]
    E --> H["Length & Methods"]
    
    F --> F1["'Hello' + ' ' + 'World'"]
    G --> G1["`Hello \${firstName} \${lastName}`"]
    H --> H1["myString.length"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style D fill:#e8f5e8
    style G fill:#e8f5e8
```

### Formato de cadenas

La manipulación de cadenas te permite combinar elementos de texto, incorporar variables y crear contenido dinámico que responde al estado del programa. Esta técnica permite construir texto mediante programación.

A menudo necesitas unir varias cadenas; este proceso se llama concatenación.

Para **concatenar** dos o más cadenas, es decir, unirlas, usa el `+` operador.

```javascript
let myString1 = "Hello";
let myString2 = "World";

myString1 + myString2 + "!"; //HelloWorld!
myString1 + " " + myString2 + "!"; //Hello World!
myString1 + ", " + myString2 + "!"; //Hello, World!
```

**Esto es lo que ocurre, paso a paso:**
- **Combina** varias cadenas usando el `+` operador
- **Une** cadenas directamente, sin espacios en el primer ejemplo
- **Añade** caracteres de espacio `" "` entre cadenas para facilitar la lectura
- **Inserta** signos de puntuación, como comas, para dar un formato adecuado

✅ ¿Por qué `1 + 1 = 2` en JavaScript, pero `'1' + '1' = 11?` Piénsalo. ¿Y qué pasa con `'1' + 1`?

**Literales de plantilla** son otra forma de dar formato a las cadenas; en lugar de comillas, se usa el acento grave. Todo lo que no sea texto sin formato debe colocarse dentro de marcadores de posición `${ }`. Esto incluye cualquier variable que pueda ser una cadena.

```javascript
let myString1 = "Hello";
let myString2 = "World";

`${myString1} ${myString2}!` //Hello World!
`${myString1}, ${myString2}!` //Hello, World!
```

**Entendamos cada parte:**
- **Usa** acentos graves `` ` `` en lugar de comillas normales para crear literales de plantilla
- **Inserta** variables directamente mediante `${}` la sintaxis de marcadores de posición
- **Conserva** los espacios y el formato exactamente como se escribieron
- **Proporciona** una forma más clara de crear cadenas complejas con variables

Puedes alcanzar tus objetivos de formato con cualquiera de los dos métodos, pero los literales de plantilla respetan los espacios y los saltos de línea.

✅ ¿Cuándo usarías un literal de plantilla en lugar de una cadena simple?

### 🔤 **Evaluación de dominio de cadenas: confianza al manipular texto**

**Evalúa tus habilidades con cadenas:**
- ¿Puedes explicar por qué `'1' + '1'` es igual a `'11'` en lugar de `2`?
- ¿Qué método para cadenas te parece más legible: la concatenación o los literales de plantilla?
- ¿Qué ocurre si olvidas las comillas alrededor de una cadena?

```mermaid
stateDiagram-v2
    [*] --> PlainText: "Hello"
    [*] --> Variable: name = "Alice"
    PlainText --> Concatenated: + " " + name
    Variable --> Concatenated
    PlainText --> Template: `Hello ${name}`
    Variable --> Template
    Concatenated --> Result: "Hello Alice"
    Template --> Result
    
    note right of Concatenated
        Traditional method
        More verbose
    end note
    
    note right of Template
        Modern ES6 syntax
        Cleaner & more readable
    end note
```

> **Consejo profesional**: Por lo general, se prefieren los literales de plantilla para crear cadenas complejas porque son más legibles y permiten manejar cadenas de varias líneas fácilmente!

### Booleanos

Los booleanos representan la forma más simple de datos: solo pueden contener uno de dos valores: `true` o `false`. Este sistema de lógica binaria se remonta al trabajo de George Boole, un matemático del siglo XIX que desarrolló el álgebra booleana.

A pesar de su simplicidad, los booleanos son esenciales para la lógica de los programas. Permiten que tu código tome decisiones basadas en condiciones: si un usuario ha iniciado sesión, si se hizo clic en un botón o si se cumplen ciertos criterios.

Los booleanos solo pueden tener dos valores: `true` o `false`. Los booleanos pueden ayudar a decidir qué líneas de código deben ejecutarse cuando se cumplen ciertas condiciones. En muchos casos, [los operadores](#arithmetic-operators) ayudan a establecer el valor de un booleano; a menudo verás y escribirás variables que se inicializan o cuyos valores se actualizan mediante un operador.

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

**En el ejemplo anterior, hemos:**
- **Creado** una variable que almacena el valor booleano `true`
- **Mostrado** cómo almacenar el valor booleano `false`
- **Usado** las palabras clave exactas `true` y `false` (no se necesitan comillas)
- **Preparado** estas variables para usarlas en instrucciones condicionales

✅ Se puede considerar que una variable es «truthy» si se evalúa como un booleano `true`. Curiosamente, en JavaScript, [todos los valores son truthy, a menos que se definan como falsy](https://developer.mozilla.org/docs/Glossary/Truthy).

```mermaid
flowchart LR
    A["🔘 Boolean Values"] --> B["true"]
    A --> C["false"]
    
    D["Truthy Values"] --> D1["'hello'"]
    D --> D2["42"]
    D --> D3["[]"]
    D --> D4["{}"]
    
    E["Falsy Values"] --> E1["false"]
    E --> E2["0"]
    E --> E3["''"]
    E --> E4["null"]
    E --> E5["undefined"]
    E --> E6["NaN"]
    
    style B fill:#e8f5e8
    style C fill:#ffebee
    style D fill:#e3f2fd
    style E fill:#fff3e0
```

### 🎯 **Evaluación de lógica booleana: habilidades para tomar decisiones**

**Pon a prueba tu comprensión de los booleanos:**
- ¿Por qué crees que JavaScript tiene valores «truthy» y «falsy» además de `true` y `false`?
- ¿Puedes predecir cuál de estos valores es falsy: `0`, `"0"`, `[]`, `"false"`?
- ¿Cómo podrían servir los booleanos para controlar el flujo de un programa?

```mermaid
pie title "Common Boolean Use Cases"
    "Conditional Logic" : 40
    "User State" : 25
    "Feature Toggles" : 20
    "Validation" : 15
```

> **Recuerda**: En JavaScript, solo hay 6 valores falsy: `false`, `0`, `""`, `null`, `undefined`, y `NaN`. Todo lo demás es truthy!

---

## 📊 **Resumen de tu conjunto de herramientas para los tipos de datos**

```mermaid
graph TD
    A["🎯 JavaScript Data Types"] --> B["📦 Variables"]
    A --> C["🔢 Numbers"]
    A --> D["📝 Strings"]
    A --> E["🔘 Booleans"]
    
    B --> B1["let mutable"]
    B --> B2["const immutable"]
    
    C --> C1["42, 3.14, -5"]
    C --> C2["+ - * / %"]
    
    D --> D1["'quotes' or \\\"quotes\\\""]
    D --> D2["`template literals`"]
    
    E --> E1["true or false"]
    E --> E2["truthy vs falsy"]
    
    F["⚡ Key Concepts"] --> F1["Type matters for operations"]
    F --> F2["JavaScript is dynamically typed"]
    F --> F3["Variables can change types"]
    F --> F4["Naming is case-sensitive"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea un gestor de información personal que demuestre todos los tipos de datos de JavaScript que has aprendido en esta lección y que, a la vez, gestione situaciones de la vida real.

**Solicitud:** Crea un programa de JavaScript que genere un objeto de perfil de usuario con: el nombre de una persona (cadena), edad (número), estado de estudiante (booleano), colores favoritos como un arreglo y un objeto de dirección con propiedades para la calle, la ciudad y el código postal. Incluye funciones para mostrar la información del perfil y actualizar campos individuales. Asegúrate de demostrar la concatenación de cadenas, los literales de plantilla, las operaciones aritméticas con la edad y la lógica booleana para el estado de estudiante.

Obtén más información sobre [el modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## 🚀 Desafío

Algunos comportamientos de JavaScript pueden sorprender a los desarrolladores. Aquí tienes un ejemplo clásico para explorar: prueba a escribir esto en la consola de tu navegador: `let age = 1; let Age = 2; age == Age` y observa el resultado. Devuelve `false` ; ¿puedes determinar por qué?

Este es uno de los muchos comportamientos de JavaScript que conviene comprender. Familiarizarte con estas particularidades te ayudará a escribir código más fiable y a depurar problemas con más eficacia.

## Prueba posterior a la lección
[Prueba posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/8)

## Repaso y estudio autónomo

Echa un vistazo a [esta lista de ejercicios de JavaScript](https://css-tricks.com/snippets/javascript/) e intenta resolver uno. ¿Qué aprendiste?

## Tarea

[Práctica de tipos de datos](assignment.md)

## 🚀 Tu cronograma para dominar los tipos de datos de JavaScript

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Abre la consola de tu navegador y crea 3 variables con distintos tipos de datos
- [ ] Prueba el desafío: `let age = 1; let Age = 2; age == Age` y averigua por qué es falso
- [ ] Practica la concatenación de cadenas con tu nombre y tu número favorito
- [ ] Comprueba qué ocurre al sumar un número a una cadena

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa la prueba posterior a la lección y repasa los conceptos que te resulten confusos
- [ ] Crea una minicalculadora que sume, reste, multiplique y divida dos números
- [ ] Crea un formateador sencillo de nombres con literales de plantilla
- [ ] Explora las diferencias entre `==` y `===` los operadores de comparación
- [ ] Practica la conversión entre distintos tipos de datos

### 📅 **Tu base de JavaScript a lo largo de una semana**
- [ ] Completa la tarea con confianza y creatividad
- [ ] Crea un objeto de perfil personal usando todos los tipos de datos aprendidos
- [ ] Practica con [ejercicios de JavaScript de CSS-Tricks](https://css-tricks.com/snippets/javascript/)
- [ ] Crea un validador de formularios sencillo con lógica booleana
- [ ] Experimenta con los tipos de datos arreglo y objeto (adelanto de las próximas lecciones)
- [ ] Únete a una comunidad de JavaScript y haz preguntas sobre los tipos de datos

### 🌟 **Tu transformación a lo largo de un mes**
- [ ] Integra los conocimientos sobre tipos de datos en proyectos de programación más grandes
- [ ] Comprende cuándo y por qué usar cada tipo de dato en aplicaciones reales
- [ ] Ayuda a otros principiantes a comprender los fundamentos de JavaScript
- [ ] Crea una aplicación pequeña que gestione distintos tipos de datos de usuario
- [ ] Explora conceptos avanzados sobre tipos de datos, como la coerción de tipos y la igualdad estricta
- [ ] Contribuye a proyectos de JavaScript de código abierto mejorando la documentación

### 🧠 **Evaluación final de dominio de los tipos de datos**

**Celebra tus conocimientos fundamentales de JavaScript:**
- ¿Qué tipo de dato te sorprendió más por su comportamiento?
- ¿Qué tan cómodo te sientes explicándole a un amigo la diferencia entre variables y constantes?
- ¿Qué es lo más interesante que descubriste sobre el sistema de tipos de JavaScript?
- ¿Qué aplicación del mundo real te imaginas creando con estos fundamentos?

```mermaid
journey
    title Your JavaScript Confidence Journey
    section Today
      Confused: 3: You
      Curious: 4: You
      Excited: 5: You
    section This Week
      Practicing: 4: You
      Understanding: 5: You
      Building: 5: You
    section Next Month
      Problem Solving: 5: You
      Teaching Others: 5: You
      Real Projects: 5: You
```

> 💡 **Ya has construido los cimientos!** Comprender los tipos de datos es como aprender el alfabeto antes de escribir historias. Todos los programas de JavaScript que escribas usarán estos conceptos fundamentales. Ahora tienes los componentes básicos para crear sitios web interactivos, aplicaciones dinámicas y resolver problemas del mundo real con código. Te damos la bienvenida al maravilloso mundo de JavaScript! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->