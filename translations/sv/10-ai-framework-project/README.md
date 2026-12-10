# AI-ramverk

Har du någonsin känt dig överväldigad av att försöka bygga AI-appar från grunden? Du är inte ensam! AI-ramverk är som en schweizisk armékniv för AI-utveckling – kraftfulla verktyg som kan spara tid och huvudvärk när du bygger intelligenta appar. Tänk på ett AI-ramverk som ett välorganiserat bibliotek: det tillhandahåller färdiga komponenter, standardiserade API:er och smarta abstraktioner så att du kan fokusera på att lösa problem i stället för att brottas med implementeringsdetaljer.

I den här lektionen utforskar vi hur ramverk som LangChain kan förvandla det som tidigare var komplexa AI-integreringsuppgifter till ren, lättläst kod. Du får upptäcka hur du hanterar verkliga utmaningar som att hålla reda på konversationer, implementera verktygsanrop och jonglera med olika AI-modeller via ett enhetligt gränssnitt.

När vi är klara vet du när du ska välja ramverk i stället för direkta API-anrop, hur du använder deras abstraktioner effektivt och hur du bygger AI-appar som är redo för verklig användning. Låt oss utforska vad AI-ramverk kan göra för dina projekt.

## ⚡ Vad du kan göra på de kommande 5 minuterna

**Snabbstart för upptagna utvecklare**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **Minut 1**: Installera LangChain: `pip install langchain langchain-openai`
- **Minut 2**: Ange `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL` för din modellleverantör (se [Ansluta till en AI-modell](#connecting-to-an-ai-model)) och importera ChatOpenAI-klienten
- **Minut 3**: Skapa en enkel konversation med system- och användarmeddelanden
- **Minut 4**: Lägg till ett enkelt verktyg (som en additionsfunktion) och se hur AI kan anropa verktyg
- **Minut 5**: Upplev skillnaden mellan direkta API-anrop och abstraktioner i ramverk

**Snabbtestkod**:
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

**Varför det här är viktigt**: På 5 minuter får du uppleva hur AI-ramverk omvandlar komplex AI-integrering till enkla metodanrop. Det här är grunden som driver AI-appar i produktionsmiljöer.

## Varför välja ett ramverk?

Så, du är redo att bygga en AI-app – toppen! Men grejen är den här: du har flera olika vägar att välja mellan, och alla har sina för- och nackdelar. Det är lite som att välja mellan att gå, cykla eller köra bil för att ta sig någonstans – alla tar dig dit, men upplevelsen (och arbetsinsatsen) blir helt annorlunda.

Låt oss gå igenom de tre huvudsakliga sätten att integrera AI i dina projekt:

| Tillvägagångssätt | Fördelar | Bäst för | Att tänka på |
|----------|------------|----------|--------------|
| **Direkta HTTP-anrop** | Full kontroll, inga beroenden | Enkla frågor, grundläggande inlärning | Mer omständlig kod, manuell felhantering |
| **SDK-integrering** | Mindre standardkod, modellspecifik optimering | Appar med en enda modell | Begränsat till specifika leverantörer |
| **AI-ramverk** | Enhetligt API, inbyggda abstraktioner | Appar med flera modeller, komplexa arbetsflöden | Inlärningskurva, risk för överdriven abstraktion |

### Ramverkens fördelar i praktiken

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

**Varför ramverk är viktiga:**
- **Samlar** flera AI-leverantörer i ett och samma gränssnitt
- **Hanterar** konversationsminne automatiskt
- **Tillhandahåller** färdiga verktyg för vanliga uppgifter som inbäddningar och funktionsanrop
- **Sköter** felhantering och logik för nya försök
- **Omvandlar** komplexa arbetsflöden till lättlästa metodanrop

> 💡 **Proffstips**: Använd ramverk när du växlar mellan olika AI-modeller eller bygger komplexa funktioner som agenter, minne eller verktygsanrop. Håll dig till direkta API:er när du lär dig grunderna eller bygger enkla, avgränsade appar.

**Sammanfattningsvis**: Precis som när du väljer mellan en hantverkares specialverktyg och en komplett verkstad handlar det om att anpassa verktyget efter uppgiften. Ramverk är utmärkta för komplexa appar med många funktioner, medan direkta API:er fungerar bra för enklare användningsområden.

## 🗺️ Din läranderesa mot att bemästra AI-ramverk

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

**Målet med din resa**: När lektionen är slut kommer du att behärska utveckling med AI-ramverk och kunna bygga avancerade, produktionsklara AI-appar som kan mäta sig med kommersiella AI-assistenter.

## Introduktion

I den här lektionen lär vi oss att:

- Använda ett vanligt AI-ramverk.
- Hantera vanliga problem som chattkonversationer, verktygsanvändning, minne och kontext.
- Använda detta för att bygga AI-appar.

## 🧠 Ekosystemet för utveckling med AI-ramverk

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

**Grundprincip**: AI-ramverk abstraherar komplexitet och tillhandahåller kraftfulla abstraktioner för konversationshantering, verktygsintegrering och dokumentbearbetning, så att utvecklare kan bygga avancerade AI-appar med ren och lättunderhållen kod.

## Din första AI-prompt

Låt oss börja med grunderna genom att skapa din första AI-app, som skickar en fråga och får ett svar tillbaka. Precis som när Arkimedes upptäckte undanträngningsprincipen i sitt bad visar det sig ibland att de enklaste observationerna leder till de mest kraftfulla insikterna – och ramverk gör dessa insikter tillgängliga.

### Ansluta till en AI-modell

LangChains `ChatOpenAI` klass fungerar med alla tjänster som stöder OpenAI API, så du väljer var modellen körs och talar om det för koden med tre miljövariabler:

| Variabel | Vad den innehåller |
|----------|---------------|
| `LLM_BASE_URL` | Adressen till modellens tjänst |
| `LLM_API_KEY` | Nyckeln som visar att du har behörighet att använda den |
| `LLM_MODEL` | Vilken modell du vill prata med |

Använd Python 3.12 eller senare. Om du inte har en prenumeration eller tillräckligt med diskutrymme för en Ollama-modell kan du börja med [den lokala ekoövningen](./solution/README.md#practice-without-a-model). Du kan prova anrop och konversationshistorik utan GPU eller API-nyckel. Om du vill generera nya svar eller låta en modell välja ett verktyg använder du någon av leverantörerna nedan.

> ℹ️ Den här lektionen använde tidigare GitHub Models. [GitHub lade ned GitHub Models den 30 juli 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) och rekommenderar i stället Microsoft Foundry.

**Alternativ 1: Microsoft Foundry (moln).** Du behöver en Azure-prenumeration, och användningen av modellen kan debiteras. Kontrollera därför priserna och kvoterna för den modell du distribuerar.

1. Gå till [Microsoft Foundry](https://ai.azure.com/) och skapa (eller öppna) ett projekt.
2. Öppna [modellkatalogen](https://ai.azure.com/catalog/models) och distribuera en chattmodell, till exempel `gpt-5-mini`.
3. På projektets **översiktssida** kopierar du **slutpunkten** och **API-nyckeln**.
4. Ange variablerna. Använd resursnamnet i URL:en och distributionsnamnet som modell:

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**Alternativ 2: Ollama (gratis, körs på din dator).** Du behöver inget konto eller någon nyckel, men arbetet utförs av din dator, så svaren blir långsammare på maskiner utan ett kraftfullt grafikkort.

1. Installera [Ollama](https://ollama.com/).
2. Ladda ned en modell som stöder verktygsanrop: `ollama pull gemma4:e4b`
3. Ange variablerna. Ollama ignorerar nyckeln, men klienten behöver ändå en:

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

I Windows PowerShell använder du `$env:LLM_MODEL="gemma4:e4b"` (och så vidare) i stället för `export`. I GitHub Codespaces kan du spara dem som [Codespaces-hemligheter](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) så anges de varje gång.

Nu när variablerna är inställda behöver du bara några få rader för att börja chatta:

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

**Låt oss gå igenom vad som händer här:**
- **Skapar** en LangChain-klient med hjälp av `ChatOpenAI` klassen – det här är din väg in till AI!
- **Konfigurerar** anslutningen till din modellleverantör med din API-nyckel, som läses från en miljövariabel så att den aldrig visas i koden
- **Anger** vilken AI-modell som ska användas (`LLM_MODEL`, till exempel `gpt-5-mini`) – tänk på det som att välja din AI-assistent
- **Skickar** din fråga med hjälp av `invoke()` metoden – det är här magin händer
- **Hämtar** och visar svaret – och voilà, nu chattar du med AI!

> 🔧 **Installationsanteckning**: Om du ser `KeyError: 'LLM_API_KEY'` (eller något annat `LLM_` namn), är variabeln inte inställd i terminalen du använder. Ange den igen enligt instruktionerna i [Ansluta till en AI-modell](#connecting-to-an-ai-model).

**Förväntat resultat:**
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

## Bygga konversationsbaserad AI

Det första exemplet visar grunderna, men det består bara av ett enda utbyte – du ställer en fråga, får ett svar och sedan är det klart. I riktiga appar vill du att AI:n ska komma ihåg vad ni har pratat om, ungefär som när Watson och Holmes byggde upp sina utredningssamtal med tiden.

Det är här LangChain blir särskilt användbart. Ramverket tillhandahåller olika meddelandetyper som hjälper till att strukturera konversationer och låter dig ge AI:n en personlighet. Du kommer att bygga chattupplevelser som bevarar kontext och karaktär.

### Förstå meddelandetyper

Tänk på de här meddelandetyperna som olika ”hattar” som deltagarna bär i en konversation. LangChain använder olika meddelandeklasser för att hålla reda på vem som säger vad:

| Meddelandetyp | Syfte | Exempel på användningsområde |
|--------------|---------|------------------|
| `SystemMessage` | Definierar AI:ns personlighet och beteende | ”Du är en hjälpsam kodningsassistent” |
| `HumanMessage` | Representerar användarens indata | ”Förklara hur funktioner fungerar” |
| `AIMessage` | Lagrar AI-svar | Tidigare AI-svar i konversationen |

### Skapa din första konversation

Låt oss skapa en konversation där vår AI får en särskild roll. Vi låter den gestalta kapten Picard – en karaktär känd för sin diplomatiska visdom och sitt ledarskap:

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**Så här fungerar konversationsinställningen:**
- **Fastställer** AI:ns roll och personlighet med hjälp av `SystemMessage`
- **Tillhandahåller** den inledande användarfrågan via `HumanMessage`
- **Skapar** en grund för konversationer med flera turer

Hela koden för det här exemplet ser ut så här:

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

Du bör få ett resultat som liknar detta:

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

För att bevara kontinuiteten i konversationen (i stället för att återställa kontexten varje gång), behöver du fortsätta lägga till svar i meddelandelistan. Precis som muntliga traditioner bevarade berättelser genom generationer bygger den här metoden upp ett bestående minne:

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

Ganska häftigt, eller hur? Det som händer är att vi anropar LLM:en två gånger – först med bara de två inledande meddelandena och sedan igen med hela konversationshistoriken. Det är som om AI:n faktiskt följer med i vår chatt!

När du kör den här koden får du ett andra svar som låter ungefär så här:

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

Jag tolkar det som ett kanske ;)

## Strömmande svar

Har du lagt märke till hur ChatGPT verkar ”skriva” sina svar i realtid? Det är strömning i praktiken. Precis som när man ser en skicklig kalligraf arbeta – bokstäverna framträder penseldrag för penseldrag i stället för att dyka upp på en gång – gör strömning interaktionen mer naturlig och ger omedelbar återkoppling.

### Implementera strömning med LangChain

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

**Varför strömning är toppen:**
- **Visar** innehåll medan det skapas – slut på obekvänt väntande!
- **Får** användarna att känna att något faktiskt händer
- **Känns** snabbare, även när det tekniskt sett inte är det
- **Låter** användarna börja läsa medan AI:n fortfarande ”tänker”

> 💡 **Tips för användarupplevelsen**: Strömning gör särskilt stor skillnad för längre svar, till exempel kodförklaringar, kreativt skrivande eller detaljerade handledningar. Användarna kommer att uppskatta att se förloppet i stället för att stirra på en tom skärm!

### 🎯 Pedagogisk avstämning: fördelarna med ramverksabstraktioner

**Pausa och reflektera**: Du har just upplevt kraften i AI-ramverkens abstraktioner. Jämför det du har lärt dig med direkta API-anrop från tidigare lektioner.

**Snabb självbedömning**:
- Kan du förklara hur LangChain förenklar konversationshantering jämfört med manuell meddelandehantering?
- Vad är skillnaden mellan `invoke()` och `stream()` metoderna, och när skulle du använda respektive metod?
- Hur förbättrar ramverkets system för meddelandetyper kodens struktur?

**Koppling till verkligheten**: De abstraktionsmönster du har lärt dig (meddelandetyper, strömningsgränssnitt, konversationsminne) används i alla stora AI-appar – från ChatGPT:s gränssnitt till GitHub Copilots kodassistans. Du behärskar samma arkitekturmönster som används av professionella AI-utvecklingsteam.

**Utmaningsfråga**: Hur skulle du utforma en ramverksabstraktion för att hantera olika AI-modellleverantörer (OpenAI, Anthropic, Google) med ett enda gränssnitt? Fundera över fördelar och kompromisser.

## Promptmallar

Promptmallar fungerar ungefär som de retoriska strukturer som användes i klassisk vältalighet – tänk på hur Cicero anpassade sina tal för olika åhörare samtidigt som han behöll samma övertygande struktur. Med mallarna kan du skapa återanvändbara promptar där du kan byta ut olika informationsdelar utan att skriva om allt från grunden. När mallen väl är inställd fyller du bara i variablerna med de värden du behöver.

### Skapa återanvändbara promptar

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

**Därför kommer du att gilla mallar:**
- **Håller** promptarna konsekventa i hela appen
- **Slut på** rörig strängkonkatenering – bara rena, enkla variabler
- **Din AI** beter sig förutsägbart eftersom strukturen förblir densamma
- **Uppdateringar** går snabbt och enkelt – ändra mallen en gång så uppdateras den överallt

## Strukturerat utdata

Blir du någonsin frustrerad när du försöker tolka AI-svar som kommer tillbaka som ostrukturerad text? Strukturerade utdata är som att lära din AI att följa det systematiska tillvägagångssätt som Linné använde för biologisk klassificering – organiserat, förutsägbart och lätt att arbeta med. Du kan begära JSON, specifika datastrukturer eller vilket format du än behöver.

### Definiera utdatascheman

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

**Därför är strukturerade utdata banbrytande:**
- **Slipp** gissa vilket format du får tillbaka – det är konsekvent varje gång
- **Kopplas** direkt till dina databaser och API:er utan extra arbete
- **Fångar** konstiga AI-svar innan de får din app att krascha
- **Gör** din kod renare eftersom du vet exakt vad du arbetar med

## Anropa verktyg

Nu kommer vi till en av de mest kraftfulla funktionerna: verktyg. Det här är sättet att ge din AI praktiska möjligheter utöver konversation. Precis som medeltida skrå utvecklade specialiserade verktyg för specifika hantverk kan du utrusta din AI med fokuserade verktyg. Du beskriver vilka verktyg som finns tillgängliga, och när någon ber om något som passar kan din AI agera. 

### Använda Python

Lägg till några verktyg så här:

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

Så vad händer här? Vi skapar en ritning för ett verktyg som heter `add`. Genom att ärva från `TypedDict` och använda de där fina `Annotated` typerna för `a` och `b`, ger vi LLM:en en tydlig bild av vad verktyget gör och vad det behöver. Ordboken `functions` är som vår verktygslåda – den talar om för koden exakt vad den ska göra när AI:n bestämmer sig för att använda ett visst verktyg.

Nu ska vi se hur vi anropar LLM:en med det här verktyget:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

Här anropar vi `bind_tools` med vår `tools` array och därmed `llm_with_tools` har nu kännedom om det här verktyget.

För att använda den här nya LLM:en kan vi skriva följande kod:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Nu när vi anropar `invoke` på den här nya LLM:en, som har verktyg, kan egenskapen `tool_calls` vara ifylld. Om så är fallet har alla identifierade verktyg en `name` och en `args` egenskap som anger vilket verktyg som ska anropas och med vilka argument. Hela koden ser ut så här:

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

När du kör den här koden bör du se utdata som liknar följande:

```text
TOOL CALL:  15
CONTENT: 
```

AI:n granskade ”Vad är 3 + 12?” och insåg att det här var en uppgift för verktyget `add` . Precis som en skicklig bibliotekarie vet vilken referens som ska konsulteras utifrån frågan, gjorde AI:n den bedömningen utifrån verktygets namn, beskrivning och fältspecifikationer. Resultatet 15 kommer från vår `functions` ordbok, som kör verktyget:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### Ett mer intressant verktyg som anropar ett webb-API

Att addera tal visar konceptet, men verkliga verktyg utför vanligtvis mer komplexa operationer, till exempel anrop till webb-API:er. Vi utökar vårt exempel så att AI:n hämtar innehåll från internet – ungefär som telegrafoperatörer en gång kopplade samman avlägsna platser:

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

Om du kör den här koden får du ett svar som ungefär ser ut så här:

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

Här är hela koden:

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

## Inbäddningar och dokumentbearbetning

Inbäddningar är en av de mest eleganta lösningarna inom modern AI. Tänk om du kunde omvandla vilken text som helst till numeriska koordinater som fångar dess betydelse. Det är precis vad inbäddningar gör – de omvandlar text till punkter i ett flerdimensionellt rum där liknande begrepp samlas. Det är som att ha ett koordinatsystem för idéer, lite som när Mendelejev ordnade det periodiska systemet efter atomära egenskaper.

### Skapa och använda inbäddningar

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

### Dokumentläsare för olika format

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

**Vad du kan göra med inbäddningar:**
- **Bygg** sökning som faktiskt förstår vad du menar, inte bara matchar nyckelord
- **Skapa** AI som kan svara på frågor om dina dokument
- **Skapa** rekommendationssystem som föreslår verkligt relevant innehåll
- **Organisera** och kategorisera innehållet automatiskt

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

## Bygg en komplett AI-applikation

Nu integrerar vi allt du har lärt dig i en omfattande applikation – en kodningsassistent som kan svara på frågor, använda verktyg och behålla konversationsminnet. Precis som tryckpressen kombinerade befintlig teknik (lösa typer, bläck, papper och tryck) till något omvälvande ska vi kombinera våra AI-komponenter till något praktiskt och användbart.

### Exempel på en komplett applikation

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

**Applikationsarkitektur:**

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

**Viktiga funktioner vi har implementerat:**
- **Kommer ihåg** hela konversationen för att bevara sammanhanget
- **Utför åtgärder** genom verktygsanrop, inte bara konversation
- **Följer** förutsägbara interaktionsmönster
- **Hanterar** felhantering och komplexa arbetsflöden automatiskt

### 🎯 Pedagogisk avstämning: AI-arkitektur för produktion

**Förstå arkitekturen**: Du har byggt en komplett AI-applikation som kombinerar konversationshantering, verktygsanrop och strukturerade arbetsflöden. Det här motsvarar utveckling av AI-applikationer på produktionsnivå.

**Viktiga koncept du har lärt dig**:
- **Klassbaserad arkitektur**: En organiserad och underhållbar struktur för AI-applikationer
- **Verktygsintegration**: Anpassad funktionalitet utöver konversation
- **Minneshantering**: Bestående konversationssammanhang
- **Felhantering**: Robust programbeteende

**Branschkoppling**: De arkitekturmönster du har implementerat (konversationsklasser, verktygssystem, minneshantering) är samma mönster som används i företags-AI-applikationer som Slacks AI-assistent, GitHub Copilot och Microsoft Copilot. Du bygger med arkitektoniskt tänkande på professionell nivå.

**Reflektionsfråga**: Hur skulle du utöka den här applikationen så att den hanterar flera användare, beständig lagring eller integration med externa databaser? Tänk på utmaningar kring skalbarhet och tillståndshantering.

## Uppgift: Bygg din egen AI-drivna studieassistent

**Mål**: Skapa en AI-applikation som hjälper studenter att lära sig programmeringskoncept genom att ge förklaringar, kodexempel och interaktiva frågesporter.

### Krav

**Grundläggande funktioner (Obligatoriskt):**
1. **Konversationsgränssnitt**: Implementera ett chattsystem som behåller sammanhanget mellan flera frågor
2. **Pedagogiska verktyg**: Skapa minst två verktyg som hjälper till med lärandet:
   - Verktyg för kodförklaringar
   - Generator för konceptfrågesporter
3. **Personanpassat lärande**: Använd systemmeddelanden för att anpassa svaren till olika kunskapsnivåer
4. **Formatering av svar**: Implementera strukturerade utdata för frågesportsfrågor

### Implementeringssteg

**Steg 1: Konfigurera miljön**
```bash
pip install langchain langchain-openai
```

Ange sedan `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL` enligt beskrivningen i [Ansluta till en AI-modell](#connecting-to-an-ai-model).

**Steg 2: Grundläggande chattfunktionalitet**
- Skapa en `StudyAssistant` klass
- Implementera konversationsminne
- Lägg till personlighetsinställningar för pedagogiskt stöd

**Steg 3: Lägg till pedagogiska verktyg**
- **Kodförklarare**: Delar upp kod i begripliga delar
- **Frågesportgenerator**: Skapar frågor om programmeringskoncept
- **Framstegsspårare**: Håller reda på vilka ämnen som har behandlats

**Steg 4: Utökade funktioner (Valfritt)**
- Implementera strömmande svar för en bättre användarupplevelse
- Lägg till dokumentläsning för att inkludera kursmaterial
- Skapa inbäddningar för innehållshämtning baserad på likhet

### Bedömningskriterier

| Funktion | Utmärkt (4) | Bra (3) | Godkänt (2) | Behöver förbättras (1) |
|---------|---------------|----------|------------------|----------------|
| **Konversationsflöde** | Naturliga svar som tar hänsyn till sammanhanget | Bra bevarande av sammanhang | Grundläggande konversation | Inget minne mellan utbyten |
| **Verktygsintegration** | Flera användbara verktyg fungerar sömlöst | Minst två verktyg implementerade korrekt | Ett eller två grundläggande verktyg | Verktygen fungerar inte |
| **Kodkvalitet** | Ren kod, väl dokumenterad och med felhantering | Bra struktur, viss dokumentation | Grundläggande funktionalitet fungerar | Dålig struktur, ingen felhantering |
| **Pedagogiskt värde** | Verkligt användbar för lärande och anpassningsbar | Bra stöd för lärande | Grundläggande förklaringar | Begränsat pedagogiskt värde |

### Exempel på kodstruktur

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

**Bonusutmaningar:**
- Lägg till röstinmatning/och utdatafunktioner
- Implementera ett webbgränssnitt med Streamlit eller Flask
- Skapa en kunskapsbas från kursmaterial med hjälp av inbäddningar
- Lägg till framstegsspårning och personanpassade inlärningsvägar

## 📈 Tidslinje över dina framsteg inom AI-ramverk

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

**🎓 Milstolpe: examen**: Du har bemästrat utveckling med AI-ramverk med hjälp av samma verktyg och mönster som driver moderna AI-applikationer. De här färdigheterna ligger i framkant av utvecklingen av AI-applikationer och förbereder dig för att bygga intelligenta system i företagsklass.

**🔄 Nästa nivå**:
- Redo att utforska avancerade AI-arkitekturer (agenter, multiagentsystem)
- Redo att bygga RAG-system med vektordatabaser
- Utrustad för att skapa multimodala AI-applikationer
- Du har grunden för att skala och optimera AI-applikationer

## Sammanfattning

🎉 Du har nu bemästrat grunderna i utveckling med AI-ramverk och lärt dig bygga sofistikerade AI-applikationer med LangChain. Precis som efter en omfattande lärlingsutbildning har du skaffat dig en omfattande verktygslåda av färdigheter. Låt oss gå igenom vad du har åstadkommit.

### Det här har du lärt dig

**Grundläggande ramverkskoncept:**
- **Fördelar med ramverk**: Förstå när du bör välja ramverk framför direkta API-anrop
- **Grunderna i LangChain**: Konfigurera anslutningar till AI-modeller
- **Meddelandetyper**: Använda `SystemMessage`, `HumanMessage`, och `AIMessage` för strukturerade konversationer

**Avancerade funktioner:**
- **Verktygsanrop**: Skapa och integrera anpassade verktyg för utökade AI-funktioner
- **Konversationsminne**: Bevara sammanhanget genom flera konversationsomgångar
- **Strömmande svar**: Implementera leverans av svar i realtid
- **Promptmallar**: Skapa återanvändbara, dynamiska prompter
- **Strukturerade utdata**: Säkerställa konsekventa och tolkbara AI-svar
- **Inbäddningar**: Skapa semantisk sökning och dokumentbearbetning

**Praktiska tillämpningar:**
- **Bygga kompletta appar**: Kombinera flera funktioner i applikationer som är redo för produktion
- **Felhantering**: Implementera robust felhantering och validering
- **Verktygsintegration**: Skapa anpassade verktyg som utökar AI-funktionerna

### Viktiga lärdomar

> 🎯 **Kom ihåg**: AI-ramverk som LangChain är i grunden dina bästa vänner: de döljer komplexitet och är fullpackade med funktioner. De passar perfekt när du behöver konversationsminne eller verktygsanrop, eller vill arbeta med flera AI-modeller utan att bli tokig.

**Beslutsramverk för AI-integration:**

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

### Vad gör du nu?

**Börja bygga redan nu:**
- Ta de här koncepten och bygg något som inspirerar DIG!
- Experimentera med olika AI-modeller via LangChain – det är som en lekplats med AI-modeller
- Skapa verktyg som löser verkliga problem du stöter på i arbetet eller i dina projekt

**Redo för nästa nivå?**
- **AI-agenter**: Bygg AI-system som faktiskt kan planera och utföra komplexa uppgifter på egen hand
- **RAG (Retrieval-Augmented Generation)**: Kombinera AI med dina egna kunskapsbaser för att skapa superkraftfulla applikationer
- **Multimodal AI**: Arbeta med text, bilder och ljud tillsammans – möjligheterna är oändliga!
- **Driftsättning i produktion**: Lär dig att skala upp dina AI-appar och övervaka dem i verkligheten

**Gå med i gemenskapen:**
- LangChain-communityn är fantastisk för att hålla sig uppdaterad och lära sig bästa praxis
- Microsoft Foundrys modellkatalog ger dig tillgång till banbrytande AI-modeller, och med Ollama kan du experimentera lokalt utan kostnad
- Fortsätt öva med olika användningsfall – varje projekt lär dig något nytt

Du har nu kunskapen som krävs för att bygga intelligenta, konversationsbaserade applikationer som kan hjälpa människor att lösa verkliga problem. Precis som renässansens hantverkare förenade konstnärlig vision med teknisk skicklighet kan du nu förena AI-funktioner med praktiska tillämpningar. Frågan är: vad kommer du att skapa? 🚀

## GitHub Copilot Agent-utmaning 🚀

Använd Agent-läget för att genomföra följande utmaning:

**Beskrivning:** Bygg en avancerad AI-driven kodgranskningsassistent som kombinerar flera LangChain-funktioner, däribland verktygsanrop, strukturerade utdata och konversationsminne, för att ge omfattande återkoppling på kodinlämningar.

**Prompt:** Skapa en CodeReviewAssistant-klass som implementerar:
1. Ett verktyg för att analysera kodens komplexitet och föreslå förbättringar
2. Ett verktyg för att kontrollera kod mot bästa praxis
3. Strukturerade utdata med Pydantic-modeller för ett konsekvent granskningsformat
4. Konversationsminne för att hålla reda på granskningssessioner
5. Ett huvudsakligt chattgränssnitt som kan hantera kodinlämningar och ge detaljerad, handlingsinriktad återkoppling

Assistenten ska kunna granska kod på flera programmeringsspråk, behålla sammanhanget mellan flera kodinlämningar under en session och ge både sammanfattande poäng och detaljerade förbättringsförslag.

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->