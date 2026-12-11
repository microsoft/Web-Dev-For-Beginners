# MI-keretrendszer

Érezted már úgy, hogy túl nagy falat nulláról MI-alkalmazásokat építeni? Nem vagy egyedül! Az MI-keretrendszerek olyanok, mint egy svájci bicska az MI-fejlesztéshez: hatékony eszközök, amelyek időt és fejfájást spórolhatnak meg intelligens alkalmazások építésekor. Képzelj el egy MI-keretrendszert egy jól rendszerezett könyvtárként: előre elkészített komponenseket, szabványos API-kat és okos absztrakciókat kínál, így a megvalósítás részleteivel való bajlódás helyett a problémák megoldására összpontosíthatsz.

Ebben a leckében azt vizsgáljuk meg, hogyan alakíthatják az olyan keretrendszerek, mint a LangChain, az egykor összetett MI-integrációs feladatokat átlátható, olvasható kóddá. Megtanulod, hogyan kezelj gyakorlati kihívásokat, például a beszélgetések nyomon követését, az eszközhívás megvalósítását és a különböző MI-modellek kezelését egy egységes felületen keresztül.

A lecke végére tudni fogod, mikor érdemes nyers API-hívások helyett keretrendszert választani, hogyan használd hatékonyan az absztrakcióit, és hogyan építs valós használatra kész MI-alkalmazásokat. Nézzük meg, mire képesek az MI-keretrendszerek a projektjeidben.

## ⚡ Mit érhetsz el a következő 5 percben

**Gyors kezdési útvonal elfoglalt fejlesztőknek**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **1. perc**: Telepítsd a LangChaint: `pip install langchain langchain-openai`
- **2. perc**: Állítsd be `LLM_BASE_URL`, `LLM_API_KEY` és `LLM_MODEL` a modellszolgáltatónál (lásd: [Csatlakozás egy MI-modellhez](#connecting-to-an-ai-model)) és importáld a ChatOpenAI klienst
- **3. perc**: Hozz létre egy egyszerű beszélgetést rendszer- és felhasználói üzenetekkel
- **4. perc**: Adj hozzá egy egyszerű eszközt (például egy összeadó függvényt) és próbáld ki az MI-eszközhívást
- **5. perc**: Tapasztald meg a különbséget a nyers API-hívások és a keretrendszer absztrakciója között

**Gyors tesztkód**:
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

**Miért fontos ez?**: 5 perc alatt megtapasztalhatod, hogyan alakítják át az MI-keretrendszerek az összetett MI-integrációt egyszerű metódushívásokká. Ez az alapja az éles környezetben használt MI-alkalmazásoknak.

## Miért válassz keretrendszert?

Szóval készen állsz egy MI-alkalmazás építésére – remek! De van itt valami: többféle út közül választhatsz, és mindegyiknek megvannak az előnyei és hátrányai. Olyasmi ez, mint eldönteni, hogy gyalog, biciklivel vagy autóval jutsz el valahová – mindegyikkel célba érsz, de az élmény (és a ráfordított munka) teljesen más lesz.

Nézzük meg az MI projektekbe való integrálásának három fő módját:

| Megközelítés | Előnyök | Mire a legjobb? | Fontos szempontok |
|----------|------------|----------|--------------|
| **Közvetlen HTTP-kérések** | Teljes irányítás, nincsenek függőségek | Egyszerű lekérdezések, az alapok megtanulása | Több kód, kézi hibakezelés |
| **SDK-integráció** | Kevesebb sablonkód, modellspecifikus optimalizálás | Egyetlen modellt használó alkalmazások | Egyes szolgáltatókra korlátozódik |
| **MI-keretrendszerek** | Egységes API, beépített absztrakciók | Többmodelles alkalmazások, összetett munkafolyamatok | Tanulási görbe, a túlzott absztrakció veszélye |

### A keretrendszerek előnyei a gyakorlatban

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

**Miért fontosak a keretrendszerek?:**
- **Egységesítik** a különböző MI-szolgáltatókat egyetlen felületen
- **Automatikusan kezelik** a beszélgetések memóriáját
- **Készen használható eszközöket biztosítanak** az olyan gyakori feladatokhoz, mint a beágyazások létrehozása és a függvényhívás
- **Kezelik** a hibakezelést és az újrapróbálkozási logikát
- **Olvasható metódushívásokká alakítják** az összetett munkafolyamatokat

> 💡 **Hasznos tipp**: Akkor használj keretrendszert, ha különböző MI-modellek között váltasz, vagy összetett funkciókat, például ágenseket, memóriát vagy eszközhívást építesz. Az alapok tanulásához vagy egyszerű, célzott alkalmazásokhoz maradj a közvetlen API-knál.

**A lényeg**: Ahogy egy mesterember speciális eszközei és egy teljes műhely között választasz, itt is a feladathoz kell igazítani az eszközt. A keretrendszerek az összetett, sok funkciót kínáló alkalmazásoknál jeleskednek, míg a közvetlen API-k egyszerű feladatokra alkalmasak.

## 🗺️ Tanulási út az MI-keretrendszerek mesteri használatához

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

**A tanulási út célja**: A lecke végére elsajátítod az MI-keretrendszerekkel való fejlesztést, és képes leszel kifinomult, éles használatra kész MI-alkalmazásokat építeni, amelyek felveszik a versenyt a kereskedelmi MI-asszisztensekkel.

## Bevezetés

Ebben a leckében megtanuljuk, hogyan:

- használjunk egy elterjedt MI-keretrendszert.
- kezeljünk gyakori problémákat, például a csevegést, az eszközhasználatot, a memóriát és a kontextust.
- használjuk mindezt MI-alkalmazások építéséhez.

## 🧠 Az MI-keretrendszerekkel való fejlesztés ökoszisztémája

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

**Alapelv**: Az MI-keretrendszerek elrejtik a bonyolultságot, miközben hatékony absztrakciókat kínálnak a beszélgetések kezeléséhez, az eszközök integrálásához és a dokumentumfeldolgozáshoz, így a fejlesztők átlátható, könnyen karbantartható kóddal építhetnek kifinomult MI-alkalmazásokat.

## Az első MI-promptod

Kezdjük az alapokkal: hozzuk létre az első MI-alkalmazásodat, amely elküld egy kérdést, és választ kap rá. Ahogy Arkhimédész is a fürdőjében fedezte fel a kiszorítás elvét, néha a legegyszerűbb megfigyelések vezetnek a leghatalmasabb felismerésekhez – a keretrendszerek pedig mindenki számára elérhetővé teszik ezeket.

### Csatlakozás egy MI-modellhez

A LangChain `ChatOpenAI` osztálya bármely olyan szolgáltatással működik, amely támogatja az OpenAI API-t. Így te választhatod ki, hol fusson a modelled, majd három környezeti változóval megadhatod ezt a kódnak:

| Változó | Mit tartalmaz? |
|----------|---------------|
| `LLM_BASE_URL` | A modellszolgáltatás címe |
| `LLM_API_KEY` | A kulcs, amely igazolja, hogy használhatod a szolgáltatást |
| `LLM_MODEL` | A modell, amellyel beszélgetsz |

Használj Python 3.12-es vagy újabb verziót. Ha nincs előfizetésed, vagy nincs elég lemezterületed egy Ollama-modellhez, kezdd a [helyi visszhanggyakorlattal](./solution/README.md#practice-without-a-model). GPU vagy API-kulcs nélkül is kipróbálhatod a kéréseket és a beszélgetési előzményeket. Új válaszok generálásához, illetve ahhoz, hogy a modell válasszon egy eszközt, használd az alábbi szolgáltatók egyikét.

> ℹ️ Ez a lecke korábban a GitHub Modelst használta. [A GitHub 2026. július 30-án megszüntette a GitHub Modelst](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) és helyette a Microsoft Foundryt ajánlja.

**1. lehetőség: Microsoft Foundry (felhő).** Azure-előfizetésre van szükséged, és a modell használata díjköteles lehet, ezért ellenőrizd az általad üzembe helyezett modell árát és kvótáit.

1. Látogass el a [Microsoft Foundryra](https://ai.azure.com/) és hozz létre (vagy nyiss meg) egy projektet.
2. Nyisd meg a [modellkatalógust](https://ai.azure.com/catalog/models) és helyezz üzembe egy csevegőmodellt, például `gpt-5-mini`.
3. A projekt **Áttekintés** oldalán másold ki a **végpontot** és az **API-kulcsot**.
4. Állítsd be a változókat. Az URL-ben használd az erőforrás nevét, modellként pedig az üzembe helyezett modell nevét:

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**2. lehetőség: Ollama (ingyenes, a számítógépeden fut).** Nincs szükség fiókra vagy kulcsra, de a számításokat a számítógéped végzi, így erős GPU nélküli gépeken lassabban érkeznek a válaszok.

1. Telepítsd az [Ollamát](https://ollama.com/).
2. Tölts le egy eszközhívást támogató modellt: `ollama pull gemma4:e4b`
3. Állítsd be a változókat. Az Ollama figyelmen kívül hagyja a kulcsot, de a kliensnek akkor is szüksége van rá:

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

Windows PowerShellben használd ezt: `$env:LLM_MODEL="gemma4:e4b"` (és így tovább) helyett ezt: `export`. A GitHub Codespacesben titkos változóként is elmentheted őket: [Codespaces titkai](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) , így minden alkalommal be lesznek állítva.

Most, hogy beállítottad a változókat, már néhány sorral elindíthatod a csevegést:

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

**Nézzük meg, mi történik itt:**
- **Létrehoz** egy LangChain-klienst a `ChatOpenAI` osztály használatával – ez az MI-hez vezető kapud!
- **Beállítja** a kapcsolatot a modellszolgáltatóddal az API-kulcsod segítségével. A kulcsot környezeti változóból olvassa be, így soha nem kerül bele a kódba
- **Meghatározza** a használandó MI-modellt (`LLM_MODEL`, például `gpt-5-mini`) – gondolj rá úgy, mint az MI-asszisztensed kiválasztására
- **Elküldi** a kérdésedet a `invoke()` metódussal – itt történik a varázslat
- **Kinyeri** és megjeleníti a választ – és íme, máris MI-vel csevegsz!

> 🔧 **Beállítási megjegyzés**: Ha ezt látod: `KeyError: 'LLM_API_KEY'` (vagy egy másik `LLM_` nevet), akkor ez a változó nincs beállítva az általad használt terminálban. Állítsd be újra a [Csatlakozás egy MI-modellhez](#connecting-to-an-ai-model).

**részben leírtak szerint.:**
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

## Beszélgető MI építése

Az első példa bemutatja az alapokat, de csak egyetlen váltásból áll – felteszel egy kérdést, kapsz egy választ, és ennyi. A valódi alkalmazásokban azt szeretnéd, hogy az MI emlékezzen arra, amiről beszélgettetek, ahogy Watson és Holmes is idővel építették fel nyomozói beszélgetéseiket.

Itt válik különösen hasznossá a LangChain. Különböző üzenettípusokat kínál, amelyek segítenek rendszerezni a beszélgetéseket, és személyiséget adni az MI-nek. Olyan csevegési élményeket fogsz építeni, amelyek megőrzik a kontextust és a karaktert.

### Az üzenettípusok megértése

Gondolj ezekre az üzenettípusokra úgy, mint különböző „kalapokra”, amelyeket a beszélgetés résztvevői viselnek. A LangChain különböző üzenetosztályokat használ annak nyomon követésére, hogy ki mit mond:

| Üzenettípus | Cél | Példa a használatára |
|--------------|---------|------------------|
| `SystemMessage` | Meghatározza az MI személyiségét és viselkedését | „Te egy segítőkész programozási asszisztens vagy” |
| `HumanMessage` | A felhasználó bemenetét képviseli | „Magyarázd el, hogyan működnek a függvények” |
| `AIMessage` | Az MI válaszait tárolja | Korábbi MI-válaszok a beszélgetésben |

### Az első beszélgetés létrehozása

Hozzunk létre egy beszélgetést, amelyben az MI egy meghatározott szerepet ölt magára. Legyen Picard kapitány, aki diplomáciai bölcsességéről és vezetői képességeiről ismert:

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**A beszélgetés beállításának részletei:**
- **Meghatározza** az MI szerepét és személyiségét a következővel: `SystemMessage`
- **Megadja** a kezdeti felhasználói kérdést a következőn keresztül: `HumanMessage`
- **Létrehoz** egy többszöri üzenetváltásra alkalmas beszélgetésalapot

A példa teljes kódja így néz ki:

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

A következőhöz hasonló eredményt kell látnod:

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

A beszélgetés folytonosságának fenntartásához (a kontextus minden alkalommal történő visszaállítása helyett), folyamatosan hozzá kell fűznöd a válaszokat az üzenetlistához. Ahogy a szájhagyomány generációkon át őrizte meg a történeteket, ez a megközelítés is tartós memóriát épít:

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

Egészen jó, ugye? Kétszer hívjuk meg az LLM-et: először csak a kezdeti két üzenettel, aztán a teljes beszélgetési előzménnyel. Olyan, mintha az MI valóban követné a beszélgetésünket!

A kód futtatásakor egy ehhez hasonló második választ kapsz:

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

Talánként értelmezem ezt ;)

## Válaszok streamelése

Észrevetted már, hogy a ChatGPT valós időben „gépelni” látszik a válaszait? Ez a streamelés működés közben. Olyan, mint egy ügyes kalligráfus munkáját figyelni: ahelyett, hogy a szöveg egy pillanat alatt megjelenne, vonásról vonásra bontakozik ki. Ettől természetesebbnek érződik a kommunikáció, és azonnali visszajelzést ad.

### Streamelés megvalósítása a LangChainnel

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

**Miért nagyszerű a streamelés?:**
- **Megjeleníti** a tartalmat, miközben az létrejön – nincs több kínos várakozás!
- **Eléri** hogy a felhasználók úgy érezzék, történik valami
- **Gyorsabbnak** érződik, még akkor is, ha technikailag nem az
- **Lehetővé teszi** hogy a felhasználók már olvasni kezdjék a választ, miközben az MI még „gondolkodik”

> 💡 **Felhasználói élmény tipp**: A streamelés különösen hosszabb válaszoknál hasznos, például kódmagyarázatoknál, kreatív írásnál vagy részletes oktatóanyagoknál. A felhasználók örülni fognak, hogy láthatják a folyamatot, ahelyett, hogy egy üres képernyőt bámulnának!

### 🎯 Tanulási ellenőrzőpont: a keretrendszer-absztrakció előnyei

**Állj meg, és gondolkodj el**: Most tapasztaltad meg az MI-keretrendszerek absztrakcióinak erejét. Hasonlítsd össze az eddig tanultakat az előző leckék nyers API-hívásaival.

**Gyors önellenőrzés**:
- El tudod magyarázni, hogyan egyszerűsíti a LangChain a beszélgetések kezelését a manuális üzenetkövetéshez képest?
- Mi a különbség a `invoke()` és a `stream()` metódusok között, és mikor használnád őket?
- Hogyan javítja a kód rendszerezését a keretrendszer üzenettípusrendszere?

**Kapcsolat a valós világgal**: Az általad megismert absztrakciós mintákat (üzenettípusokat, streamelési felületeket, beszélgetési memóriát) minden jelentős MI-alkalmazás használja – a ChatGPT felületétől a GitHub Copilot kódsegítségéig. Ugyanazokat az architekturális mintákat sajátítod el, amelyeket a professzionális MI-fejlesztőcsapatok is használnak.

**Gondolkodtató kérdés**: Hogyan terveznél egy keretrendszer-absztrakciót, amely egyetlen felületen kezeli a különböző MI-modellszolgáltatókat, például az (OpenAI-t, az Anthropicot és a Google-t?) Gondold végig az előnyöket és a kompromisszumokat.

## Prompt-sablonok

A prompt-sablonok a klasszikus szónoklat retorikai szerkezeteihez hasonlítanak – gondolj arra, hogyan igazította Cicero a beszédstílusát a különböző közönségekhez, miközben megtartotta ugyanazt a meggyőző keretet. Újrafelhasználható promptokat hozhatsz létre velük, amelyekben az információ különböző részeit cserélheted ki anélkül, hogy mindent elölről kellene megírnod. Ha beállítottad a sablont, csak kitöltöd a változókat a szükséges értékekkel.

### Újrafelhasználható promptok létrehozása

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

**Miért fogod szeretni a sablonokat?:**
- **Egységesen tartják** a promptokat az egész alkalmazásodban
- **Nincs többé** kusza karakterlánc-összefűzés – csak egyszerű, letisztult változók
- **Az MI** kiszámíthatóan viselkedik, mert a szerkezet változatlan marad
- **A módosítások** gyorsan elvégezhetők – változtass a sablonon egyszer, és mindenhol frissül

## Strukturált kimenet

Frusztrált már valaha, amikor strukturálatlan szövegként érkező AI-válaszokat próbáltál feldolgozni? A strukturált kimenet olyan, mintha megtanítanád az AI-t arra a rendszerezett megközelítésre, amelyet Linné alkalmazott a biológiai osztályozás során: rendezett, kiszámítható és könnyen használható. Kérhetsz JSON-t, konkrét adatstruktúrákat vagy bármilyen más formátumot.

### Kimeneti sémák meghatározása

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

**Miért jelent áttörést a strukturált kimenet:**
- **Nem kell többé** találgatnod, milyen formátumot kapsz vissza – minden alkalommal következetes
- **Közvetlenül csatlakozik** az adatbázisaidhoz és API-jaidhoz, külön munka nélkül
- **Kiszűri** a furcsa AI-válaszokat, mielőtt azok tönkretennék az alkalmazásodat
- **Tisztábbá teszi** a kódodat, mert pontosan tudod, mivel dolgozol

## Eszközhívás

Most elérkeztünk az egyik leghatékonyabb funkcióhoz: az eszközökhöz. Így adhatsz az AI-nak a beszélgetésen túlmutató, gyakorlati képességeket. Ahogy a középkori céhek speciális eszközöket fejlesztettek az egyes mesterségekhez, úgy az AI-t is felszerelheted célzott eszközökkel. Leírod, milyen eszközök állnak rendelkezésre, és ha valaki olyasmit kér, amire valamelyik alkalmas, az AI cselekedhet.

### Python használata

Adjunk hozzá néhány eszközt az alábbiak szerint:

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

Mi történik itt? Egy `add` nevű eszköz tervrajzát készítjük el. Az `TypedDict` osztályból való örökléssel és ezeknek a divatos `Annotated` típusoknak a használatával az `a` és az `b` esetében világos képet adunk az LLM-nek arról, mit csinál ez az eszköz, és mire van szüksége. Az `functions` szótár olyan, mint az eszköztárunk: pontosan megadja a kódunknak, mit tegyen, amikor az AI úgy dönt, hogy egy adott eszközt használ.

Nézzük meg, hogyan hívjuk meg legközelebb az LLM-et ezzel az eszközzel:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

Itt meghívjuk az `bind_tools` elemet a `tools` tömbünkkel, így az LLM `llm_with_tools` már ismeri ezt az eszközt.

Az új LLM használatához a következő kódot írhatjuk be:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Most, hogy meghívjuk az `invoke` elemet ezen az új, eszközökkel rendelkező LLM-en, előfordulhat, hogy az `tool_calls` tulajdonság fel van töltve. Ha igen, minden azonosított eszköznek van egy `name` és egy `args` tulajdonsága, amelyek megadják, melyik eszközt kell meghívni és milyen argumentumokkal. A teljes kód így néz ki:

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

A kód futtatásakor az alábbihoz hasonló kimenetet kell látnod:

```text
TOOL CALL:  15
CONTENT: 
```

Az AI megvizsgálta a „What is 3 + 12” kérdést, és felismerte, hogy ezt az `add` eszközzel kell megoldani. Ahogy egy tapasztalt könyvtáros tudja, melyik forrásműhöz kell nyúlnia a feltett kérdés alapján, úgy jutott erre a következtetésre az eszköz neve, leírása és mezőspecifikációi alapján. A 15-ös eredmény abból származik, hogy az `functions` szótár végrehajtja az eszközt:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### Egy érdekesebb eszköz, amely webes API-t hív meg

A számok összeadása bemutatja az alapelvet, de a valódi eszközök jellemzően összetettebb műveleteket hajtanak végre, például webes API-kat hívnak meg. Bővítsük ki a példánkat úgy, hogy az AI tartalmat kérjen le az internetről – ahogy egykor a távírókezelők távoli helyszíneket kapcsoltak össze:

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

Ha most futtatod ezt a kódot, valami ilyesmit tartalmazó választ kapsz:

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

Íme a teljes kód:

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

## Beágyazások és dokumentumfeldolgozás

A beágyazások a modern AI egyik legelegánsabb megoldását jelentik. Képzeld el, hogy bármilyen szöveget numerikus koordinátákká alakíthatsz, amelyek megragadják a jelentését. Pontosan ezt teszik a beágyazások: a szöveget többdimenziós tér pontjaivá alakítják, ahol a hasonló fogalmak csoportosulnak. Olyan ez, mintha lenne egy koordinátarendszered az eszmékhez, emlékeztetve arra, ahogyan Mengyelejev az atomtulajdonságok alapján rendezte a periódusos rendszert.

### Beágyazások létrehozása és használata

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

### Dokumentumbetöltők különböző formátumokhoz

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

**Mire használhatod a beágyazásokat:**
- **Olyan keresést építhetsz**, amely valóban megérti, mire gondolsz, nem csupán kulcsszavakra illeszt
- **Olyan AI-t hozhatsz létre**, amely képes válaszolni a dokumentumaiddal kapcsolatos kérdésekre
- **Olyan ajánlórendszereket készíthetsz**, amelyek valóban releváns tartalmat javasolnak
- **Automatikusan** rendszerezheted és kategorizálhatod a tartalmaidat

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

## Teljes AI-alkalmazás létrehozása

Most mindazt, amit megtanultál, egy átfogó alkalmazásba integráljuk: egy kódolási asszisztensbe, amely képes válaszolni a kérdésekre, eszközöket használni és megőrizni a beszélgetések emlékezetét. Ahogy a nyomdagép a meglévő technológiákat (mozgatható betűket, tintát, papírt és nyomást) valami átalakító erejűvé egyesítette, úgy mi is egyesítjük az AI-összetevőinket valami gyakorlati és hasznos megoldássá.

### Teljes alkalmazáspélda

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

**Az alkalmazás felépítése:**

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

**A megvalósított főbb funkciók:**
- **Emlékszik** a teljes beszélgetésedre, így megőrzi a kontextus folytonosságát
- **Műveleteket hajt végre** eszközhívással, nem csupán beszélget
- **Kiszámítható** interakciós mintákat követ
- **Automatikusan kezeli** a hibákat és az összetett munkafolyamatokat

### 🎯 Pedagógiai ellenőrzőpont: Éles AI-architektúra

**Az architektúra megértése**: Egy teljes AI-alkalmazást építettél, amely egyesíti a beszélgetéskezelést, az eszközhívást és a strukturált munkafolyamatokat. Ez az éles alkalmazások fejlesztésének szintjét képviseli.

**Elsajátított főbb fogalmak**:
- **Osztályalapú architektúra**: Rendezett, karbantartható AI-alkalmazásstruktúra
- **Eszközintegráció**: Egyedi funkciók a beszélgetésen túl
- **Memóriakezelés**: Fennmaradó beszélgetési kontextus
- **Hibakezelés**: Megbízható alkalmazásműködés

**Kapcsolódás az iparághoz**: Az általad megvalósított architektúraminták (beszélgetési osztályok, eszközrendszerek, memóriakezelés) ugyanazok, amelyeket olyan vállalati AI-alkalmazások használnak, mint a Slack AI-asszisztense, a GitHub Copilot és a Microsoft Copilot. Professzionális szintű architekturális gondolkodással építkezel.

**Gondolatébresztő kérdés**: Hogyan bővítenéd ezt az alkalmazást több felhasználó, tartós adattárolás vagy külső adatbázisokkal való integráció kezelésére? Gondold át a skálázhatósággal és az állapotkezeléssel kapcsolatos kihívásokat.

## Feladat: Készíts saját, AI-alapú tanulási asszisztenst

**Cél**: Készíts egy AI-alkalmazást, amely magyarázatokkal, kódpéldákkal és interaktív kvízekkel segíti a diákokat a programozási fogalmak elsajátításában.

### Követelmények

**Alapvető funkciók (kötelező):**
1. **Beszélgetési felület**: Valósíts meg olyan csevegőrendszert, amely több kérdés során is megőrzi a kontextust
2. **Oktatási eszközök**: Hozz létre legalább két, a tanulást segítő eszközt:
   - Kódmagyarázó eszköz
   - Fogalmi kvízgenerátor
3. **Személyre szabott tanulás**: Rendszerüzenetekkel igazítsd a válaszokat a különböző tudásszintekhez
4. **Válaszformázás**: Valósíts meg strukturált kimenetet a kvízkérdésekhez

### Megvalósítási lépések

**1. lépés: A környezet beállítása**
```bash
pip install langchain langchain-openai
```

Ezután állítsd be az `LLM_BASE_URL`, `LLM_API_KEY` és `LLM_MODEL` értékeket az [AI-modellhez való csatlakozás](#connecting-to-an-ai-model) című részben leírtak szerint.

**2. lépés: Alapvető csevegési funkciók**
- Hozz létre egy `StudyAssistant` osztályt
- Valósítsd meg a beszélgetési memória kezelését
- Adj hozzá személyiségbeállításokat az oktatási támogatáshoz

**3. lépés: Oktatási eszközök hozzáadása**
- **Kódmagyarázó**: Érthető részekre bontja a kódot
- **Kvízgenerátor**: Kérdéseket készít a programozási fogalmakról
- **Haladáskövető**: Nyomon követi a már feldolgozott témákat

**4. lépés: Továbbfejlesztett funkciók (nem kötelező)**
- Valósíts meg folyamatos válaszközvetítést a jobb felhasználói élmény érdekében
- Adj hozzá dokumentumbetöltést a tananyagok felhasználásához
- Hozz létre beágyazásokat a hasonlóságon alapuló tartalomkereséshez

### Értékelési szempontok

| Funkció | Kiváló (4) | Jó (3) | Megfelelő (2) | Fejlesztendő (1) |
|---------|---------------|----------|------------------|----------------|
| **Beszélgetés menete** | Természetes, kontextust figyelembe vevő válaszok | Jó kontextusmegőrzés | Alapvető beszélgetés | Nincs memória az üzenetváltások között |
| **Eszközintegráció** | Több hasznos, zökkenőmentesen működő eszköz | Legalább 2 helyesen megvalósított eszköz | 1–2 alapvető eszköz | Az eszközök nem működnek |
| **Kódminőség** | Tiszta, jól dokumentált, hibakezeléssel ellátott | Jó struktúra, némi dokumentáció | Az alapvető funkciók működnek | Gyenge struktúra, nincs hibakezelés |
| **Oktatási érték** | Valóban segíti a tanulást, alkalmazkodik a felhasználóhoz | Jó tanulási támogatás | Alapvető magyarázatok | Korlátozott oktatási érték |

### Példakód-struktúra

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

**Bónuszfeladatok:**
- Adj hozzá hangbemeneti és -kimeneti képességeket
- Valósíts meg webes felületet Streamlit vagy Flask használatával
- Hozz létre tudásbázist a tananyagokból beágyazások segítségével
- Adj hozzá haladáskövetést és személyre szabott tanulási útvonalakat

## 📈 Az AI-keretrendszerek fejlesztésében elért jártasságod mérföldkövei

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

**🎓 A képzés teljesítésének mérföldköve**: Sikeresen elsajátítottad az AI-keretrendszerek fejlesztését azokkal az eszközökkel és mintákkal, amelyek a modern AI-alkalmazásokat működtetik. Ezek a készségek az AI-alkalmazásfejlesztés élvonalát képviselik, és felkészítenek vállalati szintű intelligens rendszerek építésére.

**🔄 Következő szintű képességek**:
- Készen állsz a fejlett AI-architektúrák (ügynökök, többügynökös rendszerek) felfedezésére
- Felkészültél vektoradatbázisokkal működő RAG-rendszerek építésére
- Felkészültél multimodális AI-alkalmazások létrehozására
- Megalapoztad az AI-alkalmazások skálázását és optimalizálását

## Összefoglalás

🎉 Mostanra elsajátítottad az AI-keretrendszerek fejlesztésének alapjait, és megtanultál kifinomult AI-alkalmazásokat építeni a LangChain használatával. Egy átfogó tanoncképzés teljesítéséhez hasonlóan jelentős készségtárra tettél szert. Tekintsük át, mit értél el.

### Amit megtanultál

**A keretrendszerek alapfogalmai:**
- **A keretrendszerek előnyei**: Annak megértése, mikor érdemes a keretrendszereket választani a közvetlen API-hívások helyett
- **A LangChain alapjai**: Az AI-modellekhez való kapcsolódás beállítása és konfigurálása
- **Üzenettípusok**: Az `SystemMessage`, `HumanMessage` és `AIMessage` használata strukturált beszélgetésekhez

**Speciális funkciók:**
- **Eszközhívás**: Egyedi eszközök létrehozása és integrálása az AI képességeinek bővítéséhez
- **Beszélgetési memória**: A kontextus megőrzése a beszélgetés több fordulóján keresztül
- **Folyamatos válaszközvetítés**: Valós idejű válaszkézbesítés megvalósítása
- **Prompt-sablonok**: Újrafelhasználható, dinamikus promptok készítése
- **Strukturált kimenet**: Következetes, feldolgozható AI-válaszok biztosítása
- **Beágyazások**: Szemantikus keresési és dokumentumfeldolgozási képességek létrehozása

**Gyakorlati alkalmazások:**
- **Teljes alkalmazások építése**: Több funkció egyesítése éles használatra kész alkalmazásokká
- **Hibakezelés**: Robusztus hibakezelés és -ellenőrzés megvalósítása
- **Eszközintegráció**: Egyedi eszközök létrehozása az AI képességeinek bővítésére

### Fő tanulságok

> 🎯 **Ne feledd**: Az olyan AI-keretrendszerek, mint a LangChain, lényegében a bonyolultságot elrejtő, funkciókkal teli legjobb barátaid. Tökéletesek, ha beszélgetési memóriára vagy eszközhívásra van szükséged, illetve ha több AI-modellel szeretnél dolgozni anélkül, hogy beleőrülnél.

**Döntési keretrendszer az AI-integrációhoz:**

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

### Hogyan tovább?

**Kezdj el építeni még ma:**
- Használd fel ezeket az ismereteket, és építs valamit, ami TÉGED lelkesít!
- Kísérletezz különböző AI-modellekkel a LangChain segítségével – olyan ez, mintha egy egész játszótered lenne AI-modellekből
- Hozz létre eszközöket, amelyek megoldják a munkád vagy a projektjeid során felmerülő valódi problémákat

**Készen állsz a következő szintre?**
- **AI-ügynökök**: Építs olyan AI-rendszereket, amelyek önállóan képesek összetett feladatokat megtervezni és végrehajtani
- **RAG (visszakereséssel kiegészített generálás)**: Egyesítsd az AI-t a saját tudásbázisaiddal, hogy szuperképességű alkalmazásokat hozz létre
- **Multimodális AI**: Dolgozz együtt szöveggel, képekkel és hanggal – a lehetőségek végtelenek!
- **Éles üzembe állítás**: Tanuld meg skálázni az AI-alkalmazásaidat, és valós környezetben figyelni őket

**Csatlakozz a közösséghez:**
- A LangChain közössége nagyszerű hely arra, hogy naprakész maradj és megismerd a bevált módszereket
- A Microsoft Foundry modellkatalógusa hozzáférést biztosít a legmodernebb AI-modellekhez, az Ollamával pedig ingyen kísérletezhetsz helyben
- Gyakorolj tovább különböző felhasználási esetekkel – minden projekt tanít majd valami újat

Most már rendelkezel azzal a tudással, amellyel intelligens, társalgásra képes alkalmazásokat építhetsz, amelyek valódi problémák megoldásában segítenek az embereknek. Ahogy a reneszánsz mesterek a művészi látásmódot a technikai tudással ötvözték, úgy egyesítheted most az AI képességeit a gyakorlati alkalmazásokkal. A kérdés az, mit fogsz alkotni? 🚀

## GitHub Copilot Agent-kihívás 🚀

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Készíts egy fejlett, AI-alapú kódellenőrző asszisztenst, amely több LangChain-funkciót – köztük az eszközhívást, a strukturált kimenetet és a beszélgetési memóriát – egyesít, hogy átfogó visszajelzést adjon a beküldött kódokról.

**Prompt:** Hozz létre egy CodeReviewAssistant osztályt, amely megvalósítja a következőket:
1. Egy eszközt a kód összetettségének elemzésére és fejlesztési javaslatok megfogalmazására
2. Egy eszközt, amely ellenőrzi, hogy a kód megfelel-e a bevált gyakorlatoknak
3. Strukturált kimenetet Pydantic-modellekkel az egységes ellenőrzési formátumhoz
4. Beszélgetési memóriát az ellenőrzési munkamenetek nyomon követéséhez
5. Egy fő csevegőfelületet, amely képes kezelni a beküldött kódokat, és részletes, végrehajtható visszajelzést ad

Az asszisztensnek több programozási nyelven kell tudnia kódot ellenőrizni, meg kell őriznie a kontextust egy munkameneten belül több beküldött kód esetén, valamint összesített pontszámokat és részletes fejlesztési javaslatokat is kell adnia.

Tudj meg többet az [agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->