# Εκτέλεση κώδικα

## Ρύθμιση

Χρησιμοποιήστε Python 3.12 ή νεότερη έκδοση. Ανοίξτε ένα τερματικό σε αυτόν τον φάκελο και δημιουργήστε ένα εικονικό περιβάλλον. Σε macOS ή Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

Στα Windows, εκτελέστε `py -3 -m venv venv`, έπειτα `.\venv\Scripts\Activate.ps1` στο PowerShell ή `venv\Scripts\activate.bat` στη γραμμή εντολών.

## Εγκατάσταση εξαρτήσεων

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Επιλογή παρόχου μοντέλου AI

Δημιουργήστε ένα `.env` αρχείο σε αυτόν τον φάκελο με τις ρυθμίσεις του παρόχου σας. Δείτε την ενότητα [Επιλογή παρόχου μοντέλου AI](../../../README.md#choosing-an-ai-model-provider) για να μάθετε πώς να τις αποκτήσετε. Για να δοκιμάσετε το frontend και το backend χωρίς συνδρομή ή λήψη μοντέλου, ακολουθήστε την [άσκηση τοπικής ηχούς](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) και χρησιμοποιήστε τις τρεις δοκιμαστικές τιμές της.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (δωρεάν, εκτελείται στον υπολογιστή σας):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## Εκτέλεση API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## Δοκιμή API

Επισκεφθείτε τη διαδραστική τεκμηρίωση API στη διεύθυνση: `http://localhost:5000/docs`

## Εκτέλεση frontend

Αφήστε το backend να εκτελείται και ακολουθήστε τις [οδηγίες για το frontend](../../frontend/README.md) σε ένα δεύτερο τερματικό. Με τις προεπιλεγμένες τοπικές θύρες, δεν χρειάζεται να επεξεργαστείτε κανένα αρχείο JavaScript.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->