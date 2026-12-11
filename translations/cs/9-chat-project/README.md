# Vytvořte chatovacího asistenta s AI

Pamatujete si na Star Trek, kde posádka bezstarostně konverzovala s lodním počítačem, pokládala mu složité otázky a dostávala promyšlené odpovědi? To, co v 60. letech působilo jako čistá science fiction, si dnes můžete vytvořit pomocí webových technologií, které už znáte.

V této lekci vytvoříme chatovacího asistenta s AI pomocí HTML, CSS, JavaScriptu a integrace s backendem. Zjistíte, jak lze stejnými dovednostmi, které jste se dosud učili, propojit aplikaci s výkonnými službami AI, jež dokážou chápat kontext a vytvářet smysluplné odpovědi.

Představte si AI jako přístup k rozsáhlé knihovně, která nejen vyhledává informace, ale také je dokáže syntetizovat do souvislých odpovědí přizpůsobených vašim konkrétním otázkám. Místo prohledávání tisíců stránek dostanete přímé odpovědi zohledňující kontext.

Integrace probíhá prostřednictvím známých webových technologií, které spolupracují. HTML vytváří chatovací rozhraní, CSS se stará o vizuální podobu, JavaScript zpracovává interakce uživatele a backendové API vše propojuje se službami AI. Je to podobné, jako když různé části orchestru spolupracují na vytvoření symfonie.

V podstatě stavíme most mezi přirozenou lidskou komunikací a strojovým zpracováním. Naučíte se jak technicky integrovat služby AI, tak používat návrhové vzory, díky nimž interakce působí intuitivně.

Na konci této lekce vám integrace AI bude připadat méně jako záhadný proces a více jako další API, se kterým můžete pracovat. Pochopíte základní vzory, které pohánějí aplikace jako ChatGPT a Claude, a využijete přitom stejné principy vývoje webových aplikací, které jste se dosud učili.

## ⚡ Co zvládnete během příštích 5 minut

**Rychlý postup pro zaneprázdněné vývojáře**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **1. minuta**: Vyberte poskytovatele modelu: nasaďte model v [Microsoft Foundry](https://ai.azure.com/) nebo nainstalujte [Ollama](https://ollama.com/) (viz [Výběr poskytovatele modelu AI](#choosing-an-ai-model-provider))
- **2. minuta**: Nastavte `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL` proměnné prostředí pro tohoto poskytovatele (`export LLM_MODEL="gpt-5-mini"` v macOS/Linuxu, `$env:LLM_MODEL="gpt-5-mini"` v PowerShellu)
- **3. minuta**: Uložte níže uvedený kód jako `test.py`
- **4. minuta**: Spusťte jej: `python test.py`
- **5. minuta**: Sledujte, jak váš vlastní kód vygeneruje první odpověď AI

**Kód pro rychlý test**:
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

**Proč je to důležité**: Za 5 minut zažijete kouzlo programové interakce s AI. Jde o základní stavební kámen, na kterém stojí každá aplikace s AI, kterou používáte.

Takto bude vypadat váš hotový projekt:

![Rozhraní chatovací aplikace zobrazující konverzaci mezi uživatelem a asistentem AI](../../../translated_images/cs/screenshot.0a1ee0d123df681b.webp)

## 🗺️ Vaše cesta vývojem aplikací s AI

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

**Cíl vaší cesty**: Na konci této lekce vytvoříte kompletní aplikaci poháněnou AI pomocí stejných technologií a vzorů, které pohánějí moderní asistenty AI, jako jsou ChatGPT, Claude a Google Bard.

## Porozumění AI: od záhady k mistrovství

Než se pustíme do kódu, pojďme si ujasnit, s čím pracujeme. Pokud už jste používali API, znáte základní postup: odešlete požadavek a obdržíte odpověď. 

API AI mají podobnou strukturu, ale místo načítání předem uložených dat z databáze vytvářejí nové odpovědi na základě vzorů, které se naučily z obrovského množství textu. Je to jako rozdíl mezi katalogizačním systémem knihovny a vzdělaným knihovníkem, který dokáže syntetizovat informace z více zdrojů.

### Co vlastně znamená „generativní AI“?

Představte si, jak Rosettská deska pomohla učencům porozumět egyptským hieroglyfům díky rozpoznání vzorů mezi známými a neznámými jazyky. Modely AI fungují podobně – v obrovském množství textu hledají vzory, aby pochopily, jak funguje jazyk, a pak tyto vzory využívají k vytváření vhodných odpovědí na nové otázky.

**Vysvětlím to na jednoduchém srovnání:**
- **Tradiční databáze**: Jako když požádáte o rodný list – pokaždé dostanete úplně stejný dokument
- **Vyhledávač**: Jako když požádáte knihovníka, aby našel knihy o kočkách – ukáže vám, co je k dispozici
- **Generativní AI**: Jako když se zeptáte kamaráda, který se vyzná v kočkách – poví vám vlastními slovy zajímavé věci přizpůsobené tomu, co chcete vědět

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### Jak se modely AI učí (Zjednodušená verze)

Modely AI se učí na základě obrovských datových sad obsahujících texty z knih, článků a konverzací. Během tohoto procesu rozpoznávají vzory v následujících oblastech:
- Jak se v písemné komunikaci strukturuje myšlení
- Která slova se běžně vyskytují společně
- Jak obvykle probíhají konverzace
- Kontextové rozdíly mezi formální a neformální komunikací

**Je to podobné, jako když archeologové rozlušťují starověké jazyky**: analyzují tisíce příkladů, aby porozuměli gramatice, slovní zásobě a kulturním souvislostem, a nakonec dokážou interpretovat nové texty pomocí naučených vzorů.

### Výběr poskytovatele modelu AI

Voláme hotový model AI z velmi praktického důvodu – získáme přístup k výkonné AI, aniž bychom museli nastavovat vlastní infrastrukturu AI (a věřte mi, to teď dělat nechcete!). Představte si to jako používání meteorologického API místo pokusů předpovídat počasí vlastními silami a zřizování meteorologických stanic všude kolem.

V podstatě jde o „AI jako službu“. Náš kód používá knihovnu OpenAI pro Python, která funguje s každým poskytovatelem nabízejícím API kompatibilní s OpenAI. Poskytovatele tedy můžete změnit úpravou tří nastavení, aniž byste museli měnit kód.

> ℹ️ Tato lekce dříve používala GitHub Models. [GitHub ukončil službu GitHub Models 30. července 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) a místo ní doporučuje Microsoft Foundry.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

Pokud si chcete vyzkoušet odesílání zpráv bez účtu nebo stahování modelu, použijte [cvičení s místním echo](../10-ai-framework-project/solution/README.md#practice-without-a-model). Místo generování odpovědi vaši zprávu zopakuje. Chcete-li získávat generované odpovědi, vyberte jednoho z těchto poskytovatelů:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **Kde model běží** | V cloudu | Na vašem vlastním počítači |
| **Co potřebujete** | Předplatné Azure (používání modelu může být zpoplatněno, proto si ověřte ceny a kvóty) | Počítač s dostatkem místa na disku a paměti pro spuštění modelu |
| **Nejvhodnější pro** | Rychlé odpovědi a nejnovější modely | Bezplatné experimentování offline |

#### Možnost 1: Microsoft Foundry

1. Přejděte na [Microsoft Foundry](https://ai.azure.com/) a vytvořte (nebo otevřete) projekt.
2. Otevřete [katalog modelů](https://ai.azure.com/catalog/models) a nasaďte chatovací model, například `gpt-5-mini`.
3. Na stránce **Přehled** projektu zkopírujte **koncový bod** a **klíč API**.
4. Použijte tato nastavení (později v této lekci je vložíte do `.env` souboru [později v této lekci](#setting-up-your-environment-file)). V adrese URL použijte název prostředku a jako model název svého nasazení:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### Možnost 2: Ollama (zdarma, běží lokálně)

1. Nainstalujte [Ollama](https://ollama.com/).
2. Stáhněte model: `ollama pull gemma4:e4b`
3. Použijte tato nastavení. Ollama klíč ignoruje, ale knihovna OpenAI ho stále vyžaduje:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 Ekosystém vývoje aplikací s AI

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

**Základní princip**: Vývoj aplikací s AI kombinuje tradiční dovednosti vývoje webových aplikací s integrací služeb AI a umožňuje vytvářet inteligentní aplikace, které působí přirozeně a reagují na uživatele.

**Než začnete psát kód, vyzkoušejte svůj model.** Ať už jste zvolili kteréhokoli poskytovatele, vyplatí se nejprve experimentovat:
- **Otestujte** své nápady a zadání ještě před napsáním kódu
- **Porovnejte** odpovědi různých modelů na stejnou otázku
- **Upravte** nastavení, například míru kreativity a délku odpovědi, a sledujte, jak ovlivňují výstup

V Microsoft Foundry otevřete své nasazení v prostředí Playground na portálu. V Ollama spusťte `ollama run gemma4:e4b` a chatujte s modelem v terminálu.

## Nastavení integrace s backendem v Pythonu

Nyní implementujeme integraci AI pomocí Pythonu. Python se pro aplikace s AI výborně hodí díky jednoduché syntaxi a výkonným knihovnám. Začneme krátkým skriptem, který zavolá váš model, a pak ho upravíme na opakovaně použitelnou funkci připravenou pro produkční prostředí.

### Porozumění základní implementaci

Tady je úvodní skript. Nedělejte si starosti, pokud se vám zpočátku zdá složitý – projdeme si ho krok za krokem:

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

**Co se v tomto kódu děje:**
- **Importujeme** potřebné nástroje: `os` pro čtení proměnných prostředí a `OpenAI` pro komunikaci s AI
- **Nastavíme** klienta OpenAI tak, aby používal vámi vybraného poskytovatele (`LLM_BASE_URL`) místo přímého připojení k OpenAI
- **Ověříme totožnost** pomocí klíče API vašeho poskytovatele (za chvíli si řekneme víc o tom, jak ho zabezpečit!)
- **Strukturujeme** konverzaci pomocí různých „rolí“ – představte si to jako přípravu scény pro divadelní hru
- **Odešleme** požadavek modelu uvedenému v `LLM_MODEL`
- **Získáme** samotný text odpovědi ze všech vrácených dat

### Porozumění rolím zpráv: rámec konverzace s AI

Konverzace s AI mají specifickou strukturu s různými „rolemi“, které plní odlišné účely:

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

**Představte si, že režírujete divadelní hru:**
- **Role system**: Jako scénické pokyny pro herce – říká AI, jak se má chovat, jakou má mít osobnost a jak má odpovídat
- **Role user**: Skutečná otázka nebo zpráva od osoby používající vaši aplikaci
- **Role assistant**: Odpověď AI (tuto zprávu neodesíláte, ale zobrazuje se v historii konverzace)

**Příklad z reálného života**: Představte si, že na večírku někomu představujete kamarádku:
- **Zpráva system**: "„Tohle je moje kamarádka Sarah, je lékařka a umí skvěle vysvětlovat lékařské pojmy jednoduchými slovy“
- **Zpráva user**: "„Můžeš vysvětlit, jak fungují vakcíny?“
- **Odpověď assistant**: Sarah odpovídá jako přátelská lékařka, ne jako právnička nebo kuchařka

### Porozumění parametrům AI: přizpůsobení chování odpovědí

Číselné parametry v API voláních AI určují, jak model generuje odpovědi. Díky těmto nastavením můžete upravit chování AI pro různé případy použití:

> ⚠️ **Ne každý model tato nastavení podporuje.** Reasoning modely, jako například `gpt-5-mini` odmítají `temperature`, `top_p` a `max_tokens`. Pokud s nimi chcete experimentovat, použijte model, který je podporuje, například model Ollama nebo model `Llama-3.3-70B-Instruct` z katalogu modelů Foundry. Proto hotová funkce `call_llm` odesílá pouze ta nastavení, která jí předáte.

#### Teplota (0,0 až 2,0): ovladač kreativity

**Co dělá**: Určuje, jak kreativní nebo předvídatelné budou odpovědi AI.

**Představte si to jako míru improvizace jazzového hudebníka:**
- **Teplota = 0,1**: Pokaždé zahraje úplně stejnou melodii (vysoce předvídatelné)
- **Teplota = 0,7**: Přidá několik vkusných obměn, ale melodie zůstane rozpoznatelná (vyvážená kreativita)
- **Teplota = 1,5**: Čistě experimentální jazz s nečekanými zvraty (vysoce nepředvídatelné)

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

#### Maximální počet tokenů (1 až 4096+): omezení délky odpovědi

**Co dělá**: Nastavuje maximální délku odpovědi AI.

**Představte si tokeny jako jednotky zhruba odpovídající slovům** (v angličtině je 1 token přibližně 0,75 slova):
- **max_tokens=50**: Krátká a výstižná odpověď (jako textová zpráva)
- **max_tokens=500**: Jeden nebo dva pěkné odstavce
- **max_tokens=2000**: Podrobné vysvětlení s příklady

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

#### Top_p (0,0 až 1,0): parametr zaměření

**Co dělá**: Určuje, nakolik se AI zaměřuje na nejpravděpodobnější odpovědi.

**Představte si, že AI má obrovskou slovní zásobu seřazenou podle pravděpodobnosti výskytu každého slova:**
- **top_p=0.1**: Zvažuje pouze 10 % nejpravděpodobnějších slov (velmi zaměřené)
- **top_p=0.9**: Zvažuje 90 % možných slov (kreativnější)
- **top_p=1.0**: Zvažuje všechna slova (maximální rozmanitost)

**Například**: Když se zeptáte „Obloha bývá obvykle…“
- **Nízká hodnota top_p**: Téměř jistě odpoví „modrá“
- **Vysoká hodnota top_p**: Může odpovědět „modrá“, „zatažená“, „rozlehlá“, „proměnlivá“, „krásná“ atd.

### Vše dohromady: kombinace parametrů pro různé případy použití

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

**Proč jsou tyto parametry důležité**: Různé aplikace potřebují různé typy odpovědí. Chatbot zákaznické podpory by měl odpovídat konzistentně a věcně (nízká teplota), zatímco asistent pro kreativní psaní by měl být nápaditý a nabízet rozmanité odpovědi (vysoká teplota). Když těmto parametrům porozumíte, získáte kontrolu nad osobností AI i stylem jejích odpovědí.

> 🔐 **Bezpečnostní upozornění**: Nikdy nevkládejte klíče API přímo do zdrojového kódu! Citlivé přihlašovací údaje, jako je váš `LLM_API_KEY`.

### Vytvoření opakovaně použitelné funkce AI

Uložte následující příklad jako `llm.py` do stejné složky jako soubor `api.py`, který vytvoříte za chvíli. Webový endpoint bude z tohoto modulu importovat `call_llm`.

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

**Jak této vylepšené funkci porozumět:**
- **Přijímá** dva parametry: uživatelský prompt a volitelnou systémovou zprávu
- **Poskytuje** výchozí systémovou zprávu pro obecné chování asistenta
- **Používá** správné typové anotace Pythonu pro lepší dokumentaci kódu
- **Obsahuje** podrobný docstring vysvětlující účel funkce a její parametry
- **Vrací** pouze obsah odpovědi, takže se snadno používá v našem webovém API
- **Používá** stejná nastavení poskytovatele (`LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL`) jako úvodní skript

### Kouzlo systémových promptů: Programování osobnosti AI

Pokud parametry řídí, jak AI přemýšlí, systémové prompty řídí, za koho se AI považuje. Upřímně, tohle je jedna z nejúžasnějších částí práce s AI – v podstatě AI dáváte kompletní osobnost, úroveň odbornosti a styl komunikace.

**Představte si systémové prompty jako obsazování různých herců do různých rolí**: Místo jednoho univerzálního asistenta můžete vytvořit specializované odborníky pro různé situace. Potřebujete trpělivého učitele? Kreativního partnera pro brainstorming? Přímočarého obchodního poradce? Stačí změnit systémový prompt!

#### Proč jsou systémové prompty tak mocné

A teď ta fascinující část: modely AI byly trénovány na nesčetných konverzacích, v nichž lidé přebírají různé role a úrovně odbornosti. Když AI přidělíte konkrétní roli, je to jako přepnutí vypínače, které aktivuje všechny ty naučené vzorce.

**Je to jako metoda hereckého prožívání pro AI**: Řekněte herci „jsi moudrý starý profesor“ a sledujte, jak automaticky přizpůsobí držení těla, slovní zásobu i způsoby. AI dělá něco pozoruhodně podobného se svými jazykovými vzorci.

#### Tvorba účinných systémových promptů: umění i věda

**Anatomie skvělého systémového promptu:**
1. **Role/identita**: Kdo je AI?
2. **Odbornost**: Co ví?
3. **Styl komunikace**: Jak mluví?
4. **Konkrétní pokyny**: Na co by se měla zaměřit?

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### Příklady systémových promptů s kontextem

Podívejme se, jak různé systémové prompty vytvářejí zcela odlišné osobnosti AI:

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

#### Systémové prompty v praxi

Otestujme stejnou otázku s různými systémovými prompty a podívejme se na výrazné rozdíly:

**Otázka**: „Jak mám ve své webové aplikaci řešit ověřování uživatelů?“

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

#### Pokročilé techniky práce se systémovými prompty

**1. Nastavení kontextu**: Poskytněte AI informace o pozadí
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. Formátování výstupu**: Řekněte AI, jak má strukturovat odpovědi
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

**3. Nastavení omezení**: Určete, co AI NEMÁ dělat
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### Proč je to důležité pro vašeho chatovacího asistenta

Díky znalosti systémových promptů získáte neuvěřitelnou možnost vytvářet specializované asistenty AI:
- **Bot zákaznické podpory**: ochotný, trpělivý, dbá na pravidla
- **Lektor**: povzbuzuje, postupuje krok za krokem, ověřuje porozumění
- **Kreativní partner**: nápaditý, rozvíjí myšlenky, ptá se „co kdyby?“
- **Technický odborník**: přesný, podrobný, dbá na bezpečnost

**Klíčové poznání**: Nevoláte jen API AI – vytváříte vlastní osobnost AI, která slouží vašemu konkrétnímu účelu. Díky tomu působí moderní aplikace AI přizpůsobeně a užitečně, nikoli univerzálně.

### 🎯 Pedagogická kontrola porozumění: Programování osobnosti AI

**Zastavte se a zamyslete**: Právě jste se naučili programovat osobnosti AI pomocí systémových promptů. To je základní dovednost při vývoji moderních aplikací AI.

**Rychlé sebehodnocení**:
- Dokážete vysvětlit, jak se systémové prompty liší od běžných uživatelských zpráv?
- Jaký je rozdíl mezi parametry temperature a top_p?
- Jak byste vytvořili systémový prompt pro konkrétní použití (například lektora programování)?

**Souvislost s praxí**: Techniky systémových promptů, které jste se naučili, se používají ve všech významných aplikacích AI – od asistence při programování v GitHub Copilot až po konverzační rozhraní ChatGPT. Osvojujete si stejné postupy, jaké používají týmy produktů AI ve velkých technologických společnostech.

**Výzva k zamyšlení**: Jak byste navrhli různé osobnosti AI pro různé typy uživatelů (začátečníky a odborníky)? Zamyslete se, jak by tentýž základní model AI mohl prostřednictvím prompt engineeringu sloužit různým skupinám uživatelů.

## Vytvoření webového API pomocí FastAPI: vaše vysoce výkonné komunikační centrum pro AI

Teď vytvoříme backend, který propojí váš frontend se službami AI. Použijeme FastAPI, moderní framework pro Python, který se skvěle hodí k vytváření API pro aplikace AI.

FastAPI nabízí pro tento typ projektu několik výhod: vestavěnou podporu asynchronního zpracování souběžných požadavků, automatické generování dokumentace API a vynikající výkon. Server FastAPI funguje jako prostředník, který přijímá požadavky z frontendu, komunikuje se službami AI a vrací naformátované odpovědi.

### Proč FastAPI pro aplikace AI?

Možná vás napadá: „Nemůžu volat AI přímo z JavaScriptu na frontendu?“ nebo „Proč FastAPI místo Flasku či Djanga?“ To jsou skvělé otázky!

**Tady je důvod, proč je FastAPI pro to, co vytváříme, ideální:**
- **Asynchronní zpracování ve výchozím nastavení**: Zvládá zpracovávat více požadavků na AI najednou, aniž by se zaseklo
- **Automatická dokumentace**: Přejděte na `/docs` a zdarma získáte přehlednou interaktivní stránku s dokumentací API
- **Vestavěná validace**: Zachytí chyby dřív, než způsobí problémy
- **Blesková rychlost**: Jeden z nejrychlejších frameworků pro Python
- **Moderní Python**: Využívá všechny nejnovější a nejlepší funkce Pythonu

**A tady je důvod, proč vůbec potřebujeme backend:**

**Zabezpečení**: Klíč API pro AI je jako heslo – pokud ho vložíte do JavaScriptu na frontendu, může ho ukrást a použít vaše kredity na AI kdokoli, kdo si zobrazí zdrojový kód vašeho webu. Backend udržuje citlivé přihlašovací údaje v bezpečí.

**Omezování počtu požadavků a řízení**: Backend vám umožňuje řídit, jak často mohou uživatelé odesílat požadavky, implementovat ověřování uživatelů a přidávat záznamy pro sledování využití.

**Zpracování dat**: Možná budete chtít ukládat konverzace, filtrovat nevhodný obsah nebo kombinovat více služeb AI. Právě v backendu se nachází tato logika.

**Architektura připomíná model klient-server:**
- **Frontend**: vrstva uživatelského rozhraní pro interakci
- **Backendové API**: vrstva pro zpracování a směrování požadavků
- **Služba AI**: externí výpočty a generování odpovědí
- **Proměnné prostředí**: bezpečná konfigurace a ukládání přihlašovacích údajů

### Princip toku požadavků a odpovědí

Pojďme si krok za krokem projít, co se děje, když uživatel odešle zprávu:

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

**Co se děje v jednotlivých krocích:**
1. **Interakce uživatele**: Osoba píše do chatovacího rozhraní
2. **Zpracování na frontendu**: JavaScript zachytí vstup a naformátuje ho jako JSON
3. **Validace API**: FastAPI automaticky ověří požadavek pomocí modelů Pydantic
4. **Integrace AI**: Backend přidá kontext (systémový prompt) a zavolá službu AI
5. **Zpracování odpovědi**: API přijme odpověď AI a v případě potřeby ji může upravit
6. **Zobrazení na frontendu**: JavaScript zobrazí odpověď v chatovacím rozhraní

### Princip architektury API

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

### Vytvoření aplikace FastAPI

Vytvořme naše API krok za krokem. Vytvořte soubor s názvem `api.py` a vložte do něj následující kód FastAPI:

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

**Jak implementaci FastAPI porozumět:**
- **Importuje** FastAPI pro funkce moderního webového frameworku a Pydantic pro validaci dat
- **Vytváří** automatickou dokumentaci API (k dispozici na `/docs` po spuštění serveru)
- **Povoluje** middleware CORS, aby umožnil požadavky z frontendu pocházející z různých originů
- **Definuje** modely Pydantic pro automatickou validaci a dokumentaci požadavků a odpovědí
- **Používá** běžný chatovací endpoint `def`, takže FastAPI spouští synchronní pomocnou funkci `call_llm` ve vlákně pracovníka
- **Implementuje** správné stavové kódy HTTP a zpracování chyb pomocí HTTPException
- **Zahrnuje** strukturované protokolování pro monitorování a ladění
- **Poskytuje** endpoint pro kontrolu stavu, který umožňuje monitorovat stav služby

**Hlavní výhody FastAPI oproti tradičním frameworkům:**
- **Automatická validace**: Modely Pydantic zajišťují integritu dat před zpracováním
- **Interaktivní dokumentace**: Přejděte na `/docs`, kde najdete automaticky generovanou dokumentaci API, kterou lze testovat
- **Typová bezpečnost**: Typové anotace Pythonu předcházejí chybám za běhu a zlepšují kvalitu kódu
- **Podpora asynchronního zpracování**: Zpracovávejte více požadavků na AI současně, aniž by se navzájem blokovaly
- **Výkon**: Výrazně rychlejší zpracování požadavků pro aplikace v reálném čase

### Princip CORS: bezpečnostní strážce webu

CORS (Cross-Origin Resource Sharing, sdílení prostředků mezi různými originy) je jako bezpečnostní strážce u vchodu do budovy, který kontroluje, zda návštěvníci smějí vstoupit. Pojďme si vysvětlit, proč je to důležité a jak to ovlivňuje vaši aplikaci.

#### Co je CORS a proč existuje?

**Problém**: Představte si, že by jakýkoli web mohl bez vašeho svolení vaším jménem odesílat požadavky na web vaší banky. To by byla bezpečnostní noční můra! Prohlížeče tomu ve výchozím nastavení brání pomocí „zásad stejného původu“.

**Zásady stejného původu**: Prohlížeč běžně brání JavaScriptu na jednom originu číst odpověď z jiného originu. Origin tvoří kombinace protokolu, názvu hostitele a portu. CORS umožňuje serveru sdělit prohlížeči, které další originy mohou číst jeho odpovědi.

**Přirovnání z běžného života**: Je to jako zabezpečení bytového domu – ve výchozím nastavení mohou do budovy vstoupit pouze obyvatelé (stejný origin). Pokud chcete pustit na návštěvu kamaráda (jiný origin), musíte bezpečnostní službě výslovně říct, že je to v pořádku.

#### CORS ve vývojovém prostředí

Během vývoje běží frontend a backend na různých portech:
- Frontend: `http://localhost:3000` (nebo file:// při přímém otevření HTML)
- Backend: `http://localhost:5000`

Považují se za „různé originy“, přestože běží na stejném počítači!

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

**Co konfigurace CORS dělá v praxi:**
- **Přidává** do odpovědí API zvláštní hlavičky HTTP, které prohlížečům říkají „tento požadavek z jiného originu je povolen“
- **Zpracovává** předběžné požadavky (prohlížeče někdy před odesláním skutečného požadavku ověřují oprávnění)
- **Předchází** obávané chybě „blocked by CORS policy“ v konzoli prohlížeče

#### Zabezpečení CORS: vývojové prostředí a produkční prostředí

V `allow_origins` použijte adresu, na které frontend skutečně zpřístupňujete. U nasazeného frontendu to znamená jeho HTTPS origin místo `localhost`. CORS není ověřování: nezabrání klientovi, který není prohlížečem, volat vaše API. Tento výukový projekt ponechte soukromý.

#### Běžné scénáře CORS a jejich řešení

| Scénář | Problém | Řešení |
|----------|---------|----------|
| **Lokální vývoj** | Frontend se nemůže spojit s backendem | Přidejte do FastAPI CORSMiddleware |
| **GitHub Pages + Heroku** | Nasazený frontend se nemůže spojit s API | Přidejte URL svého GitHub Pages do originů CORS |
| **Vlastní doména** | Chyby CORS v produkčním prostředí | Upravte originy CORS tak, aby odpovídaly vaší doméně |
| **Mobilní aplikace** | Aplikace se nemůže spojit s webovým API | Přidejte doménu své aplikace nebo opatrně použijte `*` |

**Užitečný tip**: Hlavičky CORS můžete zkontrolovat v nástrojích pro vývojáře svého prohlížeče na kartě Network. V odpovědi hledejte hlavičky jako `Access-Control-Allow-Origin`.

### Zpracování chyb a validace

Všimněte si, že naše API správně zpracovává chyby:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**Základní principy validace:**
- **Kontroluje** povinná pole před zpracováním požadavků
- **Vrací** smysluplné chybové zprávy ve formátu JSON
- **Používá** odpovídající stavové kódy HTTP (400 pro chybné požadavky)
- **Poskytuje** jasnou zpětnou vazbu, která pomáhá vývojářům frontendu ladit problémy

## Nastavení a spuštění backendu

Teď, když máme připravenou integraci AI i server FastAPI, pojďme všechno spustit. Nastavení zahrnuje instalaci závislostí Pythonu, konfiguraci proměnných prostředí a spuštění vývojového serveru.

### Nastavení prostředí Pythonu

Použijte Python 3.12 nebo novější. Virtuální prostředí odděluje balíčky tohoto projektu od ostatních projektů v Pythonu. V systému macOS nebo Linux:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

V systému Windows otevřete PowerShell a použijte:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

V příkazovém řádku prostředí Command Prompt jej aktivujte pomocí `venv\Scripts\activate.bat`.

**Co jsme právě udělali:**
- **Vytvořili** jsme vlastní malé prostředí Pythonu, do kterého můžeme instalovat balíčky, aniž bychom ovlivnili cokoli jiného
- **Aktivovali** jsme ho, aby náš terminál věděl, že má používat právě toto prostředí
- **Nainstalovali** jsme základní balíčky: OpenAI pro kouzla AI, FastAPI pro naše webové API, Uvicorn pro jeho skutečné spuštění a python-dotenv pro bezpečnou správu tajných údajů

**Vysvětlení hlavních závislostí:**
- **FastAPI**: moderní a rychlý webový framework s automatickou dokumentací API
- **Uvicorn**: bleskově rychlý server ASGI, který spouští aplikace FastAPI
- **OpenAI**: oficiální knihovna OpenAI, která funguje také s poskytovateli kompatibilními s OpenAI, například Microsoft Foundry a Ollama
- **python-dotenv**: bezpečné načítání proměnných prostředí ze souborů .env

### Konfigurace prostředí: uchovávejte tajné údaje v bezpečí

Než spustíme naše API, musíme probrat jednu z nejdůležitějších lekcí webového vývoje: jak zajistit, aby vaše tajné údaje skutečně zůstaly tajné. Proměnné prostředí jsou jako bezpečný trezor, ke kterému má přístup pouze vaše aplikace.

#### Co jsou proměnné prostředí?

**Představte si proměnné prostředí jako bezpečnostní schránku** – uložíte do ní své cennosti a jen vy (a vaše aplikace) máte klíč k jejich vyzvednutí. Místo abyste citlivé údaje zapisovali přímo do kódu (kde je může vidět doslova kdokoli), bezpečně je uložíte do prostředí.

**V čem je rozdíl:**
- **Špatný způsob**: Napsat si heslo na samolepicí lístek a nalepit ho na monitor
- **Správný způsob**: Uložit heslo do zabezpečeného správce hesel, ke kterému máte přístup pouze vy

#### Proč jsou proměnné prostředí důležité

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

**Co se stane, když tajné údaje zapíšete napevno do kódu:**
1. **Odhalení ve správě verzí**: Každý, kdo má přístup k vašemu repozitáři Git, uvidí váš API klíč
2. **Veřejné repozitáře**: Pokud kód nahrajete na GitHub, váš klíč uvidí celý internet
3. **Sdílení v týmu**: Ostatní vývojáři pracující na vašem projektu získají přístup k vašemu osobnímu API klíči
4. **Narušení bezpečnosti**: Pokud vám někdo ukradne API klíč, může využívat vaše kredity pro AI

#### Nastavení souboru prostředí

Vytvořte soubor `.env` v adresáři backendu. Tento soubor ukládá vaše tajné údaje lokálně:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

Používáte Ollama? Pro tři řádky použijte hodnoty Ollama z části [Výběr poskytovatele modelu AI](#choosing-an-ai-model-provider) namísto uvedených `LLM_` řádků.

**Jak funguje soubor .env:**
- **Jeden tajný údaj na řádek** ve formátu `KEY=value` bez dalších údajů na řádku
- **Žádné mezery** kolem znaménka rovná se
- **Žádné uvozovky** kolem hodnot nejsou potřeba (obvykle)
- **Komentáře** začínají znakem `#`

#### Kde najít API klíč

Váš API klíč je jako speciální heslo, které vaší aplikaci umožňuje používat modely AI vašeho poskytovatele:

- **Microsoft Foundry**: zkopírujte klíč ze stránky **Overview** vašeho projektu (viz [Možnost 1: Microsoft Foundry](#option-1-microsoft-foundry)) a vložte jej do souboru `.env` . Zacházejte s ním jako s heslem a nikdy ho nesdílejte.
- **Ollama**: běží na vašem počítači a klíče nekontroluje, takže funguje libovolná hodnota, například `ollama` .

#### Načítání proměnných prostředí v Pythonu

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

**Co tento kód dělá:**
- **Načte** váš soubor .env a zpřístupní jeho proměnné Pythonu
- **Zkontroluje** zda požadovaný klíč existuje (správné ošetření chyb!)
- **Vyvolá** srozumitelnou chybu, pokud klíč chybí
- **Použije** klíč bezpečně, aniž by jej odhalil v kódu

#### Zabezpečení Gitu: soubor .gitignore

Soubor `.gitignore` říká Gitu, které soubory nikdy nesledovat ani nenahrávat:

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

**Proč je to zásadní**: Jakmile přidáte `.env` do souboru `.gitignore`, Git bude váš soubor prostředí ignorovat a zabrání vám tak v nechtěném nahrání tajných údajů na GitHub.

#### Různá prostředí, různé tajné údaje

Profesionální aplikace používají pro různá prostředí různé API klíče:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**Proč na tom záleží**: Nechcete, aby vaše vývojové experimenty ovlivňovaly produkční kvótu pro používání AI, a pro různá prostředí potřebujete různé úrovně zabezpečení.

### Spuštění vývojového serveru: Oživte své FastAPI

Teď přichází vzrušující okamžik – spuštění vývojového serveru FastAPI a oživení vaší integrace AI! FastAPI používá Uvicorn, bleskově rychlý server ASGI navržený speciálně pro asynchronní aplikace v Pythonu.

#### Jak probíhá spuštění serveru FastAPI

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

Když spustíte tento příkaz, na pozadí se stane následující:

**1. Python načte vaši aplikaci FastAPI**:
- Importuje všechny požadované knihovny (FastAPI, Pydantic, OpenAI atd.)
- Načte proměnné prostředí ze souboru `.env` .
- Vytvoří instanci aplikace FastAPI s automatickou dokumentací

**2. Uvicorn nakonfiguruje server ASGI**:
- Naváže se na port 5000 a umožní asynchronní zpracování požadavků
- Nastaví směrování požadavků s automatickou validací
- Zapne automatické opětovné načítání pro vývoj (při změnách souborů se restartuje)
- Vygeneruje interaktivní dokumentaci API

**3. Server začne naslouchat**:
- V terminálu uvidíte: `INFO: Uvicorn running on http://0.0.0.0:5000`
- Server dokáže zpracovávat více souběžných požadavků na AI
- Vaše API je připravené a automatická dokumentace je dostupná na adrese `http://localhost:5000/docs`

#### Co byste měli vidět, když vše funguje

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Jak rozumět výstupu FastAPI:**
- **Will watch for changes**: Automatické opětovné načítání je pro vývoj zapnuté
- **Uvicorn running**: Výkonný server ASGI je aktivní
- **Started reloader process**: Sledování souborů pro automatické restarty
- **Application startup complete**: Aplikace FastAPI byla úspěšně inicializována
- **Interaktivní dokumentace je dostupná**: Navštivte `/docs` pro automaticky generovanou dokumentaci API

#### Testování FastAPI: několik účinných přístupů

FastAPI nabízí několik pohodlných způsobů testování API, včetně automatické interaktivní dokumentace:

**Metoda 1: Interaktivní dokumentace API (Doporučeno)**
1. Otevřete prohlížeč a přejděte na `http://localhost:5000/docs`
2. Uvidíte Swagger UI s dokumentací všech endpointů
3. Klikněte na `/hello` → „Try it out“ → zadejte testovací zprávu → „Execute“
4. Odpověď se správným formátováním uvidíte přímo v prohlížeči

**Metoda 2: Základní test v prohlížeči**
1. Přejděte na `http://localhost:5000` pro přístup ke kořenovému endpointu
2. Přejděte na `http://localhost:5000/health` pro kontrolu stavu serveru
3. Tím ověříte, že váš server FastAPI správně běží

**Metoda 3: Test z příkazového řádku (Pokročilé)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**Metoda 4: Testovací skript v Pythonu** (nejprve nainstalujte `requests` do svého virtuálního prostředí)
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

#### Řešení běžných problémů při spuštění

| Chybová zpráva | Co znamená | Jak ji opravit |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | FastAPI není nainstalováno | Spusťte `pip install fastapi uvicorn` ve svém virtuálním prostředí |
| `ModuleNotFoundError: No module named 'uvicorn'` | Server ASGI není nainstalován | Spusťte `pip install uvicorn` ve svém virtuálním prostředí |
| `OSError: Missing environment variable(s): LLM_API_KEY` | Proměnná prostředí nebyla nalezena | Zkontrolujte, zda váš soubor `.env` obsahuje `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL`a zda je ve stejné složce jako `api.py` |
| `Address already in use` | Port 5000 je obsazený | Ukončete ostatní procesy používající port 5000 nebo změňte port |
| `ValidationError` | Data požadavku neodpovídají modelu Pydantic | Zkontrolujte, zda formát požadavku odpovídá očekávanému schématu |
| `HTTPException 422` | Nezpracovatelná entita | Validace požadavku selhala, zkontrolujte správný formát v `/docs` . |
| `OpenAI API error` | Ověření u služby AI selhalo | Zkontrolujte, zda `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL` odpovídají vašemu poskytovateli (pro Microsoft Foundry je `LLM_MODEL` název vašeho nasazení) |

#### Osvědčené postupy při vývoji

**Automatické opětovné načítání**: FastAPI s Uvicornem umožňuje automatické opětovné načtení při uložení změn v souborech Pythonu. Kód tak můžete upravovat a okamžitě testovat bez ručního restartování.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**Protokolování při vývoji**: Chcete-li zjistit, ke kterému kroku se dostáváte, přidejte záznam do protokolu uvnitř existující obslužné funkce `/hello` . Zaznamenejte událost, nikoli něčí zprávu, odpověď modelu nebo API klíč.

```python
logger.info("Chat request validated")
```

### Konfigurace pro GitHub Codespaces: Snadný vývoj v cloudu

GitHub Codespaces je jako výkonný vývojový počítač v cloudu, ke kterému máte přístup z libovolného prohlížeče. Pokud pracujete v Codespaces, je třeba provést několik dalších kroků, aby byl backend přístupný frontendu.

#### Jak funguje síť v Codespaces

V místním vývojovém prostředí běží vše na stejném počítači:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (nebo file://)

V Codespaces běží servery na vzdáleném počítači, zatímco prohlížeč běží na vašem počítači. Obě strany propojuje soukromé přesměrování portů. Viditelnost portu ponechte nastavenou na **Private**: tento příklad nemá na backendu přihlašování ani limit útraty.

#### Konfigurace Codespaces krok za krokem

**1. Spusťte oba servery uvnitř codespace.** Nejprve postupujte podle návodu na [nastavení backendu](./solution/backend/python/README.md) . V jeho složce s aktivním virtuálním prostředím spusťte:
```bash
python api.py
```

Ve druhém terminálu codespace spusťte [frontend](./solution/frontend/README.md) na portu 3000.

**2. Připojte se ze svého počítače.** V terminálu **na svém počítači**, se přihlaste do GitHub CLI (`gh auth login`)a poté spusťte následující příkaz. Pokud budete vyzváni, vyberte stejný codespace a nechte příkaz běžet:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

Příkaz [forward](https://cli.github.com/manual/gh_codespace_ports_forward) se ve výchozím nastavení naváže na loopback. Otevřete `http://localhost:3000` na svém počítači. Frontend může používat svou stávající adresu backendu `http://localhost:5000` bez zveřejnění kteréhokoli portu.

#### Testování nastavení codespace

**1. Otestujte backend přímo**:
Otevřete `http://localhost:5000/health` na nové kartě prohlížeče. Měli byste vidět:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. Otestujte pomocí vývojářských nástrojů prohlížeče**:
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

#### Codespaces a místní vývoj

| Hledisko | Místní vývoj | GitHub Codespaces |
|--------|-------------------|-------------------|
| **Závislosti** | Instalace ve virtuálním prostředí | Instalace ve virtuálním prostředí uvnitř codespace |
| **Adresa backendu v prohlížeči** | `http://localhost:5000` | `http://localhost:5000` při spuštěném soukromém přesměrování |
| **Kde jsou uloženy úpravy** | Váš místní pracovní adresář | Codespace, dokud je neuložíte do commitu a neodešlete |
| **Závislost na internetu** | Pouze pro volání API služby AI | Je nutný pro vše |

#### Tipy pro vývoj v codespace

**Proměnné prostředí v Codespaces**:
Soubor `.env` funguje v Codespaces stejně, ale proměnné prostředí můžete nastavit také přímo v codespace:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**Správa portů**:
- Codespaces automaticky rozpozná, když vaše aplikace začne naslouchat na portu
- Můžete přesměrovat více portů současně (užitečné, pokud později přidáte databázi)
- Porty zůstávají přístupné, dokud váš codespace běží

**Pracovní postup při vývoji**:
1. Provádějte změny kódu ve VS Code
2. FastAPI se automaticky znovu načte (díky režimu opětovného načítání v Uvicornu)
3. Testujte změny přes soukromý místní port
4. Až budete připraveni, vytvořte commit a odešlete jej

Po dokončení zastavte přesměrování pomocí Ctrl+C v místním terminálu.

## Vytvoření chatového rozhraní frontendu: Kde se lidé setkávají s AI

Nyní vytvoříme uživatelské rozhraní – část, která určuje, jak lidé komunikují s vaším AI asistentem. Podobně jako při návrhu rozhraní původního iPhonu se zaměříme na to, aby se složitá technologie používala intuitivně a přirozeně.

### Jak funguje moderní architektura frontendu

Naše chatové rozhraní bude takzvaná jednostránková aplikace neboli SPA. Na rozdíl od staršího přístupu, kdy každé kliknutí načte novou stránku, se naše aplikace aktualizuje plynule a okamžitě:

**Starší weby**: Jako čtení tištěné knihy – obracíte zcela nové stránky
**Naše chatová aplikace**: Jako používání telefonu – vše plynule navazuje a aktualizuje se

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

### Tři pilíře vývoje frontendu

Každá frontendová aplikace – od jednoduchých webů po složité aplikace jako Discord nebo Slack – stojí na třech základních technologiích. Představte si je jako základ všeho, co na webu vidíte a s čím pracujete:

**HTML (Struktura)**: To jsou vaše základy
- Určuje, jaké prvky existují (tlačítka, textová pole, kontejnery)
- Dává obsahu význam (toto je nadpis, toto je formulář atd.)
- Vytváří základní strukturu, na které vše ostatní staví

**CSS (Vzhled)**: To je váš interiérový designér
- Díky němu vše krásně vypadá (barvy, písma, rozvržení)
- Přizpůsobuje zobrazení různým velikostem obrazovek (telefon, notebook nebo tablet)
- Vytváří plynulé animace a vizuální zpětnou vazbu

**JavaScript (Chování)**: To je váš mozek
- Reaguje na činnosti uživatelů (klikání, psaní, posouvání stránky)
- Komunikuje s backendem a aktualizuje stránku
- Díky němu je vše interaktivní a dynamické

**Představte si to jako architektonický návrh:**
- **HTML**: Stavební plán (vymezení prostor a vztahů)
- **CSS**: Estetický návrh a návrh prostředí (vizuální styl a uživatelský zážitek)
- **JavaScript**: Technické systémy (funkčnost a interaktivita)

### Proč je důležitá moderní architektura JavaScriptu

Naše chatová aplikace bude používat moderní postupy JavaScriptu, se kterými se setkáte v profesionálních aplikacích. Porozumění těmto konceptům vám pomůže v dalším vývojářském růstu:

**Architektura založená na třídách**: Kód uspořádáme do tříd, což je jako vytváření plánů pro objekty
**Async/Await**: Moderní způsob práce s operacemi, které nějakou dobu trvají (například volání API)
**Programování řízené událostmi**: Naše aplikace reaguje na akce uživatelů (kliknutí, stisknutí kláves) namísto běhu ve smyčce
**Manipulace s DOM**: Dynamická aktualizace obsahu webové stránky na základě interakcí uživatelů a odpovědí API

### Nastavení struktury projektu

Vytvořte adresář frontendu s touto uspořádanou strukturou:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**Porozumění architektuře:**
- **Odděluje** jednotlivé oblasti: strukturu (HTML), chování (JavaScript) a prezentaci (CSS)
- **Udržuje** jednoduchou strukturu souborů, ve které se snadno orientuje a kterou lze snadno upravovat
- **Dodržuje** osvědčené postupy vývoje webu pro organizaci a snadnou údržbu

### Vytvoření základu HTML: sémantická struktura pro přístupnost

Začněme strukturou HTML. Moderní vývoj webu klade důraz na „sémantické HTML“ – používání prvků HTML, které jasně popisují svůj účel, nejen vzhled. Díky tomu je vaše aplikace přístupná čtečkám obrazovky, vyhledávačům a dalším nástrojům.

**Proč je sémantické HTML důležité**: Představte si, že někomu po telefonu popisujete svou chatovací aplikaci. Řekli byste: „Je tam záhlaví s názvem, hlavní oblast, kde se zobrazují konverzace, a dole formulář pro psaní zpráv.“ Sémantické HTML používá prvky odpovídající tomuto přirozenému popisu.

Vytvořte `index.html` s touto promyšleně strukturovanou značkou:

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

**Porozumění jednotlivým prvkům HTML a jejich účelu:**

#### Struktura dokumentu
- **`<!DOCTYPE html>`**: Říká prohlížeči, že jde o moderní HTML5
- **`<html lang="en">`**: Určuje jazyk stránky pro čtečky obrazovky a překladatelské nástroje
- **`<meta charset="UTF-8">`**: Zajišťuje správné kódování znaků pro mezinárodní text
- **`<meta name="viewport"...>`**: Zajišťuje přizpůsobení stránky mobilním zařízením řízením přiblížení a měřítka

#### Sémantické prvky
- **`<header>`**: Jasně označuje horní část s názvem a popisem
- **`<main>`**: Určuje hlavní oblast obsahu (kde probíhají konverzace)
- **`<form>`**: Je sémanticky správný pro uživatelský vstup a umožňuje správnou navigaci pomocí klávesnice

#### Funkce přístupnosti
- **`role="log"`**: Říká čtečkám obrazovky, že tato oblast obsahuje chronologický záznam zpráv
- **`aria-live="polite"`**: Upozorňuje čtečky obrazovky na nové zprávy, aniž by přerušil jejich čtení
- **`aria-label`**: Poskytuje popisné štítky pro ovládací prvky formuláře
- **`required`**: Prohlížeč ověřuje, že uživatelé před odesláním zadali zprávu

#### Integrace CSS a JavaScriptu
- **Atributy `class`**: Poskytují háčky pro stylování v CSS (např. `chat-container`, `input-group`)
- **Atributy `id`**: Umožňují JavaScriptu vyhledávat a upravovat konkrétní prvky
- **Umístění skriptu**: Soubor JavaScriptu se načítá na konci, aby se nejprve načetlo HTML

**Proč tato struktura funguje:**
- **Logický tok**: Záhlaví → Hlavní obsah → Vstupní formulář odpovídá přirozenému pořadí čtení
- **Přístupnost pomocí klávesnice**: Uživatelé mohou procházet všechny interaktivní prvky pomocí klávesy Tab
- **Přívětivost pro čtečky obrazovky**: Jasné orientační body a popisy pro uživatele se zrakovým postižením
- **Přizpůsobení mobilním zařízením**: Meta tag viewport umožňuje responzivní design
- **Postupné vylepšování**: Funguje, i když se CSS nebo JavaScript nenačte

### Přidání interaktivního JavaScriptu: logika moderní webové aplikace

Nyní vytvoříme JavaScript, který oživí naše chatovací rozhraní. Použijeme moderní vzory JavaScriptu, se kterými se setkáte při profesionálním vývoji webu, včetně tříd ES6, async/await a programování řízeného událostmi.

#### Porozumění moderní architektuře JavaScriptu

Místo psaní procedurálního kódu (řady funkcí, které se spouštějí v pořadí) vytvoříme **architekturu založenou na třídách**. Třídu si představte jako plán pro vytváření objektů – podobně jako podle plánu architekta lze postavit několik domů.

**Proč používat třídy ve webových aplikacích?**
- **Organizace**: Všechny související funkce jsou seskupeny dohromady
- **Opětovná použitelnost**: Na stejné stránce můžete vytvořit několik instancí chatu
- **Snadná údržba**: Konkrétní funkce se snadněji ladí a upravují
- **Profesionální standard**: Tento vzor se používá ve frameworkách jako React, Vue a Angular

Vytvořte `app.js` s tímto moderním, dobře strukturovaným JavaScriptem:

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

#### Porozumění jednotlivým konceptům JavaScriptu

**Struktura tříd ES6**:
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

**Vzor Async/Await**:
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

**Programování řízené událostmi**:
Místo neustálého kontrolování, zda se něco stalo, budeme na události „naslouchat“:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**Manipulace s DOM**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### Zabezpečení a osvědčené postupy

**Prevence XSS**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**Proč je to důležité**: Pokud uživatel zadá `<script>alert('hack')</script>`, tato funkce zajistí, že se zobrazí jako text, nikoli že se spustí jako kód.

**Zpracování chyb**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**Aspekty uživatelského prostředí**:
- **Optimistické UI**: Zprávu uživatele přidejte okamžitě, nečekejte na odpověď serveru
- **Stavy načítání**: Během čekání deaktivujte tlačítka a zobrazte „Odesílání...“
- **Automatické posouvání**: Nejnovější zprávy ponechte viditelné
- **Ověřování vstupu**: Neodesílejte prázdné zprávy
- **Klávesové zkratky**: Klávesa Enter odesílá zprávy (jako ve skutečných chatovacích aplikacích)

#### Porozumění toku aplikace

1. **Načte se stránka** → spustí se událost `DOMContentLoaded` → vytvoří se `new ChatApp()`
2. **Spustí se konstruktor** → Získá reference na prvky DOM → Nastaví posluchače událostí
3. **Uživatel napíše zprávu** → Stiskne Enter nebo klikne na tlačítko Odeslat → Spustí se `handleSubmit`
4. **handleSubmit** → Ověří vstup → Zobrazí stav načítání → Zavolá API
5. **API odpoví** → Přidá zprávu AI do chatu → Znovu povolí rozhraní
6. **Připraveno na další zprávu** → Uživatel může pokračovat v konverzaci

Tato architektura je škálovatelná – můžete snadno přidat funkce, jako je úprava zpráv, nahrávání souborů nebo více konverzačních vláken, aniž byste museli přepisovat základní strukturu.

### 🎯 Pedagogická kontrola: moderní architektura frontendu

**Porozumění architektuře**: Implementovali jste kompletní jednostránkovou aplikaci s využitím moderních vzorů JavaScriptu. Jde o vývoj frontendu na profesionální úrovni.

**Osvojené klíčové koncepty**:
- **Architektura tříd ES6**: Organizovaná a snadno udržovatelná struktura kódu
- **Vzory Async/Await**: Moderní asynchronní programování
- **Programování řízené událostmi**: Návrh responzivního uživatelského rozhraní
- **Osvědčené bezpečnostní postupy**: Prevence XSS a ověřování vstupu

**Souvislost s praxí**: Vzory, které jste se naučili (architektura založená na třídách, asynchronní operace, manipulace s DOM), tvoří základ moderních frameworků, jako jsou React, Vue a Angular. Při vývoji používáte stejné architektonické uvažování jako u produkčních aplikací.

**Otázka k zamyšlení**: Jak byste tuto chatovací aplikaci rozšířili o podporu více konverzací nebo ověřování uživatelů? Zvažte potřebné změny architektury a to, jak by se vyvíjela struktura tříd.

### Stylování chatovacího rozhraní

Nyní pomocí CSS vytvoříme moderní a vizuálně působivé chatovací rozhraní. Díky kvalitnímu stylování působí aplikace profesionálněji a zlepšuje celkové uživatelské prostředí. Pro responzivní a přístupný design použijeme moderní funkce CSS, jako jsou Flexbox, CSS Grid a vlastní vlastnosti.

Vytvořte `styles.css` s těmito komplexními styly:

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

**Porozumění architektuře CSS:**
- **Využívá** vlastní vlastnosti CSS (proměnné) pro jednotné téma a snadnou údržbu
- **Implementuje** rozvržení Flexbox pro responzivní design a správné zarovnání
- **Zahrnuje** plynulé animace zobrazování zpráv, které nepůsobí rušivě
- **Zajišťuje** vizuální odlišení zpráv uživatele, odpovědí AI a chybových stavů
- **Podporuje** responzivní design, který funguje na počítačích i mobilních zařízeních
- **Zohledňuje** přístupnost díky nastavení omezení pohybu a vhodnému kontrastu
- **Nabízí** podporu tmavého režimu podle systémových předvoleb uživatele

### Nastavení adresy URL backendu

Pokud postupujete podle návodu založeného na třídách, nastavte adresu backendu v konstruktoru:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**Jak určit adresu URL backendu:**
- **Lokální vývoj**: Pokud spouštíte frontend i backend lokálně, použijte `http://localhost:5000`
- **Codespaces**: Výše uvedené přesměrování soukromého portu používá stejnou adresu. [Dodávaný frontend](../../../9-chat-project/solution/frontend/app.js) používá `const BASE_URL` místo vlastnosti třídy; jeho výchozí hodnota už odpovídá.
- **Produkční prostředí**: Při nasazování na hostingovou službu nahraďte adresu svou skutečnou doménou

> 💡 **Tip k testování**: Backend můžete otestovat přímo tak, že v prohlížeči navštívíte kořenovou adresu URL. Měli byste zobrazit uvítací zprávu svého serveru FastAPI.



## Testování a nasazení

Nyní, když máte vytvořené komponenty frontendu i backendu, otestujeme, zda vše funguje společně, a prozkoumáme možnosti nasazení, abyste mohli svého chatovacího asistenta sdílet s ostatními.

### Postup lokálního testování

Při testování celé aplikace postupujte takto:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**Postup testování krok za krokem:**

1. **Spusťte server backendu**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **Ověřte, že API funguje**:
   - Otevřete `http://localhost:5000` v prohlížeči
   - Měli byste zobrazit uvítací zprávu svého serveru FastAPI

3. **Otevřete frontend**:
   - Přejděte do adresáře frontendu
   - Otevřete `index.html` ve webovém prohlížeči
   - Nebo pro lepší vývojový komfort použijte rozšíření Live Server ve VS Code

4. **Otestujte funkčnost chatu**:
   - Napište zprávu do vstupního pole
   - Klikněte na „Odeslat“ nebo stiskněte Enter
   - Ověřte, že AI odpovídá vhodným způsobem
   - Zkontrolujte, zda se v konzoli prohlížeče neobjevují chyby JavaScriptu

### Řešení běžných problémů

| Problém | Příznaky | Řešení |
|---------|----------|----------|
| **Chyba CORS** | Frontend se nemůže spojit s backendem | Ověřte, že je middleware CORSMiddleware ve FastAPI správně nakonfigurován |
| **Chyba klíče API** | Odpovědi 401 Unauthorized | Zkontrolujte proměnnou prostředí `LLM_API_KEY` |
| **Připojení odmítnuto** | Chyby sítě ve frontendu | Ověřte adresu URL backendu a zkontrolujte, že server FastAPI běží |
| **Žádná odpověď AI** | Prázdné nebo chybové odpovědi | Zkontrolujte v protokolech backendu problémy s limitem využití API nebo ověřováním |

**Běžné kroky ladění:**
- **Zkontrolujte** konzoli vývojářských nástrojů prohlížeče, zda neobsahuje chyby JavaScriptu
- **Ověřte**, že karta Network zobrazuje úspěšné požadavky a odpovědi API
- **Prohlédněte** výstup terminálu backendu, zda neobsahuje chyby Pythonu nebo problémy s API
- **Potvrďte**, že jsou proměnné prostředí správně načtené a dostupné

## 📈 Časová osa vašeho mistrovství ve vývoji aplikací AI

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

**🎓 Slavnostní milník**: Úspěšně jste vytvořili kompletní aplikaci poháněnou AI s využitím stejných technologií a architektonických vzorů, které pohánějí moderní asistenty AI. Tyto dovednosti představují průnik tradičního vývoje webu a nejmodernější integrace AI.

**🔄 Možnosti další úrovně**:
- Jste připraveni prozkoumat pokročilé frameworky AI (LangChain, LangGraph)
- Jste připraveni vytvářet multimodální aplikace AI (text, obraz, hlas)
- Máte vše potřebné k implementaci vektorových databází a systémů pro vyhledávání informací
- Máte vytvořené základy pro strojové učení a dolaďování modelů AI

## Výzva GitHub Copilot Agent 🚀

K dokončení následující výzvy použijte režim Agent:

**Popis:** Vylepšete chatovacího asistenta přidáním historie konverzací a trvalého ukládání zpráv. Tato výzva vám pomůže pochopit správu stavu v chatovacích aplikacích a implementaci ukládání dat pro lepší uživatelský komfort.

**Zadání:** Upravte chatovací aplikaci tak, aby obsahovala historii konverzací, která přetrvá mezi jednotlivými relacemi. Přidejte funkci ukládání chatovacích zpráv do místního úložiště, zobrazte historii konverzací při načtení stránky a přidejte tlačítko „Vymazat historii“. Implementujte také indikátory psaní a časová razítka zpráv, aby chat působil realističtěji.

Více informací o [režimu Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## Zadání: Vytvořte svého osobního asistenta AI

Nyní vytvoříte vlastní implementaci asistenta AI. Místo pouhého kopírování kódu z tutoriálu můžete uplatnit získané znalosti a vytvořit něco, co odráží vaše zájmy a potřeby.

### Požadavky na projekt

Připravme váš projekt s přehlednou a organizovanou strukturou:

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

### Základní úkoly implementace

**Vývoj backendu:**
- **Vezměte** náš kód FastAPI a upravte si ho podle sebe
- **Vytvořte** jedinečnou osobnost AI – třeba užitečného kuchařského asistenta, partnera pro tvůrčí psaní nebo studijního parťáka
- **Přidejte** důkladné zpracování chyb, aby aplikace nespadla, když se něco pokazí
- **Napište** přehlednou dokumentaci pro každého, kdo chce porozumět fungování vašeho API

**Vývoj frontendu:**
- **Vytvořte** chatovací rozhraní, které působí intuitivně a přívětivě
- **Napište** čistý a moderní JavaScript, který budete rádi ukazovat ostatním vývojářům
- **Navrhněte** vlastní stylování, které bude odrážet osobnost vaší AI – zábavné a barevné? Čisté a minimalistické? Je to jen na vás!
- **Zajistěte**, aby aplikace skvěle fungovala na telefonech i počítačích

**Požadavky na přizpůsobení:**
- **Vyberte** jedinečné jméno a osobnost svého asistenta AI – třeba něco, co odráží vaše zájmy nebo problémy, které chcete řešit
- **Upravte** vizuální design tak, aby odpovídal charakteru vašeho asistenta
- **Napište** poutavou uvítací zprávu, díky které budou chtít lidé začít konverzovat
- **Otestujte** svého asistenta různými typy otázek a sledujte, jak odpovídá

### Nápady na vylepšení (volitelné)

Chcete svůj projekt posunout na další úroveň? Zde je několik zábavných nápadů, které můžete prozkoumat:

| Funkce | Popis | Dovednosti, které si procvičíte |
|---------|-------------|------------------------|
| **Historie zpráv** | Uchovávání konverzací i po obnovení stránky | Práce s localStorage, zpracování JSON |
| **Indikátory psaní** | Zobrazení textu „AI píše...“ během čekání na odpovědi | Animace CSS, asynchronní programování |
| **Časová razítka zpráv** | Zobrazení času odeslání jednotlivých zpráv | Formátování data a času, návrh UX |
| **Export chatu** | Možnost stáhnout si konverzaci | Práce se soubory, export dat |
| **Přepínání motivů** | Přepínání světlého a tmavého režimu | Proměnné CSS, uživatelské předvolby |
| **Hlasový vstup** | Přidání funkce převodu řeči na text | Webová API, přístupnost |

### Testování a dokumentace

**Zajištění kvality:**
- **Otestujte** svou aplikaci s různými typy vstupů a hraničními případy
- **Ověřte**, že responzivní design funguje na různých velikostech obrazovky
- **Zkontrolujte** přístupnost pomocí navigace klávesnicí a čteček obrazovky
- **Ověřte** soulad HTML a CSS se standardy

**Požadavky na dokumentaci:**
- **Napište** README.md, který popisuje váš projekt a vysvětluje, jak ho spustit
- **Přiložte** snímky obrazovky svého chatovacího rozhraní v akci
- **Zdokumentujte** všechny jedinečné funkce nebo úpravy, které jste přidali
- **Uveďte** jasné pokyny k nastavení pro ostatní vývojáře

### Pokyny k odevzdání

**Výstupy projektu:**
1. Kompletní složka projektu se všemi zdrojovými kódy
2. README.md s popisem projektu a pokyny k nastavení
3. Snímky obrazovky zachycující vašeho chatovacího asistenta v akci
4. Stručné zamyšlení nad tím, co jste se naučili a jakým výzvám jste čelili

**Kritéria hodnocení:**
- **Funkčnost**: Funguje chatovací asistent podle očekávání?
- **Kvalita kódu**: Je kód dobře uspořádaný, okomentovaný a snadno udržovatelný?
- **Design**: Je rozhraní vizuálně přitažlivé a uživatelsky přívětivé?
- **Kreativita**: Jak jedinečná a personalizovaná je vaše implementace?
- **Dokumentace**: Jsou pokyny k nastavení jasné a úplné?

> 💡 **Tip pro úspěch**: Nejprve začněte se základními požadavky a až bude vše fungovat, přidávejte vylepšení. Než přidáte pokročilé funkce, zaměřte se na vytvoření propracovaného základního prostředí.

## Řešení

[Řešení](./solution/README.md)

## Bonusové výzvy

Chcete posunout svého AI asistenta na vyšší úroveň? Vyzkoušejte tyto pokročilé výzvy, které prohloubí vaše znalosti integrace AI a vývoje webových aplikací.

### Přizpůsobení osobnosti

To pravé kouzlo nastává, když svému AI asistentovi dáte jedinečnou osobnost. Experimentujte s různými systémovými prompty a vytvářejte specializované asistenty:

**Příklad profesionálního asistenta:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**Příklad pomocníka pro tvůrčí psaní:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**Příklad technického mentora:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### Vylepšení frontendu

Vylepšete své chatovací rozhraní pomocí těchto vizuálních a funkčních úprav:

**Pokročilé funkce CSS:**
- **Implementujte** plynulé animace zpráv a přechody
- **Přidejte** vlastní designy chatovacích bublin pomocí tvarů a přechodů v CSS
- **Vytvořte** animovaný indikátor psaní, který se zobrazí, když AI „přemýšlí“
- **Navrhněte** reakce pomocí emoji nebo systém hodnocení zpráv

**Vylepšení JavaScriptu:**
- **Přidejte** klávesové zkratky (Ctrl+Enter pro odeslání, Escape pro vymazání vstupu)
- **Implementujte** funkci vyhledávání a filtrování zpráv
- **Vytvořte** funkci exportu konverzace (stažení jako text nebo JSON)
- **Přidejte** automatické ukládání do localStorage, abyste zabránili ztrátě zpráv

### Pokročilá integrace AI

**Více osobností AI:**
- **Vytvořte** rozevírací nabídku pro přepínání mezi různými osobnostmi AI
- **Uložte** preferovanou osobnost uživatele do localStorage
- **Implementujte** přepínání kontextu, které zachová plynulý průběh konverzace

**Funkce chytrých odpovědí:**
- **Přidejte** povědomí o kontextu konverzace (AI si pamatuje předchozí zprávy)
- **Implementujte** chytré návrhy na základě tématu konverzace
- **Vytvořte** tlačítka pro rychlé odpovědi na časté otázky

> 🎯 **Cíl učení**: Tyto bonusové výzvy vám pomohou porozumět pokročilým vzorům vývoje webových aplikací a technikám integrace AI, které se používají v produkčních aplikacích.

## Shrnutí a další kroky

Gratulujeme! Úspěšně jste od základů vytvořili kompletní chatovacího asistenta s AI. Tento projekt vám poskytl praktické zkušenosti s moderními technologiemi pro vývoj webových aplikací a integrací AI – dovednostmi, které jsou v dnešním technologickém prostředí stále cennější.

### Co jste zvládli

Během této lekce jste si osvojili několik klíčových technologií a konceptů:

**Vývoj backendu:**
- **Propojili** jste aplikaci s poskytovatelem AI modelů (Microsoft Foundry nebo Ollama), který zajišťuje funkce AI
- **Vytvořili** jste RESTful API pomocí FastAPI se správným ošetřením chyb
- **Implementovali** jste zabezpečené ověřování pomocí proměnných prostředí
- **Nastavili** jste CORS pro požadavky napříč doménami mezi frontendem a backendem

**Vývoj frontendu:**
- **Vytvořili** jste responzivní chatovací rozhraní pomocí sémantického HTML
- **Implementovali** jste moderní JavaScript s async/await a architekturou založenou na třídách
- **Navrhli** jste poutavé uživatelské rozhraní pomocí CSS Grid, Flexboxu a animací
- **Přidali** jste funkce přístupnosti a uplatnili principy responzivního designu

**Integrace full-stack aplikace:**
- **Propojili** jste frontend a backend prostřednictvím volání HTTP API
- **Ošetřili** jste interakce s uživatelem v reálném čase a asynchronní tok dat
- **Implementovali** jste v celé aplikaci ošetření chyb a zpětnou vazbu pro uživatele
- **Otestovali** jste kompletní pracovní postup aplikace od vstupu uživatele až po odpověď AI

### Klíčové výsledky učení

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

Tento projekt vás seznámil se základy tvorby aplikací s AI, které představují budoucnost vývoje webových aplikací. Nyní rozumíte tomu, jak integrovat funkce AI do tradičních webových aplikací a vytvářet poutavé uživatelské prostředí, které působí inteligentně a pohotově.

### Uplatnění v praxi

Dovednosti, které jste si v této lekci osvojili, můžete přímo uplatnit v moderních profesích v oblasti vývoje softwaru:

- **Full-stack vývoj webových aplikací** pomocí moderních frameworků a API
- **Integrace AI** do webových a mobilních aplikací
- **Návrh a vývoj API** pro architektury mikroslužeb
- **Vývoj uživatelských rozhraní** se zaměřením na přístupnost a responzivní design
- **Postupy DevOps** včetně konfigurace prostředí a nasazení

### Pokračování v cestě za vývojem AI

**Další kroky při učení:**
- **Prozkoumejte** pokročilejší modely a API AI (GPT-4, Claude, Gemini)
- **Naučte se** techniky prompt engineeringu pro kvalitnější odpovědi AI
- **Prostudujte** návrh konverzací a principy uživatelského prostředí chatbotů
- **Prozkoumejte** bezpečnost, etiku a zásady odpovědného vývoje AI
- **Vytvářejte** složitější aplikace s pamětí konverzace a povědomím o kontextu

**Nápady na pokročilé projekty:**
- Víceuživatelské chatovací místnosti s moderováním pomocí AI
- Chatboti zákaznické podpory s AI
- Vzdělávací asistenti pro doučování s personalizovaným učením
- Spolupracovníci při tvůrčím psaní s různými osobnostmi AI
- Asistenti pro technickou dokumentaci určení vývojářům

## Začínáme s GitHub Codespaces

Chcete si tento projekt vyzkoušet v cloudovém vývojovém prostředí? GitHub Codespaces nabízí kompletní vývojové prostředí ve vašem prohlížeči, které se skvěle hodí k experimentování s aplikacemi AI bez nutnosti lokálního nastavení.

### Nastavení vývojového prostředí

**Krok 1: Vytvořte projekt ze šablony**
- **Přejděte** do [úložiště Web Dev For Beginners](https://github.com/microsoft/Web-Dev-For-Beginners)
- **Klikněte** v pravém horním rohu na „Použít tuto šablonu“ (ujistěte se, že jste přihlášeni ke GitHubu)

![Rozhraní pro vytvoření projektu ze šablony se zeleným tlačítkem „Použít tuto šablonu“](../../../translated_images/cs/template.67ad477109d29a2b.webp)

**Krok 2: Spusťte Codespaces**
- **Otevřete** nově vytvořené úložiště
- **Klikněte** na zelené tlačítko „Code“ a vyberte „Codespaces“
- **Vyberte** „Vytvořit codespace ve větvi main“ a spusťte vývojové prostředí

![Rozhraní pro vytvoření codespace s možnostmi spuštění cloudového vývojového prostředí](../../../translated_images/cs/codespace.bcecbdf5d2747d3d.webp)

**Krok 3: Konfigurace prostředí**
Po načtení Codespace budete mít k dispozici:
- **Předinstalovaný** Python, Node.js a všechny potřebné vývojové nástroje
- **Rozhraní VS Code** s rozšířeními pro vývoj webových aplikací
- **Přístup k terminálu** pro spuštění backendových a frontendových serverů
- **Přesměrování portů** pro testování aplikací

**Krok 4: Přidejte nastavení poskytovatele AI**
Codespaces vám neposkytne klíč AI. Přidejte `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL` jako [tajné kódy Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces), nebo je vložte do souboru `.env` svého backendu. Pokud používáte Ollama, musí běžet na stejném místě jako váš backend, takže Microsoft Foundry bývá v Codespace obvykle jednodušší volbou.

**Co Codespaces nabízí:**
- **Eliminuje** problémy s nastavením a konfigurací lokálního prostředí
- **Poskytuje** konzistentní vývojové prostředí napříč různými zařízeními
- **Obsahuje** předem nakonfigurované nástroje a rozšíření pro vývoj webových aplikací
- **Nabízí** bezproblémovou integraci s GitHubem pro správu verzí a spolupráci

> 🚀 **Tip od profesionála**: Codespaces se skvěle hodí k učení a vytváření prototypů aplikací AI, protože automaticky vyřeší veškeré složité nastavení prostředí a umožní vám soustředit se na tvorbu a učení namísto řešení problémů s konfigurací.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->