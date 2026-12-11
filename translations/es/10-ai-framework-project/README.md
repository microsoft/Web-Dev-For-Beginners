# Marco de IA

¿Alguna vez te has sentido abrumado al intentar crear aplicaciones de IA desde cero? ¡No eres el único! Los marcos de IA son como tener una navaja suiza para el desarrollo de IA: son herramientas potentes que pueden ahorrarte tiempo y dolores de cabeza al crear aplicaciones inteligentes. Piensa en un marco de IA como en una biblioteca bien organizada: proporciona componentes prediseñados, API estandarizadas y abstracciones inteligentes para que puedas centrarte en resolver problemas en lugar de lidiar con los detalles de implementación.

En esta lección, exploraremos cómo marcos como LangChain pueden convertir tareas de integración de IA que antes eran complejas en código limpio y legible. Descubrirás cómo abordar retos del mundo real, como llevar un seguimiento de las conversaciones, implementar llamadas a herramientas y alternar entre distintos modelos de IA mediante una interfaz unificada.

Al terminar, sabrás cuándo recurrir a los marcos en lugar de hacer llamadas directas a la API, cómo usar sus abstracciones de manera eficaz y cómo crear aplicaciones de IA listas para usarse en el mundo real. Exploremos lo que los marcos de IA pueden hacer por tus proyectos.

## ⚡ Lo que puedes hacer en los próximos 5 minutos

**Guía de inicio rápido para desarrolladores ocupados**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **Minuto 1**: Instala LangChain: `pip install langchain langchain-openai`
- **Minuto 2**: Configura `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL` para tu proveedor de modelos (consulta [Conectarse a un modelo de IA](#connecting-to-an-ai-model)) e importa el cliente ChatOpenAI
- **Minuto 3**: Crea una conversación sencilla con mensajes del sistema y del usuario
- **Minuto 4**: Añade una herramienta básica (como una función de suma) y observa cómo la IA llama a herramientas
- **Minuto 5**: Experimenta la diferencia entre las llamadas directas a la API y la abstracción del marco

**Código de prueba rápida**:
```python
import os
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"]
)

response = llm.invoke([
    SystemMessage(content="You are a helpful coding assistant"),
    HumanMessage(content="Explain Python functions briefly")
])
print(response.content)
```

**Por qué es importante**: En 5 minutos, experimentarás cómo los marcos de IA transforman integraciones complejas de IA en simples llamadas a métodos. Esta es la base que impulsa las aplicaciones de IA de producción.

## ¿Por qué elegir un marco?

Así que estás listo para crear una aplicación de IA. ¡Genial! Pero aquí está el detalle: tienes varias opciones, cada una con sus ventajas y desventajas. Es como elegir entre ir a pie, en bicicleta o en coche para llegar a algún sitio: todas te llevan, pero la experiencia (y el esfuerzo) serán totalmente diferentes.

Veamos las tres formas principales de integrar la IA en tus proyectos:

| Enfoque | Ventajas | Ideal para | Consideraciones |
|----------|------------|----------|--------------|
| **Solicitudes HTTP directas** | Control total, sin dependencias | Consultas sencillas, aprender los fundamentos | Código más verboso, gestión manual de errores |
| **Integración con SDK** | Menos código repetitivo, optimización específica para cada modelo | Aplicaciones con un solo modelo | Limitada a proveedores específicos |
| **Marcos de IA** | API unificada, abstracciones integradas | Aplicaciones con varios modelos, flujos de trabajo complejos | Curva de aprendizaje, posible exceso de abstracción |

### Ventajas prácticas de los marcos

```mermaid
graph TD
    A[Your Application] --> B[AI Framework]
    B --> C[OpenAI GPT]
    B --> D[Anthropic Claude]
    B --> E[Microsoft Foundry]
    B --> F[Local Models]
    
    B --> G[Built-in Tools]
    G --> H[Memory Management]
    G --> I[Conversation History]
    G --> J[Function Calling]
    G --> K[Error Handling]
```

**Por qué importan los marcos:**
- **Unifican** varios proveedores de IA bajo una sola interfaz
- **Gestionan** automáticamente la memoria de las conversaciones
- **Proporcionan** herramientas listas para tareas comunes, como las incrustaciones y las llamadas a funciones
- **Administran** la gestión de errores y la lógica de reintentos
- **Convierten** flujos de trabajo complejos en llamadas a métodos legibles

> 💡 **Consejo profesional**: Usa marcos cuando alternes entre distintos modelos de IA o crees funciones complejas, como agentes, memoria o llamadas a herramientas. Usa API directas cuando estés aprendiendo los fundamentos o creando aplicaciones sencillas y específicas.

**En resumen**: Como al elegir entre las herramientas especializadas de un artesano y un taller completo, se trata de adaptar la herramienta a la tarea. Los marcos son excelentes para aplicaciones complejas y con muchas funciones, mientras que las API directas funcionan bien para casos de uso sencillos.

## 🗺️ Tu recorrido de aprendizaje para dominar los marcos de IA

```mermaid
journey
    title From Raw APIs to Production AI Applications
    section Framework Foundations
      Understand abstraction benefits: 4: You
      Master LangChain basics: 6: You
      Compare approaches: 7: You
    section Conversation Systems
      Build chat interfaces: 5: You
      Implement memory patterns: 7: You
      Handle streaming responses: 8: You
    section Advanced Features
      Create custom tools: 6: You
      Master structured output: 8: You
      Build document systems: 8: You
    section Production Applications
      Combine all features: 7: You
      Handle error scenarios: 8: You
      Deploy complete systems: 9: You
```

**Tu destino**: Al terminar esta lección, habrás dominado el desarrollo con marcos de IA y podrás crear aplicaciones de IA sofisticadas y listas para producción que rivalizan con los asistentes de IA comerciales.

## Introducción

En esta lección, aprenderemos a:

- Usar un marco de IA común.
- Resolver problemas comunes como las conversaciones de chat, el uso de herramientas, la memoria y el contexto.
- Aprovechar esto para crear aplicaciones de IA.

## 🧠 Ecosistema de desarrollo de marcos de IA

```mermaid
mindmap
  root((AI Frameworks))
    Abstraction Benefits
      Code Simplification
        Unified APIs
        Built-in Error Handling
        Consistent Patterns
        Reduced Boilerplate
      Multi-Model Support
        Provider Agnostic
        Easy Switching
        Fallback Options
        Cost Optimization
    Core Components
      Conversation Management
        Message Types
        Memory Systems
        Context Tracking
        History Persistence
      Tool Integration
        Function Calling
        API Connections
        Custom Tools
        Workflow Automation
    Advanced Features
      Structured Output
        Pydantic Models
        JSON Schemas
        Type Safety
        Validation Rules
      Document Processing
        Embeddings
        Vector Stores
        Similarity Search
        RAG Systems
    Production Patterns
      Application Architecture
        Modular Design
        Error Boundaries
        Async Operations
        State Management
      Deployment Strategies
        Scalability
        Monitoring
        Performance
        Security
```

**Principio fundamental**: Los marcos de IA abstraen la complejidad y proporcionan abstracciones potentes para gestionar conversaciones, integrar herramientas y procesar documentos, lo que permite a los desarrolladores crear aplicaciones de IA sofisticadas con código limpio y fácil de mantener.

## Tu primer prompt de IA

Empecemos por lo fundamental y creemos tu primera aplicación de IA, que envía una pregunta y recibe una respuesta. Como Arquímedes, que descubrió el principio del desplazamiento mientras se bañaba, a veces las observaciones más sencillas conducen a las ideas más poderosas, y los marcos hacen que estas ideas sean accesibles.

### Conectarse a un modelo de IA

La clase `ChatOpenAI` de LangChain funciona con cualquier servicio compatible con la API de OpenAI, así que tú eliges dónde se ejecuta tu modelo y se lo indicas al código con tres variables de entorno:

| Variable | Qué contiene |
|----------|---------------|
| `LLM_BASE_URL` | La dirección del servicio del modelo |
| `LLM_API_KEY` | La clave que demuestra que tienes permiso para usarlo |
| `LLM_MODEL` | Con qué modelo comunicarse |

Usa Python 3.12 o una versión posterior. Si no tienes una suscripción o suficiente espacio en disco para un modelo de Ollama, empieza con el [ejercicio de eco local](./solution/README.md#practice-without-a-model). Puedes probar las solicitudes y el historial de conversaciones sin una GPU ni una clave de API. Para generar respuestas nuevas o permitir que un modelo elija una herramienta, usa uno de los proveedores siguientes.

> ℹ️ Esta lección usaba antes GitHub Models. [GitHub retiró GitHub Models el 30 de julio de 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) y recomienda Microsoft Foundry en su lugar.

**Opción 1: Microsoft Foundry (en la nube).** Necesitas una suscripción de Azure, y el uso de modelos puede tener un costo, así que consulta los precios y las cuotas del modelo que implementes.

1. Ve a [Microsoft Foundry](https://ai.azure.com/) y crea (o abre) un proyecto.
2. Abre el [catálogo de modelos](https://ai.azure.com/catalog/models) e implementa un modelo de chat, por ejemplo `gpt-5-mini`.
3. En la página **Información general** del proyecto, copia el **punto de conexión** y la **clave de API**.
4. Configura las variables. Usa el nombre de tu recurso en la URL y el nombre de tu implementación como modelo:

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**Opción 2: Ollama (gratis, se ejecuta en tu computadora).** No se necesita una cuenta ni una clave, pero tu computadora hace el trabajo, así que las respuestas serán más lentas en máquinas sin una GPU potente.

1. Instala [Ollama](https://ollama.com/).
2. Descarga un modelo compatible con las llamadas a herramientas: `ollama pull gemma4:e4b`
3. Configura las variables. Ollama ignora la clave, pero el cliente sigue necesitando una:

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

En Windows PowerShell, usa `$env:LLM_MODEL="gemma4:e4b"` (y así sucesivamente) en lugar de `export`. En GitHub Codespaces, puedes guardarlas como [secretos de Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) para que se configuren cada vez.

Ahora que las variables están configuradas, solo necesitas unas pocas líneas para empezar a chatear:

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

# Send a simple prompt
response = llm.invoke("What's the capital of France?")
print(response.content)
```

**Veamos qué está pasando:**
- **Crea** un cliente de LangChain usando la clase `ChatOpenAI`: ¡esta es tu puerta de entrada a la IA!
- **Configura** la conexión con tu proveedor de modelos mediante tu clave de API, que se lee desde una variable de entorno para que nunca aparezca en tu código
- **Especifica** qué modelo de IA usar (`LLM_MODEL`, como `gpt-5-mini`): piensa en esto como elegir a tu asistente de IA
- **Envía** tu pregunta usando el método `invoke()`: aquí es donde ocurre la magia
- **Extrae** y muestra la respuesta: ¡y listo, ya estás chateando con una IA!

> 🔧 **Nota de configuración**: Si ves `KeyError: 'LLM_API_KEY'` (u otro nombre `LLM_`), esa variable no está configurada en el terminal que estás usando. Vuelve a configurarla como se muestra en [Conectarse a un modelo de IA](#connecting-to-an-ai-model).

**Resultado esperado:**
```text
The capital of France is Paris.
```

```mermaid
sequenceDiagram
    participant App as Your Python App
    participant LC as LangChain
    participant MP as Model provider
    participant AI as AI model
    
    App->>LC: llm.invoke("What's the capital of France?")
    LC->>MP: HTTP request with prompt
    MP->>AI: Process prompt
    AI->>MP: Generated response
    MP->>LC: Return response
    LC->>App: response.content
```

## Cómo crear IA conversacional

Ese primer ejemplo demuestra los fundamentos, pero es solo un intercambio: haces una pregunta, recibes una respuesta y eso es todo. En las aplicaciones reales, quieres que la IA recuerde de qué han estado hablando, como Watson y Holmes, que fueron construyendo sus conversaciones de investigación con el tiempo.

Aquí es donde LangChain resulta particularmente útil. Proporciona distintos tipos de mensajes que ayudan a estructurar las conversaciones y te permiten darle personalidad a tu IA. Crearás experiencias de chat que mantienen el contexto y el carácter.

### Comprender los tipos de mensajes

Piensa en estos tipos de mensajes como distintos «sombreros» que los participantes se ponen en una conversación. LangChain usa distintas clases de mensajes para llevar un seguimiento de quién dice qué:

| Tipo de mensaje | Propósito | Ejemplo de uso |
|--------------|---------|------------------|
| `SystemMessage` | Define la personalidad y el comportamiento de la IA | «Eres un asistente de programación servicial» |
| `HumanMessage` | Representa la entrada del usuario | «Explica cómo funcionan las funciones» |
| `AIMessage` | Guarda las respuestas de la IA | Respuestas anteriores de la IA en la conversación |

### Crear tu primera conversación

Creemos una conversación en la que nuestra IA asuma un papel específico. Haremos que encarne al capitán Picard, un personaje conocido por su sabiduría diplomática y su liderazgo:

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**Desglose de esta configuración de conversación:**
- **Establece** el papel y la personalidad de la IA mediante `SystemMessage`
- **Proporciona** la consulta inicial del usuario mediante `HumanMessage`
- **Crea** una base para una conversación de varios turnos

El código completo de este ejemplo se ve así:

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)
print(response.content)
```

Deberías ver un resultado similar a este:

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

Para mantener la continuidad de la conversación (en lugar de restablecer el contexto cada vez), debes seguir añadiendo respuestas a tu lista de mensajes. Como las tradiciones orales que preservaron relatos a lo largo de generaciones, este enfoque crea una memoria duradera:

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)

print(response.content)

print("---- Next ----")

messages.append(response)
messages.append(HumanMessage(content="Now that I know about you, I'm Chris, can I be in your crew?"))

response  = llm.invoke(messages)

print(response.content)

```

Bastante ingenioso, ¿verdad? Lo que ocurre es que llamamos al LLM dos veces: primero solo con nuestros dos mensajes iniciales y luego otra vez con todo el historial de la conversación. ¡Es como si la IA realmente siguiera el hilo de nuestro chat!

Al ejecutar este código, obtendrás una segunda respuesta parecida a esta:

```text
Welcome aboard, Chris! It's always a pleasure to meet those who share a passion for exploration and discovery. While I cannot formally offer you a position on the Enterprise right now, I encourage you to pursue your aspirations. We are always in need of talented individuals with diverse skills and backgrounds. 

If you are interested in space exploration, consider education and training in the sciences, engineering, or diplomacy. The values of curiosity, resilience, and teamwork are crucial in Starfleet. Should you ever find yourself on a starship, remember to uphold the principles of the Federation: peace, understanding, and respect for all beings. Your journey can lead you to remarkable adventures, whether in the stars or on the ground. Engage!
```

```mermaid
sequenceDiagram
    participant User
    participant App
    participant LangChain
    participant AI
    
    User->>App: "Tell me about you"
    App->>LangChain: [SystemMessage, HumanMessage]
    LangChain->>AI: Formatted conversation
    AI->>LangChain: Captain Picard response
    LangChain->>App: AIMessage object
    App->>User: Display response
    
    Note over App: Add AIMessage to conversation
    
    User->>App: "Can I join your crew?"
    App->>LangChain: [SystemMessage, HumanMessage, AIMessage, HumanMessage]
    LangChain->>AI: Full conversation context
    AI->>LangChain: Contextual response
    LangChain->>App: New AIMessage
    App->>User: Display contextual response
```

Supongo que lo tomaré como un quizá ;)

## Respuestas en streaming

¿Te has fijado en que ChatGPT parece «escribir» sus respuestas en tiempo real? Eso es el streaming en acción. Como ver trabajar a un calígrafo experto: los caracteres aparecen trazo a trazo en lugar de materializarse al instante. El streaming hace que la interacción parezca más natural y ofrece comentarios inmediatos.

### Implementar streaming con LangChain

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
    streaming=True
)

# Stream the response
for chunk in llm.stream("Write a short story about a robot learning to code"):
    print(chunk.content, end="", flush=True)
```

**Por qué el streaming es genial:**
- **Muestra** el contenido mientras se crea: ¡se acabaron las esperas incómodas!
- **Hace** que los usuarios sientan que realmente está pasando algo
- **Parece** más rápido, aunque técnicamente no lo sea
- **Permite** que los usuarios empiecen a leer mientras la IA todavía está «pensando»

> 💡 **Consejo sobre la experiencia de usuario**: El streaming destaca cuando trabajas con respuestas más largas, como explicaciones de código, escritura creativa o tutoriales detallados. ¡A tus usuarios les encantará ver el progreso en lugar de quedarse mirando una pantalla en blanco!

### 🎯 Pausa pedagógica: ventajas de la abstracción de marcos

**Detente y reflexiona**: Acabas de experimentar el poder de las abstracciones de los marcos de IA. Compara lo que has aprendido con las llamadas directas a la API de lecciones anteriores.

**Autoevaluación rápida**:
- ¿Puedes explicar cómo LangChain simplifica la gestión de conversaciones en comparación con el seguimiento manual de mensajes?
- ¿Cuál es la diferencia entre los métodos `invoke()` y `stream()`, y cuándo usarías cada uno?
- ¿Cómo mejora la organización del código el sistema de tipos de mensajes del marco?

**Conexión con el mundo real**: Los patrones de abstracción que has aprendido (tipos de mensajes, interfaces de streaming y memoria de conversaciones) se usan en todas las aplicaciones importantes de IA, desde la interfaz de ChatGPT hasta la asistencia de programación de GitHub Copilot. Estás dominando los mismos patrones arquitectónicos que usan los equipos profesionales de desarrollo de IA.

**Pregunta desafío**: ¿Cómo diseñarías una abstracción de marco para gestionar distintos proveedores de modelos de IA (OpenAI, Anthropic, Google) con una sola interfaz? Considera las ventajas y desventajas.

## Plantillas de prompts

Las plantillas de prompts funcionan como las estructuras retóricas que se usaban en la oratoria clásica: piensa en cómo Cicerón adaptaría sus discursos a distintos públicos y mantendría el mismo esquema persuasivo. Te permiten crear prompts reutilizables en los que puedes intercambiar distintas piezas de información sin reescribirlo todo desde cero. Una vez que configuras la plantilla, solo tienes que rellenar las variables con los valores que necesites.

### Crear prompts reutilizables

```python
from langchain_core.prompts import ChatPromptTemplate

# Define a template for code explanations
template = ChatPromptTemplate.from_messages([
    ("system", "You are an expert programming instructor. Explain concepts clearly with examples."),
    ("human", "Explain {concept} in {language} with a practical example for {skill_level} developers")
])

# Use the template with different values
questions = [
    {"concept": "functions", "language": "JavaScript", "skill_level": "beginner"},
    {"concept": "classes", "language": "Python", "skill_level": "intermediate"},
    {"concept": "async/await", "language": "JavaScript", "skill_level": "advanced"}
]

for question in questions:
    prompt = template.format_messages(**question)
    response = llm.invoke(prompt)
    print(f"Topic: {question['concept']}\n{response.content}\n---\n")
```

**Por qué te encantará usar plantillas:**
- **Mantienen** la coherencia de tus prompts en toda la aplicación
- **Se acabó** concatenar cadenas de forma desordenada: solo variables limpias y sencillas
- **Tu IA** se comporta de forma predecible porque la estructura no cambia
- **Las actualizaciones** son muy sencillas: cambia la plantilla una vez y se actualizará en todas partes

## Salida estructurada

¿Alguna vez te has frustrado al intentar analizar respuestas de IA que llegan como texto sin estructura? El formato estructurado es como enseñar a tu IA a seguir el enfoque sistemático que usó Linneo para la clasificación biológica: organizado, predecible y fácil de manejar. Puedes solicitar JSON, estructuras de datos específicas o cualquier formato que necesites.

### Definición de esquemas de salida

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

class CodeReview(BaseModel):
    score: int = Field(description="Code quality score from 1-10")
    strengths: list[str] = Field(description="List of code strengths")
    improvements: list[str] = Field(description="List of suggested improvements")
    overall_feedback: str = Field(description="Summary feedback")

# Set up the parser
parser = JsonOutputParser(pydantic_object=CodeReview)

# Create prompt with format instructions
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a code reviewer. {format_instructions}"),
    ("human", "Review this code: {code}")
])

# Format the prompt with instructions
chain = prompt | llm | parser

# Get structured response
code_sample = """
def calculate_average(numbers):
    return sum(numbers) / len(numbers)
"""

result = chain.invoke({
    "code": code_sample,
    "format_instructions": parser.get_format_instructions()
})

print(f"Score: {result['score']}")
print(f"Strengths: {', '.join(result['strengths'])}")
```

**Por qué el formato estructurado cambia las reglas del juego:**
- **Se acabó** adivinar qué formato obtendrás: siempre es coherente
- **Se conecta** directamente con tus bases de datos y API sin trabajo adicional
- **Detecta** respuestas extrañas de la IA antes de que interrumpan tu aplicación
- **Hace** que tu código sea más limpio porque sabes exactamente con qué estás trabajando

## Uso de herramientas

Ahora llegamos a una de las funciones más potentes: las herramientas. Así es como le das a tu IA capacidades prácticas que van más allá de la conversación. Al igual que los gremios medievales desarrollaron herramientas especializadas para oficios específicos, puedes equipar a tu IA con instrumentos enfocados. Describes qué herramientas están disponibles y, cuando alguien solicita algo que coincide con ellas, tu IA puede actuar.

### Uso de Python

Añadamos algunas herramientas de esta manera:

```python
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}
```

¿Qué está pasando aquí? Estamos creando un plano para una herramienta llamada `add`. Al heredar de `TypedDict` y usar esos elegantes tipos `Annotated` para `a` y `b`, le damos al LLM una idea clara de lo que hace esta herramienta y lo que necesita. El diccionario `functions` es como nuestra caja de herramientas: le indica exactamente a nuestro código qué hacer cuando la IA decide usar una herramienta específica.

Veamos ahora cómo llamamos al LLM con esta herramienta:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

Aquí llamamos a `bind_tools` con nuestro arreglo `tools` y, de este modo, el LLM `llm_with_tools` ahora tiene conocimiento de esta herramienta.

Para usar este nuevo LLM, podemos escribir el siguiente código:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Ahora que llamamos a `invoke` en este nuevo LLM, que tiene herramientas, quizá tengamos la propiedad `tool_calls` rellenada. Si es así, cualquier herramienta identificada tiene las propiedades `name` y `args`, que identifican qué herramienta debe llamarse y con qué argumentos. El código completo es el siguiente:

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Al ejecutar este código, deberías ver un resultado similar a:

```text
TOOL CALL:  15
CONTENT: 
```

La IA examinó «What is 3 + 12» y reconoció que era una tarea para la herramienta `add`. Del mismo modo que un bibliotecario experto sabe qué obra de consulta utilizar según el tipo de pregunta, determinó esto a partir del nombre, la descripción y las especificaciones de los campos de la herramienta. El resultado, 15, proviene de la ejecución de la herramienta mediante nuestro diccionario `functions`:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### Una herramienta más interesante que llama a una API web

Sumar números demuestra el concepto, pero las herramientas reales suelen realizar operaciones más complejas, como llamar a API web. Ampliemos nuestro ejemplo para que la IA obtenga contenido de Internet, de manera similar a como los operadores de telégrafo conectaban lugares distantes:

```python
class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

query = "Tell me a joke about animals"

# the rest of the code is the same
```

Ahora, si ejecutas este código, obtendrás una respuesta parecida a:

```text
TOOL CALL:  Chuck Norris once rode a nine foot grizzly bear through an automatic car wash, instead of taking a shower.
CONTENT:  
```

```mermaid
flowchart TD
    A[User Query: "Tell me a joke about animals"] --> B[LangChain Analysis]
    B --> C{Tool Available?}
    C -->|Yes| D[Select joke tool]
    C -->|No| E[Generate direct response]
    
    D --> F[Extract Parameters]
    F --> G[Call joke(category="animals")]
    G --> H[API Request to chucknorris.io]
    H --> I[Return joke content]
    I --> J[Display to user]
    
    E --> K[AI-generated response]
    K --> J
    
    subgraph "Tool Definition Layer"
        L[TypedDict Schema]
        M[Function Implementation]
        N[Parameter Validation]
    end
    
    D --> L
    F --> N
    G --> M
```

Este es el código completo:

```python
from langchain_openai import ChatOpenAI
import requests
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

tools = [add, joke]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "Tell me a joke about animals"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        # print("TOOL CALL: ", tool)
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

## Incorporaciones vectoriales y procesamiento de documentos

Las incorporaciones vectoriales representan una de las soluciones más elegantes de la IA moderna. Imagina que pudieras tomar cualquier fragmento de texto y convertirlo en coordenadas numéricas que capturen su significado. Eso es exactamente lo que hacen las incorporaciones vectoriales: transforman el texto en puntos de un espacio multidimensional donde los conceptos similares se agrupan. Es como tener un sistema de coordenadas para las ideas, que recuerda a cómo Mendeleev organizó la tabla periódica según las propiedades atómicas.

### Creación y uso de incorporaciones vectoriales

```python
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import TextLoader
from langchain.text_splitter import CharacterTextSplitter

# Initialize embeddings
embeddings = OpenAIEmbeddings(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model="text-embedding-3-small"  # the name of an embedding model your provider serves
)

# Load and split documents
loader = TextLoader("documentation.txt")
documents = loader.load()

text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_documents(documents)

# Create vector store
vectorstore = FAISS.from_documents(texts, embeddings)

# Perform similarity search
query = "How do I handle user authentication?"
similar_docs = vectorstore.similarity_search(query, k=3)

for doc in similar_docs:
    print(f"Relevant content: {doc.page_content[:200]}...")
```

### Cargadores de documentos para varios formatos

```python
from langchain_community.document_loaders import (
    PyPDFLoader,
    CSVLoader,
    JSONLoader,
    WebBaseLoader
)

# Load different document types
pdf_loader = PyPDFLoader("manual.pdf")
csv_loader = CSVLoader("data.csv")
json_loader = JSONLoader("config.json")
web_loader = WebBaseLoader("https://example.com/docs")

# Process all documents
all_documents = []
for loader in [pdf_loader, csv_loader, json_loader, web_loader]:
    docs = loader.load()
    all_documents.extend(docs)
```

**Lo que puedes hacer con las incorporaciones vectoriales:**
- **Crear** búsquedas que realmente entiendan lo que quieres decir, en lugar de limitarse a comparar palabras clave
- **Crear** una IA que pueda responder preguntas sobre tus documentos
- **Crear** sistemas de recomendación que sugieran contenido realmente relevante
- **Organizar** y categorizar tu contenido automáticamente

```mermaid
flowchart LR
    A[Documents] --> B[Text Splitter]
    B --> C[Create Embeddings]
    C --> D[Vector Store]
    
    E[User Query] --> F[Query Embedding]
    F --> G[Similarity Search]
    G --> D
    D --> H[Relevant Documents]
    H --> I[AI Response]
    
    subgraph "Vector Space"
        J[Document A: [0.1, 0.8, 0.3...]]
        K[Document B: [0.2, 0.7, 0.4...]]
        L[Query: [0.15, 0.75, 0.35...]]
    end
    
    C --> J
    C --> K
    F --> L
    G --> J
    G --> K
```

## Creación de una aplicación de IA completa

Ahora integraremos todo lo que has aprendido en una aplicación integral: un asistente de programación que puede responder preguntas, usar herramientas y mantener la memoria de la conversación. Al igual que la imprenta combinó tecnologías existentes (tipos móviles, tinta, papel y presión) en algo transformador, combinaremos nuestros componentes de IA para crear algo práctico y útil.

### Ejemplo de aplicación completa

```python
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
from langchain_community.vectorstores import FAISS
from typing_extensions import Annotated, TypedDict
import os
import requests

class CodingAssistant:
    def __init__(self):
        self.llm = ChatOpenAI(
            api_key=os.environ["LLM_API_KEY"],
            base_url=os.environ["LLM_BASE_URL"],
            model=os.environ["LLM_MODEL"]
        )
        
        self.conversation_history = [
            SystemMessage(content="""You are an expert coding assistant. 
            Help users learn programming concepts, debug code, and write better software.
            Use tools when needed and maintain a helpful, encouraging tone.""")
        ]
        
        # Define tools
        self.setup_tools()
    
    def setup_tools(self):
        class web_search(TypedDict):
            """Search for programming documentation or examples."""
            query: Annotated[str, "Search query for programming help"]
        
        class code_formatter(TypedDict):
            """Format and validate code snippets."""
            code: Annotated[str, "Code to format"]
            language: Annotated[str, "Programming language"]
        
        self.tools = [web_search, code_formatter]
        self.llm_with_tools = self.llm.bind_tools(self.tools)
    
    def chat(self, user_input: str):
        # Add user message to conversation
        self.conversation_history.append(HumanMessage(content=user_input))
        
        # Get AI response
        response = self.llm_with_tools.invoke(self.conversation_history)
        
        # Handle tool calls if any
        if response.tool_calls:
            for tool_call in response.tool_calls:
                tool_result = self.execute_tool(tool_call)
                print(f"🔧 Tool used: {tool_call['name']}")
                print(f"📊 Result: {tool_result}")
        
        # Add AI response to conversation
        self.conversation_history.append(response)
        
        return response.content
    
    def execute_tool(self, tool_call):
        tool_name = tool_call['name']
        args = tool_call['args']
        
        if tool_name == 'web_search':
            return f"Found documentation for: {args['query']}"
        elif tool_name == 'code_formatter':
            return f"Formatted {args['language']} code: {args['code'][:50]}..."
        
        return "Tool execution completed"

# Usage example
assistant = CodingAssistant()

print("🤖 Coding Assistant Ready! Type 'quit' to exit.\n")

while True:
    user_input = input("You: ")
    if user_input.lower() == 'quit':
        break
    
    response = assistant.chat(user_input)
    print(f"🤖 Assistant: {response}\n")
```

**Arquitectura de la aplicación:**

```mermaid
graph TD
    A[User Input] --> B[Coding Assistant]
    B --> C[Conversation Memory]
    B --> D[Tool Detection]
    B --> E[LLM Processing]
    
    D --> F[Web Search Tool]
    D --> G[Code Formatter Tool]
    
    E --> H[Response Generation]
    F --> H
    G --> H
    
    H --> I[User Interface]
    H --> C
```

**Funciones clave que hemos implementado:**
- **Recuerda** toda tu conversación para mantener la continuidad del contexto
- **Realiza acciones** mediante el uso de herramientas, no solo conversa
- **Sigue** patrones de interacción predecibles
- **Gestiona** automáticamente el manejo de errores y los flujos de trabajo complejos

### 🎯 Revisión pedagógica: arquitectura de IA para producción

**Comprensión de la arquitectura**: Has creado una aplicación de IA completa que combina la gestión de conversaciones, el uso de herramientas y los flujos de trabajo estructurados. Esto representa un desarrollo de aplicaciones de IA de nivel de producción.

**Conceptos clave dominados**:
- **Arquitectura basada en clases**: Estructura de aplicaciones de IA organizada y fácil de mantener
- **Integración de herramientas**: Funcionalidad personalizada que va más allá de la conversación
- **Gestión de memoria**: Contexto persistente de la conversación
- **Manejo de errores**: Comportamiento robusto de la aplicación

**Conexión con la industria**: Los patrones de arquitectura que has implementado (clases de conversación, sistemas de herramientas y gestión de memoria) son los mismos que se usan en aplicaciones de IA empresariales como el asistente de IA de Slack, GitHub Copilot y Microsoft Copilot. Estás desarrollando con un enfoque arquitectónico de nivel profesional.

**Pregunta de reflexión**: ¿Cómo ampliarías esta aplicación para gestionar varios usuarios, almacenamiento persistente o integración con bases de datos externas? Ten en cuenta los desafíos de escalabilidad y gestión del estado.

## Tarea: crea tu propio asistente de estudio con IA

**Objetivo**: Crea una aplicación de IA que ayude a los estudiantes a aprender conceptos de programación mediante explicaciones, ejemplos de código y cuestionarios interactivos.

### Requisitos

**Funciones principales (obligatorias):**
1. **Interfaz conversacional**: Implementa un sistema de chat que mantenga el contexto entre varias preguntas
2. **Herramientas educativas**: Crea al menos dos herramientas que ayuden a aprender:
   - Herramienta para explicar código
   - Generador de cuestionarios sobre conceptos
3. **Aprendizaje personalizado**: Usa mensajes del sistema para adaptar las respuestas a distintos niveles de habilidad
4. **Formato de las respuestas**: Implementa una salida estructurada para las preguntas del cuestionario

### Pasos de implementación

**Paso 1: Configura tu entorno**
```bash
pip install langchain langchain-openai
```

Luego configura `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL` tal como se describe en [Conexión a un modelo de IA](#connecting-to-an-ai-model).

**Paso 2: Funcionalidad básica del chat**
- Crea una clase `StudyAssistant`
- Implementa la memoria de conversación
- Añade una configuración de personalidad para ofrecer apoyo educativo

**Paso 3: Añade herramientas educativas**
- **Explicador de código**: Desglosa el código en partes comprensibles
- **Generador de cuestionarios**: Crea preguntas sobre conceptos de programación
- **Seguimiento del progreso**: Lleva un registro de los temas cubiertos

**Paso 4: Funciones mejoradas (opcionales)**
- Implementa respuestas en streaming para mejorar la experiencia del usuario
- Añade la carga de documentos para incorporar materiales del curso
- Crea incorporaciones vectoriales para recuperar contenido según la similitud

### Criterios de evaluación

| Función | Excelente (4) | Bueno (3) | Satisfactorio (2) | Necesita mejorar (1) |
|---------|---------------|----------|------------------|----------------|
| **Flujo de conversación** | Respuestas naturales y sensibles al contexto | Buena retención del contexto | Conversación básica | Sin memoria entre intercambios |
| **Integración de herramientas** | Varias herramientas útiles que funcionan a la perfección | 2 o más herramientas implementadas correctamente | 1 o 2 herramientas básicas | Las herramientas no funcionan |
| **Calidad del código** | Limpio, bien documentado y con manejo de errores | Buena estructura y algo de documentación | La funcionalidad básica funciona | Estructura deficiente, sin manejo de errores |
| **Valor educativo** | Realmente útil para aprender y adaptable | Buen apoyo al aprendizaje | Explicaciones básicas | Beneficio educativo limitado |

### Estructura de código de ejemplo

```python
class StudyAssistant:
    def __init__(self, skill_level="beginner"):
        # Initialize LLM, tools, and conversation memory
        pass
    
    def explain_code(self, code, language):
        # Tool: Explain how code works
        pass
    
    def generate_quiz(self, topic, difficulty):
        # Tool: Create practice questions
        pass
    
    def chat(self, user_input):
        # Main conversation interface
        pass

# Example usage
assistant = StudyAssistant(skill_level="intermediate")
response = assistant.chat("Explain how Python functions work")
```

**Desafíos adicionales:**
- Añade capacidades de entrada y salida de voz
- Implementa una interfaz web con Streamlit o Flask
- Crea una base de conocimientos a partir de los materiales del curso usando incorporaciones vectoriales
- Añade seguimiento del progreso y rutas de aprendizaje personalizadas

## 📈 Cronología de tu dominio del desarrollo de frameworks de IA

```mermaid
timeline
    title Production AI Framework Development Journey
    
    section Framework Foundations
        Understanding Abstractions
            : Master framework vs API decisions
            : Learn LangChain core concepts
            : Implement message type systems
        
        Basic Integration
            : Connect to AI providers
            : Handle authentication
            : Manage configuration
    
    section Conversation Systems
        Memory Management
            : Build conversation history
            : Implement context tracking
            : Handle session persistence
        
        Advanced Interactions
            : Master streaming responses
            : Create prompt templates
            : Implement structured output
    
    section Tool Integration
        Custom Tool Development
            : Design tool schemas
            : Implement function calling
            : Handle external APIs
        
        Workflow Automation
            : Chain multiple tools
            : Create decision trees
            : Build agent behaviors
    
    section Production Applications
        Complete System Architecture
            : Combine all framework features
            : Implement error boundaries
            : Create maintainable code
        
        Enterprise Readiness
            : Handle scalability concerns
            : Implement monitoring
            : Build deployment strategies
```

**🎓 Hito de graduación**: Has dominado con éxito el desarrollo de frameworks de IA utilizando las mismas herramientas y patrones que impulsan las aplicaciones de IA modernas. Estas habilidades representan la vanguardia del desarrollo de aplicaciones de IA y te preparan para crear sistemas inteligentes de nivel empresarial.

**🔄 Capacidades de siguiente nivel**:
- Estás preparado para explorar arquitecturas avanzadas de IA (agentes y sistemas multiagente)
- Estás preparado para crear sistemas RAG con bases de datos vectoriales
- Tienes las herramientas para crear aplicaciones de IA multimodales
- Cuentas con los fundamentos para escalar y optimizar aplicaciones de IA

## Resumen

🎉 Ya dominas los fundamentos del desarrollo de frameworks de IA y has aprendido a crear aplicaciones de IA sofisticadas con LangChain. Como al completar un aprendizaje integral, has adquirido un conjunto considerable de habilidades. Repasemos lo que has logrado.

### Lo que has aprendido

**Conceptos fundamentales de los frameworks:**
- **Ventajas de los frameworks**: Comprender cuándo elegir frameworks en lugar de llamadas directas a la API
- **Conceptos básicos de LangChain**: Configurar las conexiones con modelos de IA
- **Tipos de mensajes**: Usar `SystemMessage`, `HumanMessage` y `AIMessage` para mantener conversaciones estructuradas

**Funciones avanzadas:**
- **Uso de herramientas**: Crear e integrar herramientas personalizadas para ampliar las capacidades de la IA
- **Memoria de conversación**: Mantener el contexto durante varios turnos de conversación
- **Respuestas en streaming**: Implementar la entrega de respuestas en tiempo real
- **Plantillas de prompts**: Crear prompts reutilizables y dinámicos
- **Salida estructurada**: Garantizar respuestas de IA coherentes y analizables
- **Incorporaciones vectoriales**: Crear capacidades de búsqueda semántica y procesamiento de documentos

**Aplicaciones prácticas:**
- **Creación de aplicaciones completas**: Combinar varias funciones en aplicaciones listas para producción
- **Manejo de errores**: Implementar una gestión y validación de errores robustas
- **Integración de herramientas**: Crear herramientas personalizadas que amplíen las capacidades de la IA

### Conclusiones clave

> 🎯 **Recuerda**: Los frameworks de IA como LangChain son, básicamente, tus mejores aliados, repletos de funciones y capaces de ocultar la complejidad. Son perfectos cuando necesitas memoria de conversación, uso de herramientas o trabajar con varios modelos de IA sin perder la cordura.

**Marco de decisión para integrar IA:**

```mermaid
flowchart TD
    A[AI Integration Need] --> B{Simple single query?}
    B -->|Yes| C[Direct API calls]
    B -->|No| D{Need conversation memory?}
    D -->|No| E[SDK Integration]
    D -->|Yes| F{Need tools or complex features?}
    F -->|No| G[Framework with basic setup]
    F -->|Yes| H[Full framework implementation]
    
    C --> I[HTTP requests, minimal dependencies]
    E --> J[Provider SDK, model-specific]
    G --> K[LangChain basic chat]
    H --> L[LangChain with tools, memory, agents]
```

### ¿Qué puedes hacer ahora?

**Empieza a crear ahora mismo:**
- ¡Toma estos conceptos y crea algo que te entusiasme!
- Prueba distintos modelos de IA con LangChain: es como tener un parque de juegos lleno de modelos de IA
- Crea herramientas que resuelvan problemas reales que encuentres en tu trabajo o tus proyectos

**¿Listo para el siguiente nivel?**
- **Agentes de IA**: Crea sistemas de IA que puedan planificar y ejecutar tareas complejas por su cuenta
- **RAG (generación aumentada por recuperación)**: Combina la IA con tus propias bases de conocimientos para crear aplicaciones superpotentes
- **IA multimodal**: Trabaja con texto, imágenes y audio en conjunto: ¡las posibilidades son infinitas!
- **Implementación en producción**: Aprende a escalar tus aplicaciones de IA y supervisarlas en el mundo real

**Únete a la comunidad:**
- La comunidad de LangChain es fantástica para mantenerte al día y aprender las mejores prácticas
- El catálogo de modelos de Microsoft Foundry te da acceso a modelos de IA de vanguardia, y Ollama te permite experimentar localmente gratis
- Sigue practicando con distintos casos de uso: cada proyecto te enseñará algo nuevo

Ahora tienes los conocimientos necesarios para crear aplicaciones inteligentes y conversacionales que ayuden a las personas a resolver problemas reales. Al igual que los artesanos del Renacimiento, que combinaron visión artística con habilidad técnica, ahora puedes fusionar las capacidades de la IA con aplicaciones prácticas. La pregunta es: ¿qué crearás? 🚀

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea un asistente avanzado de revisión de código con IA que combine varias funciones de LangChain, como el uso de herramientas, la salida estructurada y la memoria de conversación, para ofrecer comentarios exhaustivos sobre el código enviado.

**Prompt:** Crea una clase CodeReviewAssistant que implemente:
1. Una herramienta para analizar la complejidad del código y sugerir mejoras
2. Una herramienta para comprobar que el código cumpla las mejores prácticas
3. Salida estructurada mediante modelos Pydantic para mantener un formato de revisión coherente
4. Memoria de conversación para hacer seguimiento de las sesiones de revisión
5. Una interfaz de chat principal que pueda gestionar envíos de código y proporcionar comentarios detallados y prácticos

El asistente debería poder revisar código en varios lenguajes de programación, mantener el contexto entre varios envíos de código durante una sesión y proporcionar tanto puntuaciones de resumen como sugerencias detalladas de mejora.

Obtén más información sobre el [modo Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->