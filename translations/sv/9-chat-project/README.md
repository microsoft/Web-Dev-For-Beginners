# Bygg en chattassistent med AI

Kommer du ihåg i Star Trek när besättningen helt obekymrat pratade med skeppets dator, ställde komplexa frågor och fick genomtänkta svar? Det som verkade vara ren science fiction på 1960-talet är nu något du kan bygga med webbteknik som du redan kan.

I den här lektionen skapar vi en AI-chattassistent med HTML, CSS, JavaScript och lite backendintegration. Du får upptäcka hur färdigheterna du har lärt dig kan kopplas till kraftfulla AI-tjänster som kan förstå sammanhang och generera meningsfulla svar.

Tänk på AI som tillgång till ett enormt bibliotek som inte bara kan hitta information, utan också sammanställa den till sammanhängande svar anpassade efter dina specifika frågor. I stället för att söka igenom tusentals sidor får du direkta svar som tar hänsyn till sammanhanget.

Integrationen sker med välbekant webbteknik som samverkar. HTML skapar chattgränssnittet, CSS hanterar den visuella utformningen, JavaScript sköter användarinteraktionerna och ett backend-API kopplar ihop allt med AI-tjänster. Det liknar hur olika delar av en orkester samverkar för att skapa en symfoni.

Vi bygger i praktiken en bro mellan naturlig mänsklig kommunikation och maskinell bearbetning. Du lär dig både den tekniska implementeringen av AI-tjänsteintegration och designmönstren som gör interaktionerna intuitiva.

När lektionen är slut kommer AI-integration att kännas mindre som en mystisk process och mer som ännu ett API du kan arbeta med. Du kommer att förstå de grundläggande mönstren bakom program som ChatGPT och Claude, med samma principer för webbutveckling som du har lärt dig.

## ⚡ Vad du kan göra under de kommande 5 minuterna

**Snabbstart för utvecklare med ont om tid**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **Minut 1**: Välj en modellleverantör: distribuera en modell i [Microsoft Foundry](https://ai.azure.com/) eller installera [Ollama](https://ollama.com/) (se [Välja AI-modellleverantör](#choosing-an-ai-model-provider))
- **Minut 2**: Ange `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL` miljövariablerna för leverantören (`export LLM_MODEL="gpt-5-mini"` på macOS/Linux, `$env:LLM_MODEL="gpt-5-mini"` i PowerShell)
- **Minut 3**: Spara koden nedan som `test.py`
- **Minut 4**: Kör den: `python test.py`
- **Minut 5**: Se ditt första AI-svar genereras med din egen kod

**Snabbtestkod**:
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

**Därför är det här viktigt**: På 5 minuter får du uppleva magin med programmatisk AI-interaktion. Det här är den grundläggande byggstenen bakom alla AI-program du använder.

Så här kommer ditt färdiga projekt att se ut:

![Chattappens gränssnitt med en konversation mellan en användare och en AI-assistent](../../../translated_images/sv/screenshot.0a1ee0d123df681b.webp)

## 🗺️ Din läranderesa inom utveckling av AI-program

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

**Målet med din resa**: När lektionen är slut har du byggt ett komplett AI-drivet program med samma tekniker och mönster som används i moderna AI-assistenter som ChatGPT, Claude och Google Bard.

## Att förstå AI: från mysterium till mästerskap

Innan vi går in på koden ska vi förstå vad vi arbetar med. Om du har använt API:er tidigare känner du till grundmönstret: skicka en begäran, ta emot ett svar. 

AI-API:er följer en liknande struktur, men i stället för att hämta förlagrade data från en databas genererar de nya svar baserade på mönster som lärts från enorma mängder text. Tänk på skillnaden mellan en bibliotekskatalog och en kunnig bibliotekarie som kan sammanställa information från flera källor.

### Vad är egentligen ”generativ AI”?

Tänk på hur Rosettastenen gjorde det möjligt för forskare att förstå egyptiska hieroglyfer genom att hitta mönster mellan kända och okända språk. AI-modeller fungerar på liknande sätt – de hittar mönster i enorma mängder text för att förstå hur språk fungerar och använder sedan dessa mönster för att generera lämpliga svar på nya frågor.

**Här är en enkel jämförelse:**
- **Traditionell databas**: Som att be om ditt födelsebevis – du får exakt samma dokument varje gång
- **Sökmotor**: Som att be en bibliotekarie hitta böcker om katter – hen visar vad som finns tillgängligt
- **Generativ AI**: Som att fråga en kunnig vän om katter – hen berättar intressanta saker med egna ord, anpassade efter vad du vill veta

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### Så lär sig AI-modeller (Den enkla versionen)

AI-modeller lär sig genom att ta del av enorma datamängder med texter från böcker, artiklar och samtal. Under processen identifierar de mönster i:
- Hur tankar struktureras i skriftlig kommunikation
- Vilka ord som ofta förekommer tillsammans
- Hur samtal vanligtvis utvecklas
- Kontextuella skillnader mellan formell och informell kommunikation

**Det liknar hur arkeologer dechiffrerar forntida språk**: de analyserar tusentals exempel för att förstå grammatik, ordförråd och kulturell kontext och blir så småningom kapabla att tolka nya texter med hjälp av de inlärda mönstren.

### Välja AI-modellleverantör

Vi använder en färdig AI-modell av ett väldigt praktiskt skäl – den ger oss tillgång till kraftfull AI utan att vi behöver konfigurera vår egen AI-infrastruktur (vilket du, tro mig, inte vill göra just nu!). Tänk på det som att använda ett väder-API i stället för att försöka förutsäga vädret själv genom att sätta upp väderstationer överallt.

Det är i princip ”AI som tjänst”. Vår kod använder OpenAI Python-biblioteket, som fungerar med alla leverantörer som erbjuder ett OpenAI-kompatibelt API, så du kan byta leverantör genom att ändra tre inställningar i stället för koden.

> ℹ️ Den här lektionen använde tidigare GitHub Models. [GitHub lade ned GitHub Models den 30 juli 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) och rekommenderar i stället Microsoft Foundry.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

Om du vill öva på att skicka meddelanden utan ett konto eller en modellnedladdning kan du använda [den lokala ekoövningen](../10-ai-framework-project/solution/README.md#practice-without-a-model). Den upprepar ditt meddelande i stället för att generera ett svar. Välj en av dessa leverantörer för att få genererade svar:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **Var modellen körs** | I molnet | På din egen dator |
| **Vad du behöver** | En Azure-prenumeration (modellkörning kan debiteras, så kontrollera priser och kvoter) | En dator med tillräckligt med diskutrymme och minne för att köra en modell |
| **Passar bäst för** | Snabba svar och de senaste modellerna | Kostnadsfria experiment offline |

#### Alternativ 1: Microsoft Foundry

1. Gå till [Microsoft Foundry](https://ai.azure.com/) och skapa (eller öppna) ett projekt.
2. Öppna [modellkatalogen](https://ai.azure.com/catalog/models) och distribuera en chattmodell, till exempel `gpt-5-mini`.
3. På projektets sida **Översikt** kopierar du **slutpunkten** och **API-nyckeln**.
4. Använd de här inställningarna (du lägger in dem i en `.env` fil [senare i lektionen](#setting-up-your-environment-file)). Använd resursnamnet i URL:en och distributionsnamnet som modell:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### Alternativ 2: Ollama (kostnadsfritt, körs lokalt)

1. Installera [Ollama](https://ollama.com/).
2. Ladda ned en modell: `ollama pull gemma4:e4b`
3. Använd de här inställningarna. Ollama ignorerar nyckeln, men OpenAI-biblioteket behöver ändå en:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 Ekosystemet för utveckling av AI-program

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

**Grundprincip**: Utveckling av AI-program kombinerar traditionella färdigheter inom webbutveckling med AI-tjänsteintegration, vilket skapar intelligenta program som känns naturliga och responsiva för användarna.

**Testa din modell innan du skriver kod.** Oavsett vilken leverantör du valde lönar det sig att experimentera först:
- **Testa** dina idéer och prompter innan du skriver någon kod
- **Jämför** hur olika modeller svarar på samma fråga
- **Justera** inställningar som kreativitet och svarslängd för att se hur de påverkar resultatet

I Microsoft Foundry öppnar du distributionen i portalens lekplats. Med Ollama kör du `ollama run gemma4:e4b` för att chatta med modellen i terminalen.

## Konfigurera Python-backendintegrationen

Nu implementerar vi AI-integrationen med Python. Python lämpar sig utmärkt för AI-program tack vare sin enkla syntax och sina kraftfulla bibliotek. Vi börjar med ett kort skript som anropar din modell och omarbetar det sedan till en återanvändbar funktion som är redo för produktion.

### Förstå grundimplementeringen

Här är startskriptet. Oroa dig inte om det verkar omfattande till en början – vi går igenom det steg för steg:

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

**Det här händer i koden:**
- **Vi importerar** verktygen vi behöver: `os` för att läsa miljövariabler och `OpenAI` för att kommunicera med AI:n
- **Vi konfigurerar** OpenAI-klienten så att den använder den leverantör du valt (`LLM_BASE_URL`) i stället för OpenAI direkt
- **Vi autentiserar** med leverantörens API-nyckel (mer om hur du håller den säker om en liten stund!)
- **Vi strukturerar** konversationen med olika ”roller” – tänk på det som att skapa scenen för en pjäs
- **Vi skickar** begäran till modellen som anges i `LLM_MODEL`
- **Vi hämtar** själva svarstexten ur alla data som kommer tillbaka

### Förstå meddelanderoller: ramverket för AI-konversationer

AI-konversationer använder en särskild struktur med olika ”roller” som har skilda syften:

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

**Tänk på det som att regissera en pjäs:**
- **Systemroll**: Som scenanvisningar för en skådespelare – den talar om för AI:n hur den ska bete sig, vilken personlighet den ska ha och hur den ska svara
- **Användarroll**: Den faktiska frågan eller det faktiska meddelandet från personen som använder programmet
- **Assistentroll**: AI:ns svar (du skickar inte detta, men det förekommer i konversationshistoriken)

**Verklighetsnära liknelse**: Tänk dig att du presenterar en vän för någon på en fest:
- **Systemmeddelande**: "Det här är min vän Sarah. Hon är läkare och är bra på att förklara medicinska begrepp på ett enkelt sätt”
- **Användarmeddelande**: "Kan du förklara hur vaccin fungerar?”
- **Assistentens svar**: Sarah svarar som en vänlig läkare, inte som en jurist eller kock

### Förstå AI-parametrar: finjustera svarsbeteendet

De numeriska parametrarna i AI-API-anrop styr hur modellen genererar svar. Med de här inställningarna kan du anpassa AI:ns beteende för olika användningsområden:

> ⚠️ **Alla modeller stöder inte de här inställningarna.** Resonerande modeller som `gpt-5-mini` avvisar `temperature`, `top_p` och `max_tokens`. Om du vill experimentera med dem använder du en modell som stöder dem, till exempel en Ollama-modell eller `Llama-3.3-70B-Instruct` från Foundrys modellkatalog. Därför skickar den färdiga `call_llm` funktionen bara de inställningar du anger.

#### Temperatur (0,0 till 2,0): Kreativitetsreglaget

**Vad den gör**: Styr hur kreativa eller förutsägbara AI:ns svar blir.

**Tänk på den som en jazzmusikers improvisationsnivå:**
- **Temperatur = 0,1**: Spelar exakt samma melodi varje gång (mycket förutsägbart)
- **Temperatur = 0,7**: Lägger till några smakfulla variationer utan att melodin blir oigenkännlig (balanserad kreativitet)
- **Temperatur = 1,5**: Fullt experimentell jazz med oväntade vändningar (mycket oförutsägbart)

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

#### Maximalt antal token (1 till 4096+): Reglaget för svarslängd

**Vad den gör**: Anger en gräns för hur långt AI:ns svar kan vara.

**Tänk på token som ungefär likvärdiga med ord** (cirka 1 token = 0,75 ord på engelska):
- **max_tokens=50**: Kort och koncist (som ett sms)
- **max_tokens=500**: Ett eller två lagom långa stycken
- **max_tokens=2000**: En detaljerad förklaring med exempel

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

#### Top_p (0,0 till 1,0): Fokusparametern

**Vad den gör**: Styr hur väl AI:n håller sig till de mest sannolika svaren.

**Tänk dig att AI:n har ett enormt ordförråd där orden rangordnas efter hur sannolika de är:**
- **top_p=0.1**: Tar bara hänsyn till de 10 % mest sannolika orden (mycket fokuserat)
- **top_p=0.9**: Tar hänsyn till 90 % av de möjliga orden (mer kreativt)
- **top_p=1.0**: Tar hänsyn till allt (maximal variation)

**Till exempel**: Om du frågar ”Himlen är vanligtvis...”
- **Lågt top_p**: Säger nästan säkert ”blå”
- **Högt top_p**: Kan säga ”blå”, ”molnig”, ”vidsträckt”, ”föränderlig”, ”vacker” osv.

### Så får du ihop allt: parameterkombinationer för olika användningsområden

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

**Förstå varför parametrarna spelar roll**: Olika program behöver olika typer av svar. En kundtjänstbot bör vara konsekvent och saklig (låg temperatur), medan en kreativ skrivassistent bör vara fantasifull och varierad (hög temperatur). Genom att förstå dessa parametrar får du kontroll över AI:ns personlighet och svarsstil.

> 🔐 **Säkerhetsinformation**: Lägg aldrig in API-nycklar direkt i källkoden! Använd alltid miljövariabler för att lagra känsliga autentiseringsuppgifter som din `LLM_API_KEY`.

### Skapa en återanvändbar AI-funktion

Spara följande exempel som `llm.py`, i samma mapp som `api.py` filen du skapar härnäst. Webbegenskapunkten importerar `call_llm` från den här modulen.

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

**Förstå den förbättrade funktionen:**
- **Tar emot** två parametrar: användarens prompt och ett valfritt systemmeddelande
- **Tillhandahåller** ett standardmeddelande för systemet som styr assistentens allmänna beteende
- **Använder** korrekta Python-typannoteringar för bättre kod­dokumentation
- **Innehåller** en detaljerad docstring som förklarar funktionens syfte och parametrar
- **Returnerar** endast svarsinnehållet, vilket gör det enkelt att använda i vårt webb-API
- **Använder** samma leverantörsinställningar (`LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL`) som startskriptet

### Systempromptarnas magi: programmering av AI-personlighet

Om parametrar styr hur AI:n tänker, styr systempromptar vem AI:n tror att den är. Det här är faktiskt en av de häftigaste delarna av att arbeta med AI – du ger i princip AI:n en komplett personlighet, kunskapsnivå och kommunikationsstil.

**Se systempromptar som att rollbesätta olika skådespelare för olika roller**: I stället för att ha en enda generisk assistent kan du skapa specialiserade experter för olika situationer. Behöver du en tålmodig lärare? En kreativ partner för idékläckning? En rättfram affärsrådgivare? Ändra bara systemprompten!

#### Därför är systempromptar så kraftfulla

Här är det fascinerande: AI-modeller har tränats på otaliga samtal där människor antar olika roller och kunskapsnivåer. När du ger AI:n en specifik roll är det som att slå på en strömbrytare som aktiverar alla dessa inlärda mönster.

**Det är som metodeskådespeleri för AI**: Säg till en skådespelare ”du är en vis gammal professor” och se hur hen automatiskt anpassar sin hållning, sitt ordförråd och sina manér. AI gör något anmärkningsvärt liknande med språkliga mönster.

#### Att utforma effektiva systempromptar: konst och vetenskap

**Beståndsdelarna i en bra systemprompt:**
1. **Roll/Identitet**: Vem är AI:n?
2. **Expertis**: Vad kan den?
3. **Kommunikationsstil**: Hur uttrycker den sig?
4. **Specifika instruktioner**: Vad ska den fokusera på?

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### Exempel på systempromptar i sitt sammanhang

Vi ska se hur olika systempromptar skapar helt olika AI-personligheter:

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

#### Systempromptar i praktiken

Vi testar samma fråga med olika systempromptar för att se de dramatiska skillnaderna:

**Fråga**: "Hur hanterar jag användarautentisering i min webbapp?"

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

#### Avancerade tekniker för systempromptar

**1. Kontextinställning**: Ge AI:n bakgrundsinformation
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. Utdataformatering**: Tala om för AI:n hur svaren ska struktureras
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

**3. Begränsningar**: Definiera vad AI:n INTE ska göra
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### Varför det här är viktigt för din chattassistent

När du förstår systempromptar får du stor makt att skapa specialiserade AI-assistenter:
- **Kundtjänstbot**: Hjälpsam, tålmodig och insatt i policyer
- **Studiehandledare**: Uppmuntrande, stegvis och kontrollerar förståelsen
- **Kreativ partner**: Fantasifull, bygger vidare på idéer och frågar ”tänk om?”
- **Teknisk expert**: Noggrann, detaljerad och säkerhetsmedveten

**Den viktiga insikten**: Du anropar inte bara ett AI-API – du skapar en anpassad AI-personlighet som passar ditt specifika användningsområde. Det är det som gör att moderna AI-appar känns skräddarsydda och användbara i stället för generiska.

### 🎯 Pedagogisk avstämning: programmering av AI-personlighet

**Pausa och reflektera**: Du har just lärt dig att programmera AI-personligheter med systempromptar. Det här är en grundläggande färdighet inom modern utveckling av AI-appar.

**Snabb självbedömning**:
- Kan du förklara hur systempromptar skiljer sig från vanliga användarmeddelanden?
- Vad är skillnaden mellan temperatur- och top_p parametrar?
- Hur skulle du skapa en systemprompt för ett specifikt användningsområde (som en programmeringshandledare)?

**Koppling till verkligheten**: Teknikerna för systempromptar som du har lärt dig används i alla stora AI-appar – från GitHub Copilots programmeringshjälp till ChatGPT:s konversationsgränssnitt. Du lär dig samma mönster som används av AI-produktteam på stora teknikföretag.

**Utmaningsfråga**: Hur skulle du utforma olika AI-personligheter för olika typer av användare (nybörjare jämfört med experter)? Fundera på hur samma underliggande AI-modell kan användas för olika målgrupper med hjälp av promptteknik.

## Bygg webb-API:t med FastAPI: din högpresterande kommunikationscentral för AI

Nu ska vi bygga backend-systemet som kopplar ihop ditt frontend-gränssnitt med AI-tjänster. Vi använder FastAPI, ett modernt Python-ramverk som är utmärkt för att bygga API:er för AI-appar.

FastAPI har flera fördelar för den här typen av projekt: inbyggt stöd för asynkron körning som hanterar samtidiga förfrågningar, automatisk generering av API-dokumentation och utmärkt prestanda. Din FastAPI-server fungerar som mellanhand: den tar emot förfrågningar från frontend, kommunicerar med AI-tjänster och returnerar formaterade svar.

### Varför FastAPI för AI-appar?

Du kanske undrar: ”Kan jag inte bara anropa AI:n direkt från JavaScript i frontend?” eller ”Varför FastAPI i stället för Flask eller Django?” Bra frågor! 

**Därför passar FastAPI perfekt för det vi bygger:**
- **Asynkron som standard**: Kan hantera flera AI-förfrågningar samtidigt utan att fastna
- **Automatisk dokumentation**: Besök `/docs` och få en snygg, interaktiv API-dokumentationssida helt gratis
- **Inbyggd validering**: Upptäcker fel innan de orsakar problem
- **Blixtsnabbt**: Ett av de snabbaste Python-ramverken som finns
- **Modern Python**: Utnyttjar alla de senaste och bästa Python-funktionerna

**Och här är varför vi över huvud taget behöver en backend:**

**Säkerhet**: Din AI-API-nyckel är som ett lösenord – om du lägger den i JavaScript-koden i frontend kan vem som helst som tittar på webbplatsens källkod stjäla den och använda dina AI-krediter. Backend håller känsliga autentiseringsuppgifter säkra.

**Begränsning och kontroll av anropsfrekvens**: Med backend kan du styra hur ofta användare kan skicka förfrågningar, implementera användarautentisering och lägga till loggning för att spåra användningen.

**Databehandling**: Du kanske vill spara konversationer, filtrera olämpligt innehåll eller kombinera flera AI-tjänster. Det är i backend den här logiken finns.

**Arkitekturen liknar en klient-servermodell:**
- **Frontend**: Användargränssnitt för interaktion
- **Backend-API**: Lager för behandling och dirigering av förfrågningar
- **AI-tjänst**: Extern beräkning och generering av svar
- **Miljövariabler**: Säker lagring av konfiguration och autentiseringsuppgifter

### Förstå flödet för förfrågningar och svar

Vi följer vad som händer när en användare skickar ett meddelande:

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

**Förstå varje steg:**
1. **Användarinteraktion**: Personen skriver i chattgränssnittet
2. **Bearbetning i frontend**: JavaScript fångar indata och formaterar den som JSON
3. **API-validering**: FastAPI validerar automatiskt förfrågan med Pydantic-modeller
4. **AI-integrering**: Backend lägger till kontext (systemprompt) och anropar AI-tjänsten
5. **Svarshantering**: API:t tar emot AI-svaret och kan ändra det vid behov
6. **Visning i frontend**: JavaScript visar svaret i chattgränssnittet

### Förstå API-arkitekturen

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

### Skapa FastAPI-appen

Vi bygger API:t steg för steg. Skapa en fil med namnet `api.py` med följande FastAPI-kod:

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

**Förstå FastAPI-implementeringen:**
- **Importerar** FastAPI för modern webbfunktionshantering och Pydantic för datavalidering
- **Skapar** automatisk API-dokumentation (tillgänglig på `/docs` när servern körs)
- **Aktiverar** CORS-mellanprogramvara så att förfrågningar från frontend på andra ursprung tillåts
- **Definierar** Pydantic-modeller för automatisk validering och dokumentation av förfrågningar/och svar
- **Använder** en vanlig `def` chattslutpunkt så att FastAPI kör den synkrona `call_llm` hjälpfunktionen i en arbetstråd
- **Implementerar** korrekta HTTP-statuskoder och felhantering med HTTPException
- **Inkluderar** strukturerad loggning för övervakning och felsökning
- **Tillhandahåller** en hälsokontrollslutpunkt för att övervaka tjänstens status

**Viktiga fördelar med FastAPI jämfört med traditionella ramverk:**
- **Automatisk validering**: Pydantic-modeller säkerställer dataintegritet före bearbetning
- **Interaktiv dokumentation**: Besök `/docs` för automatiskt genererad och testbar API-dokumentation
- **Typsäkerhet**: Python-typannoteringar förebygger körningsfel och förbättrar kodkvaliteten
- **Stöd för asynkron körning**: Hantera flera AI-förfrågningar samtidigt utan att blockera
- **Prestanda**: Betydligt snabbare behandling av förfrågningar för realtidsappar

### Förstå CORS: webbens säkerhetsvakt

CORS (resursdelning mellan olika ursprung) är som en säkerhetsvakt vid en byggnad som kontrollerar om besökare får komma in. Vi ska förstå varför det här är viktigt och hur det påverkar din app.

#### Vad är CORS och varför finns det?

**Problemet**: Tänk om vilken webbplats som helst kunde skicka förfrågningar till din banks webbplats i ditt namn utan din tillåtelse. Det vore en säkerhetsmardröm! Webbläsare förhindrar detta som standard genom ”principen om samma ursprung”.

**Principen om samma ursprung**: En webbläsare hindrar normalt JavaScript från att läsa ett svar från ett annat ursprung. Ett ursprung består av protokoll, värdnamn och port. Med CORS kan en server tala om för webbläsaren vilka andra ursprung som får läsa dess svar.

**Liknelse från verkligheten**: Det är som säkerheten i ett hyreshus – bara de boende (med samma ursprung) får som standard komma in i byggnaden. Om du vill släppa in en vän (med ett annat ursprung) måste du uttryckligen säga till säkerhetsvakten att det är okej.

#### CORS i din utvecklingsmiljö

Under utvecklingen körs frontend och backend på olika portar:
- Frontend: `http://localhost:3000` (eller file:// om du öppnar HTML-filen direkt)
- Backend: `http://localhost:5000`

De betraktas som ”olika ursprung” även om de finns på samma dator!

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

**Vad CORS-konfigurationen gör i praktiken:**
- **Lägger till** särskilda HTTP-huvuden i API-svar som talar om för webbläsare att ”den här förfrågan från ett annat ursprung tillåts”
- **Hanterar** ”preflight”-förfrågningar (webbläsare kontrollerar ibland behörigheten innan de skickar den faktiska förfrågan)
- **Förhindrar** det fruktade felet ”blockerad av CORS-policy” i webbläsarens konsol

#### CORS-säkerhet: utveckling jämfört med produktion

Använd adressen där du faktiskt visar frontend i `allow_origins`. För en driftsatt frontend innebär det dess HTTPS-ursprung i stället för `localhost`. CORS är inte autentisering: det hindrar inte en klient som inte är en webbläsare från att anropa API:t. Håll det här övningsprojektet privat.

#### Vanliga CORS-scenarier och lösningar

| Scenario | Problem | Lösning |
|----------|---------|----------|
| **Lokal utveckling** | Frontend kan inte nå backend | Lägg till CORSMiddleware i FastAPI |
| **GitHub Pages + Heroku** | Driftsatt frontend kan inte nå API:t | Lägg till GitHub Pages-URL:en i CORS-ursprungen |
| **Anpassad domän** | CORS-fel i produktion | Uppdatera CORS-ursprungen så att de matchar din domän |
| **Mobilapp** | Appen kan inte nå webb-API:t | Lägg till appens domän eller använd `*` med försiktighet |

**Proffstips**: Du kan kontrollera CORS-huvuden i webbläsarens utvecklarverktyg under fliken Network. Leta efter huvuden som `Access-Control-Allow-Origin` i svaret.

### Felhantering och validering

Lägg märke till hur vårt API innehåller korrekt felhantering:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**Viktiga valideringsprinciper:**
- **Kontrollerar** obligatoriska fält innan förfrågningar behandlas
- **Returnerar** meningsfulla felmeddelanden i JSON-format
- **Använder** lämpliga HTTP-statuskoder (400 för felaktiga förfrågningar)
- **Ger** tydlig återkoppling som hjälper frontendutvecklare att felsöka problem

## Konfigurera och köra backend-systemet

Nu när vi har AI-integreringen och FastAPI-servern redo ska vi få allt att fungera. Konfigurationen omfattar installation av Python-beroenden, inställning av miljövariabler och start av utvecklingsservern.

### Konfigurera Python-miljön

Använd Python 3.12 eller senare. En virtuell miljö håller projektets paket åtskilda från dina andra Python-projekt. På macOS eller Linux:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

På Windows öppnar du PowerShell och använder:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

Aktivera i Kommandotolken med `venv\Scripts\activate.bat` i stället.

**Det vi just gjorde:**
- **Skapade** en egen liten Python-bubbla där vi kan installera paket utan att påverka något annat
- **Aktiverade** den så att terminalen vet att den ska använda just den här miljön
- **Installerade** det viktigaste: OpenAI för AI-magin, FastAPI för webb-API:t, Uvicorn för att faktiskt köra det och python-dotenv för säker hantering av hemligheter

**Förklaring av viktiga beroenden:**
- **FastAPI**: Modernt, snabbt webbframework med automatisk API-dokumentation
- **Uvicorn**: Blixtsnabb ASGI-server som kör FastAPI-appar
- **OpenAI**: Officiellt OpenAI-bibliotek som även fungerar med OpenAI-kompatibla leverantörer som Microsoft Foundry och Ollama
- **python-dotenv**: Säker inläsning av miljövariabler från .env-filer

### Miljökonfiguration: skydda hemligheter

Innan vi startar API:t måste vi prata om en av de viktigaste lärdomarna inom webbutveckling: hur man ser till att hemligheter faktiskt förblir hemliga. Miljövariabler är som ett säkert valv som bara din app kan komma åt.

#### Vad är miljövariabler?

**Tänk på miljövariabler som ett bankfack** – du lägger dina värdesaker där, och bara du (och din app) har nyckeln till det. I stället för att skriva känslig information direkt i koden (där precis vem som helst kan se den)förvarar du den säkert i miljön.

**Här är skillnaden:**
- **Fel sätt**: Skriva lösenordet på en självhäftande lapp och sätta den på skärmen
- **Rätt sätt**: Förvara lösenordet i en säker lösenordshanterare som bara du kan komma åt

#### Varför miljövariabler är viktiga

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

**Vad händer när du hårdkodar hemligheter:**
1. **Exponering i versionshanteringen**: Alla som har åtkomst till ditt Git-arkiv kan se din API-nyckel
2. **Offentliga arkiv**: Om du pushar till GitHub blir din nyckel synlig för hela internet
3. **Delning med teamet**: Andra utvecklare som arbetar med projektet får åtkomst till din personliga API-nyckel
4. **Säkerhetsintrång**: Om någon stjäl din API-nyckel kan de använda dina AI-krediter

#### Konfigurera din miljöfil

Skapa en `.env` fil i backend-katalogen. Den här filen lagrar dina hemligheter lokalt:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

Använder du Ollama? Använd Ollama-värdena från [Välja en AI-modellleverantör](#choosing-an-ai-model-provider) för de tre `LLM_` raderna i stället.

**Förstå .env-filen:**
- **En hemlighet per rad** i `KEY=value` format
- **Inga mellanslag** runt likhetstecknet
- **Inga citationstecken** behövs runt värdena (vanligtvis)
- **Kommentarer** börjar med `#`

#### Hitta din API-nyckel

Din API-nyckel är som ett särskilt lösenord som ger ditt program behörighet att använda din leverantörs AI-modeller:

- **Microsoft Foundry**: kopiera nyckeln från projektets **Översikt** sida (se [Alternativ 1: Microsoft Foundry](#option-1-microsoft-foundry)) och klistra in den i din `.env` fil. Behandla den som ett lösenord och dela den aldrig.
- **Ollama**: körs på din egen dator och kontrollerar inte nycklar, så vilket värde som helst, till exempel `ollama` fungerar.

#### Läs in miljövariabler i Python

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

**Vad den här koden gör:**
- **Läser in** din .env-fil och gör variablerna tillgängliga för Python
- **Kontrollerar** om den obligatoriska nyckeln finns (bra felhantering!)
- **Utlöser** ett tydligt fel om nyckeln saknas
- **Använder** nyckeln säkert utan att exponera den i koden

#### Git-säkerhet: .gitignore-filen

Din `.gitignore` fil talar om för Git vilka filer som aldrig ska spåras eller laddas upp:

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

**Varför detta är avgörande**: När du har lagt till `.env` i `.gitignore`kommer Git att ignorera miljöfilen, så att du inte råkar ladda upp dina hemligheter till GitHub.

#### Olika miljöer, olika hemligheter

Professionella program använder olika API-nycklar i olika miljöer:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**Varför det här är viktigt**: Du vill inte att utvecklingsexperimenten ska påverka användningskvoten för AI i produktion, och du vill ha olika säkerhetsnivåer för olika miljöer.

### Starta utvecklingsservern: Ge din FastAPI liv

Nu kommer det spännande ögonblicket – att starta FastAPI-utvecklingsservern och se AI-integrationen vakna till liv! FastAPI använder Uvicorn, en blixtsnabb ASGI-server som är särskilt utformad för asynkrona Python-program.

#### Förstå hur FastAPI-servern startar

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

När du kör det här kommandot händer följande bakom kulisserna:

**1. Python läser in FastAPI-programmet**:
- Importerar alla bibliotek som behövs (FastAPI, Pydantic, OpenAI osv.)
- Läser in miljövariabler från din `.env` fil
- Skapar FastAPI-programinstansen med automatisk dokumentation

**2. Uvicorn konfigurerar ASGI-servern**:
- Lyssnar på port 5000 med asynkron hantering av förfrågningar
- Konfigurerar dirigering av förfrågningar med automatisk validering
- Aktiverar automatisk omladdning under utveckling (startar om när filer ändras)
- Skapar interaktiv API-dokumentation

**3. Servern börjar lyssna**:
- Din terminal visar: `INFO: Uvicorn running on http://0.0.0.0:5000`
- Servern kan hantera flera samtidiga AI-förfrågningar
- Ditt API är redo och har automatisk dokumentation på `http://localhost:5000/docs`

#### Det här ska du se när allt fungerar

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Förstå FastAPI-utdata:**
- **Kommer att bevaka ändringar**: Automatisk omladdning är aktiverad för utveckling
- **Uvicorn körs**: En högpresterande ASGI-server är aktiv
- **Omladdningsprocessen har startats**: Filbevakare för automatiska omstarter
- **Programstarten är klar**: FastAPI-appen har initierats utan problem
- **Interaktiv dokumentation finns tillgänglig**: Besök `/docs` för automatisk API-dokumentation

#### Testa FastAPI: flera kraftfulla metoder

FastAPI erbjuder flera smidiga sätt att testa API:t, bland annat automatisk interaktiv dokumentation:

**Metod 1: Interaktiv API-dokumentation (Rekommenderas)**
1. Öppna webbläsaren och gå till `http://localhost:5000/docs`
2. Där visas Swagger UI med dokumentation för alla dina slutpunkter
3. Klicka på `/hello` → ”Prova” → Ange ett testmeddelande → ”Kör”
4. Se svaret direkt i webbläsaren med korrekt formatering

**Metod 2: Enkelt webbläsartest**
1. Gå till `http://localhost:5000` för rot-slutpunkten
2. Gå till `http://localhost:5000/health` för att kontrollera serverns status
3. Detta bekräftar att FastAPI-servern körs som den ska

**Metod 3: Test från kommandoraden (Avancerat)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**Metod 4: Testskript i Python** (installera `requests` i din virtuella miljö först)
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

#### Felsökning av vanliga startproblem

| Felmeddelande | Vad det betyder | Så här åtgärdar du det |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | FastAPI är inte installerat | Kör `pip install fastapi uvicorn` i din virtuella miljö |
| `ModuleNotFoundError: No module named 'uvicorn'` | ASGI-servern är inte installerad | Kör `pip install uvicorn` i din virtuella miljö |
| `OSError: Missing environment variable(s): LLM_API_KEY` | Miljövariabeln hittades inte | Kontrollera att din `.env` fil innehåller `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL`, och att den ligger i samma mapp som `api.py` |
| `Address already in use` | Port 5000 används redan | Avsluta andra processer som använder port 5000 eller byt port |
| `ValidationError` | Förfrågans data stämmer inte med Pydantic-modellen | Kontrollera att förfrågeformatet motsvarar det förväntade schemat |
| `HTTPException 422` | Entiteten kan inte behandlas | Valideringen av förfrågan misslyckades. Kontrollera `/docs` att formatet är korrekt |
| `OpenAI API error` | Autentiseringen mot AI-tjänsten misslyckades | Kontrollera att `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL` stämmer med din leverantör (för Microsoft Foundry är `LLM_MODEL` namnet på din distribution) |

#### Bästa praxis för utveckling

**Automatisk omladdning**: FastAPI med Uvicorn laddar automatiskt om när du sparar ändringar i Python-filerna. Det betyder att du kan ändra koden och testa direkt utan att starta om manuellt.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**Loggning under utveckling**: Om du vill kontrollera vilket steg som körs kan du lägga till en loggpost i den befintliga `/hello` hanteraren. Logga händelsen i stället för någons meddelande, modellens svar eller API-nyckeln.

```python
logger.info("Chat request validated")
```

### Konfigurera GitHub Codespaces: enkel utveckling i molnet

GitHub Codespaces är som att ha en kraftfull utvecklingsdator i molnet som du kan komma åt från vilken webbläsare som helst. Om du arbetar i Codespaces finns det några extra steg för att göra backend tillgänglig för frontend.

#### Förstå nätverk i Codespaces

I en lokal utvecklingsmiljö körs allt på samma dator:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (eller fil://)

I Codespaces körs servrarna på en fjärrdator medan webbläsaren körs på din dator. En privat portvidarebefordran kopplar ihop dem. Låt portens synlighet vara **Privat**: i det här exemplet har backend varken inloggning eller utgiftsgräns.

#### Stegvis konfiguration av Codespaces

**1. Starta de två servrarna i codespace-miljön.** Följ först instruktionerna för [konfiguration av backend](./solution/backend/python/README.md) . Kör följande från dess mapp med den virtuella miljön aktiverad:
```bash
python api.py
```

Starta frontend i en andra terminal i codespace-miljön och exponera den [frontend](./solution/frontend/README.md) på port 3000.

**2. Anslut från din dator.** Öppna en terminal **på din egen dator**, och logga in i GitHub CLI (`gh auth login`), kör sedan följande kommando. Välj samma codespace om du blir tillfrågad och låt kommandot fortsätta köras:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

Kommandot [för portvidarebefordran](https://cli.github.com/manual/gh_codespace_ports_forward) binder till loopback som standard. Öppna `http://localhost:3000` på din dator. Frontend kan använda sin befintliga `http://localhost:5000` backend-adress utan att någon av portarna publiceras.

#### Testa konfigurationen av Codespaces

**1. Testa backend direkt**:
Öppna `http://localhost:5000/health` i en ny webbläsarflik. Du bör se:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. Testa med webbläsarens utvecklarverktyg**:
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

#### Codespaces jämfört med lokal utveckling

| Aspekt | Lokal utveckling | GitHub Codespaces |
|--------|-------------------|-------------------|
| **Beroenden** | Installera i en virtuell miljö | Installera i en virtuell miljö i codespace-miljön |
| **Backend-adress i webbläsaren** | `http://localhost:5000` | `http://localhost:5000` medan den privata portvidarebefordran är igång |
| **Var ändringarna finns** | Din lokala arbetskatalog | I codespace-miljön tills du gör en commit och pushar dem |
| **Internetberoende** | Endast för AI-API-anrop | Krävs för allt |

#### Tips för utveckling i Codespaces

**Miljövariabler i Codespaces**:
Din `.env` fil fungerar likadant i Codespaces, men du kan också ställa in miljövariabler direkt i codespace-miljön:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**Porthantering**:
- Codespaces identifierar automatiskt när programmet börjar lyssna på en port
- Du kan vidarebefordra flera portar samtidigt (praktiskt om du lägger till en databas senare)
- Portarna är åtkomliga så länge ditt Codespace körs

**Utvecklingsflöde**:
1. Gör kodändringar i VS Code
2. FastAPI laddas om automatiskt (tack vare Uvicorns omladdningsläge)
3. Testa ändringarna via den privata lokala porten
4. Gör en commit och push när du är klar

Avsluta portvidarebefordringen med Ctrl+C i den lokala terminalen när du är klar.

## Skapa chattgränssnittet: där människor möter AI

Nu ska vi bygga användargränssnittet – den del som avgör hur människor interagerar med din AI-assistent. Precis som med utformningen av den ursprungliga iPhoneens gränssnitt fokuserar vi på att göra komplex teknik intuitiv och enkel att använda.

### Förstå modern frontend-arkitektur

Vårt chattgränssnitt blir det som kallas en ”Single Page Application” eller SPA. I stället för det gammaldags upplägget där varje klick laddar en ny sida uppdateras appen smidigt och omedelbart:

**Gamla webbplatser**: Som att läsa en fysisk bok – du bläddrar till helt nya sidor
**Vår chattapp**: Som att använda telefonen – allt flyter på och uppdateras sömlöst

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

### Frontendutvecklingens tre grundpelare

Alla frontendprogram – från enkla webbplatser till komplexa appar som Discord eller Slack – bygger på tre grundläggande tekniker. Se dem som grunden för allt du ser och interagerar med på webben:

**HTML (Struktur)**: Det här är grunden
- Bestämmer vilka element som finns (knappar, textfält, behållare)
- Ger innehållet betydelse (det här är en rubrik, det här är ett formulär osv.)
- Skapar den grundläggande struktur som allt annat bygger på

**CSS (Utformning)**: Det här är din inredningsdesigner
- Får allt att se snyggt ut (färger, teckensnitt, layouter)
- Hanterar olika skärmstorlekar (mobil jämfört med laptop jämfört med surfplatta)
- Skapar mjuka animeringar och visuell återkoppling

**JavaScript (Beteende)**: Det här är din hjärna
- Reagerar på vad användarna gör (klick, skrivande, rullning)
- Kommunicerar med backend och uppdaterar sidan
- Gör allt interaktivt och dynamiskt

**Tänk på det som arkitektonisk utformning:**
- **HTML**: Den strukturella ritningen (som definierar utrymmen och relationer)
- **CSS**: Den estetiska utformningen och miljödesignen (visuell stil och användarupplevelse)
- **JavaScript**: De mekaniska systemen (funktionalitet och interaktivitet)

### Varför modern JavaScript-arkitektur är viktig

Vår chattapp använder moderna JavaScript-mönster som du kommer att stöta på i professionella appar. Om du förstår de här begreppen får du hjälp när du utvecklas som programmerare:

**Klassbaserad arkitektur**: Vi organiserar koden i klasser, ungefär som ritningar för objekt
**Async/Await**: Ett modernt sätt att hantera tidskrävande åtgärder (som API-anrop)
**Händelsestyrd programmering**: Appen reagerar på användarens handlingar (klick, tangenttryckningar) i stället för att köras i en loop
**DOM-manipulering**: Uppdaterar webbsidans innehåll dynamiskt utifrån användarinteraktioner och API-svar

### Konfigurera projektstrukturen

Skapa en frontend-katalog med den här välordnade strukturen:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**Förstå arkitekturen:**
- **Skiljer** ansvarsområden mellan struktur (HTML), beteende (JavaScript)och presentation (CSS)
- **Bibehåller** en enkel filstruktur som är lätt att navigera i och ändra
- **Följer** bästa praxis för organisering och underhållbarhet inom webbutveckling

### Bygg HTML-grunden: semantisk struktur för tillgänglighet

Vi börjar med HTML-strukturen. Modern webbutveckling betonar ”semantisk HTML” – att använda HTML-element som tydligt beskriver deras syfte, inte bara deras utseende. Det gör din applikation tillgänglig för skärmläsare, sökmotorer och andra verktyg.

**Varför semantisk HTML är viktig**: Föreställ dig att du beskriver din chattapp för någon via telefon. Du skulle säga ”det finns en sidhuvuddel med titeln, ett huvudområde där konversationer visas och ett formulär längst ned för att skriva meddelanden”. Semantisk HTML använder element som motsvarar den här naturliga beskrivningen.

Skapa `index.html` med den här genomtänkt strukturerade uppmärkningen:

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

**Förstå varje HTML-element och dess syfte:**

#### Dokumentstruktur
- **`<!DOCTYPE html>`**: Talar om för webbläsaren att detta är modern HTML5
- **`<html lang="en">`**: Anger sidans språk för skärmläsare och översättningsverktyg
- **`<meta charset="UTF-8">`**: Säkerställer korrekt teckenkodning för internationell text
- **`<meta name="viewport"...>`**: Gör sidan mobilanpassad genom att styra zoom och skala

#### Semantiska element
- **`<header>`**: Identifierar tydligt det översta avsnittet med titel och beskrivning
- **`<main>`**: Anger det primära innehållsområdet (där konversationer äger rum)
- **`<form>`**: Semantiskt korrekt för användarinmatning och möjliggör korrekt tangentbordsnavigering

#### Tillgänglighetsfunktioner
- **`role="log"`**: Talar om för skärmläsare att det här området innehåller en kronologisk meddelandelogg
- **`aria-live="polite"`**: Meddelar skärmläsare om nya meddelanden utan att avbryta
- **`aria-label`**: Ger beskrivande etiketter för formulärkontroller
- **`required`**: Webbläsaren validerar att användarna skriver ett meddelande innan det skickas

#### CSS- och JavaScript-integration
- **`class` attribut**: Ger CSS-krokar för formatering (t.ex. `chat-container`, `input-group`)
- **`id` attribut**: Gör det möjligt för JavaScript att hitta och manipulera specifika element
- **Placering av skript**: JavaScript-filen läses in sist så att HTML läses in först

**Varför den här strukturen fungerar:**
- **Logiskt flöde**: Sidhuvud → huvudinnehåll → inmatningsformulär följer den naturliga läsordningen
- **Tangentbordstillgängligt**: Användare kan tabba genom alla interaktiva element
- **Vänligt för skärmläsare**: Tydliga landmärken och beskrivningar för användare med synnedsättning
- **Mobilanpassat**: Viewport-metataggen möjliggör responsiv design
- **Progressiv förbättring**: Fungerar även om CSS eller JavaScript inte kan läsas in

### Lägg till interaktiv JavaScript: modern logik för webbapplikationer

Nu bygger vi JavaScript-koden som ger vårt chattgränssnitt liv. Vi använder moderna JavaScript-mönster som du kommer att stöta på inom professionell webbutveckling, däribland ES6-klasser, async/await och händelsestyrd programmering.

#### Förstå modern JavaScript-arkitektur

I stället för att skriva procedurkod (en serie funktioner som körs i ordning)skapar vi en **klassbaserad arkitektur**. Se en klass som en mall för att skapa objekt – ungefär som en arkitekts ritning kan användas för att bygga flera hus.

**Varför använda klasser för webbapplikationer?**
- **Organisering**: All relaterad funktionalitet grupperas tillsammans
- **Återanvändbarhet**: Du kan skapa flera chattinstanser på samma sida
- **Underhållbarhet**: Enklare att felsöka och ändra specifika funktioner
- **Professionell standard**: Det här mönstret används i ramverk som React, Vue och Angular

Skapa `app.js` med den här moderna och välstrukturerade JavaScript-koden:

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

#### Förstå varje JavaScript-koncept

**ES6-klassens struktur**:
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

**Async/await-mönster**:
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

**Händelsestyrd programmering**:
I stället för att hela tiden kontrollera om något har hänt ”lyssnar” vi efter händelser:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**DOM-manipulering**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### Säkerhet och bästa praxis

**Förebyggande av XSS**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**Varför detta är viktigt**: Om en användare skriver `<script>alert('hack')</script>`ser den här funktionen till att det visas som text i stället för att köras som kod.

**Felhantering**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**Att tänka på kring användarupplevelsen**:
- **Optimistiskt gränssnitt**: Lägg till användarens meddelande direkt, vänta inte på serverns svar
- **Laddningstillstånd**: Inaktivera knappar och visa ”Skickar...” medan du väntar
- **Automatisk rullning**: Håll de nyaste meddelandena synliga
- **Indatavalidering**: Skicka inte tomma meddelanden
- **Kortkommandon**: Enter-tangenten skickar meddelanden (som i riktiga chattappar)

#### Förstå applikationens flöde

1. **Sidan läses in** → `DOMContentLoaded` händelsen utlöses → `new ChatApp()` skapas
2. **Konstruktorn körs** → Hämtar referenser till DOM-element → Konfigurerar händelseavlyssnare
3. **Användaren skriver ett meddelande** → Trycker på Enter eller klickar på Skicka → `handleSubmit` körs
4. **handleSubmit** → Validerar inmatningen → Visar laddningstillstånd → Anropar API:et
5. **API:et svarar** → Lägg till AI-meddelandet i chatten → Återaktivera gränssnittet
6. **Redo för nästa meddelande** → Användaren kan fortsätta chatta

Den här arkitekturen är skalbar – du kan enkelt lägga till funktioner som redigering av meddelanden, filuppladdningar eller flera konversationstrådar utan att skriva om grundstrukturen.

### 🎯 Pedagogisk avstämning: modern frontendarkitektur

**Förståelse för arkitekturen**: Du har implementerat en komplett ensidesapplikation med moderna JavaScript-mönster. Det här motsvarar frontendutveckling på professionell nivå.

**Viktiga begrepp du behärskar**:
- **ES6-klassarkitektur**: Organiserad och underhållbar kodstruktur
- **Async/await-mönster**: Modern asynkron programmering
- **Händelsestyrd programmering**: Responsiv design av användargränssnitt
- **Bästa praxis för säkerhet**: Förebyggande av XSS och indatavalidering

**Koppling till branschen**: Mönstren du har lärt dig (klassbaserad arkitektur, asynkrona operationer, DOM-manipulering) är grunden för moderna ramverk som React, Vue och Angular. Du bygger med samma arkitekturtänkande som används i produktionsapplikationer.

**Reflektionsfråga**: Hur skulle du utöka den här chattapplikationen så att den hanterar flera konversationer eller användarautentisering? Fundera på vilka arkitekturändringar som behövs och hur klassstrukturen skulle utvecklas.

### Styla chattgränssnittet

Nu skapar vi ett modernt och visuellt tilltalande chattgränssnitt med CSS. Bra formgivning ger applikationen ett professionellt intryck och förbättrar den övergripande användarupplevelsen. Vi använder moderna CSS-funktioner som Flexbox, CSS Grid och anpassade egenskaper för en responsiv och tillgänglig design.

Skapa `styles.css` med de här omfattande stilmallarna:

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

**Förstå CSS-arkitekturen:**
- **Använder** anpassade CSS-egenskaper (variabler) för ett konsekvent tema och enkelt underhåll
- **Implementerar** Flexbox-layout för responsiv design och korrekt justering
- **Inkluderar** mjuka animeringar när meddelanden visas, utan att de blir distraherande
- **Ger** visuell åtskillnad mellan användarmeddelanden, AI-svar och feltillstånd
- **Stöder** responsiv design som fungerar på både datorer och mobila enheter
- **Tar hänsyn till** tillgänglighet med inställningar för minskad rörelse och lämpliga kontrastförhållanden
- **Erbjuder** stöd för mörkt läge baserat på användarens systeminställningar

### Konfigurera backend-URL:en

Om du följer den klassbaserade genomgången anger du backend-adressen i konstruktorn:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**Ta reda på backend-URL:en:**
- **Lokal utveckling**: Använd `http://localhost:5000` om både frontend och backend körs lokalt
- **Codespaces**: Den privata portvidarebefordringen ovan använder samma adress. Den [medföljande frontendkoden](../../../9-chat-project/solution/frontend/app.js) använder en `const BASE_URL` i stället för en klassegenskap; standardvärdet stämmer redan.
- **Produktion**: Ersätt med din faktiska domän när du distribuerar till en värdtjänst

> 💡 **Testtips**: Du kan testa backend direkt genom att besöka rot-URL:en i webbläsaren. Du bör se välkomstmeddelandet från din FastAPI-server.



## Testning och distribution

Nu när du har byggt både frontend- och backendkomponenterna ska vi testa att allt fungerar tillsammans och utforska distributionsalternativ för att dela din chattassistent med andra.

### Arbetsflöde för lokal testning

Följ de här stegen för att testa hela applikationen:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**Testprocess steg för steg:**

1. **Starta backend-servern**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **Kontrollera att API:et fungerar**:
   - Öppna `http://localhost:5000` i webbläsaren
   - Du bör se välkomstmeddelandet från din FastAPI-server

3. **Öppna din frontend**:
   - Gå till din frontend-katalog
   - Öppna `index.html` i webbläsaren
   - Eller använd VS Codes Live Server-tillägg för en bättre utvecklingsupplevelse

4. **Testa chattfunktionen**:
   - Skriv ett meddelande i inmatningsfältet
   - Klicka på ”Skicka” eller tryck på Enter
   - Kontrollera att AI:n svarar på lämpligt sätt
   - Kontrollera webbläsarkonsolen efter eventuella JavaScript-fel

### Felsökning av vanliga problem

| Problem | Symtom | Lösning |
|---------|----------|----------|
| **CORS-fel** | Frontend kan inte nå backend | Se till att FastAPI CORSMiddleware är korrekt konfigurerad |
| **API-nyckelfel** | 401 Unauthorized-svar | Kontrollera din `LLM_API_KEY` miljövariabel |
| **Anslutningen nekas** | Nätverksfel i frontend | Kontrollera backend-URL:en och att FastAPI-servern körs |
| **Inget AI-svar** | Tomma svar eller felsvar | Kontrollera backend-loggarna efter problem med API-kvot eller autentisering |

**Vanliga felsökningssteg:**
- **Kontrollerar** webbläsarens utvecklarverktygskonsol efter JavaScript-fel
- **Verifierar** att fliken Nätverk visar lyckade API-begäranden och svar
- **Granskar** terminalutdata från backend efter Python-fel eller API-problem
- **Bekräftar** att miljövariablerna har lästs in korrekt och är tillgängliga

## 📈 Tidslinje över dina färdigheter inom utveckling av AI-applikationer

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

**🎓 Examensmilstolpe**: Du har byggt en komplett AI-driven applikation med samma tekniker och arkitekturmönster som driver moderna AI-assistenter. Dessa färdigheter förenar traditionell webbutveckling med banbrytande AI-integration.

**🔄 Nästa nivå**:
- Redo att utforska avancerade AI-ramverk (LangChain, LangGraph)
- Förberedd på att bygga multimodala AI-applikationer (text, bild, röst)
- Rustad för att implementera vektordatabaser och hämtningssystem
- Du har lagt grunden för maskininlärning och finjustering av AI-modeller

## GitHub Copilot Agent-utmaning 🚀

Använd agentläget för att genomföra följande utmaning:

**Beskrivning:** Förbättra chattassistenten genom att lägga till konversationshistorik och beständig lagring av meddelanden. Utmaningen hjälper dig att förstå hur tillstånd hanteras i chattapplikationer och hur datalagring kan införas för en bättre användarupplevelse.

**Prompt:** Ändra chattapplikationen så att den inkluderar konversationshistorik som finns kvar mellan sessioner. Lägg till funktionalitet för att spara chattmeddelanden i lokal lagring, visa konversationshistoriken när sidan läses in och inkludera en knapp för att ”Rensa historik”. Implementera även skrivindikatorer och tidsstämplar för meddelanden så att chatten känns mer realistisk.

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## Uppgift: bygg din personliga AI-assistent

Nu ska du skapa din egen AI-assistent. I stället för att bara kopiera handledningens kod får du här möjlighet att tillämpa begreppen och samtidigt bygga något som speglar dina egna intressen och användningsområden.

### Projektkrav

Vi börjar med att skapa en ren och organiserad projektstruktur:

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

### Centrala implementeringsuppgifter

**Backendutveckling:**
- **Ta** vår FastAPI-kod och gör den till din egen
- **Skapa** en unik AI-personlighet – kanske en hjälpsam matlagningsassistent, en kreativ skrivpartner eller en studiekompis?
- **Lägg till** robust felhantering så att appen inte går sönder när något går fel
- **Skriv** tydlig dokumentation för alla som vill förstå hur ditt API fungerar

**Frontendutveckling:**
- **Bygg** ett chattgränssnitt som känns intuitivt och välkomnande
- **Skriv** ren och modern JavaScript-kod som du gärna visar för andra utvecklare
- **Utforma** anpassad formgivning som speglar din AI:s personlighet – lekfull och färgstark? Ren och avskalad? Helt upp till dig!
- **Se till att** det fungerar utmärkt på både telefoner och datorer

**Krav på anpassning:**
- **Välj** ett unikt namn och en personlighet för din AI-assistent – kanske något som speglar dina intressen eller problemen du vill lösa
- **Anpassa** den visuella utformningen så att den passar assistentens stil
- **Skriv** ett engagerande välkomstmeddelande som får människor att vilja börja chatta
- **Testa** assistenten med olika slags frågor för att se hur den svarar

### Idéer för förbättringar (Valfritt)

Vill du ta projektet till nästa nivå? Här är några roliga idéer att utforska:

| Funktion | Beskrivning | Färdigheter du övar på |
|---------|-------------|------------------------|
| **Meddelandehistorik** | Kom ihåg konversationer även efter att sidan har uppdaterats | Arbeta med localStorage och JSON-hantering |
| **Skrivindikatorer** | Visa ”AI:n skriver...” medan du väntar på svar | CSS-animeringar, asynkron programmering |
| **Tidsstämplar för meddelanden** | Visa när varje meddelande skickades | Datum-/och tidsformatering, UX-design |
| **Exportera chatten** | Låt användare ladda ned sin konversation | Filhantering, dataexport |
| **Byta tema** | Växla mellan ljust och/mörkt läge | CSS-variabler, användarinställningar |
| **Röstinmatning** | Lägg till tal-till-text-funktionalitet | Webb-API:er, tillgänglighet |

### Testning och dokumentation

**Kvalitetssäkring:**
- **Testa** din applikation med olika typer av indata och specialfall
- **Verifiera** att den responsiva designen fungerar på olika skärmstorlekar
- **Kontrollera** tillgängligheten med tangentbordsnavigering och skärmläsare
- **Validera** HTML och CSS för att säkerställa att standarderna följs

**Dokumentationskrav:**
- **Skriv** en README.md som beskriver projektet och hur det körs
- **Inkludera** skärmbilder som visar chattgränssnittet i användning
- **Dokumentera** eventuella unika funktioner eller anpassningar du har lagt till
- **Ge** tydliga installationsanvisningar för andra utvecklare

### Inlämningsriktlinjer

**Projektleveranser:**
1. Komplett projektmapp med all källkod
2. README.md med projektbeskrivning och installationsanvisningar
3. Skärmbilder som visar din chattassistent i användning
4. Kort reflektion över vad du har lärt dig och vilka utmaningar du stött på

**Bedömningskriterier:**
- **Funktionalitet**: Fungerar chattassistenten som förväntat?
- **Kodkvalitet**: Är koden välorganiserad, kommenterad och lätt att underhålla?
- **Design**: Är gränssnittet tilltalande och användarvänligt?
- **Kreativitet**: Hur unik och personlig är din implementation?
- **Dokumentation**: Är installationsanvisningarna tydliga och fullständiga?

> 💡 **Framgångstips**: Börja med grundkraven och lägg sedan till förbättringar när allt fungerar. Fokusera på att skapa en välpolerad grundupplevelse innan du lägger till avancerade funktioner.

## Lösning

[Lösning](./solution/README.md)

## Bonusutmaningar

Redo att ta din AI-assistent till nästa nivå? Prova de här avancerade utmaningarna, som fördjupar din förståelse för AI-integration och webbutveckling.

### Anpassa personlighet

Den verkliga magin uppstår när du ger din AI-assistent en unik personlighet. Experimentera med olika systempromptar för att skapa specialiserade assistenter:

**Exempel på professionell assistent:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**Exempel på kreativ skrivhjälp:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**Exempel på teknisk mentor:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### Förbättringar av frontend

Förvandla chattgränssnittet med de här visuella och funktionella förbättringarna:

**Avancerade CSS-funktioner:**
- **Implementera** mjuka meddelandeanimationer och övergångar
- **Lägg till** anpassad design för chattbubblor med CSS-former och färgövertoningar
- **Skapa** en animation som visar att AI:n skriver när den ”tänker”
- **Utforma** emoji-reaktioner eller ett system för att betygsätta meddelanden

**JavaScript-förbättringar:**
- **Lägg till** kortkommandon (Ctrl+Enter för att skicka, Escape för att rensa inmatningen)
- **Implementera** sökning och filtrering av meddelanden
- **Skapa** en funktion för att exportera konversationer (ladda ned som text eller JSON)
- **Lägg till** automatisk sparning i localStorage för att förhindra att meddelanden går förlorade

### Avancerad AI-integration

**Flera AI-personligheter:**
- **Skapa** en rullgardinsmeny för att växla mellan olika AI-personligheter
- **Spara** användarens föredragna personlighet i localStorage
- **Implementera** kontextväxling som bevarar konversationens flöde

**Smarta svarsfunktioner:**
- **Lägg till** kontextmedvetenhet i konversationen (AI:n kommer ihåg tidigare meddelanden)
- **Implementera** smarta förslag utifrån konversationens ämne
- **Skapa** snabbsvarsknappar för vanliga frågor

> 🎯 **Lärandemål**: De här bonusutmaningarna hjälper dig att förstå avancerade mönster inom webbutveckling och AI-integrationstekniker som används i produktionsapplikationer.

## Sammanfattning och nästa steg

Grattis! Du har byggt en komplett AI-driven chattassistent från grunden. Projektet har gett dig praktisk erfarenhet av modern webbutvecklingsteknik och AI-integration – färdigheter som blir allt mer värdefulla i dagens teknikbransch.

### Det här har du åstadkommit

Under den här lektionen har du lärt dig flera viktiga tekniker och begrepp:

**Backendutveckling:**
- **Integrerat** med en leverantör av AI-modeller (Microsoft Foundry eller Ollama) för AI-funktionalitet
- **Byggt** ett RESTful API med FastAPI och korrekt felhantering
- **Implementerat** säker autentisering med miljövariabler
- **Konfigurerat** CORS för begäranden mellan frontend och backend med olika ursprung

**Frontendutveckling:**
- **Skapat** ett responsivt chattgränssnitt med semantisk HTML
- **Implementerat** modern JavaScript med async/await och en klassbaserad arkitektur
- **Utformat** ett engagerande användargränssnitt med CSS Grid, Flexbox och animationer
- **Lagt till** tillgänglighetsfunktioner och principer för responsiv design

**Fullstackintegration:**
- **Kopplat ihop** frontend och backend via HTTP API-anrop
- **Hanterat** användarinteraktioner i realtid och asynkront dataflöde
- **Implementerat** felhantering och återkoppling till användaren i hela applikationen
- **Testat** applikationens hela arbetsflöde, från användarens inmatning till AI-svaret

### Viktiga lärdomar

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

Det här projektet har introducerat dig till grunderna i att bygga AI-drivna applikationer, något som representerar framtiden för webbutveckling. Du förstår nu hur man integrerar AI-funktioner i traditionella webbapplikationer och skapar engagerande användarupplevelser som känns intelligenta och responsiva.

### Tillämpning i yrkeslivet

De färdigheter du har utvecklat under den här lektionen är direkt användbara i moderna utvecklaryrken:

- **Fullstackutveckling för webben** med moderna ramverk och API:er
- **AI-integration** i webbapplikationer och mobilappar
- **API-design och utveckling** för mikrotjänstarkitekturer
- **Utveckling av användargränssnitt** med fokus på tillgänglighet och responsiv design
- **DevOps-metoder** inklusive miljökonfiguration och driftsättning

### Fortsätt din resa inom AI-utveckling

**Nästa steg i lärandet:**
- **Utforska** mer avancerade AI-modeller och API:er (GPT-4, Claude, Gemini)
- **Lär dig** om prompttekniker för bättre AI-svar
- **Studera** principer för konversationsdesign och användarupplevelse i chattbotar
- **Undersök** AI-säkerhet, etik och ansvarsfull AI-utveckling
- **Bygg** mer avancerade applikationer med konversationsminne och kontextmedvetenhet

**Avancerade projektidéer:**
- Chattrum för flera användare med AI-moderering
- AI-drivna kundtjänstchattbotar
- Pedagogiska handledningsassistenter med individanpassat lärande
- Skrivassistenter för kreativt skrivande med olika AI-personligheter
- Assistenter för teknisk dokumentation åt utvecklare

## Kom igång med GitHub Codespaces

Vill du prova projektet i en molnbaserad utvecklingsmiljö? GitHub Codespaces erbjuder en komplett utvecklingsmiljö i webbläsaren, perfekt för att experimentera med AI-applikationer utan att behöva konfigurera något lokalt.

### Konfigurera utvecklingsmiljön

**Steg 1: Skapa från en mall**
- **Gå till** det [Web Dev For Beginners-repositoriet](https://github.com/microsoft/Web-Dev-For-Beginners)
- **Klicka på** ”Use this template” längst upp till höger (kontrollera att du är inloggad på GitHub)

![Gränssnittet för att skapa från en mall, med den gröna knappen ”Use this template”](../../../translated_images/sv/template.67ad477109d29a2b.webp)

**Steg 2: Starta Codespaces**
- **Öppna** det nyligen skapade repositoriet
- **Klicka på** den gröna knappen ”Code” och välj ”Codespaces”
- **Välj** ”Create codespace on main” för att starta utvecklingsmiljön

![Gränssnittet för att skapa ett Codespace med alternativ för att starta en molnbaserad utvecklingsmiljö](../../../translated_images/sv/codespace.bcecbdf5d2747d3d.webp)

**Steg 3: Konfigurera miljön**
När ditt Codespace har startat får du tillgång till:
- **Förinstallerade** Python, Node.js och alla nödvändiga utvecklingsverktyg
- **VS Code-gränssnitt** med tillägg för webbutveckling
- **Terminalåtkomst** för att köra backend- och frontendservrar
- **Portvidarebefordran** för att testa dina applikationer

**Steg 4: Lägg till inställningarna för AI-leverantören**
Codespaces tillhandahåller ingen AI-nyckel åt dig. Lägg till `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL` som [Codespaces-hemligheter](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) eller lägg dem i backendens `.env` fil. Om du använder Ollama måste det köras på samma plats som din backend, så Microsoft Foundry är oftast enklare i ett Codespace.

**Det här erbjuder Codespaces:**
- **Eliminerar** problem med lokal miljökonfiguration och inställningar
- **Tillhandahåller** en enhetlig utvecklingsmiljö på olika enheter
- **Innehåller** förkonfigurerade verktyg och tillägg för webbutveckling
- **Erbjuder** sömlös integrering med GitHub för versionshantering och samarbete

> 🚀 **Proffstips**: Codespaces passar perfekt för att lära sig om och skapa prototyper av AI-applikationer, eftersom det automatiskt hanterar all komplicerad miljökonfiguration. Då kan du fokusera på att bygga och lära dig i stället för att felsöka konfigurationen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->