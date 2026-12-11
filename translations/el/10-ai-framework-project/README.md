# Πλαίσιο AI

Έχεις νιώσει ποτέ ότι σε κατακλύζει η προσπάθεια να δημιουργήσεις εφαρμογές AI από το μηδέν; Δεν είσαι ο μόνος! Τα πλαίσια AI είναι σαν να έχεις έναν σουγιά για την ανάπτυξη AI — ισχυρά εργαλεία που μπορούν να σου εξοικονομήσουν χρόνο και να σε γλιτώσουν από πονοκεφάλους όταν δημιουργείς έξυπνες εφαρμογές. Σκέψου ένα πλαίσιο AI σαν μια καλά οργανωμένη βιβλιοθήκη: παρέχει έτοιμα στοιχεία, τυποποιημένα API και έξυπνες αφαιρέσεις, ώστε να μπορείς να επικεντρωθείς στην επίλυση προβλημάτων αντί να παλεύεις με τις λεπτομέρειες της υλοποίησης.

Σε αυτό το μάθημα, θα εξερευνήσουμε πώς πλαίσια όπως το LangChain μπορούν να μετατρέψουν τις σύνθετες εργασίες ενσωμάτωσης AI σε καθαρό, ευανάγνωστο κώδικα. Θα ανακαλύψεις πώς να αντιμετωπίζεις πραγματικές προκλήσεις, όπως η παρακολούθηση συνομιλιών, η υλοποίηση κλήσεων εργαλείων και η εναλλαγή μεταξύ διαφορετικών μοντέλων AI μέσω μίας ενιαίας διεπαφής.

Μέχρι το τέλος, θα ξέρεις πότε να επιλέγεις πλαίσια αντί για απλές κλήσεις API, πώς να αξιοποιείς αποτελεσματικά τις αφαιρέσεις τους και πώς να δημιουργείς εφαρμογές AI έτοιμες για χρήση στον πραγματικό κόσμο. Ας εξερευνήσουμε τι μπορούν να κάνουν τα πλαίσια AI για τα έργα σου.

## ⚡ Τι μπορείς να κάνεις στα επόμενα 5 λεπτά

**Γρήγορη διαδρομή εκκίνησης για πολυάσχολους προγραμματιστές**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **Λεπτό 1**: Εγκατάστησε το LangChain: `pip install langchain langchain-openai`
- **Λεπτό 2**: Όρισε `LLM_BASE_URL`, `LLM_API_KEY` και `LLM_MODEL` για τον πάροχο του μοντέλου σου (δες [Σύνδεση με μοντέλο AI](#connecting-to-an-ai-model)) και εισήγαγε τον client ChatOpenAI
- **Λεπτό 3**: Δημιούργησε μια απλή συνομιλία με μηνύματα system και human
- **Λεπτό 4**: Πρόσθεσε ένα βασικό εργαλείο (όπως μια συνάρτηση πρόσθεσης) και δες τις κλήσεις εργαλείων από το AI
- **Λεπτό 5**: Δες τη διαφορά ανάμεσα στις απευθείας κλήσεις API και την αφαίρεση που προσφέρει το πλαίσιο

**Κώδικας γρήγορης δοκιμής**:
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

**Γιατί έχει σημασία**: Σε 5 λεπτά, θα δεις πώς τα πλαίσια AI μετατρέπουν τη σύνθετη ενσωμάτωση AI σε απλές κλήσεις μεθόδων. Αυτή είναι η βάση πάνω στην οποία στηρίζονται οι εφαρμογές AI παραγωγικού επιπέδου.

## Γιατί να επιλέξεις ένα πλαίσιο;

Λοιπόν, είσαι έτοιμος να δημιουργήσεις μια εφαρμογή AI — τέλεια! Αλλά υπάρχει ένα θέμα: έχεις αρκετές διαφορετικές διαδρομές να ακολουθήσεις και καθεμία έχει τα δικά της πλεονεκτήματα και μειονεκτήματα. Είναι κάπως σαν να επιλέγεις ανάμεσα στο περπάτημα, το ποδήλατο ή το αυτοκίνητο για να φτάσεις κάπου — όλες οι επιλογές σε οδηγούν στον προορισμό σου, αλλά η εμπειρία (και η προσπάθεια) θα είναι εντελώς διαφορετικές.

Ας αναλύσουμε τους τρεις βασικούς τρόπους ενσωμάτωσης AI στα έργα σου:

| Προσέγγιση | Πλεονεκτήματα | Ιδανική για | Παράγοντες που πρέπει να ληφθούν υπόψη |
|----------|------------|----------|--------------|
| **Απευθείας αιτήματα HTTP** | Πλήρης έλεγχος, χωρίς εξαρτήσεις | Απλά ερωτήματα, εκμάθηση των βασικών | Πιο εκτενής κώδικας, χειροκίνητος χειρισμός σφαλμάτων |
| **Ενσωμάτωση SDK** | Λιγότερος βοηθητικός κώδικας, βελτιστοποίηση ανά μοντέλο | Εφαρμογές με ένα μοντέλο | Περιορίζεται σε συγκεκριμένους παρόχους |
| **Πλαίσια AI** | Ενιαίο API, ενσωματωμένες αφαιρέσεις | Εφαρμογές με πολλά μοντέλα, σύνθετες ροές εργασιών | Καμπύλη εκμάθησης, πιθανή υπερβολική αφαίρεση |

### Τα πλεονεκτήματα των πλαισίων στην πράξη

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

**Γιατί έχουν σημασία τα πλαίσια:**
- **Ενοποιεί** πολλούς παρόχους AI σε μία διεπαφή
- **Διαχειρίζεται** αυτόματα τη μνήμη συνομιλίας
- **Παρέχει** έτοιμα εργαλεία για συνήθεις εργασίες, όπως ενσωματώσεις και κλήσεις συναρτήσεων
- **Διαχειρίζεται** τον χειρισμό σφαλμάτων και τη λογική επανάληψης
- **Μετατρέπει** σύνθετες ροές εργασιών σε ευανάγνωστες κλήσεις μεθόδων

> 💡 **Χρήσιμη συμβουλή**: Χρησιμοποίησε πλαίσια όταν εναλλάσσεσαι μεταξύ διαφορετικών μοντέλων AI ή δημιουργείς σύνθετες λειτουργίες, όπως πράκτορες, μνήμη ή κλήσεις εργαλείων. Προτίμησε τα απευθείας API όταν μαθαίνεις τα βασικά ή δημιουργείς απλές, εξειδικευμένες εφαρμογές.

**Συμπέρασμα**: Όπως όταν επιλέγεις ανάμεσα στα εξειδικευμένα εργαλεία ενός τεχνίτη και σε ένα πλήρες εργαστήριο, το ζητούμενο είναι να ταιριάξεις το εργαλείο με την εργασία. Τα πλαίσια υπερέχουν σε σύνθετες εφαρμογές με πολλές λειτουργίες, ενώ τα απευθείας API είναι κατάλληλα για απλές περιπτώσεις χρήσης.

## 🗺️ Η μαθησιακή σου διαδρομή προς την εξοικείωση με τα πλαίσια AI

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

**Ο προορισμός της διαδρομής σου**: Μέχρι το τέλος αυτού του μαθήματος, θα έχεις κατακτήσει την ανάπτυξη με πλαίσια AI και θα μπορείς να δημιουργείς εξελιγμένες εφαρμογές AI, έτοιμες για παραγωγική χρήση, που ανταγωνίζονται εμπορικούς βοηθούς AI.

## Εισαγωγή

Σε αυτό το μάθημα, θα μάθουμε να:

- Χρησιμοποιούμε ένα κοινό πλαίσιο AI.
- Αντιμετωπίζουμε συνήθη προβλήματα, όπως συνομιλίες, χρήση εργαλείων, μνήμη και περιεχόμενο.
- Αξιοποιούμε αυτές τις γνώσεις για να δημιουργούμε εφαρμογές AI.

## 🧠 Οικοσύστημα ανάπτυξης πλαισίων AI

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

**Βασική αρχή**: Τα πλαίσια AI αφαιρούν την πολυπλοκότητα και παρέχουν ισχυρές αφαιρέσεις για τη διαχείριση συνομιλιών, την ενσωμάτωση εργαλείων και την επεξεργασία εγγράφων, επιτρέποντας στους προγραμματιστές να δημιουργούν εξελιγμένες εφαρμογές AI με καθαρό, εύκολα συντηρήσιμο κώδικα.

## Το πρώτο σου prompt AI

Ας ξεκινήσουμε με τα βασικά, δημιουργώντας την πρώτη σου εφαρμογή AI που στέλνει μια ερώτηση και λαμβάνει μια απάντηση. Όπως ο Αρχιμήδης που ανακάλυψε την αρχή της άνωσης στο λουτρό του, μερικές φορές οι απλούστερες παρατηρήσεις οδηγούν στις πιο ισχυρές ιδέες — και τα πλαίσια κάνουν αυτές τις ιδέες προσιτές.

### Σύνδεση με μοντέλο AI

Η κλάση του LangChain `ChatOpenAI` λειτουργεί με οποιαδήποτε υπηρεσία υποστηρίζει το OpenAI API, επομένως επιλέγεις πού εκτελείται το μοντέλο σου και ενημερώνεις τον κώδικα ορίζοντας τρεις μεταβλητές περιβάλλοντος:

| Μεταβλητή | Τι περιέχει |
|----------|---------------|
| `LLM_BASE_URL` | Η διεύθυνση της υπηρεσίας μοντέλου |
| `LLM_API_KEY` | Το κλειδί που επιβεβαιώνει ότι έχεις άδεια χρήσης |
| `LLM_MODEL` | Το μοντέλο με το οποίο θα επικοινωνήσεις |

Χρησιμοποίησε Python 3.12 ή νεότερη έκδοση. Αν δεν έχεις συνδρομή ή αρκετό χώρο στον δίσκο για ένα μοντέλο Ollama, ξεκίνα με την [άσκηση τοπικού echo](./solution/README.md#practice-without-a-model). Μπορείς να δοκιμάσεις αιτήματα και ιστορικό συνομιλιών χωρίς GPU ή κλειδί API. Για να δημιουργείς νέες απαντήσεις ή να αφήνεις ένα μοντέλο να επιλέγει εργαλείο, χρησιμοποίησε έναν από τους παρακάτω παρόχους.

> ℹ️ Αυτό το μάθημα παλαιότερα χρησιμοποιούσε το GitHub Models. [Το GitHub απέσυρε το GitHub Models στις 30 Ιουλίου 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) και προτείνει στη θέση του το Microsoft Foundry.

**Επιλογή 1: Microsoft Foundry (cloud).** Χρειάζεσαι συνδρομή Azure και ενδέχεται να χρεωθείς για τη χρήση του μοντέλου, οπότε έλεγξε τις τιμές και τα όρια του μοντέλου που θα αναπτύξεις.

1. Μετάβασε στο [Microsoft Foundry](https://ai.azure.com/) και δημιούργησε (ή άνοιξε) ένα έργο.
2. Άνοιξε τον [κατάλογο μοντέλων](https://ai.azure.com/catalog/models) και ανέπτυξε ένα μοντέλο συνομιλίας, για παράδειγμα `gpt-5-mini`.
3. Στη σελίδα **Επισκόπηση** του έργου, αντίγραψε το **τελικό σημείο** και το **κλειδί API**.
4. Όρισε τις μεταβλητές. Χρησιμοποίησε το όνομα του πόρου σου στη διεύθυνση URL και το όνομα της ανάπτυξής σου ως μοντέλο:

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**Επιλογή 2: Ollama (δωρεάν, εκτελείται στον υπολογιστή σου).** Δεν χρειάζεσαι λογαριασμό ή κλειδί, αλλά η επεξεργασία γίνεται στον υπολογιστή σου, επομένως οι απαντήσεις είναι πιο αργές σε μηχανήματα χωρίς ισχυρή GPU.

1. Εγκατάστησε το [Ollama](https://ollama.com/).
2. Κατέβασε ένα μοντέλο που υποστηρίζει κλήσεις εργαλείων: `ollama pull gemma4:e4b`
3. Όρισε τις μεταβλητές. Το Ollama αγνοεί το κλειδί, αλλά ο client εξακολουθεί να χρειάζεται ένα:

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

Στο Windows PowerShell, χρησιμοποίησε `$env:LLM_MODEL="gemma4:e4b"` (και ούτω καθεξής) αντί για `export`. Στο GitHub Codespaces, μπορείς να τις αποθηκεύσεις ως [μυστικά Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) ώστε να ορίζονται κάθε φορά.

Τώρα που ορίστηκαν οι μεταβλητές, χρειάζεσαι μόνο λίγες γραμμές για να ξεκινήσεις τη συνομιλία:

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

**Ας αναλύσουμε τι συμβαίνει εδώ:**
- **Δημιουργεί** έναν client LangChain χρησιμοποιώντας την κλάση `ChatOpenAI` — αυτή είναι η πύλη σου προς το AI!
- **Ρυθμίζει** τη σύνδεση με τον πάροχο του μοντέλου σου, χρησιμοποιώντας το κλειδί API που διαβάζεται από μια μεταβλητή περιβάλλοντος, ώστε να μην εμφανίζεται ποτέ στον κώδικά σου
- **Καθορίζει** ποιο μοντέλο AI θα χρησιμοποιηθεί (`LLM_MODEL`, όπως το `gpt-5-mini`) — σκέψου το σαν να επιλέγεις τον βοηθό AI σου
- **Στέλνει** την ερώτησή σου χρησιμοποιώντας τη μέθοδο `invoke()` — εδώ συμβαίνει η μαγεία
- **Εξάγει** και εμφανίζει την απάντηση — και ιδού, συνομιλείς με το AI!

> 🔧 **Σημείωση ρύθμισης**: Αν δεις `KeyError: 'LLM_API_KEY'` (ή κάποιο άλλο `LLM_` όνομα), αυτή η μεταβλητή δεν έχει οριστεί στο τερματικό που χρησιμοποιείς. Όρισέ την ξανά όπως περιγράφεται στην ενότητα [Σύνδεση με μοντέλο AI](#connecting-to-an-ai-model).

**Αναμενόμενο αποτέλεσμα:**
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

## Δημιουργία AI συνομιλίας

Το πρώτο παράδειγμα δείχνει τα βασικά, αλλά πρόκειται μόνο για μία ανταλλαγή — κάνεις μια ερώτηση, λαμβάνεις μια απάντηση και μέχρι εκεί. Στις πραγματικές εφαρμογές, θέλεις το AI να θυμάται τι συζητούσατε, όπως ο Watson και ο Holmes που ανέπτυσσαν τις ερευνητικές συνομιλίες τους με την πάροδο του χρόνου.

Εδώ είναι που το LangChain γίνεται ιδιαίτερα χρήσιμο. Παρέχει διαφορετικούς τύπους μηνυμάτων που βοηθούν στη δομή των συνομιλιών και σου επιτρέπουν να δώσεις προσωπικότητα στο AI σου. Θα δημιουργήσεις εμπειρίες συνομιλίας που διατηρούν το περιεχόμενο και τον χαρακτήρα.

### Κατανόηση των τύπων μηνυμάτων

Σκέψου αυτούς τους τύπους μηνυμάτων σαν διαφορετικά «καπέλα» που φορούν οι συμμετέχοντες σε μια συνομιλία. Το LangChain χρησιμοποιεί διαφορετικές κλάσεις μηνυμάτων για να παρακολουθεί ποιος λέει τι:

| Τύπος μηνύματος | Σκοπός | Παράδειγμα χρήσης |
|--------------|---------|------------------|
| `SystemMessage` | Καθορίζει την προσωπικότητα και τη συμπεριφορά του AI | «Είσαι ένας χρήσιμος βοηθός προγραμματισμού» |
| `HumanMessage` | Αντιπροσωπεύει την είσοδο του χρήστη | «Εξήγησε πώς λειτουργούν οι συναρτήσεις» |
| `AIMessage` | Αποθηκεύει τις απαντήσεις του AI | Προηγούμενες απαντήσεις του AI στη συνομιλία |

### Δημιουργία της πρώτης σου συνομιλίας

Ας δημιουργήσουμε μια συνομιλία όπου το AI μας αναλαμβάνει έναν συγκεκριμένο ρόλο. Θα το κάνουμε να ενσαρκώσει τον πλοίαρχο Πικάρντ — έναν χαρακτήρα γνωστό για τη διπλωματική σοφία και τις ηγετικές του ικανότητες:

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**Ανάλυση της ρύθμισης αυτής της συνομιλίας:**
- **Καθορίζει** τον ρόλο και την προσωπικότητα του AI μέσω του `SystemMessage`
- **Παρέχει** το αρχικό ερώτημα του χρήστη μέσω του `HumanMessage`
- **Δημιουργεί** μια βάση για συνομιλία πολλών γύρων

Ο πλήρης κώδικας αυτού του παραδείγματος είναι ο εξής:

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

Θα πρέπει να δεις ένα αποτέλεσμα παρόμοιο με:

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

Για να διατηρήσεις τη συνέχεια της συνομιλίας (αντί να επαναφέρεις το περιεχόμενο κάθε φορά), πρέπει να προσθέτεις συνεχώς τις απαντήσεις στη λίστα μηνυμάτων σου. Όπως οι προφορικές παραδόσεις που διατήρησαν ιστορίες ανάμεσα σε γενιές, αυτή η προσέγγιση χτίζει μνήμη που διαρκεί:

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

Ωραίο, έτσι; Αυτό που συμβαίνει είναι ότι καλούμε το LLM δύο φορές — πρώτα μόνο με τα δύο αρχικά μηνύματα και μετά ξανά με ολόκληρο το ιστορικό της συνομιλίας. Είναι σαν το AI να παρακολουθεί πραγματικά τη συζήτησή μας!

Όταν εκτελέσεις αυτόν τον κώδικα, θα λάβεις μια δεύτερη απάντηση που θα μοιάζει κάπως έτσι:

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

Θα το εκλάβω ως ίσως ;)

## Ροή απαντήσεων

Έχεις παρατηρήσει ποτέ πώς το ChatGPT φαίνεται να «πληκτρολογεί» τις απαντήσεις του σε πραγματικό χρόνο; Αυτό είναι η ροή απαντήσεων στην πράξη. Όπως όταν παρακολουθείς έναν επιδέξιο καλλιγράφο να δουλεύει — βλέπεις τους χαρακτήρες να εμφανίζονται πινελιά προς πινελιά αντί να σχηματίζονται όλοι στιγμιαία — η ροή κάνει την αλληλεπίδραση να μοιάζει πιο φυσική και παρέχει άμεση ανατροφοδότηση.

### Υλοποίηση ροής με το LangChain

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

**Γιατί είναι εξαιρετική η ροή:**
- **Εμφανίζει** το περιεχόμενο καθώς δημιουργείται — τέλος στην άβολη αναμονή!
- **Κάνει** τους χρήστες να νιώθουν ότι κάτι συμβαίνει πραγματικά
- **Δίνει την αίσθηση ότι είναι** πιο γρήγορη, ακόμη κι όταν τεχνικά δεν είναι
- **Επιτρέπει στους** χρήστες να αρχίσουν να διαβάζουν ενώ το AI ακόμη «σκέφτεται»

> 💡 **Συμβουλή για την εμπειρία χρήστη**: Η ροή είναι ιδιαίτερα χρήσιμη όταν έχεις μεγαλύτερες απαντήσεις, όπως επεξηγήσεις κώδικα, δημιουργική γραφή ή αναλυτικά σεμινάρια. Οι χρήστες σου θα χαρούν να βλέπουν την πρόοδο αντί να κοιτάζουν μια κενή οθόνη!

### 🎯 Παιδαγωγική παύση: Οφέλη από τις αφαιρέσεις των πλαισίων

**Στάσου και σκέψου**: Μόλις είδες τη δύναμη των αφαιρέσεων των πλαισίων AI. Σύγκρινε όσα έμαθες με τις απευθείας κλήσεις API από προηγούμενα μαθήματα.

**Γρήγορη αυτοαξιολόγηση**:
- Μπορείς να εξηγήσεις πώς το LangChain απλοποιεί τη διαχείριση συνομιλιών σε σύγκριση με τη χειροκίνητη παρακολούθηση μηνυμάτων;
- Ποια είναι η διαφορά μεταξύ των μεθόδων `invoke()` και `stream()` , και πότε θα χρησιμοποιούσες καθεμία;
- Πώς βελτιώνει την οργάνωση του κώδικα το σύστημα τύπων μηνυμάτων του πλαισίου;

**Σύνδεση με τον πραγματικό κόσμο**: Τα μοτίβα αφαίρεσης που έμαθες (τύποι μηνυμάτων, διεπαφές ροής, μνήμη συνομιλιών) χρησιμοποιούνται σε κάθε σημαντική εφαρμογή AI — από τη διεπαφή του ChatGPT έως τη βοήθεια κώδικα του GitHub Copilot. Κατακτάς τα ίδια αρχιτεκτονικά μοτίβα που χρησιμοποιούν επαγγελματικές ομάδες ανάπτυξης AI.

**Ερώτηση-πρόκληση**: Πώς θα σχεδίαζες μια αφαίρεση πλαισίου για τη διαχείριση διαφορετικών παρόχων μοντέλων AI (OpenAI, Anthropic, Google) μέσω μίας ενιαίας διεπαφής; Λάβε υπόψη τα οφέλη και τους συμβιβασμούς.

## Πρότυπα prompt

Τα πρότυπα prompt λειτουργούν όπως οι ρητορικές δομές της κλασικής ρητορικής — σκέψου πώς ο Κικέρων θα προσάρμοζε τον τρόπο εκφώνησης των λόγων του σε διαφορετικά ακροατήρια, διατηρώντας παράλληλα το ίδιο πειστικό πλαίσιο. Σου επιτρέπουν να δημιουργείς επαναχρησιμοποιήσιμα prompt, στα οποία μπορείς να αντικαθιστάς διαφορετικά στοιχεία χωρίς να ξαναγράφεις τα πάντα από την αρχή. Αφού ρυθμίσεις το πρότυπο, συμπληρώνεις απλώς τις μεταβλητές με τις τιμές που χρειάζεσαι.

### Δημιουργία επαναχρησιμοποιήσιμων prompt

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

**Γιατί θα λατρέψεις τα πρότυπα:**
- **Διατηρούν** τα prompt σου συνεπή σε ολόκληρη την εφαρμογή
- **Τέλος στις** περίπλοκες συνενώσεις συμβολοσειρών — μόνο καθαρές, απλές μεταβλητές
- **Το AI σου** συμπεριφέρεται προβλέψιμα, επειδή η δομή παραμένει ίδια
- **Οι ενημερώσεις** γίνονται πανεύκολα — άλλαξε το πρότυπο μία φορά και η αλλαγή εφαρμόζεται παντού

## Δομημένη έξοδος

Σας έχει απογοητεύσει ποτέ η προσπάθεια να αναλύσετε απαντήσεις AI που επιστρέφονται ως μη δομημένο κείμενο; Η δομημένη έξοδος είναι σαν να μαθαίνετε στο AI σας να ακολουθεί τη συστηματική προσέγγιση που χρησιμοποίησε ο Linnaeus για τη βιολογική ταξινόμηση — οργανωμένη, προβλέψιμη και εύχρηστη. Μπορείτε να ζητήσετε JSON, συγκεκριμένες δομές δεδομένων ή οποιαδήποτε μορφή χρειάζεστε.

### Ορισμός σχημάτων εξόδου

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

**Γιατί η δομημένη έξοδος αλλάζει τα δεδομένα:**
- **Τέρμα** οι εικασίες για τη μορφή που θα λάβετε — είναι πάντα συνεπής
- **Συνδέεται** απευθείας με τις βάσεις δεδομένων και τα API σας, χωρίς επιπλέον εργασία
- **Εντοπίζει** περίεργες απαντήσεις AI προτού χαλάσουν την εφαρμογή σας
- **Κάνει** τον κώδικά σας πιο καθαρό, επειδή γνωρίζετε ακριβώς με τι εργάζεστε

## Κλήση εργαλείων

Τώρα φτάνουμε σε ένα από τα ισχυρότερα χαρακτηριστικά: τα εργαλεία. Έτσι δίνετε στο AI σας πρακτικές δυνατότητες πέρα από τη συνομιλία. Όπως οι μεσαιωνικές συντεχνίες ανέπτυξαν εξειδικευμένα εργαλεία για συγκεκριμένες τέχνες, μπορείτε να εξοπλίσετε το AI σας με στοχευμένα μέσα. Περιγράφετε ποια εργαλεία είναι διαθέσιμα και, όταν κάποιος ζητήσει κάτι σχετικό, το AI σας μπορεί να αναλάβει δράση. 

### Χρήση Python

Ας προσθέσουμε μερικά εργαλεία ως εξής:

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

Τι συμβαίνει λοιπόν εδώ; Δημιουργούμε ένα προσχέδιο για ένα εργαλείο που ονομάζεται `add`. Με την κληρονόμηση από το `TypedDict` και τη χρήση αυτών των ειδικών `Annotated` τύπων για τα `a` και τα `b`, δίνουμε στο LLM μια σαφή εικόνα για το τι κάνει αυτό το εργαλείο και τι χρειάζεται. Το `functions` λεξικό είναι σαν την εργαλειοθήκη μας — λέει στον κώδικά μας ακριβώς τι να κάνει όταν το AI αποφασίσει να χρησιμοποιήσει ένα συγκεκριμένο εργαλείο.

Ας δούμε στη συνέχεια πώς καλούμε το LLM με αυτό το εργαλείο:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

Εδώ καλούμε το `bind_tools` με τον πίνακα `tools` μας και έτσι το LLM `llm_with_tools` γνωρίζει πλέον αυτό το εργαλείο.

Για να χρησιμοποιήσουμε αυτό το νέο LLM, μπορούμε να γράψουμε τον ακόλουθο κώδικα:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Τώρα που καλούμε το `invoke` σε αυτό το νέο LLM, το οποίο διαθέτει εργαλεία, ίσως βρούμε συμπληρωμένη την ιδιότητα `tool_calls` . Αν ισχύει αυτό, κάθε αναγνωρισμένο εργαλείο έχει ένα `name` και μια `args` ιδιότητα που προσδιορίζει ποιο εργαλείο πρέπει να κληθεί και με ποια ορίσματα. Ο πλήρης κώδικας είναι ο εξής:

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

Αν εκτελέσετε αυτόν τον κώδικα, θα πρέπει να δείτε έξοδο παρόμοια με την εξής:

```text
TOOL CALL:  15
CONTENT: 
```

Το AI εξέτασε το «What is 3 + 12» και αναγνώρισε ότι πρόκειται για εργασία για το εργαλείο `add` . Όπως ένας έμπειρος βιβλιοθηκάριος γνωρίζει ποιο βιβλίο αναφοράς να συμβουλευτεί ανάλογα με το είδος της ερώτησης, έτσι και αυτό κατέληξε στην απόφαση βάσει του ονόματος, της περιγραφής και των προδιαγραφών πεδίων του εργαλείου. Το αποτέλεσμα 15 προκύπτει από την εκτέλεση του εργαλείου στο `functions` λεξικό μας:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### Ένα πιο ενδιαφέρον εργαλείο που καλεί ένα web API

Η πρόσθεση αριθμών δείχνει την ιδέα, αλλά τα πραγματικά εργαλεία συνήθως εκτελούν πιο σύνθετες λειτουργίες, όπως την κλήση web API. Ας επεκτείνουμε το παράδειγμά μας ώστε το AI να ανακτά περιεχόμενο από το διαδίκτυο — όπως οι τηλεγραφητές συνέδεαν κάποτε απομακρυσμένες τοποθεσίες:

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

Αν εκτελέσετε τώρα αυτόν τον κώδικα, θα λάβετε μια απάντηση περίπου όπως η εξής:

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

Ορίστε ολόκληρος ο κώδικας:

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

## Ενσωματώματα και επεξεργασία εγγράφων

Τα ενσωματώματα αποτελούν μία από τις πιο κομψές λύσεις στη σύγχρονη AI. Φανταστείτε να μπορούσατε να μετατρέψετε οποιοδήποτε κείμενο σε αριθμητικές συντεταγμένες που αποτυπώνουν το νόημά του. Αυτό ακριβώς κάνουν τα ενσωματώματα — μετασχηματίζουν το κείμενο σε σημεία πολυδιάστατου χώρου, όπου παρόμοιες έννοιες συγκεντρώνονται μαζί. Είναι σαν να έχουμε ένα σύστημα συντεταγμένων για ιδέες, που θυμίζει τον τρόπο με τον οποίο ο Mendeleev οργάνωσε τον περιοδικό πίνακα βάσει των ατομικών ιδιοτήτων.

### Δημιουργία και χρήση ενσωματωμάτων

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

### Φορτωτές εγγράφων για διάφορες μορφές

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

**Τι μπορείτε να κάνετε με τα ενσωματώματα:**
- **Δημιουργήστε** αναζήτηση που καταλαβαίνει πραγματικά τι εννοείτε και όχι απλή αντιστοίχιση λέξεων-κλειδιών
- **Δημιουργήστε** AI που μπορεί να απαντά σε ερωτήσεις σχετικά με τα έγγραφά σας
- **Φτιάξτε** συστήματα συστάσεων που προτείνουν περιεχόμενο με πραγματική συνάφεια
- **Οργανώστε αυτόματα** και κατηγοριοποιήστε το περιεχόμενό σας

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

## Δημιουργία μιας ολοκληρωμένης εφαρμογής AI

Τώρα θα ενσωματώσουμε όλα όσα μάθατε σε μια ολοκληρωμένη εφαρμογή — έναν βοηθό προγραμματισμού που μπορεί να απαντά σε ερωτήσεις, να χρησιμοποιεί εργαλεία και να διατηρεί μνήμη συνομιλίας. Όπως το τυπογραφείο συνδύασε υπάρχουσες τεχνολογίες (κινητά στοιχεία, μελάνι, χαρτί και πίεση) σε κάτι μεταμορφωτικό, θα συνδυάσουμε τα στοιχεία AI μας σε κάτι πρακτικό και χρήσιμο.

### Παράδειγμα ολοκληρωμένης εφαρμογής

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

**Αρχιτεκτονική εφαρμογής:**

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

**Βασικά χαρακτηριστικά που υλοποιήσαμε:**
- **Θυμάται** ολόκληρη τη συνομιλία σας για συνεχή διατήρηση του πλαισίου
- **Εκτελεί ενέργειες** μέσω κλήσης εργαλείων και όχι μόνο μέσω συνομιλίας
- **Ακολουθεί** προβλέψιμα μοτίβα αλληλεπίδρασης
- **Διαχειρίζεται** αυτόματα τον χειρισμό σφαλμάτων και σύνθετες ροές εργασιών

### 🎯 Παιδαγωγική ανασκόπηση: Αρχιτεκτονική AI παραγωγικού επιπέδου

**Κατανόηση αρχιτεκτονικής**: Δημιουργήσατε μια ολοκληρωμένη εφαρμογή AI που συνδυάζει διαχείριση συνομιλιών, κλήση εργαλείων και δομημένες ροές εργασιών. Αυτό αποτελεί ανάπτυξη εφαρμογών AI παραγωγικού επιπέδου.

**Βασικές έννοιες που κατακτήσατε**:
- **Αρχιτεκτονική βασισμένη σε κλάσεις**: Οργανωμένη και συντηρήσιμη δομή εφαρμογής AI
- **Ενσωμάτωση εργαλείων**: Προσαρμοσμένη λειτουργικότητα πέρα από τη συνομιλία
- **Διαχείριση μνήμης**: Μόνιμο πλαίσιο συνομιλίας
- **Χειρισμός σφαλμάτων**: Αξιόπιστη συμπεριφορά εφαρμογής

**Σύνδεση με τον κλάδο**: Τα αρχιτεκτονικά μοτίβα που υλοποιήσατε (κλάσεις συνομιλίας, συστήματα εργαλείων, διαχείριση μνήμης) είναι τα ίδια μοτίβα που χρησιμοποιούνται σε εταιρικές εφαρμογές AI, όπως ο βοηθός AI του Slack, το GitHub Copilot και το Microsoft Copilot. Δημιουργείτε λύσεις με επαγγελματική αρχιτεκτονική προσέγγιση.

**Ερώτηση προβληματισμού**: Πώς θα επεκτείνατε αυτή την εφαρμογή ώστε να εξυπηρετεί πολλούς χρήστες, να υποστηρίζει μόνιμη αποθήκευση ή να ενσωματώνεται με εξωτερικές βάσεις δεδομένων; Εξετάστε τις προκλήσεις κλιμάκωσης και διαχείρισης κατάστασης.

## Εργασία: Δημιουργήστε τον δικό σας βοηθό μελέτης με AI

**Στόχος**: Δημιουργήστε μια εφαρμογή AI που βοηθά τους μαθητές να μαθαίνουν έννοιες προγραμματισμού παρέχοντας επεξηγήσεις, παραδείγματα κώδικα και διαδραστικά κουίζ.

### Απαιτήσεις

**Βασικές λειτουργίες (Απαιτούμενα):**
1. **Διεπαφή συνομιλίας**: Υλοποιήστε ένα σύστημα συνομιλίας που διατηρεί το πλαίσιο σε πολλές ερωτήσεις
2. **Εκπαιδευτικά εργαλεία**: Δημιουργήστε τουλάχιστον δύο εργαλεία που βοηθούν στη μάθηση:
   - Εργαλείο επεξήγησης κώδικα
   - Δημιουργός κουίζ εννοιών
3. **Εξατομικευμένη μάθηση**: Χρησιμοποιήστε μηνύματα συστήματος για να προσαρμόζετε τις απαντήσεις σε διαφορετικά επίπεδα δεξιοτήτων
4. **Μορφοποίηση απαντήσεων**: Υλοποιήστε δομημένη έξοδο για τις ερωτήσεις του κουίζ

### Βήματα υλοποίησης

**Βήμα 1: Ρυθμίστε το περιβάλλον σας**
```bash
pip install langchain langchain-openai
```

Στη συνέχεια, ορίστε τα `LLM_BASE_URL`, `LLM_API_KEY` και τα `LLM_MODEL` όπως περιγράφεται στην ενότητα [Σύνδεση με μοντέλο AI](#connecting-to-an-ai-model).

**Βήμα 2: Βασική λειτουργία συνομιλίας**
- Δημιουργήστε μια κλάση `StudyAssistant` class
- Υλοποιήστε μνήμη συνομιλίας
- Προσθέστε ρύθμιση προσωπικότητας για εκπαιδευτική υποστήριξη

**Βήμα 3: Προσθέστε εκπαιδευτικά εργαλεία**
- **Επεξηγητής κώδικα**: Αναλύει τον κώδικα σε κατανοητά μέρη
- **Δημιουργός κουίζ**: Δημιουργεί ερωτήσεις σχετικά με έννοιες προγραμματισμού
- **Παρακολούθηση προόδου**: Καταγράφει τα θέματα που έχουν καλυφθεί

**Βήμα 4: Βελτιωμένα χαρακτηριστικά (Προαιρετικά)**
- Υλοποιήστε ροή αποκρίσεων για καλύτερη εμπειρία χρήστη
- Προσθέστε φόρτωση εγγράφων για να ενσωματώσετε το υλικό των μαθημάτων
- Δημιουργήστε ενσωματώματα για ανάκτηση περιεχομένου βάσει ομοιότητας

### Κριτήρια αξιολόγησης

| Χαρακτηριστικό | Εξαιρετικό (4) | Καλό (3) | Ικανοποιητικό (2) | Χρειάζεται βελτίωση (1) |
|---------|---------------|----------|------------------|----------------|
| **Ροή συνομιλίας** | Φυσικές απαντήσεις με επίγνωση του πλαισίου | Καλή διατήρηση πλαισίου | Βασική συνομιλία | Δεν διατηρείται μνήμη μεταξύ των ανταλλαγών |
| **Ενσωμάτωση εργαλείων** | Πολλά χρήσιμα εργαλεία που λειτουργούν απρόσκοπτα | Υλοποίηση 2+ εργαλείων σωστά | 1-2 βασικά εργαλεία | Τα εργαλεία δεν λειτουργούν |
| **Ποιότητα κώδικα** | Καθαρός, καλά τεκμηριωμένος κώδικας με χειρισμό σφαλμάτων | Καλή δομή, κάποια τεκμηρίωση | Λειτουργεί η βασική λειτουργικότητα | Κακή δομή, χωρίς χειρισμό σφαλμάτων |
| **Εκπαιδευτική αξία** | Πραγματικά χρήσιμο για τη μάθηση, με προσαρμοστικότητα | Καλή μαθησιακή υποστήριξη | Βασικές επεξηγήσεις | Περιορισμένη εκπαιδευτική αξία |

### Δομή ενδεικτικού κώδικα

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

**Προαιρετικές προκλήσεις:**
- Προσθέστε φωνητική εισαγωγή/και έξοδο φωνής
- Υλοποιήστε διεπαφή ιστού με Streamlit ή Flask
- Δημιουργήστε βάση γνώσεων από το υλικό των μαθημάτων χρησιμοποιώντας ενσωματώματα
- Προσθέστε παρακολούθηση προόδου και εξατομικευμένες μαθησιακές διαδρομές

## 📈 Χρονοδιάγραμμα κατάκτησης της ανάπτυξης πλαισίων AI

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

**🎓 Ορόσημο αποφοίτησης**: Κατακτήσατε με επιτυχία την ανάπτυξη πλαισίων AI χρησιμοποιώντας τα ίδια εργαλεία και μοτίβα που υποστηρίζουν τις σύγχρονες εφαρμογές AI. Αυτές οι δεξιότητες βρίσκονται στην αιχμή της ανάπτυξης εφαρμογών AI και σας προετοιμάζουν να δημιουργήσετε ευφυή συστήματα εταιρικού επιπέδου.

**🔄 Δυνατότητες επόμενου επιπέδου**:
- Έτοιμοι να εξερευνήσετε προηγμένες αρχιτεκτονικές AI (πράκτορες, συστήματα πολλαπλών πρακτόρων)
- Προετοιμασμένοι να δημιουργήσετε συστήματα RAG με διανυσματικές βάσεις δεδομένων
- Εφοδιασμένοι για τη δημιουργία πολυτροπικών εφαρμογών AI
- Έχετε θέσει τις βάσεις για την κλιμάκωση και τη βελτιστοποίηση εφαρμογών AI

## Σύνοψη

🎉 Κατακτήσατε πλέον τα βασικά της ανάπτυξης πλαισίων AI και μάθατε πώς να δημιουργείτε εξελιγμένες εφαρμογές AI χρησιμοποιώντας το LangChain. Όπως όταν ολοκληρώνει κανείς μια ολοκληρωμένη μαθητεία, αποκτήσατε ένα σημαντικό σύνολο δεξιοτήτων. Ας ανασκοπήσουμε όσα πετύχατε.

### Τι μάθατε

**Βασικές έννοιες πλαισίων:**
- **Πλεονεκτήματα πλαισίων**: Κατανόηση του πότε να επιλέγετε πλαίσια αντί για απευθείας κλήσεις API
- **Βασικά στοιχεία LangChain**: Ρύθμιση και διαμόρφωση συνδέσεων με μοντέλα AI
- **Τύποι μηνυμάτων**: Χρήση των `SystemMessage`, `HumanMessage`, και των `AIMessage` για δομημένες συνομιλίες

**Προηγμένες λειτουργίες:**
- **Κλήση εργαλείων**: Δημιουργία και ενσωμάτωση προσαρμοσμένων εργαλείων για ενισχυμένες δυνατότητες AI
- **Μνήμη συνομιλίας**: Διατήρηση του πλαισίου σε πολλαπλές εναλλαγές συνομιλίας
- **Αποκρίσεις σε ροή**: Υλοποίηση παράδοσης αποκρίσεων σε πραγματικό χρόνο
- **Πρότυπα προτροπών**: Δημιουργία επαναχρησιμοποιήσιμων, δυναμικών προτροπών
- **Δομημένη έξοδος**: Διασφάλιση συνεπών και αναλύσιμων απαντήσεων AI
- **Ενσωματώματα**: Δημιουργία δυνατοτήτων σημασιολογικής αναζήτησης και επεξεργασίας εγγράφων

**Πρακτικές εφαρμογές:**
- **Δημιουργία ολοκληρωμένων εφαρμογών**: Συνδυασμός πολλών λειτουργιών σε εφαρμογές έτοιμες για παραγωγή
- **Χειρισμός σφαλμάτων**: Υλοποίηση αξιόπιστης διαχείρισης και επικύρωσης σφαλμάτων
- **Ενσωμάτωση εργαλείων**: Δημιουργία προσαρμοσμένων εργαλείων που επεκτείνουν τις δυνατότητες AI

### Βασικά συμπεράσματα

> 🎯 **Να θυμάστε**: Τα πλαίσια AI όπως το LangChain είναι ουσιαστικά οι καλύτεροι φίλοι σας: κρύβουν την πολυπλοκότητα και προσφέρουν πολλές δυνατότητες. Είναι ιδανικά όταν χρειάζεστε μνήμη συνομιλίας, κλήση εργαλείων ή θέλετε να δουλεύετε με πολλά μοντέλα AI χωρίς να χάνετε την ψυχραιμία σας.

**Πλαίσιο λήψης αποφάσεων για την ενσωμάτωση AI:**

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

### Ποιο είναι το επόμενο βήμα;

**Ξεκινήστε να δημιουργείτε τώρα:**
- Πάρτε αυτές τις έννοιες και φτιάξτε κάτι που σας ενθουσιάζει!
- Πειραματιστείτε με διαφορετικά μοντέλα AI μέσω του LangChain — είναι σαν να έχετε μια παιδική χαρά με μοντέλα AI
- Δημιουργήστε εργαλεία που λύνουν πραγματικά προβλήματα που αντιμετωπίζετε στη δουλειά ή στα έργα σας

**Έτοιμοι για το επόμενο επίπεδο?**
- **Πράκτορες AI**: Δημιουργήστε συστήματα AI που μπορούν πραγματικά να σχεδιάζουν και να εκτελούν σύνθετες εργασίες αυτόνομα
- **RAG (Επαυξημένη παραγωγή μέσω ανάκτησης)**: Συνδυάστε το AI με τις δικές σας βάσεις γνώσεων για εξαιρετικά ισχυρές εφαρμογές
- **Πολυτροπικό AI**: Εργαστείτε ταυτόχρονα με κείμενο, εικόνες και ήχο — οι δυνατότητες είναι ατελείωτες!
- **Ανάπτυξη σε παραγωγή**: Μάθετε πώς να κλιμακώνετε τις εφαρμογές AI και να τις παρακολουθείτε στον πραγματικό κόσμο

**Γίνετε μέλος της κοινότητας:**
- Η κοινότητα του LangChain είναι εξαιρετική για να ενημερώνεστε και να μαθαίνετε βέλτιστες πρακτικές
- Ο κατάλογος μοντέλων του Microsoft Foundry σάς δίνει πρόσβαση σε προηγμένα μοντέλα AI, ενώ το Ollama σάς επιτρέπει να πειραματίζεστε τοπικά δωρεάν
- Συνεχίστε να εξασκείστε με διαφορετικές περιπτώσεις χρήσης — κάθε έργο θα σας διδάσκει κάτι καινούργιο

Τώρα έχετε τις γνώσεις για να δημιουργείτε έξυπνες εφαρμογές συνομιλίας που βοηθούν τους ανθρώπους να λύνουν πραγματικά προβλήματα. Όπως οι τεχνίτες της Αναγέννησης συνδύαζαν το καλλιτεχνικό όραμα με την τεχνική δεξιότητα, έτσι κι εσείς μπορείτε πλέον να συνδυάσετε τις δυνατότητες του AI με πρακτικές εφαρμογές. Το ερώτημα είναι: τι θα δημιουργήσετε; 🚀

## Πρόκληση GitHub Copilot Agent 🚀

Χρησιμοποιήστε τη λειτουργία Agent για να ολοκληρώσετε την ακόλουθη πρόκληση:

**Περιγραφή:** Δημιουργήστε έναν προηγμένο βοηθό ανασκόπησης κώδικα με AI, ο οποίος συνδυάζει πολλές λειτουργίες του LangChain, όπως κλήση εργαλείων, δομημένη έξοδο και μνήμη συνομιλίας, ώστε να παρέχει ολοκληρωμένη ανατροφοδότηση για υποβολές κώδικα.

**Προτροπή:** Δημιουργήστε μια κλάση CodeReviewAssistant που υλοποιεί:
1. Ένα εργαλείο για την ανάλυση της πολυπλοκότητας του κώδικα και την πρόταση βελτιώσεων
2. Ένα εργαλείο για τον έλεγχο του κώδικα με βάση τις βέλτιστες πρακτικές
3. Δομημένη έξοδο με χρήση μοντέλων Pydantic για συνεπή μορφή ανασκόπησης
4. Μνήμη συνομιλίας για την παρακολούθηση των συνεδριών ανασκόπησης
5. Μια κύρια διεπαφή συνομιλίας που μπορεί να δέχεται υποβολές κώδικα και να παρέχει λεπτομερή, εφαρμόσιμη ανατροφοδότηση

Ο βοηθός θα πρέπει να μπορεί να ανασκοπεί κώδικα σε πολλές γλώσσες προγραμματισμού, να διατηρεί το πλαίσιο μεταξύ πολλαπλών υποβολών κώδικα σε μία συνεδρία και να παρέχει τόσο συνοπτικές βαθμολογίες όσο και λεπτομερείς προτάσεις βελτίωσης.

Μάθετε περισσότερα για τη [λειτουργία Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) εδώ.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->