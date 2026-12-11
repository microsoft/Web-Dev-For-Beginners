# Csevegőasszisztens készítése mesterséges intelligenciával

Emlékszel, amikor a Star Trek legénysége kötetlenül beszélgetett a hajó számítógépével, összetett kérdéseket tett fel neki, és átgondolt válaszokat kapott? Ami az 1960-as években puszta tudományos fantasztikumnak tűnt, azt ma már az általad ismert webes technológiákkal is megépítheted.

Ebben a leckében HTML, CSS, JavaScript és némi backendintegráció segítségével MI-csevegőasszisztenst készítünk. Megtudhatod, hogyan kapcsolhatod össze a már tanult készségeidet olyan hatékony MI-szolgáltatásokkal, amelyek megértik a kontextust és értelmes válaszokat generálnak.

Gondolj az MI-re úgy, mintha egy hatalmas könyvtárhoz férnél hozzá, amely nemcsak információt keres, hanem azokat a kérdéseidhez szabott, összefüggő válaszokká is összefoglalja. Több ezer oldal átböngészése helyett közvetlen, kontextusba illő válaszokat kapsz.

Az integráció az ismert webes technológiák együttműködésével valósul meg. A HTML létrehozza a csevegőfelületet, a CSS gondoskodik a megjelenésről, a JavaScript kezeli a felhasználói interakciókat, egy backend API pedig mindezt összekapcsolja az MI-szolgáltatásokkal. Ez hasonlít ahhoz, ahogy egy zenekar különböző szekciói együtt szólaltatnak meg egy szimfóniát.

Lényegében hidat építünk a természetes emberi kommunikáció és a gépi feldolgozás között. Megismered az MI-szolgáltatások integrálásának technikai megvalósítását és azokat a tervezési mintákat is, amelyek intuitívvá teszik az interakciót.

A lecke végére az MI-integráció már kevésbé tűnik majd titokzatos folyamatnak, és inkább egy újabb használható API-nak. Megérted a ChatGPT-hez és Claude-hoz hasonló alkalmazások alapjául szolgáló mintákat, ugyanazokat a webfejlesztési alapelveket használva, amelyeket eddig is tanultál.

## ⚡ Mit tehetsz a következő 5 percben?

**Gyors kezdés elfoglalt fejlesztőknek**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **1. perc**: Válassz modellszolgáltatót: telepíts egy modellt itt: [Microsoft Foundry](https://ai.azure.com/) vagy telepítsd ezt: [Ollama](https://ollama.com/) (lásd: [MI-modellszolgáltató kiválasztása](#choosing-an-ai-model-provider))
- **2. perc**: Állítsd be a `LLM_BASE_URL`, `LLM_API_KEY` és `LLM_MODEL` környezeti változókat az adott szolgáltatóhoz (`export LLM_MODEL="gpt-5-mini"` macOS-en/Linuxon, `$env:LLM_MODEL="gpt-5-mini"` PowerShellben)
- **3. perc**: Mentsd az alábbi kódot ezen a néven: `test.py`
- **4. perc**: Futtasd: `python test.py`
- **5. perc**: Figyeld meg, ahogy a saját kódodból megszületik az első MI-válasz

**Gyors tesztkód**:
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

**Miért fontos ez?**: Öt perc alatt megtapasztalhatod a programozott MI-interakció varázsát. Ez az alapvető építőelem működtet minden általad használt MI-alkalmazást.

Így fog kinézni az elkészült projekted:

![Csevegőalkalmazás felülete a felhasználó és az MI-asszisztens beszélgetésével](../../../translated_images/hu/screenshot.0a1ee0d123df681b.webp)

## 🗺️ Tanulási utad az MI-alkalmazások fejlesztésében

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

**Az utazásod célja**: A lecke végére egy teljes, MI-alapú alkalmazást építesz ugyanazokkal a technológiákkal és mintákkal, amelyek a modern MI-asszisztensek, például a ChatGPT, a Claude és a Google Bard alapjául szolgálnak.

## Az MI megértése: a rejtélytől a magabiztos használatig

Mielőtt belevágnánk a kódolásba, értsük meg, mivel dolgozunk. Ha használtál már API-kat, ismered az alapmintát: kérést küldesz, majd választ kapsz. 

Az MI API-k hasonlóan működnek, de ahelyett, hogy előre tárolt adatokat kérnének le egy adatbázisból, hatalmas mennyiségű szövegből megtanult minták alapján új válaszokat generálnak. Gondolj a könyvtári katalógus és egy tájékozott könyvtáros közötti különbségre, aki több forrásból is képes összefoglalni az információkat.

### Mi is valójában a „generatív MI”?

Gondold végig, hogyan tette lehetővé a rosette-i kő a tudósok számára az egyiptomi hieroglifák megértését az ismert és ismeretlen nyelvek közötti minták felismerésével. Az MI-modellek hasonlóan működnek: hatalmas mennyiségű szövegben keresnek mintákat, hogy megértsék a nyelv működését, majd ezek alapján megfelelő válaszokat generálnak az új kérdésekre.

**Nézzük meg ezt egy egyszerű összehasonlítással:**
- **Hagyományos adatbázis**: Olyan, mintha a születési anyakönyvi kivonatodat kérnéd ki: mindig pontosan ugyanazt a dokumentumot kapod
- **Keresőmotor**: Olyan, mintha megkérnél egy könyvtárost, hogy keressen macskákról szóló könyveket: megmutatja, mi érhető el
- **Generatív MI**: Olyan, mintha egy tájékozott barátodat kérdeznéd a macskákról: saját szavaival mesél érdekes dolgokat, ahhoz igazodva, amire kíváncsi vagy

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### Hogyan tanulnak az MI-modellek? (Az egyszerű változat)

Az MI-modellek könyvekből, cikkekből és beszélgetésekből származó szövegeket tartalmazó, hatalmas adathalmazokból tanulnak. Ennek során mintákat ismernek fel többek között az alábbiakban:
- Hogyan épülnek fel a gondolatok az írásbeli kommunikációban
- Mely szavak fordulnak elő gyakran együtt
- Hogyan zajlanak általában a beszélgetések
- A formális és informális kommunikáció közötti kontextuális különbségek

**Ez hasonlít ahhoz, ahogy a régészek megfejtik az ősi nyelveket**: példák ezreit elemzik, hogy megértsék a nyelvtant, a szókincset és a kulturális kontextust, végül pedig a megtanult minták segítségével új szövegeket is képesek értelmezni.

### MI-modellszolgáltató kiválasztása

Elég praktikus okból használunk kész MI-modellt: így hatékony MI-hez férünk hozzá anélkül, hogy saját MI-infrastruktúrát kellene kiépítenünk (hidd el, ebbe most nem akarsz belevágni!). Olyan ez, mintha időjárási API-t használnál ahelyett, hogy mindenfelé meteorológiai állomásokat telepítve magad próbálnád előre jelezni az időjárást.

Ez lényegében „MI szolgáltatásként”. A kódunk az OpenAI Python-könyvtárat használja, amely bármely OpenAI-kompatibilis API-t kínáló szolgáltatóval működik, így a kód helyett három beállítás módosításával válthatsz szolgáltatót.

> ℹ️ Ez a lecke korábban a GitHub Models szolgáltatást használta. [A GitHub 2026. július 30-án megszüntette a GitHub Models szolgáltatást](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) és helyette a Microsoft Foundry használatát javasolja.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

Ha fiók vagy modell letöltése nélkül szeretnéd gyakorolni az üzenetküldést, használd a [helyi visszhanggyakorlatot](../10-ai-framework-project/solution/README.md#practice-without-a-model). Ez válaszgenerálás helyett megismétli az üzenetedet. Generált válaszokhoz válassz az alábbi szolgáltatók közül:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **Hol fut a modell?** | A felhőben | A saját számítógépeden |
| **Amire szükséged van** | Azure-előfizetés (a modell használata díjköteles lehet, ezért ellenőrizd az árakat és a kvótákat) | Számítógép elegendő lemezterülettel és memóriával egy modell futtatásához |
| **Mire a legjobb?** | Gyors válaszokhoz és a legújabb modellekhez | Ingyenes, offline kísérletezéshez |

#### 1. lehetőség: Microsoft Foundry

1. Lépj a [Microsoft Foundry](https://ai.azure.com/) felületére, és hozz létre (vagy nyiss meg) egy projektet.
2. Nyisd meg a [modellkatalógust](https://ai.azure.com/catalog/models) és telepíts egy csevegőmodellt, például: `gpt-5-mini`.
3. A projekt **Overview** oldalán másold ki a **végpontot** és az **API-kulcsot**.
4. Használd ezeket a beállításokat (ezeket egy `.env` fájlba fogod írni [a lecke későbbi részében](#setting-up-your-environment-file)). Az URL-ben az erőforrásod nevét, modellként pedig a telepítésed nevét használd:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### 2. lehetőség: Ollama (ingyenes, helyben fut)

1. Telepítsd ezt: [Ollama](https://ollama.com/).
2. Tölts le egy modellt: `ollama pull gemma4:e4b`
3. Használd ezeket a beállításokat. Az Ollama figyelmen kívül hagyja a kulcsot, de az OpenAI könyvtárnak továbbra is szüksége van rá:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 Az MI-alkalmazásfejlesztés ökoszisztémája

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

**Alapelv**: Az MI-alkalmazásfejlesztés a hagyományos webfejlesztési készségeket az MI-szolgáltatások integrálásával ötvözi, így intelligens, a felhasználók számára természetes és gyorsan reagáló alkalmazások jönnek létre.

**Próbáld ki a modelledet, mielőtt kódot írsz.** Bármelyik szolgáltatót választottad, érdemes először kísérletezni:
- **Teszteld** az ötleteidet és promptjaidat, mielőtt bármilyen kódot írnál
- **Hasonlítsd össze,** hogyan válaszolnak a különböző modellek ugyanarra a kérdésre
- **Módosítsd** az olyan beállításokat, mint a kreativitás szintje és a válasz hossza, hogy lásd, miként befolyásolják a kimenetet

A Microsoft Foundryban nyisd meg a telepítésedet a portál playground felületén. Az Ollama esetén futtasd ezt: `ollama run gemma4:e4b` így a terminálban beszélgethetsz a modellel.

## A Python-backend integrációjának beállítása

Most valósítsuk meg az MI-integrációt Python segítségével. Egyszerű szintaxisa és hatékony könyvtárai miatt a Python kiválóan alkalmas MI-alkalmazásokhoz. Egy rövid, a modelledet meghívó szkripttel kezdünk, majd azt újrafelhasználható, éles használatra kész függvénnyé alakítjuk.

### Az alapmegvalósítás megértése

Íme a kezdő szkript. Ne aggódj, ha elsőre soknak tűnik: lépésről lépésre végigmegyünk rajta.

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

**Ez történik a kódban:**
- **Importáljuk** a szükséges eszközöket: `os` a környezeti változók olvasásához és `OpenAI` az MI-vel való kommunikációhoz
- **Beállítjuk,** hogy az OpenAI-kliens a választott szolgáltatódra mutasson (`LLM_BASE_URL`) ne közvetlenül az OpenAI-ra
- **Hitelesítjük magunkat** a szolgáltatód API-kulcsával (a biztonságos kezeléséről hamarosan bővebben!)
- **Felépítjük** a beszélgetést különböző „szerepekkel” – gondolj rá úgy, mintha egy színdarab jelenetét készítenéd elő
- **Elküldjük** a kérésünket az itt megadott modellnek: `LLM_MODEL`
- **Kinyerjük** a tényleges válaszszöveget a visszakapott adatokból

### Az üzenetszerepek megértése: az MI-beszélgetés keretrendszere

Az MI-beszélgetések meghatározott szerkezetet használnak, különböző célokat szolgáló „szerepekkel”:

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

**Gondolj rá úgy, mint egy színdarab rendezésére:**
- **Rendszerszerep**: Mint a színpadi utasítások egy színésznek: megmondja az MI-nek, hogyan viselkedjen, milyen személyisége legyen, és hogyan válaszoljon
- **Felhasználói szerep**: Az alkalmazásodat használó személy tényleges kérdése vagy üzenete
- **Asszisztensszerep**: Az MI válasza (ezt nem te küldöd, de megjelenik a beszélgetési előzményekben)

**Példa a való életből**: Képzeld el, hogy egy buliban bemutatod egy barátodat valakinek:
- **Rendszerüzenet**: "Ő a barátom, Sarah, orvos, és remekül elmagyarázza az orvosi fogalmakat egyszerűen”
- **Felhasználói üzenet**: "El tudod magyarázni, hogyan működnek a védőoltások?”
- **Az asszisztens válasza**: Sarah barátságos orvosként válaszol, nem ügyvédként vagy szakácsként

### Az MI-paraméterek megértése: a válaszadás finomhangolása

Az MI API-hívások numerikus paraméterei szabályozzák, hogyan generál válaszokat a modell. Ezekkel a beállításokkal az adott felhasználási célhoz igazíthatod az MI viselkedését:

> ⚠️ **Nem minden modell fogadja el ezeket a beállításokat.** Az olyan következtető modellek, mint a `gpt-5-mini` elutasítják a `temperature`, `top_p` és `max_tokens`paramétereket. Ha kísérletezni szeretnél velük, használj olyan modellt, amely támogatja őket, például egy Ollama-modellt vagy a `Llama-3.3-70B-Instruct` modellt a Foundry modellkatalógusából. Ezért a kész `call_llm` függvény csak az általad megadott beállításokat küldi el.

#### Temperature (0.0 és 2.0 között): A kreativitás szabályozója

**Mire szolgál?**: Szabályozza, mennyire legyenek kreatívak vagy kiszámíthatók az MI válaszai.

**Gondolj rá úgy, mint egy jazz-zenész improvizációjának mértékére:**
- **Temperature = 0.1**: Minden alkalommal pontosan ugyanazt a dallamot játssza (nagyon kiszámítható)
- **Temperature = 0.7**: Ízléses változatokat ad hozzá, miközben a dallam felismerhető marad (kiegyensúlyozott kreativitás)
- **Temperature = 1.5**: Teljesen kísérletező jazz váratlan fordulatokkal (nagyon kiszámíthatatlan)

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

#### Max Tokens (1 és 4096+ között): A válasz hosszának szabályozója

**Mire szolgál?**: Korlátozza, milyen hosszú lehet az MI válasza.

**Gondolj a tokenekre úgy, mint amelyek nagyjából a szavaknak felelnek meg** (angolul körülbelül 1 token = 0,75 szó):
- **max_tokens=50**: Rövid és tömör (mint egy szöveges üzenet)
- **max_tokens=500**: Egy-két tartalmas bekezdés
- **max_tokens=2000**: Részletes magyarázat példákkal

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

#### Top_p (0.0 és 1.0 között): A fókusz paramétere

**Mire szolgál?**: Szabályozza, mennyire összpontosítson az MI a legvalószínűbb válaszokra.

**Képzeld el, hogy az MI hatalmas szókinccsel rendelkezik, amelyben a szavak valószínűség szerint vannak rangsorolva:**
- **top_p=0.1**: Csak a legvalószínűbb szavak felső 10%-át veszi figyelembe (nagyon fókuszált)
- **top_p=0.9**: A lehetséges szavak 90%-át veszi figyelembe (kreatívabb)
- **top_p=1.0**: Mindent figyelembe vesz (maximális változatosság)

**Például**: Ha azt kérdezed: „Az ég általában...”
- **Alacsony top_p**: Szinte biztosan azt mondja: „kék”
- **Magas top_p**: Mondhatja azt, hogy „kék”, „felhős”, „hatalmas”, „változékony”, „gyönyörű” stb.

### Minden együtt: paraméterkombinációk különböző felhasználási célokra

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

**Miért fontosak ezek a paraméterek?**: A különböző alkalmazásokhoz különböző típusú válaszok kellenek. Egy ügyfélszolgálati botnak következetesnek és tényszerűnek kell lennie (alacsony temperature), míg egy kreatív írói asszisztensnek fantáziadúsnak és változatosnak (magas temperature). Ezeknek a paramétereknek a megértésével irányíthatod az MI személyiségét és válaszadási stílusát.

> 🔐 **Biztonsági megjegyzés**: Soha ne írd be közvetlenül az API-kulcsokat a forráskódba! Az érzékeny hitelesítő adatok, például a következő tárolásához mindig használj környezeti változókat: `LLM_API_KEY`.

### Újrafelhasználható MI-függvény létrehozása

Mentse el a következő példát `llm.py`néven, ugyanabba a mappába, mint a `api.py` fájlt, amelyet a következő lépésben hoz létre. A webes végpont ebből a modulból fogja importálni a következőt: `call_llm` .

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

**A továbbfejlesztett függvény megértése:**
- **Fogad** két paramétert: a felhasználó promptját és egy opcionális rendszerüzenetet
- **Biztosít** egy alapértelmezett rendszerüzenetet az asszisztens általános viselkedéséhez
- **Használ** megfelelő Python-típusjelöléseket a jobb kóddokumentáció érdekében
- **Tartalmaz** egy részletes docstringet, amely leírja a függvény célját és paramétereit
- **Visszaad** csak a válasz tartalmát, így az könnyen felhasználható a webes API-ban
- **Használ** ugyanolyan szolgáltatói beállításokat (`LLM_BASE_URL`, `LLM_API_KEY` és `LLM_MODEL`) mint a kiinduló szkript

### A rendszerpromptok varázsa: az AI személyiségének programozása

Ha a paraméterek azt szabályozzák, hogyan gondolkodik az AI, akkor a rendszerpromptok azt, hogy kinek gondolja magát. Ez őszintén szólva az AI-val való munka egyik legérdekesebb része: lényegében teljes személyiséget, szakértelmi szintet és kommunikációs stílust adhatunk neki.

**Gondoljon a rendszerpromptokra úgy, mint amikor különböző szerepekre különböző színészeket választunk**: Egyetlen általános asszisztens helyett különböző helyzetekre szakosodott szakértőket hozhat létre. Türelmes tanárra van szüksége? Kreatív ötletelőpartnerre? Lényegre törő üzleti tanácsadóra? Csak módosítsa a rendszerpromptot!

#### Miért olyan hatékonyak a rendszerpromptok?

A lenyűgöző rész az, hogy az AI-modelleket számtalan olyan beszélgetésen tanították, amelyekben az emberek különböző szerepeket és szakértelmi szinteket vesznek fel. Amikor egy konkrét szerepet ad az AI-nak, az olyan, mintha átkapcsolna egy kapcsolót, amely aktiválja ezeket a megtanult mintákat.

**Ez olyan, mint a módszeres színjátszás az AI számára**: Mondja egy színésznek, hogy „bölcs, idős professzor vagy”, és figyelje meg, hogyan változtatja meg automatikusan a testtartását, a szókincsét és a modorát. Az AI meglepően hasonlót tesz a nyelvi mintákkal.

#### Hatékony rendszerpromptok készítése: művészet és tudomány

**Egy kiváló rendszerprompt felépítése:**
1. **Szerep/Identitás**: Kicsoda az AI?
2. **Szakértelem**: Mit tud?
3. **Kommunikációs stílus**: Hogyan beszél?
4. **Konkrét utasítások**: Mire összpontosítson?

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### Példák rendszerpromptokra kontextussal

Nézzük meg, hogyan hoznak létre a különböző rendszerpromptok teljesen eltérő AI-személyiségeket:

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

#### Rendszerpromptok működés közben

Teszteljük ugyanazt a kérdést különböző rendszerpromptokkal, hogy lássuk a jelentős különbségeket:

**Kérdés**: "Hogyan kezeljem a felhasználói hitelesítést a webalkalmazásomban?”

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

#### Haladó rendszerprompt-technikák

**1. Kontextus megadása**: Adjon háttérinformációkat az AI-nak
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. A kimenet formázása**: Mondja meg az AI-nak, hogyan építse fel a válaszait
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

**3. Korlátok meghatározása**: Határozza meg, mit NE tegyen az AI
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### Miért fontos ez a csevegőasszisztens számára?

A rendszerpromptok ismerete rendkívüli lehetőséget ad speciális AI-asszisztensek létrehozására:
- **Ügyfélszolgálati bot**: Segítőkész, türelmes, ismeri a szabályzatokat
- **Tanulást segítő tutor**: Bátorító, lépésről lépésre halad, ellenőrzi a megértést
- **Kreatív partner**: Ötletes, továbbépíti az ötleteket, felteszi a „mi lenne, ha?” kérdést
- **Műszaki szakértő**: Pontos, részletes, ügyel a biztonságra

**A lényeg**: Nem csupán egy AI API-t hív meg, hanem egy egyedi AI-személyiséget hoz létre, amely az adott felhasználási célt szolgálja. Ettől tűnnek a modern AI-alkalmazások személyre szabottnak és hasznosnak az általános megoldások helyett.

### 🎯 Tanulási ellenőrzés: az AI személyiségének programozása

**Álljon meg és gondolja át**: Most megtanulta, hogyan programozhat AI-személyiségeket rendszerpromptokkal. Ez alapvető készség a modern AI-alkalmazások fejlesztésében.

**Gyors önellenőrzés**:
- El tudja magyarázni, miben különböznek a rendszerpromptok a szokásos felhasználói üzenetektől?
- Mi a különbség a temperature és a top_p paraméterek között?
- Hogyan hozna létre rendszerpromptot egy adott felhasználási célra (például egy programozást oktató tutorhoz)?

**Kapcsolódás a gyakorlathoz**: A megismert rendszerprompt-technikákat minden jelentős AI-alkalmazásban használják, a GitHub Copilot programozási segítségétől a ChatGPT beszélgetőfelületéig. Ugyanazokat a mintákat sajátítja el, amelyeket a nagy technológiai cégek AI-termékcsapatai is alkalmaznak.

**Kihívást jelentő kérdés**: Hogyan tervezne különböző AI-személyiségeket különböző felhasználótípusok számára (kezdőknek és szakértőknek)? Gondolja át, hogyan szolgálhatja ki ugyanaz az alapul szolgáló AI-modell a különböző célközönségeket prompttervezés révén.

## A webes API felépítése FastAPI-val: nagy teljesítményű AI-kommunikációs központ

Most építsük fel azt a backendet, amely összeköti a frontendet az AI-szolgáltatásokkal. A FastAPI-t fogjuk használni, egy modern Python-keretrendszert, amely kiválóan alkalmas AI-alkalmazások API-jainak készítésére.

A FastAPI számos előnnyel jár az ilyen típusú projektekben: beépített aszinkron támogatást nyújt az egyidejű kérések kezeléséhez, automatikusan generál API-dokumentációt, és kiváló a teljesítménye. A FastAPI-kiszolgáló közvetítőként fogadja a frontend kéréseit, kommunikál az AI-szolgáltatásokkal, majd formázott válaszokat küld vissza.

### Miért a FastAPI-t válasszuk AI-alkalmazásokhoz?

Talán felmerül a kérdés: „Nem hívhatom meg közvetlenül az AI-t a frontend JavaScript-kódjából?” vagy „Miért a FastAPI-t használjuk a Flask vagy a Django helyett?” Kiváló kérdések! 

**Ezért tökéletes a FastAPI ahhoz, amit építünk:**
- **Alapértelmezetten aszinkron**: Több AI-kérést is képes egyszerre kezelni anélkül, hogy elakadna
- **Automatikus dokumentáció**: Látogasson el ide: `/docs` és ingyen kap egy áttekinthető, interaktív API-dokumentációs oldalt
- **Beépített validáció**: Még azelőtt kiszűri a hibákat, hogy azok problémát okoznának
- **Villámgyors**: Az egyik leggyorsabb Python-keretrendszer
- **Modern Python**: A Python legújabb és legjobb funkcióit használja

**És ezért van egyáltalán szükség backendre:**

**Biztonság**: Az AI API-kulcs olyan, mint egy jelszó: ha elhelyezi a frontend JavaScript-kódjában, bárki, aki megnézi a webhely forráskódját, ellophatja, és felhasználhatja az AI-kreditjeit. A backend biztonságban tartja az érzékeny hitelesítési adatokat.

**Kéréskorlátozás és vezérlés**: A backend lehetővé teszi a felhasználói kérések gyakoriságának szabályozását, a felhasználók hitelesítését és a használat nyomon követéséhez szükséges naplózást.

**Adatfeldolgozás**: Előfordulhat, hogy menteni szeretné a beszélgetéseket, kiszűrné a nem megfelelő tartalmakat, vagy több AI-szolgáltatást kombinálna. Ez a logika a backendben kap helyet.

**Az architektúra egy kliens-szerver modellre hasonlít:**
- **Frontend**: Felhasználói felületi réteg az interakcióhoz
- **Backend API**: Kérésfeldolgozási és útválasztási réteg
- **AI-szolgáltatás**: Külső számítás és válaszgenerálás
- **Környezeti változók**: A konfiguráció és a hitelesítési adatok biztonságos tárolása

### A kérés és a válasz útjának megértése

Kövessük végig, mi történik, amikor egy felhasználó üzenetet küld:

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

**Az egyes lépések megértése:**
1. **Felhasználói interakció**: A felhasználó beírja az üzenetet a csevegőfelületen
2. **Frontend-feldolgozás**: A JavaScript beolvassa a bemenetet, és JSON formátumba alakítja
3. **API-validáció**: A FastAPI Pydantic-modellekkel automatikusan ellenőrzi a kérést
4. **AI-integráció**: A backend kontextust ad hozzá (rendszerpromptot) és meghívja az AI-szolgáltatást
5. **Válaszkezelés**: Az API fogadja az AI válaszát, és szükség esetén módosíthatja azt
6. **Megjelenítés a frontenden**: A JavaScript megjeleníti a választ a csevegőfelületen

### Az API-architektúra megértése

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

### A FastAPI-alkalmazás létrehozása

Építsük fel az API-t lépésről lépésre. Hozzon létre egy `api.py` nevű fájlt a következő FastAPI-kóddal:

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

**A FastAPI-megvalósítás megértése:**
- **Importálja** a FastAPI-t a modern webes keretrendszer funkcióihoz és a Pydanticot az adatvalidációhoz
- **Létrehozza** az automatikus API-dokumentációt (elérhető itt: `/docs` a kiszolgáló futása közben)
- **Engedélyezi** a CORS-köztesréteget a különböző eredetektől érkező frontendkérésekhez
- **Definiál** Pydantic-modelleket a kérések/válaszok automatikus validálásához és dokumentálásához
- **Használ** egy hagyományos `def` csevegési végpontot, így a FastAPI a szinkron `call_llm` segédfüggvényt egy munkaszálon futtatja
- **Megvalósít** megfelelő HTTP-állapotkódokat és hibakezelést a HTTPException segítségével
- **Tartalmaz** strukturált naplózást a monitorozáshoz és a hibakereséshez
- **Biztosít** egy állapotellenőrző végpontot a szolgáltatás állapotának figyeléséhez

**A FastAPI fő előnyei a hagyományos keretrendszerekkel szemben:**
- **Automatikus validáció**: A Pydantic-modellek a feldolgozás előtt biztosítják az adatok épségét
- **Interaktív dokumentáció**: Látogasson el ide: `/docs` az automatikusan generált, tesztelhető API-dokumentációért
- **Típusbiztonság**: A Python-típusjelölések segítenek megelőzni a futásidejű hibákat és javítják a kód minőségét
- **Aszinkron támogatás**: Több AI-kérés egyidejű kezelése blokkolás nélkül
- **Teljesítmény**: Jelentősen gyorsabb kérésfeldolgozás valós idejű alkalmazásokhoz

### A CORS megértése: a web biztonsági őre

A CORS (Cross-Origin Resource Sharing) olyan, mint egy épület biztonsági őre, aki ellenőrzi, hogy a látogatók beléphetnek-e. Nézzük meg, miért fontos ez, és hogyan befolyásolja az alkalmazását.

#### Mi a CORS, és miért létezik?

**A probléma**: Képzelje el, ha bármely webhely a nevében, az engedélye nélkül küldhetne kéréseket a bankja webhelyére. Ez biztonsági rémálom lenne! A böngészők ezt alapértelmezés szerint az „azonos eredetre vonatkozó szabályzattal” akadályozzák meg.

**Azonos eredetre vonatkozó szabályzat**: A böngésző általában megakadályozza, hogy az egyik eredet JavaScript-kódja elolvassa egy másik eredet válaszát. Az eredetet a protokoll, a gazdagépnév és a port együttese határozza meg. A CORS segítségével a kiszolgáló közölheti a böngészővel, hogy mely más eredetek olvashatják a válaszait.

**Hétköznapi példa**: Ez olyan, mint egy társasház biztonsági rendszere: alapértelmezés szerint csak a lakók (azonos eredet) léphetnek be az épületbe. Ha egy barátját (eltérő eredet) szeretné beengedni, kifejezetten jeleznie kell a biztonsági szolgálatnak, hogy ezt engedélyezi.

#### CORS a fejlesztői környezetben

Fejlesztés közben a frontend és a backend különböző portokon fut:
- Frontend: `http://localhost:3000` (vagy file:// ha közvetlenül nyitja meg a HTML-fájlt)
- Backend: `http://localhost:5000`

Ezek „különböző eredetnek” számítanak, noha ugyanazon a számítógépen vannak!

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

**Mit tesz a CORS-konfiguráció a gyakorlatban?:**
- **Hozzáad** speciális HTTP-fejléceket az API válaszaihoz, amelyek közlik a böngészőkkel, hogy „ez az eltérő eredetű kérés engedélyezett”
- **Kezeli** az „előzetes ellenőrző” kéréseket (a böngészők néha ellenőrzik a jogosultságokat a tényleges kérés elküldése előtt)
- **Megelőzi** a rettegett „blocked by CORS policy” hibát a böngésző konzoljában

#### CORS-biztonság: fejlesztés és éles környezet

A `allow_origins`esetében azt a címet használja, amelyen ténylegesen kiszolgálja a frontendet. Telepített frontend esetén ez annak HTTPS-eredetét jelenti a `localhost`helyett. A CORS nem hitelesítés: nem akadályozza meg, hogy egy nem böngésző alapú kliens meghívja az API-t. Ezt a tanulási projektet tartsa privátként.

#### Gyakori CORS-helyzetek és megoldások

| Helyzet | Probléma | Megoldás |
|----------|---------|----------|
| **Helyi fejlesztés** | A frontend nem éri el a backendet | Adja hozzá a CORSMiddleware-t a FastAPI-hoz |
| **GitHub Pages + Heroku** | A telepített frontend nem éri el az API-t | Adja hozzá a GitHub Pages URL-címét a CORS-eredetekhez |
| **Egyéni tartomány** | CORS-hibák éles környezetben | Frissítse a CORS-eredeteket a tartományának megfelelően |
| **Mobilalkalmazás** | Az alkalmazás nem éri el a webes API-t | Adja hozzá az alkalmazás tartományát, vagy használja a következőt: `*` körültekintően |

**Hasznos tipp**: A CORS-fejléceket a böngésző fejlesztői eszközeinek Network lapján ellenőrizheti. Keressen ilyen fejléceket: `Access-Control-Allow-Origin` a válaszban.

### Hibakezelés és validáció

Figyelje meg, hogyan tartalmaz megfelelő hibakezelést az API:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**A validáció alapelvei:**
- **Ellenőrzi** a kötelező mezőket a kérések feldolgozása előtt
- **Visszaad** érthető hibaüzeneteket JSON formátumban
- **Használ** megfelelő HTTP-állapotkódokat (400 hibás kérések esetén)
- **Biztosít** egyértelmű visszajelzést, amely segít a frontendfejlesztőknek a hibakeresésben

## A backend beállítása és futtatása

Most, hogy az AI-integráció és a FastAPI-kiszolgáló készen áll, indítsunk el mindent. A beállítás a Python-függőségek telepítéséből, a környezeti változók konfigurálásából és a fejlesztői kiszolgáló elindításából áll.

### A Python-környezet beállítása

Használjon Python 3.12-es vagy újabb verziót. A virtuális környezet elkülöníti a projekt csomagjait a többi Python-projekttől. macOS vagy Linux rendszeren:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

Windows rendszeren nyissa meg a PowerShellt, és használja a következőt:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

A Parancssorban az aktiváláshoz használja inkább ezt: `venv\Scripts\activate.bat` .

**Mit tettünk az imént?:**
- **Létrehoztunk** egy saját kis Python-környezetet, amelybe más rendszerelemek befolyásolása nélkül telepíthetünk csomagokat
- **Aktiváltuk** ezt a környezetet, hogy a terminálunk tudja, ezt kell használnia
- **Telepítettük** az alapvető összetevőket: az OpenAI-t az AI-funkciókhoz, a FastAPI-t a webes API-hoz, az Uvicornt annak futtatásához, valamint a python-dotenv csomagot a titkos adatok biztonságos kezeléséhez

**A fő függőségek bemutatása:**
- **FastAPI**: Modern, gyors webes keretrendszer automatikus API-dokumentációval
- **Uvicorn**: Villámgyors ASGI-kiszolgáló FastAPI-alkalmazások futtatásához
- **OpenAI**: A hivatalos OpenAI-könyvtár, amely OpenAI-kompatibilis szolgáltatókkal, például a Microsoft Foundryval és az Ollamával is működik
- **python-dotenv**: Környezeti változók biztonságos betöltése .env fájlokból

### A környezet konfigurálása: a titkos adatok biztonsága

Mielőtt elindítanánk az API-t, beszélnünk kell a webfejlesztés egyik legfontosabb tanulságáról: hogyan tartsuk valóban titokban a titkos adatokat. A környezeti változók olyanok, mint egy biztonságos széf, amelyhez csak az alkalmazás férhet hozzá.

#### Mik azok a környezeti változók?

**Gondolj a környezeti változókra úgy, mint egy széfre** – ide teszed az értékeidet, és csak neked (és az alkalmazásodnak) van kulcsa ahhoz, hogy kivegyétek őket. Ahelyett, hogy az érzékeny információkat közvetlenül a kódba írnád (ahol szó szerint bárki láthatja őket), biztonságosan a környezetben tárolod őket.

**Íme a különbség:**
- **A helytelen módszer**: Felírod a jelszavadat egy öntapadós jegyzetre, és kiragasztod a monitorodra
- **A helyes módszer**: A jelszavadat biztonságos jelszókezelőben tartod, amelyhez csak te férsz hozzá

#### Miért fontosak a környezeti változók?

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

**Mi történik, ha titkokat közvetlenül a kódba írsz?:**
1. **Kitettség a verziókezelésben**: Bárki, aki hozzáfér a Git-repozitóriumodhoz, láthatja az API-kulcsodat
2. **Nyilvános repozitóriumok**: Ha feltöltöd a GitHubra, a kulcsodat az egész internet láthatja
3. **Megosztás a csapattal**: A projekteden dolgozó többi fejlesztő hozzáfér a személyes API-kulcsodhoz
4. **Biztonsági incidensek**: Ha valaki ellopja az API-kulcsodat, felhasználhatja az AI-kreditjeidet

#### A környezeti fájl beállítása

Hozz létre egy `.env` fájlt a backend könyvtárában. Ez a fájl helyben tárolja a titkaidat:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

Ollamát használsz? A három [AI-modellszolgáltató kiválasztása](#choosing-an-ai-model-provider) című részből származó Ollama-értékeket használd a `LLM_` sorhoz.

**A .env fájl értelmezése:**
- **Soronként egy titok** az alábbi formátumban: `KEY=value` formátumban
- **Nincsenek szóközök** az egyenlőségjel körül
- **Nem kellenek idézőjelek** az értékek köré (általában)
- **A megjegyzések** ezzel kezdődnek: `#`

#### Az API-kulcs megkeresése

Az API-kulcsod egy különleges jelszóhoz hasonlít, amely feljogosítja az alkalmazásodat a szolgáltatód AI-modelljeinek használatára:

- **Microsoft Foundry**: másold ki a kulcsot a projekted **Overview** oldaláról (lásd: [1. lehetőség: Microsoft Foundry](#option-1-microsoft-foundry)) és illeszd be a `.env` fájlodba. Kezeld jelszóként, és soha ne oszd meg.
- **Ollama**: a saját számítógépeden fut, és nem ellenőrzi a kulcsokat, így bármilyen érték, például a `ollama` is megfelel.

#### Környezeti változók betöltése Pythonban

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

**Mit csinál ez a kód?:**
- **Betölti** a .env fájlodat, és elérhetővé teszi a változókat a Python számára
- **Ellenőrzi** a szükséges kulcs meglétét (jó hibakezelés!)
- **Egyértelmű hibát jelez** ha a kulcs hiányzik
- **Biztonságosan használja** a kulcsot anélkül, hogy felfedné a kódban

#### Git-biztonság: a .gitignore fájl

A `.gitignore` fájl közli a Gittel, hogy mely fájlokat ne kövesse és ne töltse fel soha:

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

**Miért kulcsfontosságú ez?**: Ha hozzáadod a `.env` értéket ehhez: `.gitignore`, a Git figyelmen kívül hagyja a környezeti fájlodat, így nem töltheted fel véletlenül a titkaidat a GitHubra.

#### Különböző környezetek, különböző titkok

A professzionális alkalmazások különböző API-kulcsokat használnak a különböző környezetekhez:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**Miért fontos ez?**: Nem szeretnéd, hogy a fejlesztési kísérleteid befolyásolják az éles AI-használati kvótádat, és a különböző környezetekhez eltérő biztonsági szinteket szeretnél.

### A fejlesztői szerver indítása: keltsd életre a FastAPI-alkalmazásodat

Most jön az izgalmas pillanat – elindítod a FastAPI fejlesztői szervert, és látod, ahogy életre kel az AI-integrációd! A FastAPI az Uvicornt használja, egy villámgyors ASGI-szervert, amelyet kifejezetten aszinkron Python-alkalmazásokhoz terveztek.

#### A FastAPI-szerver indítási folyamatának megértése

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

Amikor futtatod ezt a parancsot, a következő történik a háttérben:

**1. A Python betölti a FastAPI-alkalmazásodat**:
- Importálja az összes szükséges könyvtárat (FastAPI, Pydantic, OpenAI stb.)
- Betölti a környezeti változókat a `.env` fájlból
- Létrehozza a FastAPI-alkalmazáspéldányt automatikus dokumentációval

**2. Az Uvicorn beállítja az ASGI-szervert**:
- A 5000-es porthoz kapcsolódik, és aszinkron kéréseket kezel
- Beállítja a kérések útválasztását automatikus validálással
- Engedélyezi az automatikus újratöltést a fejlesztéshez (fájlváltozáskor újraindul)
- Interaktív API-dokumentációt generál

**3. A szerver elkezdi fogadni a kéréseket**:
- A terminálod ezt mutatja: `INFO: Uvicorn running on http://0.0.0.0:5000`
- A szerver több egyidejű AI-kérést is képes kezelni
- Az API-d készen áll, az automatikus dokumentáció itt érhető el: `http://localhost:5000/docs`

#### Mit kell látnod, ha minden működik?

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**A FastAPI kimenetének értelmezése:**
- **Will watch for changes**: A fejlesztéshez engedélyezve van az automatikus újratöltés
- **Uvicorn running**: A nagy teljesítményű ASGI-szerver aktív
- **Started reloader process**: Fájlfigyelő az automatikus újraindításokhoz
- **Application startup complete**: A FastAPI-alkalmazás inicializálása sikeres
- **Interaktív dokumentáció érhető el**: Látogass el ide: `/docs` az automatikus API-dokumentáció megtekintéséhez

#### A FastAPI tesztelése: több hatékony módszer

A FastAPI számos kényelmes módszert kínál az API tesztelésére, köztük automatikus interaktív dokumentációt is:

**1. módszer: Interaktív API-dokumentáció (Ajánlott)**
1. Nyisd meg a böngészőt, és lépj ide: `http://localhost:5000/docs`
2. Megjelenik a Swagger UI az összes végpontod dokumentációjával
3. Kattints erre: `/hello` → „Try it out” → Írj be egy tesztüzenetet → „Execute”
4. A megfelelően formázott választ közvetlenül a böngészőben láthatod

**2. módszer: Egyszerű böngészős teszt**
1. Lépj ide: `http://localhost:5000` a gyökérvégpont eléréséhez
2. Lépj ide: `http://localhost:5000/health` a szerver állapotának ellenőrzéséhez
3. Ez megerősíti, hogy a FastAPI-szerver megfelelően működik

**3. módszer: Parancssori teszt (Haladó)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**4. módszer: Python-tesztprogram** (előbb telepítsd ezt: `requests` a virtuális környezetedbe)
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

#### Gyakori indítási problémák elhárítása

| Hibaüzenet | Mit jelent? | Hogyan javítható? |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | A FastAPI nincs telepítve | Futtasd ezt: `pip install fastapi uvicorn` a virtuális környezetedben |
| `ModuleNotFoundError: No module named 'uvicorn'` | Az ASGI-szerver nincs telepítve | Futtasd ezt: `pip install uvicorn` a virtuális környezetedben |
| `OSError: Missing environment variable(s): LLM_API_KEY` | A környezeti változó nem található | Ellenőrizd, hogy a `.env` fájl tartalmazza-e ezeket: `LLM_BASE_URL`, `LLM_API_KEY` és `LLM_MODEL`, valamint hogy ugyanabban a mappában van-e, mint ez: `api.py` |
| `Address already in use` | A 5000-es port foglalt | Állítsd le a 5000-es portot használó többi folyamatot, vagy válts portot |
| `ValidationError` | A kérés adatai nem felelnek meg a Pydantic-modellnek | Ellenőrizd, hogy a kérés formátuma megfelel-e az elvárt sémának |
| `HTTPException 422` | Feldolgozhatatlan entitás | A kérés validálása sikertelen; ellenőrizd itt a helyes formátumot: `/docs` alapján |
| `OpenAI API error` | Az AI-szolgáltatás hitelesítése sikertelen | Ellenőrizd, hogy ezek: `LLM_BASE_URL`, `LLM_API_KEY` és `LLM_MODEL` megfelelnek-e a szolgáltatód beállításainak (Microsoft Foundry esetén a `LLM_MODEL` a telepítésed neve) |

#### Ajánlott fejlesztési gyakorlatok

**Automatikus újratöltés**: A FastAPI az Uvicorn segítségével automatikusan újratöltődik, amikor mented a Python-fájlok módosításait. Így módosíthatod a kódot, és azonnal tesztelheted anélkül, hogy kézzel újra kellene indítanod a szervert.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**Naplózás fejlesztés közben**: Annak ellenőrzéséhez, hogy melyik lépésig jutsz el, adj hozzá egy naplóbejegyzést a meglévő `/hello` kezelőhöz. Magát az eseményt naplózd, ne valakinek az üzenetét, a modell válaszát vagy az API-kulcsot.

```python
logger.info("Chat request validated")
```

### Beállítás GitHub Codespaceshez: egyszerű felhőalapú fejlesztés

A GitHub Codespaces olyan, mintha egy nagy teljesítményű fejlesztői számítógéped lenne a felhőben, amelyet bármely böngészőből elérhetsz. Ha Codespacesben dolgozol, néhány további lépés szükséges ahhoz, hogy a frontend elérje a backendet.

#### A Codespaces hálózatkezelésének megértése

Helyi fejlesztői környezetben minden ugyanazon a számítógépen fut:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (vagy file://)

A Codespacesben a szerverek egy távoli gépen futnak, míg a böngésződ a saját számítógépeden. A kettőt privát porttovábbítás kapcsolja össze. Hagyd a port láthatóságát ezen: **Private**: ebben a példában a backenden nincs bejelentkezés vagy költési korlát.

#### A Codespaces beállítása lépésről lépésre

**1. Indítsd el a két szervert a codespace-ben.** Először kövesd a [backend beállításának](./solution/backend/python/README.md) lépéseit. A mappájából, aktivált virtuális környezet mellett:
```bash
python api.py
```

Egy második codespace-terminálban szolgáld ki a [frontendet](./solution/frontend/README.md) a 3000-es porton.

**2. Csatlakozz a saját számítógépedről.** Egy terminálban **a saját számítógépeden**, jelentkezz be a GitHub CLI-be (`gh auth login`), majd futtasd a következő parancsot. Ha a rendszer kéri, válaszd ugyanazt a codespace-t, és hagyd futni a parancsot:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

A [forward parancs](https://cli.github.com/manual/gh_codespace_ports_forward) alapértelmezés szerint a loopback-címhez kapcsolódik. Nyisd meg ezt: `http://localhost:3000` a számítógépeden. A frontend használhatja a meglévő `http://localhost:5000` backendcímet anélkül, hogy bármelyik portot nyilvánossá tennéd.

#### A codespace beállításának tesztelése

**1. Teszteld közvetlenül a backendet**:
Nyisd meg ezt: `http://localhost:5000/health` egy új böngészőlapon. Ezt kell látnod:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. Tesztelés a böngésző fejlesztői eszközeivel**:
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

#### Codespaces és helyi fejlesztés összehasonlítása

| Szempont | Helyi fejlesztés | GitHub Codespaces |
|--------|-------------------|-------------------|
| **Függőségek** | Telepítés virtuális környezetbe | Telepítés a codespace-en belüli virtuális környezetbe |
| **Backendcím a böngészőben** | `http://localhost:5000` | `http://localhost:5000` amíg a privát porttovábbítás fut |
| **A módosítások helye** | A helyi munkakönyvtárad | A codespace-ben, amíg nem commitolod és nem pusholod őket |
| **Internetfüggőség** | Csak az AI API-hívásokhoz | Mindenhez szükséges |

#### Tippek a codespace-ben végzett fejlesztéshez

**Környezeti változók a Codespacesben**:
A `.env` fájlod ugyanúgy működik a Codespacesben, de a környezeti változókat közvetlenül a codespace-ben is beállíthatod:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**Portkezelés**:
- A Codespaces automatikusan észleli, ha az alkalmazásod elkezd figyelni egy porton
- Több portot is továbbíthatsz egyszerre (hasznos, ha később adatbázist adsz hozzá)
- A portok addig maradnak elérhetők, amíg a codespace fut

**Fejlesztési munkafolyamat**:
1. Módosítsd a kódot a VS Code-ban
2. A FastAPI automatikusan újratöltődik (az Uvicorn újratöltési módjának köszönhetően)
3. Teszteld a módosításokat a privát helyi porton keresztül
4. Ha készen állsz, commitold és pushold a módosításokat

Ha végeztél, állítsd le a porttovábbítást a Ctrl+C billentyűkombinációval a helyi terminálban.

## A frontend chatfelület létrehozása: ahol az emberek találkoznak az AI-jal

Most elkészítjük a felhasználói felületet – azt a részt, amely meghatározza, hogyan lépnek kapcsolatba az emberek az AI-asszisztenseddel. Az eredeti iPhone felületének tervezéséhez hasonlóan arra összpontosítunk, hogy az összetett technológia használata intuitívnak és természetesnek érződjön.

### A modern frontendarchitektúra megértése

A chatfelületünk úgynevezett egyoldalas alkalmazás, vagyis SPA lesz. A régi módszer helyett, amelynél minden kattintás új oldalt tölt be, az alkalmazásunk gördülékenyen és azonnal frissül:

**Régi weboldalak**: Mint egy nyomtatott könyv olvasása – teljesen új oldalakra lapozol
**A chatalkalmazásunk**: Mint a telefonod használata – minden zökkenőmentesen működik és frissül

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

### A frontendfejlesztés három pillére

Minden frontendalkalmazás – az egyszerű weboldalaktól az olyan összetett alkalmazásokig, mint a Discord vagy a Slack – három alapvető technológiára épül. Gondolj rájuk úgy, mint mindannak az alapjára, amit a weben látsz és használsz:

**HTML (Szerkezet)**: Ez az alap
- Meghatározza, milyen elemek léteznek (gombok, szövegmezők, konténerek)
- Jelentést ad a tartalomnak (ez egy címsor, ez egy űrlap stb.)
- Létrehozza az alapstruktúrát, amelyre minden más épül

**CSS (Megjelenés)**: Ez a belsőépítészed
- Mindent széppé tesz (színek, betűtípusok, elrendezések)
- Kezeli a különböző képernyőméreteket (telefon, laptop vagy táblagép)
- Gördülékeny animációkat és vizuális visszajelzéseket hoz létre

**JavaScript (Működés)**: Ez az agy
- Reagál a felhasználók tevékenységére (kattintás, gépelés, görgetés)
- Kommunikál a backenddel és frissíti az oldalt
- Mindent interaktívvá és dinamikussá tesz

**Gondolj rá úgy, mint egy épület tervezésére:**
- **HTML**: A szerkezeti tervrajz (a terek és kapcsolatok meghatározása)
- **CSS**: Az esztétikai és környezeti tervezés (vizuális stílus és felhasználói élmény)
- **JavaScript**: A gépészeti rendszerek (működés és interaktivitás)

### Miért fontos a modern JavaScript-architektúra?

A chatalkalmazásunk olyan modern JavaScript-mintákat használ majd, amelyekkel professzionális alkalmazásokban is találkozhatsz. Ezeknek a fogalmaknak a megértése segít a fejlesztői fejlődésedben:

**Osztályalapú architektúra**: A kódot osztályokba szervezzük, ami olyan, mintha tervrajzokat készítenénk az objektumokhoz
**Async/Await**: Időigényes műveletek kezelésének modern módja (például API-hívások)
**Eseményvezérelt programozás**: Az alkalmazásunk a felhasználói műveletekre reagál (kattintások, billentyűlenyomások) ahelyett, hogy ciklusban futna
**DOM-manipuláció**: A weboldal tartalmának dinamikus frissítése a felhasználói műveletek és az API-válaszok alapján

### A projektstruktúra kialakítása

Hozz létre egy frontend könyvtárat ezzel az áttekinthető struktúrával:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**Az architektúra megértése:**
- **Elválasztja** a szerkezetet (HTML), a működést (JavaScript) és a megjelenítést (CSS)
- **Egyszerű** fájlszerkezetet tart fenn, amelyben könnyű tájékozódni és módosításokat végezni
- **Követi** a webfejlesztés szervezési és karbantarthatósági bevált gyakorlatait

### A HTML-alapok megteremtése: szemantikus szerkezet a hozzáférhetőségért

Kezdjük a HTML-szerkezettel. A modern webfejlesztés a „szemantikus HTML”-t helyezi előtérbe – olyan HTML-elemek használatát, amelyek egyértelműen leírják a rendeltetésüket, nem csupán a megjelenésüket. Ez hozzáférhetővé teszi az alkalmazást a képernyőolvasók, keresőmotorok és más eszközök számára.

**Miért fontos a szemantikus HTML**: Képzeld el, hogy telefonon kell elmagyaráznod valakinek a csevegőalkalmazásodat. Azt mondanád: „van egy fejléc a címmel, egy fő terület, ahol megjelennek a beszélgetések, és alul egy űrlap az üzenetek beírásához.” A szemantikus HTML olyan elemeket használ, amelyek megfelelnek ennek a természetes leírásnak.

Hozd létre a `index.html` fájlt ezzel az átgondoltan felépített jelöléssel:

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

**Az egyes HTML-elemek és rendeltetésük megértése:**

#### Dokumentumszerkezet
- **`<!DOCTYPE html>`**: Jelzi a böngészőnek, hogy ez modern HTML5
- **`<html lang="en">`**: Megadja az oldal nyelvét a képernyőolvasók és fordítóeszközök számára
- **`<meta charset="UTF-8">`**: Biztosítja a nemzetközi szövegek megfelelő karakterkódolását
- **`<meta name="viewport"...>`**: A nagyítás és a méretezés szabályozásával mobilra optimalizálja az oldalt

#### Szemantikus elemek
- **`<header>`**: Egyértelműen azonosítja a címet és leírást tartalmazó felső részt
- **`<main>`**: Kijelöli az elsődleges tartalmi területet (ahol a beszélgetések zajlanak)
- **`<form>`**: Szemantikailag megfelelő a felhasználói bevitelhez, és lehetővé teszi a megfelelő billentyűzetes navigációt

#### Hozzáférhetőségi funkciók
- **`role="log"`**: Jelzi a képernyőolvasóknak, hogy ez a terület időrendi sorrendben naplózza az üzeneteket
- **`aria-live="polite"`**: Megszakítás nélkül jelzi az új üzeneteket a képernyőolvasóknak
- **`aria-label`**: Leíró címkéket ad az űrlap vezérlőelemeihez
- **`required`**: A böngésző ellenőrzi, hogy a felhasználók üzenetet adtak-e meg küldés előtt

#### CSS- és JavaScript-integráció
- **`class` attribútumok**: Stílusozási kapcsolódási pontokat biztosítanak a CSS számára (pl. `chat-container`, `input-group`)
- **`id` attribútumok**: Lehetővé teszik a JavaScript számára bizonyos elemek megkeresését és módosítását
- **Szkript elhelyezése**: A JavaScript-fájl a végén töltődik be, így először a HTML töltődik be

**Miért működik ez a szerkezet:**
- **Logikus folyamat**: A fejléc → fő tartalom → beviteli űrlap megfelel a természetes olvasási sorrendnek
- **Billentyűzettel hozzáférhető**: A felhasználók a Tab billentyűvel végiglépkedhetnek az összes interaktív elemen
- **Képernyőolvasó-barát**: Világos tájékozódási pontokat és leírásokat biztosít a látássérült felhasználók számára
- **Mobilra optimalizált**: A viewport meta tag lehetővé teszi az adaptív kialakítást
- **Progresszív továbbfejlesztés**: Akkor is működik, ha a CSS vagy a JavaScript betöltése sikertelen

### Interaktív JavaScript hozzáadása: modern webalkalmazás-logika

Most építsük fel azt a JavaScriptet, amely életre kelti a csevegőfelületünket. A modern JavaScript olyan mintáit fogjuk használni, amelyekkel a professzionális webfejlesztés során is találkozhatsz, többek között az ES6-os osztályokat, az async/awaitet és az eseményvezérelt programozást.

#### A modern JavaScript-architektúra megértése

A procedurális kód (sorrendben lefutó függvények sorozata) írása helyett **osztályalapú architektúrát** hozunk létre. Gondolj az osztályra úgy, mint objektumok létrehozására szolgáló tervrajzra – ahogyan egy építész tervrajza alapján több ház is felépíthető.

**Miért használjunk osztályokat webalkalmazásokhoz?**
- **Szervezettség**: Az összes kapcsolódó funkcionalitás egy helyre kerül
- **Újrafelhasználhatóság**: Ugyanazon az oldalon több csevegőpéldányt is létrehozhatsz
- **Karbantarthatóság**: Könnyebb a hibakeresés és az egyes funkciók módosítása
- **Professzionális szabvány**: Ezt a mintát olyan keretrendszerek használják, mint a React, a Vue és az Angular

Hozd létre a `app.js` fájlt ezzel a modern, jól strukturált JavaScripttel:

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

#### Az egyes JavaScript-fogalmak megértése

**ES6-os osztályszerkezet**:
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

**Async/await-minta**:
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

**Eseményvezérelt programozás**:
Ahelyett, hogy folyamatosan ellenőriznénk, történt-e valami, „figyelünk” az eseményekre:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**DOM-manipuláció**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### Biztonság és bevált gyakorlatok

**XSS-megelőzés**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**Miért fontos ez**: Ha egy felhasználó beírja ezt: `<script>alert('hack')</script>`, ez a függvény biztosítja, hogy kódként való végrehajtás helyett szövegként jelenjen meg.

**Hibakezelés**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**Felhasználói élménnyel kapcsolatos szempontok**:
- **Optimista felület**: Azonnal add hozzá a felhasználó üzenetét, ne várj a szerver válaszára
- **Betöltési állapotok**: Tiltsd le a gombokat, és várakozás közben jelenítsd meg a „Küldés...” feliratot
- **Automatikus görgetés**: Tartsd láthatóan a legújabb üzeneteket
- **Bemenet ellenőrzése**: Ne küldj üres üzeneteket
- **Billentyűparancsok**: Az Enter billentyű elküldi az üzeneteket (mint a valódi csevegőalkalmazásokban)

#### Az alkalmazás működésének megértése

1. **Az oldal betöltődik** → Lefut a `DOMContentLoaded` esemény → Létrejön a `new ChatApp()`
2. **Lefut a konstruktor** → Lekéri a DOM-elemek hivatkozásait → Beállítja az eseményfigyelőket
3. **A felhasználó beírja az üzenetet** → Megnyomja az Enter billentyűt vagy a Küldés gombra kattint → Lefut a `handleSubmit`
4. **handleSubmit** → Ellenőrzi a bemenetet → Megjeleníti a betöltési állapotot → Meghívja az API-t
5. **Az API válaszol** → Hozzáadja az AI üzenetét a csevegéshez → Újra engedélyezi a felületet
6. **Készen áll a következő üzenetre** → A felhasználó folytathatja a csevegést

Ez az architektúra jól skálázható – könnyedén hozzáadhatsz olyan funkciókat, mint az üzenetszerkesztés, a fájlfeltöltés vagy a többszálú beszélgetések, anélkül, hogy újra kellene írnod az alapszerkezetet.

### 🎯 Pedagógiai ellenőrzőpont: modern frontend-architektúra

**Az architektúra megértése**: Modern JavaScript-minták használatával egy teljes, egyoldalas alkalmazást valósítottál meg. Ez professzionális szintű frontend-fejlesztést jelent.

**Elsajátított kulcsfogalmak**:
- **ES6-os osztályarchitektúra**: Szervezett, karbantartható kódszerkezet
- **Async/await-minták**: Modern aszinkron programozás
- **Eseményvezérelt programozás**: Reszponzív felhasználói felület tervezése
- **Biztonsági bevált gyakorlatok**: XSS-megelőzés és bemenetellenőrzés

**Kapcsolódás az iparághoz**: Az elsajátított minták (osztályalapú architektúra, aszinkron műveletek, DOM-manipuláció) olyan modern keretrendszerek alapját képezik, mint a React, a Vue és az Angular. Ugyanazzal az architekturális szemlélettel fejlesztesz, amelyet éles alkalmazásokban is használnak.

**Gondolatébresztő kérdés**: Hogyan bővítenéd ezt a csevegőalkalmazást több beszélgetés vagy felhasználói hitelesítés kezelésével? Gondold át, milyen architekturális változtatásokra lenne szükség, és hogyan fejlődne az osztályszerkezet.

### A csevegőfelület stílusozása

Most készítsünk CSS-sel egy modern, látványos csevegőfelületet. A jó stílus professzionális megjelenést kölcsönöz az alkalmazásnak, és javítja az általános felhasználói élményt. Modern CSS-funkciókat, például Flexboxot, CSS Gridet és egyéni tulajdonságokat fogunk használni egy reszponzív, hozzáférhető kialakításhoz.

Hozd létre a `styles.css` fájlt ezekkel az átfogó stílusokkal:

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

**A CSS-architektúra megértése:**
- **Egyéni** CSS-tulajdonságokat (változókat) használ az egységes témázás és az egyszerű karbantartás érdekében
- **Flexbox-elrendezést** alkalmaz a reszponzív kialakítás és a megfelelő igazítás érdekében
- **Finom animációkat** tartalmaz az üzenetek megjelenítéséhez, amelyek nem vonják el a figyelmet
- **Vizuálisan megkülönbözteti** a felhasználói üzeneteket, az AI-válaszokat és a hibaállapotokat
- **Támogatja** az asztali és mobileszközökön egyaránt működő reszponzív kialakítást
- **Figyelembe veszi** a hozzáférhetőséget a csökkentett mozgásra vonatkozó beállításokkal és a megfelelő kontrasztaránnyal
- **Támogatja** a sötét módot a felhasználó rendszerbeállításai alapján

### A háttérszolgáltatás URL-címének beállítása

Ha az osztályalapú útmutatót követed, állítsd be a háttérszolgáltatás címét a konstruktorban:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**A háttérszolgáltatás URL-címének meghatározása:**
- **Helyi fejlesztés**: Használd a `http://localhost:5000` értéket, ha az előtér és a háttér is helyben fut
- **Codespaces**: A fenti privát porttovábbítás ugyanazt a címet használja. A [mellékelt frontend](../../../9-chat-project/solution/frontend/app.js) osztálytulajdonság helyett `const BASE_URL` értéket használ; az alapértelmezett beállítása már megfelelő.
- **Éles környezet**: Tárhelyszolgáltatásra történő telepítéskor cseréld le a tényleges domainedre

> 💡 **Tesztelési tipp**: A háttérszolgáltatást közvetlenül is tesztelheted, ha felkeresed a gyökér-URL-címet a böngésződben. A FastAPI-szervered üdvözlőüzenetét kell látnod.



## Tesztelés és üzembe helyezés

Most, hogy elkészítetted az előtér- és a háttérkomponenst is, teszteljük, hogy minden együttműködik-e, és nézzük meg, milyen üzembe helyezési lehetőségekkel oszthatod meg a csevegőasszisztenst másokkal.

### Helyi tesztelési munkafolyamat

A teljes alkalmazás teszteléséhez kövesd ezeket a lépéseket:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**Tesztelés lépésről lépésre:**

1. **Indítsd el a háttérszervert**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **Ellenőrizd, hogy működik-e az API**:
   - Nyisd meg a `http://localhost:5000` címet a böngésződben
   - A FastAPI-szervered üdvözlőüzenetét kell látnod

3. **Nyisd meg az előtéralkalmazást**:
   - Navigálj az előtéralkalmazás könyvtárába
   - Nyisd meg a `index.html` fájlt a webböngésződben
   - Vagy használd a VS Code Live Server bővítményét a kényelmesebb fejlesztési élményért

4. **Teszteld a csevegési funkciót**:
   - Írj be egy üzenetet a beviteli mezőbe
   - Kattints a „Küldés” gombra, vagy nyomd meg az Enter billentyűt
   - Ellenőrizd, hogy az AI megfelelően válaszol-e
   - Nézd meg a böngésző konzolját, hogy vannak-e JavaScript-hibák

### Gyakori problémák elhárítása

| Probléma | Tünetek | Megoldás |
|---------|----------|----------|
| **CORS-hiba** | Az előtér nem éri el a háttérszolgáltatást | Győződj meg róla, hogy a FastAPI CORSMiddleware megfelelően van beállítva |
| **API-kulcshiba** | 401-es jogosulatlan választ ad | Ellenőrizd a `LLM_API_KEY` környezeti változót |
| **A kapcsolat visszautasítva** | Hálózati hibák az előtérben | Ellenőrizd a háttérszolgáltatás URL-címét, és hogy fut-e a FastAPI-szerver |
| **Nincs AI-válasz** | Üres vagy hibás válaszok | Ellenőrizd a háttérszolgáltatás naplóit az API-kvótával vagy a hitelesítéssel kapcsolatos problémákért |

**Gyakori hibakeresési lépések:**
- **Ellenőrizd** a böngésző fejlesztői eszközeinek konzolját JavaScript-hibák után kutatva
- **Győződj meg róla**, hogy a Hálózat lap sikeres API-kéréseket és -válaszokat mutat
- **Ellenőrizd** a háttérszolgáltatás termináljának kimenetét Python-hibák és API-problémák után kutatva
- **Győződj meg róla**, hogy a környezeti változók megfelelően betöltődnek és elérhetők

## 📈 Az AI-alkalmazás-fejlesztési készségeid fejlődése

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

**🎓 Végzési mérföldkő**: Sikeresen felépítettél egy teljes, AI-alapú alkalmazást, ugyanazokkal a technológiákkal és architekturális mintákkal, amelyek a modern AI-asszisztenseket működtetik. Ezek a készségek a hagyományos webfejlesztés és a legkorszerűbb AI-integráció metszetét képviselik.

**🔄 Következő szintű képességek**:
- Készen állsz a fejlett AI-keretrendszerek (LangChain, LangGraph) felfedezésére
- Felkészültél a multimodális AI-alkalmazások (szöveg, kép, hang) fejlesztésére
- Felkészültél vektoradatbázisok és információ-visszakereső rendszerek megvalósítására
- Megteremtetted a gépi tanulás és az AI-modellek finomhangolásának alapjait

## GitHub Copilot Agent-kihívás 🚀

A következő kihívás teljesítéséhez használd az Agent módot:

**Leírás:** Bővítsd a csevegőasszisztenst a beszélgetési előzmények és az üzenetek megőrzésének hozzáadásával. Ez a kihívás segít megérteni, hogyan kell kezelni az állapotot a csevegőalkalmazásokban, és hogyan lehet adattárolást megvalósítani a jobb felhasználói élmény érdekében.

**Utasítás:** Módosítsd a csevegőalkalmazást úgy, hogy a munkamenetek között is megőrződő beszélgetési előzményeket tartalmazzon. Adj hozzá funkciót a csevegőüzenetek helyi tárhelyre mentéséhez, a beszélgetési előzmények oldalbetöltéskori megjelenítéséhez, valamint egy „Előzmények törlése” gombot. Valósíts meg gépelésjelzőket és időbélyegeket is, hogy élethűbb legyen a csevegési élmény.

Itt tudhatsz meg többet az [ügynökmódról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode).

## Feladat: Építsd meg a személyes AI-asszisztensedet

Most elkészíted a saját AI-asszisztensedet. Ahelyett, hogy egyszerűen lemásolnád az útmutató kódját, most alkalmazhatod a tanultakat, miközben saját érdeklődésedet és felhasználási eseteidet tükröző megoldást építesz.

### Projektkövetelmények

Hozzuk létre a projektedet tiszta, rendezett szerkezettel:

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

### Alapvető megvalósítási feladatok

**Háttérfejlesztés:**
- **Vedd** a FastAPI-kódunkat, és alakítsd a saját igényeidhez
- **Hozz létre** egyedi AI-személyiséget – például egy segítőkész főzőasszisztenst, egy kreatív írópartnert vagy egy tanulótársat
- **Adj hozzá** megbízható hibakezelést, hogy az alkalmazás ne omoljon össze, ha valami hiba történik
- **Írj** egyértelmű dokumentációt mindenkinek, aki meg szeretné érteni az API működését

**Frontendfejlesztés:**
- **Építs** intuitív és barátságos csevegőfelületet
- **Írj** letisztult, modern JavaScriptet, amelyet büszkén mutatnál meg más fejlesztőknek
- **Tervezd meg** az AI-személyiségedet tükröző egyéni stílust – vidám és színes? Letisztult és minimalista? Teljesen rajtad múlik!
- **Gondoskodj róla**, hogy telefonon és számítógépen is jól működjön

**Személyre szabási követelmények:**
- **Válassz** egyedi nevet és személyiséget az AI-asszisztensednek – olyat, amely tükrözi az érdeklődésedet vagy a megoldani kívánt problémákat
- **Szabd testre** a vizuális megjelenést úgy, hogy illeszkedjen az asszisztensed hangulatához
- **Írj** meggyőző üdvözlőüzenetet, amely arra ösztönzi az embereket, hogy csevegni kezdjenek
- **Teszteld** az asszisztensedet különböző típusú kérdésekkel, hogy lásd, hogyan válaszol

### Továbbfejlesztési ötletek (nem kötelező)

Szeretnéd magasabb szintre emelni a projektedet? Íme néhány izgalmas ötlet, amelyet kipróbálhatsz:

| Funkció | Leírás | Gyakorolható készségek |
|---------|-------------|------------------------|
| **Üzenetelőzmények** | A beszélgetések megőrzése az oldal frissítése után is | localStorage használata, JSON-kezelés |
| **Gépelésjelzők** | Az „AI éppen gépel...” felirat megjelenítése a válaszra várakozás közben | CSS-animációk, aszinkron programozás |
| **Üzenetek időbélyegei** | Annak megjelenítése, hogy mikor küldték az egyes üzeneteket | Dátum- és időformázás, UX-tervezés |
| **Csevegés exportálása** | Lehetővé tenni a felhasználóknak a beszélgetés letöltését | Fájlkezelés, adatexportálás |
| **Témaváltás** | Világos/sötét mód kapcsolója | CSS-változók, felhasználói beállítások |
| **Hangbevitel** | Beszéd-szöveggé alakító funkció hozzáadása | Webes API-k, hozzáférhetőség |

### Tesztelés és dokumentáció

**Minőségbiztosítás:**
- **Teszteld** az alkalmazásodat különféle bemeneti típusokkal és szélső esetekkel
- **Ellenőrizd**, hogy a reszponzív elrendezés különböző képernyőméreteken is működik
- **Vizsgáld meg** a hozzáférhetőséget billentyűzetes navigációval és képernyőolvasókkal
- **Ellenőrizd**, hogy a HTML és a CSS megfelel-e a szabványoknak

**Dokumentációs követelmények:**
- **Írj** egy README.md fájlt, amely bemutatja a projektedet és leírja az indítását
- **Mellékelj** képernyőképeket a működő csevegőfelületedről
- **Dokumentáld** az általad hozzáadott egyedi funkciókat vagy testreszabásokat
- **Adj meg** világos beállítási útmutatót más fejlesztők számára

### Beadási útmutató

**A projekt leadandó elemei:**
1. Teljes projektmappa az összes forráskóddal
2. README.md fájl a projekt leírásával és a beállítási útmutatóval
3. Képernyőképek, amelyek bemutatják működés közben a csevegőasszisztenst
4. Rövid összefoglaló arról, hogy mit tanultál és milyen kihívásokkal szembesültél

**Értékelési szempontok:**
- **Funkcionalitás**: A csevegőasszisztens az elvárásoknak megfelelően működik?
- **Kódminőség**: A kód jól szervezett, kommentelt és karbantartható?
- **Dizájn**: A felület látványos és felhasználóbarát?
- **Kreativitás**: Mennyire egyedi és személyre szabott a megvalósításod?
- **Dokumentáció**: Világos és teljes a beállítási útmutató?

> 💡 **Sikeres tipp**: Először az alapvető követelményekkel foglalkozz, majd adj hozzá fejlesztéseket, ha már minden működik. A fejlett funkciók hozzáadása előtt összpontosíts egy kiforrott alapélmény megteremtésére.

## Megoldás

[Megoldás](./solution/README.md)

## Bónuszfeladatok

Készen állsz arra, hogy a következő szintre emeld az AI-asszisztensedet? Próbáld ki ezeket a haladó feladatokat, amelyek elmélyítik az AI-integrációval és a webfejlesztéssel kapcsolatos ismereteidet.

### A személyiség testreszabása

Az igazi varázslat akkor kezdődik, amikor egyedi személyiséget adsz az AI-asszisztensednek. Kísérletezz különböző rendszerpromptokkal, hogy specializált asszisztenseket hozz létre:

**Példa professzionális asszisztensre:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**Példa kreatív írási segédre:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**Példa technikai mentorra:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### Frontend-fejlesztések

Alakítsd át a csevegőfelületedet ezekkel a vizuális és funkcionális fejlesztésekkel:

**Fejlett CSS-funkciók:**
- **Valósíts meg** gördülékeny üzenetanimációkat és átmeneteket
- **Adj hozzá** egyedi csevegőbuborék-dizájnt CSS-alakzatokkal és színátmenetekkel
- **Készíts** gépelést jelző animációt arra az időre, amikor az AI „gondolkodik”
- **Tervezz** emoji-reakciókat vagy üzenetértékelő rendszert

**JavaScript-fejlesztések:**
- **Adj hozzá** billentyűparancsokat (Ctrl+Enter az üzenet elküldéséhez, Escape a beviteli mező ürítéséhez)
- **Valósíts meg** üzenetkeresési és -szűrési funkciókat
- **Készíts** beszélgetésexportáló funkciót (letöltés szövegként vagy JSON-ként)
- **Adj hozzá** automatikus mentést a localStorage-ba az üzenetek elvesztésének megelőzésére

### Fejlett AI-integráció

**Többféle AI-személyiség:**
- **Készíts** legördülő menüt a különböző AI-személyiségek közötti váltáshoz
- **Mentsd el** a felhasználó által előnyben részesített személyiséget a localStorage-ba
- **Valósíts meg** kontextusváltást, amely megőrzi a beszélgetés menetét

**Intelligens válaszfunkciók:**
- **Adj hozzá** beszélgetési kontextus felismerését (az AI emlékszik a korábbi üzenetekre)
- **Valósíts meg** a beszélgetés témáján alapuló intelligens javaslatokat
- **Készíts** gyorsválasz-gombokat a gyakori kérdésekhez

> 🎯 **Tanulási cél**: Ezek a bónuszfeladatok segítenek megérteni az éles alkalmazásokban használt fejlett webfejlesztési mintákat és AI-integrációs technikákat.

## Összefoglalás és következő lépések

Gratulálunk! Sikeresen felépítettél a semmiből egy teljes, AI-alapú csevegőasszisztenst. Ez a projekt gyakorlati tapasztalatot adott a modern webfejlesztési technológiák és az AI-integráció terén – ezek a készségek egyre értékesebbek a mai technológiai világban.

### Amit megvalósítottál

A lecke során több kulcsfontosságú technológiát és fogalmat sajátítottál el:

**Backendfejlesztés:**
- **Integráltál** egy AI-modellszolgáltatót (Microsoft Foundry vagy Ollama) az AI-funkciók biztosításához
- **Készítettél** egy RESTful API-t FastAPI használatával, megfelelő hibakezeléssel
- **Megvalósítottad** a biztonságos hitelesítést környezeti változók használatával
- **Beállítottad** a CORS-t a frontend és a backend közötti, különböző eredetű kérésekhez

**Frontendfejlesztés:**
- **Létrehoztál** egy reszponzív csevegőfelületet szemantikus HTML használatával
- **Megvalósítottad** a modern JavaScriptet async/awaittel és osztályalapú architektúrával
- **Megterveztél** egy vonzó felhasználói felületet CSS Griddel, Flexboxszal és animációkkal
- **Hozzáadtál** hozzáférhetőségi funkciókat és reszponzív tervezési alapelveket

**Full-stack integráció:**
- **Összekapcsoltad** a frontendet és a backendet HTTP API-hívásokkal
- **Kezelted** a valós idejű felhasználói interakciókat és az aszinkron adatáramlást
- **Megvalósítottad** a hibakezelést és a felhasználói visszajelzéseket az egész alkalmazásban
- **Tesztelted** a teljes alkalmazás munkafolyamatát a felhasználói beviteltől az AI válaszáig

### Főbb tanulási eredmények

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

Ez a projekt bevezetett az AI-alapú alkalmazások készítésének alapjaiba, amelyek a webfejlesztés jövőjét jelentik. Most már érted, hogyan integrálhatók az AI-képességek hagyományos webalkalmazásokba, hogy intelligensnek és reszponzívnak tűnő, vonzó felhasználói élményeket hozz létre.

### Szakmai alkalmazások

Az ebben a leckében elsajátított készségek közvetlenül hasznosíthatók a modern szoftverfejlesztői karrierben:

- **Full-stack webfejlesztés** modern keretrendszerek és API-k használatával
- **AI-integráció** webalkalmazásokban és mobilalkalmazásokban
- **API-tervezés és -fejlesztés** mikroszolgáltatás-architektúrákhoz
- **Felhasználói felületek fejlesztése**, a hozzáférhetőségre és a reszponzív megjelenésre összpontosítva
- **DevOps-gyakorlatok**, beleértve a környezet konfigurálását és az üzembe helyezést

### Folytasd az AI-fejlesztési utadat

**A tanulás következő lépései:**
- **Fedezz fel** fejlettebb AI-modelleket és API-kat (GPT-4, Claude, Gemini)
- **Ismerd meg** a prompttervezési technikákat a jobb AI-válaszokért
- **Tanulmányozd** a beszélgetéstervezés és a chatbotok felhasználói élményének alapelveit
- **Vizsgáld meg** az AI-biztonságot, az etikát és a felelős AI-fejlesztési gyakorlatokat
- **Építs** összetettebb alkalmazásokat beszélgetésmemóriával és kontextusfelismeréssel

**Haladó projektötletek:**
- Többfelhasználós csevegőszobák AI-alapú moderálással
- AI-alapú ügyfélszolgálati chatbotok
- Személyre szabott tanulást biztosító oktatási asszisztensek
- Különböző AI-személyiségű kreatív írást segítő társak
- Fejlesztőknek szánt műszaki dokumentációs asszisztensek

## Kezdés a GitHub Codespaces használatával

Szeretnéd kipróbálni ezt a projektet egy felhőalapú fejlesztői környezetben? A GitHub Codespaces teljes fejlesztői környezetet biztosít a böngésződben, így ideális AI-alkalmazások kipróbálásához helyi beállítások nélkül.

### A fejlesztői környezet beállítása

**1. lépés: Hozd létre a sablonból**
- **Nyisd meg** a [Web Dev For Beginners tárolót](https://github.com/microsoft/Web-Dev-For-Beginners)
- **Kattints** a jobb felső sarokban a „Sablon használata” gombra (győződj meg róla, hogy be vagy jelentkezve a GitHubra)

![A sablonból való létrehozás felülete a zöld „Sablon használata” gombbal](../../../translated_images/hu/template.67ad477109d29a2b.webp)

**2. lépés: Indítsd el a Codespaces szolgáltatást**
- **Nyisd meg** az újonnan létrehozott tárolódat
- **Kattints** a zöld „Code” gombra, majd válaszd a „Codespaces” lehetőséget
- **Válaszd** a „Codespace létrehozása a main ágon” lehetőséget a fejlesztői környezet elindításához

![A Codespace létrehozására szolgáló felület a felhőalapú fejlesztői környezet indítási lehetőségeivel](../../../translated_images/hu/codespace.bcecbdf5d2747d3d.webp)

**3. lépés: A környezet konfigurálása**
A Codespace betöltése után hozzáférsz a következőkhöz:
- **Előre telepítve:** Python, Node.js és minden szükséges fejlesztői eszköz
- **VS Code-felület** webfejlesztési bővítményekkel
- **Terminálhozzáférés** a backend- és frontendkiszolgálók futtatásához
- **Porttovábbítás** az alkalmazások teszteléséhez

**4. lépés: Add meg az AI-szolgáltató beállításait**
A Codespaces nem biztosít számodra AI-kulcsot. Add hozzá az `LLM_BASE_URL`, az `LLM_API_KEY` és az `LLM_MODEL` értékeket [Codespaces-titkokként](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces), vagy helyezd el őket a backend `.env` fájljában. Ha Ollamát használsz, annak a backendeddel azonos helyen kell futnia, ezért a Microsoft Foundry használata általában egyszerűbb egy Codespace-ben.

**Amit a Codespaces biztosít:**
- **Kiküszöböli** a helyi környezet beállításával és konfigurálásával járó problémákat
- **Egységes** fejlesztői környezetet biztosít különböző eszközökön
- **Tartalmaz** előre konfigurált webfejlesztési eszközöket és bővítményeket
- **Zökkenőmentes** GitHub-integrációt kínál a verziókezeléshez és az együttműködéshez

> 🚀 **Profi tipp**: A Codespaces tökéletes AI-alkalmazások tanulásához és prototípus-készítéséhez, mivel automatikusan kezeli az összetett környezetbeállítást, így a konfigurációs problémák elhárítása helyett az építésre és a tanulásra összpontosíthatsz.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->