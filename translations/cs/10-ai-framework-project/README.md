# Rámec pro AI

Už vás někdy přemáhala snaha vytvářet aplikace AI úplně od začátku? Nejste sami! Rámce pro AI jsou jako švýcarský nůž pro vývoj AI – jsou to mocné nástroje, které vám při vytváření inteligentních aplikací mohou ušetřit čas i starosti. Představte si rámec pro AI jako dobře uspořádanou knihovnu: nabízí předpřipravené komponenty, standardizovaná rozhraní API a chytré abstrakce, takže se můžete soustředit na řešení problémů místo zápasu s podrobnostmi implementace.

V této lekci se podíváme na to, jak rámce jako LangChain dokážou proměnit složité úkoly integrace AI v přehledný a čitelný kód. Zjistíte, jak řešit skutečné problémy, například sledování konverzací, implementaci volání nástrojů a práci s různými modely AI prostřednictvím jednotného rozhraní.

Až skončíme, budete vědět, kdy sáhnout po rámcích místo přímých volání API, jak efektivně využívat jejich abstrakce a jak vytvářet aplikace AI připravené pro reálné použití. Pojďme zjistit, co rámce pro AI mohou vašim projektům nabídnout.

## ⚡ Co zvládnete během následujících 5 minut

**Rychlý postup pro zaneprázdněné vývojáře**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **1. minuta**: Nainstalujte LangChain: `pip install langchain langchain-openai`
- **2. minuta**: Nastavte `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL` pro svého poskytovatele modelu (viz [Připojení k modelu AI](#connecting-to-an-ai-model)) a naimportujte klienta ChatOpenAI
- **3. minuta**: Vytvořte jednoduchou konverzaci se systémovými a uživatelskými zprávami
- **4. minuta**: Přidejte jednoduchý nástroj (například funkci pro sčítání) a vyzkoušejte volání nástrojů pomocí AI
- **5. minuta**: Poznejte rozdíl mezi přímými voláními API a abstrakcí rámce

**Rychlý testovací kód**:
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

**Proč je to důležité**: Za 5 minut si vyzkoušíte, jak rámce pro AI proměňují složitou integraci AI v jednoduchá volání metod. To je základ, na kterém stojí produkční aplikace AI.

## Proč zvolit rámec?

Takže jste připraveni vytvořit aplikaci AI – skvělé! Jenže je tu háček: můžete se vydat několika různými cestami a každá má své výhody i nevýhody. Je to trochu jako vybírat si, jestli někam dojdete pěšky, pojedete na kole, nebo autem – všechny možnosti vás tam dostanou, ale zážitek (i námaha) budou úplně jiné.

Pojďme si rozebrat tři hlavní způsoby integrace AI do vašich projektů:

| Přístup | Výhody | Nejvhodnější pro | Co je třeba zvážit |
|----------|------------|----------|--------------|
| **Přímé požadavky HTTP** | Plná kontrola, žádné závislosti | Jednoduché dotazy, osvojení základů | Rozsáhlejší kód, ruční ošetřování chyb |
| **Integrace pomocí SDK** | Méně opakujícího se kódu, optimalizace pro konkrétní modely | Aplikace s jediným modelem | Omezení na konkrétní poskytovatele |
| **Rámce pro AI** | Jednotné API, vestavěné abstrakce | Aplikace s více modely, složité pracovní postupy | Náročnější na osvojení, možné přehnané abstrahování |

### Výhody rámců v praxi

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

**Proč jsou rámce důležité:**
- **Sjednocují** několik poskytovatelů AI pod jedním rozhraním
- **Automaticky spravují** paměť konverzace
- **Nabízejí** hotové nástroje pro běžné úlohy, jako jsou vkládání a volání funkcí
- **Spravují** ošetřování chyb a logiku opakování pokusů
- **Převádějí** složité pracovní postupy na přehledná volání metod

> 💡 **Tip od profíka**: Používejte rámce, když přecházíte mezi různými modely AI nebo vytváříte složité funkce, jako jsou agenti, paměť nebo volání nástrojů. Při učení základů nebo tvorbě jednoduchých, úzce zaměřených aplikací se držte přímých API.

**Závěrem**: Je to jako vybírat mezi specializovanými nástroji řemeslníka a kompletně vybavenou dílnou – záleží na tom, aby nástroj odpovídal úkolu. Rámce jsou skvělé pro složité aplikace s mnoha funkcemi, zatímco přímá API se hodí pro přímočaré případy použití.

## 🗺️ Vaše cesta k mistrovství v rámcích pro AI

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

**Cíl vaší cesty**: Na konci této lekce budete ovládat vývoj s rámci pro AI a dokážete vytvářet propracované aplikace AI připravené pro produkční nasazení, které se vyrovnají komerčním asistentům AI.

## Úvod

V této lekci se naučíme:

- Používat běžný rámec pro AI.
- Řešit běžné problémy, jako jsou chatovací konverzace, používání nástrojů, paměť a kontext.
- Využít tyto znalosti k vytváření aplikací AI.

## 🧠 Ekosystém vývoje s rámci pro AI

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

**Základní princip**: Rámce pro AI abstrahují složitost a zároveň nabízejí výkonné abstrakce pro správu konverzací, integraci nástrojů a zpracování dokumentů. Vývojářům tak umožňují vytvářet propracované aplikace AI s přehledným a snadno udržovatelným kódem.

## Váš první prompt pro AI

Začněme od základů a vytvořme první aplikaci AI, která odešle otázku a vrátí odpověď. Stejně jako Archimédes objevil princip vytlačování vody ve své lázni, i ta nejjednodušší pozorování někdy vedou k nejmocnějším poznatkům – a rámce nám umožňují tyto poznatky snadno využít.

### Připojení k modelu AI

Třída LangChain `ChatOpenAI` funguje s každou službou, která podporuje API OpenAI, takže si můžete zvolit, kde váš model poběží, a kód o tom informovat pomocí tří proměnných prostředí:

| Proměnná | Co obsahuje |
|----------|---------------|
| `LLM_BASE_URL` | Adresa služby modelu |
| `LLM_API_KEY` | Klíč, který dokazuje, že ji smíte používat |
| `LLM_MODEL` | S kterým modelem komunikovat |

Používejte Python 3.12 nebo novější. Pokud nemáte předplatné nebo dostatek místa na disku pro model Ollama, začněte [místním cvičením s ozvěnou](./solution/README.md#practice-without-a-model). Můžete vyzkoušet požadavky a historii konverzace bez GPU nebo klíče API. Chcete-li generovat nové odpovědi nebo nechat model vybrat nástroj, použijte některého z níže uvedených poskytovatelů.

> ℹ️ V této lekci se dříve používaly GitHub Models. [GitHub ukončil službu GitHub Models 30. července 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) a místo ní doporučuje Microsoft Foundry.

**Možnost 1: Microsoft Foundry (cloudová služba).** Potřebujete předplatné Azure a za používání modelu vám mohou být účtovány poplatky. Ověřte si proto ceny a kvóty modelu, který nasadíte.

1. Přejděte na [Microsoft Foundry](https://ai.azure.com/) a vytvořte (nebo otevřete) projekt.
2. Otevřete [katalog modelů](https://ai.azure.com/catalog/models) a nasaďte chatovací model, například `gpt-5-mini`.
3. Na stránce projektu **Přehled** zkopírujte **koncový bod** a **klíč API**.
4. Nastavte proměnné. Do adresy URL vložte název prostředku a jako model použijte název svého nasazení:

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**Možnost 2: Ollama (zdarma, běží na vašem počítači).** Nepotřebujete účet ani klíč, ale výpočty provádí váš počítač, takže na zařízeních bez výkonného GPU budou odpovědi pomalejší.

1. Nainstalujte [Ollama](https://ollama.com/).
2. Stáhněte si model, který podporuje volání nástrojů: `ollama pull gemma4:e4b`
3. Nastavte proměnné. Ollama klíč ignoruje, ale klient ho přesto potřebuje:

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

V prostředí Windows PowerShell použijte `$env:LLM_MODEL="gemma4:e4b"` (a tak dále) místo `export`. V GitHub Codespaces si je můžete uložit jako [tajné kódy Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) , aby se nastavily při každém spuštění.

Teď, když jsou proměnné nastavené, stačí k zahájení konverzace jen několik řádků:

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

**Pojďme si rozebrat, co se tu děje:**
- **Vytvoří** klienta LangChain pomocí třídy `ChatOpenAI` – ta slouží jako vaše brána k AI!
- **Nastaví** připojení k poskytovateli modelu pomocí klíče API, který se načte z proměnné prostředí, takže se nikdy neobjeví v kódu
- **Určí** který model AI použít (`LLM_MODEL`, například `gpt-5-mini`) – představte si, že si vybíráte svého asistenta AI
- **Odešle** vaši otázku pomocí metody `invoke()` – právě tady se děje ta magie
- **Získá** a zobrazí odpověď – a voilà, povídáte si s AI!

> 🔧 **Poznámka k nastavení**: Pokud se zobrazí `KeyError: 'LLM_API_KEY'` (nebo jiný `LLM_` název), znamená to, že tato proměnná není nastavená v právě používaném terminálu. Nastavte ji znovu podle pokynů v části [Připojení k modelu AI](#connecting-to-an-ai-model).

**Očekávaný výstup:**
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

## Tvorba konverzační AI

První příklad ukazuje základy, ale jde jen o jednu výměnu – položíte otázku, dostanete odpověď a tím to končí. Ve skutečných aplikacích chcete, aby si vaše AI pamatovala, o čem jste mluvili, podobně jako Watson a Holmes postupně rozvíjeli své vyšetřovací rozhovory.

Právě tady se LangChain hodí obzvlášť. Nabízí různé typy zpráv, které pomáhají strukturovat konverzace a umožňují dát vaší AI osobnost. Budete vytvářet chatovací prostředí, která si zachovávají kontext i charakter.

### Porozumění typům zpráv

Představte si tyto typy zpráv jako různé „klobouky“, které účastníci konverzace nosí. LangChain používá různé třídy zpráv, aby bylo možné sledovat, kdo co říká:

| Typ zprávy | Účel | Příklad použití |
|--------------|---------|------------------|
| `SystemMessage` | Určuje osobnost a chování AI | „Jsi užitečný asistent pro programování“ |
| `HumanMessage` | Představuje vstup uživatele | „Vysvětli, jak fungují funkce“ |
| `AIMessage` | Ukládá odpovědi AI | Předchozí odpovědi AI v konverzaci |

### Vytvoření první konverzace

Vytvořme konverzaci, ve které naše AI přijme určitou roli. Necháme ji ztělesnit kapitána Picarda – postavu známou svou diplomatickou moudrostí a vůdčími schopnostmi:

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**Rozbor nastavení této konverzace:**
- **Nastaví** roli a osobnost AI pomocí `SystemMessage`
- **Poskytne** počáteční uživatelský dotaz prostřednictvím `HumanMessage`
- **Vytvoří** základ pro vícekolovou konverzaci

Úplný kód tohoto příkladu vypadá takto:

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

Měli byste vidět výsledek podobný tomuto:

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

Chcete-li zachovat návaznost konverzace (místo toho, abyste pokaždé resetovali kontext), je třeba do seznamu zpráv průběžně přidávat odpovědi. Stejně jako ústní tradice uchovávaly příběhy napříč generacemi, i tento přístup vytváří trvalou paměť:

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

Docela pěkné, že? Děje se tu to, že LLM voláme dvakrát – nejprve pouze s našimi dvěma úvodními zprávami a pak znovu s celou historií konverzace. Je to, jako by AI skutečně sledovala průběh našeho chatu!

Po spuštění tohoto kódu dostanete druhou odpověď, která bude znít asi takto:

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

Budu to brát jako možná ;)

## Streamování odpovědí

Všimli jste si někdy, že ChatGPT jako by své odpovědi v reálném čase „psal“? To je streamování v akci. Stejně jako když sledujete zkušeného kaligrafa při práci – vidíte, jak znaky vznikají tah po tahu, místo aby se objevily naráz – streamování působí přirozeněji a poskytuje okamžitou zpětnou vazbu.

### Implementace streamování pomocí LangChain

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

**Proč je streamování skvělé:**
- **Zobrazuje** obsah už během jeho vytváření – žádné trapné čekání!
- **Díky němu mají** uživatelé pocit, že se opravdu něco děje
- **Působí** rychleji, i když technicky vzato není
- **Umožňuje** uživatelům začít číst, zatímco AI ještě „přemýšlí“

> 💡 **Tip pro lepší uživatelský zážitek**: Streamování opravdu vynikne u delších odpovědí, například při vysvětlování kódu, tvůrčím psaní nebo podrobných návodech. Uživatelé ocení, že vidí průběh, místo aby zírali na prázdnou obrazovku!

### 🎯 Pedagogická kontrolní otázka: Výhody abstrakce rámce

**Zastavte se a zamyslete**: Právě jste si vyzkoušeli sílu abstrakcí rámce pro AI. Porovnejte své dosavadní poznatky s přímými voláními API z předchozích lekcí.

**Rychlé sebehodnocení**:
- Dokážete vysvětlit, jak LangChain zjednodušuje správu konverzací ve srovnání s ručním sledováním zpráv?
- Jaký je rozdíl mezi metodami `invoke()` a `stream()` a kdy byste použili kterou z nich?
- Jak systém typů zpráv v tomto rámci zlepšuje organizaci kódu?

**Souvislost s praxí**: Vzory abstrakce, které jste si osvojili (typy zpráv, rozhraní pro streamování, paměť konverzací) se používají ve všech významných aplikacích AI – od rozhraní ChatGPT až po pomoc s kódem v GitHub Copilot. Osvojujete si stejné architektonické vzory, jaké používají profesionální týmy vyvíjející AI.

**Výzva k zamyšlení**: Jak byste navrhli abstrakci rámce pro práci s různými poskytovateli modelů AI (OpenAI, Anthropic, Google) prostřednictvím jediného rozhraní? Zamyslete se nad výhodami a kompromisy.

## Šablony promptů

Šablony promptů fungují podobně jako rétorické struktury používané v klasickém řečnictví – představte si, jak Cicero přizpůsoboval své řečnické postupy různým posluchačům, a přitom zachovával stejnou přesvědčovací strukturu. Umožňují vytvářet opakovaně použitelné prompty, v nichž můžete měnit různé části informací, aniž byste museli pokaždé vše psát znovu. Jakmile šablonu nastavíte, stačí proměnné vyplnit potřebnými hodnotami.

### Vytváření opakovaně použitelných promptů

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

**Proč si šablony zamilujete:**
- **Udržují** prompty jednotné v celé aplikaci
- **Už žádné** nepřehledné spojování řetězců – jen čisté a jednoduché proměnné
- **Vaše AI** se chová předvídatelně, protože struktura zůstává stejná
- **Úpravy** jsou hračka – změňte šablonu jednou a změna se projeví všude

## Strukturovaný výstup

Už vás někdy frustrovalo, když jste se snažili zpracovat odpovědi AI, které přišly jako nestrukturovaný text? Strukturovaný výstup je jako naučit AI řídit se systematickým přístupem, který Linnaeus použil při biologické klasifikaci – uspořádaným, předvídatelným a snadno použitelným. Můžete požadovat JSON, konkrétní datové struktury nebo jakýkoli formát, který potřebujete.

### Definování schémat výstupu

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

**Proč je strukturovaný výstup zásadní změnou:**
- **Už žádné** hádání, v jakém formátu odpověď dostanete – pokaždé bude stejný
- **Lze jej** přímo napojit na vaše databáze a API bez další práce
- **Zachytí** podivné odpovědi AI dřív, než rozbijí vaši aplikaci
- **Zpřehlední** váš kód, protože přesně víte, s čím pracujete

## Volání nástrojů

Nyní se dostáváme k jedné z nejvýkonnějších funkcí: nástrojům. Takto své AI propůjčíte praktické schopnosti nad rámec konverzace. Podobně jako středověké cechy vyvíjely specializované nástroje pro konkrétní řemesla, můžete svou AI vybavit účelově zaměřenými nástroji. Popíšete, jaké nástroje jsou k dispozici, a když někdo požádá o něco, co odpovídá jejich účelu, vaše AI může jednat.

### Použití Pythonu

Přidejme tedy několik nástrojů:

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

Co se tu tedy děje? Vytváříme návrh nástroje s názvem `add`. Děděním z `TypedDict` a použitím těch šikovných typů `Annotated` pro `a` a `b` poskytujeme LLM jasnou představu o tom, co tento nástroj dělá a co potřebuje. Slovník `functions` je jako naše sada nástrojů – říká našemu kódu přesně, co má dělat, když se AI rozhodne použít konkrétní nástroj.

Podívejme se, jak dále zavolat LLM s tímto nástrojem:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

Zde voláme `bind_tools` s naším polem `tools`, a LLM `llm_with_tools` tak nyní o tomto nástroji ví.

Tento nový LLM můžeme použít zadáním následujícího kódu:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Když nyní zavoláme `invoke` na tomto novém LLM, který má nástroje, může se naplnit vlastnost `tool_calls`. Pokud ano, každý rozpoznaný nástroj má vlastnosti `name` a `args`, které určují, který nástroj se má zavolat a s jakými argumenty. Celý kód vypadá takto:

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

Po spuštění tohoto kódu byste měli vidět podobný výstup:

```text
TOOL CALL:  15
CONTENT: 
```

AI prozkoumala otázku „Kolik je 3 + 12“ a rozpoznala ji jako úkol pro nástroj `add`. Podobně jako zkušený knihovník ví, kterou příručku vyhledat podle typu položené otázky, dospěla k tomuto závěru na základě názvu nástroje, jeho popisu a specifikací polí. Výsledek 15 pochází z provedení nástroje pomocí našeho slovníku `functions`:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### Zajímavější nástroj, který volá webové API

Sčítání čísel ukazuje princip, ale skutečné nástroje obvykle provádějí složitější operace, například volají webová API. Rozšiřme náš příklad tak, aby AI načítala obsah z internetu – podobně jako telegrafní operátoři kdysi spojovali vzdálená místa:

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

Pokud nyní tento kód spustíte, dostanete odpověď podobnou této:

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

Zde je celý kód:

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

## Embeddingy a zpracování dokumentů

Embeddingy představují jedno z nejelegantnějších řešení v moderní AI. Představte si, že byste mohli vzít libovolný text a převést ho na číselné souřadnice, které zachycují jeho význam. Přesně to embeddingy dělají – převádějí text na body ve vícerozměrném prostoru, kde se podobné pojmy shlukují. Je to jako mít souřadnicový systém pro myšlenky, který připomíná způsob, jakým Mendelejev uspořádal periodickou tabulku podle atomových vlastností.

### Vytváření a používání embeddingů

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

### Načítání dokumentů v různých formátech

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

**Co můžete dělat s embeddingy:**
- **Vytvářet** vyhledávání, které skutečně rozumí tomu, co máte na mysli, a nejen porovnává klíčová slova
- **Vytvářet** AI, která dokáže odpovídat na otázky týkající se vašich dokumentů
- **Vytvářet** doporučovací systémy, které navrhují skutečně relevantní obsah
- **Automaticky** organizovat a kategorizovat váš obsah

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

## Vytvoření kompletní aplikace AI

Nyní spojíme vše, co jste se naučili, do komplexní aplikace – programovacího asistenta, který dokáže odpovídat na otázky, používat nástroje a uchovávat paměť konverzace. Podobně jako knihtisk spojil existující technologie (pohyblivá písmena, inkoust, papír a tlak) v něco převratného, spojíme naše komponenty AI v něco praktického a užitečného.

### Příklad kompletní aplikace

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

**Architektura aplikace:**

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

**Klíčové funkce, které jsme implementovali:**
- **Pamatuje si** celou vaši konverzaci, aby zachovala návaznost kontextu
- **Provádí akce** pomocí volání nástrojů, nejen konverzuje
- **Řídí se** předvídatelnými vzorci interakce
- **Automaticky spravuje** ošetření chyb a složité pracovní postupy

### 🎯 Pedagogická kontrola: Architektura produkční AI

**Porozumění architektuře**: Vytvořili jste kompletní aplikaci AI, která kombinuje správu konverzace, volání nástrojů a strukturované pracovní postupy. To představuje vývoj aplikací AI na produkční úrovni.

**Osvojené klíčové koncepty**:
- **Architektura založená na třídách**: Uspořádaná a udržovatelná struktura aplikace AI
- **Integrace nástrojů**: Vlastní funkčnost nad rámec konverzace
- **Správa paměti**: Trvalý kontext konverzace
- **Ošetření chyb**: Robustní chování aplikace

**Souvislost s oborem**: Architektonické vzory, které jste implementovali (třídy pro konverzaci, systémy nástrojů, správa paměti), jsou stejné vzory, jaké se používají v podnikových aplikacích AI, například v asistentovi AI od Slacku, GitHub Copilotu a Microsoft Copilotu. Pracujete s architektonickým uvažováním na profesionální úrovni.

**Otázka k zamyšlení**: Jak byste tuto aplikaci rozšířili, aby podporovala více uživatelů, trvalé úložiště nebo integraci s externími databázemi? Zvažte výzvy spojené se škálovatelností a správou stavu.

## Zadání: Vytvořte vlastního studijního asistenta s podporou AI

**Cíl**: Vytvořte aplikaci AI, která studentům pomáhá učit se programovací koncepty tím, že jim poskytuje vysvětlení, příklady kódu a interaktivní kvízy.

### Požadavky

**Základní funkce (povinné):**
1. **Konverzační rozhraní**: Implementujte chatovací systém, který zachovává kontext napříč více otázkami
2. **Vzdělávací nástroje**: Vytvořte alespoň dva nástroje, které pomáhají s učením:
   - Nástroj pro vysvětlení kódu
   - Generátor kvízů o konceptech
3. **Personalizované učení**: Pomocí systémových zpráv přizpůsobujte odpovědi různým úrovním dovedností
4. **Formátování odpovědí**: Implementujte strukturovaný výstup pro otázky v kvízech

### Kroky implementace

**Krok 1: Nastavení prostředí**
```bash
pip install langchain langchain-openai
```

Poté nastavte `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL` podle pokynů v části [Připojení k modelu AI](#connecting-to-an-ai-model).

**Krok 2: Základní funkčnost chatu**
- Vytvořte třídu `StudyAssistant`
- Implementujte paměť konverzace
- Přidejte nastavení osobnosti pro vzdělávací podporu

**Krok 3: Přidání vzdělávacích nástrojů**
- **Vysvětlovač kódu**: Rozkládá kód na srozumitelné části
- **Generátor kvízů**: Vytváří otázky o programovacích konceptech
- **Sledování pokroku**: Uchovává přehled o probraných tématech

**Krok 4: Rozšířené funkce (volitelné)**
- Implementujte streamované odpovědi pro lepší uživatelský zážitek
- Přidejte načítání dokumentů, abyste mohli využívat studijní materiály
- Vytvořte embeddingy pro vyhledávání obsahu na základě podobnosti

### Kritéria hodnocení

| Funkce | Vynikající (4) | Dobré (3) | Uspokojivé (2) | Je třeba zapracovat (1) |
|---------|---------------|----------|------------------|----------------|
| **Průběh konverzace** | Přirozené odpovědi zohledňující kontext | Dobré uchovávání kontextu | Základní konverzace | Mezi zprávami se nic nepamatuje |
| **Integrace nástrojů** | Více užitečných nástrojů funguje bezproblémově | Správně implementované alespoň 2 nástroje | 1–2 základní nástroje | Nástroje nefungují |
| **Kvalita kódu** | Přehledný, dobře zdokumentovaný kód s ošetřením chyb | Dobrá struktura, částečná dokumentace | Základní funkčnost funguje | Špatná struktura, bez ošetření chyb |
| **Vzdělávací přínos** | Skutečně pomáhá s učením a přizpůsobuje se uživateli | Dobrá podpora učení | Základní vysvětlení | Omezený vzdělávací přínos |

### Ukázková struktura kódu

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

**Bonusové výzvy:**
- Přidejte funkce hlasového vstupu a výstupu
- Implementujte webové rozhraní pomocí Streamlit nebo Flask
- Vytvořte znalostní bázi ze studijních materiálů pomocí embeddingů
- Přidejte sledování pokroku a personalizované studijní plány

## 📈 Časová osa vašeho mistrovství ve vývoji frameworků AI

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

**🎓 Milník absolvování**: Úspěšně jste zvládli vývoj frameworků AI pomocí stejných nástrojů a vzorů, na kterých stojí moderní aplikace AI. Tyto dovednosti představují špičku vývoje aplikací AI a připravují vás na tvorbu inteligentních systémů podnikové úrovně.

**🔄 Schopnosti na další úrovni**:
- Jste připraveni prozkoumat pokročilé architektury AI (agenty, systémy s více agenty)
- Jste připraveni vytvářet systémy RAG s vektorovými databázemi
- Jste vybaveni k vytváření multimodálních aplikací AI
- Máte základ pro škálování a optimalizaci aplikací AI

## Shrnutí

🎉 Nyní jste zvládli základy vývoje frameworků AI a naučili se vytvářet sofistikované aplikace AI pomocí LangChain. Jako po absolvování komplexního učňovského výcviku jste získali rozsáhlou sadu dovedností. Podívejme se, co všechno jste zvládli.

### Co jste se naučili

**Základní koncepty frameworků:**
- **Výhody frameworků**: Porozumění tomu, kdy dát přednost frameworkům před přímými voláními API
- **Základy LangChain**: Nastavení a konfigurace připojení k modelům AI
- **Typy zpráv**: Použití `SystemMessage`, `HumanMessage` a `AIMessage` pro strukturované konverzace

**Pokročilé funkce:**
- **Volání nástrojů**: Vytváření a integrace vlastních nástrojů pro rozšíření schopností AI
- **Paměť konverzace**: Zachování kontextu napříč více tahy konverzace
- **Streamované odpovědi**: Implementace doručování odpovědí v reálném čase
- **Šablony promptů**: Vytváření znovupoužitelných a dynamických promptů
- **Strukturovaný výstup**: Zajištění konzistentních a strojově zpracovatelných odpovědí AI
- **Embeddingy**: Vytváření funkcí pro sémantické vyhledávání a zpracování dokumentů

**Praktické aplikace:**
- **Vytváření kompletních aplikací**: Kombinování více funkcí do aplikací připravených pro produkční nasazení
- **Ošetření chyb**: Implementace robustní správy chyb a ověřování
- **Integrace nástrojů**: Vytváření vlastních nástrojů, které rozšiřují schopnosti AI

### Hlavní poznatky

> 🎯 **Pamatujte**: Frameworky AI, jako je LangChain, jsou v podstatě vaši nejlepší přátelé, kteří skrývají složitost a nabízejí spoustu funkcí. Jsou ideální, když potřebujete paměť konverzace, volání nástrojů nebo chcete pracovat s více modely AI a neztratit přitom zdravý rozum.

**Rámec pro rozhodování o integraci AI:**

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

### Co dál?

**Začněte hned tvořit:**
- Využijte tyto koncepty a vytvořte něco, co vás NADCHNE!
- Vyzkoušejte různé modely AI prostřednictvím LangChain – je to jako mít k dispozici hřiště plné modelů AI
- Vytvářejte nástroje, které řeší skutečné problémy, se kterými se setkáváte v práci nebo při projektech

**Jste připraveni na další úroveň?**
- **Agenti AI**: Vytvářejte systémy AI, které dokážou samostatně plánovat a provádět složité úkoly
- **RAG (generování rozšířené o vyhledávání)**: Propojte AI s vlastními znalostními bázemi a vytvářejte mimořádně výkonné aplikace
- **Multimodální AI**: Pracujte současně s textem, obrázky i zvukem – možnosti jsou nekonečné!
- **Produkční nasazení**: Naučte se škálovat aplikace AI a sledovat jejich provoz v reálném světě

**Zapojte se do komunity:**
- Komunita LangChain je skvělým místem, kde můžete sledovat novinky a učit se osvědčeným postupům
- Katalog modelů Microsoft Foundry vám zpřístupní nejmodernější modely AI a Ollama vám umožní experimentovat lokálně zdarma
- Pokračujte v procvičování různých případů použití – každý projekt vás naučí něco nového

Nyní máte znalosti potřebné k vytváření inteligentních konverzačních aplikací, které mohou lidem pomáhat řešit skutečné problémy. Podobně jako renesanční řemeslníci, kteří spojovali uměleckou představivost s technickými dovednostmi, nyní můžete propojovat schopnosti AI s praktickými aplikacemi. Otázka zní: co vytvoříte? 🚀

## Výzva GitHub Copilot Agent 🚀

K dokončení následující výzvy použijte režim Agent:

**Popis:** Vytvořte pokročilého asistenta pro revizi kódu s podporou AI, který kombinuje několik funkcí LangChain, včetně volání nástrojů, strukturovaného výstupu a paměti konverzace, aby poskytoval komplexní zpětnou vazbu ke kódu.

**Prompt:** Vytvořte třídu CodeReviewAssistant, která implementuje:
1. Nástroj pro analýzu složitosti kódu a navrhování vylepšení
2. Nástroj pro kontrolu souladu kódu s osvědčenými postupy
3. Strukturovaný výstup pomocí modelů Pydantic pro konzistentní formát revize
4. Paměť konverzace pro sledování jednotlivých revizí
5. Hlavní chatovací rozhraní, které dokáže zpracovávat zaslaný kód a poskytovat podrobnou zpětnou vazbu s konkrétními doporučeními

Asistent by měl dokázat kontrolovat kód ve více programovacích jazycích, zachovávat kontext napříč více zaslanými ukázkami kódu během jedné relace a poskytovat jak souhrnné skóre, tak podrobné návrhy na vylepšení.

Více informací o [režimu Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->