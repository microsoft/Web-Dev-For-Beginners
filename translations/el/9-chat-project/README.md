# Δημιουργία βοηθού συνομιλίας με AI

Θυμάστε στο Star Trek που το πλήρωμα συνομιλούσε ανέμελα με τον υπολογιστή του σκάφους, κάνοντάς του σύνθετες ερωτήσεις και λαμβάνοντας προσεγμένες απαντήσεις; Αυτό που τη δεκαετία του 1960 έμοιαζε καθαρή επιστημονική φαντασία είναι πλέον κάτι που μπορείτε να δημιουργήσετε με τεχνολογίες ιστού που ήδη γνωρίζετε.

Σε αυτό το μάθημα, θα δημιουργήσουμε έναν βοηθό συνομιλίας AI χρησιμοποιώντας HTML, CSS, JavaScript και κάποια διασύνδεση με το backend. Θα ανακαλύψετε πώς οι ίδιες δεξιότητες που μαθαίνετε μπορούν να συνδεθούν με ισχυρές υπηρεσίες AI, οι οποίες κατανοούν το πλαίσιο και παράγουν ουσιαστικές απαντήσεις.

Φανταστείτε την AI σαν πρόσβαση σε μια τεράστια βιβλιοθήκη, η οποία όχι μόνο βρίσκει πληροφορίες, αλλά μπορεί και να τις συνθέτει σε συνεκτικές απαντήσεις προσαρμοσμένες στις συγκεκριμένες ερωτήσεις σας. Αντί να ψάχνετε χιλιάδες σελίδες, λαμβάνετε άμεσες απαντήσεις που λαμβάνουν υπόψη το πλαίσιο.

Η διασύνδεση γίνεται μέσω οικείων τεχνολογιών ιστού που συνεργάζονται. Η HTML δημιουργεί τη διεπαφή συνομιλίας, το CSS αναλαμβάνει τον οπτικό σχεδιασμό, η JavaScript διαχειρίζεται τις αλληλεπιδράσεις με τον χρήστη και ένα backend API συνδέει τα πάντα με υπηρεσίες AI. Είναι σαν να συνεργάζονται τα διαφορετικά τμήματα μιας ορχήστρας για να δημιουργήσουν μια συμφωνία.

Ουσιαστικά, χτίζουμε μια γέφυρα ανάμεσα στη φυσική ανθρώπινη επικοινωνία και την επεξεργασία από μηχανές. Θα μάθετε τόσο την τεχνική υλοποίηση της διασύνδεσης με υπηρεσίες AI όσο και τα μοτίβα σχεδιασμού που κάνουν τις αλληλεπιδράσεις να μοιάζουν διαισθητικές.

Στο τέλος αυτού του μαθήματος, η διασύνδεση με AI θα μοιάζει λιγότερο με μια μυστηριώδη διαδικασία και περισσότερο με ένα ακόμη API με το οποίο μπορείτε να εργαστείτε. Θα κατανοήσετε τα θεμελιώδη μοτίβα που τροφοδοτούν εφαρμογές όπως το ChatGPT και το Claude, χρησιμοποιώντας τις ίδιες αρχές ανάπτυξης ιστού που μαθαίνετε.

## ⚡ Τι μπορείτε να κάνετε στα επόμενα 5 λεπτά

**Γρήγορη διαδρομή εκκίνησης για πολυάσχολους προγραμματιστές**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **1ο λεπτό**: Επιλέξτε έναν πάροχο μοντέλου: αναπτύξτε ένα μοντέλο στο [Microsoft Foundry](https://ai.azure.com/) ή εγκαταστήστε το [Ollama](https://ollama.com/) (δείτε την ενότητα [Επιλογή παρόχου μοντέλου AI](#choosing-an-ai-model-provider))
- **2ο λεπτό**: Ορίστε τις μεταβλητές περιβάλλοντος `LLM_BASE_URL`, `LLM_API_KEY` και `LLM_MODEL` για αυτόν τον πάροχο (`export LLM_MODEL="gpt-5-mini"` σε macOS/Linux, `$env:LLM_MODEL="gpt-5-mini"` στο PowerShell)
- **3ο λεπτό**: Αποθηκεύστε τον παρακάτω κώδικα ως `test.py`
- **4ο λεπτό**: Εκτελέστε το: `python test.py`
- **5ο λεπτό**: Δείτε την πρώτη απάντηση AI να δημιουργείται από τον δικό σας κώδικα

**Κώδικας γρήγορης δοκιμής**:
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

**Γιατί έχει σημασία**: Σε 5 λεπτά, θα βιώσετε τη μαγεία της προγραμματιστικής αλληλεπίδρασης με AI. Αυτό αποτελεί το θεμελιώδες δομικό στοιχείο που τροφοδοτεί κάθε εφαρμογή AI που χρησιμοποιείτε.

Έτσι θα φαίνεται το ολοκληρωμένο έργο σας:

![Διεπαφή εφαρμογής συνομιλίας που δείχνει συνομιλία ανάμεσα στον χρήστη και τον βοηθό AI](../../../translated_images/el/screenshot.0a1ee0d123df681b.webp)

## 🗺️ Η μαθησιακή σας διαδρομή στην ανάπτυξη εφαρμογών AI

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

**Ο προορισμός της διαδρομής σας**: Στο τέλος αυτού του μαθήματος, θα έχετε δημιουργήσει μια ολοκληρωμένη εφαρμογή με AI, χρησιμοποιώντας τις ίδιες τεχνολογίες και τα ίδια μοτίβα που τροφοδοτούν σύγχρονους βοηθούς AI όπως το ChatGPT, το Claude και το Google Bard.

## Κατανοώντας την AI: από το μυστήριο στην εξοικείωση

Πριν βουτήξουμε στον κώδικα, ας κατανοήσουμε με τι θα ασχοληθούμε. Αν έχετε χρησιμοποιήσει APIs, γνωρίζετε το βασικό μοτίβο: στέλνετε ένα αίτημα και λαμβάνετε μια απάντηση. 

Τα AI APIs ακολουθούν παρόμοια δομή, αλλά αντί να ανακτούν προαποθηκευμένα δεδομένα από μια βάση δεδομένων, δημιουργούν νέες απαντήσεις με βάση μοτίβα που έχουν μάθει από τεράστιες ποσότητες κειμένου. Σκεφτείτε τη διαφορά ανάμεσα σε έναν κατάλογο βιβλιοθήκης και σε έναν καταρτισμένο βιβλιοθηκάριο που μπορεί να συνθέσει πληροφορίες από πολλές πηγές.

### Τι είναι πραγματικά η «παραγωγική AI»;

Σκεφτείτε πώς η Στήλη της Ροζέτας επέτρεψε στους μελετητές να κατανοήσουν τα αιγυπτιακά ιερογλυφικά, εντοπίζοντας μοτίβα ανάμεσα σε γνωστές και άγνωστες γλώσσες. Τα μοντέλα AI λειτουργούν με παρόμοιο τρόπο: εντοπίζουν μοτίβα σε τεράστιες ποσότητες κειμένου για να κατανοήσουν πώς λειτουργεί η γλώσσα και στη συνέχεια χρησιμοποιούν αυτά τα μοτίβα για να δημιουργήσουν κατάλληλες απαντήσεις σε νέες ερωτήσεις.

**Ας το αναλύσω με μια απλή σύγκριση:**
- **Παραδοσιακή βάση δεδομένων**: Σαν να ζητάτε το πιστοποιητικό γέννησής σας — κάθε φορά παίρνετε ακριβώς το ίδιο έγγραφο
- **Μηχανή αναζήτησης**: Σαν να ζητάτε από έναν βιβλιοθηκάριο να βρει βιβλία για γάτες — σας δείχνει τι είναι διαθέσιμο
- **Παραγωγική AI**: Σαν να ρωτάτε έναν ενημερωμένο φίλο για τις γάτες — σας λέει ενδιαφέροντα πράγματα με δικά του λόγια, προσαρμοσμένα σε όσα θέλετε να μάθετε

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### Πώς μαθαίνουν τα μοντέλα AI (Η απλή εκδοχή)

Τα μοντέλα AI μαθαίνουν μέσω της έκθεσης σε τεράστια σύνολα δεδομένων που περιέχουν κείμενα από βιβλία, άρθρα και συνομιλίες. Μέσα από αυτή τη διαδικασία, εντοπίζουν μοτίβα στα εξής:
- Πώς δομούνται οι σκέψεις στη γραπτή επικοινωνία
- Ποιες λέξεις εμφανίζονται συχνά μαζί
- Πώς εξελίσσονται συνήθως οι συνομιλίες
- Διαφορές στο πλαίσιο ανάμεσα στην επίσημη και την ανεπίσημη επικοινωνία

**Είναι παρόμοιο με τον τρόπο που οι αρχαιολόγοι αποκρυπτογραφούν αρχαίες γλώσσες**: αναλύουν χιλιάδες παραδείγματα για να κατανοήσουν τη γραμματική, το λεξιλόγιο και το πολιτισμικό πλαίσιο, ώσπου τελικά να μπορούν να ερμηνεύουν νέα κείμενα αξιοποιώντας τα μοτίβα που έμαθαν.

### Επιλογή παρόχου μοντέλου AI

Καλούμε ένα έτοιμο μοντέλο AI για έναν αρκετά πρακτικό λόγο — μας δίνει πρόσβαση σε ισχυρή AI χωρίς να χρειάζεται να στήσουμε τη δική μας υποδομή AI (κάτι που, πιστέψτε με, δεν θέλετε να κάνετε τώρα!). Σκεφτείτε το σαν να χρησιμοποιείτε ένα API καιρού αντί να προσπαθείτε να προβλέψετε μόνοι σας τον καιρό στήνοντας μετεωρολογικούς σταθμούς παντού.

Ουσιαστικά, πρόκειται για «AI ως υπηρεσία». Ο κώδικάς μας χρησιμοποιεί τη βιβλιοθήκη Python OpenAI, η οποία συνεργάζεται με κάθε πάροχο που προσφέρει API συμβατό με το OpenAI. Έτσι, μπορείτε να αλλάξετε πάροχο τροποποιώντας τρεις ρυθμίσεις αντί για τον κώδικά σας.

> ℹ️ Αυτό το μάθημα χρησιμοποιούσε παλαιότερα το GitHub Models. [Το GitHub απέσυρε το GitHub Models στις 30 Ιουλίου 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) και προτείνει πλέον το Microsoft Foundry.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

Αν θέλετε να εξασκηθείτε στην αποστολή μηνυμάτων χωρίς λογαριασμό ή λήψη μοντέλου, χρησιμοποιήστε την [άσκηση τοπικής ηχούς](../10-ai-framework-project/solution/README.md#practice-without-a-model). Επαναλαμβάνει το μήνυμά σας αντί να δημιουργεί απάντηση. Για να λαμβάνετε απαντήσεις που δημιουργούνται από μοντέλο, επιλέξτε έναν από τους εξής παρόχους:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **Πού εκτελείται το μοντέλο** | Στο cloud | Στον δικό σας υπολογιστή |
| **Τι χρειάζεστε** | Μια συνδρομή Azure (Η χρήση του μοντέλου ενδέχεται να χρεώνεται, επομένως ελέγξτε τις τιμές και τα όρια χρήσης) | Έναν υπολογιστή με αρκετό χώρο στον δίσκο και μνήμη για την εκτέλεση ενός μοντέλου |
| **Ιδανικό για** | Γρήγορες απαντήσεις και τα πιο πρόσφατα μοντέλα | Δωρεάν πειραματισμούς εκτός σύνδεσης |

#### Επιλογή 1: Microsoft Foundry

1. Μεταβείτε στο [Microsoft Foundry](https://ai.azure.com/) και δημιουργήστε (ή ανοίξτε) ένα έργο.
2. Ανοίξτε τον [κατάλογο μοντέλων](https://ai.azure.com/catalog/models) και αναπτύξτε ένα μοντέλο συνομιλίας, για παράδειγμα `gpt-5-mini`.
3. Στη σελίδα **Επισκόπηση** του έργου, αντιγράψτε το **endpoint** και το **κλειδί API**.
4. Χρησιμοποιήστε αυτές τις ρυθμίσεις (θα τις βάλετε σε ένα `.env` αρχείο [αργότερα σε αυτό το μάθημα](#setting-up-your-environment-file)). Χρησιμοποιήστε το όνομα του πόρου σας στη διεύθυνση URL και το όνομα της ανάπτυξής σας ως μοντέλο:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### Επιλογή 2: Ollama (δωρεάν, εκτελείται τοπικά)

1. Εγκαταστήστε το [Ollama](https://ollama.com/).
2. Κατεβάστε ένα μοντέλο: `ollama pull gemma4:e4b`
3. Χρησιμοποιήστε αυτές τις ρυθμίσεις. Το Ollama αγνοεί το κλειδί, αλλά η βιβλιοθήκη OpenAI εξακολουθεί να χρειάζεται ένα:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 Οικοσύστημα ανάπτυξης εφαρμογών AI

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

**Βασική αρχή**: Η ανάπτυξη εφαρμογών AI συνδυάζει τις παραδοσιακές δεξιότητες ανάπτυξης ιστού με τη διασύνδεση υπηρεσιών AI, δημιουργώντας έξυπνες εφαρμογές που μοιάζουν φυσικές και ανταποκρίνονται άμεσα στους χρήστες.

**Δοκιμάστε το μοντέλο σας πριν γράψετε κώδικα.** Όποιον πάροχο κι αν επιλέξατε, αξίζει να πειραματιστείτε πρώτα:
- **Δοκιμάστε** τις ιδέες και τις προτροπές σας πριν γράψετε κώδικα
- **Συγκρίνετε** πώς απαντούν διαφορετικά μοντέλα στην ίδια ερώτηση
- **Τροποποιήστε** ρυθμίσεις όπως το επίπεδο δημιουργικότητας και το μήκος της απάντησης, για να δείτε πώς επηρεάζουν το αποτέλεσμα

Στο Microsoft Foundry, ανοίξτε την ανάπτυξή σας στο περιβάλλον δοκιμών της πύλης. Με το Ollama, εκτελέστε `ollama run gemma4:e4b` για να συνομιλήσετε με το μοντέλο στο τερματικό σας.

## Ρύθμιση της διασύνδεσης backend με Python

Τώρα ας υλοποιήσουμε τη διασύνδεση με AI χρησιμοποιώντας Python. Η Python είναι εξαιρετική για εφαρμογές AI χάρη στην απλή σύνταξη και τις ισχυρές βιβλιοθήκες της. Θα ξεκινήσουμε με ένα σύντομο σκριπτ που καλεί το μοντέλο σας και στη συνέχεια θα το αναδιαμορφώσουμε σε μια επαναχρησιμοποιήσιμη, έτοιμη για παραγωγή συνάρτηση.

### Κατανόηση της βασικής υλοποίησης

Ακολουθεί το αρχικό σκριπτ. Μην ανησυχείτε αν στην αρχή φαίνεται μεγάλο — ας το εξετάσουμε βήμα προς βήμα:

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

**Τι συμβαίνει σε αυτόν τον κώδικα:**
- **Εισάγουμε** τα εργαλεία που χρειαζόμαστε: `os` για την ανάγνωση μεταβλητών περιβάλλοντος και `OpenAI` για την επικοινωνία με την AI
- **Ρυθμίζουμε** τον πελάτη OpenAI ώστε να συνδέεται με τον πάροχο που επιλέξατε (`LLM_BASE_URL`) αντί απευθείας με το OpenAI
- **Πιστοποιούμε την ταυτότητά μας** χρησιμοποιώντας το κλειδί API του παρόχου σας (σε λίγο θα δούμε πώς να το διατηρείτε ασφαλές!)
- **Δομούμε** τη συνομιλία μας με διαφορετικούς «ρόλους» — φανταστείτε το σαν να στήνουμε τη σκηνή ενός θεατρικού έργου
- **Στέλνουμε** το αίτημά μας στο μοντέλο που ορίζεται στο `LLM_MODEL`
- **Εξάγουμε** το πραγματικό κείμενο της απάντησης από όλα τα δεδομένα που επιστρέφονται

### Κατανόηση των ρόλων μηνυμάτων: το πλαίσιο της συνομιλίας με την AI

Οι συνομιλίες με AI χρησιμοποιούν μια συγκεκριμένη δομή με διαφορετικούς «ρόλους», καθένας από τους οποίους εξυπηρετεί ξεχωριστό σκοπό:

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

**Σκεφτείτε το σαν να σκηνοθετείτε ένα θεατρικό έργο:**
- **Ρόλος system**: Σαν σκηνικές οδηγίες για έναν ηθοποιό — λέει στην AI πώς να συμπεριφέρεται, ποια προσωπικότητα να έχει και πώς να απαντά
- **Ρόλος user**: Η πραγματική ερώτηση ή το μήνυμα από το άτομο που χρησιμοποιεί την εφαρμογή σας
- **Ρόλος assistant**: Η απάντηση της AI (δεν τη στέλνετε εσείς, αλλά εμφανίζεται στο ιστορικό της συνομιλίας)

**Αναλογία από την πραγματική ζωή**: Φανταστείτε ότι συστήνετε έναν φίλο σας σε κάποιον σε ένα πάρτι:
- **Μήνυμα system**: "«Αυτή είναι η φίλη μου η Sarah, είναι γιατρός και εξηγεί πολύ καλά τις ιατρικές έννοιες με απλά λόγια»
- **Μήνυμα user**: "«Μπορείς να μου εξηγήσεις πώς λειτουργούν τα εμβόλια;»
- **Απάντηση assistant**: Η Sarah απαντά ως φιλική γιατρός, όχι ως δικηγόρος ή σεφ

### Κατανόηση των παραμέτρων AI: λεπτομερής ρύθμιση της συμπεριφοράς των απαντήσεων

Οι αριθμητικές παράμετροι στις κλήσεις API AI ελέγχουν τον τρόπο με τον οποίο το μοντέλο δημιουργεί απαντήσεις. Αυτές οι ρυθμίσεις σάς επιτρέπουν να προσαρμόζετε τη συμπεριφορά της AI για διαφορετικές χρήσεις:

> ⚠️ **Δεν δέχονται όλα τα μοντέλα αυτές τις ρυθμίσεις.** Μοντέλα συλλογισμού όπως το `gpt-5-mini` απορρίπτουν τις παραμέτρους `temperature`, `top_p` και `max_tokens`. Για να πειραματιστείτε με αυτές, χρησιμοποιήστε ένα μοντέλο που τις υποστηρίζει, όπως ένα μοντέλο Ollama ή ένα μοντέλο `Llama-3.3-70B-Instruct` από τον κατάλογο μοντέλων Foundry. Γι' αυτό η ολοκληρωμένη `call_llm` συνάρτηση στέλνει μόνο τις ρυθμίσεις που της περνάτε.

#### Temperature (0.0 έως 2.0): ο ρυθμιστής δημιουργικότητας

**Τι κάνει**: Ελέγχει πόσο δημιουργικές ή προβλέψιμες θα είναι οι απαντήσεις της AI.

**Σκεφτείτε το σαν το επίπεδο αυτοσχεδιασμού ενός μουσικού της τζαζ:**
- **Temperature = 0.1**: Παίζει την ίδια ακριβώς μελωδία κάθε φορά (πολύ προβλέψιμο)
- **Temperature = 0.7**: Προσθέτει μερικές διακριτικές παραλλαγές, διατηρώντας την αναγνωρίσιμη μελωδία (ισορροπημένη δημιουργικότητα)
- **Temperature = 1.5**: Πλήρης πειραματική τζαζ με απρόσμενες στροφές (πολύ απρόβλεπτο)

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

#### Max Tokens (1 έως 4096+): ο ρυθμιστής μήκους απάντησης

**Τι κάνει**: Ορίζει ένα όριο στο μήκος της απάντησης της AI.

**Σκεφτείτε τα tokens ως περίπου ισοδύναμα με λέξεις** (περίπου 1 token = 0,75 λέξεις στα αγγλικά):
- **max_tokens=50**: Σύντομο και περιεκτικό (σαν γραπτό μήνυμα)
- **max_tokens=500**: Μία ή δύο ωραίες παράγραφοι
- **max_tokens=2000**: Μια λεπτομερής εξήγηση με παραδείγματα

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

#### Top_p (0.0 έως 1.0): η παράμετρος εστίασης

**Τι κάνει**: Ελέγχει πόσο εστιασμένη παραμένει η AI στις πιθανότερες απαντήσεις.

**Φανταστείτε ότι η AI έχει ένα τεράστιο λεξιλόγιο, όπου οι λέξεις ταξινομούνται ανάλογα με την πιθανότητα εμφάνισής τους:**
- **top_p=0.1**: Λαμβάνει υπόψη μόνο το κορυφαίο 10% των πιθανότερων λέξεων (πολύ εστιασμένο)
- **top_p=0.9**: Λαμβάνει υπόψη το 90% των πιθανών λέξεων (πιο δημιουργικό)
- **top_p=1.0**: Λαμβάνει υπόψη τα πάντα (μέγιστη ποικιλία)

**Για παράδειγμα**: Αν ρωτήσετε «Ο ουρανός είναι συνήθως...»
- **Χαμηλό top_p**: Σχεδόν σίγουρα θα πει «γαλάζιος»
- **Υψηλό top_p**: Μπορεί να πει «γαλάζιος», «συννεφιασμένος», «αχανής», «μεταβαλλόμενος», «όμορφος» κ.λπ.

### Συνδυάζοντας τα πάντα: συνδυασμοί παραμέτρων για διαφορετικές χρήσεις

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

**Κατανοώντας τη σημασία αυτών των παραμέτρων**: Οι διαφορετικές εφαρμογές χρειάζονται διαφορετικούς τύπους απαντήσεων. Ένα bot εξυπηρέτησης πελατών πρέπει να είναι συνεπές και ακριβές (χαμηλή θερμοκρασία), ενώ ένας βοηθός δημιουργικής γραφής πρέπει να είναι ευφάνταστος και να προσφέρει ποικιλία (υψηλή θερμοκρασία). Η κατανόηση αυτών των παραμέτρων σάς δίνει τον έλεγχο της προσωπικότητας και του ύφους απαντήσεων της AI.

> 🔐 **Σημείωση ασφαλείας**: Μην ενσωματώνετε ποτέ κλειδιά API απευθείας στον πηγαίο κώδικά σας! Χρησιμοποιείτε πάντα μεταβλητές περιβάλλοντος για την αποθήκευση ευαίσθητων διαπιστευτηρίων, όπως το `LLM_API_KEY`.

### Δημιουργία επαναχρησιμοποιήσιμης συνάρτησης AI

Αποθηκεύστε το ακόλουθο παράδειγμα ως `llm.py`, στον ίδιο φάκελο με το `api.py` αρχείο που θα δημιουργήσετε στη συνέχεια. Το web endpoint θα εισαγάγει το `call_llm` από αυτό το module.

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

**Κατανόηση αυτής της βελτιωμένης συνάρτησης:**
- **Δέχεται** δύο παραμέτρους: την προτροπή του χρήστη και ένα προαιρετικό μήνυμα συστήματος
- **Παρέχει** ένα προεπιλεγμένο μήνυμα συστήματος για γενική συμπεριφορά βοηθού
- **Χρησιμοποιεί** κατάλληλες υποδείξεις τύπων Python για καλύτερη τεκμηρίωση κώδικα
- **Περιλαμβάνει** ένα λεπτομερές docstring που εξηγεί τον σκοπό και τις παραμέτρους της συνάρτησης
- **Επιστρέφει** μόνο το περιεχόμενο της απάντησης, διευκολύνοντας τη χρήση του στο web API μας
- **Χρησιμοποιεί** τις ίδιες ρυθμίσεις παρόχου (`LLM_BASE_URL`, `LLM_API_KEY` και `LLM_MODEL`) με το αρχικό script

### Η μαγεία των προτροπών συστήματος: Προγραμματίζοντας την προσωπικότητα της AI

Αν οι παράμετροι ελέγχουν τον τρόπο σκέψης της AI, οι προτροπές συστήματος ελέγχουν το ποια πιστεύει η AI ότι είναι. Ειλικρινά, αυτό είναι ένα από τα πιο συναρπαστικά σημεία της εργασίας με AI – ουσιαστικά δίνετε στην AI ολοκληρωμένη προσωπικότητα, επίπεδο εξειδίκευσης και τρόπο επικοινωνίας.

**Σκεφτείτε τις προτροπές συστήματος σαν να επιλέγετε διαφορετικούς ηθοποιούς για διαφορετικούς ρόλους**: Αντί να έχετε έναν γενικό βοηθό, μπορείτε να δημιουργήσετε εξειδικευμένους ειδικούς για διαφορετικές περιστάσεις. Χρειάζεστε έναν υπομονετικό δάσκαλο; Έναν δημιουργικό συνεργάτη για καταιγισμό ιδεών; Έναν σύμβουλο επιχειρήσεων που μιλά χωρίς περιστροφές; Απλώς αλλάξτε την προτροπή συστήματος!

#### Γιατί οι προτροπές συστήματος είναι τόσο ισχυρές

Εδώ είναι το συναρπαστικό: τα μοντέλα AI έχουν εκπαιδευτεί σε αμέτρητες συνομιλίες στις οποίες οι άνθρωποι υιοθετούν διαφορετικούς ρόλους και επίπεδα εξειδίκευσης. Όταν δίνετε στην AI έναν συγκεκριμένο ρόλο, είναι σαν να γυρίζετε έναν διακόπτη που ενεργοποιεί όλα αυτά τα μοτίβα που έχει μάθει.

**Είναι σαν να εφαρμόζει η AI τη μέθοδο υποκριτικής**: Πείτε σε έναν ηθοποιό «είσαι ένας σοφός ηλικιωμένος καθηγητής» και δείτε πώς προσαρμόζει αυτόματα τη στάση του σώματος, το λεξιλόγιο και τους τρόπους του. Η AI κάνει κάτι εντυπωσιακά παρόμοιο με γλωσσικά μοτίβα.

#### Δημιουργία αποτελεσματικών προτροπών συστήματος: Η τέχνη και η επιστήμη

**Η ανατομία μιας εξαιρετικής προτροπής συστήματος:**
1. **Ρόλος/Ταυτότητα**: Ποια είναι η AI;
2. **Εξειδίκευση**: Τι γνωρίζει;
3. **Τρόπος επικοινωνίας**: Πώς μιλά;
4. **Συγκεκριμένες οδηγίες**: Σε τι πρέπει να εστιάσει;

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### Παραδείγματα προτροπών συστήματος με συμφραζόμενα

Ας δούμε πώς διαφορετικές προτροπές συστήματος δημιουργούν εντελώς διαφορετικές προσωπικότητες AI:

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

#### Οι προτροπές συστήματος στην πράξη

Ας δοκιμάσουμε την ίδια ερώτηση με διαφορετικές προτροπές συστήματος, για να δούμε τις εντυπωσιακές διαφορές:

**Ερώτηση**: "Πώς μπορώ να διαχειριστώ τον έλεγχο ταυτότητας χρηστών στην web εφαρμογή μου;»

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

#### Προηγμένες τεχνικές προτροπών συστήματος

**1. Ορισμός συμφραζομένων**: Δώστε στην AI πληροφορίες υποβάθρου
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. Μορφοποίηση εξόδου**: Πείτε στην AI πώς να δομεί τις απαντήσεις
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

**3. Καθορισμός περιορισμών**: Ορίστε τι ΔΕΝ πρέπει να κάνει η AI
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### Γιατί έχει σημασία αυτό για τον βοηθό συνομιλίας σας

Η κατανόηση των προτροπών συστήματος σάς δίνει απίστευτη δύναμη να δημιουργείτε εξειδικευμένους βοηθούς AI:
- **Bot εξυπηρέτησης πελατών**: Εξυπηρετικό, υπομονετικό, ενημερωμένο για τις πολιτικές
- **Εκπαιδευτικός βοηθός**: Ενθαρρυντικός, με καθοδήγηση βήμα προς βήμα και έλεγχο κατανόησης
- **Δημιουργικός συνεργάτης**: Ευφάνταστος, αναπτύσσει τις ιδέες και ρωτά «τι θα γινόταν αν;»
- **Τεχνικός ειδικός**: Ακριβής, λεπτομερής, με επίγνωση της ασφάλειας

**Η βασική ιδέα**: Δεν καλείτε απλώς ένα API AI – δημιουργείτε μια προσαρμοσμένη προσωπικότητα AI που εξυπηρετεί τη συγκεκριμένη περίπτωση χρήσης σας. Αυτό κάνει τις σύγχρονες εφαρμογές AI να μοιάζουν εξατομικευμένες και χρήσιμες αντί για γενικές.

### 🎯 Παιδαγωγική ανακεφαλαίωση: Προγραμματισμός προσωπικότητας AI

**Σταματήστε και αναλογιστείτε**: Μόλις μάθατε να προγραμματίζετε προσωπικότητες AI μέσω προτροπών συστήματος. Αυτή είναι θεμελιώδης δεξιότητα στην ανάπτυξη σύγχρονων εφαρμογών AI.

**Γρήγορη αυτοαξιολόγηση**:
- Μπορείτε να εξηγήσετε σε τι διαφέρουν οι προτροπές συστήματος από τα συνηθισμένα μηνύματα χρηστών;
- Ποια είναι η διαφορά μεταξύ της θερμοκρασίας και των top_p παραμέτρων;
- Πώς θα δημιουργούσατε μια προτροπή συστήματος για συγκεκριμένη περίπτωση χρήσης (όπως έναν βοηθό προγραμματισμού)?

**Σύνδεση με τον πραγματικό κόσμο**: Οι τεχνικές προτροπών συστήματος που μάθατε χρησιμοποιούνται σε κάθε σημαντική εφαρμογή AI - από τη βοήθεια προγραμματισμού του GitHub Copilot έως τη συνομιλιακή διεπαφή του ChatGPT. Κατακτάτε τα ίδια μοτίβα που χρησιμοποιούν οι ομάδες προϊόντων AI σε μεγάλες εταιρείες τεχνολογίας.

**Ερώτηση πρόκλησης**: Πώς θα σχεδιάζατε διαφορετικές προσωπικότητες AI για διαφορετικούς τύπους χρηστών (αρχάριος έναντι ειδικού); Σκεφτείτε πώς το ίδιο βασικό μοντέλο AI θα μπορούσε να εξυπηρετεί διαφορετικά κοινά μέσω της μηχανικής προτροπών.

## Δημιουργία του Web API με το FastAPI: Ο κόμβος επικοινωνίας AI υψηλών επιδόσεων

Τώρα ας δημιουργήσουμε το backend που συνδέει το frontend σας με υπηρεσίες AI. Θα χρησιμοποιήσουμε το FastAPI, ένα σύγχρονο framework Python που ξεχωρίζει στη δημιουργία API για εφαρμογές AI.

Το FastAPI προσφέρει αρκετά πλεονεκτήματα για αυτό το είδος έργου: ενσωματωμένη υποστήριξη async για τη διαχείριση ταυτόχρονων αιτημάτων, αυτόματη δημιουργία τεκμηρίωσης API και εξαιρετικές επιδόσεις. Ο διακομιστής FastAPI λειτουργεί ως ενδιάμεσος: λαμβάνει αιτήματα από το frontend, επικοινωνεί με υπηρεσίες AI και επιστρέφει μορφοποιημένες απαντήσεις.

### Γιατί να επιλέξετε το FastAPI για εφαρμογές AI;

Ίσως αναρωτιέστε: «Δεν μπορώ απλώς να καλώ απευθείας την AI από το JavaScript του frontend;» ή «Γιατί FastAPI αντί για Flask ή Django;» Εξαιρετικές ερωτήσεις! 

**Να γιατί το FastAPI είναι ιδανικό για αυτό που δημιουργούμε:**
- **Async από προεπιλογή**: Μπορεί να διαχειρίζεται πολλά αιτήματα AI ταυτόχρονα χωρίς να κολλάει
- **Αυτόματη τεκμηρίωση**: Επισκεφτείτε το `/docs` και αποκτήστε δωρεάν μια όμορφη, διαδραστική σελίδα τεκμηρίωσης API
- **Ενσωματωμένη επικύρωση**: Εντοπίζει σφάλματα προτού προκαλέσουν προβλήματα
- **Εξαιρετικά γρήγορο**: Ένα από τα ταχύτερα framework Python που υπάρχουν
- **Σύγχρονη Python**: Χρησιμοποιεί όλα τα πιο πρόσφατα και καλύτερα χαρακτηριστικά της Python

**Και να γιατί χρειαζόμαστε ούτως ή άλλως ένα backend:**

**Ασφάλεια**: Το κλειδί API της AI είναι σαν κωδικός πρόσβασης – αν το βάλετε στο JavaScript του frontend, οποιοσδήποτε δει τον πηγαίο κώδικα του ιστοτόπου σας θα μπορούσε να το κλέψει και να χρησιμοποιήσει τις μονάδες AI σας. Το backend διατηρεί ασφαλή τα ευαίσθητα διαπιστευτήρια.

**Περιορισμός ρυθμού και έλεγχος**: Το backend σάς επιτρέπει να ελέγχετε πόσο συχνά μπορούν οι χρήστες να υποβάλλουν αιτήματα, να εφαρμόζετε έλεγχο ταυτότητας χρηστών και να προσθέτετε καταγραφή για την παρακολούθηση της χρήσης.

**Επεξεργασία δεδομένων**: Ίσως θέλετε να αποθηκεύετε συνομιλίες, να φιλτράρετε ακατάλληλο περιεχόμενο ή να συνδυάζετε πολλές υπηρεσίες AI. Αυτή η λογική βρίσκεται στο backend.

**Η αρχιτεκτονική θυμίζει μοντέλο πελάτη-διακομιστή:**
- **Frontend**: Επίπεδο διεπαφής χρήστη για αλληλεπίδραση
- **Backend API**: Επίπεδο επεξεργασίας και δρομολόγησης αιτημάτων
- **Υπηρεσία AI**: Εξωτερική επεξεργασία και δημιουργία απαντήσεων
- **Μεταβλητές περιβάλλοντος**: Ασφαλής αποθήκευση ρυθμίσεων και διαπιστευτηρίων

### Κατανόηση της ροής αιτήματος-απόκρισης

Ας παρακολουθήσουμε τι συμβαίνει όταν ένας χρήστης στέλνει ένα μήνυμα:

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

**Κατανόηση κάθε βήματος:**
1. **Αλληλεπίδραση χρήστη**: Το άτομο πληκτρολογεί στη διεπαφή συνομιλίας
2. **Επεξεργασία frontend**: Το JavaScript καταγράφει την είσοδο και τη μορφοποιεί ως JSON
3. **Επικύρωση API**: Το FastAPI επικυρώνει αυτόματα το αίτημα χρησιμοποιώντας μοντέλα Pydantic
4. **Ενσωμάτωση AI**: Το backend προσθέτει συμφραζόμενα (προτροπή συστήματος) και καλεί την υπηρεσία AI
5. **Διαχείριση απόκρισης**: Το API λαμβάνει την απάντηση της AI και μπορεί να την τροποποιήσει αν χρειάζεται
6. **Εμφάνιση στο frontend**: Το JavaScript εμφανίζει την απάντηση στη διεπαφή συνομιλίας

### Κατανόηση της αρχιτεκτονικής API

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

### Δημιουργία της εφαρμογής FastAPI

Ας δημιουργήσουμε το API μας βήμα προς βήμα. Δημιουργήστε ένα αρχείο με όνομα `api.py` με τον ακόλουθο κώδικα FastAPI:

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

**Κατανόηση της υλοποίησης FastAPI:**
- **Εισάγει** το FastAPI για λειτουργίες σύγχρονου web framework και το Pydantic για επικύρωση δεδομένων
- **Δημιουργεί** αυτόματη τεκμηρίωση API (διαθέσιμη στη διεύθυνση `/docs` όταν εκτελείται ο διακομιστής)
- **Ενεργοποιεί** το middleware CORS ώστε να επιτρέπονται αιτήματα frontend από διαφορετικές προελεύσεις
- **Ορίζει** μοντέλα Pydantic για αυτόματη επικύρωση αιτημάτων/και αποκρίσεων, καθώς και τεκμηρίωση
- **Χρησιμοποιεί** ένα κανονικό `def` endpoint συνομιλίας, ώστε το FastAPI να εκτελεί τον σύγχρονο `call_llm` βοηθό σε νήμα εργασίας
- **Υλοποιεί** κατάλληλους κωδικούς κατάστασης HTTP και διαχείριση σφαλμάτων με το HTTPException
- **Περιλαμβάνει** δομημένη καταγραφή για παρακολούθηση και αποσφαλμάτωση
- **Παρέχει** endpoint ελέγχου κατάστασης για την παρακολούθηση της κατάστασης της υπηρεσίας

**Βασικά πλεονεκτήματα του FastAPI έναντι των παραδοσιακών framework:**
- **Αυτόματη επικύρωση**: Τα μοντέλα Pydantic διασφαλίζουν την ακεραιότητα των δεδομένων πριν από την επεξεργασία
- **Διαδραστική τεκμηρίωση**: Επισκεφτείτε το `/docs` για αυτόματα δημιουργημένη, δοκιμάσιμη τεκμηρίωση API
- **Ασφάλεια τύπων**: Οι υποδείξεις τύπων Python αποτρέπουν σφάλματα κατά τον χρόνο εκτέλεσης και βελτιώνουν την ποιότητα του κώδικα
- **Υποστήριξη Async**: Διαχειριστείτε ταυτόχρονα πολλά αιτήματα AI χωρίς αποκλεισμό
- **Επιδόσεις**: Σημαντικά ταχύτερη επεξεργασία αιτημάτων για εφαρμογές πραγματικού χρόνου

### Κατανόηση του CORS: Ο φύλακας ασφαλείας του web

Το CORS (Κοινή χρήση πόρων μεταξύ διαφορετικών προελεύσεων) μοιάζει με φύλακα σε ένα κτίριο που ελέγχει αν επιτρέπεται στους επισκέπτες να εισέλθουν. Ας καταλάβουμε γιατί έχει σημασία και πώς επηρεάζει την εφαρμογή σας.

#### Τι είναι το CORS και γιατί υπάρχει;

**Το πρόβλημα**: Φανταστείτε αν οποιοσδήποτε ιστότοπος μπορούσε να υποβάλλει αιτήματα στον ιστότοπο της τράπεζάς σας για λογαριασμό σας, χωρίς την άδειά σας. Αυτό θα ήταν εφιάλτης για την ασφάλεια! Τα προγράμματα περιήγησης το αποτρέπουν από προεπιλογή μέσω της «Πολιτικής ίδιας προέλευσης».

**Πολιτική ίδιας προέλευσης**: Ένα πρόγραμμα περιήγησης συνήθως εμποδίζει το JavaScript μιας προέλευσης να διαβάζει μια απόκριση από διαφορετική προέλευση. Η προέλευση είναι συνδυασμός πρωτοκόλλου, ονόματος κεντρικού υπολογιστή και θύρας. Το CORS επιτρέπει σε έναν διακομιστή να ενημερώνει το πρόγραμμα περιήγησης ποιες άλλες προελεύσεις επιτρέπεται να διαβάζουν τις αποκρίσεις του.

**Παράδειγμα από τον πραγματικό κόσμο**: Είναι σαν την ασφάλεια μιας πολυκατοικίας – μόνο οι κάτοικοι (της ίδιας προέλευσης) μπορούν από προεπιλογή να εισέλθουν στο κτίριο. Αν θέλετε να επιτρέψετε σε έναν φίλο (διαφορετικής προέλευσης) να επισκεφτεί το κτίριο, πρέπει να ενημερώσετε ρητά την ασφάλεια ότι επιτρέπεται.

#### Το CORS στο περιβάλλον ανάπτυξής σας

Κατά την ανάπτυξη, το frontend και το backend εκτελούνται σε διαφορετικές θύρες:
- Frontend: `http://localhost:3000` (ή file:// αν ανοίγετε απευθείας το HTML)
- Backend: `http://localhost:5000`

Αυτά θεωρούνται «διαφορετικές προελεύσεις», παρόλο που βρίσκονται στον ίδιο υπολογιστή!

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

**Τι κάνει στην πράξη η ρύθμιση CORS:**
- **Προσθέτει** ειδικές κεφαλίδες HTTP στις αποκρίσεις API, οι οποίες ενημερώνουν τα προγράμματα περιήγησης ότι «αυτό το αίτημα μεταξύ διαφορετικών προελεύσεων επιτρέπεται»
- **Διαχειρίζεται** αιτήματα «preflight» (τα προγράμματα περιήγησης μερικές φορές ελέγχουν τα δικαιώματα πριν στείλουν το πραγματικό αίτημα)
- **Αποτρέπει** το επίφοβο σφάλμα «blocked by CORS policy» στην κονσόλα του προγράμματος περιήγησής σας

#### Ασφάλεια CORS: Ανάπτυξη έναντι παραγωγής

Χρησιμοποιήστε τη διεύθυνση από την οποία πράγματι προβάλλετε το frontend στο `allow_origins`. Για ένα frontend που έχει αναπτυχθεί, αυτό σημαίνει την προέλευσή του HTTPS αντί για το `localhost`. Το CORS δεν είναι έλεγχος ταυτότητας: δεν εμποδίζει έναν client που δεν είναι πρόγραμμα περιήγησης να καλεί το API σας. Διατηρήστε αυτό το εκπαιδευτικό έργο ιδιωτικό.

#### Συνήθη σενάρια CORS και λύσεις

| Σενάριο | Πρόβλημα | Λύση |
|----------|---------|----------|
| **Τοπική ανάπτυξη** | Το frontend δεν μπορεί να συνδεθεί με το backend | Προσθέστε το CORSMiddleware στο FastAPI |
| **GitHub Pages + Heroku** | Το frontend που έχει αναπτυχθεί δεν μπορεί να συνδεθεί με το API | Προσθέστε τη διεύθυνση URL του GitHub Pages στις προελεύσεις CORS |
| **Προσαρμοσμένος τομέας** | Σφάλματα CORS στην παραγωγή | Ενημερώστε τις προελεύσεις CORS ώστε να αντιστοιχούν στον τομέα σας |
| **Εφαρμογή για κινητά** | Η εφαρμογή δεν μπορεί να συνδεθεί με το web API | Προσθέστε τον τομέα της εφαρμογής σας ή χρησιμοποιήστε το `*` με προσοχή |

**Χρήσιμη συμβουλή**: Μπορείτε να ελέγξετε τις κεφαλίδες CORS στα Εργαλεία προγραμματιστή του προγράμματος περιήγησής σας, στην καρτέλα Network. Αναζητήστε κεφαλίδες όπως `Access-Control-Allow-Origin` στην απόκριση.

### Διαχείριση σφαλμάτων και επικύρωση

Παρατηρήστε ότι το API μας περιλαμβάνει κατάλληλη διαχείριση σφαλμάτων:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**Βασικές αρχές επικύρωσης:**
- **Ελέγχει** τα απαιτούμενα πεδία πριν από την επεξεργασία αιτημάτων
- **Επιστρέφει** ουσιαστικά μηνύματα σφάλματος σε μορφή JSON
- **Χρησιμοποιεί** κατάλληλους κωδικούς κατάστασης HTTP (400 για εσφαλμένα αιτήματα)
- **Παρέχει** σαφή ενημέρωση που βοηθά τους προγραμματιστές frontend να εντοπίζουν σφάλματα

## Ρύθμιση και εκτέλεση του backend

Τώρα που έχουμε έτοιμη την ενσωμάτωση AI και τον διακομιστή FastAPI, ας θέσουμε τα πάντα σε λειτουργία. Η διαδικασία ρύθμισης περιλαμβάνει την εγκατάσταση εξαρτήσεων Python, τη διαμόρφωση μεταβλητών περιβάλλοντος και την εκκίνηση του διακομιστή ανάπτυξης.

### Ρύθμιση περιβάλλοντος Python

Χρησιμοποιήστε Python 3.12 ή νεότερη έκδοση. Ένα εικονικό περιβάλλον διατηρεί τα πακέτα αυτού του έργου ξεχωριστά από τα υπόλοιπα έργα Python. Σε macOS ή Linux:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

Στα Windows, ανοίξτε το PowerShell και χρησιμοποιήστε:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

Στη γραμμή εντολών, ενεργοποιήστε το με `venv\Scripts\activate.bat` αντί γι' αυτό.

**Τι κάναμε μόλις τώρα:**
- **Δημιουργήσαμε** τη δική μας μικρή «φούσκα» Python, όπου μπορούμε να εγκαθιστούμε πακέτα χωρίς να επηρεάζουμε οτιδήποτε άλλο
- **Ενεργοποιήσαμε** το περιβάλλον, ώστε το τερματικό μας να γνωρίζει ότι πρέπει να χρησιμοποιεί αυτό το συγκεκριμένο περιβάλλον
- **Εγκαταστήσαμε** τα απαραίτητα: το OpenAI για τη μαγεία της AI, το FastAPI για το web API μας, το Uvicorn για την εκτέλεσή του και το python-dotenv για την ασφαλή διαχείριση μυστικών

**Επεξήγηση βασικών εξαρτήσεων:**
- **FastAPI**: Σύγχρονο, γρήγορο web framework με αυτόματη τεκμηρίωση API
- **Uvicorn**: Εξαιρετικά γρήγορος διακομιστής ASGI που εκτελεί εφαρμογές FastAPI
- **OpenAI**: Επίσημη βιβλιοθήκη OpenAI, η οποία λειτουργεί επίσης με παρόχους συμβατούς με το OpenAI, όπως το Microsoft Foundry και το Ollama
- **python-dotenv**: Ασφαλής φόρτωση μεταβλητών περιβάλλοντος από αρχεία .env

### Ρύθμιση περιβάλλοντος: Διατηρώντας τα μυστικά ασφαλή

Πριν ξεκινήσουμε το API μας, πρέπει να μιλήσουμε για ένα από τα σημαντικότερα μαθήματα στην ανάπτυξη web: πώς να διατηρείτε τα μυστικά σας πραγματικά μυστικά. Οι μεταβλητές περιβάλλοντος είναι σαν ένα ασφαλές θησαυροφυλάκιο στο οποίο έχει πρόσβαση μόνο η εφαρμογή σας.

#### Τι είναι οι μεταβλητές περιβάλλοντος;

**Σκεφτείτε τις μεταβλητές περιβάλλοντος σαν μια θυρίδα ασφαλείας** — βάζετε εκεί τα πολύτιμα πράγματά σας και μόνο εσείς (και η εφαρμογή σας) έχετε το κλειδί για να τα πάρετε. Αντί να γράφετε ευαίσθητες πληροφορίες απευθείας στον κώδικά σας (όπου κυριολεκτικά οποιοσδήποτε μπορεί να τις δει), τις αποθηκεύετε με ασφάλεια στο περιβάλλον.

**Αυτή είναι η διαφορά:**
- **Ο λάθος τρόπος**: Να γράφετε τον κωδικό σας σε ένα αυτοκόλλητο σημείωμα και να το κολλάτε στην οθόνη σας
- **Ο σωστός τρόπος**: Να φυλάσσετε τον κωδικό σας σε έναν ασφαλή διαχειριστή κωδικών πρόσβασης στον οποίο έχετε πρόσβαση μόνο εσείς

#### Γιατί έχουν σημασία οι μεταβλητές περιβάλλοντος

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

**Τι συμβαίνει όταν ενσωματώνετε μυστικά απευθείας στον κώδικα:**
1. **Έκθεση στον έλεγχο εκδόσεων**: Όποιος έχει πρόσβαση στο αποθετήριο Git σας βλέπει το κλειδί API σας
2. **Δημόσια αποθετήρια**: Αν κάνετε push στο GitHub, το κλειδί σας είναι ορατό σε ολόκληρο το διαδίκτυο
3. **Κοινή χρήση με την ομάδα**: Άλλοι προγραμματιστές που εργάζονται στο έργο σας αποκτούν πρόσβαση στο προσωπικό σας κλειδί API
4. **Παραβιάσεις ασφάλειας**: Αν κάποιος κλέψει το κλειδί API σας, μπορεί να χρησιμοποιήσει τις μονάδες AI σας

#### Ρύθμιση του αρχείου περιβάλλοντος

Δημιουργήστε ένα `.env` αρχείο στον κατάλογο backend. Αυτό το αρχείο αποθηκεύει τα μυστικά σας τοπικά:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

Χρησιμοποιείτε Ollama; Χρησιμοποιήστε τις τιμές Ollama από το [Επιλογή παρόχου μοντέλου AI](#choosing-an-ai-model-provider) για τις τρεις `LLM_` γραμμές.

**Κατανόηση του αρχείου .env:**
- **Ένα μυστικό ανά γραμμή** σε μορφή `KEY=value` μορφοποίησης
- **Χωρίς κενά** γύρω από το σύμβολο ίσον
- **Δεν χρειάζονται εισαγωγικά** γύρω από τις τιμές (συνήθως)
- **Τα σχόλια** ξεκινούν με `#`

#### Εύρεση του κλειδιού API σας

Το κλειδί API σας είναι σαν ένας ειδικός κωδικός πρόσβασης που δίνει στην εφαρμογή σας την άδεια να χρησιμοποιεί τα μοντέλα AI του παρόχου σας:

- **Microsoft Foundry**: αντιγράψτε το κλειδί από τη σελίδα **Επισκόπηση** της (δείτε [Επιλογή 1: Microsoft Foundry](#option-1-microsoft-foundry)) και επικολλήστε το στο αρχείο `.env` . Αντιμετωπίστε το σαν κωδικό πρόσβασης και μην το κοινοποιείτε ποτέ.
- **Ollama**: εκτελείται στον δικό σας υπολογιστή και δεν ελέγχει κλειδιά, επομένως οποιαδήποτε τιμή, όπως `ollama` λειτουργεί.

#### Φόρτωση μεταβλητών περιβάλλοντος στην Python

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

**Τι κάνει αυτός ο κώδικας:**
- **Φορτώνει** το αρχείο .env και καθιστά τις μεταβλητές διαθέσιμες στην Python
- **Ελέγχει** αν υπάρχει το απαιτούμενο κλειδί (καλός χειρισμός σφαλμάτων!)
- **Προκαλεί** σαφές σφάλμα αν λείπει το κλειδί
- **Χρησιμοποιεί** το κλειδί με ασφάλεια, χωρίς να το εκθέτει στον κώδικα

#### Ασφάλεια του Git: Το αρχείο .gitignore

Το αρχείο `.gitignore` σας ενημερώνει το Git ποια αρχεία δεν πρέπει ποτέ να παρακολουθεί ή να ανεβάζει:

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

**Γιατί είναι κρίσιμο αυτό**: Μόλις προσθέσετε το `.env` στο `.gitignore`, το Git θα αγνοεί το αρχείο περιβάλλοντος, αποτρέποντας την τυχαία μεταφόρτωση των μυστικών σας στο GitHub.

#### Διαφορετικά περιβάλλοντα, διαφορετικά μυστικά

Οι επαγγελματικές εφαρμογές χρησιμοποιούν διαφορετικά κλειδιά API για διαφορετικά περιβάλλοντα:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**Γιατί έχει σημασία**: Δεν θέλετε τα πειράματά σας κατά την ανάπτυξη να επηρεάζουν το όριο χρήσης AI της παραγωγής σας, ενώ θέλετε και διαφορετικά επίπεδα ασφάλειας για κάθε περιβάλλον.

### Εκκίνηση του διακομιστή ανάπτυξης: Δώστε ζωή στο FastAPI σας

Τώρα έρχεται η συναρπαστική στιγμή — να εκκινήσετε τον διακομιστή ανάπτυξης FastAPI και να δείτε την ενσωμάτωση AI να ζωντανεύει! Το FastAPI χρησιμοποιεί το Uvicorn, έναν εξαιρετικά γρήγορο διακομιστή ASGI, ειδικά σχεδιασμένο για ασύγχρονες εφαρμογές Python.

#### Κατανόηση της διαδικασίας εκκίνησης του διακομιστή FastAPI

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

Όταν εκτελείτε αυτήν την εντολή, δείτε τι συμβαίνει στο παρασκήνιο:

**1. Η Python φορτώνει την εφαρμογή FastAPI**:
- Εισάγει όλες τις απαιτούμενες βιβλιοθήκες (FastAPI, Pydantic, OpenAI κ.λπ.)
- Φορτώνει τις μεταβλητές περιβάλλοντος από το `.env` αρχείο
- Δημιουργεί το στιγμιότυπο της εφαρμογής FastAPI με αυτόματη τεκμηρίωση

**2. Το Uvicorn διαμορφώνει τον διακομιστή ASGI**:
- Ακούει στη θύρα 5000 με δυνατότητα ασύγχρονου χειρισμού αιτημάτων
- Ρυθμίζει τη δρομολόγηση αιτημάτων με αυτόματη επικύρωση
- Ενεργοποιεί την αυτόματη επαναφόρτωση για την ανάπτυξη (επανεκκινείται όταν αλλάζουν αρχεία)
- Δημιουργεί διαδραστική τεκμηρίωση API

**3. Ο διακομιστής αρχίζει να ακούει**:
- Το τερματικό σας εμφανίζει: `INFO: Uvicorn running on http://0.0.0.0:5000`
- Ο διακομιστής μπορεί να χειριστεί ταυτόχρονα πολλαπλά αιτήματα AI
- Το API σας είναι έτοιμο, με αυτόματη τεκμηρίωση στη διεύθυνση `http://localhost:5000/docs`

#### Τι θα πρέπει να δείτε όταν όλα λειτουργούν

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Κατανόηση της εξόδου του FastAPI:**
- **Θα παρακολουθούνται οι αλλαγές**: Η αυτόματη επαναφόρτωση είναι ενεργοποιημένη για την ανάπτυξη
- **Το Uvicorn εκτελείται**: Ο διακομιστής ASGI υψηλής απόδοσης είναι ενεργός
- **Ξεκίνησε η διεργασία επαναφόρτωσης**: Παρακολούθηση αρχείων για αυτόματες επανεκκινήσεις
- **Η εκκίνηση της εφαρμογής ολοκληρώθηκε**: Η εφαρμογή FastAPI αρχικοποιήθηκε με επιτυχία
- **Η διαδραστική τεκμηρίωση είναι διαθέσιμη**: Επισκεφτείτε τη διεύθυνση `/docs` για αυτόματη τεκμηρίωση API

#### Δοκιμή του FastAPI σας: Πολλαπλές ισχυρές προσεγγίσεις

Το FastAPI παρέχει αρκετούς εύχρηστους τρόπους για να δοκιμάσετε το API σας, συμπεριλαμβανομένης της αυτόματης διαδραστικής τεκμηρίωσης:

**Μέθοδος 1: Διαδραστική τεκμηρίωση API (Συνιστάται)**
1. Ανοίξτε το πρόγραμμα περιήγησής σας και μεταβείτε στη διεύθυνση `http://localhost:5000/docs`
2. Θα δείτε το Swagger UI με τεκμηριωμένα όλα τα τελικά σημεία σας
3. Κάντε κλικ στο `/hello` → «Δοκιμάστε το» → Εισαγάγετε ένα δοκιμαστικό μήνυμα → «Εκτέλεση»
4. Δείτε την απάντηση απευθείας στο πρόγραμμα περιήγησης με σωστή μορφοποίηση

**Μέθοδος 2: Βασική δοκιμή στο πρόγραμμα περιήγησης**
1. Μεταβείτε στη διεύθυνση `http://localhost:5000` για το τελικό σημείο ρίζας
2. Μεταβείτε στη διεύθυνση `http://localhost:5000/health` για να ελέγξετε την κατάσταση του διακομιστή
3. Έτσι επιβεβαιώνεται ότι ο διακομιστής FastAPI λειτουργεί σωστά

**Μέθοδος 3: Δοκιμή από τη γραμμή εντολών (Για προχωρημένους)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**Μέθοδος 4: Δοκιμαστικό σενάριο Python** (εγκαταστήστε το `requests` πρώτα στο εικονικό περιβάλλον σας)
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

#### Αντιμετώπιση συνηθισμένων προβλημάτων εκκίνησης

| Μήνυμα σφάλματος | Τι σημαίνει | Πώς να το διορθώσετε |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | Το FastAPI δεν είναι εγκατεστημένο | Εκτελέστε `pip install fastapi uvicorn` στο εικονικό περιβάλλον σας |
| `ModuleNotFoundError: No module named 'uvicorn'` | Ο διακομιστής ASGI δεν είναι εγκατεστημένος | Εκτελέστε `pip install uvicorn` στο εικονικό περιβάλλον σας |
| `OSError: Missing environment variable(s): LLM_API_KEY` | Δεν βρέθηκε η μεταβλητή περιβάλλοντος | Ελέγξτε ότι το `.env` αρχείο σας περιέχει το `LLM_BASE_URL`, `LLM_API_KEY` και το `LLM_MODEL`, και ότι βρίσκεται στον ίδιο φάκελο με το `api.py` |
| `Address already in use` | Η θύρα 5000 είναι κατειλημμένη | Τερματίστε άλλες διεργασίες που χρησιμοποιούν τη θύρα 5000 ή αλλάξτε τη θύρα |
| `ValidationError` | Τα δεδομένα του αιτήματος δεν ταιριάζουν με το μοντέλο Pydantic | Ελέγξτε ότι η μορφή του αιτήματός σας ταιριάζει με το αναμενόμενο σχήμα |
| `HTTPException 422` | Μη επεξεργάσιμη οντότητα | Η επικύρωση του αιτήματος απέτυχε· ελέγξτε το `/docs` για τη σωστή μορφή |
| `OpenAI API error` | Απέτυχε ο έλεγχος ταυτότητας στην υπηρεσία AI | Ελέγξτε το `LLM_BASE_URL`, `LLM_API_KEY` και βεβαιωθείτε ότι το `LLM_MODEL` ταιριάζει με τον πάροχό σας (για το Microsoft Foundry, το `LLM_MODEL` είναι το όνομα της ανάπτυξής σας) |

#### Βέλτιστες πρακτικές ανάπτυξης

**Αυτόματη επαναφόρτωση**: Το FastAPI με το Uvicorn παρέχει αυτόματη επαναφόρτωση όταν αποθηκεύετε αλλαγές στα αρχεία Python σας. Έτσι, μπορείτε να τροποποιείτε τον κώδικά σας και να τον δοκιμάζετε αμέσως, χωρίς να χρειάζεται να κάνετε επανεκκίνηση με μη αυτόματο τρόπο.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**Καταγραφή συμβάντων κατά την ανάπτυξη**: Για να ελέγξετε σε ποιο βήμα φτάνετε, προσθέστε μια καταχώριση αρχείου καταγραφής μέσα στον υπάρχοντα χειριστή `/hello` . Καταγράψτε το συμβάν και όχι το μήνυμα κάποιου, την απόκριση του μοντέλου ή το κλειδί API.

```python
logger.info("Chat request validated")
```

### Διαμόρφωση για το GitHub Codespaces: Εύκολη ανάπτυξη στο cloud

Το GitHub Codespaces είναι σαν να έχετε έναν ισχυρό υπολογιστή ανάπτυξης στο cloud, στον οποίο μπορείτε να αποκτήσετε πρόσβαση από οποιοδήποτε πρόγραμμα περιήγησης. Αν εργάζεστε στο Codespaces, χρειάζονται μερικά επιπλέον βήματα για να καταστήσετε το backend σας προσβάσιμο στο frontend.

#### Κατανόηση της δικτύωσης του Codespaces

Σε ένα τοπικό περιβάλλον ανάπτυξης, όλα εκτελούνται στον ίδιο υπολογιστή:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (ή αρχείο://)

Στο Codespaces οι διακομιστές εκτελούνται σε απομακρυσμένο μηχάνημα, ενώ το πρόγραμμα περιήγησής σας εκτελείται στον υπολογιστή σας. Μια ιδιωτική προώθηση θύρας συνδέει τα δύο. Διατηρήστε την ορατότητα της θύρας **Ιδιωτική**: αυτό το παράδειγμα δεν διαθέτει σύνδεση χρήστη ή όριο δαπανών στο backend.

#### Διαμόρφωση του Codespaces βήμα προς βήμα

**1. Εκκινήστε τους δύο διακομιστές μέσα στο codespace.** Ακολουθήστε πρώτα τη διαδικασία [ρύθμισης του backend](./solution/backend/python/README.md) . Από τον φάκελό του, με ενεργό το εικονικό περιβάλλον σας:
```bash
python api.py
```

Σε ένα δεύτερο τερματικό του codespace, προβάλετε το [frontend](./solution/frontend/README.md) στη θύρα 3000.

**2. Συνδεθείτε από τον υπολογιστή σας.** Σε ένα τερματικό **στον δικό σας υπολογιστή**, συνδεθείτε στο GitHub CLI (`gh auth login`), και έπειτα εκτελέστε την ακόλουθη εντολή. Αν σας ζητηθεί, επιλέξτε το ίδιο codespace και αφήστε την εντολή να εκτελείται:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

Η εντολή [προώθησης](https://cli.github.com/manual/gh_codespace_ports_forward) δεσμεύεται από προεπιλογή στη διεύθυνση loopback. Ανοίξτε τη διεύθυνση `http://localhost:3000` στον υπολογιστή σας. Το frontend μπορεί να χρησιμοποιήσει την υπάρχουσα διεύθυνση `http://localhost:5000` του backend χωρίς να δημοσιοποιηθεί καμία από τις δύο θύρες.

#### Δοκιμή της ρύθμισης του Codespace

**1. Δοκιμάστε απευθείας το backend**:
Ανοίξτε τη διεύθυνση `http://localhost:5000/health` σε μια νέα καρτέλα του προγράμματος περιήγησης. Θα πρέπει να δείτε:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. Δοκιμάστε με τα εργαλεία προγραμματιστή του προγράμματος περιήγησης**:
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

#### Codespaces έναντι τοπικής ανάπτυξης

| Χαρακτηριστικό | Τοπική ανάπτυξη | GitHub Codespaces |
|--------|-------------------|-------------------|
| **Εξαρτήσεις** | Εγκαταστήστε σε ένα εικονικό περιβάλλον | Εγκαταστήστε σε ένα εικονικό περιβάλλον μέσα στο codespace |
| **Διεύθυνση backend στο πρόγραμμα περιήγησής σας** | `http://localhost:5000` | `http://localhost:5000` ενώ εκτελείται η ιδιωτική προώθηση |
| **Πού αποθηκεύονται οι αλλαγές** | Ο τοπικός κατάλογος εργασίας σας | Το codespace, μέχρι να κάνετε commit και push τις αλλαγές |
| **Εξάρτηση από το διαδίκτυο** | Μόνο για κλήσεις API AI | Απαιτείται για τα πάντα |

#### Συμβουλές ανάπτυξης στο Codespace

**Μεταβλητές περιβάλλοντος στο Codespaces**:
Το αρχείο `.env` σας λειτουργεί με τον ίδιο τρόπο στο Codespaces, αλλά μπορείτε επίσης να ορίσετε μεταβλητές περιβάλλοντος απευθείας στο Codespace:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**Διαχείριση θυρών**:
- Το Codespaces ανιχνεύει αυτόματα πότε η εφαρμογή σας αρχίζει να ακούει σε μια θύρα
- Μπορείτε να προωθήσετε πολλές θύρες ταυτόχρονα (χρήσιμο αν προσθέσετε αργότερα μια βάση δεδομένων)
- Οι θύρες παραμένουν προσβάσιμες όσο εκτελείται το Codespace σας

**Ροή εργασιών ανάπτυξης**:
1. Κάντε αλλαγές στον κώδικα στο VS Code
2. Το FastAPI επαναφορτώνεται αυτόματα (χάρη στη λειτουργία επαναφόρτωσης του Uvicorn)
3. Δοκιμάστε τις αλλαγές μέσω της ιδιωτικής τοπικής θύρας
4. Κάντε commit και push όταν είστε έτοιμοι

Όταν ολοκληρώσετε, σταματήστε την προώθηση πατώντας Ctrl+C στο τοπικό τερματικό.

## Δημιουργία της διεπαφής συνομιλίας του frontend: Εκεί όπου συναντιούνται οι άνθρωποι και η AI

Τώρα θα δημιουργήσουμε τη διεπαφή χρήστη — το μέρος που καθορίζει τον τρόπο με τον οποίο οι άνθρωποι αλληλεπιδρούν με τον βοηθό AI σας. Όπως και στον σχεδιασμό της διεπαφής του αρχικού iPhone, εστιάζουμε στο να κάνουμε την πολύπλοκη τεχνολογία να μοιάζει εύχρηστη και φυσική.

### Κατανόηση της σύγχρονης αρχιτεκτονικής frontend

Η διεπαφή συνομιλίας μας θα είναι αυτό που αποκαλούμε «Εφαρμογή μίας σελίδας» ή SPA. Αντί για την παλιομοδίτικη προσέγγιση, όπου κάθε κλικ φορτώνει μια νέα σελίδα, η εφαρμογή μας ενημερώνεται ομαλά και αμέσως:

**Παλιοί ιστότοποι**: Σαν να διαβάζετε ένα έντυπο βιβλίο — γυρίζετε σε εντελώς νέες σελίδες
**Η εφαρμογή συνομιλίας μας**: Σαν να χρησιμοποιείτε το τηλέφωνό σας — όλα ρέουν και ενημερώνονται απρόσκοπτα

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

### Οι τρεις πυλώνες της ανάπτυξης frontend

Κάθε εφαρμογή frontend — από απλούς ιστότοπους έως σύνθετες εφαρμογές όπως το Discord ή το Slack — βασίζεται σε τρεις βασικές τεχνολογίες. Δείτε τες σαν τα θεμέλια όλων όσων βλέπετε και με τα οποία αλληλεπιδράτε στον ιστό:

**HTML (Δομή)**: Αυτό είναι το θεμέλιό σας
- Καθορίζει ποια στοιχεία υπάρχουν (κουμπιά, πεδία κειμένου, περιέκτες)
- Δίνει νόημα στο περιεχόμενο (αυτό είναι κεφαλίδα, αυτό είναι φόρμα κ.λπ.)
- Δημιουργεί τη βασική δομή πάνω στην οποία στηρίζονται όλα τα υπόλοιπα

**CSS (Παρουσίαση)**: Αυτός είναι ο διακοσμητής εσωτερικών χώρων σας
- Κάνει τα πάντα να φαίνονται όμορφα (χρώματα, γραμματοσειρές, διατάξεις)
- Υποστηρίζει διαφορετικά μεγέθη οθόνης (τηλέφωνο έναντι φορητού υπολογιστή έναντι τάμπλετ)
- Δημιουργεί ομαλές κινούμενες εικόνες και οπτική ανατροφοδότηση

**JavaScript (Συμπεριφορά)**: Αυτός είναι ο εγκέφαλός σας
- Ανταποκρίνεται στις ενέργειες των χρηστών (κλικ, πληκτρολόγηση, κύλιση)
- Επικοινωνεί με το backend σας και ενημερώνει τη σελίδα
- Κάνει τα πάντα διαδραστικά και δυναμικά

**Σκεφτείτε το σαν αρχιτεκτονικό σχεδιασμό:**
- **HTML**: Το δομικό σχέδιο (που καθορίζει χώρους και σχέσεις)
- **CSS**: Ο αισθητικός και περιβαλλοντικός σχεδιασμός (οπτικό ύφος και εμπειρία χρήστη)
- **JavaScript**: Τα μηχανολογικά συστήματα (λειτουργικότητα και διαδραστικότητα)

### Γιατί έχει σημασία η σύγχρονη αρχιτεκτονική JavaScript

Η εφαρμογή συνομιλίας μας θα χρησιμοποιεί σύγχρονα μοτίβα JavaScript που θα συναντήσετε σε επαγγελματικές εφαρμογές. Η κατανόηση αυτών των εννοιών θα σας βοηθήσει καθώς εξελίσσεστε ως προγραμματιστής:

**Αρχιτεκτονική βασισμένη σε κλάσεις**: Θα οργανώσουμε τον κώδικά μας σε κλάσεις, οι οποίες λειτουργούν σαν σχέδια για αντικείμενα
**Async/Await**: Σύγχρονος τρόπος χειρισμού λειτουργιών που απαιτούν χρόνο (όπως οι κλήσεις API)
**Προγραμματισμός με γνώμονα τα συμβάντα**: Η εφαρμογή μας ανταποκρίνεται στις ενέργειες των χρηστών (κλικ, πατήματα πλήκτρων) αντί να εκτελείται σε βρόχο
**Χειρισμός DOM**: Δυναμική ενημέρωση του περιεχομένου της ιστοσελίδας με βάση τις αλληλεπιδράσεις των χρηστών και τις αποκρίσεις API

### Ρύθμιση της δομής του έργου

Δημιουργήστε έναν κατάλογο frontend με την ακόλουθη οργανωμένη δομή:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**Κατανόηση της αρχιτεκτονικής:**
- **Διαχωρίζει** τις αρμοδιότητες μεταξύ της δομής (HTML), της συμπεριφοράς (JavaScript)και της παρουσίασης (CSS)
- **Διατηρεί** μια απλή δομή αρχείων, στην οποία είναι εύκολη η περιήγηση και η τροποποίηση
- **Ακολουθεί** τις βέλτιστες πρακτικές ανάπτυξης ιστού για οργάνωση και συντηρησιμότητα

### Δημιουργία της βάσης HTML: Σημασιολογική δομή για προσβασιμότητα

Ας ξεκινήσουμε με τη δομή HTML. Η σύγχρονη ανάπτυξη ιστού δίνει έμφαση στη «σημασιολογική HTML» — στη χρήση στοιχείων HTML που περιγράφουν ξεκάθαρα τον σκοπό τους και όχι απλώς την εμφάνισή τους. Έτσι η εφαρμογή σας γίνεται προσβάσιμη σε προγράμματα ανάγνωσης οθόνης, μηχανές αναζήτησης και άλλα εργαλεία.

**Γιατί έχει σημασία η σημασιολογική HTML**: Φανταστείτε ότι περιγράφετε την εφαρμογή συνομιλίας σας σε κάποιον από το τηλέφωνο. Θα λέγατε «υπάρχει μια κεφαλίδα με τον τίτλο, μια κύρια περιοχή όπου εμφανίζονται οι συνομιλίες και μια φόρμα στο κάτω μέρος για την πληκτρολόγηση μηνυμάτων». Η σημασιολογική HTML χρησιμοποιεί στοιχεία που αντιστοιχούν σε αυτή τη φυσική περιγραφή.

Δημιουργήστε `index.html` με αυτήν την προσεκτικά δομημένη σήμανση:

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

**Κατανόηση κάθε στοιχείου HTML και του σκοπού του:**

#### Δομή εγγράφου
- **`<!DOCTYPE html>`**: Ενημερώνει το πρόγραμμα περιήγησης ότι πρόκειται για σύγχρονη HTML5
- **`<html lang="en">`**: Καθορίζει τη γλώσσα της σελίδας για προγράμματα ανάγνωσης οθόνης και εργαλεία μετάφρασης
- **`<meta charset="UTF-8">`**: Εξασφαλίζει τη σωστή κωδικοποίηση χαρακτήρων για διεθνές κείμενο
- **`<meta name="viewport"...>`**: Κάνει τη σελίδα προσαρμόσιμη σε κινητές συσκευές, ελέγχοντας τη μεγέθυνση και την κλίμακα

#### Σημασιολογικά στοιχεία
- **`<header>`**: Προσδιορίζει με σαφήνεια την επάνω ενότητα με τον τίτλο και την περιγραφή
- **`<main>`**: Ορίζει την κύρια περιοχή περιεχομένου (όπου πραγματοποιούνται οι συνομιλίες)
- **`<form>`**: Σημασιολογικά σωστό για την εισαγωγή δεδομένων από τον χρήστη, επιτρέπει τη σωστή πλοήγηση με το πληκτρολόγιο

#### Λειτουργίες προσβασιμότητας
- **`role="log"`**: Ενημερώνει τα προγράμματα ανάγνωσης οθόνης ότι αυτή η περιοχή περιέχει ένα χρονολογικό αρχείο μηνυμάτων
- **`aria-live="polite"`**: Ανακοινώνει τα νέα μηνύματα στα προγράμματα ανάγνωσης οθόνης χωρίς να διακόπτει
- **`aria-label`**: Παρέχει περιγραφικές ετικέτες για τα στοιχεία ελέγχου της φόρμας
- **`required`**: Το πρόγραμμα περιήγησης επικυρώνει ότι οι χρήστες εισάγουν μήνυμα πριν από την αποστολή

#### Ενσωμάτωση CSS και JavaScript
- **`class` χαρακτηριστικά**: Παρέχουν σημεία αναφοράς για τη διαμόρφωση με CSS (π.χ. `chat-container`, `input-group`)
- **`id` χαρακτηριστικά**: Επιτρέπουν στην JavaScript να εντοπίζει και να χειρίζεται συγκεκριμένα στοιχεία
- **Τοποθέτηση σεναρίου**: Το αρχείο JavaScript φορτώνεται στο τέλος, ώστε να φορτωθεί πρώτα η HTML

**Γιατί λειτουργεί αυτή η δομή:**
- **Λογική ροή**: Κεφαλίδα → Κύριο περιεχόμενο → Φόρμα εισαγωγής, σύμφωνα με τη φυσική σειρά ανάγνωσης
- **Προσβάσιμο με πληκτρολόγιο**: Οι χρήστες μπορούν να περιηγηθούν με το πλήκτρο Tab σε όλα τα διαδραστικά στοιχεία
- **Φιλικό προς τα προγράμματα ανάγνωσης οθόνης**: Σαφή σημεία αναφοράς και περιγραφές για άτομα με προβλήματα όρασης
- **Προσαρμόσιμο σε κινητές συσκευές**: Η μετα-ετικέτα viewport επιτρέπει τον προσαρμοζόμενο σχεδιασμό
- **Σταδιακή βελτίωση**: Λειτουργεί ακόμη κι αν δεν φορτωθεί η CSS ή η JavaScript

### Προσθήκη διαδραστικής JavaScript: Λογική σύγχρονης εφαρμογής ιστού

Τώρα ας δημιουργήσουμε την JavaScript που ζωντανεύει τη διεπαφή συνομιλίας μας. Θα χρησιμοποιήσουμε σύγχρονα μοτίβα JavaScript που θα συναντήσετε στην επαγγελματική ανάπτυξη ιστού, όπως κλάσεις ES6, async/await και προγραμματισμό με γνώμονα τα συμβάντα.

#### Κατανόηση της αρχιτεκτονικής της σύγχρονης JavaScript

Αντί να γράψουμε διαδικαστικό κώδικα (μια σειρά συναρτήσεων που εκτελούνται με τη σειρά), θα δημιουργήσουμε μια **αρχιτεκτονική βασισμένη σε κλάσεις**. Σκεφτείτε την κλάση ως σχέδιο για τη δημιουργία αντικειμένων — όπως ένα αρχιτεκτονικό σχέδιο μπορεί να χρησιμοποιηθεί για την κατασκευή πολλών σπιτιών.

**Γιατί να χρησιμοποιείτε κλάσεις σε εφαρμογές ιστού?**
- **Οργάνωση**: Όλες οι σχετικές λειτουργίες ομαδοποιούνται
- **Επαναχρησιμοποίηση**: Θα μπορούσατε να δημιουργήσετε πολλές παρουσίες συνομιλίας στην ίδια σελίδα
- **Συντηρησιμότητα**: Ευκολότερος εντοπισμός σφαλμάτων και τροποποίηση συγκεκριμένων λειτουργιών
- **Επαγγελματικό πρότυπο**: Αυτό το μοτίβο χρησιμοποιείται σε πλαίσια όπως τα React, Vue και Angular

Δημιουργήστε `app.js` με αυτήν τη σύγχρονη, καλά δομημένη JavaScript:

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

#### Κατανόηση κάθε έννοιας JavaScript

**Δομή κλάσης ES6**:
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

**Async/Μοτίβο Await**:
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

**Προγραμματισμός με γνώμονα τα συμβάντα**:
Αντί να ελέγχουμε συνεχώς αν συνέβη κάτι, «ακούμε» τα συμβάντα:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**Χειρισμός DOM**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### Ασφάλεια και βέλτιστες πρακτικές

**Αποτροπή XSS**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**Γιατί έχει σημασία**: Αν ένας χρήστης πληκτρολογήσει `<script>alert('hack')</script>`, αυτή η συνάρτηση διασφαλίζει ότι θα εμφανιστεί ως κείμενο και όχι ότι θα εκτελεστεί ως κώδικας.

**Χειρισμός σφαλμάτων**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**Παράγοντες εμπειρίας χρήστη**:
- **Αισιόδοξη διεπαφή χρήστη**: Προσθέστε αμέσως το μήνυμα του χρήστη, χωρίς να περιμένετε την απόκριση του διακομιστή
- **Καταστάσεις φόρτωσης**: Απενεργοποιήστε τα κουμπιά και εμφανίστε «Αποστολή...» όσο περιμένετε
- **Αυτόματη κύλιση**: Διατηρείτε ορατά τα πιο πρόσφατα μηνύματα
- **Επικύρωση εισόδου**: Μην στέλνετε κενά μηνύματα
- **Συντομεύσεις πληκτρολογίου**: Το πλήκτρο Enter στέλνει μηνύματα (όπως στις πραγματικές εφαρμογές συνομιλίας)

#### Κατανόηση της ροής της εφαρμογής

1. **Φορτώνεται η σελίδα** → `DOMContentLoaded` ενεργοποιείται το συμβάν → `new ChatApp()` δημιουργείται
2. **Εκτελείται ο κατασκευαστής** → Λαμβάνει αναφορές στα στοιχεία DOM → Ρυθμίζει τους ακροατές συμβάντων
3. **Ο χρήστης πληκτρολογεί μήνυμα** → Πατά Enter ή κάνει κλικ στην Αποστολή → `handleSubmit` εκτελείται
4. **handleSubmit** → Επικυρώνει την είσοδο → Εμφανίζει κατάσταση φόρτωσης → Καλεί το API
5. **Αποκρίνεται το API** → Προστίθεται μήνυμα AI στη συνομιλία → Ενεργοποιείται ξανά η διεπαφή
6. **Έτοιμο για το επόμενο μήνυμα** → Ο χρήστης μπορεί να συνεχίσει τη συνομιλία

Αυτή η αρχιτεκτονική είναι επεκτάσιμη — μπορείτε εύκολα να προσθέσετε λειτουργίες όπως επεξεργασία μηνυμάτων, μεταφορτώσεις αρχείων ή πολλά νήματα συνομιλιών, χωρίς να ξαναγράψετε τη βασική δομή.

### 🎯 Παιδαγωγική ανασκόπηση: Σύγχρονη αρχιτεκτονική frontend

**Κατανόηση της αρχιτεκτονικής**: Υλοποιήσατε μια ολοκληρωμένη εφαρμογή μίας σελίδας χρησιμοποιώντας σύγχρονα μοτίβα JavaScript. Αυτό αποτελεί ανάπτυξη frontend επαγγελματικού επιπέδου.

**Βασικές έννοιες που κατακτήσατε**:
- **Αρχιτεκτονική κλάσεων ES6**: Οργανωμένη, συντηρήσιμη δομή κώδικα
- **Async/Μοτίβα Await**: Σύγχρονος ασύγχρονος προγραμματισμός
- **Προγραμματισμός με γνώμονα τα συμβάντα**: Σχεδιασμός προσαρμοζόμενης διεπαφής χρήστη
- **Βέλτιστες πρακτικές ασφάλειας**: Αποτροπή XSS και επικύρωση εισόδου

**Σύνδεση με τον κλάδο**: Τα μοτίβα που μάθατε (αρχιτεκτονική βασισμένη σε κλάσεις, ασύγχρονες λειτουργίες, χειρισμός DOM) αποτελούν τη βάση σύγχρονων πλαισίων όπως τα React, Vue και Angular. Χτίζετε με την ίδια αρχιτεκτονική σκέψη που χρησιμοποιείται σε εφαρμογές παραγωγής.

**Ερώτηση προβληματισμού**: Πώς θα επεκτείνατε αυτήν την εφαρμογή συνομιλίας ώστε να διαχειρίζεται πολλές συνομιλίες ή τον έλεγχο ταυτότητας χρηστών; Σκεφτείτε τις απαιτούμενες αρχιτεκτονικές αλλαγές και πώς θα εξελισσόταν η δομή των κλάσεων.

### Διαμόρφωση της διεπαφής συνομιλίας

Τώρα ας δημιουργήσουμε μια σύγχρονη, οπτικά ελκυστική διεπαφή συνομιλίας με CSS. Η καλή διαμόρφωση κάνει την εφαρμογή σας να φαίνεται επαγγελματική και βελτιώνει τη συνολική εμπειρία χρήστη. Θα χρησιμοποιήσουμε σύγχρονες δυνατότητες CSS, όπως Flexbox, CSS Grid και προσαρμοσμένες ιδιότητες, για έναν προσαρμοζόμενο και προσβάσιμο σχεδιασμό.

Δημιουργήστε `styles.css` με αυτούς τους ολοκληρωμένους κανόνες στυλ:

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

**Κατανόηση της αρχιτεκτονικής CSS:**
- **Χρησιμοποιεί** προσαρμοσμένες ιδιότητες CSS (μεταβλητές) για συνεπή θεματοποίηση και εύκολη συντήρηση
- **Υλοποιεί** διάταξη Flexbox για προσαρμοζόμενο σχεδιασμό και σωστή στοίχιση
- **Περιλαμβάνει** ομαλές κινούμενες μεταβάσεις για την εμφάνιση μηνυμάτων, χωρίς να αποσπούν την προσοχή
- **Παρέχει** οπτική διάκριση μεταξύ μηνυμάτων χρηστών, απαντήσεων AI και καταστάσεων σφάλματος
- **Υποστηρίζει** προσαρμοζόμενο σχεδιασμό που λειτουργεί τόσο σε υπολογιστές όσο και σε κινητές συσκευές
- **Λαμβάνει υπόψη** την προσβασιμότητα με προτιμήσεις μειωμένης κίνησης και κατάλληλους λόγους αντίθεσης
- **Προσφέρει** υποστήριξη σκοτεινής λειτουργίας, βάσει των προτιμήσεων του συστήματος του χρήστη

### Ρύθμιση της διεύθυνσης URL του backend

Αν ακολουθείτε την περιήγηση με βάση τις κλάσεις, ορίστε τη διεύθυνση του backend στον κατασκευαστή:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**Εύρεση της διεύθυνσης URL του backend:**
- **Τοπική ανάπτυξη**: Χρησιμοποιήστε `http://localhost:5000` αν εκτελείτε το frontend και το backend τοπικά
- **Codespaces**: Η παραπάνω προώθηση ιδιωτικής θύρας χρησιμοποιεί την ίδια διεύθυνση. Το [παρεχόμενο frontend](../../../9-chat-project/solution/frontend/app.js) χρησιμοποιεί ένα `const BASE_URL` αντί για ιδιότητα κλάσης· η προεπιλεγμένη τιμή του είναι ήδη σωστή.
- **Παραγωγή**: Αντικαταστήστε το με τον πραγματικό σας τομέα κατά την ανάπτυξη σε υπηρεσία φιλοξενίας

> 💡 **Συμβουλή δοκιμής**: Μπορείτε να δοκιμάσετε απευθείας το backend μεταβαίνοντας στη ρίζα της διεύθυνσης URL στο πρόγραμμα περιήγησής σας. Θα πρέπει να δείτε το μήνυμα καλωσορίσματος του διακομιστή FastAPI.



## Δοκιμή και ανάπτυξη

Τώρα που έχετε δημιουργήσει τα στοιχεία frontend και backend, ας δοκιμάσουμε αν λειτουργούν όλα μαζί και ας εξερευνήσουμε επιλογές ανάπτυξης, ώστε να μοιραστείτε τον βοηθό συνομιλίας σας με άλλους.

### Ροή εργασίας τοπικών δοκιμών

Ακολουθήστε αυτά τα βήματα για να δοκιμάσετε ολόκληρη την εφαρμογή σας:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**Διαδικασία δοκιμής βήμα προς βήμα:**

1. **Εκκινήστε τον διακομιστή backend**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **Επαληθεύστε ότι λειτουργεί το API**:
   - Ανοίξτε `http://localhost:5000` στο πρόγραμμα περιήγησής σας
   - Θα πρέπει να δείτε το μήνυμα καλωσορίσματος του διακομιστή FastAPI

3. **Ανοίξτε το frontend**:
   - Μεταβείτε στον κατάλογο του frontend
   - Ανοίξτε `index.html` στο πρόγραμμα περιήγησής σας
   - Ή χρησιμοποιήστε την επέκταση Live Server του VS Code για καλύτερη εμπειρία ανάπτυξης

4. **Δοκιμάστε τη λειτουργία συνομιλίας**:
   - Πληκτρολογήστε ένα μήνυμα στο πεδίο εισαγωγής
   - Κάντε κλικ στην επιλογή «Αποστολή» ή πατήστε Enter
   - Επαληθεύστε ότι το AI αποκρίνεται κατάλληλα
   - Ελέγξτε την κονσόλα του προγράμματος περιήγησης για τυχόν σφάλματα JavaScript

### Αντιμετώπιση συνηθισμένων προβλημάτων

| Πρόβλημα | Συμπτώματα | Λύση |
|---------|----------|----------|
| **Σφάλμα CORS** | Το frontend δεν μπορεί να συνδεθεί με το backend | Βεβαιωθείτε ότι το FastAPI CORSMiddleware έχει ρυθμιστεί σωστά |
| **Σφάλμα κλειδιού API** | Αποκρίσεις 401 Unauthorized | Ελέγξτε τη `LLM_API_KEY` μεταβλητή περιβάλλοντος |
| **Άρνηση σύνδεσης** | Σφάλματα δικτύου στο frontend | Επαληθεύστε τη διεύθυνση URL του backend και ότι εκτελείται ο διακομιστής FastAPI |
| **Δεν υπάρχει απόκριση AI** | Κενές αποκρίσεις ή αποκρίσεις σφάλματος | Ελέγξτε τα αρχεία καταγραφής του backend για προβλήματα ορίων χρήσης API ή ελέγχου ταυτότητας |

**Συνήθη βήματα εντοπισμού σφαλμάτων:**
- **Ελέγχει** την κονσόλα των Εργαλείων προγραμματιστή του προγράμματος περιήγησης για σφάλματα JavaScript
- **Επαληθεύει** ότι η καρτέλα Δίκτυο εμφανίζει επιτυχημένα αιτήματα και αποκρίσεις API
- **Εξετάζει** την έξοδο τερματικού του backend για σφάλματα Python ή προβλήματα API
- **Επιβεβαιώνει** ότι οι μεταβλητές περιβάλλοντος έχουν φορτωθεί και είναι προσβάσιμες

## 📈 Το χρονοδιάγραμμα κατάκτησης της ανάπτυξης εφαρμογών AI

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

**🎓 Ορόσημο αποφοίτησης**: Δημιουργήσατε με επιτυχία μια ολοκληρωμένη εφαρμογή με AI, χρησιμοποιώντας τις ίδιες τεχνολογίες και αρχιτεκτονικά μοτίβα που υποστηρίζουν τους σύγχρονους βοηθούς AI. Αυτές οι δεξιότητες συνδυάζουν την παραδοσιακή ανάπτυξη ιστού με την προηγμένη ενσωμάτωση AI.

**🔄 Δυνατότητες επόμενου επιπέδου**:
- Έτοιμοι να εξερευνήσετε προηγμένα πλαίσια AI (LangChain, LangGraph)
- Προετοιμασμένοι να δημιουργήσετε πολυτροπικές εφαρμογές AI (κείμενο, εικόνα, φωνή)
- Εξοπλισμένοι για την υλοποίηση διανυσματικών βάσεων δεδομένων και συστημάτων ανάκτησης
- Έχετε πλέον τις βάσεις για μηχανική μάθηση και προσαρμογή μοντέλων AI

## Πρόκληση GitHub Copilot Agent 🚀

Χρησιμοποιήστε τη λειτουργία Agent για να ολοκληρώσετε την ακόλουθη πρόκληση:

**Περιγραφή:** Βελτιώστε τον βοηθό συνομιλίας προσθέτοντας ιστορικό συνομιλιών και διατήρηση μηνυμάτων. Αυτή η πρόκληση θα σας βοηθήσει να κατανοήσετε πώς να διαχειρίζεστε την κατάσταση σε εφαρμογές συνομιλίας και να υλοποιείτε αποθήκευση δεδομένων για καλύτερη εμπειρία χρήστη.

**Προτροπή:** Τροποποιήστε την εφαρμογή συνομιλίας ώστε να περιλαμβάνει ιστορικό συνομιλιών που διατηρείται μεταξύ συνεδριών. Προσθέστε λειτουργία αποθήκευσης μηνυμάτων συνομιλίας στον τοπικό χώρο αποθήκευσης, εμφάνισης του ιστορικού συνομιλιών κατά τη φόρτωση της σελίδας και ένα κουμπί «Εκκαθάριση ιστορικού». Επίσης, υλοποιήστε ενδείξεις πληκτρολόγησης και χρονικές σημάνσεις μηνυμάτων, ώστε η συνομιλία να φαίνεται πιο ρεαλιστική.

Μάθετε περισσότερα για τη [λειτουργία Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) εδώ.

## Εργασία: Δημιουργήστε τον προσωπικό σας βοηθό AI

Τώρα θα δημιουργήσετε τη δική σας υλοποίηση βοηθού AI. Αντί να αντιγράψετε απλώς τον κώδικα του οδηγού, έχετε την ευκαιρία να εφαρμόσετε τις έννοιες, δημιουργώντας κάτι που αντανακλά τα δικά σας ενδιαφέροντα και τις ανάγκες σας.

### Απαιτήσεις έργου

Ας οργανώσουμε το έργο σας με μια καθαρή, τακτοποιημένη δομή:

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

### Βασικές εργασίες υλοποίησης

**Ανάπτυξη backend:**
- **Πάρτε** τον κώδικα FastAPI μας και προσαρμόστε τον στα μέτρα σας
- **Δημιουργήστε** μια μοναδική προσωπικότητα AI — ίσως έναν χρήσιμο βοηθό μαγειρικής, έναν δημιουργικό συνεργάτη γραφής ή έναν συνοδοιπόρο στη μελέτη;
- **Προσθέστε** καλό χειρισμό σφαλμάτων, ώστε η εφαρμογή σας να μη σταματά να λειτουργεί όταν προκύπτουν προβλήματα
- **Γράψτε** σαφή τεκμηρίωση για όποιον θέλει να κατανοήσει τη λειτουργία του API σας

**Ανάπτυξη frontend:**
- **Δημιουργήστε** μια διεπαφή συνομιλίας που είναι εύχρηστη και φιλόξενη
- **Γράψτε** καθαρή, σύγχρονη JavaScript που θα χαίρεστε να δείχνετε σε άλλους προγραμματιστές
- **Σχεδιάστε** προσαρμοσμένη εμφάνιση που αντανακλά την προσωπικότητα του AI σας — διασκεδαστική και πολύχρωμη; Καθαρή και μινιμαλιστική; Η επιλογή είναι δική σας!
- **Βεβαιωθείτε** ότι λειτουργεί άψογα τόσο σε τηλέφωνα όσο και σε υπολογιστές

**Απαιτήσεις εξατομίκευσης:**
- **Επιλέξτε** ένα μοναδικό όνομα και προσωπικότητα για τον βοηθό AI σας — ίσως κάτι που αντανακλά τα ενδιαφέροντά σας ή τα προβλήματα που θέλετε να λύσετε
- **Προσαρμόστε** τον οπτικό σχεδιασμό ώστε να ταιριάζει με το ύφος του βοηθού σας
- **Γράψτε** ένα ελκυστικό μήνυμα καλωσορίσματος που θα κάνει τους ανθρώπους να θέλουν να ξεκινήσουν συνομιλία
- **Δοκιμάστε** τον βοηθό σας με διαφορετικούς τύπους ερωτήσεων για να δείτε πώς αποκρίνεται

### Ιδέες για βελτιώσεις (Προαιρετικό)

Θέλετε να αναβαθμίσετε το έργο σας; Ακολουθούν μερικές διασκεδαστικές ιδέες για εξερεύνηση:

| Λειτουργία | Περιγραφή | Δεξιότητες που θα εξασκήσετε |
|---------|-------------|------------------------|
| **Ιστορικό μηνυμάτων** | Διατηρήστε τις συνομιλίες ακόμη και μετά την ανανέωση της σελίδας | Χρήση localStorage, χειρισμός JSON |
| **Ενδείξεις πληκτρολόγησης** | Εμφανίστε «Το AI πληκτρολογεί...» όσο περιμένετε απαντήσεις | Κινούμενα εφέ CSS, ασύγχρονος προγραμματισμός |
| **Χρονικές σημάνσεις μηνυμάτων** | Εμφανίστε πότε στάλθηκε κάθε μήνυμα | Μορφοποίηση ημερομηνίας/και ώρας, σχεδιασμός εμπειρίας χρήστη |
| **Εξαγωγή συνομιλίας** | Επιτρέψτε στους χρήστες να κατεβάζουν τη συνομιλία τους | Χειρισμός αρχείων, εξαγωγή δεδομένων |
| **Εναλλαγή θέματος** | Εναλλαγή φωτεινής/και σκοτεινής λειτουργίας | Μεταβλητές CSS, προτιμήσεις χρήστη |
| **Φωνητική εισαγωγή** | Προσθέστε λειτουργία μετατροπής ομιλίας σε κείμενο | Web API, προσβασιμότητα |

### Δοκιμές και τεκμηρίωση

**Διασφάλιση ποιότητας:**
- **Δοκιμάστε** την εφαρμογή σας με διάφορους τύπους εισόδου και οριακές περιπτώσεις
- **Επαληθεύστε** ότι ο σχεδιασμός προσαρμόζεται σωστά σε διαφορετικά μεγέθη οθόνης
- **Ελέγξτε** την προσβασιμότητα με πλοήγηση μέσω πληκτρολογίου και προγράμματα ανάγνωσης οθόνης
- **Επικυρώστε** ότι τα HTML και CSS συμμορφώνονται με τα πρότυπα

**Απαιτήσεις τεκμηρίωσης:**
- **Συντάξτε** ένα README.md που να εξηγεί το έργο σας και τον τρόπο εκτέλεσής του
- **Συμπεριλάβετε** στιγμιότυπα οθόνης της διεπαφής συνομιλίας σας σε λειτουργία
- **Καταγράψτε** τυχόν μοναδικές λειτουργίες ή προσαρμογές που προσθέσατε
- **Παρέχετε** σαφείς οδηγίες εγκατάστασης για άλλους προγραμματιστές

### Οδηγίες υποβολής

**Παραδοτέα έργου:**
1. Ολοκληρωμένος φάκελος έργου με όλο τον πηγαίο κώδικα
2. README.md με περιγραφή του έργου και οδηγίες εγκατάστασης
3. Στιγμιότυπα οθόνης που δείχνουν τον βοηθό συνομιλίας σας σε λειτουργία
4. Σύντομος προβληματισμός σχετικά με όσα μάθατε και τις προκλήσεις που αντιμετωπίσατε

**Κριτήρια αξιολόγησης:**
- **Λειτουργικότητα**: Λειτουργεί ο βοηθός συνομιλίας όπως αναμένεται;
- **Ποιότητα κώδικα**: Είναι ο κώδικας καλά οργανωμένος, σχολιασμένος και εύκολα συντηρήσιμος;
- **Σχεδιασμός**: Είναι η διεπαφή οπτικά ελκυστική και φιλική προς τον χρήστη;
- **Δημιουργικότητα**: Πόσο μοναδική και εξατομικευμένη είναι η υλοποίησή σας;
- **Τεκμηρίωση**: Είναι σαφείς και πλήρεις οι οδηγίες εγκατάστασης;

> 💡 **Συμβουλή επιτυχίας**: Ξεκινήστε πρώτα με τις βασικές απαιτήσεις και, όταν όλα λειτουργούν, προσθέστε βελτιώσεις. Εστιάστε στη δημιουργία μιας ολοκληρωμένης βασικής εμπειρίας πριν προσθέσετε προηγμένες λειτουργίες.

## Λύση

[Λύση](./solution/README.md)

## Προαιρετικές προκλήσεις

Είστε έτοιμοι να ανεβάσετε τον AI βοηθό σας στο επόμενο επίπεδο; Δοκιμάστε αυτές τις προηγμένες προκλήσεις, που θα εμβαθύνουν την κατανόησή σας για την ενσωμάτωση AI και την ανάπτυξη ιστού.

### Προσαρμογή προσωπικότητας

Η πραγματική μαγεία εμφανίζεται όταν δίνετε στον AI βοηθό σας μια μοναδική προσωπικότητα. Πειραματιστείτε με διαφορετικές προτροπές συστήματος για να δημιουργήσετε εξειδικευμένους βοηθούς:

**Παράδειγμα επαγγελματικού βοηθού:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**Παράδειγμα βοηθού δημιουργικής γραφής:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**Παράδειγμα τεχνικού μέντορα:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### Βελτιώσεις frontend

Μεταμορφώστε τη διεπαφή συνομιλίας σας με αυτές τις οπτικές και λειτουργικές βελτιώσεις:

**Προηγμένες λειτουργίες CSS:**
- **Υλοποιήστε** ομαλές κινήσεις και μεταβάσεις μηνυμάτων
- **Προσθέστε** προσαρμοσμένα σχέδια φυσαλίδων συνομιλίας με σχήματα και διαβαθμίσεις CSS
- **Δημιουργήστε** μια κινούμενη ένδειξη πληκτρολόγησης για όταν το AI «σκέφτεται»
- **Σχεδιάστε** αντιδράσεις με emoji ή ένα σύστημα αξιολόγησης μηνυμάτων

**Βελτιώσεις JavaScript:**
- **Προσθέστε** συντομεύσεις πληκτρολογίου (Ctrl+Enter για αποστολή, Escape για εκκαθάριση της εισόδου)
- **Υλοποιήστε** λειτουργία αναζήτησης και φιλτραρίσματος μηνυμάτων
- **Δημιουργήστε** λειτουργία εξαγωγής συνομιλίας (λήψη ως κείμενο ή JSON)
- **Προσθέστε** αυτόματη αποθήκευση στο localStorage για να αποτρέψετε την απώλεια μηνυμάτων

### Προηγμένη ενσωμάτωση AI

**Πολλαπλές προσωπικότητες AI:**
- **Δημιουργήστε** ένα αναπτυσσόμενο μενού για εναλλαγή μεταξύ διαφορετικών προσωπικοτήτων AI
- **Αποθηκεύστε** την προτιμώμενη προσωπικότητα του χρήστη στο localStorage
- **Υλοποιήστε** εναλλαγή περιβάλλοντος που διατηρεί τη ροή της συνομιλίας

**Έξυπνες λειτουργίες απάντησης:**
- **Προσθέστε** επίγνωση του πλαισίου της συνομιλίας (Το AI θυμάται προηγούμενα μηνύματα)
- **Υλοποιήστε** έξυπνες προτάσεις με βάση το θέμα της συνομιλίας
- **Δημιουργήστε** κουμπιά γρήγορης απάντησης για συχνές ερωτήσεις

> 🎯 **Στόχος μάθησης**: Αυτές οι προαιρετικές προκλήσεις θα σας βοηθήσουν να κατανοήσετε προηγμένα μοτίβα ανάπτυξης ιστού και τεχνικές ενσωμάτωσης AI που χρησιμοποιούνται σε εφαρμογές παραγωγής.

## Σύνοψη και επόμενα βήματα

Συγχαρητήρια! Δημιουργήσατε με επιτυχία από το μηδέν έναν ολοκληρωμένο βοηθό συνομιλίας με τεχνολογία AI. Αυτό το έργο σάς έδωσε πρακτική εμπειρία με σύγχρονες τεχνολογίες ανάπτυξης ιστού και ενσωμάτωσης AI — δεξιότητες που αποκτούν ολοένα μεγαλύτερη αξία στο σημερινό τεχνολογικό τοπίο.

### Τι καταφέρατε

Σε αυτό το μάθημα, εξοικειωθήκατε με αρκετές βασικές τεχνολογίες και έννοιες:

**Ανάπτυξη backend:**
- **Ενσωματώσατε** έναν πάροχο μοντέλου AI (το Microsoft Foundry ή το Ollama) για λειτουργίες AI
- **Δημιουργήσατε** ένα RESTful API με χρήση του FastAPI και κατάλληλη διαχείριση σφαλμάτων
- **Υλοποιήσατε** ασφαλή έλεγχο ταυτότητας με χρήση μεταβλητών περιβάλλοντος
- **Ρυθμίσατε** το CORS για αιτήματα μεταξύ διαφορετικών προελεύσεων ανάμεσα στο frontend και το backend

**Ανάπτυξη frontend:**
- **Δημιουργήσατε** μια προσαρμοστική διεπαφή συνομιλίας με χρήση σημασιολογικού HTML
- **Υλοποιήσατε** σύγχρονο JavaScript με async/await και αρχιτεκτονική βασισμένη σε κλάσεις
- **Σχεδιάσατε** ένα ελκυστικό περιβάλλον χρήστη με CSS Grid, Flexbox και κινούμενα εφέ
- **Προσθέσατε** λειτουργίες προσβασιμότητας και αρχές προσαρμοστικού σχεδιασμού

**Ενσωμάτωση πλήρους στοίβας:**
- **Συνδέσατε** το frontend και το backend μέσω κλήσεων HTTP API
- **Διαχειριστήκατε** αλληλεπιδράσεις χρήστη σε πραγματικό χρόνο και ασύγχρονη ροή δεδομένων
- **Υλοποιήσατε** διαχείριση σφαλμάτων και ενημέρωση του χρήστη σε όλη την εφαρμογή
- **Δοκιμάσατε** ολόκληρη τη ροή εργασίας της εφαρμογής, από την είσοδο του χρήστη έως την απάντηση του AI

### Βασικά μαθησιακά αποτελέσματα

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

Αυτό το έργο σάς εισήγαγε στις βασικές αρχές της δημιουργίας εφαρμογών με τεχνολογία AI, οι οποίες αποτελούν το μέλλον της ανάπτυξης ιστού. Τώρα κατανοείτε πώς να ενσωματώνετε δυνατότητες AI σε παραδοσιακές εφαρμογές ιστού, δημιουργώντας ελκυστικές εμπειρίες χρήστη που μοιάζουν έξυπνες και ανταποκρίνονται άμεσα.

### Επαγγελματικές εφαρμογές

Οι δεξιότητες που αναπτύξατε σε αυτό το μάθημα εφαρμόζονται άμεσα σε σύγχρονες επαγγελματικές διαδρομές ανάπτυξης λογισμικού:

- **Ανάπτυξη ιστού πλήρους στοίβας** με χρήση σύγχρονων πλαισίων και API
- **Ενσωμάτωση AI** σε εφαρμογές ιστού και κινητές εφαρμογές
- **Σχεδιασμός και ανάπτυξη API** για αρχιτεκτονικές μικροϋπηρεσιών
- **Ανάπτυξη διεπαφών χρήστη** με έμφαση στην προσβασιμότητα και τον προσαρμοστικό σχεδιασμό
- **Πρακτικές DevOps** συμπεριλαμβανομένης της ρύθμισης περιβάλλοντος και της ανάπτυξης

### Συνεχίζοντας το ταξίδι σας στην ανάπτυξη AI

**Επόμενα βήματα μάθησης:**
- **Εξερευνήστε** πιο προηγμένα μοντέλα και API AI (GPT-4, Claude, Gemini)
- **Μάθετε** τεχνικές μηχανικής προτροπών για καλύτερες απαντήσεις AI
- **Μελετήστε** τον σχεδιασμό συνομιλιών και τις αρχές εμπειρίας χρήστη για chatbot
- **Ερευνήστε** την ασφάλεια AI, την ηθική και τις υπεύθυνες πρακτικές ανάπτυξης AI
- **Δημιουργήστε** πιο σύνθετες εφαρμογές με μνήμη συνομιλίας και επίγνωση του πλαισίου

**Ιδέες για προηγμένα έργα:**
- Αίθουσες συνομιλίας πολλών χρηστών με εποπτεία AI
- Chatbot εξυπηρέτησης πελατών με τεχνολογία AI
- Βοηθοί εκπαιδευτικής διδασκαλίας με εξατομικευμένη μάθηση
- Συνεργάτες δημιουργικής γραφής με διαφορετικές προσωπικότητες AI
- Βοηθοί τεχνικής τεκμηρίωσης για προγραμματιστές

## Ξεκινώντας με το GitHub Codespaces

Θέλετε να δοκιμάσετε αυτό το έργο σε ένα περιβάλλον ανάπτυξης στο cloud; Το GitHub Codespaces παρέχει ένα πλήρες περιβάλλον ανάπτυξης στο πρόγραμμα περιήγησής σας, ιδανικό για πειραματισμό με εφαρμογές AI χωρίς να απαιτείται τοπική εγκατάσταση.

### Ρύθμιση του περιβάλλοντος ανάπτυξης

**Βήμα 1: Δημιουργία από πρότυπο**
- **Μεταβείτε** στο [αποθετήριο Web Dev For Beginners](https://github.com/microsoft/Web-Dev-For-Beginners)
- **Κάντε κλικ** στην επιλογή «Use this template» στην επάνω δεξιά γωνία (βεβαιωθείτε ότι έχετε συνδεθεί στο GitHub)

![Διεπαφή δημιουργίας από πρότυπο, όπου εμφανίζεται το πράσινο κουμπί «Use this template»](../../../translated_images/el/template.67ad477109d29a2b.webp)

**Βήμα 2: Εκκίνηση του Codespaces**
- **Ανοίξτε** το αποθετήριο που μόλις δημιουργήσατε
- **Κάντε κλικ** στο πράσινο κουμπί «Code» και επιλέξτε «Codespaces»
- **Επιλέξτε** «Create codespace on main» για να ξεκινήσετε το περιβάλλον ανάπτυξης

![Διεπαφή δημιουργίας Codespace με επιλογές για την εκκίνηση περιβάλλοντος ανάπτυξης στο cloud](../../../translated_images/el/codespace.bcecbdf5d2747d3d.webp)

**Βήμα 3: Ρύθμιση περιβάλλοντος**
Μόλις φορτωθεί το Codespace, θα έχετε πρόσβαση στα εξής:
- **Προεγκατεστημένα** Python, Node.js και όλα τα απαραίτητα εργαλεία ανάπτυξης
- **Διεπαφή VS Code** με επεκτάσεις για ανάπτυξη ιστού
- **Πρόσβαση σε τερματικό** για την εκτέλεση διακομιστών backend και frontend
- **Προώθηση θυρών** για τη δοκιμή των εφαρμογών σας

**Βήμα 4: Προσθήκη ρυθμίσεων παρόχου AI**
Το Codespaces δεν σας παρέχει κλειδί AI. Προσθέστε `LLM_BASE_URL`, `LLM_API_KEY` και `LLM_MODEL` ως [μυστικά Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) ή τοποθετήστε τα στο `.env` αρχείο του backend σας. Αν χρησιμοποιείτε το Ollama, πρέπει να εκτελείται στο ίδιο περιβάλλον με το backend σας, επομένως το Microsoft Foundry είναι συνήθως απλούστερη επιλογή σε ένα Codespace.

**Τι παρέχει το Codespaces:**
- **Εξαλείφει** τα προβλήματα ρύθμισης και διαμόρφωσης τοπικού περιβάλλοντος
- **Παρέχει** ένα συνεπές περιβάλλον ανάπτυξης σε διαφορετικές συσκευές
- **Περιλαμβάνει** προδιαμορφωμένα εργαλεία και επεκτάσεις για ανάπτυξη ιστού
- **Προσφέρει** απρόσκοπτη ενσωμάτωση με το GitHub για έλεγχο εκδόσεων και συνεργασία

> 🚀 **Χρήσιμη συμβουλή**: Το Codespaces είναι ιδανικό για την εκμάθηση και τη δημιουργία πρωτοτύπων εφαρμογών AI, καθώς διαχειρίζεται αυτόματα όλη την περίπλοκη ρύθμιση περιβάλλοντος, επιτρέποντάς σας να εστιάσετε στην κατασκευή και τη μάθηση αντί στην αντιμετώπιση προβλημάτων διαμόρφωσης.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->