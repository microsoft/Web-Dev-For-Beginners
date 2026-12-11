# Jenga Msaidizi wa Mazungumzo kwa AI

Unakumbuka katika Star Trek jinsi wahudumu wa chombo hicho walivyoweza kuzungumza tu na kompyuta ya chombo, wakiuliza maswali changamano na kupata majibu yenye umakini? Kitu kilichoonekana kuwa hadithi za kisayansi tu katika miaka ya 1960 sasa ni kitu unachoweza kujenga kwa kutumia teknolojia za wavuti ambazo tayari unazijua.

Katika somo hili, tutaunda msaidizi wa mazungumzo ya AI kwa kutumia HTML, CSS, JavaScript na muunganisho fulani wa upande wa nyuma. Utagundua jinsi ujuzi uleule ambao umekuwa ukijifunza unavyoweza kuunganishwa na huduma za AI zenye uwezo wa kuelewa muktadha na kutoa majibu yenye maana.

Fikiria AI kama kuwa na ufikiaji wa maktaba kubwa ambayo haiwezi tu kupata taarifa bali pia kuzichanganua na kuzigeuza kuwa majibu yenye mantiki yanayolenga maswali yako mahususi. Badala ya kutafuta katika maelfu ya kurasa, unapata majibu ya moja kwa moja yanayozingatia muktadha.

Muunganisho huu hutokea kupitia teknolojia za wavuti unazozifahamu zikifanya kazi pamoja. HTML huunda kiolesura cha mazungumzo, CSS hushughulikia muundo wa mwonekano, JavaScript hudhibiti mwingiliano wa watumiaji, na API ya upande wa nyuma huunganisha kila kitu na huduma za AI. Ni sawa na jinsi sehemu mbalimbali za okestra zinavyofanya kazi pamoja kuunda simfoni.

Kimsingi tunajenga daraja kati ya mawasiliano ya kawaida ya binadamu na uchakataji wa mashine. Utajifunza utekelezaji wa kiufundi wa kuunganisha huduma za AI na mifumo ya usanifu inayofanya mwingiliano uhisi kuwa wa kueleweka.

Mwishoni mwa somo hili, muunganisho wa AI hautaonekana tena kama mchakato wa ajabu bali kama API nyingine unayoweza kutumia. Utaelewa mifumo ya msingi inayowezesha programu kama ChatGPT na Claude, kwa kutumia kanuni zilezile za uendelezaji wa wavuti ambazo umekuwa ukijifunza.

## ⚡ Unachoweza Kufanya Katika Dakika 5 Zijazo

**Njia ya Kuanza Haraka kwa Waendelezaji Wenye Shughuli Nyingi**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **Dakika ya 1**: Chagua mtoa huduma wa modeli: sambaza modeli katika [Microsoft Foundry](https://ai.azure.com/) au sakinisha [Ollama](https://ollama.com/) (tazama [Kuchagua mtoa huduma wa modeli ya AI](#choosing-an-ai-model-provider))
- **Dakika ya 2**: Weka vigeu vya mazingira vya `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL` kwa mtoa huduma huyo (`export LLM_MODEL="gpt-5-mini"` kwenye macOS/Linux, `$env:LLM_MODEL="gpt-5-mini"` katika PowerShell)
- **Dakika ya 3**: Hifadhi msimbo ulio hapa chini kama `test.py`
- **Dakika ya 4**: Uendeshe: `python test.py`
- **Dakika ya 5**: Tazama jibu lako la kwanza la AI likitolewa kutoka kwa msimbo wako mwenyewe

**Msimbo wa Jaribio la Haraka**:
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

**Kwa Nini Hili Ni Muhimu**: Katika dakika 5, utashuhudia uchawi wa kuingiliana na AI kwa kutumia programu. Huu ndio msingi muhimu unaowezesha kila programu ya AI unayotumia.

Hivi ndivyo mradi wako utakaokamilika utakavyoonekana:

![Kiolesura cha programu ya mazungumzo kinachoonyesha mazungumzo kati ya mtumiaji na msaidizi wa AI](../../../translated_images/sw/screenshot.0a1ee0d123df681b.webp)

## 🗺️ Safari Yako ya Kujifunza Uendelezaji wa Programu za AI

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

**Unakoelekea Katika Safari Yako**: Mwishoni mwa somo hili, utakuwa umejenga programu kamili inayotumia AI kwa kutumia teknolojia na mifumo ileile inayowezesha wasaidizi wa kisasa wa AI kama ChatGPT, Claude na Google Bard.

## Kuielewa AI: Kutoka Fumbo Hadi Umahiri

Kabla ya kuingia kwenye msimbo, tuelewe tunachoshughulikia. Ikiwa umewahi kutumia API, unajua muundo wa msingi: tuma ombi, pokea jibu.

API za AI hufuata muundo unaofanana, lakini badala ya kupata data iliyohifadhiwa awali kwenye hifadhidata, huzalisha majibu mapya kulingana na mifumo iliyojifunza kutoka kwa kiasi kikubwa cha maandishi. Fikiria tofauti yake kama ilivyo kati ya mfumo wa katalogi ya maktaba na mhudumu wa maktaba mwenye ujuzi anayeweza kuchanganua na kuunganisha taarifa kutoka vyanzo mbalimbali.

### "AI Zalishi" Ni Nini Hasa?

Fikiria jinsi Jiwe la Rosetta lilivyowawezesha wasomi kuelewa maandishi ya kale ya Kimisri kwa kutafuta mifumo inayofanana kati ya lugha zilizojulikana na zisizojulikana. Modeli za AI hufanya kazi kwa namna inayofanana – hutafuta mifumo katika kiasi kikubwa cha maandishi ili kuelewa jinsi lugha inavyofanya kazi, kisha hutumia mifumo hiyo kutoa majibu yanayofaa kwa maswali mapya.

**Acha nieleze hili kwa kulinganisha rahisi:**
- **Hifadhidata ya kawaida**: Ni kama kuomba cheti chako cha kuzaliwa – kila mara unapata hati ileile kabisa
- **Injini ya utafutaji**: Ni kama kumwomba mhudumu wa maktaba atafute vitabu kuhusu paka – anakuonyesha vilivyopo
- **AI zalishi**: Ni kama kumwuliza rafiki mwenye ujuzi kuhusu paka – anakueleza mambo ya kuvutia kwa maneno yake mwenyewe, akiyalenga yale unayotaka kujua

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### Jinsi Modeli za AI Zinavyojifunza (Toleo Rahisi)

Modeli za AI hujifunza kwa kufichuliwa kwa seti kubwa sana za data zenye maandishi kutoka vitabuni, makala na mazungumzoni. Kupitia mchakato huu, hutambua mifumo katika:
- Jinsi mawazo yanavyopangwa katika mawasiliano ya maandishi
- Maneno gani kwa kawaida hujitokeza pamoja
- Jinsi mazungumzo kwa kawaida yanavyoendelea
- Tofauti za kimuktadha kati ya mawasiliano rasmi na yasiyo rasmi

**Ni sawa na jinsi wanaakiolojia wanavyofasiri lugha za kale**: huchanganua maelfu ya mifano ili kuelewa sarufi, msamiati na muktadha wa kitamaduni, na hatimaye kuweza kutafsiri maandishi mapya kwa kutumia mifumo hiyo waliyojifunza.

### Kuchagua mtoa huduma wa modeli ya AI

Tunatumia modeli ya AI iliyo tayari kwa sababu inayotumika sana – inatupa ufikiaji wa AI yenye uwezo mkubwa bila kulazimika kusanidi miundombinu yetu wenyewe ya AI (amini, hutaki kufanya hivyo sasa hivi!). Fikiria kama kutumia API ya hali ya hewa badala ya kujaribu kutabiri hali ya hewa mwenyewe kwa kusanidi vituo vya hali ya hewa kila mahali.

Kimsingi ni "AI kama Huduma." Msimbo wetu hutumia maktaba ya OpenAI ya Python, inayofanya kazi na mtoa huduma yeyote anayetoa API inayooana na OpenAI, kwa hiyo unaweza kubadili watoa huduma kwa kubadilisha mipangilio mitatu badala ya msimbo wako.

> ℹ️ Somo hili lilikuwa likitumia GitHub Models. [GitHub ilisitisha GitHub Models tarehe 30 Julai 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) na inapendekeza kutumia Microsoft Foundry badala yake.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

Ikiwa unataka kujizoeza kutuma ujumbe bila akaunti au kupakua modeli, tumia [zoezi la mwangwi wa ndani](../10-ai-framework-project/solution/README.md#practice-without-a-model). Hurudia ujumbe wako badala ya kutoa jibu. Ili kupata majibu yanayozalishwa, chagua mmoja wa watoa huduma hawa:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **Mahali modeli inapoendeshwa** | Kwenye wingu | Kwenye kompyuta yako mwenyewe |
| **Unachohitaji** | Usajili wa Azure (matumizi ya modeli yanaweza kutozwa, kwa hiyo angalia bei na vikomo) | Kompyuta yenye nafasi ya kutosha kwenye diski na kumbukumbu ili kuendesha modeli |
| **Inafaa zaidi kwa** | Majibu ya haraka na modeli za hivi karibuni | Majaribio ya bila malipo na bila intaneti |

#### Chaguo la 1: Microsoft Foundry

1. Nenda kwenye [Microsoft Foundry](https://ai.azure.com/) na uunde (au ufungue) mradi.
2. Fungua [katalogi ya modeli](https://ai.azure.com/catalog/models) na usambaze modeli ya mazungumzo, kwa mfano `gpt-5-mini`.
3. Kwenye ukurasa wa **Muhtasari** wa mradi, nakili **endpoint** na **ufunguo wa API**.
4. Tumia mipangilio hii (utaiweka kwenye faili la `.env` [baadaye katika somo hili](#setting-up-your-environment-file)). Tumia jina la rasilimali yako kwenye URL na jina la usambazaji wako kama modeli:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### Chaguo la 2: Ollama (bila malipo, huendeshwa ndani ya kompyuta)

1. Sakinisha [Ollama](https://ollama.com/).
2. Pakua modeli: `ollama pull gemma4:e4b`
3. Tumia mipangilio hii. Ollama hupuuza ufunguo, lakini maktaba ya OpenAI bado inahitaji mmoja:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 Mfumo Ikolojia wa Uendelezaji wa Programu za AI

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

**Kanuni ya Msingi**: Uendelezaji wa programu za AI huunganisha ujuzi wa jadi wa uendelezaji wa wavuti na muunganisho wa huduma za AI, na hivyo kuunda programu mahiri zinazowavutia watumiaji na kujibu kwa urahisi.

**Jaribu modeli yako kabla ya kuandika msimbo.** Mtoa huduma yeyote uliyemchagua, utafaidika kwa kufanya majaribio kwanza:
- **Jaribu** mawazo na maelekezo yako kabla ya kuandika msimbo wowote
- **Linganisha** jinsi modeli mbalimbali zinavyojibu swali lilelile
- **Rekebisha** mipangilio kama kiwango cha ubunifu na urefu wa jibu ili kuona jinsi inavyoathiri matokeo

Katika Microsoft Foundry, fungua usambazaji wako kwenye sehemu ya majaribio ya portal. Kwa Ollama, endesha `ollama run gemma4:e4b` ili kuzungumza na modeli kwenye terminal yako.

## Kusanidi Muunganisho wa Upande wa Nyuma wa Python

Sasa tutatekeleza muunganisho wa AI kwa kutumia Python. Python ni bora kwa programu za AI kutokana na sintaksia yake rahisi na maktaba zake zenye uwezo mkubwa. Tutaanza na hati fupi inayopiga simu kwa modeli yako, kisha tutaibadilisha kuwa chaguo la kukokotoa linaloweza kutumika tena na lililo tayari kwa matumizi ya uzalishaji.

### Kuelewa Utekelezaji wa Msingi

Hii hapa hati ya kuanzia. Usijali ikiwa inaonekana kuwa na mengi mwanzoni – tuipitie hatua kwa hatua:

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

**Hivi ndivyo kinachotokea katika msimbo huu:**
- **Tunaingiza** zana tunazohitaji: `os` kwa kusoma vigeu vya mazingira na `OpenAI` kwa kuwasiliana na AI
- **Tunaseti** mteja wa OpenAI aelekezwe kwa mtoa huduma uliyemchagua (`LLM_BASE_URL`) badala ya OpenAI moja kwa moja
- **Tunathibitisha utambulisho** kwa kutumia ufunguo wa API wa mtoa huduma wako (tutaeleza zaidi kuhusu kuulinda baada ya muda mfupi!)
- **Tunaunda muundo** wa mazungumzo yetu kwa kutumia "majukumu" mbalimbali – fikiria kama kuweka mandhari ya mchezo wa kuigiza
- **Tunatuma** ombi letu kwa modeli iliyotajwa katika `LLM_MODEL`
- **Tunatoa** maandishi halisi ya jibu kutoka kwenye data yote inayorejeshwa

### Kuelewa Majukumu ya Ujumbe: Mfumo wa Mazungumzo ya AI

Mazungumzo ya AI hutumia muundo mahususi wenye "majukumu" mbalimbali yanayotimiza madhumuni tofauti:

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

**Fikiria kama kuelekeza mchezo wa kuigiza:**
- **Jukumu la mfumo**: Kama maelekezo ya jukwaani kwa mwigizaji – huiambia AI jinsi ya kutenda, iwe na haiba gani na jinsi ya kujibu
- **Jukumu la mtumiaji**: Swali au ujumbe halisi kutoka kwa mtu anayetumia programu yako
- **Jukumu la msaidizi**: Jibu la AI (hutumi ujumbe huu, lakini huonekana katika historia ya mazungumzo)

**Mfano wa maisha halisi**: Fikiria unamtambulisha rafiki yako kwa mtu kwenye sherehe:
- **Ujumbe wa mfumo**: "Huyu ni rafiki yangu Sarah, ni daktari anayejua kueleza dhana za kitabibu kwa lugha rahisi"
- **Ujumbe wa mtumiaji**: "Unaweza kueleza jinsi chanjo zinavyofanya kazi?"
- **Jibu la msaidizi**: Sarah anajibu kama daktari mwenye urafiki, si kama wakili au mpishi

### Kuelewa Vigezo vya AI: Kurekebisha Tabia ya Majibu

Vigezo vya nambari katika miito ya API za AI hudhibiti jinsi modeli inavyozalisha majibu. Mipangilio hii hukuruhusu kurekebisha tabia ya AI kwa matumizi mbalimbali:

> ⚠️ **Si kila modeli inayokubali mipangilio hii.** Modeli za kufikiri kama `gpt-5-mini` hukataa `temperature`, `top_p` na `max_tokens`. Ili kufanya majaribio nazo, tumia modeli inayozikubali, kama modeli ya Ollama au `Llama-3.3-70B-Instruct` kutoka katalogi ya modeli za Foundry. Ndiyo maana chaguo la kukokotoa la `call_llm` lililokamilika hutuma tu mipangilio unayoipitisha.

#### Temperature (0.0 hadi 2.0): Kigeuza Ubunifu

**Kazi yake**: Hudhibiti jinsi majibu ya AI yatakavyokuwa ya ubunifu au yanayotabirika.

**Fikiria kama kiwango cha ubunifu wa mwanamuziki wa jazz:**
- **Temperature = 0.1**: Kupiga melodi ileile kabisa kila wakati (inatabirika sana)
- **Temperature = 0.7**: Kuongeza mabadiliko machache yenye ladha nzuri huku melodi ikiendelea kutambulika (ubunifu ulio sawia)
- **Temperature = 1.5**: Jazz ya majaribio kabisa yenye mabadiliko yasiyotarajiwa (haitabiriki sana)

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

#### Max Tokens (1 hadi 4096+): Kidhibiti cha Urefu wa Jibu

**Kazi yake**: Huweka kikomo cha urefu wa jibu la AI.

**Fikiria tokeni kuwa takribani sawa na maneno** (takribani tokeni 1 = maneno 0.75 kwa Kiingereza):
- **max_tokens=50**: Fupi na tamu (kama ujumbe mfupi)
- **max_tokens=500**: Aya moja au mbili nzuri
- **max_tokens=2000**: Ufafanuzi wa kina wenye mifano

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

#### Top_p (0.0 hadi 1.0): Kigezo cha Umakini

**Kazi yake**: Hudhibiti jinsi AI inavyolenga majibu yanayowezekana zaidi.

**Wazia AI ikiwa na msamiati mkubwa, uliopangwa kulingana na uwezekano wa kila neno kutumika:**
- **top_p=0.1**: Huzingatia tu asilimia 10 ya maneno yanayowezekana zaidi (hulenga sana)
- **top_p=0.9**: Huzingatia asilimia 90 ya maneno yanayowezekana (ubunifu zaidi)
- **top_p=1.0**: Huzingatia kila kitu (anuwai ya juu kabisa)

**Kwa mfano**: Ukiuliza "Kwa kawaida anga huwa..."
- **Low top_p**: Karibu bila shaka husema "blue"
- **High top_p**: Huenda ikasema "blue", "cloudy", "vast", "changing", "beautiful", n.k.

### Kuunganisha Kila Kitu: Mchanganyiko wa Vigezo kwa Matumizi Tofauti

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

**Kuelewa kwa nini vigezo hivi ni muhimu**: Programu mbalimbali zinahitaji aina tofauti za majibu. Boti ya huduma kwa wateja inapaswa kuwa thabiti na kutoa taarifa sahihi (temperature ya chini), ilhali msaidizi wa uandishi bunifu anapaswa kuwa na mawazo mengi na kutoa majibu ya aina mbalimbali (temperature ya juu). Kuelewa vigezo hivi hukupa udhibiti wa haiba na mtindo wa majibu ya AI yako.

> 🔐 **Dokezo la Usalama**: Usiweke kamwe funguo za API moja kwa moja kwenye msimbo wako wa chanzo! Tumia vigeu vya mazingira kila wakati kuhifadhi taarifa nyeti za uthibitishaji kama `LLM_API_KEY` yako.

### Kuunda Chaguo la Kukokotoa la AI Linaloweza Kutumika Tena

Hifadhi mfano ufuatao kama `llm.py`, katika folda ileile na faili ya `api.py` utakayounda baadaye. Endpoint ya wavuti itaingiza `call_llm` kutoka kwenye moduli hii.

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

**Kuelewa kipengele hiki kilichoboreshwa:**
- **Hupokea** vigezo viwili: kidokezo cha mtumiaji na ujumbe wa hiari wa mfumo
- **Hutoa** ujumbe chaguomsingi wa mfumo kwa ajili ya tabia ya jumla ya msaidizi
- **Hutumia** vidokezo sahihi vya aina za Python kwa ajili ya uwekaji nyaraka bora wa msimbo
- **Hujumuisha** docstring ya kina inayoeleza madhumuni na vigezo vya kipengele
- **Hurejesha** maudhui ya jibu pekee, na kurahisisha matumizi yake katika API yetu ya wavuti
- **Hutumia** mipangilio ileile ya mtoa huduma (`LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL`) kama hati ya mwanzo

### Uchawi wa Vidokezo vya Mfumo: Kuprogramu Haiba ya AI

Ikiwa vigezo hudhibiti jinsi AI inavyofikiri, vidokezo vya mfumo hudhibiti AI inavyojiona kuwa. Kwa kweli, hii ni mojawapo ya sehemu nzuri zaidi za kufanya kazi na AI – kimsingi unaipa AI haiba kamili, kiwango cha utaalamu na mtindo wa mawasiliano.

**Fikiria vidokezo vya mfumo kama kuchagua waigizaji tofauti kwa nafasi tofauti**: Badala ya kuwa na msaidizi mmoja wa jumla, unaweza kuunda wataalamu waliobobea kwa hali tofauti. Unahitaji mwalimu mvumilivu? Mshirika mbunifu wa kujadiliana mawazo? Mshauri wa biashara anayesema mambo waziwazi? Badilisha tu kidokezo cha mfumo!

#### Kwa Nini Vidokezo vya Mfumo vina Nguvu Sana

Hapa ndipo penye kuvutia: Miundo ya AI imefunzwa kwa mazungumzo mengi sana ambamo watu huchukua nafasi na viwango tofauti vya utaalamu. Unapoipa AI nafasi mahususi, ni kama kuwasha swichi inayowezesha mifumo yote hiyo iliyojifunzwa.

**Ni kama uigizaji wa mbinu kwa AI**: Mwambie mwigizaji "wewe ni profesa mzee mwenye hekima" kisha uangalie jinsi anavyorekebisha mkao, msamiati na mienendo yake moja kwa moja. AI hufanya jambo linalofanana ajabu kupitia mifumo ya lugha.

#### Kuunda Vidokezo Bora vya Mfumo: Sanaa na Sayansi

**Muundo wa kidokezo bora cha mfumo:**
1. **Nafasi/Utambulisho**: AI ni nani?
2. **Utaalamu**: Inajua nini?
3. **Mtindo wa mawasiliano**: Inazungumzaje?
4. **Maelekezo mahususi**: Inapaswa kuzingatia nini?

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### Mifano ya Vidokezo vya Mfumo Yenye Muktadha

Hebu tuone jinsi vidokezo tofauti vya mfumo vinavyounda haiba tofauti kabisa za AI:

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

#### Kuona Vidokezo vya Mfumo Vikifanya Kazi

Hebu tujaribu swali lilelile kwa vidokezo tofauti vya mfumo ili kuona tofauti kubwa:

**Swali**: "Ninawezaje kushughulikia uthibitishaji wa watumiaji katika programu yangu ya wavuti?"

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

#### Mbinu za Kina za Vidokezo vya Mfumo

**1. Kuweka Muktadha**: Ipe AI maelezo ya usuli
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. Uumbizaji wa Matokeo**: Iambie AI jinsi ya kupanga majibu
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

**3. Kuweka Vikwazo**: Bainisha mambo ambayo AI HAIPASWI kufanya
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### Kwa Nini Hili Ni Muhimu kwa Msaidizi Wako wa Mazungumzo

Kuelewa vidokezo vya mfumo hukupa uwezo mkubwa wa kuunda wasaidizi wa AI waliobobea:
- **Boti ya huduma kwa wateja**: Msaada, mvumilivu na anayefahamu sera
- **Mkufunzi wa kujifunza**: Anayetia moyo, anayeeleza hatua kwa hatua na anayekagua uelewa
- **Mshirika mbunifu**: Mwenye mawazo mapya, anayojenga juu ya mawazo na kuuliza "vipi ikiwa?"
- **Mtaalamu wa kiufundi**: Sahihi, mwenye maelezo mengi na anayezingatia usalama

**Ufahamu muhimu**: Hupigi simu tu kwa API ya AI – unaunda haiba maalum ya AI inayohudumia matumizi yako mahususi. Hiki ndicho kinachofanya programu za kisasa za AI zionekane zimeundwa mahususi na zinafaa, badala ya kuwa za jumla.

### 🎯 Tathmini ya Kujifunza: Kuprogramu Haiba ya AI

**Simama na Tafakari**: Umejifunza hivi punde kuprogramu haiba za AI kupitia vidokezo vya mfumo. Huu ni ujuzi wa msingi katika uundaji wa programu za kisasa za AI.

**Kujitathmini kwa Haraka**:
- Je, unaweza kueleza jinsi vidokezo vya mfumo vinavyotofautiana na ujumbe wa kawaida wa watumiaji?
- Kuna tofauti gani kati ya vigezo vya temperature na top_p?
- Ungeundaje kidokezo cha mfumo kwa matumizi mahususi (kama vile mkufunzi wa upangaji programu)?

**Uhusiano na Ulimwengu Halisi**: Mbinu za vidokezo vya mfumo ulizojifunza hutumiwa katika kila programu kuu ya AI - kuanzia usaidizi wa upangaji programu wa GitHub Copilot hadi kiolesura cha mazungumzo cha ChatGPT. Unajifunza mifumo ileile inayotumiwa na timu za bidhaa za AI katika kampuni kuu za teknolojia.

**Swali la Changamoto**: Unawezaje kubuni haiba tofauti za AI kwa aina tofauti za watumiaji (wanaoanza dhidi ya wataalamu)? Fikiria jinsi muundo uleule wa msingi wa AI unavyoweza kuhudumia hadhira tofauti kupitia uhandisi wa vidokezo.

## Kujenga API ya Wavuti kwa FastAPI: Kitovu Chako cha Mawasiliano cha AI chenye Utendaji wa Juu

Sasa hebu tujenge programu ya nyuma inayounganisha kiolesura chako cha mbele na huduma za AI. Tutatumia FastAPI, mfumo wa kisasa wa Python unaofaa sana kwa kujenga API za programu za AI.

FastAPI ina faida kadhaa kwa aina hii ya mradi: usaidizi wa async uliojengewa ndani wa kushughulikia maombi yanayotokea kwa wakati mmoja, utengenezaji wa nyaraka za API kiotomatiki na utendaji bora. Seva yako ya FastAPI hufanya kazi kama mpatanishi anayepokea maombi kutoka kwenye kiolesura cha mbele, kuwasiliana na huduma za AI na kurejesha majibu yaliyopangiliwa.

### Kwa Nini FastAPI kwa Programu za AI?

Huenda unajiuliza: "Siwezi tu kuita AI moja kwa moja kutoka kwenye JavaScript ya kiolesura changu cha mbele?" au "Kwa nini FastAPI badala ya Flask au Django?" Maswali mazuri!

**Hizi ndizo sababu zinazofanya FastAPI iwe bora kabisa kwa tunachojenga:**
- **Async kwa chaguomsingi**: Inaweza kushughulikia maombi mengi ya AI kwa wakati mmoja bila kukwama
- **Nyaraka za kiotomatiki**: Tembelea `/docs` upate ukurasa mzuri na shirikishi wa nyaraka za API bila malipo
- **Uthibitishaji uliojengewa ndani**: Hugundua makosa kabla hayajasababisha matatizo
- **Haraka sana**: Ni mojawapo ya mifumo ya Python yenye kasi zaidi
- **Python ya kisasa**: Hutumia vipengele vyote vipya na bora zaidi vya Python

**Na hizi ndizo sababu zinazotufanya tuhitaji programu ya nyuma:**

**Usalama**: Ufunguo wako wa API ya AI ni kama nenosiri – ukiuweka kwenye JavaScript ya kiolesura cha mbele, mtu yeyote anayetazama msimbo wa chanzo wa tovuti yako anaweza kuuiba na kutumia salio lako la AI. Programu ya nyuma hulinda taarifa nyeti za kuingia.

**Udhibiti wa Kiwango cha Maombi**: Programu ya nyuma hukuwezesha kudhibiti mara ambazo watumiaji wanaweza kutuma maombi, kutekeleza uthibitishaji wa watumiaji na kuongeza kumbukumbu za matumizi.

**Uchakataji wa Data**: Huenda ukataka kuhifadhi mazungumzo, kuchuja maudhui yasiyofaa au kuchanganya huduma nyingi za AI. Mantiki hii huwekwa kwenye programu ya nyuma.

**Muundo huu unafanana na modeli ya mteja-seva:**
- **Kiolesura cha mbele**: Tabaka la kiolesura cha mtumiaji kwa ajili ya mawasiliano
- **API ya programu ya nyuma**: Tabaka la uchakataji na uelekezaji wa maombi
- **Huduma ya AI**: Uchakataji wa nje na utengenezaji wa majibu
- **Vigezo vya mazingira**: Hifadhi salama ya usanidi na taarifa za kuingia

### Kuelewa Mtiririko wa Ombi na Jibu

Hebu tufuate kinachotokea mtumiaji anapotuma ujumbe:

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

**Kuelewa kila hatua:**
1. **Mwingiliano wa mtumiaji**: Mtu anaandika kwenye kiolesura cha mazungumzo
2. **Uchakataji wa kiolesura cha mbele**: JavaScript hunasa ingizo na kuliumbiza kama JSON
3. **Uthibitishaji wa API**: FastAPI huthibitisha ombi kiotomatiki kwa kutumia modeli za Pydantic
4. **Muunganisho wa AI**: Programu ya nyuma huongeza muktadha (kidokezo cha mfumo) na kuita huduma ya AI
5. **Ushughulikiaji wa jibu**: API hupokea jibu la AI na inaweza kulibadilisha ikihitajika
6. **Onyesho la kiolesura cha mbele**: JavaScript huonyesha jibu kwenye kiolesura cha mazungumzo

### Kuelewa Usanifu wa API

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

### Kuunda Programu ya FastAPI

Hebu tujenge API yetu hatua kwa hatua. Unda faili iitwayo `api.py` yenye msimbo ufuatao wa FastAPI:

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

**Kuelewa utekelezaji wa FastAPI:**
- **Huleta** FastAPI kwa ajili ya utendaji wa mfumo wa kisasa wa wavuti na Pydantic kwa uthibitishaji wa data
- **Huunda** nyaraka za API kiotomatiki (zinapatikana kwenye `/docs` seva inapoendeshwa)
- **Huwasha** programu ya kati ya CORS kuruhusu maombi kutoka kwenye violesura vya mbele vyenye asili tofauti
- **Hufafanua** modeli za Pydantic kwa ajili ya uthibitishaji na uwekaji nyaraka wa maombi na majibu kiotomatiki
- **Hutumia** endpoint ya kawaida ya mazungumzo ya `def` ili FastAPI iendeshe msaidizi sawazishi wa `call_llm` kwenye nyuzi ya kazi
- **Hutekeleza** misimbo sahihi ya hali ya HTTP na ushughulikiaji wa makosa kwa kutumia HTTPException
- **Hujumuisha** kumbukumbu zilizopangiliwa kwa ajili ya ufuatiliaji na utatuzi wa hitilafu
- **Hutoa** endpoint ya ukaguzi wa afya kwa ajili ya kufuatilia hali ya huduma

**Faida kuu za FastAPI dhidi ya mifumo ya jadi:**
- **Uthibitishaji wa kiotomatiki**: Modeli za Pydantic huhakikisha uadilifu wa data kabla ya uchakataji
- **Nyaraka shirikishi**: Tembelea `/docs` upate nyaraka za API zilizotengenezwa kiotomatiki na zinazoweza kujaribiwa
- **Usalama wa aina**: Vidokezo vya aina za Python huzuia makosa ya wakati wa utekelezaji na kuboresha ubora wa msimbo
- **Usaidizi wa Async**: Shughulikia maombi mengi ya AI kwa wakati mmoja bila kuzuia utekelezaji
- **Utendaji**: Uchakataji wa maombi ni wa haraka zaidi kwa kiasi kikubwa kwa programu za wakati halisi

### Kuelewa CORS: Mlinzi wa Usalama wa Wavuti

CORS (Cross-Origin Resource Sharing) ni kama mlinzi wa usalama kwenye jengo anayekagua ikiwa wageni wanaruhusiwa kuingia. Hebu tuelewe kwa nini hili ni muhimu na jinsi linavyoathiri programu yako.

#### CORS ni Nini na Kwa Nini Ipo?

**Tatizo**: Fikiria kama tovuti yoyote ingeweza kutuma maombi kwenye tovuti ya benki yako kwa niaba yako bila ruhusa yako. Hilo lingekuwa janga la usalama! Vivinjari huzuia hili kwa chaguomsingi kupitia "Sera ya Asili Ileile."

**Sera ya asili ileile**: Kwa kawaida, kivinjari huzuia JavaScript kwenye asili moja kusoma jibu kutoka asili nyingine. Asili ni mchanganyiko wa itifaki, jina la seva pangishi na mlango. CORS huwezesha seva kuiambia kivinjari ni asili zipi nyingine zinaweza kusoma majibu yake.

**Mfano wa maisha halisi**: Ni kama usalama wa jengo la ghorofa – kwa chaguomsingi, wakazi pekee (asili ileile) ndio wanaoweza kuingia kwenye jengo. Ukitaka rafiki (asili tofauti) akutembelee, unahitaji kumwambia waziwazi mlinzi kuwa ni sawa.

#### CORS katika Mazingira Yako ya Uendelezaji

Wakati wa uendelezaji, kiolesura chako cha mbele na programu yako ya nyuma huendeshwa kwenye milango tofauti:
- Kiolesura cha mbele: `http://localhost:3000` (au file:// ukifungua HTML moja kwa moja)
- Programu ya nyuma: `http://localhost:5000`

Hizi huchukuliwa kuwa "asili tofauti" ingawa ziko kwenye kompyuta moja!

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

**Madhara ya usanidi wa CORS kwa vitendo:**
- **Huongeza** vichwa maalum vya HTTP kwenye majibu ya API vinavyoambia vivinjari "ombi hili la asili tofauti linaruhusiwa"
- **Hushughulikia** maombi ya "preflight" (wakati mwingine vivinjari hukagua ruhusa kabla ya kutuma ombi halisi)
- **Huzuia** kosa la kuogopwa la "limezuiwa na sera ya CORS" kwenye kiweko cha kivinjari chako

#### Usalama wa CORS: Uendelezaji dhidi ya Uzalishaji

Tumia anwani ambayo kwa kweli unatumia kuwasilisha kiolesura cha mbele katika `allow_origins`. Kwa kiolesura cha mbele kilichosambazwa, hiyo inamaanisha asili yake ya HTTPS badala ya `localhost`. CORS si uthibitishaji: haizuii mteja asiye kivinjari kuita API yako. Weka mradi huu wa kujifunza kuwa wa faragha.

#### Hali za Kawaida za CORS na Suluhisho Zake

| Hali | Tatizo | Suluhisho |
|----------|---------|----------|
| **Uendelezaji wa Ndani** | Kiolesura cha mbele hakiwezi kufikia programu ya nyuma | Ongeza CORSMiddleware kwenye FastAPI |
| **GitHub Pages + Heroku** | Kiolesura cha mbele kilichosambazwa hakiwezi kufikia API | Ongeza URL ya GitHub Pages yako kwenye asili za CORS |
| **Kikoa Maalum** | Makosa ya CORS katika uzalishaji | Sasisha asili za CORS zilingane na kikoa chako |
| **Programu ya Simu** | Programu haiwezi kufikia API ya wavuti | Ongeza kikoa cha programu yako au tumia `*` kwa uangalifu |

**Dokezo bora**: Unaweza kuangalia vichwa vya CORS kwenye Zana za Wasanidi Programu za kivinjari chako, chini ya kichupo cha Network. Tafuta vichwa kama `Access-Control-Allow-Origin` kwenye jibu.

### Ushughulikiaji wa Makosa na Uthibitishaji

Angalia jinsi API yetu inavyojumuisha ushughulikiaji sahihi wa makosa:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**Kanuni muhimu za uthibitishaji:**
- **Hukagua** sehemu zinazohitajika kabla ya kuchakata maombi
- **Hurejesha** ujumbe wa makosa wenye maana katika muundo wa JSON
- **Hutumia** misimbo inayofaa ya hali ya HTTP (400 kwa maombi yasiyo sahihi)
- **Hutoa** maoni wazi ya kuwasaidia wasanidi wa kiolesura cha mbele kutatua matatizo

## Kusanidi na Kuendesha Programu Yako ya Nyuma

Sasa kwa kuwa muunganisho wetu wa AI na seva ya FastAPI viko tayari, hebu tuendeshe kila kitu. Mchakato wa usanidi unahusisha kusakinisha vitegemezi vya Python, kusanidi vigezo vya mazingira na kuwasha seva yako ya uendelezaji.

### Usanidi wa Mazingira ya Python

Tumia Python 3.12 au toleo jipya zaidi. Mazingira pepe hutenganisha vifurushi vya mradi huu na miradi yako mingine ya Python. Kwenye macOS au Linux:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

Kwenye Windows, fungua PowerShell na utumie:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

Kwenye Command Prompt, iwashe kwa kutumia `venv\Scripts\activate.bat` badala yake.

**Yaliyofanyika hivi punde:**
- **Tuliunda** mazingira yetu madogo ya Python ambamo tunaweza kusakinisha vifurushi bila kuathiri kitu kingine chochote
- **Tuliyawezesha** ili terminal yetu ijue kutumia mazingira haya mahususi
- **Tulisakinisha** vitu muhimu: OpenAI kwa uchawi wa AI, FastAPI kwa API yetu ya wavuti, Uvicorn ili kuiendesha, na python-dotenv kwa usimamizi salama wa siri

**Maelezo ya vitegemezi muhimu:**
- **FastAPI**: Mfumo wa kisasa na wa haraka wa wavuti wenye nyaraka za API za kiotomatiki
- **Uvicorn**: Seva ya ASGI yenye kasi sana inayoendesha programu za FastAPI
- **OpenAI**: Maktaba rasmi ya OpenAI, inayofanya kazi pia na watoa huduma wanaotangamana na OpenAI kama Microsoft Foundry na Ollama
- **python-dotenv**: Upakiaji salama wa vigezo vya mazingira kutoka kwenye faili za .env

### Usanidi wa Mazingira: Kulinda Siri

Kabla hatujaanza API yetu, tunahitaji kuzungumzia mojawapo ya masomo muhimu zaidi katika uendelezaji wa wavuti: jinsi ya kuhakikisha kuwa siri zako zinabaki kuwa siri. Vigezo vya mazingira ni kama hifadhi salama ambayo programu yako pekee ndiyo inayoweza kufikia.

#### Vigezo vya Mazingira ni Nini?

**Fikiria vigeu vya mazingira kama kisanduku cha kuhifadhia vitu vya thamani** – unaweka vitu vyako vya thamani humo, na ni wewe tu (na programu yako) mwenye ufunguo wa kuvitoa. Badala ya kuandika taarifa nyeti moja kwa moja kwenye msimbo wako (ambapo kihalisi mtu yeyote anaweza kuziona), unazihifadhi salama kwenye mazingira.

**Hii ndiyo tofauti:**
- **Njia isiyo sahihi**: Kuandika nenosiri lako kwenye karatasi yenye gundi na kuibandika kwenye kifuatiliaji chako
- **Njia sahihi**: Kuhifadhi nenosiri lako katika kidhibiti salama cha manenosiri ambacho ni wewe tu unayeweza kukifikia

#### Kwa Nini Vigeu vya Mazingira Ni Muhimu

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

**Kinachotokea unapoweka siri moja kwa moja kwenye msimbo:**
1. **Kufichuka kwenye udhibiti wa matoleo**: Mtu yeyote anayeweza kufikia hazina yako ya Git anaweza kuona ufunguo wako wa API
2. **Hazina za umma**: Ukisukuma msimbo wako kwenye GitHub, ufunguo wako unaonekana kwa watu wote kwenye intaneti
3. **Kushiriki na timu**: Wasanidi programu wengine wanaofanya kazi kwenye mradi wako wanapata ufikiaji wa ufunguo wako binafsi wa API
4. **Uvunjaji wa usalama**: Mtu akiiba ufunguo wako wa API, anaweza kutumia salio lako la AI

#### Kuweka Faili Yako ya Mazingira

Unda faili ya `.env` kwenye saraka yako ya backend. Faili hii huhifadhi siri zako kwenye kompyuta yako:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

Unatumia Ollama? Tumia thamani za Ollama kutoka [Kuchagua mtoa huduma wa modeli ya AI](#choosing-an-ai-model-provider) kwa mistari mitatu ya `LLM_` badala yake.

**Kuelewa faili ya .env:**
- **Siri moja kwa kila mstari** katika umbizo la `KEY=value`
- **Hakuna nafasi** kuzunguka alama ya sawa
- **Hakuna alama za kunukuu** zinazohitajika kuzunguka thamani (kwa kawaida)
- **Maoni** huanza kwa `#`

#### Kupata Ufunguo Wako wa API

Ufunguo wako wa API ni kama nenosiri maalum linaloipa programu yako ruhusa ya kutumia modeli za AI za mtoa huduma wako:

- **Microsoft Foundry**: nakili ufunguo kutoka kwenye ukurasa wa **Muhtasari** wa mradi wako (tazama [Chaguo la 1: Microsoft Foundry](#option-1-microsoft-foundry)) na ubandike kwenye faili yako ya `.env`. Uichukulie kama nenosiri na usiwahi kuishiriki.
- **Ollama**: huendeshwa kwenye kompyuta yako mwenyewe na haikagua funguo, kwa hiyo thamani yoyote kama `ollama` itafanya kazi.

#### Kupakia Vigeu vya Mazingira katika Python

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

**Msimbo huu hufanya nini:**
- **Hupakia** faili yako ya .env na kufanya vigeu vipatikane kwa Python
- **Hukagua** ikiwa ufunguo unaohitajika upo (ushughulikiaji mzuri wa hitilafu!)
- **Hutoa** hitilafu iliyo wazi ikiwa ufunguo haupo
- **Hutumia** ufunguo kwa usalama bila kuufichua kwenye msimbo

#### Usalama wa Git: Faili ya .gitignore

Faili yako ya `.gitignore` huiambia Git ni faili zipi zisizopaswa kufuatiliwa au kupakiwa kamwe:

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

**Kwa nini hili ni muhimu sana**: Ukishaongeza `.env` kwenye `.gitignore`, Git itapuuza faili yako ya mazingira, na kukuzuia kupakia siri zako kwenye GitHub kwa bahati mbaya.

#### Mazingira Tofauti, Siri Tofauti

Programu za kitaalamu hutumia funguo tofauti za API kwa mazingira tofauti:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**Kwa nini hili ni muhimu**: Hutaki majaribio yako ya usanidi yaathiri kiwango chako cha matumizi ya AI kwenye mazingira ya uzalishaji, na unataka viwango tofauti vya usalama kwa mazingira tofauti.

### Kuanzisha Seva Yako ya Usanidi: Kuifanya FastAPI Yako Ianze Kufanya Kazi

Sasa wakati wa kusisimua umefika – kuanzisha seva yako ya usanidi ya FastAPI na kuona muunganisho wako wa AI ukiwa hai! FastAPI hutumia Uvicorn, seva ya ASGI yenye kasi ya ajabu iliyoundwa mahususi kwa programu za Python zinazotumia async.

#### Kuelewa Mchakato wa Kuanzisha Seva ya FastAPI

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

Unapoendesha amri hii, haya ndiyo yanayotokea kwa nyuma ya pazia:

**1. Python hupakia programu yako ya FastAPI**:
- Huingiza maktaba zote zinazohitajika (FastAPI, Pydantic, OpenAI, n.k.)
- Hupakia vigeu vya mazingira kutoka kwenye faili yako ya `.env`
- Huunda kiolezo cha programu ya FastAPI chenye nyaraka za kiotomatiki

**2. Uvicorn husanidi seva ya ASGI**:
- Hufungamana na lango la 5000 na uwezo wa kushughulikia maombi ya async
- Huseti uelekezaji wa maombi wenye uthibitishaji wa kiotomatiki
- Huwasha upakiaji upya wa papo hapo kwa ajili ya usanidi (huanza upya faili zinapobadilika)
- Huzalisha nyaraka shirikishi za API

**3. Seva huanza kusikiliza**:
- Kituo chako cha amri huonyesha: `INFO: Uvicorn running on http://0.0.0.0:5000`
- Seva inaweza kushughulikia maombi mengi ya AI kwa wakati mmoja
- API yako iko tayari, ikiwa na nyaraka za kiotomatiki kwenye `http://localhost:5000/docs`

#### Unachopaswa Kuona Kila Kitu Kinapofanya Kazi

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Kuelewa matokeo ya FastAPI:**
- **Itatazama mabadiliko**: Upakiaji upya wa kiotomatiki umewashwa kwa ajili ya usanidi
- **Uvicorn inaendesha**: Seva ya ASGI yenye utendaji wa juu inatumika
- **Mchakato wa kipakiaji upya umeanzishwa**: Kifuatiliaji faili cha kuanzisha upya kiotomatiki
- **Uanzishaji wa programu umekamilika**: Programu ya FastAPI imeanzishwa kwa mafanikio
- **Nyaraka shirikishi zinapatikana**: Tembelea `/docs` kwa nyaraka za API za kiotomatiki

#### Kujaribu FastAPI Yako: Mbinu Mbalimbali Zenye Nguvu

FastAPI hutoa njia kadhaa rahisi za kujaribu API yako, ikijumuisha nyaraka shirikishi za kiotomatiki:

**Mbinu ya 1: Nyaraka Shirikishi za API (Inapendekezwa)**
1. Fungua kivinjari chako na uende kwenye `http://localhost:5000/docs`
2. Utaona Swagger UI ikiwa na ncha zako zote zimeandikwa
3. Bofya `/hello` → "Ijaribu" → Weka ujumbe wa jaribio → "Tekeleza"
4. Tazama jibu moja kwa moja kwenye kivinjari likiwa na umbizo linalofaa

**Mbinu ya 2: Jaribio Rahisi la Kivinjari**
1. Nenda kwenye `http://localhost:5000` kwa ncha ya msingi
2. Nenda kwenye `http://localhost:5000/health` kuangalia hali ya seva
3. Hii inathibitisha kwamba seva yako ya FastAPI inafanya kazi ipasavyo

**Mbinu ya 3: Jaribio la Mstari wa Amri (La Kina)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**Mbinu ya 4: Hati ya Jaribio ya Python** (sakinisha `requests` kwenye mazingira yako pepe kwanza)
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

#### Kutatua Matatizo ya Kawaida ya Uanzishaji

| Ujumbe wa Hitilafu | Maana Yake | Jinsi ya Kurekebisha |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | FastAPI haijasakinishwa | Endesha `pip install fastapi uvicorn` kwenye mazingira yako pepe |
| `ModuleNotFoundError: No module named 'uvicorn'` | Seva ya ASGI haijasakinishwa | Endesha `pip install uvicorn` kwenye mazingira yako pepe |
| `OSError: Missing environment variable(s): LLM_API_KEY` | Kigeu cha mazingira hakijapatikana | Hakikisha faili yako ya `.env` ina `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL`, na iko kwenye folda sawa na `api.py` |
| `Address already in use` | Lango la 5000 linatumika | Simamisha michakato mingine inayotumia lango la 5000 au badilisha lango |
| `ValidationError` | Data ya ombi hailingani na modeli ya Pydantic | Hakikisha umbizo la ombi lako linalingana na muundo unaotarajiwa |
| `HTTPException 422` | Huluki haiwezi kuchakatwa | Uthibitishaji wa ombi umeshindwa, angalia `/docs` kwa umbizo sahihi |
| `OpenAI API error` | Uthibitishaji wa huduma ya AI umeshindwa | Hakikisha `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL` zinalingana na mtoa huduma wako (kwa Microsoft Foundry, `LLM_MODEL` ni jina la deployment yako) |

#### Mbinu Bora za Usanidi

**Kupakia Upya Kiotomatiki**: FastAPI pamoja na Uvicorn hupakia upya kiotomatiki unapohifadhi mabadiliko kwenye faili zako za Python. Hii inamaanisha unaweza kurekebisha msimbo wako na kuujaribu mara moja bila kuanzisha upya wewe mwenyewe.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**Kuweka kumbukumbu kwa ajili ya usanidi**: Ili kuangalia hatua gani umefikia, ongeza ingizo la kumbukumbu ndani ya kishughulikiaji kilichopo cha `/hello`. Weka kumbukumbu ya tukio badala ya ujumbe wa mtu, jibu la modeli au ufunguo wa API.

```python
logger.info("Chat request validated")
```

### Kusanidi kwa GitHub Codespaces: Usanidi wa Wingu Umerahisishwa

GitHub Codespaces ni kama kuwa na kompyuta yenye nguvu ya usanidi kwenye wingu unayoweza kufikia kutoka kwenye kivinjari chochote. Ikiwa unafanya kazi kwenye Codespaces, kuna hatua chache za ziada za kufanya backend yako ipatikane kwa frontend yako.

#### Kuelewa Mtandao wa Codespaces

Katika mazingira ya usanidi wa ndani, kila kitu huendeshwa kwenye kompyuta moja:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (au file://)

Kwenye Codespaces seva huendeshwa kwenye mashine ya mbali, huku kivinjari chako kikifanya kazi kwenye kompyuta yako. Usambazaji wa faragha wa lango huunganisha vitu hivyo viwili. Acha mwonekano wa lango ukiwa **Faragha**: mfano huu hauna kuingia kwa akaunti wala kikomo cha matumizi ya backend.

#### Usanidi wa Codespaces Hatua kwa Hatua

**1. Anzisha seva hizo mbili ndani ya codespace.** Fuata [usanidi wa backend](./solution/backend/python/README.md) kwanza. Kutoka kwenye folda yake, huku mazingira yako pepe yakiwa yamewashwa:
```bash
python api.py
```

Kwenye kituo cha pili cha codespace, toa [frontend](./solution/frontend/README.md) kwenye lango la 3000.

**2. Unganisha kutoka kwenye kompyuta yako.** Kwenye kituo cha amri **kwenye kompyuta yako mwenyewe**, ingia kwenye GitHub CLI (`gh auth login`), kisha endesha amri ifuatayo. Ukiulizwa, chagua codespace ileile na uache amri ikiendelea kufanya kazi:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

[Amri ya usambazaji](https://cli.github.com/manual/gh_codespace_ports_forward) hufungamana na loopback kwa chaguo-msingi. Fungua `http://localhost:3000` kwenye kompyuta yako. Frontend inaweza kutumia anwani yake ya backend iliyopo ya `http://localhost:5000` bila kuchapisha lango lolote kati ya hayo mawili.

#### Kujaribu Usanidi Wako wa Codespace

**1. Jaribu backend moja kwa moja**:
Fungua `http://localhost:5000/health` kwenye kichupo kipya cha kivinjari. Unapaswa kuona:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. Jaribu kwa kutumia zana za msanidi za kivinjari**:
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

#### Codespaces dhidi ya Usanidi wa Ndani

| Kipengele | Usanidi wa Ndani | GitHub Codespaces |
|--------|-------------------|-------------------|
| **Mategemezi** | Sakinisha kwenye mazingira pepe | Sakinisha kwenye mazingira pepe ndani ya codespace |
| **Anwani ya backend kwenye kivinjari chako** | `http://localhost:5000` | `http://localhost:5000` wakati usambazaji wa faragha unaendelea |
| **Mahali mabadiliko yanapohifadhiwa** | Saraka yako ya ndani ya kazi | Codespace hadi uyakabidhi na kuyasukuma |
| **Utegemezi wa Intaneti** | Kwa ajili ya maombi ya API ya AI pekee | Unahitajika kwa kila kitu |

#### Vidokezo vya Usanidi wa Codespace

**Vigeu vya Mazingira katika Codespaces**:
Faili yako ya `.env` hufanya kazi vivyo hivyo katika Codespaces, lakini pia unaweza kuweka vigeu vya mazingira moja kwa moja kwenye Codespace:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**Udhibiti wa Lango**:
- Codespaces hutambua kiotomatiki programu yako inapoanza kusikiliza kwenye lango
- Unaweza kusambaza lango nyingi kwa wakati mmoja (ni muhimu ukiongeza hifadhidata baadaye)
- Lango hubaki kufikika mradi Codespace yako inaendelea kufanya kazi

**Mtiririko wa Kazi ya Usanidi**:
1. Fanya mabadiliko ya msimbo katika VS Code
2. FastAPI hupakia upya kiotomatiki (shukrani kwa hali ya upakiaji upya ya Uvicorn)
3. Jaribu mabadiliko kupitia lango la ndani la faragha
4. Yakabidhi na uyasukume ukiwa tayari

Acha kusambaza kwa kubonyeza Ctrl+C kwenye kituo cha amri cha ndani ukimaliza.

## Kuunda Kiolesura cha Mazungumzo cha Frontend: Mahali Binadamu Hukutana na AI

Sasa tutaunda kiolesura cha mtumiaji – sehemu inayoamua jinsi watu wanavyoingiliana na msaidizi wako wa AI. Kama muundo wa kiolesura cha iPhone ya kwanza, tunalenga kufanya teknolojia changamano ihisi rahisi kueleweka na kutumika kwa kawaida.

### Kuelewa Muundo wa Kisasa wa Frontend

Kiolesura chetu cha mazungumzo kitakuwa kile tunachokiita "Programu ya Ukurasa Mmoja" au SPA. Badala ya mtindo wa zamani ambapo kila bofyo hupakia ukurasa mpya, programu yetu husasishwa kwa ulaini na papo hapo:

**Tovuti za zamani**: Kama kusoma kitabu halisi – unafungua kurasa mpya kabisa
**Programu yetu ya mazungumzo**: Kama kutumia simu yako – kila kitu hutiririka na kusasishwa bila mshono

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

### Nguzo Tatu za Uendelezaji wa Frontend

Kila programu ya frontend – kuanzia tovuti rahisi hadi programu changamano kama Discord au Slack – hujengwa kwa kutumia teknolojia tatu kuu. Zifikirie kama msingi wa kila kitu unachokiona na kuingiliana nacho kwenye wavuti:

**HTML (Muundo)**: Huu ndio msingi wako
- Huamua vipengele vilivyopo (vitufe, sehemu za maandishi, kontena)
- Hutoa maana kwa maudhui (hiki ni kichwa, hii ni fomu, n.k.)
- Huunda muundo wa msingi ambao kila kitu kingine hujengwa juu yake

**CSS (Uwasilishaji)**: Huyu ndiye mpambaji wako wa ndani
- Hufanya kila kitu kionekane kizuri (rangi, fonti, mipangilio)
- Hushughulikia ukubwa tofauti wa skrini (simu dhidi ya kompyuta mpakato dhidi ya kompyuta kibao)
- Huunda uhuishaji laini na mrejesho wa kuona

**JavaScript (Tabia)**: Huu ndio ubongo wako
- Huitikia vitendo vya watumiaji (mibofyo, kuandika, kusogeza)
- Huwasiliana na backend yako na kusasisha ukurasa
- Hufanya kila kitu kiwe shirikishi na chenye mabadiliko

**Ifikirie kama usanifu wa majengo:**
- **HTML**: Ramani ya muundo (inayofafanua nafasi na uhusiano)
- **CSS**: Muundo wa urembo na mazingira (mtindo wa kuona na uzoefu wa mtumiaji)
- **JavaScript**: Mifumo ya kimakanika (utendaji na mwingiliano)

### Kwa Nini Muundo wa Kisasa wa JavaScript Ni Muhimu

Programu yetu ya mazungumzo itatumia mifumo ya kisasa ya JavaScript utakayoiona kwenye programu za kitaalamu. Kuelewa dhana hizi kutakusaidia unapokua kama msanidi programu:

**Muundo Unaotegemea Madarasa**: Tutapanga msimbo wetu katika madarasa, ambayo ni kama kuunda ramani za vitu
**Async/Await**: Njia ya kisasa ya kushughulikia shughuli zinazochukua muda (kama maombi ya API)
**Upangaji Unaotegemea Matukio**: Programu yetu huitikia vitendo vya mtumiaji (mibofyo, mibofyo ya vitufe) badala ya kufanya kazi katika mzunguko
**Udhibiti wa DOM**: Kusasisha maudhui ya ukurasa wa wavuti kwa nguvu kulingana na mwingiliano wa mtumiaji na majibu ya API

### Kuweka Muundo wa Mradi

Unda saraka ya frontend yenye muundo huu uliopangwa:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**Kuelewa usanifu:**
- **Hutenganisha** masuala ya muundo (HTML), utendaji (JavaScript), na mwonekano (CSS)
- **Hudumisha** muundo rahisi wa faili ambao ni rahisi kuvinjari na kurekebisha
- **Hufuata** mbinu bora za uundaji wa wavuti kwa ajili ya mpangilio na udumishaji

### Kujenga Msingi wa HTML: Muundo wa Kisemantiki kwa Ufikivu

Tuanze na muundo wa HTML. Uundaji wa kisasa wa wavuti unasisitiza "HTML ya kisemantiki" – kutumia vipengele vya HTML vinavyoeleza wazi kusudi lake, si mwonekano wake tu. Hii hufanya programu yako iweze kufikiwa na visomaji skrini, injini za utafutaji na zana nyingine.

**Kwa nini HTML ya kisemantiki ni muhimu**: Fikiria ukimwelezea mtu programu yako ya mazungumzo kupitia simu. Ungesema "kuna kichwa chenye jina, eneo kuu ambamo mazungumzo huonekana, na fomu iliyo chini ya kuandika ujumbe." HTML ya kisemantiki hutumia vipengele vinavyolingana na maelezo haya ya kawaida.

Unda `index.html` kwa kutumia alama hizi zilizopangwa kwa makini:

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

**Kuelewa kila kipengele cha HTML na kusudi lake:**

#### Muundo wa Hati
- **`<!DOCTYPE html>`**: Huiambia kivinjari kwamba hii ni HTML5 ya kisasa
- **`<html lang="en">`**: Hubainisha lugha ya ukurasa kwa visomaji skrini na zana za tafsiri
- **`<meta charset="UTF-8">`**: Huhakikisha usimbaji sahihi wa herufi kwa maandishi ya kimataifa
- **`<meta name="viewport"...>`**: Hufanya ukurasa uendane na simu kwa kudhibiti ukuzaji na kipimo

#### Vipengele vya Kisemantiki
- **`<header>`**: Hutambulisha wazi sehemu ya juu yenye jina na maelezo
- **`<main>`**: Hubainisha eneo kuu la maudhui (ambapo mazungumzo hufanyika)
- **`<form>`**: Ni sahihi kisemantiki kwa ingizo la mtumiaji, na huwezesha urambazaji sahihi kwa kibodi

#### Vipengele vya Ufikivu
- **`role="log"`**: Huiambia visomaji skrini kwamba eneo hili lina kumbukumbu ya ujumbe iliyopangwa kwa mpangilio wa wakati
- **`aria-live="polite"`**: Hutangaza ujumbe mpya kwa visomaji skrini bila kukatiza
- **`aria-label`**: Hutoa lebo zinazoeleza vidhibiti vya fomu
- **`required`**: Kivinjari huthibitisha kwamba watumiaji wameingiza ujumbe kabla ya kutuma

#### Muunganisho wa CSS na JavaScript
- **Sifa za `class`**: Hutoa vishikizo vya mitindo kwa CSS (k.m., `chat-container`, `input-group`)
- **Sifa za `id`**: Huruhusu JavaScript kupata na kuchezea vipengele maalum
- **Mahali pa hati:** Faili ya JavaScript hupakiwa mwishoni ili HTML ipakie kwanza

**Kwa nini muundo huu hufanya kazi:**
- **Mtiririko wa kimantiki**: Kichwa → Maudhui kuu → Fomu ya ingizo hulingana na mpangilio wa kawaida wa usomaji
- **Ufikivu wa kibodi**: Watumiaji wanaweza kutumia kitufe cha Tab kupitia vipengele vyote shirikishi
- **Rafiki kwa visomaji skrini**: Alama za maeneo na maelezo yaliyo wazi kwa watumiaji wenye ulemavu wa kuona
- **Huendana na simu**: Lebo ya meta ya viewport huwezesha muundo unaojirekebisha
- **Uboreshaji endelevu**: Hufanya kazi hata kama CSS au JavaScript itashindwa kupakiwa

### Kuongeza JavaScript Shirikishi: Mantiki ya Kisasa ya Programu za Wavuti

Sasa tujenge JavaScript inayoifanya kiolesura chetu cha mazungumzo kiwe hai. Tutatumia mifumo ya kisasa ya JavaScript utakayokutana nayo katika uundaji wa kitaalamu wa wavuti, ikijumuisha madarasa ya ES6, async/await, na upangaji programu unaoendeshwa na matukio.

#### Kuelewa Usanifu wa Kisasa wa JavaScript

Badala ya kuandika msimbo wa kiutaratibu (msururu wa vitendaji vinavyoendeshwa kwa mpangilio), tutaunda **usanifu unaotegemea madarasa**. Fikiria darasa kama ramani ya kuunda vitu – kama vile ramani ya mbunifu inavyoweza kutumiwa kujenga nyumba nyingi.

**Kwa nini utumie madarasa kwa programu za wavuti?**
- **Mpangilio**: Utendaji wote unaohusiana huwekwa pamoja
- **Utumiaji tena**: Unaweza kuunda vipengele vingi vya mazungumzo kwenye ukurasa mmoja
- **Urahisi wa udumishaji**: Rahisi zaidi kutafuta hitilafu na kurekebisha vipengele maalum
- **Kiwango cha kitaalamu**: Mfumo huu hutumika katika mifumo kama React, Vue, na Angular

Unda `app.js` kwa kutumia JavaScript hii ya kisasa, iliyopangwa vizuri:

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

#### Kuelewa Kila Dhana ya JavaScript

**Muundo wa Darasa la ES6**:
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

**Mfumo wa Async/Await**:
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

**Upangaji Programu Unaotegemea Matukio**:
Badala ya kuendelea kuangalia kama jambo fulani limetokea, "husikiliza" matukio:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**Udanganyifu wa DOM**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### Usalama na Mbinu Bora

**Kuzuia XSS**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**Kwa nini hili ni muhimu**: Mtumiaji akiandika `<script>alert('hack')</script>`, kitendaji hiki huhakikisha yanaonyeshwa kama maandishi badala ya kutekelezwa kama msimbo.

**Kushughulikia Hitilafu**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**Mambo ya Kuzingatia Kuhusu Uzoefu wa Mtumiaji**:
- **Kiolesura chenye matumaini**: Ongeza ujumbe wa mtumiaji mara moja, usisubiri jibu la seva
- **Hali za upakiaji**: Zima vitufe na uonyeshe "Inatuma..." unaposubiri
- **Kusogeza kiotomatiki**: Hakikisha ujumbe mpya zaidi unaonekana
- **Uthibitishaji wa ingizo**: Usitume ujumbe usio na kitu
- **Njia za mkato za kibodi**: Kitufe cha Enter hutuma ujumbe (kama programu halisi za mazungumzo)

#### Kuelewa Mtiririko wa Programu

1. **Ukurasa hupakiwa** → tukio la `DOMContentLoaded` hutokea → `new ChatApp()` huundwa
2. **Kijenzi huendeshwa** → Hupata marejeleo ya vipengele vya DOM → Huanzisha visikilizaji vya matukio
3. **Mtumiaji huandika ujumbe** → Hubonyeza Enter au Send → `handleSubmit` huendeshwa
4. **handleSubmit** → Huthibitisha ingizo → Huonyesha hali ya upakiaji → Huita API
5. **API hujibu** → Huongeza ujumbe wa AI kwenye mazungumzo → Huwasha kiolesura tena
6. **Tayari kwa ujumbe unaofuata** → Mtumiaji anaweza kuendelea kuzungumza

Usanifu huu unaweza kupanuliwa – unaweza kuongeza kwa urahisi vipengele kama kuhariri ujumbe, kupakia faili, au nyuzi nyingi za mazungumzo bila kuandika upya muundo msingi.

### 🎯 Tathmini ya Kifundishaji: Usanifu wa Kisasa wa Frontend

**Uelewa wa Usanifu**: Umetekeleza programu kamili ya ukurasa mmoja ukitumia mifumo ya kisasa ya JavaScript. Hii inawakilisha uundaji wa frontend wa kiwango cha kitaalamu.

**Dhana Muhimu Ulizobobea**:
- **Usanifu wa Darasa la ES6**: Muundo wa msimbo uliopangwa na rahisi kudumisha
- **Mifumo ya Async/Await**: Upangaji programu wa kisasa usiolandanishwa
- **Upangaji Programu Unaotegemea Matukio**: Muundo wa kiolesura cha mtumiaji kinachojibu
- **Mbinu Bora za Usalama**: Kuzuia XSS na kuthibitisha ingizo

**Uhusiano na Sekta**: Mifumo uliyojifunza (usanifu unaotegemea madarasa, shughuli zisizolandanishwa, udanganyifu wa DOM) ndiyo msingi wa mifumo ya kisasa kama React, Vue, na Angular. Unajenga kwa kutumia fikra zilezile za usanifu zinazotumiwa katika programu za uzalishaji.

**Swali la Tafakari**: Unawezaje kupanua programu hii ya mazungumzo ili ishughulikie mazungumzo mengi au uthibitishaji wa watumiaji? Fikiria mabadiliko ya usanifu yanayohitajika na jinsi muundo wa darasa unavyoweza kubadilika.

### Kuweka Mitindo kwenye Kiolesura Chako cha Mazungumzo

Sasa tuunde kiolesura cha kisasa na cha kuvutia cha mazungumzo kwa kutumia CSS. Mitindo mizuri hufanya programu yako ionekane ya kitaalamu na kuboresha uzoefu wa jumla wa mtumiaji. Tutatumia vipengele vya kisasa vya CSS kama Flexbox, CSS Grid, na sifa maalum kwa muundo unaojirekebisha na unaofikika.

Unda `styles.css` kwa kutumia mitindo hii ya kina:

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

**Kuelewa usanifu wa CSS:**
- **Hutumia** sifa maalum za CSS (vigezo) kwa mandhari thabiti na udumishaji rahisi
- **Hutekeleza** mpangilio wa Flexbox kwa muundo unaojirekebisha na upangaji sahihi
- **Hujumuisha** uhuishaji laini wa mwonekano wa ujumbe bila kuvuruga
- **Hutoa** tofauti ya mwonekano kati ya ujumbe wa mtumiaji, majibu ya AI, na hali za hitilafu
- **Hufanya kazi na** muundo unaojirekebisha kwenye vifaa vya mezani na simu
- **Huzingatia** ufikivu kupitia mapendeleo ya kupunguza mwendo na uwiano sahihi wa utofautishaji
- **Hutoa** usaidizi wa hali nyeusi kulingana na mapendeleo ya mfumo wa mtumiaji

### Kusanidi URL ya Backend Yako

Ikiwa unafuata mwongozo unaotegemea madarasa, weka anwani ya backend katika kijenzi:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**Kubainisha URL ya backend yako:**
- **Uundaji wa ndani**: Tumia `http://localhost:5000` ikiwa unaendesha frontend na backend zote ndani ya kifaa chako
- **Codespaces**: Usambazaji wa faragha wa port hapo juu hutumia anwani ileile. [Frontend iliyotolewa](../../../9-chat-project/solution/frontend/app.js) hutumia `const BASE_URL` badala ya sifa ya darasa; thamani yake chaguomsingi tayari inalingana.
- **Uzalishaji**: Badilisha na kikoa chako halisi unapoweka kwenye huduma ya kupangisha

> 💡 **Kidokezo cha Kujaribu**: Unaweza kujaribu backend yako moja kwa moja kwa kutembelea URL ya msingi kwenye kivinjari chako. Unapaswa kuona ujumbe wa makaribisho kutoka kwa seva yako ya FastAPI.



## Kujaribu na Kuweka Mtandaoni

Kwa kuwa sasa umejenga vipengele vya frontend na backend, tujaribu kama vyote vinafanya kazi pamoja na kuchunguza chaguo za kuviweka mtandaoni ili kushiriki msaidizi wako wa mazungumzo na wengine.

### Mchakato wa Kujaribu Ndani ya Kifaa

Fuata hatua hizi kujaribu programu yako kamili:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**Mchakato wa kujaribu hatua kwa hatua:**

1. **Anzisha seva yako ya backend**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **Thibitisha kwamba API inafanya kazi**:
   - Fungua `http://localhost:5000` kwenye kivinjari chako
   - Unapaswa kuona ujumbe wa makaribisho kutoka kwa seva yako ya FastAPI

3. **Fungua frontend yako**:
   - Nenda kwenye saraka yako ya frontend
   - Fungua `index.html` kwenye kivinjari chako
   - Au tumia kiendelezi cha Live Server cha VS Code kwa uzoefu bora wa uundaji

4. **Jaribu utendaji wa mazungumzo**:
   - Andika ujumbe kwenye sehemu ya ingizo
   - Bofya "Send" au bonyeza Enter
   - Thibitisha kwamba AI inajibu ipasavyo
   - Angalia koni ya kivinjari ili kuona kama kuna hitilafu zozote za JavaScript

### Kutatua Matatizo ya Kawaida

| Tatizo | Dalili | Suluhisho |
|---------|----------|----------|
| **Hitilafu ya CORS** | Frontend haiwezi kufikia backend | Hakikisha FastAPI CORSMiddleware imesanidiwa ipasavyo |
| **Hitilafu ya API Key** | Majibu ya 401 Unauthorized | Angalia kigezo chako cha mazingira cha `LLM_API_KEY` |
| **Muunganisho Umekataliwa** | Hitilafu za mtandao kwenye frontend | Thibitisha URL ya backend na kwamba seva ya FastAPI inaendeshwa |
| **Hakuna Jibu la AI** | Majibu matupu au yenye hitilafu | Angalia kumbukumbu za backend ili kuona matatizo ya kiwango cha matumizi ya API au uthibitishaji |

**Hatua za kawaida za utatuzi:**
- **Angalia** koni ya Zana za Wasanidi Programu ya kivinjari ili kuona hitilafu za JavaScript
- **Thibitisha** kwamba kichupo cha Network kinaonyesha maombi na majibu ya API yaliyofaulu
- **Kagua** matokeo ya terminal ya backend ili kuona hitilafu za Python au matatizo ya API
- **Thibitisha** kwamba vigezo vya mazingira vimepakiwa na vinaweza kufikiwa ipasavyo

## 📈 Ratiba ya Ubobezi Wako katika Uundaji wa Programu za AI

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

**🎓 Hatua ya Kuhitimu**: Umefanikiwa kujenga programu kamili inayoendeshwa na AI ukitumia teknolojia na mifumo ileile ya usanifu inayowezesha wasaidizi wa kisasa wa AI. Ujuzi huu unawakilisha muunganiko wa uundaji wa kawaida wa wavuti na ujumuishaji wa kisasa wa AI.

**🔄 Uwezo wa Kiwango Kinachofuata**:
- Uko tayari kuchunguza mifumo ya hali ya juu ya AI (LangChain, LangGraph)
- Umejiandaa kujenga programu za AI zinazotumia aina nyingi za data (maandishi, picha, sauti)
- Una uwezo wa kutekeleza hifadhidata za vekta na mifumo ya urejeshaji
- Una msingi wa kujifunza kwa mashine na urekebishaji mahususi wa modeli za AI

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Boresha msaidizi wa mazungumzo kwa kuongeza historia ya mazungumzo na uhifadhi wa ujumbe. Changamoto hii itakusaidia kuelewa jinsi ya kudhibiti hali katika programu za mazungumzo na kutekeleza uhifadhi wa data kwa ajili ya kuboresha uzoefu wa mtumiaji.

**Maelekezo:** Rekebisha programu ya mazungumzo ili ijumuisha historia ya mazungumzo inayohifadhiwa kati ya vipindi. Ongeza utendaji wa kuhifadhi ujumbe wa mazungumzo kwenye hifadhi ya ndani, kuonyesha historia ya mazungumzo ukurasa unapopakiwa, na kujumuisha kitufe cha "Futa Historia". Pia tekeleza viashirio vya kuandika na mihuri ya muda ya ujumbe ili kufanya uzoefu wa mazungumzo uonekane wa uhalisia zaidi.

Pata maelezo zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## Kazi: Jenga Msaidizi Wako Binafsi wa AI

Sasa utaunda utekelezaji wako mwenyewe wa msaidizi wa AI. Badala ya kunakili tu msimbo wa mafunzo, hii ni fursa ya kutumia dhana ulizojifunza huku ukijenga kitu kinachoakisi mambo yanayokuvutia na matumizi yako.

### Mahitaji ya Mradi

Tuanze kwa kusanidi mradi wako kwa muundo safi na uliopangwa:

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

### Kazi Kuu za Utekelezaji

**Uundaji wa Backend:**
- **Chukua** msimbo wetu wa FastAPI na uufanye uwe wako
- **Unda** haiba ya kipekee ya AI – labda msaidizi wa kupika mwenye msaada, mshirika wa ubunifu wa uandishi, au rafiki wa kusoma?
- **Ongeza** ushughulikiaji thabiti wa hitilafu ili programu yako isiharibike mambo yanapokwenda vibaya
- **Andika** nyaraka zilizo wazi kwa yeyote anayetaka kuelewa jinsi API yako inavyofanya kazi

**Uundaji wa Frontend:**
- **Jenga** kiolesura cha mazungumzo kinachoeleweka na kumkaribisha mtumiaji
- **Andika** JavaScript safi na ya kisasa ambayo ungejivunia kuwaonyesha wasanidi programu wengine
- **Buni** mitindo maalum inayoakisi haiba ya AI yako – ya kufurahisha na yenye rangi? Safi na rahisi? Uamuzi ni wako kabisa!
- **Hakikisha** inafanya kazi vizuri kwenye simu na kompyuta

**Mahitaji ya Kubinafsisha:**
- **Chagua** jina na haiba ya kipekee kwa msaidizi wako wa AI – labda kitu kinachoakisi mambo yanayokuvutia au matatizo unayotaka kutatua
- **Geuza kukufaa** muundo wa mwonekano ili ulingane na mtindo wa msaidizi wako
- **Andika** ujumbe wa makaribisho unaovutia unaowafanya watu watake kuanza kuzungumza
- **Jaribu** msaidizi wako kwa aina mbalimbali za maswali ili kuona jinsi anavyojibu

### Mawazo ya Maboresho (Si Lazima)

Unataka kuupeleka mradi wako kwenye kiwango kinachofuata? Haya hapa mawazo ya kufurahisha ya kuchunguza:

| Kipengele | Maelezo | Ujuzi Utakaoufanyia Mazoezi |
|---------|-------------|------------------------|
| **Historia ya Ujumbe** | Kumbuka mazungumzo hata baada ya ukurasa kuonyeshwa upya | Kufanya kazi na localStorage, kushughulikia JSON |
| **Viashirio vya Kuandika** | Onyesha "AI inaandika..." unaposubiri majibu | Uhuishaji wa CSS, upangaji programu usiolandanishwa |
| **Mihuri ya Muda ya Ujumbe** | Onyesha wakati kila ujumbe ulipotumwa | Uumbizaji wa tarehe na saa, muundo wa UX |
| **Hamisha Mazungumzo** | Waruhusu watumiaji wapakue mazungumzo yao | Ushughulikiaji wa faili, uhamishaji wa data |
| **Kubadilisha Mandhari** | Kubadilisha kati ya hali nyeupe na nyeusi | Vigezo vya CSS, mapendeleo ya mtumiaji |
| **Ingizo la Sauti** | Ongeza utendaji wa kubadilisha matamshi kuwa maandishi | API za Wavuti, ufikivu |

### Upimaji na Nyaraka

**Uhakikisho wa Ubora:**
- **Pima** programu yako kwa aina mbalimbali za ingizo na hali za kipekee
- **Thibitisha** kuwa muundo unaobadilika unafanya kazi kwenye ukubwa tofauti wa skrini
- **Kagua** ufikivu kwa kutumia uelekezaji wa kibodi na visoma skrini
- **Thibitisha** kuwa HTML na CSS zinatii viwango

**Mahitaji ya Nyaraka:**
- **Andika** README.md inayoeleza mradi wako na jinsi ya kuuendesha
- **Jumuisha** picha za skrini za kiolesura chako cha mazungumzo kikiwa kinatumika
- **Andika** nyaraka kuhusu vipengele vyovyote vya kipekee au marekebisho uliyoongeza
- **Toa** maagizo wazi ya usanidi kwa watengenezaji wengine

### Miongozo ya Kuwasilisha

**Vitu vya Kuwasilisha vya Mradi:**
1. Folda kamili ya mradi yenye msimbo wote wa chanzo
2. README.md yenye maelezo ya mradi na maagizo ya usanidi
3. Picha za skrini zinazoonyesha msaidizi wako wa mazungumzo akifanya kazi
4. Tafakari fupi kuhusu ulichojifunza na changamoto ulizokumbana nazo

**Vigezo vya Tathmini:**
- **Utendaji**: Je, msaidizi wa mazungumzo hufanya kazi inavyotarajiwa?
- **Ubora wa Msimbo**: Je, msimbo umepangwa vizuri, una maelezo na ni rahisi kuudumisha?
- **Muundo**: Je, kiolesura kinavutia kwa mwonekano na ni rahisi kutumia?
- **Ubunifu**: Utekelezaji wako ni wa kipekee na umebinafsishwa kwa kiwango gani?
- **Nyaraka**: Je, maagizo ya usanidi yako wazi na kamili?

> 💡 **Kidokezo cha Mafanikio**: Anza na mahitaji ya msingi kwanza, kisha ongeza maboresho baada ya kila kitu kufanya kazi. Lenga kuunda matumizi bora ya msingi kabla ya kuongeza vipengele vya kina.

## Suluhisho

[Suluhisho](./solution/README.md)

## Changamoto za Ziada

Uko tayari kupeleka msaidizi wako wa AI katika kiwango kingine? Jaribu changamoto hizi za kina zitakazokuza uelewa wako wa ujumuishaji wa AI na ukuzaji wa wavuti.

### Kubinafsisha Haiba

Uchawi wa kweli hutokea unapompa msaidizi wako wa AI haiba ya kipekee. Jaribu maagizo tofauti ya mfumo ili kuunda wasaidizi maalum:

**Mfano wa Msaidizi wa Kitaalamu:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**Mfano wa Msaidizi wa Uandishi wa Ubunifu:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**Mfano wa Mshauri wa Kiufundi:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### Maboresho ya Sehemu ya Mbele

Badilisha kiolesura chako cha mazungumzo kwa maboresho haya ya mwonekano na utendaji:

**Vipengele vya Juu vya CSS:**
- **Tekeleza** uhuishaji na mabadiliko laini ya ujumbe
- **Ongeza** miundo maalum ya viputo vya mazungumzo kwa maumbo na mabadiliko ya rangi ya CSS
- **Unda** uhuishaji wa kiashiria cha kuandika unaoonekana AI inapokuwa "inafikiria"
- **Buni** miitikio ya emoji au mfumo wa kukadiria ujumbe

**Maboresho ya JavaScript:**
- **Ongeza** mikato ya kibodi (Ctrl+Enter kutuma, Escape kufuta ingizo)
- **Tekeleza** kipengele cha kutafuta na kuchuja ujumbe
- **Unda** kipengele cha kuhamisha mazungumzo (pakua kama maandishi au JSON)
- **Ongeza** uhifadhi wa kiotomatiki kwenye localStorage ili kuzuia upotevu wa ujumbe

### Ujumuishaji wa Kina wa AI

**Haiba Nyingi za AI:**
- **Unda** menyu kunjuzi ya kubadilisha kati ya haiba tofauti za AI
- **Hifadhi** haiba anayopendelea mtumiaji kwenye localStorage
- **Tekeleza** ubadilishaji wa muktadha unaodumisha mwendelezo wa mazungumzo

**Vipengele vya Majibu Mahiri:**
- **Ongeza** utambuzi wa muktadha wa mazungumzo (AI hukumbuka ujumbe uliotangulia)
- **Tekeleza** mapendekezo mahiri kulingana na mada ya mazungumzo
- **Unda** vitufe vya majibu ya haraka kwa maswali ya kawaida

> 🎯 **Lengo la Kujifunza**: Changamoto hizi za ziada zinakusaidia kuelewa mifumo ya kina ya ukuzaji wa wavuti na mbinu za ujumuishaji wa AI zinazotumika katika programu za uzalishaji.

## Muhtasari na Hatua Zinazofuata

Hongera! Umefanikiwa kujenga msaidizi kamili wa mazungumzo unaotumia AI kuanzia mwanzo. Mradi huu umekupa uzoefu wa vitendo wa kutumia teknolojia za kisasa za ukuzaji wa wavuti na ujumuishaji wa AI – ujuzi unaozidi kuwa na thamani katika ulimwengu wa teknolojia wa leo.

### Uliyofanikiwa Kutimiza

Katika somo hili, umejifunza teknolojia na dhana kadhaa muhimu:

**Utengenezaji wa Sehemu ya Nyuma:**
- **Uliunganisha** na mtoa huduma wa modeli ya AI (Microsoft Foundry au Ollama) kwa ajili ya utendaji wa AI
- **Ulijenga** API ya RESTful kwa kutumia FastAPI yenye ushughulikiaji sahihi wa makosa
- **Utekeleze** uthibitishaji salama kwa kutumia vigezo vya mazingira
- **Ulisanidi** CORS kwa maombi ya asili mbalimbali kati ya sehemu ya mbele na sehemu ya nyuma

**Utengenezaji wa Sehemu ya Mbele:**
- **Uliunda** kiolesura cha mazungumzo kinachobadilika kwa kutumia HTML ya kisemantiki
- **Utekeleze** JavaScript ya kisasa yenye async/await na usanifu unaotegemea madarasa
- **Ulibuni** kiolesura cha mtumiaji kinachovutia kwa kutumia CSS Grid, Flexbox na uhuishaji
- **Uliongeza** vipengele vya ufikivu na kanuni za muundo unaobadilika

**Ujumuishaji wa Mfumo Kamili:**
- **Uliunganisha** sehemu ya mbele na sehemu ya nyuma kupitia miito ya HTTP API
- **Ulishughulikia** mwingiliano wa watumiaji wa wakati halisi na mtiririko wa data usio sawia
- **Utekeleze** ushughulikiaji wa makosa na mrejesho kwa mtumiaji katika programu nzima
- **Ulijaribu** mtiririko kamili wa kazi wa programu, kuanzia ingizo la mtumiaji hadi jibu la AI

### Matokeo Muhimu ya Kujifunza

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

Mradi huu umekutambulisha kwa misingi ya kujenga programu zinazotumia AI, ambazo zinawakilisha mustakabali wa ukuzaji wa wavuti. Sasa unaelewa jinsi ya kuunganisha uwezo wa AI kwenye programu za kawaida za wavuti, na kuunda matumizi ya kuvutia kwa watumiaji yanayohisi kuwa na akili na yanayojibu kwa haraka.

### Matumizi ya Kitaalamu

Ujuzi uliokuza katika somo hili unatumika moja kwa moja katika taaluma za kisasa za utengenezaji programu:

- **Utengenezaji wa wavuti wa mfumo kamili** kwa kutumia mifumo na API za kisasa
- **Ujumuishaji wa AI** katika programu za wavuti na programu za simu
- **Ubunifu na utengenezaji wa API** kwa usanifu wa huduma ndogo
- **Utengenezaji wa kiolesura cha mtumiaji** unaolenga ufikivu na muundo unaobadilika
- **Mbinu za DevOps** zinazojumuisha usanidi wa mazingira na upelekaji

### Kuendeleza Safari Yako ya Utengenezaji wa AI

**Hatua Zinazofuata za Kujifunza:**
- **Chunguza** modeli na API za AI za kina zaidi (GPT-4, Claude, Gemini)
- **Jifunze** mbinu za uhandisi wa vidokezo ili kupata majibu bora ya AI
- **Jifunze** kanuni za usanifu wa mazungumzo na uzoefu wa mtumiaji wa roboti za mazungumzo
- **Chunguza** usalama wa AI, maadili na mbinu za ukuzaji wa AI unaowajibika
- **Jenga** programu changamano zaidi zenye kumbukumbu ya mazungumzo na utambuzi wa muktadha

**Mawazo ya Miradi ya Kina:**
- Vyumba vya mazungumzo vya watumiaji wengi vyenye usimamizi wa AI
- Roboti za mazungumzo za huduma kwa wateja zinazotumia AI
- Wasaidizi wa kufundisha wenye mafunzo yaliyobinafsishwa
- Washiriki wa uandishi wa ubunifu wenye haiba tofauti za AI
- Wasaidizi wa nyaraka za kiufundi kwa watengenezaji

## Kuanza na GitHub Codespaces

Ungependa kujaribu mradi huu katika mazingira ya ukuzaji wa wingu? GitHub Codespaces hutoa usanidi kamili wa ukuzaji ndani ya kivinjari chako, unaofaa kabisa kwa kujaribu programu za AI bila kuhitaji usanidi wa ndani.

### Kusanidi Mazingira Yako ya Ukuzaji

**Hatua ya 1: Unda kutoka kwa Kiolezo**
- **Nenda** kwenye [hazina ya Web Dev For Beginners](https://github.com/microsoft/Web-Dev-For-Beginners)
- **Bofya** "Tumia kiolezo hiki" kwenye kona ya juu kulia (hakikisha umeingia kwenye GitHub)

![Kiolesura cha kuunda kutoka kwa kiolezo kinachoonyesha kitufe cha kijani cha "Tumia kiolezo hiki"](../../../translated_images/sw/template.67ad477109d29a2b.webp)

**Hatua ya 2: Anzisha Codespaces**
- **Fungua** hazina uliyounda hivi karibuni
- **Bofya** kitufe cha kijani cha "Msimbo" na uchague "Codespaces"
- **Chagua** "Unda codespace kwenye main" ili kuanzisha mazingira yako ya ukuzaji

![Kiolesura cha kuunda codespace chenye chaguo za kuanzisha mazingira ya ukuzaji wa wingu](../../../translated_images/sw/codespace.bcecbdf5d2747d3d.webp)

**Hatua ya 3: Usanidi wa Mazingira**
Baada ya Codespace yako kupakia, utaweza kufikia:
- **Python, Node.js na zana zote muhimu za ukuzaji** zikiwa zimesakinishwa mapema
- **Kiolesura cha VS Code** chenye viendelezi vya ukuzaji wa wavuti
- **Ufikiaji wa kituo cha amri** kwa kuendesha seva za sehemu ya nyuma na sehemu ya mbele
- **Uelekezaji wa milango** kwa ajili ya kujaribu programu zako

**Hatua ya 4: Ongeza mipangilio ya mtoa huduma wako wa AI**
Codespaces haikupi ufunguo wa AI. Ongeza `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL` kama [siri za Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) au uziweke kwenye faili ya `.env` ya sehemu ya nyuma. Ukitumia Ollama, lazima iendeshwe mahali pamoja na sehemu yako ya nyuma, kwa hivyo Microsoft Foundry kwa kawaida ni rahisi zaidi katika Codespace.

**Codespaces hutoa:**
- **Huondoa** matatizo ya usanidi na mipangilio ya mazingira ya ndani
- **Hutoa** mazingira thabiti ya ukuzaji kwenye vifaa mbalimbali
- **Hujumuisha** zana na viendelezi vilivyosaniwa awali kwa ajili ya ukuzaji wa wavuti
- **Hutoa** muunganisho usio na mshono na GitHub kwa udhibiti wa matoleo na ushirikiano

> 🚀 **Kidokezo cha Kitaalamu**: Codespaces inafaa kabisa kwa kujifunza na kutengeneza mifano ya programu za AI, kwa kuwa hushughulikia kiotomatiki usanidi changamano wa mazingira na kukuwezesha kuzingatia kujenga na kujifunza badala ya kutatua matatizo ya usanidi.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->