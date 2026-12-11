# Mfumo wa AI

Umewahi kuhisi kulemewa unapojaribu kuunda programu za AI kuanzia mwanzo? Hauko peke yako! Mifumo ya AI ni kama kuwa na kisu cha kijeshi cha Uswisi kwa ajili ya ukuzaji wa AI — ni zana zenye nguvu zinazoweza kukuokoa muda na kukuepusha na usumbufu unapounda programu mahiri. Fikiria mfumo wa AI kama maktaba iliyopangwa vizuri: hutoa vipengele vilivyojengwa tayari, API zilizosanifishwa na dhahania mahiri ili uweze kuzingatia kutatua matatizo badala ya kuhangaika na maelezo ya utekelezaji.

Katika somo hili, tutachunguza jinsi mifumo kama LangChain inavyoweza kubadilisha kazi za ujumuishaji wa AI zilizokuwa changamano na kuzifanya kuwa msimbo safi na rahisi kusoma. Utajifunza jinsi ya kukabiliana na changamoto za ulimwengu halisi kama vile kufuatilia mazungumzo, kutekeleza miito ya zana na kutumia miundo mbalimbali ya AI kupitia kiolesura kimoja kilichounganishwa.

Kufikia mwisho wa somo hili, utajua wakati wa kutumia mifumo badala ya miito ya API ghafi, jinsi ya kutumia dhahania zake kwa ufanisi na jinsi ya kuunda programu za AI zilizo tayari kutumika katika ulimwengu halisi. Hebu tuchunguze mifumo ya AI inaweza kufanya nini kwa miradi yako.

## ⚡ Unachoweza Kufanya Katika Dakika 5 Zijazo

**Njia ya Kuanza Haraka kwa Waendelezaji Wenye Shughuli**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **Dakika ya 1**: Sakinisha LangChain: `pip install langchain langchain-openai`
- **Dakika ya 2**: Weka `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL` kwa mtoa huduma wa modeli yako (tazama [Kuunganisha kwenye modeli ya AI](#connecting-to-an-ai-model)) na uingize mteja wa ChatOpenAI
- **Dakika ya 3**: Unda mazungumzo rahisi yenye ujumbe wa mfumo na wa binadamu
- **Dakika ya 4**: Ongeza zana ya msingi (kama vile chaguo la kukokotoa la kujumlisha) na uone miito ya zana za AI
- **Dakika ya 5**: Jione tofauti kati ya miito ya API ghafi na dhahania ya mfumo

**Msimbo wa Jaribio la Haraka**:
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

**Kwa Nini Hili Ni Muhimu**: Katika dakika 5, utajionea jinsi mifumo ya AI inavyobadilisha ujumuishaji changamano wa AI na kuwa miito rahisi ya mbinu. Huu ndio msingi unaowezesha programu za AI za uzalishaji.

## Kwa nini uchague mfumo?

Kwa hiyo uko tayari kuunda programu ya AI — vizuri sana! Lakini jambo ni hili: una njia kadhaa tofauti unazoweza kuchagua, na kila moja ina faida na hasara zake. Ni kama kuchagua kutembea, kuendesha baiskeli au kuendesha gari ili kufika mahali fulani — zote zitakufikisha huko, lakini uzoefu (na juhudi) utakuwa tofauti kabisa.

Hebu tuchambue njia tatu kuu za kuunganisha AI katika miradi yako:

| Mbinu | Faida | Inafaa Zaidi Kwa | Mambo ya Kuzingatia |
|----------|------------|----------|--------------|
| **Maombi ya HTTP ya Moja kwa Moja** | Udhibiti kamili, hakuna vitegemezi | Maswali rahisi, kujifunza misingi | Msimbo mrefu zaidi, ushughulikiaji wa makosa kwa mikono |
| **Ujumuishaji wa SDK** | Msimbo wa msingi mchache, uboreshaji mahususi kwa modeli | Programu zinazotumia modeli moja | Umewekewa mipaka ya watoa huduma mahususi |
| **Mifumo ya AI** | API iliyounganishwa, dhahania zilizojengewa ndani | Programu zinazotumia modeli nyingi, mtiririko changamano wa kazi | Muda wa kujifunza, uwezekano wa dhahania kupita kiasi |

### Faida za Mfumo kwa Vitendo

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

**Kwa nini mifumo ni muhimu:**
- **Huunganisha** watoa huduma wengi wa AI katika kiolesura kimoja
- **Hushughulikia** kumbukumbu ya mazungumzo kiotomatiki
- **Hutoa** zana zilizotayarishwa kwa kazi za kawaida kama vile uwekaji wa vekta na miito ya chaguo za kukokotoa
- **Hudhibiti** ushughulikiaji wa makosa na mantiki ya kujaribu tena
- **Hubadilisha** mtiririko changamano wa kazi na kuwa miito ya mbinu inayosomeka

> 💡 **Dokezo la Kitaalamu**: Tumia mifumo unapobadilisha kati ya miundo tofauti ya AI au unapounda vipengele changamano kama vile mawakala, kumbukumbu au miito ya zana. Tumia API za moja kwa moja unapojifunza misingi au kuunda programu rahisi zenye lengo maalumu.

**Jambo la msingi**: Kama kuchagua kati ya zana maalumu za fundi na karakana kamili, jambo muhimu ni kuchagua zana inayofaa kwa kazi. Mifumo hufaulu katika programu changamano zenye vipengele vingi, ilhali API za moja kwa moja hufanya kazi vizuri kwa matumizi ya moja kwa moja.

## 🗺️ Safari Yako ya Kujifunza Umahiri wa Mifumo ya AI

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

**Unakoelekea Katika Safari Yako**: Mwisho wa somo hili, utakuwa umebobea katika ukuzaji wa mifumo ya AI na utaweza kuunda programu za AI za kisasa, zilizo tayari kwa uzalishaji, zinazoweza kushindana na visaidizi vya kibiashara vya AI.

## Utangulizi

Katika somo hili, tutajifunza:

- Kutumia mfumo wa kawaida wa AI.
- Kushughulikia matatizo ya kawaida kama vile mazungumzo ya gumzo, matumizi ya zana, kumbukumbu na muktadha.
- Kutumia haya kujenga programu za AI.

## 🧠 Mfumo wa Mazingira wa Ukuzaji wa Mfumo wa AI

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

**Kanuni ya Msingi**: Mifumo ya AI huficha utata huku ikitoa dhahania zenye nguvu za usimamizi wa mazungumzo, ujumuishaji wa zana na uchakataji wa nyaraka, na kuwawezesha waendelezaji kuunda programu za kisasa za AI kwa msimbo safi na rahisi kudumisha.

## Kidokezo chako cha kwanza cha AI

Tuanze na misingi kwa kuunda programu yako ya kwanza ya AI inayotuma swali na kupokea jibu. Kama Archimedes alivyogundua kanuni ya kusukumwa kwa maji alipokuwa kwenye beseni lake, wakati mwingine uchunguzi rahisi zaidi huleta maarifa yenye nguvu zaidi — na mifumo hurahisisha kupata maarifa haya.

### Kuunganisha kwenye modeli ya AI

Darasa la `ChatOpenAI` la LangChain hufanya kazi na huduma yoyote inayotumia API ya OpenAI, kwa hiyo unachagua mahali ambapo modeli yako itaendeshwa na kuueleza msimbo kupitia vigezo vitatu vya mazingira:

| Kigezo | Kinachohifadhiwa |
|----------|---------------|
| `LLM_BASE_URL` | Anwani ya huduma ya modeli |
| `LLM_API_KEY` | Ufunguo unaothibitisha kuwa unaruhusiwa kuitumia |
| `LLM_MODEL` | Modeli ya kuwasiliana nayo |

Tumia Python 3.12 au toleo jipya zaidi. Ikiwa huna usajili au nafasi ya kutosha kwenye diski kwa modeli ya Ollama, anza na [zoezi la mwangwi wa ndani](./solution/README.md#practice-without-a-model). Unaweza kujaribu maombi na historia ya mazungumzo bila GPU au ufunguo wa API. Ili kutoa majibu mapya au kuruhusu modeli ichague zana, tumia mmoja wa watoa huduma walio hapa chini.

> ℹ️ Somo hili lilikuwa likitumia GitHub Models. [GitHub ilisitisha GitHub Models mnamo Julai 30, 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) na inapendekeza Microsoft Foundry badala yake.

**Chaguo la 1: Microsoft Foundry (winguni).** Unahitaji usajili wa Azure, na matumizi ya modeli yanaweza kutozwa, kwa hiyo angalia bei na viwango vya juu vya matumizi ya modeli unayoweka.

1. Nenda kwenye [Microsoft Foundry](https://ai.azure.com/) na uunde (au ufungue) mradi.
2. Fungua [katalogi ya modeli](https://ai.azure.com/catalog/models) na uweke modeli ya gumzo, kwa mfano `gpt-5-mini`.
3. Kwenye ukurasa wa **Muhtasari** wa mradi, nakili **endpoint** na **ufunguo wa API**.
4. Weka vigezo. Tumia jina la rasilimali yako kwenye URL na jina la uwekaji wako kama modeli:

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**Chaguo la 2: Ollama (bure, inaendeshwa kwenye kompyuta yako).** Huhitaji akaunti wala ufunguo, lakini kompyuta yako ndiyo hufanya kazi, kwa hiyo majibu huwa ya polepole zaidi kwenye mashine zisizo na GPU yenye nguvu.

1. Sakinisha [Ollama](https://ollama.com/).
2. Pakua modeli inayotumia miito ya zana: `ollama pull gemma4:e4b`
3. Weka vigezo. Ollama hupuuza ufunguo, lakini mteja bado anauhitaji:

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

Kwenye Windows PowerShell, tumia `$env:LLM_MODEL="gemma4:e4b"` (na kadhalika) badala ya `export`. Katika GitHub Codespaces, unaweza kuzihifadhi kama [siri za Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) ili ziwekwe kila mara.

Kwa kuwa sasa vigezo vimewekwa, unahitaji mistari michache tu ili kuanza gumzo:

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

**Hebu tuchambue kinachotokea hapa:**
- **Huunda** mteja wa LangChain kwa kutumia darasa la `ChatOpenAI` — huu ndio mlango wako wa kuingia kwenye AI!
- **Husanidi** muunganisho kwa mtoa huduma wa modeli yako kwa kutumia ufunguo wako wa API, uliosomwa kutoka kwenye kigezo cha mazingira ili usionekane kamwe kwenye msimbo wako
- **Hutaja** modeli ya AI ya kutumia (`LLM_MODEL`, kama vile `gpt-5-mini`) — fikiria hili kama kuchagua msaidizi wako wa AI
- **Hutuma** swali lako kwa kutumia mbinu ya `invoke()` — hapa ndipo uchawi hutokea
- **Hutoa** na kuonyesha jibu — na tazama, sasa unazungumza na AI!

> 🔧 **Dokezo la Usanidi**: Ukiona `KeyError: 'LLM_API_KEY'` (au jina jingine la `LLM_`), kigezo hicho hakijawekwa kwenye terminal unayotumia. Kiweke tena kama ilivyoonyeshwa kwenye [Kuunganisha kwenye modeli ya AI](#connecting-to-an-ai-model).

**Matokeo yanayotarajiwa:**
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

## Kujenga AI ya mazungumzo

Mfano huo wa kwanza unaonyesha misingi, lakini ni mazungumzo ya mara moja tu — unauliza swali, unapata jibu, na basi. Katika programu halisi, ungependa AI yako ikumbuke kile ambacho mmekuwa mkijadili, kama vile Watson na Holmes walivyojenga mazungumzo yao ya uchunguzi kadiri muda ulivyopita.

Hapa ndipo LangChain huwa na manufaa hasa. Hutoa aina mbalimbali za ujumbe zinazosaidia kupanga mazungumzo na kukuwezesha kuipa AI yako utu. Utakuwa ukijenga uzoefu wa gumzo unaohifadhi muktadha na tabia.

### Kuelewa aina za ujumbe

Fikiria aina hizi za ujumbe kama "kofia" tofauti ambazo washiriki huvaa wanapozungumza. LangChain hutumia madarasa tofauti ya ujumbe kufuatilia nani anasema nini:

| Aina ya Ujumbe | Kusudi | Mfano wa Matumizi |
|--------------|---------|------------------|
| `SystemMessage` | Hufafanua utu na tabia ya AI | "Wewe ni msaidizi wa uandishi wa msimbo mwenye msaada" |
| `HumanMessage` | Huwakilisha ingizo la mtumiaji | "Eleza jinsi chaguo za kukokotoa zinavyofanya kazi" |
| `AIMessage` | Huhifadhi majibu ya AI | Majibu ya awali ya AI katika mazungumzo |

### Kuunda mazungumzo yako ya kwanza

Hebu tuunde mazungumzo ambapo AI yetu inachukua jukumu maalumu. Tutaifanya iwe Kapteni Picard — mhusika anayejulikana kwa hekima yake ya kidiplomasia na uongozi:

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**Kuchambua usanidi huu wa mazungumzo:**
- **Huanzisha** jukumu na utu wa AI kupitia `SystemMessage`
- **Hutoa** swali la kwanza la mtumiaji kupitia `HumanMessage`
- **Huunda** msingi wa mazungumzo yenye zamu nyingi

Msimbo kamili wa mfano huu unaonekana hivi:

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

Unapaswa kuona matokeo yanayofanana na:

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

Ili kudumisha mwendelezo wa mazungumzo (badala ya kuweka upya muktadha kila mara), unahitaji kuendelea kuongeza majibu kwenye orodha yako ya ujumbe. Kama vile mapokeo ya mdomo yaliyohifadhi hadithi kwa vizazi vingi, mbinu hii hujenga kumbukumbu ya kudumu:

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

Inapendeza sana, sivyo? Kinachotokea hapa ni kwamba tunaita LLM mara mbili — kwanza kwa kutumia jumbe zetu mbili za mwanzo pekee, kisha tena kwa kutumia historia kamili ya mazungumzo. Ni kana kwamba AI inafuatilia mazungumzo yetu!

Unapoendesha msimbo huu, utapata jibu la pili linalofanana na:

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

Nitachukulia hilo kama “labda” ;)

## Majibu ya mtiririko

Umewahi kuona jinsi ChatGPT inavyoonekana "kuandika" majibu yake kwa wakati halisi? Huo ndio mtiririko ukifanya kazi. Kama kumtazama mpigaji hodari wa kalamu akifanya kazi — kuona herufi zikijitokeza hatua kwa hatua badala ya kutokea mara moja — mtiririko hufanya mwingiliano uonekane wa kawaida zaidi na hutoa mrejesho wa papo hapo.

### Kutekeleza mtiririko kwa kutumia LangChain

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

**Kwa nini mtiririko ni mzuri:**
- **Huonyesha** maudhui yanapoundwa — hakuna kusubiri kwa wasiwasi tena!
- **Hufanya** watumiaji wahisi kuwa kuna jambo linaloendelea
- **Huonekana** kuwa wa kasi zaidi, hata kama kiufundi sivyo
- **Huwaruhusu** watumiaji kuanza kusoma wakati AI bado "inafikiri"

> 💡 **Dokezo la Uzoefu wa Mtumiaji**: Mtiririko hung'aa hasa unaposhughulika na majibu marefu kama vile maelezo ya msimbo, uandishi bunifu au mafunzo ya kina. Watumiaji wako watapenda kuona maendeleo badala ya kutazama skrini tupu!

### 🎯 Tathmini ya Kialimu: Faida za Dhahania za Mfumo

**Simama Utafakari**: Umejionea nguvu ya dhahania za mifumo ya AI. Linganisha ulichojifunza na miito ya API ghafi kutoka katika masomo yaliyopita.

**Tathmini Fupi ya Kujipima**:
- Je, unaweza kueleza jinsi LangChain inavyorahisisha usimamizi wa mazungumzo ikilinganishwa na ufuatiliaji wa ujumbe kwa mikono?
- Kuna tofauti gani kati ya mbinu za `invoke()` na `stream()`, na ungetumia kila moja lini?
- Mfumo wa aina za ujumbe wa mfumo huu huboresha vipi mpangilio wa msimbo?

**Uhusiano na Ulimwengu Halisi**: Miundo ya dhahania uliyojifunza (aina za ujumbe, violesura vya mtiririko, kumbukumbu ya mazungumzo) hutumiwa katika kila programu kuu ya AI — kuanzia kiolesura cha ChatGPT hadi usaidizi wa uandishi wa msimbo wa GitHub Copilot. Unajifunza miundo ileile ya usanifu inayotumiwa na timu za kitaalamu za ukuzaji wa AI.

**Swali la Changamoto**: Ungeundaje dhahania ya mfumo ya kushughulikia watoa huduma mbalimbali wa modeli za AI (OpenAI, Anthropic, Google) kwa kutumia kiolesura kimoja? Fikiria faida na mambo ya kuzingatia.

## Violezo vya vidokezo

Violezo vya vidokezo hufanya kazi kama miundo ya balagha iliyotumiwa katika hotuba za kitamaduni — fikiria jinsi Cicero angebadilisha mtindo wake wa hotuba kwa hadhira tofauti huku akidumisha muundo uleule wa kushawishi. Vinakuruhusu kuunda vidokezo vinavyoweza kutumika tena, ambapo unaweza kubadilisha vipande mbalimbali vya taarifa bila kuandika upya kila kitu kuanzia mwanzo. Mara tu unapoweka kiolezo, unajaza tu vigezo kwa thamani zozote unazohitaji.

### Kuunda vidokezo vinavyoweza kutumika tena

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

**Kwa nini utapenda kutumia violezo:**
- **Huweka** vidokezo vyako vikiwa thabiti katika programu yako yote
- **Hakuna tena** kuunganisha mifuatano ya maandishi ovyo — ni vigezo safi na rahisi tu
- **AI yako** hutenda kwa namna inayotabirika kwa sababu muundo unabaki uleule
- **Masasisho** ni rahisi sana — badilisha kiolezo mara moja, na kinarekebishwa kila mahali

## Matokeo yenye muundo

Umewahi kufadhaika unapojaribu kuchanganua majibu ya AI yanayorejeshwa kama maandishi yasiyo na muundo? Matokeo yenye muundo ni kama kuifundisha AI yako kufuata mbinu ya kimfumo iliyotumiwa na Linnaeus katika uainishaji wa viumbe hai—yaliyopangwa, yanayotabirika na rahisi kutumia. Unaweza kuomba JSON, miundo mahususi ya data au umbizo lolote unalohitaji.

### Kufafanua skima za matokeo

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

**Kwa nini matokeo yenye muundo ni mageuzi makubwa:**
- **Hakuna tena** kubahatisha utapata umbizo gani—ni thabiti kila mara
- **Huunganika** moja kwa moja na hifadhidata na API zako bila kazi ya ziada
- **Hutambua** majibu yasiyo ya kawaida ya AI kabla hayajaharibu programu yako
- **Hufanya** msimbo wako kuwa safi zaidi kwa sababu unajua hasa unachofanyia kazi

## Kuita zana

Sasa tunafikia mojawapo ya vipengele vyenye nguvu zaidi: zana. Hivi ndivyo unavyoipa AI yako uwezo wa kutekeleza mambo kwa vitendo zaidi ya mazungumzo. Kama vile vyama vya mafundi vya enzi za kati vilivyobuni zana maalumu kwa kazi mahususi za ufundi, unaweza kuiwezesha AI yako kwa zana maalumu. Unaeleza zana zinazopatikana, na mtu anapoomba kitu kinacholingana na mojawapo, AI yako inaweza kuchukua hatua. 

### Kutumia Python

Tuongeze zana kadhaa kama ifuatavyo:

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

Basi, kinachoendelea hapa ni nini? Tunaunda ramani ya zana inayoitwa `add`. Kwa kurithi kutoka kwa `TypedDict` na kutumia aina hizo maridadi za `Annotated` kwa ajili ya `a` na `b`, tunaipa LLM picha iliyo wazi ya kazi ya zana hii na mahitaji yake. Kamusi ya `functions` ni kama kisanduku chetu cha zana—inaueleza msimbo wetu hasa cha kufanya AI inapoamua kutumia zana fulani.

Sasa tuone jinsi ya kuita LLM kwa kutumia zana hii:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

Hapa tunaita `bind_tools` kwa kutumia safu yetu ya `tools`, na hivyo LLM `llm_with_tools` sasa inafahamu zana hii.

Ili kutumia LLM hii mpya, tunaweza kuandika msimbo ufuatao:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Sasa tunapoiita `invoke` kwenye llm hii mpya yenye zana, huenda sifa ya `tool_calls` ikajazwa. Ikiwa ndivyo, kila zana iliyotambuliwa ina sifa ya `name` na `args` zinazoonyesha ni zana ipi inayopaswa kuitwa na kwa hoja zipi. Msimbo kamili unaonekana hivi:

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

Ukiendesha msimbo huu, unapaswa kuona matokeo yanayofanana na haya:

```text
TOOL CALL:  15
CONTENT: 
```

AI ilichunguza "What is 3 + 12" na kutambua kuwa hili ni jukumu la zana ya `add`. Kama vile mkutubi stadi anavyojua rejeleo gani la kushauriana kulingana na aina ya swali lililoulizwa, AI ilifanya uamuzi huu kwa kutegemea jina la zana, maelezo yake na vipimo vya sehemu zake. Jibu la 15 linatokana na kamusi yetu ya `functions` kuendesha zana:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### Zana ya kuvutia zaidi inayopiga API ya wavuti

Kuongeza nambari kunaonyesha dhana hii, lakini zana halisi kwa kawaida hufanya shughuli changamano zaidi, kama vile kupiga API za wavuti. Tupanue mfano wetu ili AI ichukue maudhui kutoka kwenye intaneti—sawa na jinsi waendeshaji wa telegrafu walivyounganisha maeneo ya mbali hapo zamani:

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

Sasa ukiendesha msimbo huu utapata jibu linalosema kitu kama:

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

Huu hapa msimbo mzima:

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

## Embeddings na uchakataji wa hati

Embeddings ni mojawapo ya suluhisho maridadi zaidi katika AI ya kisasa. Fikiria kama ungeweza kuchukua kipande chochote cha maandishi na kukibadilisha kuwa viwianishi vya nambari vinavyonasa maana yake. Hicho ndicho hasa embeddings hufanya—hubadilisha maandishi kuwa pointi katika nafasi ya pande nyingi ambapo dhana zinazofanana hukusanyika pamoja. Ni kama kuwa na mfumo wa viwianishi wa mawazo, unaofanana na jinsi Mendeleev alivyopanga jedwali la elementi kwa kutumia sifa za atomu.

### Kuunda na kutumia embeddings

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

### Vipakiaji vya hati kwa miundo mbalimbali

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

**Unachoweza kufanya kwa kutumia embeddings:**
- **Jenga** utafutaji unaoelewa unachomaanisha, badala ya kulinganisha maneno muhimu pekee
- **Unda** AI inayoweza kujibu maswali kuhusu hati zako
- **Tengeneza** mifumo ya mapendekezo inayopendekeza maudhui yanayohusiana kweli
- **Panga** na uainishe maudhui yako kiotomatiki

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

## Kujenga programu kamili ya AI

Sasa tutaunganisha kila kitu ulichojifunza katika programu pana—msaidizi wa usimbaji unaoweza kujibu maswali, kutumia zana na kuhifadhi kumbukumbu ya mazungumzo. Kama vile mashine ya uchapishaji ilivyounganisha teknolojia zilizokuwepo (herufi zinazohamishika, wino, karatasi na shinikizo) na kuunda kitu kilichobadili mambo, tutaunganisha vipengele vyetu vya AI na kuunda kitu cha vitendo na chenye manufaa.

### Mfano wa programu kamili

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

**Muundo wa programu:**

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

**Vipengele muhimu tulivyotekeleza:**
- **Hukumbuka** mazungumzo yako yote ili kudumisha mwendelezo wa muktadha
- **Hutekeleza vitendo** kwa kutumia zana, si mazungumzo pekee
- **Hufuata** mifumo ya mwingiliano inayotabirika
- **Hudhibiti** utatuzi wa hitilafu na mtiririko changamano wa kazi kiotomatiki

### 🎯 Tathmini ya Kujifunza: Muundo wa AI wa Uzalishaji

**Uelewa wa Muundo**: Umejenga programu kamili ya AI inayounganisha usimamizi wa mazungumzo, kuita zana na mtiririko wa kazi wenye muundo. Huu ni mfano wa ukuzaji wa programu za AI wa kiwango cha uzalishaji.

**Dhana Muhimu Ulizojifunza**:
- **Muundo Unaotegemea Madarasa**: Muundo wa programu ya AI uliopangwa na rahisi kudumisha
- **Muunganisho wa Zana**: Utendaji maalumu unaozidi mazungumzo
- **Usimamizi wa Kumbukumbu**: Muktadha wa mazungumzo unaodumu
- **Utatuzi wa Hitilafu**: Tabia thabiti ya programu

**Uhusiano na Sekta**: Miundo ya usanifu uliyotekeleza (madarasa ya mazungumzo, mifumo ya zana, usimamizi wa kumbukumbu) ni miundo ileile inayotumiwa katika programu za AI za biashara kama vile msaidizi wa AI wa Slack, GitHub Copilot na Microsoft Copilot. Unajenga kwa kutumia fikra za usanifu wa kiwango cha kitaalamu.

**Swali la Tafakari**: Ungepanua vipi programu hii ili ishughulikie watumiaji wengi, hifadhi endelevu au muunganisho na hifadhidata za nje? Fikiria changamoto za upanuzi na usimamizi wa hali.

## Kazi: Jenga msaidizi wako wa kujifunzia unaotumia AI

**Lengo**: Unda programu ya AI inayowasaidia wanafunzi kujifunza dhana za upangaji programu kwa kutoa maelezo, mifano ya msimbo na maswali shirikishi.

### Mahitaji

**Vipengele vya Msingi (Vinavyohitajika):**
1. **Kiolesura cha Mazungumzo**: Tekeleza mfumo wa mazungumzo unaodumisha muktadha katika maswali mengi
2. **Zana za Kielimu**: Unda angalau zana mbili zinazosaidia kujifunza:
   - Zana ya kueleza msimbo
   - Kizalishaji cha maswali ya dhana
3. **Kujifunza Binafsi**: Tumia jumbe za mfumo kurekebisha majibu kulingana na viwango tofauti vya ujuzi
4. **Uumbizaji wa Majibu**: Tekeleza matokeo yenye muundo kwa maswali ya jaribio

### Hatua za Utekelezaji

**Hatua ya 1: Sanidi mazingira yako**
```bash
pip install langchain langchain-openai
```

Kisha weka `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL` kama ilivyoelezwa katika [Kuunganisha na modeli ya AI](#connecting-to-an-ai-model).

**Hatua ya 2: Utendaji wa msingi wa mazungumzo**
- Unda darasa la `StudyAssistant`
- Tekeleza kumbukumbu ya mazungumzo
- Ongeza usanidi wa haiba kwa ajili ya usaidizi wa kielimu

**Hatua ya 3: Ongeza zana za kielimu**
- **Kieleza Msimbo**: Hugawa msimbo katika sehemu zinazoeleweka
- **Kizalishaji cha Maswali**: Huunda maswali kuhusu dhana za upangaji programu
- **Kifuatilia Maendeleo**: Hufuatilia mada zilizoshughulikiwa

**Hatua ya 4: Vipengele vilivyoboreshwa (Si lazima)**
- Tekeleza utiririshaji wa majibu ili kuboresha matumizi ya mtumiaji
- Ongeza upakiaji wa hati ili kujumuisha nyenzo za kozi
- Unda embeddings kwa ajili ya urejeshaji wa maudhui unaotegemea ufanano

### Vigezo vya Tathmini

| Kipengele | Bora kabisa (4) | Nzuri (3) | Inaridhisha (2) | Inahitaji kazi zaidi (1) |
|---------|---------------|----------|------------------|----------------|
| **Mtiririko wa Mazungumzo** | Majibu ya kawaida yanayozingatia muktadha | Uhifadhi mzuri wa muktadha | Mazungumzo ya msingi | Hakuna kumbukumbu kati ya mazungumzo |
| **Muunganisho wa Zana** | Zana nyingi zenye manufaa zinazofanya kazi pamoja vizuri | Zana 2 au zaidi zimetekelezwa kwa usahihi | Zana 1–2 za msingi | Zana hazifanyi kazi |
| **Ubora wa Msimbo** | Safi, umeandikwa maelezo vizuri, na una utatuzi wa hitilafu | Muundo mzuri, una maelezo kiasi | Utendaji wa msingi unafanya kazi | Muundo duni, hakuna utatuzi wa hitilafu |
| **Thamani ya Kielimu** | Unasaidia kweli kujifunza na hubadilika kulingana na mahitaji | Usaidizi mzuri wa kujifunza | Maelezo ya msingi | Manufaa machache ya kielimu |

### Muundo wa mfano wa msimbo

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

**Changamoto za Ziada:**
- Ongeza uwezo wa kuingiza na kutoa sauti
- Tekeleza kiolesura cha wavuti kwa kutumia Streamlit au Flask
- Unda hifadhidata ya maarifa kutoka kwenye nyenzo za kozi kwa kutumia embeddings
- Ongeza ufuatiliaji wa maendeleo na njia binafsi za kujifunzia

## 📈 Ratiba ya Umahiri Wako wa Ukuzaji wa Miundo ya AI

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

**🎓 Hatua ya Mahafali**: Umefanikiwa kupata umahiri katika ukuzaji wa miundo ya AI kwa kutumia zana na mifumo ileile inayoendesha programu za kisasa za AI. Ujuzi huu unawakilisha maendeleo ya kisasa zaidi katika ukuzaji wa programu za AI na kukuandaa kujenga mifumo mahiri ya kiwango cha biashara.

**🔄 Uwezo wa Kiwango Kinachofuata**:
- Uko tayari kuchunguza usanifu wa hali ya juu wa AI (mawakala, mifumo ya mawakala wengi)
- Umejiandaa kujenga mifumo ya RAG yenye hifadhidata za vekta
- Una vifaa vya kuunda programu za AI za aina nyingi za data
- Una msingi wa kupanua na kuboresha programu za AI

## Muhtasari

🎉 Sasa umejifunza misingi ya ukuzaji wa miundo ya AI na jinsi ya kujenga programu za AI za kisasa kwa kutumia LangChain. Kama vile kukamilisha mafunzo ya kina ya ufundi, umepata mkusanyiko mkubwa wa ujuzi. Hebu tupitie yale uliyofanikiwa kutimiza.

### Uliyoyajifunza

**Dhana za Msingi za Miundo:**
- **Manufaa ya Miundo**: Kuelewa wakati wa kuchagua miundo badala ya kupiga API moja kwa moja
- **Misingi ya LangChain**: Kusanidi na kuweka mipangilio ya miunganisho ya modeli za AI
- **Aina za Jumbe**: Kutumia `SystemMessage`, `HumanMessage` na `AIMessage` kwa mazungumzo yenye muundo

**Vipengele vya Hali ya Juu:**
- **Kuita Zana**: Kuunda na kuunganisha zana maalumu ili kuongeza uwezo wa AI
- **Kumbukumbu ya Mazungumzo**: Kudumisha muktadha katika mizunguko mingi ya mazungumzo
- **Majibu ya Utiririshaji**: Kutekeleza uwasilishaji wa majibu kwa wakati halisi
- **Violezo vya Maelekezo**: Kujenga maelekezo yanayoweza kutumika tena na yanayobadilika
- **Matokeo Yenye Muundo**: Kuhakikisha majibu ya AI thabiti na yanayoweza kuchanganuliwa
- **Embeddings**: Kuunda uwezo wa utafutaji wa kisemantiki na uchakataji wa hati

**Matumizi ya Vitendo:**
- **Kujenga Programu Kamili**: Kuunganisha vipengele vingi katika programu zilizo tayari kutumika katika uzalishaji
- **Utatuzi wa Hitilafu**: Kutekeleza usimamizi na uthibitishaji thabiti wa hitilafu
- **Muunganisho wa Zana**: Kuunda zana maalumu zinazopanua uwezo wa AI

### Mambo muhimu ya kukumbuka

> 🎯 **Kumbuka**: Miundo ya AI kama LangChain kimsingi ni marafiki wako bora wanaoficha utata na waliojaa vipengele. Inafaa kabisa unapohitaji kumbukumbu ya mazungumzo, kuita zana au kufanya kazi na modeli nyingi za AI bila kuchanganyikiwa.

**Mwongozo wa kufanya maamuzi kuhusu ujumuishaji wa AI:**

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

### Utaelekea wapi kuanzia hapa?

**Anza kujenga sasa hivi:**
- Tumia dhana hizi kujenga kitu kinachokuvutia WEWE!
- Jaribu modeli mbalimbali za AI kupitia LangChain—ni kama kuwa na uwanja wa michezo wa modeli za AI
- Unda zana zinazotatua matatizo halisi unayokumbana nayo kazini au katika miradi yako

**Uko tayari kwa kiwango kinachofuata?**
- **Mawakala wa AI**: Jenga mifumo ya AI inayoweza kupanga na kutekeleza kazi changamano yenyewe
- **RAG (Uzalishaji Ulioboreshwa kwa Urejeshaji)**: Unganisha AI na hifadhidata zako za maarifa ili kuunda programu zenye uwezo mkubwa
- **AI ya Aina Nyingi za Data**: Fanya kazi na maandishi, picha na sauti kwa pamoja—uwezekano hauna kikomo!
- **Utoaji wa Programu za Uzalishaji**: Jifunze jinsi ya kupanua programu zako za AI na kuzifuatilia katika matumizi halisi

**Jiunge na jumuiya:**
- Jumuiya ya LangChain ni nzuri sana kwa kupata habari za hivi punde na kujifunza mbinu bora
- Katalogi ya modeli za Microsoft Foundry hukupa ufikiaji wa modeli za AI za kisasa zaidi, na Ollama hukuwezesha kufanya majaribio ndani ya kompyuta yako bila malipo
- Endelea kufanya mazoezi kwa kutumia visa tofauti—kila mradi utakufundisha jambo jipya

Sasa una maarifa ya kujenga programu mahiri za mazungumzo zinazoweza kuwasaidia watu kutatua matatizo halisi. Kama mafundi wa Renaissance waliochanganya maono ya kisanii na ujuzi wa kiufundi, sasa unaweza kuunganisha uwezo wa AI na matumizi ya vitendo. Swali ni: utaunda nini? 🚀

## Changamoto ya GitHub Copilot Agent 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Jenga msaidizi wa hali ya juu wa ukaguzi wa msimbo unaotumia AI na kuunganisha vipengele vingi vya LangChain, ikiwemo kuita zana, matokeo yenye muundo na kumbukumbu ya mazungumzo, ili kutoa maoni ya kina kuhusu mawasilisho ya msimbo.

**Maelekezo:** Unda darasa la CodeReviewAssistant linalotekeleza:
1. Zana ya kuchanganua uchangamano wa msimbo na kupendekeza maboresho
2. Zana ya kukagua msimbo kwa kuulinganisha na mbinu bora
3. Matokeo yenye muundo kwa kutumia modeli za Pydantic ili kuhakikisha umbizo thabiti la ukaguzi
4. Kumbukumbu ya mazungumzo ya kufuatilia vipindi vya ukaguzi
5. Kiolesura kikuu cha mazungumzo kinachoweza kushughulikia mawasilisho ya msimbo na kutoa maoni ya kina yanayoweza kutekelezwa

Msaidizi anapaswa kuweza kukagua msimbo katika lugha nyingi za upangaji programu, kudumisha muktadha katika mawasilisho mengi ya msimbo ndani ya kipindi kimoja na kutoa alama za muhtasari pamoja na mapendekezo ya kina ya maboresho.

Jifunze zaidi kuhusu [hali ya agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->