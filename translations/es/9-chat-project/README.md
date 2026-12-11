# Crea un asistente de chat con IA

¿Recuerdas cuando, en Star Trek, la tripulación conversaba tranquilamente con la computadora de la nave, le hacía preguntas complejas y recibía respuestas bien pensadas? Lo que en la década de 1960 parecía pura ciencia ficción es ahora algo que puedes crear con tecnologías web que ya conoces.

En esta lección, crearemos un asistente de chat con IA usando HTML, CSS, JavaScript y cierta integración con el backend. Descubrirás cómo las mismas habilidades que has estado aprendiendo pueden conectarse a potentes servicios de IA capaces de comprender el contexto y generar respuestas significativas.

Piensa en la IA como el acceso a una enorme biblioteca que no solo puede encontrar información, sino también sintetizarla en respuestas coherentes y adaptadas a tus preguntas específicas. En lugar de buscar entre miles de páginas, recibes respuestas directas y contextualizadas.

La integración se realiza mediante tecnologías web conocidas que trabajan en conjunto. HTML crea la interfaz de chat, CSS se encarga del diseño visual, JavaScript gestiona las interacciones con el usuario y una API de backend conecta todo con los servicios de IA. Es parecido a cómo las distintas secciones de una orquesta trabajan en conjunto para crear una sinfonía.

Básicamente, estamos construyendo un puente entre la comunicación humana natural y el procesamiento automático. Aprenderás tanto la implementación técnica de la integración con servicios de IA como los patrones de diseño que hacen que las interacciones resulten intuitivas.

Al final de esta lección, la integración de IA parecerá menos un proceso misterioso y más otra API con la que puedes trabajar. Comprenderás los patrones fundamentales que impulsan aplicaciones como ChatGPT y Claude, usando los mismos principios de desarrollo web que has estado aprendiendo.

## ⚡ Lo que puedes hacer en los próximos 5 minutos

**Guía de inicio rápido para desarrolladores con poco tiempo**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **Minuto 1**: Elige un proveedor de modelos: implementa un modelo en [Microsoft Foundry](https://ai.azure.com/) o instala [Ollama](https://ollama.com/) (consulta [Cómo elegir un proveedor de modelos de IA](#choosing-an-ai-model-provider))
- **Minuto 2**: Define las variables de entorno `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL` para ese proveedor (`export LLM_MODEL="gpt-5-mini"` en macOS/Linux, `$env:LLM_MODEL="gpt-5-mini"` en PowerShell)
- **Minuto 3**: Guarda el código siguiente como `test.py`
- **Minuto 4**: Ejecútalo: `python test.py`
- **Minuto 5**: Observa cómo se genera tu primera respuesta de IA a partir de tu propio código

**Código de prueba rápida**:
```python
import os
from openai import OpenAI

client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"]
)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Hello AI!"}],
    model=os.environ["LLM_MODEL"]
)

print(response.choices[0].message.content)
```

**Por qué es importante**: En 5 minutos, experimentarás la magia de la interacción programática con la IA. Este es el componente fundamental que impulsa todas las aplicaciones de IA que usas.

Así se verá tu proyecto terminado:

![Interfaz de una aplicación de chat que muestra una conversación entre el usuario y el asistente de IA](../../../translated_images/es/screenshot.0a1ee0d123df681b.webp)

## 🗺️ Tu recorrido de aprendizaje por el desarrollo de aplicaciones de IA

```mermaid
journey
    title From Web Development to AI Integration
    section Understanding AI Foundations
      Discover generative AI concepts: 4: You
      Connect to an AI model provider: 6: You
      Master AI parameters and prompts: 8: You
    section Backend Integration
      Build Python API server: 5: You
      Implement AI function calls: 7: You
      Handle async operations: 8: You
    section Frontend Development
      Create modern chat interface: 6: You
      Master real-time interactions: 8: You
      Build responsive user experience: 9: You
    section Professional Application
      Deploy complete AI system: 7: You
      Optimize performance patterns: 8: You
      Create production-ready app: 9: You
```

**Tu destino**: Al final de esta lección, habrás creado una aplicación completa con tecnología de IA usando las mismas tecnologías y patrones que impulsan asistentes de IA modernos como ChatGPT, Claude y Google Bard.

## Comprender la IA: del misterio al dominio

Antes de sumergirnos en el código, entendamos con qué estamos trabajando. Si ya has usado API, conoces el patrón básico: enviar una solicitud y recibir una respuesta.

Las API de IA siguen una estructura similar, pero en lugar de recuperar datos almacenados previamente en una base de datos, generan respuestas nuevas basadas en patrones aprendidos a partir de enormes cantidades de texto. Piensa en la diferencia entre un catálogo de biblioteca y un bibliotecario experto que puede sintetizar información de varias fuentes.

### ¿Qué es realmente la «IA generativa»?

Piensa en cómo la Piedra de Rosetta permitió a los estudiosos comprender los jeroglíficos egipcios al encontrar patrones entre lenguas conocidas y desconocidas. Los modelos de IA funcionan de manera similar: encuentran patrones en enormes cantidades de texto para entender cómo funciona el lenguaje y luego usan esos patrones para generar respuestas adecuadas a preguntas nuevas.

**Veamos una comparación sencilla:**
- **Base de datos tradicional**: Como pedir tu certificado de nacimiento: recibes exactamente el mismo documento cada vez
- **Motor de búsqueda**: Como pedirle a un bibliotecario que busque libros sobre gatos: te muestra lo que hay disponible
- **IA generativa**: Como preguntarle a un amigo entendido sobre gatos: te cuenta cosas interesantes con sus propias palabras, adaptadas a lo que quieres saber

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### Cómo aprenden los modelos de IA (la versión sencilla)

Los modelos de IA aprenden al exponerse a conjuntos de datos enormes que contienen textos de libros, artículos y conversaciones. Mediante este proceso, identifican patrones en:
- Cómo se estructuran las ideas en la comunicación escrita
- Qué palabras suelen aparecer juntas
- Cómo suelen desarrollarse las conversaciones
- Las diferencias contextuales entre la comunicación formal e informal

**Es parecido a cómo los arqueólogos descifran lenguas antiguas**: analizan miles de ejemplos para comprender la gramática, el vocabulario y el contexto cultural, hasta que pueden interpretar textos nuevos usando esos patrones aprendidos.

### Cómo elegir un proveedor de modelos de IA

Llamamos a un modelo de IA listo para usar por una razón muy práctica: nos da acceso a una IA potente sin tener que configurar nuestra propia infraestructura de IA (y créeme, ¡no querrás hacerlo ahora!). Piensa en ello como usar una API meteorológica en lugar de intentar pronosticar el tiempo instalando estaciones meteorológicas por todas partes.

Básicamente, es «IA como servicio». Nuestro código usa la biblioteca de Python de OpenAI, que funciona con cualquier proveedor que ofrezca una API compatible con OpenAI, así que puedes cambiar de proveedor modificando tres ajustes en lugar de tu código.

> ℹ️ Esta lección antes usaba GitHub Models. [GitHub retiró GitHub Models el 30 de julio de 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) y recomienda Microsoft Foundry en su lugar.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

Si quieres practicar el envío de mensajes sin una cuenta ni descargar un modelo, usa el [ejercicio de eco local](../10-ai-framework-project/solution/README.md#practice-without-a-model). Este repite tu mensaje en lugar de generar una respuesta. Para obtener respuestas generadas, elige uno de estos proveedores:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **Dónde se ejecuta el modelo** | En la nube | En tu propio equipo |
| **Qué necesitas** | Una suscripción de Azure (el uso del modelo puede tener un costo, así que consulta los precios y las cuotas) | Un equipo con suficiente espacio en disco y memoria para ejecutar un modelo |
| **Ideal para** | Respuestas rápidas y los modelos más recientes | Experimentos gratuitos sin conexión |

#### Opción 1: Microsoft Foundry

1. Ve a [Microsoft Foundry](https://ai.azure.com/) y crea un proyecto (o abre uno existente).
2. Abre el [catálogo de modelos](https://ai.azure.com/catalog/models) e implementa un modelo de chat, por ejemplo `gpt-5-mini`.
3. En la página **Overview** del proyecto, copia el **endpoint** y la **API key**.
4. Usa estos ajustes (los incluirás en un archivo `.env` [más adelante en esta lección](#setting-up-your-environment-file)). Usa el nombre de tu recurso en la URL y el nombre de tu implementación como modelo:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### Opción 2: Ollama (gratuito, se ejecuta localmente)

1. Instala [Ollama](https://ollama.com/).
2. Descarga un modelo: `ollama pull gemma4:e4b`
3. Usa estos ajustes. Ollama ignora la clave, pero la biblioteca de OpenAI sigue necesitando una:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 Ecosistema de desarrollo de aplicaciones de IA

```mermaid
mindmap
  root((AI Development))
    Understanding AI
      Generative Models
        Pattern Recognition
        Content Generation
        Context Understanding
        Response Synthesis
      AI Parameters
        Temperature Control
        Token Limits
        Top-p Filtering
        System Prompts
    Backend Architecture
      API Integration
        Model Providers
        Authentication
        Request Handling
        Error Management
      Python Infrastructure
        FastAPI Framework
        Async Operations
        Environment Security
        CORS Configuration
    Frontend Experience
      Chat Interface
        Real-time Updates
        Message History
        User Feedback
        Loading States
      Modern Web Tech
        ES6 Classes
        Async/Await
        DOM Manipulation
        Event Handling
    Professional Patterns
      Security Best Practices
        Token Management
        Input Validation
        XSS Prevention
        Error Boundaries
      Production Readiness
        Performance Optimization
        Responsive Design
        Accessibility
        Testing Strategies
```

**Principio fundamental**: El desarrollo de aplicaciones de IA combina las habilidades tradicionales de desarrollo web con la integración de servicios de IA para crear aplicaciones inteligentes que resultan naturales y receptivas para los usuarios.

**Prueba tu modelo antes de escribir código.** Sea cual sea el proveedor que hayas elegido, vale la pena experimentar primero:
- **Prueba** tus ideas y prompts antes de escribir código
- **Compara** cómo responden distintos modelos a la misma pregunta
- **Ajusta** opciones como el nivel de creatividad y la longitud de la respuesta para ver cómo afectan el resultado

En Microsoft Foundry, abre tu implementación en el área de pruebas del portal. Con Ollama, ejecuta `ollama run gemma4:e4b` para conversar con el modelo en tu terminal.

## Configurar la integración del backend de Python

Ahora implementaremos la integración de IA con Python. Python es excelente para las aplicaciones de IA gracias a su sintaxis sencilla y sus potentes bibliotecas. Empezaremos con un script corto que llama a tu modelo y luego lo refactorizaremos para convertirlo en una función reutilizable y lista para producción.

### Comprender la implementación inicial

Este es el script inicial. No te preocupes si al principio parece mucho: lo analizaremos parte por parte:

```python
"""Run this model in Python

> pip install openai
"""
import os
from openai import OpenAI

# Read the provider settings you chose in "Choosing an AI model provider"
client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"],
)

response = client.chat.completions.create(
    messages=[
        {
            "role": "system",
            "content": "",
        },
        {
            "role": "user",
            "content": "What is the capital of France?",
        }
    ],
    model=os.environ["LLM_MODEL"],
)

print(response.choices[0].message.content)
```

**Esto es lo que sucede en este código:**
- **Importamos** las herramientas que necesitamos: `os` para leer variables de entorno y `OpenAI` para comunicarnos con la IA
- **Configuramos** el cliente de OpenAI para que se conecte con el proveedor que hayas elegido (`LLM_BASE_URL`) en lugar de conectarse directamente con OpenAI
- **Nos autenticamos** usando la clave de API de tu proveedor (¡enseguida veremos cómo mantenerla segura!)
- **Estructuramos** nuestra conversación con distintos «roles»: piensa en ello como preparar la escena de una obra
- **Enviamos** nuestra solicitud al modelo indicado en `LLM_MODEL`
- **Extraemos** el texto de la respuesta propiamente dicha de todos los datos que recibimos

### Comprender los roles de los mensajes: el marco de conversación de la IA

Las conversaciones con IA usan una estructura específica con distintos «roles» que cumplen propósitos diferentes:

```python
messages=[
    {
        "role": "system",
        "content": "You are a helpful assistant who explains things simply."
    },
    {
        "role": "user", 
        "content": "What is machine learning?"
    }
]
```

**Piensa en ello como dirigir una obra:**
- **Rol de sistema**: Como las indicaciones escénicas para un actor: le dice a la IA cómo comportarse, qué personalidad adoptar y cómo responder
- **Rol de usuario**: La pregunta o el mensaje de la persona que usa tu aplicación
- **Rol de asistente**: La respuesta de la IA (no la envías tú, pero aparece en el historial de la conversación)

**Una analogía de la vida real**: Imagina que presentas a un amigo a alguien en una fiesta:
- **Mensaje del sistema**: «Esta es mi amiga Sarah; es médica y se le da muy bien explicar conceptos médicos con palabras sencillas»
- **Mensaje del usuario**: «¿Puedes explicarme cómo funcionan las vacunas?»
- **Respuesta del asistente**: Sarah responde como una médica amable, no como una abogada ni como una chef

### Comprender los parámetros de IA: ajustar el comportamiento de las respuestas

Los parámetros numéricos de las llamadas a la API de IA controlan cómo genera respuestas el modelo. Estos ajustes te permiten adaptar el comportamiento de la IA a distintos casos de uso:

> ⚠️ **No todos los modelos aceptan estos ajustes.** Los modelos de razonamiento como `gpt-5-mini` rechazan `temperature`, `top_p` y `max_tokens`. Para experimentar con ellos, usa un modelo compatible, como un modelo de Ollama o `Llama-3.3-70B-Instruct` del catálogo de modelos de Foundry. Por eso, la función `call_llm` terminada solo envía los ajustes que le pases.

#### Temperature (de 0.0 a 2.0): el control de creatividad

**Qué hace**: Controla cuán creativas o predecibles serán las respuestas de la IA.

**Piensa en ello como el nivel de improvisación de un músico de jazz:**
- **Temperature = 0.1**: Toca exactamente la misma melodía cada vez (muy predecible)
- **Temperature = 0.7**: Añade algunas variaciones de buen gusto sin dejar de ser reconocible (creatividad equilibrada)
- **Temperature = 1.5**: Jazz experimental en estado puro, con giros inesperados (muy impredecible)

```python
# Very predictable responses (good for factual questions)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "What is 2+2?"}],
    temperature=0.1  # Will almost always say "4"
)

# Creative responses (good for brainstorming)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Write a creative story opening"}],
    temperature=1.2  # Will generate unique, unexpected stories
)
```

#### Max Tokens (de 1 a más de 4096): el control de longitud de la respuesta

**Qué hace**: Establece un límite para la longitud de la respuesta de la IA.

**Piensa en los tokens como algo aproximadamente equivalente a las palabras** (aproximadamente 1 token = 0,75 palabras en inglés):
- **max_tokens=50**: Breve y conciso (como un mensaje de texto)
- **max_tokens=500**: Uno o dos párrafos agradables
- **max_tokens=2000**: Una explicación detallada con ejemplos

```python
# Short, concise answers
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=100  # Forces a brief explanation
)

# Detailed, comprehensive answers  
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=1500  # Allows for detailed explanations with examples
)
```

#### Top_p (de 0.0 a 1.0): el parámetro de enfoque

**Qué hace**: Controla cuánto se concentra la IA en las respuestas más probables.

**Imagina que la IA tiene un vocabulario enorme, ordenado según la probabilidad de cada palabra:**
- **top_p=0.1**: Solo considera el 10 % de las palabras más probables (muy concentrada)
- **top_p=0.9**: Considera el 90 % de las palabras posibles (más creativa)
- **top_p=1.0**: Lo considera todo (variedad máxima)

**Por ejemplo**: Si preguntas «El cielo suele estar...»
- **top_p bajo**: Casi seguro que dice «azul»
- **top_p alto**: Podría decir «azul», «nublado», «inmenso», «cambiante», «hermoso», etc.

### Todo junto: combinaciones de parámetros para distintos casos de uso

```python
# For factual, consistent answers (like a documentation bot)
factual_params = {
    "temperature": 0.2,
    "max_tokens": 300,
    "top_p": 0.3
}

# For creative writing assistance
creative_params = {
    "temperature": 1.1,
    "max_tokens": 1000,
    "top_p": 0.9
}

# For conversational, helpful responses (balanced)
conversational_params = {
    "temperature": 0.7,
    "max_tokens": 500,
    "top_p": 0.8
}
```

```mermaid
quadrantChart
    title AI Parameter Optimization Matrix
    x-axis Low Creativity --> High Creativity
    y-axis Short Response --> Long Response
    
    quadrant-1 Creative Content
    quadrant-2 Detailed Analysis
    quadrant-3 Quick Facts
    quadrant-4 Conversational AI
    
    Documentation Bot: [0.2, 0.3]
    Customer Service: [0.4, 0.4]
    General Assistant: [0.7, 0.5]
    Creative Writer: [0.9, 0.9]
    Brainstorming Tool: [0.8, 0.8]
```

**Por qué importan estos parámetros**: Cada aplicación necesita respuestas de distinto tipo. Un bot de atención al cliente debe ser coherente y preciso (temperature baja), mientras que un asistente de escritura creativa debe ser imaginativo y variado (temperature alta). Comprender estos parámetros te permite controlar la personalidad y el estilo de respuesta de tu IA.

> 🔐 **Nota de seguridad**: ¡Nunca incluyas claves de API directamente en el código fuente! Usa siempre variables de entorno para almacenar credenciales confidenciales como tu `LLM_API_KEY`.

### Crear una función de IA reutilizable

Guarda el siguiente ejemplo como `llm.py`, en la misma carpeta que el archivo `api.py` que crearás a continuación. El endpoint web importará `call_llm` desde este módulo.

```python
import asyncio
import logging
import os
from dotenv import load_dotenv
from openai import AsyncOpenAI

load_dotenv()
logger = logging.getLogger(__name__)

async def call_llm_async(prompt: str, system_message: str = "You are a helpful assistant."):
    """
    Sends a prompt to the AI model asynchronously and returns the response.
    
    Args:
        prompt: The user's question or message
        system_message: Instructions that define the AI's behavior and personality
    
    Returns:
        str: The AI's response to the prompt
    """
    try:
        async with AsyncOpenAI(
            base_url=os.environ["LLM_BASE_URL"], api_key=os.environ["LLM_API_KEY"]
        ) as client:
            response = await client.chat.completions.create(
                messages=[
                    {"role": "system", "content": system_message},
                    {"role": "user", "content": prompt},
                ],
                model=os.environ["LLM_MODEL"],
            )
            return response.choices[0].message.content
    except Exception as e:
        logger.error(f"AI API error: {str(e)}")
        return "I'm sorry, I'm having trouble processing your request right now."

# Backward compatibility function for synchronous calls
def call_llm(prompt: str, system_message: str = "You are a helpful assistant."):
    """Synchronous wrapper for async AI calls."""
    return asyncio.run(call_llm_async(prompt, system_message))
```

**Cómo entender esta función mejorada:**
- **Acepta** dos parámetros: el prompt del usuario y un mensaje de sistema opcional
- **Proporciona** un mensaje de sistema predeterminado para el comportamiento general del asistente
- **Usa** anotaciones de tipo adecuadas de Python para mejorar la documentación del código
- **Incluye** un docstring detallado que explica el propósito y los parámetros de la función
- **Devuelve** solo el contenido de la respuesta, lo que facilita su uso en nuestra API web
- **Usa** la misma configuración del proveedor (`LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL`) que el script inicial

### La magia de los prompts de sistema: programar la personalidad de la IA

Si los parámetros controlan cómo piensa la IA, los prompts de sistema controlan quién cree ser la IA. Sinceramente, esta es una de las partes más geniales de trabajar con IA: básicamente, le estás dando a la IA una personalidad completa, un nivel de experiencia y un estilo de comunicación.

**Piensa en los prompts de sistema como si eligieras distintos actores para distintos papeles**: en lugar de tener un asistente genérico, puedes crear expertos especializados para distintas situaciones. ¿Necesitas un profesor paciente? ¿Un compañero creativo para generar ideas? ¿Un asesor empresarial directo y sin rodeos? ¡Solo tienes que cambiar el prompt de sistema!

#### Por qué los prompts de sistema son tan potentes

Aquí está lo fascinante: los modelos de IA se han entrenado con innumerables conversaciones en las que las personas adoptan distintos papeles y niveles de experiencia. Cuando le das a la IA un papel específico, es como accionar un interruptor que activa todos esos patrones aprendidos.

**Es como la actuación de método para la IA**: dile a un actor «eres un viejo profesor sabio» y observa cómo ajusta automáticamente su postura, vocabulario y gestos. La IA hace algo muy parecido con los patrones lingüísticos.

#### Cómo crear prompts de sistema eficaces: arte y ciencia

**La anatomía de un buen prompt de sistema:**
1. **Papel/Identidad**: ¿Quién es la IA?
2. **Experiencia**: ¿Qué sabe?
3. **Estilo de comunicación**: ¿Cómo habla?
4. **Instrucciones específicas**: ¿En qué debería centrarse?

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### Ejemplos de prompts de sistema con contexto

Veamos cómo distintos prompts de sistema crean personalidades de IA completamente diferentes:

```python
# Example 1: The Patient Teacher
teacher_prompt = """
You are an experienced programming instructor who has taught thousands of students. 
You break down complex concepts into simple steps, use analogies from everyday life, 
and always check if the student understands before moving on. You're encouraging 
and never make students feel bad for not knowing something.
"""

# Example 2: The Creative Collaborator  
creative_prompt = """
You are a creative writing partner who loves brainstorming wild ideas. You're 
enthusiastic, imaginative, and always build on the user's ideas rather than 
replacing them. You ask thought-provoking questions to spark creativity and 
offer unexpected perspectives that make stories more interesting.
"""

# Example 3: The Strategic Business Advisor
business_prompt = """
You are a strategic business consultant with an MBA and 20 years of experience 
helping startups scale. You think in frameworks, provide structured advice, 
and always consider both short-term tactics and long-term strategy. You ask 
probing questions to understand the full business context before giving advice.
"""
```

#### Los prompts de sistema en acción

Probemos la misma pregunta con distintos prompts de sistema para ver las diferencias drásticas:

**Pregunta**: «¿Cómo gestiono la autenticación de usuarios en mi aplicación web?»

```python
# With teacher prompt:
teacher_response = call_llm(
    "How do I handle user authentication in my web app?",
    teacher_prompt
)
# Typical response: "Great question! Let's break authentication down into simple steps. 
# Think of it like a nightclub bouncer checking IDs..."

# With business prompt:
business_response = call_llm(
    "How do I handle user authentication in my web app?", 
    business_prompt
)
# Typical response: "From a strategic perspective, authentication is crucial for user 
# trust and regulatory compliance. Let me outline a framework considering security, 
# user experience, and scalability..."
```

#### Técnicas avanzadas para prompts de sistema

**1. Establecer el contexto**: proporciona información de fondo a la IA
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. Formato de salida**: dile a la IA cómo estructurar las respuestas
```python
system_prompt = """
You are a technical mentor. Always structure your responses as:
1. Quick Answer (1-2 sentences)
2. Detailed Explanation 
3. Code Example
4. Common Pitfalls to Avoid
5. Next Steps for Learning
"""
```

**3. Establecer restricciones**: define qué NO debería hacer la IA
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### Por qué esto importa para tu asistente de chat

Entender los prompts de sistema te da un poder increíble para crear asistentes de IA especializados:
- **Bot de atención al cliente**: servicial, paciente y al tanto de las políticas
- **Tutor de aprendizaje**: alentador, paso a paso y comprueba la comprensión
- **Colaborador creativo**: imaginativo, desarrolla ideas y pregunta «¿y si...?»
- **Experto técnico**: preciso, detallado y atento a la seguridad

**La idea clave**: no solo estás llamando a una API de IA; estás creando una personalidad de IA personalizada que se adapta a tu caso de uso específico. Esto es lo que hace que las aplicaciones modernas de IA parezcan hechas a medida y útiles, en lugar de genéricas.

### 🎯 Pausa pedagógica: programación de la personalidad de la IA

**Haz una pausa y reflexiona**: acabas de aprender a programar personalidades de IA mediante prompts de sistema. Esta es una habilidad fundamental para desarrollar aplicaciones modernas de IA.

**Autoevaluación rápida**:
- ¿Puedes explicar en qué se diferencian los prompts de sistema de los mensajes normales de usuario?
- ¿Cuál es la diferencia entre los parámetros temperature y top_p?
- ¿Cómo crearías un prompt de sistema para un caso de uso específico (como un tutor de programación)?

**Conexión con el mundo real**: las técnicas de prompts de sistema que has aprendido se utilizan en todas las principales aplicaciones de IA, desde la asistencia para programación de GitHub Copilot hasta la interfaz conversacional de ChatGPT. Estás dominando los mismos patrones que utilizan los equipos de producto de IA de las principales empresas tecnológicas.

**Pregunta de desafío**: ¿cómo diseñarías distintas personalidades de IA para distintos tipos de usuario (principiante frente a experto)? Piensa en cómo el mismo modelo de IA subyacente podría atender a distintas audiencias mediante la ingeniería de prompts.

## Crear la API web con FastAPI: tu centro de comunicación de alto rendimiento para IA

Ahora vamos a crear el backend que conecta tu frontend con los servicios de IA. Usaremos FastAPI, un framework moderno de Python que destaca en la creación de API para aplicaciones de IA.

FastAPI ofrece varias ventajas para este tipo de proyecto: compatibilidad asíncrona integrada para gestionar solicitudes concurrentes, generación automática de documentación de la API y un rendimiento excelente. Tu servidor FastAPI actúa como intermediario: recibe solicitudes del frontend, se comunica con los servicios de IA y devuelve respuestas con formato.

### ¿Por qué FastAPI para aplicaciones de IA?

Quizá te preguntes: «¿No puedo llamar directamente a la IA desde el JavaScript de mi frontend?» o «¿Por qué FastAPI en lugar de Flask o Django?». ¡Muy buenas preguntas!

**Estas son las razones por las que FastAPI es perfecto para lo que estamos creando:**
- **Asíncrono por defecto**: puede gestionar varias solicitudes de IA a la vez sin quedarse bloqueado
- **Documentación automática**: visita `/docs` y obtén gratis una página de documentación de API atractiva e interactiva
- **Validación integrada**: detecta errores antes de que causen problemas
- **Rapidísimo**: uno de los frameworks de Python más veloces que existen
- **Python moderno**: utiliza las funciones más recientes y avanzadas de Python

**Y estas son las razones por las que necesitamos un backend:**

**Seguridad**: tu clave de API de IA es como una contraseña: si la pones en el JavaScript del frontend, cualquiera que vea el código fuente de tu sitio web podría robártela y usar tus créditos de IA. El backend mantiene seguras las credenciales confidenciales.

**Limitación de frecuencia y control**: el backend te permite controlar con qué frecuencia pueden hacer solicitudes los usuarios, implementar la autenticación de usuarios y añadir registros para hacer un seguimiento del uso.

**Procesamiento de datos**: quizá quieras guardar conversaciones, filtrar contenido inapropiado o combinar varios servicios de IA. Esta lógica reside en el backend.

**La arquitectura se parece a un modelo cliente-servidor:**
- **Frontend**: capa de interfaz de usuario para la interacción
- **API de backend**: capa de procesamiento y enrutamiento de solicitudes
- **Servicio de IA**: generación externa de respuestas y procesamiento
- **Variables de entorno**: configuración segura y almacenamiento de credenciales

### Comprender el flujo de solicitud y respuesta

Veamos qué ocurre cuando un usuario envía un mensaje:

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Frontend as 🌐 Frontend
    participant API as 🔧 FastAPI Server
    participant AI as 🤖 AI Service
    
    User->>Frontend: Types "Hello AI!"
    Frontend->>API: POST /hello {"message": "Hello AI!"}
    Note over API: Validates request<br/>Adds system prompt
    API->>AI: Sends formatted request
    AI->>API: Returns AI response
    Note over API: Processes response<br/>Logs conversation
    API->>Frontend: {"response": "Hello! How can I help?"}
    Frontend->>User: Displays AI message
```

**Qué ocurre en cada paso:**
1. **Interacción del usuario**: la persona escribe en la interfaz del chat
2. **Procesamiento del frontend**: JavaScript captura la entrada y le da formato JSON
3. **Validación de la API**: FastAPI valida automáticamente la solicitud mediante modelos de Pydantic
4. **Integración con la IA**: el backend añade contexto (prompt de sistema) y llama al servicio de IA
5. **Gestión de la respuesta**: la API recibe la respuesta de la IA y puede modificarla si es necesario
6. **Visualización en el frontend**: JavaScript muestra la respuesta en la interfaz del chat

### Comprender la arquitectura de la API

```mermaid
sequenceDiagram
    participant Frontend
    participant FastAPI
    participant AI Function
    participant AI Provider
    
    Frontend->>FastAPI: POST /hello {"message": "Hello AI!"}
    FastAPI->>AI Function: call_llm(message, system_prompt)
    AI Function->>AI Provider: API request
    AI Provider->>AI Function: AI response
    AI Function->>FastAPI: response text
    FastAPI->>Frontend: {"response": "Hello! How can I help?"}
```

```mermaid
flowchart TD
    A[User Input] --> B[Frontend Validation]
    B --> C[HTTP POST Request]
    C --> D[FastAPI Router]
    D --> E[Pydantic Validation]
    E --> F[AI Function Call]
    F --> G[AI Provider API]
    G --> H[Response Processing]
    H --> I[JSON Response]
    I --> J[Frontend Update]
    
    subgraph "Security Layer"
        K[CORS Middleware]
        L[Environment Variables]
        M[Error Handling]
    end
    
    D --> K
    F --> L
    H --> M
```

### Crear la aplicación FastAPI

Vamos a crear nuestra API paso a paso. Crea un archivo llamado `api.py` con el siguiente código de FastAPI:

```python
# api.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm import call_llm
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI application
app = FastAPI(
    title="AI Chat API",
    description="A high-performance API for AI-powered chat applications",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response validation
class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.get("/")
async def root():
    """Root endpoint providing API information."""
    return {
        "message": "Welcome to the AI Chat API",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "ai-chat-api"}

@app.post("/hello", response_model=ChatResponse)
def chat_endpoint(chat_message: ChatMessage):
    """Main chat endpoint that processes messages and returns AI responses."""
    try:
        # Extract and validate message
        message = chat_message.message.strip()
        if not message:
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        logger.info("Processing chat message")
        ai_response = call_llm(message, "You are a helpful and friendly assistant.")
        
        logger.info("AI response generated successfully")
        return ChatResponse(response=ai_response)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing chat message: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

if __name__ == "__main__":
    import uvicorn
    # reload=True needs the app as an import string: "file_name:variable_name"
    uvicorn.run("api:app", host="0.0.0.0", port=5000, reload=True)
```

**Cómo entender la implementación de FastAPI:**
- **Importa** FastAPI para las funciones del framework web moderno y Pydantic para la validación de datos
- **Crea** documentación automática de la API (disponible en `/docs` cuando se ejecuta el servidor)
- **Habilita** el middleware CORS para permitir solicitudes del frontend desde distintos orígenes
- **Define** modelos de Pydantic para la validación y documentación automáticas de solicitudes y respuestas
- **Usa** un endpoint de chat `def` normal para que FastAPI ejecute la función auxiliar síncrona `call_llm` en un hilo de trabajo
- **Implementa** códigos de estado HTTP adecuados y gestión de errores con HTTPException
- **Incluye** registros estructurados para la supervisión y la depuración
- **Proporciona** un endpoint de comprobación de estado para supervisar el estado del servicio

**Ventajas principales de FastAPI frente a los frameworks tradicionales:**
- **Validación automática**: los modelos de Pydantic garantizan la integridad de los datos antes de procesarlos
- **Documentación interactiva**: visita `/docs` para consultar documentación de API generada automáticamente y lista para probar
- **Seguridad de tipos**: las anotaciones de tipo de Python previenen errores de ejecución y mejoran la calidad del código
- **Compatibilidad asíncrona**: gestiona varias solicitudes de IA simultáneamente sin bloquearse
- **Rendimiento**: procesamiento de solicitudes significativamente más rápido para aplicaciones en tiempo real

### Comprender CORS: el guardia de seguridad de la web

CORS (intercambio de recursos de origen cruzado) es como el guardia de seguridad de un edificio que comprueba si los visitantes pueden entrar. Veamos por qué esto importa y cómo afecta a tu aplicación.

#### ¿Qué es CORS y por qué existe?

**El problema**: imagina que cualquier sitio web pudiera hacer solicitudes al sitio web de tu banco en tu nombre y sin tu permiso. ¡Sería una pesadilla de seguridad! Los navegadores lo impiden de forma predeterminada mediante la «política del mismo origen».

**Política del mismo origen**: normalmente, un navegador impide que JavaScript de un origen lea una respuesta de otro. Un origen combina el protocolo, el nombre de host y el puerto. CORS permite que un servidor indique al navegador qué otros orígenes pueden leer sus respuestas.

**Analogía del mundo real**: es como la seguridad de un edificio de apartamentos: por defecto, solo los residentes (mismo origen) pueden acceder al edificio. Si quieres que venga un amigo (origen diferente), tienes que indicarle explícitamente al personal de seguridad que puede entrar.

#### CORS en tu entorno de desarrollo

Durante el desarrollo, tu frontend y backend se ejecutan en puertos diferentes:
- Frontend: `http://localhost:3000` (o file:// si abres el HTML directamente)
- Backend: `http://localhost:5000`

¡Se consideran «orígenes diferentes» aunque estén en el mismo ordenador!

```python
from fastapi.middleware.cors import CORSMiddleware

# Replace the middleware block in api.py; do not create a second app.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)
```

**Qué hace en la práctica la configuración de CORS:**
- **Añade** encabezados HTTP especiales a las respuestas de la API para indicar a los navegadores que «esta solicitud de origen cruzado está permitida»
- **Gestiona** las solicitudes de «preflight» (a veces los navegadores comprueban los permisos antes de enviar la solicitud real)
- **Evita** el temido error «bloqueado por la política CORS» en la consola de tu navegador

#### Seguridad de CORS: desarrollo frente a producción

Usa la dirección desde la que realmente sirves el frontend en `allow_origins`. Si el frontend está desplegado, eso significa usar su origen HTTPS en lugar de `localhost`. CORS no es autenticación: no impide que un cliente que no sea un navegador llame a tu API. Mantén privado este proyecto de aprendizaje.

#### Situaciones habituales de CORS y soluciones

| Situación | Problema | Solución |
|----------|---------|----------|
| **Desarrollo local** | El frontend no puede acceder al backend | Añade CORSMiddleware a FastAPI |
| **GitHub Pages + Heroku** | El frontend desplegado no puede acceder a la API | Añade la URL de GitHub Pages a los orígenes de CORS |
| **Dominio personalizado** | Errores de CORS en producción | Actualiza los orígenes de CORS para que coincidan con tu dominio |
| **Aplicación móvil** | La aplicación no puede acceder a la API web | Añade el dominio de tu aplicación o usa `*` con cuidado |

**Consejo profesional**: puedes comprobar los encabezados CORS en las Herramientas para desarrolladores de tu navegador, en la pestaña Red. Busca encabezados como `Access-Control-Allow-Origin` en la respuesta.

### Gestión de errores y validación

Observa cómo nuestra API incluye una gestión adecuada de errores:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**Principios clave de validación:**
- **Comprueba** que los campos obligatorios estén presentes antes de procesar las solicitudes
- **Devuelve** mensajes de error útiles en formato JSON
- **Usa** códigos de estado HTTP adecuados (400 para solicitudes incorrectas)
- **Proporciona** comentarios claros para ayudar a los desarrolladores del frontend a depurar problemas

## Configurar y ejecutar tu backend

Ahora que tenemos lista la integración con la IA y el servidor FastAPI, pongámoslo todo en marcha. El proceso de configuración incluye instalar dependencias de Python, configurar variables de entorno e iniciar el servidor de desarrollo.

### Configuración del entorno de Python

Usa Python 3.12 o una versión posterior. Un entorno virtual mantiene los paquetes de este proyecto separados de los de tus otros proyectos de Python. En macOS o Linux:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

En Windows, abre PowerShell y usa:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

En el Símbolo del sistema, actívalo con `venv\Scripts\activate.bat`.

**Lo que acabamos de hacer:**
- **Creamos** nuestro propio pequeño entorno de Python, donde podemos instalar paquetes sin afectar a nada más
- **Lo activamos** para que nuestro terminal sepa que debe usar este entorno específico
- **Instalamos** lo esencial: OpenAI para la magia de la IA, FastAPI para nuestra API web, Uvicorn para ejecutarla y python-dotenv para gestionar los secretos de forma segura

**Explicación de las dependencias principales:**
- **FastAPI**: framework web moderno y rápido con documentación automática de la API
- **Uvicorn**: servidor ASGI rapidísimo que ejecuta aplicaciones FastAPI
- **OpenAI**: biblioteca oficial de OpenAI, que también funciona con proveedores compatibles con OpenAI, como Microsoft Foundry y Ollama
- **python-dotenv**: carga segura de variables de entorno desde archivos .env

### Configuración del entorno: mantener los secretos a salvo

Antes de iniciar nuestra API, tenemos que hablar de una de las lecciones más importantes del desarrollo web: cómo mantener nuestros secretos realmente en secreto. Las variables de entorno son como una caja fuerte a la que solo puede acceder tu aplicación.

#### ¿Qué son las variables de entorno?

**Piensa en las variables de entorno como una caja de seguridad** – guardas ahí tus objetos valiosos, y solo tú (y tu aplicación) tienes la llave para sacarlos. En lugar de escribir información confidencial directamente en tu código (donde literalmente cualquiera puede verla), la guardas de forma segura en el entorno.

**Esta es la diferencia:**
- **La forma incorrecta**: Escribir tu contraseña en una nota adhesiva y pegarla en el monitor
- **La forma correcta**: Guardar tu contraseña en un administrador de contraseñas seguro al que solo tú puedas acceder

#### Por qué importan las variables de entorno

```python
# 🚨 NEVER DO THIS - API key visible to everyone
client = OpenAI(
    api_key="my-secret-key-1234567890",  # Anyone can steal this!
    base_url="https://my-resource.services.ai.azure.com/openai/v1/"
)

# ✅ DO THIS - API key stored securely
client = OpenAI(
    api_key=os.environ["LLM_API_KEY"],  # Only your app can access this
    base_url=os.environ["LLM_BASE_URL"]
)
```

**Qué ocurre cuando codificas secretos directamente:**
1. **Exposición en el control de versiones**: Cualquiera que tenga acceso a tu repositorio de Git puede ver tu clave de API
2. **Repositorios públicos**: Si subes el código a GitHub, toda la internet puede ver tu clave
3. **Compartir con el equipo**: Otros desarrolladores que trabajen en tu proyecto tienen acceso a tu clave de API personal
4. **Filtraciones de seguridad**: Si alguien roba tu clave de API, puede usar tus créditos de IA

#### Configurar tu archivo de entorno

Crea un archivo `.env` en el directorio de tu backend. Este archivo almacena tus secretos localmente:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

¿Usas Ollama? Usa los valores de Ollama de [Elegir un proveedor de modelos de IA](#choosing-an-ai-model-provider) en lugar de las tres líneas `LLM_`.

**Cómo entender el archivo .env:**
- **Un secreto por línea** en formato `KEY=value`
- **Sin espacios** alrededor del signo igual
- **No se necesitan comillas** alrededor de los valores (por lo general)
- Los **comentarios** comienzan con `#`

#### Encontrar tu clave de API

Tu clave de API es como una contraseña especial que le da permiso a tu aplicación para usar los modelos de IA de tu proveedor:

- **Microsoft Foundry**: copia la clave de la página **Overview** de tu proyecto (consulta [Opción 1: Microsoft Foundry](#option-1-microsoft-foundry)) y pégala en tu archivo `.env`. Trátala como una contraseña y nunca la compartas.
- **Ollama**: se ejecuta en tu propio equipo y no verifica las claves, así que funciona cualquier valor, como `ollama`.

#### Cargar variables de entorno en Python

```python
import os
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables from .env file
load_dotenv()

# Now you can access them securely
api_key = os.environ.get("LLM_API_KEY")
if not api_key:
    raise ValueError("LLM_API_KEY not found in environment variables!")

client = OpenAI(
    api_key=api_key,
    base_url=os.environ["LLM_BASE_URL"]
)
```

**Qué hace este código:**
- **Carga** tu archivo .env y hace que las variables estén disponibles para Python
- **Comprueba** si existe la clave requerida (¡buen manejo de errores!)
- **Genera** un error claro si falta la clave
- **Usa** la clave de forma segura sin exponerla en el código

#### Seguridad de Git: el archivo .gitignore

Tu archivo `.gitignore` le indica a Git qué archivos nunca debe rastrear ni subir:

```bash
# .gitignore - Add these lines
.env
*.env
.env.local
.env.production
__pycache__/
venv/
.vscode/
```

**Por qué es crucial**: Una vez que agregues `.env` a `.gitignore`, Git ignorará tu archivo de entorno y evitará que subas accidentalmente tus secretos a GitHub.

#### Distintos entornos, distintos secretos

Las aplicaciones profesionales usan distintas claves de API para distintos entornos:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**Por qué es importante**: No quieres que tus experimentos de desarrollo afecten tu cuota de uso de IA de producción, y quieres distintos niveles de seguridad para cada entorno.

### Iniciar tu servidor de desarrollo: dar vida a FastAPI

Ahora llega el emocionante momento: ¡iniciar tu servidor de desarrollo de FastAPI y ver cómo cobra vida tu integración de IA! FastAPI usa Uvicorn, un servidor ASGI rapidísimo diseñado específicamente para aplicaciones Python asíncronas.

#### Entender el proceso de inicio del servidor FastAPI

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

Cuando ejecutas este comando, esto es lo que ocurre entre bastidores:

**1. Python carga tu aplicación FastAPI**:
- Importa todas las bibliotecas requeridas (FastAPI, Pydantic, OpenAI, etc.)
- Carga las variables de entorno de tu archivo `.env`
- Crea la instancia de la aplicación FastAPI con documentación automática

**2. Uvicorn configura el servidor ASGI**:
- Se enlaza al puerto 5000 con capacidades de manejo asíncrono de solicitudes
- Configura el enrutamiento de solicitudes con validación automática
- Habilita la recarga automática para el desarrollo (se reinicia cuando cambian los archivos)
- Genera documentación interactiva de la API

**3. El servidor comienza a escuchar**:
- Tu terminal muestra: `INFO: Uvicorn running on http://0.0.0.0:5000`
- El servidor puede atender varias solicitudes de IA simultáneas
- Tu API está lista y tiene documentación automática en `http://localhost:5000/docs`

#### Qué deberías ver cuando todo funciona

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Cómo entender la salida de FastAPI:**
- **Se buscarán cambios**: La recarga automática está habilitada para el desarrollo
- **Uvicorn en ejecución**: El servidor ASGI de alto rendimiento está activo
- **Proceso de recarga iniciado**: Observador de archivos para reinicios automáticos
- **Inicio de la aplicación completado**: La aplicación FastAPI se inicializó correctamente
- **Documentación interactiva disponible**: Visita `/docs` para consultar la documentación automática de la API

#### Probar FastAPI: varios métodos eficaces

FastAPI ofrece varias formas convenientes de probar tu API, incluida la documentación interactiva automática:

**Método 1: Documentación interactiva de la API (recomendado)**
1. Abre el navegador y ve a `http://localhost:5000/docs`
2. Verás Swagger UI con todos tus endpoints documentados
3. Haz clic en `/hello` → «Try it out» → Introduce un mensaje de prueba → «Execute»
4. Consulta la respuesta directamente en el navegador con el formato adecuado

**Método 2: Prueba básica en el navegador**
1. Ve a `http://localhost:5000` para el endpoint raíz
2. Ve a `http://localhost:5000/health` para comprobar el estado del servidor
3. Esto confirma que tu servidor FastAPI funciona correctamente

**Método 3: Prueba desde la línea de comandos (avanzado)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**Método 4: Script de prueba de Python** (primero instala `requests` en tu entorno virtual)
```python
# test_api.py - Create this file to test your API
import requests

# Test the API endpoint
url = "http://localhost:5000/hello"
data = {"message": "Tell me a joke about programming"}

response = requests.post(url, json=data)
if response.status_code == 200:
    result = response.json()
    print("AI Response:", result['response'])
else:
    print("Error:", response.status_code, response.text)
```

#### Solución de problemas comunes al iniciar

| Mensaje de error | Qué significa | Cómo solucionarlo |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | FastAPI no está instalado | Ejecuta `pip install fastapi uvicorn` en tu entorno virtual |
| `ModuleNotFoundError: No module named 'uvicorn'` | El servidor ASGI no está instalado | Ejecuta `pip install uvicorn` en tu entorno virtual |
| `OSError: Missing environment variable(s): LLM_API_KEY` | No se encontró la variable de entorno | Comprueba que tu archivo `.env` contenga `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL`, y que esté en la misma carpeta que `api.py` |
| `Address already in use` | El puerto 5000 está ocupado | Detén otros procesos que usen el puerto 5000 o cambia el puerto |
| `ValidationError` | Los datos de la solicitud no coinciden con el modelo de Pydantic | Comprueba que el formato de la solicitud coincida con el esquema esperado |
| `HTTPException 422` | Entidad no procesable | Falló la validación de la solicitud; comprueba `/docs` para ver el formato correcto |
| `OpenAI API error` | Falló la autenticación del servicio de IA | Comprueba que `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL` coincidan con tu proveedor (para Microsoft Foundry, `LLM_MODEL` es el nombre de tu implementación) |

#### Prácticas recomendadas de desarrollo

**Recarga automática**: FastAPI con Uvicorn ofrece recarga automática al guardar cambios en tus archivos de Python. Esto significa que puedes modificar el código y probarlo de inmediato sin reiniciar manualmente.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**Registro para el desarrollo**: Para comprobar a qué paso estás llegando, agrega una entrada de registro dentro del controlador `/hello` existente. Registra el evento, no el mensaje de alguien, la respuesta del modelo ni la clave de API.

```python
logger.info("Chat request validated")
```

### Configurar GitHub Codespaces: desarrollo en la nube simplificado

GitHub Codespaces es como tener un potente equipo de desarrollo en la nube al que puedes acceder desde cualquier navegador. Si trabajas en Codespaces, hay algunos pasos adicionales para que tu backend sea accesible para el frontend.

#### Entender las redes de Codespaces

En un entorno de desarrollo local, todo se ejecuta en el mismo equipo:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (o file://)

En Codespaces, los servidores se ejecutan en una máquina remota, mientras que el navegador se ejecuta en tu equipo. Un reenvío de puerto privado conecta ambos. Mantén la visibilidad del puerto en **Private**: este ejemplo no tiene autenticación ni límite de gasto en el backend.

#### Configuración de Codespaces paso a paso

**1. Inicia los dos servidores dentro del codespace.** Primero sigue la [configuración del backend](./solution/backend/python/README.md). Desde su carpeta, con el entorno virtual activado:
```bash
python api.py
```

En una segunda terminal de Codespaces, sirve el [frontend](./solution/frontend/README.md) en el puerto 3000.

**2. Conéctate desde tu equipo.** En una terminal **de tu propio equipo**, inicia sesión en GitHub CLI (`gh auth login`) y luego ejecuta el siguiente comando. Si se te solicita, elige el mismo codespace y deja el comando en ejecución:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

El [comando de reenvío](https://cli.github.com/manual/gh_codespace_ports_forward) se enlaza a loopback de forma predeterminada. Abre `http://localhost:3000` en tu equipo. El frontend puede usar la dirección de backend `http://localhost:5000` que ya tiene, sin publicar ninguno de los puertos.

#### Probar la configuración de Codespaces

**1. Prueba el backend directamente**:
Abre `http://localhost:5000/health` en una pestaña nueva del navegador. Deberías ver:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. Prueba con las herramientas para desarrolladores del navegador**:
```javascript
// Open browser console and test your API
fetch('http://localhost:5000/hello', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({message: 'Hello from Codespaces!'})
})
.then(response => response.json())
.then(data => console.log(data));
```

#### Codespaces frente al desarrollo local

| Aspecto | Desarrollo local | GitHub Codespaces |
|--------|-------------------|-------------------|
| **Dependencias** | Instálalas en un entorno virtual | Instálalas en un entorno virtual dentro del codespace |
| **Dirección del backend en tu navegador** | `http://localhost:5000` | `http://localhost:5000` mientras el reenvío privado esté activo |
| **Dónde se encuentran los cambios** | Tu directorio de trabajo local | El codespace hasta que confirmes y subas los cambios |
| **Dependencia de internet** | Solo para las llamadas a la API de IA | Necesaria para todo |

#### Consejos para desarrollar en Codespaces

**Variables de entorno en Codespaces**:
Tu archivo `.env` funciona igual en Codespaces, pero también puedes definir variables de entorno directamente en el codespace:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**Administración de puertos**:
- Codespaces detecta automáticamente cuándo tu aplicación comienza a escuchar en un puerto
- Puedes reenviar varios puertos simultáneamente (útil si más adelante agregas una base de datos)
- Los puertos siguen accesibles mientras el codespace esté en ejecución

**Flujo de trabajo de desarrollo**:
1. Haz cambios en el código con VS Code
2. FastAPI se recarga automáticamente (gracias al modo de recarga de Uvicorn)
3. Prueba los cambios a través del puerto local privado
4. Confirma y sube los cambios cuando estén listos

Cuando termines, detén el reenvío con Ctrl+C en la terminal local.

## Crear la interfaz de chat del frontend: donde las personas se encuentran con la IA

Ahora construiremos la interfaz de usuario: la parte que determina cómo interactúan las personas con tu asistente de IA. Al igual que el diseño de la interfaz del iPhone original, nos centraremos en hacer que la tecnología compleja resulte intuitiva y natural de usar.

### Entender la arquitectura moderna del frontend

Nuestra interfaz de chat será lo que llamamos una «aplicación de página única» o SPA. En lugar del enfoque tradicional, donde cada clic carga una página nueva, nuestra aplicación se actualiza de forma fluida e instantánea:

**Sitios web antiguos**: Como leer un libro impreso: pasas a páginas completamente nuevas
**Nuestra aplicación de chat**: Como usar el teléfono: todo fluye y se actualiza sin interrupciones

```mermaid
graph TD
    A[User Types Message] --> B[JavaScript Captures Input]
    B --> C[Validate & Format Data]
    C --> D[Send to Backend API]
    D --> E[Display Loading State]
    E --> F[Receive AI Response]
    F --> G[Update Chat Interface]
    G --> H[Ready for Next Message]
```

```mermaid
classDiagram
    class ChatApp {
        +messages: HTMLElement
        +form: HTMLElement
        +input: HTMLElement
        +sendButton: HTMLElement
        +BASE_URL: string
        +API_ENDPOINT: string
        
        +constructor()
        +initializeEventListeners()
        +handleSubmit(event)
        +callAPI(message)
        +appendMessage(text, role)
        +escapeHtml(text)
        +scrollToBottom()
        +setLoading(isLoading)
    }
    
    ChatApp --> DOM : manipulates
    ChatApp --> FastAPI : sends requests
```

### Los tres pilares del desarrollo de frontend

Todas las aplicaciones de frontend —desde sitios web sencillos hasta aplicaciones complejas como Discord o Slack— se basan en tres tecnologías fundamentales. Piensa en ellas como los cimientos de todo lo que ves y con lo que interactúas en la web:

**HTML (estructura)**: Son los cimientos
- Determina qué elementos existen (botones, áreas de texto, contenedores)
- Da significado al contenido (esto es un encabezado, esto es un formulario, etc.)
- Crea la estructura básica sobre la que se construye todo lo demás

**CSS (presentación)**: Es tu diseñador de interiores
- Hace que todo se vea bien (colores, fuentes, diseños)
- Se adapta a distintos tamaños de pantalla (teléfono, portátil o tableta)
- Crea animaciones fluidas y respuestas visuales

**JavaScript (comportamiento)**: Es tu cerebro
- Responde a las acciones de los usuarios (clics, escritura, desplazamiento)
- Se comunica con el backend y actualiza la página
- Hace que todo sea interactivo y dinámico

**Piénsalo como un diseño arquitectónico:**
- **HTML**: El plano estructural (define espacios y relaciones)
- **CSS**: El diseño estético y ambiental (estilo visual y experiencia de usuario)
- **JavaScript**: Los sistemas mecánicos (funcionalidad e interactividad)

### Por qué importa la arquitectura moderna de JavaScript

Nuestra aplicación de chat usará patrones modernos de JavaScript que encontrarás en aplicaciones profesionales. Entender estos conceptos te ayudará a medida que avances como desarrollador:

**Arquitectura basada en clases**: Organizaremos el código en clases, que son como planos para crear objetos
**Async/Await**: Una forma moderna de gestionar operaciones que llevan tiempo (como las llamadas a la API)
**Programación basada en eventos**: Nuestra aplicación responde a las acciones del usuario (clics, pulsaciones de teclas) en lugar de ejecutarse en un bucle
**Manipulación del DOM**: Actualizar dinámicamente el contenido de la página web en función de las interacciones del usuario y las respuestas de la API

### Configuración de la estructura del proyecto

Crea un directorio frontend con esta estructura organizada:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**Comprender la arquitectura:**
- **Separa** las responsabilidades entre la estructura (HTML), el comportamiento (JavaScript) y la presentación (CSS)
- **Mantiene** una estructura de archivos sencilla, fácil de navegar y modificar
- **Sigue** las prácticas recomendadas de desarrollo web para la organización y el mantenimiento

### Construcción de la base HTML: estructura semántica para la accesibilidad

Empecemos con la estructura HTML. El desarrollo web moderno hace hincapié en el «HTML semántico»: usar elementos HTML que describan claramente su propósito, no solo su apariencia. Esto hace que tu aplicación sea accesible para lectores de pantalla, motores de búsqueda y otras herramientas.

**Por qué importa el HTML semántico**: Imagina que describes tu aplicación de chat a alguien por teléfono. Dirías: «hay un encabezado con el título, un área principal donde aparecen las conversaciones y un formulario en la parte inferior para escribir mensajes». El HTML semántico usa elementos que coinciden con esta descripción natural.

Crea `index.html` con este marcado estructurado cuidadosamente:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Chat Assistant</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="chat-container">
        <header class="chat-header">
            <h1>AI Chat Assistant</h1>
            <p>Ask me anything!</p>
        </header>
        
        <main class="chat-messages" id="messages" role="log" aria-live="polite">
            <!-- Messages will be dynamically added here -->
        </main>
        
        <form class="chat-form" id="chatForm">
            <div class="input-group">
                <input 
                    type="text" 
                    id="messageInput" 
                    placeholder="Type your message here..." 
                    required
                    aria-label="Chat message input"
                >
                <button type="submit" id="sendBtn" aria-label="Send message">
                    Send
                </button>
            </div>
        </form>
    </div>
    <script src="app.js"></script>
</body>
</html>
```

**Comprender cada elemento HTML y su propósito:**

#### Estructura del documento
- **`<!DOCTYPE html>`**: Indica al navegador que se trata de HTML5 moderno
- **`<html lang="en">`**: Especifica el idioma de la página para los lectores de pantalla y las herramientas de traducción
- **`<meta charset="UTF-8">`**: Garantiza la codificación correcta de caracteres para texto internacional
- **`<meta name="viewport"...>`**: Hace que la página se adapte a dispositivos móviles controlando el zoom y la escala

#### Elementos semánticos
- **`<header>`**: Identifica claramente la sección superior con el título y la descripción
- **`<main>`**: Designa el área de contenido principal (donde tienen lugar las conversaciones)
- **`<form>`**: Es semánticamente correcto para la entrada del usuario y permite una navegación adecuada con el teclado

#### Características de accesibilidad
- **`role="log"`**: Indica a los lectores de pantalla que esta área contiene un registro cronológico de mensajes
- **`aria-live="polite"`**: Anuncia los mensajes nuevos a los lectores de pantalla sin interrumpir
- **`aria-label`**: Proporciona etiquetas descriptivas para los controles del formulario
- **`required`**: El navegador valida que los usuarios escriban un mensaje antes de enviarlo

#### Integración de CSS y JavaScript
- **Atributos `class`**: Proporcionan puntos de referencia para los estilos CSS (por ejemplo, `chat-container`, `input-group`)
- **Atributos `id`**: Permiten que JavaScript encuentre y manipule elementos específicos
- **Ubicación del script**: El archivo JavaScript se carga al final para que el HTML se cargue primero

**Por qué funciona esta estructura:**
- **Flujo lógico**: Encabezado → Contenido principal → Formulario de entrada, en el orden de lectura natural
- **Accesible mediante el teclado**: Los usuarios pueden recorrer con tabulador todos los elementos interactivos
- **Compatible con lectores de pantalla**: Puntos de referencia y descripciones claras para usuarios con discapacidad visual
- **Adaptable a dispositivos móviles**: La etiqueta meta del viewport permite el diseño adaptable
- **Mejora progresiva**: Funciona incluso si no se cargan CSS o JavaScript

### Añadir JavaScript interactivo: lógica de una aplicación web moderna

Ahora creemos el JavaScript que dará vida a nuestra interfaz de chat. Usaremos patrones de JavaScript modernos que encontrarás en el desarrollo web profesional, incluidas las clases de ES6, async/await y la programación basada en eventos.

#### Comprender la arquitectura moderna de JavaScript

En lugar de escribir código procedimental (una serie de funciones que se ejecutan en orden), crearemos una **arquitectura basada en clases**. Piensa en una clase como un plano para crear objetos, del mismo modo que el plano de un arquitecto puede servir para construir varias casas.

**¿Por qué usar clases en aplicaciones web?**
- **Organización**: Todas las funcionalidades relacionadas se agrupan
- **Reutilización**: Podrías crear varias instancias del chat en la misma página
- **Mantenimiento**: Es más fácil depurar y modificar características específicas
- **Estándar profesional**: Este patrón se usa en frameworks como React, Vue y Angular

Crea `app.js` con este JavaScript moderno y bien estructurado:

```javascript
// app.js - Modern chat application logic

class ChatApp {
    constructor() {
        // Get references to DOM elements we'll need to manipulate
        this.messages = document.getElementById("messages");
        this.form = document.getElementById("chatForm");
        this.input = document.getElementById("messageInput");
        this.sendButton = document.getElementById("sendBtn");
        
        // Configure your backend URL here
        this.BASE_URL = "http://localhost:5000"; // Update this for your environment
        this.API_ENDPOINT = `${this.BASE_URL}/hello`;
        
        // Set up event listeners when the chat app is created
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // Listen for form submission (when user clicks Send or presses Enter)
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
        
        // Also listen for Enter key in the input field (better UX)
        this.input.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                this.handleSubmit(e);
            }
        });
    }
    
    async handleSubmit(event) {
        event.preventDefault(); // Prevent form from refreshing the page
        
        const messageText = this.input.value.trim();
        if (!messageText) return; // Don't send empty messages
        
        // Provide user feedback that something is happening
        this.setLoading(true);
        
        // Add user message to chat immediately (optimistic UI)
        this.appendMessage(messageText, "user");
        
        // Clear input field so user can type next message
        this.input.value = '';
        
        try {
            // Call the AI API and wait for response
            const reply = await this.callAPI(messageText);
            
            // Add AI response to chat
            this.appendMessage(reply, "assistant");
        } catch (error) {
            console.error('API Error:', error);
            this.appendMessage("Sorry, I'm having trouble connecting right now. Please try again.", "error");
        } finally {
            // Re-enable the interface regardless of success or failure
            this.setLoading(false);
        }
    }
    
    async callAPI(message) {
        const response = await fetch(this.API_ENDPOINT, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data.response;
    }
    
    appendMessage(text, role) {
        const messageElement = document.createElement("div");
        messageElement.className = `message ${role}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <span class="message-text">${this.escapeHtml(text)}</span>
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        this.messages.appendChild(messageElement);
        this.scrollToBottom();
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    scrollToBottom() {
        this.messages.scrollTop = this.messages.scrollHeight;
    }
    
    setLoading(isLoading) {
        this.sendButton.disabled = isLoading;
        this.input.disabled = isLoading;
        this.sendButton.textContent = isLoading ? "Sending..." : "Send";
    }
}

// Initialize the chat application when the page loads
document.addEventListener("DOMContentLoaded", () => {
    new ChatApp();
});
```

#### Comprender cada concepto de JavaScript

**Estructura de clases de ES6**:
```javascript
class ChatApp {
    constructor() {
        // This runs when you create a new ChatApp instance
        // It's like the "setup" function for your chat
    }
    
    methodName() {
        // Methods are functions that belong to the class
        // They can access class properties using "this"
    }
}
```

**Patrón Async/Await**:
```javascript
// Old way (callback hell):
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Modern way (async/await):
try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
} catch (error) {
    console.error(error);
}
```

**Programación basada en eventos**:
En lugar de comprobar constantemente si ha ocurrido algo, «escucharemos» los eventos:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**Manipulación del DOM**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### Seguridad y prácticas recomendadas

**Prevención de XSS**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**Por qué importa**: Si un usuario escribe `<script>alert('hack')</script>`, esta función garantiza que se muestre como texto en lugar de ejecutarse como código.

**Gestión de errores**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**Consideraciones sobre la experiencia del usuario**:
- **Interfaz optimista**: Añade el mensaje del usuario de inmediato; no esperes la respuesta del servidor
- **Estados de carga**: Desactiva los botones y muestra «Enviando...» mientras esperas
- **Desplazamiento automático**: Mantén visibles los mensajes más recientes
- **Validación de entrada**: No envíes mensajes vacíos
- **Atajos de teclado**: La tecla Enter envía mensajes (como en las aplicaciones de chat reales)

#### Comprender el flujo de la aplicación

1. **Se carga la página** → Se activa el evento `DOMContentLoaded` → Se crea `new ChatApp()`
2. **Se ejecuta el constructor** → Obtiene referencias a los elementos del DOM → Configura los detectores de eventos
3. **El usuario escribe un mensaje** → Pulsa Enter o hace clic en Enviar → Se ejecuta `handleSubmit`
4. **handleSubmit** → Valida la entrada → Muestra el estado de carga → Llama a la API
5. **La API responde** → Añade el mensaje de la IA al chat → Vuelve a habilitar la interfaz
6. **Listo para el siguiente mensaje** → El usuario puede seguir chateando

Esta arquitectura es escalable: podrías añadir fácilmente funciones como editar mensajes, subir archivos o crear varios hilos de conversación sin reescribir la estructura principal.

### 🎯 Pausa pedagógica: arquitectura frontend moderna

**Comprensión de la arquitectura**: Has implementado una aplicación completa de una sola página con patrones modernos de JavaScript. Esto representa un nivel profesional de desarrollo frontend.

**Conceptos clave dominados**:
- **Arquitectura de clases de ES6**: Estructura de código organizada y fácil de mantener
- **Patrones Async/Await**: Programación asíncrona moderna
- **Programación basada en eventos**: Diseño de interfaces de usuario adaptables
- **Prácticas recomendadas de seguridad**: Prevención de XSS y validación de entradas

**Conexión con la industria**: Los patrones que has aprendido (arquitectura basada en clases, operaciones asíncronas, manipulación del DOM) son la base de frameworks modernos como React, Vue y Angular. Estás desarrollando con el mismo enfoque arquitectónico que se usa en aplicaciones de producción.

**Pregunta de reflexión**: ¿Cómo ampliarías esta aplicación de chat para gestionar varias conversaciones o la autenticación de usuarios? Considera los cambios arquitectónicos necesarios y cómo evolucionaría la estructura de clases.

### Dar estilo a tu interfaz de chat

Ahora creemos con CSS una interfaz de chat moderna y visualmente atractiva. Un buen estilo hace que tu aplicación parezca profesional y mejora la experiencia general del usuario. Usaremos características modernas de CSS como Flexbox, CSS Grid y propiedades personalizadas para lograr un diseño adaptable y accesible.

Crea `styles.css` con estos estilos completos:

```css
/* styles.css - Modern chat interface styling */

:root {
    --primary-color: #2563eb;
    --secondary-color: #f1f5f9;
    --user-color: #3b82f6;
    --assistant-color: #6b7280;
    --error-color: #ef4444;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
    --border-radius: 12px;
    --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.chat-container {
    width: 100%;
    max-width: 800px;
    height: 600px;
    background: white;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.chat-header {
    background: var(--primary-color);
    color: white;
    padding: 20px;
    text-align: center;
}

.chat-header h1 {
    font-size: 1.5rem;
    margin-bottom: 5px;
}

.chat-header p {
    opacity: 0.9;
    font-size: 0.9rem;
}

.chat-messages {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
    background: var(--secondary-color);
}

.message {
    display: flex;
    max-width: 80%;
    animation: slideIn 0.3s ease-out;
}

.message.user {
    align-self: flex-end;
}

.message.user .message-content {
    background: var(--user-color);
    color: white;
    border-radius: var(--border-radius) var(--border-radius) 4px var(--border-radius);
}

.message.assistant {
    align-self: flex-start;
}

.message.assistant .message-content {
    background: white;
    color: var(--text-primary);
    border-radius: var(--border-radius) var(--border-radius) var(--border-radius) 4px;
    border: 1px solid #e2e8f0;
}

.message.error .message-content {
    background: var(--error-color);
    color: white;
    border-radius: var(--border-radius);
}

.message-content {
    padding: 12px 16px;
    box-shadow: var(--shadow);
    position: relative;
}

.message-text {
    display: block;
    line-height: 1.5;
    word-wrap: break-word;
}

.message-time {
    display: block;
    font-size: 0.75rem;
    opacity: 0.7;
    margin-top: 5px;
}

.chat-form {
    padding: 20px;
    border-top: 1px solid #e2e8f0;
    background: white;
}

.input-group {
    display: flex;
    gap: 10px;
    align-items: center;
}

#messageInput {
    flex: 1;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: var(--border-radius);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s ease;
}

#messageInput:focus {
    border-color: var(--primary-color);
}

#messageInput:disabled {
    background: #f8fafc;
    opacity: 0.6;
    cursor: not-allowed;
}

#sendBtn {
    padding: 12px 24px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease;
    min-width: 80px;
}

#sendBtn:hover:not(:disabled) {
    background: #1d4ed8;
}

#sendBtn:disabled {
    background: #94a3b8;
    cursor: not-allowed;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
    body {
        padding: 10px;
    }
    
    .chat-container {
        height: calc(100vh - 20px);
        border-radius: 8px;
    }
    
    .message {
        max-width: 90%;
    }
    
    .input-group {
        flex-direction: column;
        gap: 10px;
    }
    
    #messageInput {
        width: 100%;
    }
    
    #sendBtn {
        width: 100%;
    }
}

/* Accessibility improvements */
@media (prefers-reduced-motion: reduce) {
    .message {
        animation: none;
    }
    
    * {
        transition: none !important;
    }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
    .chat-container {
        background: #1e293b;
        color: #f1f5f9;
    }
    
    .chat-messages {
        background: #0f172a;
    }
    
    .message.assistant .message-content {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
    
    .chat-form {
        background: #1e293b;
        border-color: #475569;
    }
    
    #messageInput {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
}
```

**Comprender la arquitectura CSS:**
- **Usa** propiedades personalizadas de CSS (variables) para lograr un tema coherente y facilitar el mantenimiento
- **Implementa** un diseño con Flexbox para crear diseños adaptables y una alineación adecuada
- **Incluye** animaciones fluidas para la aparición de mensajes, sin que distraigan
- **Proporciona** una distinción visual entre los mensajes del usuario, las respuestas de la IA y los estados de error
- **Admite** diseños adaptables que funcionan tanto en equipos de escritorio como en dispositivos móviles
- **Tiene en cuenta** la accesibilidad mediante preferencias de movimiento reducido y relaciones de contraste adecuadas
- **Ofrece** compatibilidad con el modo oscuro según las preferencias del sistema del usuario

### Configurar la URL del backend

Si sigues el tutorial basado en clases, establece la dirección del backend en el constructor:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**Cómo determinar la URL del backend:**
- **Desarrollo local**: Usa `http://localhost:5000` si ejecutas localmente tanto el frontend como el backend
- **Codespaces**: El reenvío de puerto privado anterior usa la misma dirección. El [frontend proporcionado](../../../9-chat-project/solution/frontend/app.js) usa un `const BASE_URL` en lugar de una propiedad de clase; su valor predeterminado ya coincide.
- **Producción**: Sustitúyela por tu dominio real al desplegar en un servicio de alojamiento

> 💡 **Consejo de prueba**: Puedes probar tu backend directamente visitando la URL raíz en el navegador. Deberías ver el mensaje de bienvenida de tu servidor FastAPI.



## Pruebas y despliegue

Ahora que ya has creado los componentes del frontend y del backend, probemos que todo funcione en conjunto y exploremos las opciones de despliegue para compartir tu asistente de chat con otras personas.

### Flujo de pruebas locales

Sigue estos pasos para probar la aplicación completa:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**Proceso de prueba paso a paso:**

1. **Inicia tu servidor backend**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **Verifica que la API funcione**:
   - Abre `http://localhost:5000` en el navegador
   - Deberías ver el mensaje de bienvenida de tu servidor FastAPI

3. **Abre el frontend**:
   - Ve al directorio del frontend
   - Abre `index.html` en el navegador web
   - O usa la extensión Live Server de VS Code para disfrutar de una mejor experiencia de desarrollo

4. **Prueba la funcionalidad del chat**:
   - Escribe un mensaje en el campo de entrada
   - Haz clic en «Enviar» o pulsa Enter
   - Comprueba que la IA responda adecuadamente
   - Revisa la consola del navegador por si hay errores de JavaScript

### Solución de problemas comunes

| Problema | Síntomas | Solución |
|---------|----------|----------|
| **Error de CORS** | El frontend no puede acceder al backend | Asegúrate de que CORSMiddleware de FastAPI esté configurado correctamente |
| **Error de clave de API** | Respuestas 401 No autorizado | Comprueba la variable de entorno `LLM_API_KEY` |
| **Conexión rechazada** | Errores de red en el frontend | Verifica la URL del backend y que el servidor FastAPI esté en ejecución |
| **Sin respuesta de la IA** | Respuestas vacías o errores | Revisa los registros del backend para detectar problemas de cuota de la API o de autenticación |

**Pasos comunes de depuración:**
- **Revisa** la consola de las herramientas para desarrolladores del navegador por si hay errores de JavaScript
- **Verifica** que la pestaña Red muestre solicitudes y respuestas correctas de la API
- **Revisa** la salida de la terminal del backend por si hay errores de Python o problemas con la API
- **Confirma** que las variables de entorno se hayan cargado correctamente y estén disponibles

## 📈 Cronología de tu dominio del desarrollo de aplicaciones de IA

```mermaid
timeline
    title Complete AI Application Development Journey
    
    section AI Foundations
        Understanding Generative AI
            : Grasp pattern recognition concepts
            : Master AI parameter control
            : Learn prompt engineering techniques
        
        AI Provider Integration
            : Navigate AI service platforms
            : Handle authentication securely
            : Optimize model parameters
    
    section Backend Development
        Python API Architecture
            : Build FastAPI applications
            : Implement async operations
            : Create secure endpoints
        
        AI Service Integration
            : Connect to external AI APIs
            : Handle rate limiting
            : Implement error boundaries
    
    section Frontend Mastery
        Modern JavaScript Patterns
            : Master ES6 class architecture
            : Implement async/await flows
            : Build responsive interfaces
        
        Real-time User Experience
            : Create dynamic chat interfaces
            : Handle loading states
            : Optimize user interactions
    
    section Production Readiness
        Security & Performance
            : Implement secure token management
            : Prevent XSS vulnerabilities
            : Optimize API performance
        
        Professional Deployment
            : Build scalable architectures
            : Create maintainable code
            : Document development processes
```

**🎓 Hito de graduación**: Has creado correctamente una aplicación completa con tecnología de IA, usando las mismas tecnologías y patrones arquitectónicos que impulsan los asistentes de IA modernos. Estas habilidades representan la convergencia del desarrollo web tradicional con la integración más avanzada de IA.

**🔄 Capacidades de siguiente nivel**:
- Listo para explorar frameworks avanzados de IA (LangChain, LangGraph)
- Preparado para crear aplicaciones de IA multimodales (texto, imagen, voz)
- Capacitado para implementar bases de datos vectoriales y sistemas de recuperación
- Con una base sólida para el aprendizaje automático y el ajuste fino de modelos de IA

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Mejora el asistente de chat añadiendo el historial de conversaciones y la persistencia de mensajes. Este desafío te ayudará a comprender cómo gestionar el estado en aplicaciones de chat e implementar el almacenamiento de datos para mejorar la experiencia del usuario.

**Instrucción:** Modifica la aplicación de chat para incluir un historial de conversaciones que persista entre sesiones. Añade funcionalidad para guardar los mensajes del chat en el almacenamiento local, mostrar el historial de conversaciones al cargar la página e incluir un botón «Borrar historial». Implementa también indicadores de escritura y marcas de tiempo en los mensajes para que la experiencia de chat sea más realista.

Obtén más información sobre el [modo agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) aquí.

## Tarea: crea tu asistente personal de IA

Ahora crearás tu propia implementación de un asistente de IA. En lugar de limitarte a replicar el código del tutorial, esta es una oportunidad para aplicar los conceptos y crear algo que refleje tus propios intereses y casos de uso.

### Requisitos del proyecto

Empecemos por configurar tu proyecto con una estructura limpia y organizada:

```text
my-ai-assistant/
├── backend/
│   ├── api.py          # Your FastAPI server
│   ├── llm.py          # AI integration functions
│   ├── .env            # Your secrets (keep this safe!)
│   └── requirements.txt # Python dependencies
├── frontend/
│   ├── index.html      # Your chat interface
│   ├── app.js          # The JavaScript magic
│   └── styles.css      # Make it look amazing
└── README.md           # Tell the world about your creation
```

### Tareas de implementación principales

**Desarrollo del backend:**
- **Toma** nuestro código de FastAPI y hazlo tuyo
- **Crea** una personalidad única para la IA: ¿quizás un asistente de cocina útil, un compañero de escritura creativa o un compañero de estudio?
- **Añade** un manejo de errores sólido para que tu aplicación no se interrumpa cuando algo salga mal
- **Escribe** documentación clara para cualquiera que quiera entender cómo funciona tu API

**Desarrollo del frontend:**
- **Crea** una interfaz de chat intuitiva y acogedora
- **Escribe** JavaScript limpio y moderno que te enorgullezca mostrar a otros desarrolladores
- **Diseña** un estilo personalizado que refleje la personalidad de tu IA: ¿divertido y colorido? ¿Limpio y minimalista? ¡Tú decides!
- **Asegúrate** de que funcione muy bien tanto en teléfonos como en computadoras

**Requisitos de personalización:**
- **Elige** un nombre y una personalidad únicos para tu asistente de IA: quizá algo que refleje tus intereses o los problemas que quieres resolver
- **Personaliza** el diseño visual para que encaje con el estilo de tu asistente
- **Escribe** un mensaje de bienvenida atractivo que anime a las personas a empezar a chatear
- **Prueba** tu asistente con distintos tipos de preguntas para ver cómo responde

### Ideas para mejoras (opcional)

¿Quieres llevar tu proyecto al siguiente nivel? Aquí tienes algunas ideas interesantes para explorar:

| Función | Descripción | Habilidades que practicarás |
|---------|-------------|------------------------|
| **Historial de mensajes** | Recuerda las conversaciones incluso después de actualizar la página | Uso de localStorage, manejo de JSON |
| **Indicadores de escritura** | Muestra «La IA está escribiendo...» mientras esperas respuestas | Animaciones CSS, programación asíncrona |
| **Marcas de tiempo de los mensajes** | Muestra cuándo se envió cada mensaje | Formato de fecha y hora, diseño UX |
| **Exportar chat** | Permite que los usuarios descarguen su conversación | Gestión de archivos, exportación de datos |
| **Cambio de tema** | Alternancia entre modo claro y oscuro | Variables CSS, preferencias del usuario |
| **Entrada de voz** | Añade la funcionalidad de voz a texto | API web, accesibilidad |

### Pruebas y documentación

**Garantía de calidad:**
- **Prueba** tu aplicación con varios tipos de entrada y casos extremos
- **Verifica** que el diseño adaptable funcione en distintos tamaños de pantalla
- **Comprueba** la accesibilidad con la navegación mediante teclado y los lectores de pantalla
- **Valida** que HTML y CSS cumplan los estándares

**Requisitos de documentación:**
- **Escribe** un README.md que explique tu proyecto y cómo ejecutarlo
- **Incluye** capturas de pantalla de tu interfaz de chat en funcionamiento
- **Documenta** cualquier función única o personalización que hayas añadido
- **Proporciona** instrucciones de configuración claras para otros desarrolladores

### Directrices de entrega

**Entregables del proyecto:**
1. Carpeta completa del proyecto con todo el código fuente
2. README.md con la descripción del proyecto y las instrucciones de configuración
3. Capturas de pantalla que muestren tu asistente de chat en funcionamiento
4. Breve reflexión sobre lo que aprendiste y los desafíos que enfrentaste

**Criterios de evaluación:**
- **Funcionalidad**: ¿El asistente de chat funciona como se espera?
- **Calidad del código**: ¿El código está bien organizado, comentado y es fácil de mantener?
- **Diseño**: ¿La interfaz es visualmente atractiva y fácil de usar?
- **Creatividad**: ¿Qué tan única y personalizada es tu implementación?
- **Documentación**: ¿Las instrucciones de configuración son claras y completas?

> 💡 **Consejo para el éxito**: Primero, empieza con los requisitos básicos y luego añade mejoras cuando todo funcione. Concéntrate en crear una experiencia central pulida antes de añadir funciones avanzadas.

## Solución

[Solución](./solution/README.md)

## Desafíos adicionales

¿Listo para llevar tu asistente de IA al siguiente nivel? Prueba estos desafíos avanzados que profundizarán tu comprensión de la integración de IA y el desarrollo web.

### Personalización de la personalidad

La verdadera magia ocurre cuando le das una personalidad única a tu asistente de IA. Experimenta con distintas instrucciones de sistema para crear asistentes especializados:

**Ejemplo de asistente profesional:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**Ejemplo de asistente de escritura creativa:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**Ejemplo de mentor técnico:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### Mejoras del frontend

Transforma tu interfaz de chat con estas mejoras visuales y funcionales:

**Funciones avanzadas de CSS:**
- **Implementa** animaciones y transiciones fluidas para los mensajes
- **Añade** diseños personalizados para los globos de chat con formas y degradados de CSS
- **Crea** una animación indicadora de escritura para cuando la IA esté «pensando»
- **Diseña** reacciones con emojis o un sistema de valoración de mensajes

**Mejoras de JavaScript:**
- **Añade** atajos de teclado (Ctrl+Enter para enviar, Escape para borrar la entrada)
- **Implementa** funciones de búsqueda y filtrado de mensajes
- **Crea** una función para exportar conversaciones (descargarlas como texto o JSON)
- **Añade** guardado automático en localStorage para evitar perder mensajes

### Integración avanzada de IA

**Múltiples personalidades de IA:**
- **Crea** un menú desplegable para cambiar entre distintas personalidades de IA
- **Guarda** la personalidad preferida del usuario en localStorage
- **Implementa** un cambio de contexto que mantenga el flujo de la conversación

**Funciones de respuesta inteligente:**
- **Añade** reconocimiento del contexto de la conversación (la IA recuerda los mensajes anteriores)
- **Implementa** sugerencias inteligentes basadas en el tema de la conversación
- **Crea** botones de respuesta rápida para preguntas frecuentes

> 🎯 **Objetivo de aprendizaje**: Estos desafíos adicionales te ayudan a comprender patrones avanzados de desarrollo web y técnicas de integración de IA que se usan en aplicaciones de producción.

## Resumen y próximos pasos

¡Enhorabuena! Has creado con éxito desde cero un asistente de chat completo impulsado por IA. Este proyecto te ha proporcionado experiencia práctica con tecnologías modernas de desarrollo web e integración de IA: habilidades cada vez más valiosas en el panorama tecnológico actual.

### Lo que has logrado

A lo largo de esta lección, has dominado varias tecnologías y conceptos clave:

**Desarrollo del backend:**
- **Integraste** un proveedor de modelos de IA (Microsoft Foundry u Ollama) para incorporar funcionalidades de IA
- **Creaste** una API RESTful con FastAPI y un manejo adecuado de errores
- **Implementaste** autenticación segura mediante variables de entorno
- **Configuraste** CORS para permitir solicitudes de distintos orígenes entre el frontend y el backend

**Desarrollo del frontend:**
- **Creaste** una interfaz de chat adaptable mediante HTML semántico
- **Implementaste** JavaScript moderno con async/await y una arquitectura basada en clases
- **Diseñaste** una interfaz de usuario atractiva con CSS Grid, Flexbox y animaciones
- **Añadiste** funciones de accesibilidad y principios de diseño adaptable

**Integración full-stack:**
- **Conectaste** el frontend y el backend mediante llamadas a la API HTTP
- **Gestionaste** las interacciones de los usuarios en tiempo real y el flujo asíncrono de datos
- **Implementaste** el manejo de errores y la retroalimentación al usuario en toda la aplicación
- **Probaste** el flujo de trabajo completo de la aplicación, desde la entrada del usuario hasta la respuesta de la IA

### Principales aprendizajes

```mermaid
mindmap
  root((AI Chat App Skills))
    API Integration
      Authentication
      Error Handling
      Async Programming
    Web Development
      HTML5 Semantics
      Modern CSS
      ES6+ JavaScript
    User Experience
      Responsive Design
      Accessibility
      Real-time Interaction
    AI Understanding
      Prompt Engineering
      Model Parameters
      Conversation Flow
```

Este proyecto te ha presentado los fundamentos de la creación de aplicaciones impulsadas por IA, que representan el futuro del desarrollo web. Ahora comprendes cómo integrar capacidades de IA en aplicaciones web tradicionales y crear experiencias atractivas para los usuarios que parecen inteligentes y ofrecen respuestas ágiles.

### Aplicaciones profesionales

Las habilidades que has desarrollado en esta lección son directamente aplicables a las carreras modernas de desarrollo de software:

- **Desarrollo web full-stack** con frameworks y API modernos
- **Integración de IA** en aplicaciones web y móviles
- **Diseño y desarrollo de API** para arquitecturas de microservicios
- **Desarrollo de interfaces de usuario** centrado en la accesibilidad y el diseño adaptable
- **Prácticas de DevOps**, incluida la configuración del entorno y la implementación

### Cómo continuar tu trayectoria de desarrollo de IA

**Próximos pasos de aprendizaje:**
- **Explora** modelos y API de IA más avanzados (GPT-4, Claude, Gemini)
- **Aprende** técnicas de ingeniería de prompts para obtener mejores respuestas de IA
- **Estudia** el diseño de conversaciones y los principios de experiencia de usuario para chatbots
- **Investiga** la seguridad, la ética y las prácticas de desarrollo responsable de IA
- **Crea** aplicaciones más complejas con memoria de conversación y reconocimiento del contexto

**Ideas para proyectos avanzados:**
- Salas de chat multiusuario con moderación mediante IA
- Chatbots de atención al cliente impulsados por IA
- Asistentes de tutoría educativa con aprendizaje personalizado
- Colaboradores de escritura creativa con distintas personalidades de IA
- Asistentes de documentación técnica para desarrolladores

## Cómo empezar con GitHub Codespaces

¿Quieres probar este proyecto en un entorno de desarrollo en la nube? GitHub Codespaces ofrece un entorno de desarrollo completo en tu navegador, perfecto para experimentar con aplicaciones de IA sin tener que configurar un entorno local.

### Configuración de tu entorno de desarrollo

**Paso 1: Crear desde una plantilla**
- **Ve** al [repositorio Web Dev For Beginners](https://github.com/microsoft/Web-Dev-For-Beginners)
- **Haz clic** en «Use this template» en la esquina superior derecha (asegúrate de haber iniciado sesión en GitHub)

![Interfaz para crear desde una plantilla que muestra el botón verde «Use this template»](../../../translated_images/es/template.67ad477109d29a2b.webp)

**Paso 2: Iniciar Codespaces**
- **Abre** el repositorio que acabas de crear
- **Haz clic** en el botón verde «Code» y selecciona «Codespaces»
- **Elige** «Create codespace on main» para iniciar tu entorno de desarrollo

![Interfaz de creación de Codespace con opciones para iniciar el entorno de desarrollo en la nube](../../../translated_images/es/codespace.bcecbdf5d2747d3d.webp)

**Paso 3: Configuración del entorno**
Una vez que se cargue tu Codespace, tendrás acceso a:
- **Python, Node.js y todas las herramientas de desarrollo necesarias preinstaladas**
- **Interfaz de VS Code** con extensiones para desarrollo web
- **Acceso al terminal** para ejecutar servidores de backend y frontend
- **Reenvío de puertos** para probar tus aplicaciones

**Paso 4: Añade la configuración de tu proveedor de IA**
Codespaces no te proporciona una clave de IA. Añade `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL` como [secretos de Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) o colócalos en el archivo `.env` de tu backend. Si usas Ollama, debe ejecutarse en el mismo lugar que tu backend, así que Microsoft Foundry suele ser más sencillo en un Codespace.

**Qué ofrece Codespaces:**
- **Elimina** los problemas de configuración y preparación del entorno local
- **Proporciona** un entorno de desarrollo coherente en distintos dispositivos
- **Incluye** herramientas y extensiones preconfiguradas para desarrollo web
- **Ofrece** una integración fluida con GitHub para el control de versiones y la colaboración

> 🚀 **Consejo profesional**: Codespaces es perfecto para aprender y crear prototipos de aplicaciones de IA, ya que gestiona automáticamente toda la compleja configuración del entorno y te permite centrarte en crear y aprender en lugar de solucionar problemas de configuración.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->