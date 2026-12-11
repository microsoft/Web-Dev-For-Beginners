# Δοκιμές μαθημάτων

Αυτοματοποιημένοι έλεγχοι για κάθε μάθημα. Βρίσκονται εδώ, όχι στους φακέλους των μαθημάτων, ώστε ο κώδικας που ανοίγουν οι εκπαιδευόμενοι να μην περιλαμβάνει εργαλεία δοκιμών.

| Τι | Εργαλείο | Πού |
|---|---|---|
| Έλεγχοι προγράμματος περιήγησης: φόρτωση σελίδας, χωρίς σφάλματα κονσόλας, λειτουργεί η βασική αλληλεπίδραση | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Backend Python με την κλήση LLM αντικατεστημένη από ένα τοπικό ψεύτικο αντικείμενο | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Κανόνες μορφοποίησης Markdown που αλλάζουν τον τρόπο απόδοσης μιας σελίδας | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| Σύνδεσμοι μεταξύ αρχείων στο αποθετήριο | [lychee](https://lychee.cli.rs/) | εκτελείται από το CI |
| Ποια μαθήματα υπάρχουν και πώς τα εκτελεί το CI | | `lessons.json` |

Η [ροή εργασίας CI των μαθημάτων](../../../.github/workflows/lesson-ci.yml) εκτελεί αυτούς τους ελέγχους σε κάθε pull request για τα μαθήματα που άλλαξαν, καθώς και για κάθε μάθημα κάθε Δευτέρα. Η **σύνοψη CI** εργασία εμφανίζει πίνακα επιτυχίας/αποτυχίας για κάθε μάθημα.

## Εκτέλεση των δοκιμών στον υπολογιστή σας

Χρειάζεστε [Node.js](https://nodejs.org/) 26 (την τρέχουσα έκδοση LTS) και, για τα μαθήματα Python, Python 3.12 ή νεότερη έκδοση. Οι εντολές λειτουργούν σε PowerShell, Command Prompt, Terminal του macOS και κελύφη Linux.

```bash
cd tests
npm ci
npx playwright install chromium
```

Ορισμένα μαθήματα πρέπει να εγκατασταθούν ή να δημιουργηθούν πριν εκτελεστεί η δοκιμή προγράμματος περιήγησης:

| Μάθημα | Εκτέλεση πρώτα (από τη ρίζα του αποθετηρίου) |
|---|---|
| `5-browser-extension` | `npm ci` και `npm run build` στο `5-browser-extension/start` και `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` στο `7-bank-project/api` |
| `quiz-app` | `npm ci` και `npm run build` στο `quiz-app` |
| `memory-game` | `npm ci` και `npm run build` στο `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Στη συνέχεια, από τον `tests` φάκελο:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Μαθήματα Python, από τη ρίζα του αποθετηρίου:

```bash
python -m pytest tests/python -m "not live"
```

Έλεγχος lint Markdown και τοπικών συνδέσμων για ένα μάθημα, από τη ρίζα του αποθετηρίου:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Εγκαταστήστε το lychee από τη σελίδα [εκδόσεων](https://github.com/lycheeverse/lychee/releases). Η εργασία Docsify ελέγχει επίσης τους οδηγούς της ρίζας, τα πρότυπα Markdown του GitHub και αυτό το README· οι μεταφράσεις που δημιουργούνται αυτόματα εξαιρούνται. Η δοκιμή προγράμματος περιήγησης ανοίγει τα βασικά μαθήματα από την πλαϊνή γραμμή και ελέγχει τους συνδέσμους των κουίζ τους σε σχέση με τη σειρά του μαθήματος.

### Δοκιμές που καλούν πραγματικό LLM

Οι δοκιμές με την ένδειξη `live` στέλνουν ένα πραγματικό αίτημα σε ένα endpoint συμβατό με OpenAI. Παραλείπονται εκτός αν έχουν οριστεί και οι τρεις μεταβλητές περιβάλλοντος:

| Μεταβλητή | Παράδειγμα |
|---|---|
| `LLM_API_KEY` | το κλειδί σας (μην το υποβάλετε ποτέ) |
| `LLM_BASE_URL` | του endpoint `/v1` βασική διεύθυνση URL |
| `LLM_MODEL` | ένα όνομα μοντέλου που εξυπηρετεί αυτό το endpoint |

```bash
python -m pytest tests/python -m live -rs
```

Το CI τις εκτελεί μόνο στο εβδομαδιαίο πρόγραμμα και σε χειροκίνητες εκτελέσεις, ποτέ σε pull requests. Για να τις ενεργοποιήσετε, προσθέστε ένα μυστικό αποθετηρίου `LLM_API_KEY` και μεταβλητές αποθετηρίου `LLM_BASE_URL` και `LLM_MODEL`. Χωρίς αυτές, οι δοκιμές αναφέρουν «παραλείφθηκε», όχι «απέτυχε».

### Δοκιμές προγράμματος περιήγησης που καλούν πραγματικό API

Οι δοκιμές Playwright με ετικέτα `@live` χρησιμοποιούν το πραγματικό δίκτυο αντί για mocks. Η ζωντανή δοκιμή της επέκτασης προγράμματος περιήγησης ζητά από το δωρεάν [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) για την `SW1A` περιοχή του ταχυδρομικού κώδικα. Δεν χρειάζεται κλειδί και παραλείπεται εκτός αν `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

Στο Windows PowerShell, εκτελέστε `$env:LIVE_NETWORK = "1"` πρώτα και μετά `npx playwright test --grep @live`. Το CI τις εκτελεί στο εβδομαδιαίο πρόγραμμα και σε χειροκίνητες εκτελέσεις.

### Εργασία εκτός σύνδεσης

- Τα αρχεία CDN (Font Awesome, docsify) παρέχονται από `node_modules`, επομένως οι δοκιμές προγράμματος περιήγησης δεν χρειάζονται το διαδίκτυο. Κάθε έκδοση CDN που φορτώνει ένα μάθημα χρειάζεται ένα αντίστοιχο ψευδώνυμο στο `package.json`, για παράδειγμα `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Το Dependabot αγνοεί σκόπιμα αυτά τα ψευδώνυμα: ενημερώστε τα μαζί με το HTML του μαθήματος και το hash ακεραιότητας.
- Το παιχνίδι μνήμης χρησιμοποιεί γραμματοσειρές συστήματος, επομένως `npm run build` δεν χρειάζεται λήψη γραμματοσειράς μετά το `npm ci`.

## Προσθήκη δοκιμής για νέο μάθημα

1. Προσθέστε το μάθημα στο `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` καθορίζει ποια βήματα CI θα εκτελεστούν:

   | Τύπος | Εγκατάσταση | Έλεγχος lint κώδικα | Δημιουργία | Δοκιμές μονάδας | Δοκιμή προγράμματος περιήγησης |
   |---|---|---|---|---|---|
   | `content` (χωρίς κώδικα) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (τον ιστότοπο) | `npm ci` στη ρίζα | | `npm run convert` (το PDF μαθημάτων) | | ✓ |
   | `extension` | `npm ci` σε καθένα από τα `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` σε καθένα από τα `packages` | `npm run lint` (ESLint και Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` σε καθένα από τα `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` αρχείο στο `pytest` | αν `spec` έχει οριστεί |

   Κάθε μάθημα υποβάλλεται επίσης σε lint Markdown και έλεγχο συνδέσμων. Προαιρετικά πεδία: `packages` (φάκελοι έργου npm), `pytest` (ένα αρχείο στο `python/`), `markdown` (μοτίβα glob για έλεγχο lint, προεπιλογή `<path>/**/*.md`) και `watch` (μοτίβα glob που ενεργοποιούν το μάθημα, προεπιλογή `<path>/**`).

2. Γράψτε `specs/11-my-lesson.spec.ts`. Εισαγάγετε `test` και `expect` από `../helpers/fixtures`: το fixture αποτυγχάνει τη δοκιμή σε κάθε μη συλληφθέν σφάλμα ή σφάλμα κονσόλας και παρέχει τα αρχεία CDN τοπικά. Ελέγξτε ότι η σελίδα φορτώνεται και ότι λειτουργεί το κύριο στοιχείο που δημιουργεί το μάθημα. Χρησιμοποιήστε ως αφετηρία το πλησιέστερο υπάρχον spec.

3. Προσθέστε `'11-my-lesson/**'` στη λίστα push `paths` στο [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). Όλα τα PR ξεκινούν τη ροή εργασίας· το manifest επιλέγει μόνο τα μαθήματα που επηρεάζονται, ενώ ένα άσχετο PR ή ένα PR μόνο με μεταφράσεις εξακολουθεί να λαμβάνει **σύνοψη CI**.

4. Εκτελέστε το νέο spec τοπικά και, στη συνέχεια, ανοίξτε το pull request. Ο **πίνακας σύνοψης CI** εμφανίζει το μάθημά σας.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->