# Βασικά στοιχεία JavaScript: Πίνακες και βρόχοι

![Βασικά στοιχεία JavaScript - Πίνακες](../../../../translated_images/el/webdev101-js-arrays.439d7528b8a29455.webp)
> Σκίτσο από [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Arrays & Loops Adventure
    section Array Fundamentals
      Creating Arrays: 5: You
      Accessing Elements: 4: You
      Array Methods: 5: You
    section Loop Mastery
      For Loops: 4: You
      While Loops: 5: You
      Modern Syntax: 4: You
    section Data Processing
      Array + Loops: 5: You
      Real-world Applications: 4: You
      Performance Optimization: 5: You
```

## Κουίζ πριν από το μάθημα
[Κουίζ πριν από το μάθημα](https://ff-quizzes.netlify.app/web/quiz/13)

Αναρωτηθήκατε ποτέ πώς οι ιστότοποι παρακολουθούν τα προϊόντα στο καλάθι αγορών ή εμφανίζουν τη λίστα φίλων σας; Εδώ έρχονται οι πίνακες και οι βρόχοι. Οι πίνακες είναι σαν ψηφιακά δοχεία που περιέχουν πολλά στοιχεία πληροφοριών, ενώ οι βρόχοι σάς επιτρέπουν να εργάζεστε αποτελεσματικά με όλα αυτά τα δεδομένα, χωρίς επαναλαμβανόμενο κώδικα.

Μαζί, αυτές οι δύο έννοιες αποτελούν τη βάση για τον χειρισμό πληροφοριών στα προγράμματά σας. Θα μάθετε να περνάτε από τη χειροκίνητη καταγραφή κάθε βήματος στη δημιουργία έξυπνου και αποδοτικού κώδικα που μπορεί να επεξεργάζεται γρήγορα εκατοντάδες ή ακόμη και χιλιάδες στοιχεία.

Μέχρι το τέλος αυτού του μαθήματος, θα κατανοείτε πώς να εκτελείτε σύνθετες εργασίες με δεδομένα χρησιμοποιώντας μόλις λίγες γραμμές κώδικα. Ας εξερευνήσουμε αυτές τις βασικές έννοιες του προγραμματισμού.

[![Πίνακες](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Arrays")

[![Βρόχοι](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Loops")

> 🎥 Κάντε κλικ στις παραπάνω εικόνες για βίντεο σχετικά με τους πίνακες και τους βρόχους.

> Μπορείτε να παρακολουθήσετε αυτό το μάθημα στο [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Data Processing))
    Arrays
      Structure
        Square brackets syntax
        Zero-based indexing
        Dynamic sizing
      Operations
        push/pop
        shift/unshift
        indexOf/includes
      Types
        Numbers array
        Strings array
        Mixed types
    Loops
      For Loops
        Counting iterations
        Array processing
        Predictable flow
      While Loops
        Condition-based
        Unknown iterations
        User input
      Modern Syntax
        for...of
        forEach
        Functional methods
    Applications
      Data Analysis
        Statistics
        Filtering
        Transformations
      User Interfaces
        Lists
        Menus
        Galleries
```

## Πίνακες

Σκεφτείτε τους πίνακες σαν ένα ψηφιακό αρχειοστάσιο: αντί να αποθηκεύετε ένα έγγραφο σε κάθε συρτάρι, μπορείτε να οργανώσετε πολλά σχετικά στοιχεία σε ένα ενιαίο, δομημένο δοχείο. Με όρους προγραμματισμού, οι πίνακες σάς επιτρέπουν να αποθηκεύετε πολλές πληροφορίες σε ένα οργανωμένο σύνολο.

Είτε δημιουργείτε μια συλλογή φωτογραφιών, διαχειρίζεστε μια λίστα εργασιών είτε παρακολουθείτε τις υψηλότερες βαθμολογίες σε ένα παιχνίδι, οι πίνακες αποτελούν τη βάση για την οργάνωση δεδομένων. Ας δούμε πώς λειτουργούν.

✅ Οι πίνακες είναι παντού γύρω μας! Μπορείτε να σκεφτείτε ένα παράδειγμα πίνακα από την πραγματική ζωή, όπως μια διάταξη ηλιακών πάνελ;

### Δημιουργία πινάκων

Η δημιουργία ενός πίνακα είναι πανεύκολη — απλώς χρησιμοποιήστε αγκύλες!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**Τι συμβαίνει εδώ?**
Μόλις δημιουργήσατε ένα κενό δοχείο χρησιμοποιώντας αυτές τις αγκύλες `[]`. Σκεφτείτε το σαν ένα άδειο ράφι βιβλιοθήκης — είναι έτοιμο να φιλοξενήσει όποια βιβλία θέλετε να οργανώσετε εκεί.

Μπορείτε επίσης να συμπληρώσετε τον πίνακά σας με αρχικές τιμές από την αρχή:

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**Ενδιαφέροντα σημεία:**
- Μπορείτε να αποθηκεύσετε κείμενο, αριθμούς ή ακόμη και την τιμή true/και false στον ίδιο πίνακα
- Απλώς χωρίστε κάθε στοιχείο με κόμμα — πανεύκολο!
- Οι πίνακες είναι ιδανικοί για να διατηρείτε μαζί σχετικά δεδομένα

```mermaid
flowchart LR
    A["📦 Arrays"] --> B["Create [ ]"]
    A --> C["Store Multiple Items"]
    A --> D["Access by Index"]
    
    B --> B1["const arr = []"]
    B --> B2["const arr = [1,2,3]"]
    
    C --> C1["Numbers"]
    C --> C2["Strings"]
    C --> C3["Booleans"]
    C --> C4["Mixed Types"]
    
    D --> D1["arr[0] = first"]
    D --> D2["arr[1] = second"]
    D --> D3["arr[2] = third"]
    
    E["📊 Array Index"] --> E1["Index 0: First"]
    E --> E2["Index 1: Second"]
    E --> E3["Index 2: Third"]
    E --> E4["Index n-1: Last"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Δεικτοδότηση πινάκων

Να κάτι που μπορεί να σας φανεί παράξενο αρχικά: η αρίθμηση των στοιχείων στους πίνακες ξεκινά από το 0 και όχι από το 1. Αυτή η αρίθμηση από το μηδέν έχει τις ρίζες της στον τρόπο λειτουργίας της μνήμης των υπολογιστών — αποτελεί σύμβαση προγραμματισμού από τις πρώτες γλώσσες υπολογιστών, όπως η C. Κάθε θέση του πίνακα έχει τη δική της διεύθυνση, που ονομάζεται **δείκτης**.

| Δείκτης | Τιμή | Περιγραφή |
|-------|-------|-------------|
| 0 | «Σοκολάτα» | Πρώτο στοιχείο |
| 1 | «Φράουλα» | Δεύτερο στοιχείο |
| 2 | «Βανίλια» | Τρίτο στοιχείο |
| 3 | «Φιστίκι» | Τέταρτο στοιχείο |
| 4 | «Ρόκι Ρόουντ» | Πέμπτο στοιχείο |

✅ Σας εκπλήσσει το γεγονός ότι οι πίνακες ξεκινούν από τον δείκτη μηδέν; Σε ορισμένες γλώσσες προγραμματισμού, οι δείκτες ξεκινούν από το 1. Αυτό έχει ενδιαφέρουσα ιστορία, την οποία μπορείτε να [διαβάσετε στη Wikipedia](https://en.wikipedia.org/wiki/Zero-based_numbering).

**Πρόσβαση στα στοιχεία πίνακα:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**Αναλυτικά, τι συμβαίνει εδώ:**
- **Χρησιμοποιεί** τη σημειογραφία αγκυλών με τον αριθμό του δείκτη για πρόσβαση στα στοιχεία
- **Επιστρέφει** την τιμή που είναι αποθηκευμένη στη συγκεκριμένη θέση του πίνακα
- **Ξεκινά** να μετρά από το 0, επομένως το πρώτο στοιχείο έχει δείκτη 0

**Τροποποίηση στοιχείων πίνακα:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**Στο παραπάνω παράδειγμα,:**
- **Τροποποιήσαμε** το στοιχείο στη θέση 4, από «Ρόκι Ρόουντ» σε «Βούτυρο πεκάν»
- **Προσθέσαμε** ένα νέο στοιχείο «Ζύμη μπισκότου» στη θέση 5
- **Επεκτάθηκε** αυτόματα το μήκος του πίνακα κατά την προσθήκη στοιχείου πέρα από τα τρέχοντα όριά του

### Μήκος πινάκων και συνήθεις μέθοδοι

Οι πίνακες διαθέτουν ενσωματωμένες ιδιότητες και μεθόδους που κάνουν πολύ ευκολότερη την εργασία με δεδομένα.

**Εύρεση μήκους πίνακα:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**Βασικά σημεία που πρέπει να θυμάστε:**
- **Επιστρέφει** τον συνολικό αριθμό στοιχείων του πίνακα
- **Ενημερώνεται** αυτόματα όταν προστίθενται ή αφαιρούνται στοιχεία
- **Παρέχει** μια δυναμική καταμέτρηση, χρήσιμη για βρόχους και επικύρωση

**Βασικές μέθοδοι πινάκων:**

```javascript
const fruits = ["apple", "banana", "orange"];

// Add elements
fruits.push("grape");           // Adds to end: ["apple", "banana", "orange", "grape"]
fruits.unshift("strawberry");   // Adds to beginning: ["strawberry", "apple", "banana", "orange", "grape"]

// Remove elements
const lastFruit = fruits.pop();        // Removes and returns "grape"
const firstFruit = fruits.shift();     // Removes and returns "strawberry"

// Find elements
const index = fruits.indexOf("banana"); // Returns 1 (position of "banana")
const hasApple = fruits.includes("apple"); // Returns true
```

**Κατανόηση αυτών των μεθόδων:**
- **Προσθέτει** στοιχεία στο `push()` (τέλος) και στην `unshift()` (αρχή)
- **Αφαιρεί** στοιχεία από το `pop()` (τέλος) και την `shift()` (αρχή)
- **Εντοπίζει** στοιχεία με `indexOf()` και ελέγχει αν υπάρχουν με `includes()`
- **Επιστρέφει** χρήσιμες τιμές, όπως τα στοιχεία που αφαιρέθηκαν ή τους δείκτες θέσεων

✅ Δοκιμάστε το μόνοι σας! Χρησιμοποιήστε την κονσόλα του προγράμματος περιήγησής σας για να δημιουργήσετε και να τροποποιήσετε έναν πίνακα της επιλογής σας.

### 🧠 **Έλεγχος βασικών στοιχείων πινάκων: Οργάνωση των δεδομένων σας**

**Ελέγξτε πόσο καλά κατανοείτε τους πίνακες:**
- Γιατί πιστεύετε ότι η αρίθμηση των πινάκων ξεκινά από το 0 και όχι από το 1;
- Τι συμβαίνει αν προσπαθήσετε να αποκτήσετε πρόσβαση σε έναν δείκτη που δεν υπάρχει (όπως `arr[100]` σε έναν πίνακα 5 στοιχείων)?
- Μπορείτε να σκεφτείτε τρία παραδείγματα από την πραγματική ζωή όπου θα ήταν χρήσιμοι οι πίνακες;

```mermaid
stateDiagram-v2
    [*] --> EmptyArray: const arr = []
    EmptyArray --> WithItems: Add elements
    WithItems --> Accessing: Use indexes
    Accessing --> Modifying: Change values
    Modifying --> Processing: Use methods
    
    WithItems --> WithItems: push(), unshift()
    Processing --> Processing: pop(), shift()
    
    note right of Accessing
        Zero-based indexing
        arr[0] = first element
    end note
    
    note right of Processing
        Built-in methods
        Dynamic operations
    end note
```

> **Μια ματιά στον πραγματικό κόσμο**: Οι πίνακες βρίσκονται παντού στον προγραμματισμό! Οι ροές κοινωνικών δικτύων, τα καλάθια αγορών, οι συλλογές φωτογραφιών και τα τραγούδια σε λίστες αναπαραγωγής — όλα είναι πίνακες στο παρασκήνιο!

## Βρόχοι

Σκεφτείτε τη γνωστή τιμωρία από τα μυθιστορήματα του Charles Dickens, όπου οι μαθητές έπρεπε να γράφουν επανειλημμένα γραμμές σε μια πλάκα. Φανταστείτε να μπορούσατε απλώς να πείτε σε κάποιον «γράψε αυτή την πρόταση 100 φορές» και να γίνει αυτόματα. Αυτό ακριβώς κάνουν οι βρόχοι στον κώδικά σας.

Οι βρόχοι είναι σαν να έχετε έναν ακούραστο βοηθό που επαναλαμβάνει εργασίες χωρίς λάθη. Είτε χρειάζεται να ελέγξετε κάθε προϊόν σε ένα καλάθι αγορών είτε να εμφανίσετε όλες τις φωτογραφίες ενός άλμπουμ, οι βρόχοι αναλαμβάνουν αποτελεσματικά τις επαναλήψεις.

Η JavaScript παρέχει διάφορους τύπους βρόχων για να επιλέξετε. Ας εξετάσουμε τον καθένα και ας καταλάβουμε πότε να τον χρησιμοποιούμε.

```mermaid
flowchart TD
    A["🔄 Loop Types"] --> B["For Loop"]
    A --> C["While Loop"]
    A --> D["For...of Loop"]
    A --> E["forEach Method"]
    
    B --> B1["Known iterations"]
    B --> B2["Counter-based"]
    B --> B3["for(init; condition; increment)"]
    
    C --> C1["Unknown iterations"]
    C --> C2["Condition-based"]
    C --> C3["while(condition)"]
    
    D --> D1["Modern ES6+"]
    D --> D2["Array iteration"]
    D --> D3["for(item of array)"]
    
    E --> E1["Functional style"]
    E --> E2["Array method"]
    E --> E3["array.forEach(callback)"]
    
    F["⏰ When to Use"] --> F1["For: Counting, indexes"]
    F --> F2["While: User input, searching"]
    F --> F3["For...of: Simple iteration"]
    F --> F4["forEach: Functional programming"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### Βρόχος for

Ο `for` βρόχος μοιάζει με τη ρύθμιση χρονοδιακόπτη — γνωρίζετε ακριβώς πόσες φορές θέλετε να συμβεί κάτι. Είναι πολύ οργανωμένος και προβλέψιμος, γι’ αυτό είναι ιδανικός όταν εργάζεστε με πίνακες ή χρειάζεται να μετρήσετε στοιχεία.

**Δομή του βρόχου for:**

| Στοιχείο | Σκοπός | Παράδειγμα |
|-----------|---------|----------|
| **Αρχικοποίηση** | Ορίζει το σημείο εκκίνησης | `let i = 0` |
| **Συνθήκη** | Καθορίζει πότε συνεχίζεται | `i < 10` |
| **Αύξηση** | Καθορίζει πώς ενημερώνεται | `i++` |

```javascript
// Counting from 0 to 9
for (let i = 0; i < 10; i++) {
  console.log(`Count: ${i}`);
}

// More practical example: processing scores
const testScores = [85, 92, 78, 96, 88];
for (let i = 0; i < testScores.length; i++) {
  console.log(`Student ${i + 1}: ${testScores[i]}%`);
}
```

**Αναλυτικά, τι συμβαίνει βήμα προς βήμα:**
- **Αρχικοποιεί** τη μεταβλητή μετρητή `i` σε 0 στην αρχή
- **Ελέγχει** τη συνθήκη `i < 10` πριν από κάθε επανάληψη
- **Εκτελεί** το τμήμα κώδικα όταν η συνθήκη είναι αληθής
- **Αυξάνει** `i` κατά 1 μετά από κάθε επανάληψη με `i++`
- **Σταματά** όταν η συνθήκη γίνει ψευδής (όταν `i` φτάσει στο 10)

✅ Εκτελέστε αυτόν τον κώδικα στην κονσόλα του προγράμματος περιήγησης. Τι συμβαίνει όταν κάνετε μικρές αλλαγές στον μετρητή, τη συνθήκη ή την έκφραση επανάληψης; Μπορείτε να τον κάνετε να εκτελείται αντίστροφα, δημιουργώντας αντίστροφη μέτρηση;

### 🗓️ **Έλεγχος εξοικείωσης με τον βρόχο for: Ελεγχόμενη επανάληψη**

**Αξιολογήστε πόσο καλά κατανοείτε τον βρόχο for:**
- Ποια είναι τα τρία μέρη ενός βρόχου for και τι κάνει το καθένα;
- Πώς θα επαναλαμβάνατε έναν πίνακα από το τέλος προς την αρχή;
- Τι συμβαίνει αν ξεχάσετε το μέρος της αύξησης (`i++`)?

```mermaid
flowchart TD
    A["🚀 Start For Loop"] --> B["Initialize: let i = 0"]
    B --> C{"Condition: i < array.length?"}
    C -->|true| D["Execute code block"]
    D --> E["Increment: i++"]
    E --> C
    C -->|false| F["✅ Exit loop"]
    
    G["📋 Common Patterns"] --> G1["for(let i=0; i<n; i++)"]
    G --> G2["for(let i=n-1; i>=0; i--)"]
    G --> G3["for(let i=0; i<arr.length; i+=2)"]
    
    style A fill:#e3f2fd
    style F fill:#e8f5e8
    style G fill:#fff3e0
```

> **Σοφία για τους βρόχους**: Οι βρόχοι for είναι ιδανικοί όταν γνωρίζετε ακριβώς πόσες φορές χρειάζεται να επαναλάβετε κάτι. Είναι η συνηθέστερη επιλογή για την επεξεργασία πινάκων!

### Βρόχος while

Ο `while` βρόχος μοιάζει με το «συνέχισε να το κάνεις μέχρι...» — μπορεί να μην ξέρετε ακριβώς πόσες φορές θα εκτελεστεί, αλλά γνωρίζετε πότε πρέπει να σταματήσει. Είναι ιδανικός, για παράδειγμα, για να ζητάτε στοιχεία από έναν χρήστη μέχρι να δώσει ό,τι χρειάζεστε ή για να αναζητάτε δεδομένα μέχρι να βρείτε αυτό που ψάχνετε.

**Χαρακτηριστικά του βρόχου while:**
- **Συνεχίζει** να εκτελείται όσο η συνθήκη είναι αληθής
- **Απαιτεί** χειροκίνητη διαχείριση τυχόν μεταβλητών μετρητή
- **Ελέγχει** τη συνθήκη πριν από κάθε επανάληψη
- **Κρύβει τον κίνδυνο** άπειρων βρόχων, αν η συνθήκη δεν γίνει ποτέ ψευδής

```javascript
// Basic counting example
let i = 0;
while (i < 10) {
  console.log(`While count: ${i}`);
  i++; // Don't forget to increment!
}

// More practical example: processing user input
let userInput = "";
let attempts = 0;
const maxAttempts = 3;

while (userInput !== "quit" && attempts < maxAttempts) {
  userInput = prompt(`Enter 'quit' to exit (attempt ${attempts + 1}):`);
  attempts++;
}

if (attempts >= maxAttempts) {
  console.log("Maximum attempts reached!");
}
```

**Κατανόηση αυτών των παραδειγμάτων:**
- **Διαχειρίζεται** τη μεταβλητή μετρητή `i` χειροκίνητα μέσα στο σώμα του βρόχου
- **Αυξάνει** τον μετρητή για να αποτρέψει άπειρους βρόχους
- **Παρουσιάζει** πρακτική χρήση με στοιχεία χρήστη και περιορισμό προσπαθειών
- **Περιλαμβάνει** μηχανισμούς ασφαλείας για την αποτροπή ατέρμονης εκτέλεσης

### ♾️ **Έλεγχος γνώσεων για τον βρόχο while: Επανάληψη βάσει συνθήκης**

**Ελέγξτε πόσο καλά κατανοείτε τον βρόχο while:**
- Ποιος είναι ο κύριος κίνδυνος κατά τη χρήση βρόχων while;
- Πότε θα επιλέγατε έναν βρόχο while αντί για έναν βρόχο for;
- Πώς μπορείτε να αποτρέψετε τους άπειρους βρόχους;

```mermaid
flowchart LR
    A["🔄 While vs For"] --> B["While Loop"]
    A --> C["For Loop"]
    
    B --> B1["Unknown iterations"]
    B --> B2["Condition-driven"]
    B --> B3["User input, searching"]
    B --> B4["⚠️ Risk: infinite loops"]
    
    C --> C1["Known iterations"]
    C --> C2["Counter-driven"]
    C --> C3["Array processing"]
    C --> C4["✅ Safe: predictable end"]
    
    D["🛡️ Safety Tips"] --> D1["Always modify condition variable"]
    D --> D2["Include escape conditions"]
    D --> D3["Set maximum iteration limits"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
```

> **Πρώτα η ασφάλεια**: Οι βρόχοι while είναι ισχυροί, αλλά απαιτούν προσεκτική διαχείριση των συνθηκών. Να βεβαιώνεστε πάντα ότι η συνθήκη του βρόχου θα γίνει τελικά ψευδής!

### Σύγχρονες εναλλακτικές για βρόχους

Η JavaScript προσφέρει σύγχρονη σύνταξη βρόχων που μπορεί να κάνει τον κώδικά σας πιο ευανάγνωστο και λιγότερο επιρρεπή σε σφάλματα.

**Βρόχος for...of (ES6+):**

```javascript
const colors = ["red", "green", "blue", "yellow"];

// Modern approach - cleaner and safer
for (const color of colors) {
  console.log(`Color: ${color}`);
}

// Compare with traditional for loop
for (let i = 0; i < colors.length; i++) {
  console.log(`Color: ${colors[i]}`);
}
```

**Βασικά πλεονεκτήματα του for...of:**
- **Εξαλείφει** τη διαχείριση δεικτών και πιθανά σφάλματα κατά μία θέση
- **Παρέχει** άμεση πρόσβαση στα στοιχεία του πίνακα
- **Βελτιώνει** την αναγνωσιμότητα του κώδικα και μειώνει την πολυπλοκότητα της σύνταξης

**Μέθοδος forEach:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**Τι πρέπει να γνωρίζετε για τη forEach:**
- **Εκτελεί** μια συνάρτηση για κάθε στοιχείο του πίνακα
- **Παρέχει** τόσο την τιμή του στοιχείου όσο και τον δείκτη ως παραμέτρους
- **Δεν μπορεί** να διακοπεί πριν ολοκληρωθεί (σε αντίθεση με τους παραδοσιακούς βρόχους)
- **Επιστρέφει** undefined (δεν δημιουργεί νέο πίνακα)

✅ Πότε θα επιλέγατε έναν βρόχο `for` αντί για έναν βρόχο `while` ; Συγκρίνετε τα δύο παραδείγματα στον [οδηγό της MDN για τους βρόχους και την επανάληψη](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration). Ποιον θα επιλέγατε για να επισκεφθείτε κάθε στοιχείο ενός πίνακα;

### 🎨 **Έλεγχος σύγχρονης σύνταξης βρόχων: Υιοθετώντας το ES6+**

**Αξιολογήστε τις γνώσεις σας για τη σύγχρονη JavaScript:**
- Ποια είναι τα πλεονεκτήματα του `for...of` σε σχέση με τους παραδοσιακούς βρόχους for;
- Πότε μπορεί να προτιμούσατε ακόμη τους παραδοσιακούς βρόχους for;
- Ποια είναι η διαφορά μεταξύ `forEach` και `map`?

```mermaid
quadrantChart
    title Loop Selection Guide
    x-axis Traditional --> Modern
    y-axis Simple --> Complex
    quadrant-1 Modern Complex
    quadrant-2 Traditional Complex
    quadrant-3 Traditional Simple
    quadrant-4 Modern Simple
    
    Traditional For: [0.2, 0.7]
    While Loop: [0.3, 0.6]
    For...of: [0.8, 0.3]
    forEach: [0.9, 0.4]
    Array Methods: [0.8, 0.8]
```

> **Σύγχρονη τάση**: Η σύνταξη ES6+, όπως οι `for...of` και `forEach` γίνεται η προτιμώμενη προσέγγιση για την επανάληψη σε πίνακες, επειδή είναι πιο καθαρή και λιγότερο επιρρεπής σε σφάλματα!

## Βρόχοι και πίνακες

Ο συνδυασμός πινάκων και βρόχων δημιουργεί ισχυρές δυνατότητες επεξεργασίας δεδομένων. Αυτός ο συνδυασμός είναι θεμελιώδης για πολλές εργασίες προγραμματισμού, από την εμφάνιση λιστών μέχρι τον υπολογισμό στατιστικών στοιχείων.

**Παραδοσιακή επεξεργασία πινάκων:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Classic for loop approach
for (let i = 0; i < iceCreamFlavors.length; i++) {
  console.log(`Flavor ${i + 1}: ${iceCreamFlavors[i]}`);
}

// Modern for...of approach
for (const flavor of iceCreamFlavors) {
  console.log(`Available flavor: ${flavor}`);
}
```

**Ας κατανοήσουμε κάθε προσέγγιση:**
- **Χρησιμοποιεί** την ιδιότητα μήκους του πίνακα για να καθορίσει το όριο του βρόχου
- **Προσπελαύνει** τα στοιχεία μέσω δεικτών στους παραδοσιακούς βρόχους for
- **Παρέχει** άμεση πρόσβαση στα στοιχεία στους βρόχους for...of
- **Επεξεργάζεται** κάθε στοιχείο του πίνακα ακριβώς μία φορά

**Πρακτικό παράδειγμα επεξεργασίας δεδομένων:**

```javascript
const studentGrades = [85, 92, 78, 96, 88, 73, 89];
let total = 0;
let highestGrade = studentGrades[0];
let lowestGrade = studentGrades[0];

// Process all grades with a single loop
for (let i = 0; i < studentGrades.length; i++) {
  const grade = studentGrades[i];
  total += grade;
  
  if (grade > highestGrade) {
    highestGrade = grade;
  }
  
  if (grade < lowestGrade) {
    lowestGrade = grade;
  }
}

const average = total / studentGrades.length;
console.log(`Average: ${average.toFixed(1)}`);
console.log(`Highest: ${highestGrade}`);
console.log(`Lowest: ${lowestGrade}`);
```

**Δείτε πώς λειτουργεί αυτός ο κώδικας:**
- **Αρχικοποιεί** τις μεταβλητές παρακολούθησης του αθροίσματος και των ακραίων τιμών
- **Επεξεργάζεται** κάθε βαθμό με έναν αποδοτικό βρόχο
- **Συσσωρεύει** το σύνολο για τον υπολογισμό του μέσου όρου
- **Παρακολουθεί** τις υψηλότερες και χαμηλότερες τιμές κατά την επανάληψη
- **Υπολογίζει** τα τελικά στατιστικά στοιχεία μετά την ολοκλήρωση του βρόχου

✅ Πειραματιστείτε με την επανάληψη σε έναν πίνακα που θα δημιουργήσετε, χρησιμοποιώντας την κονσόλα του προγράμματος περιήγησής σας.

```mermaid
flowchart TD
    A["📦 Array Data"] --> B["🔄 Loop Processing"]
    B --> C["📈 Results"]
    
    A1["[85, 92, 78, 96, 88]"] --> A
    
    B --> B1["Calculate total"]
    B --> B2["Find min/max"]
    B --> B3["Count conditions"]
    B --> B4["Transform data"]
    
    C --> C1["Average: 87.8"]
    C --> C2["Highest: 96"]
    C --> C3["Passing: 5/5"]
    C --> C4["Letter grades"]
    
    D["⚡ Processing Patterns"] --> D1["Accumulation (sum)"]
    D --> D2["Comparison (min/max)"]
    D --> D3["Filtering (conditions)"]
    D --> D4["Mapping (transformation)"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#f3e5f5
```

---

## Πρόκληση GitHub Copilot Agent 🚀

Χρησιμοποιήστε τη λειτουργία Agent για να ολοκληρώσετε την ακόλουθη πρόκληση:

**Περιγραφή:** Δημιουργήστε μια ολοκληρωμένη συνάρτηση επεξεργασίας δεδομένων που συνδυάζει πίνακες και βρόχους, ώστε να αναλύει ένα σύνολο δεδομένων και να παράγει χρήσιμα συμπεράσματα.

**Προτροπή:** Δημιουργήστε μια συνάρτηση με το όνομα `analyzeGrades` η οποία δέχεται έναν πίνακα αντικειμένων βαθμολογίας μαθητών (καθένα από τα οποία περιέχει ιδιότητες ονόματος και βαθμολογίας) και επιστρέφει ένα αντικείμενο με στατιστικά στοιχεία, όπως την υψηλότερη βαθμολογία, τη χαμηλότερη βαθμολογία, τον μέσο όρο, τον αριθμό των μαθητών που πέρασαν (με βαθμολογία >= 70), καθώς και έναν πίνακα με τα ονόματα των μαθητών που πέτυχαν βαθμολογία πάνω από τον μέσο όρο. Χρησιμοποιήστε τουλάχιστον δύο διαφορετικούς τύπους βρόχων στη λύση σας.

Μάθετε περισσότερα για τη [λειτουργία Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) εδώ.

## 🚀 Πρόκληση

Η JavaScript προσφέρει διάφορες σύγχρονες μεθόδους πινάκων που μπορούν να αντικαταστήσουν τους παραδοσιακούς βρόχους για συγκεκριμένες εργασίες. Εξερευνήστε τις [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter), και [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**Η πρόκλησή σας:** Κάντε αναδιαμόρφωση του παραδείγματος με τους βαθμούς των μαθητών χρησιμοποιώντας τουλάχιστον τρεις διαφορετικές μεθόδους πινάκων. Παρατηρήστε πόσο πιο καθαρός και ευανάγνωστος γίνεται ο κώδικας με τη σύγχρονη σύνταξη της JavaScript.

## Κουίζ μετά το μάθημα
[Κουίζ μετά το μάθημα](https://ff-quizzes.netlify.app/web/quiz/14)


## Επανάληψη και προσωπική μελέτη

Οι πίνακες στην JavaScript διαθέτουν πολλές ενσωματωμένες μεθόδους, οι οποίες είναι εξαιρετικά χρήσιμες για τον χειρισμό δεδομένων. [Μελετήστε αυτές τις μεθόδους](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) και δοκιμάστε μερικές (όπως τις push, pop, slice και splice) σε έναν πίνακα που θα δημιουργήσετε.

## Εργασία

[Διέσχισε έναν πίνακα](assignment.md)

---

## 📊 **Σύνοψη της εργαλειοθήκης σας για πίνακες και βρόχους**

```mermaid
graph TD
    A["🎯 Arrays & Loops Mastery"] --> B["📦 Array Fundamentals"]
    A --> C["🔄 Loop Types"]
    A --> D["🔗 Data Processing"]
    A --> E["🎨 Modern Techniques"]
    
    B --> B1["Creation: [ ]"]
    B --> B2["Indexing: arr[0]"]
    B --> B3["Methods: push, pop"]
    B --> B4["Properties: length"]
    
    C --> C1["For: Known iterations"]
    C --> C2["While: Condition-based"]
    C --> C3["For...of: Direct access"]
    C --> C4["forEach: Functional"]
    
    D --> D1["Statistics calculation"]
    D --> D2["Data transformation"]
    D --> D3["Filtering & searching"]
    D --> D4["Real-time processing"]
    
    E --> E1["Arrow functions"]
    E --> E2["Method chaining"]
    E --> E3["Destructuring"]
    E --> E4["Template literals"]
    
    F["💡 Key Benefits"] --> F1["Efficient data handling"]
    F --> F2["Reduced code repetition"]
    F --> F3["Scalable solutions"]
    F --> F4["Cleaner syntax"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Το χρονοδιάγραμμα κατάκτησης των πινάκων και των βρόχων

### ⚡ **Τι μπορείτε να κάνετε στα επόμενα 5 λεπτά**
- [ ] Δημιουργήστε έναν πίνακα με τις αγαπημένες σας ταινίες και προσπελάστε συγκεκριμένα στοιχεία
- [ ] Γράψτε έναν βρόχο for που μετρά από το 1 έως το 10
- [ ] Δοκιμάστε την πρόκληση με τις σύγχρονες μεθόδους πινάκων από το μάθημα
- [ ] Εξασκηθείτε στην ευρετηρίαση πινάκων στην κονσόλα του προγράμματος περιήγησής σας

### 🎯 **Τι μπορείτε να καταφέρετε μέσα σε αυτήν την ώρα**
- [ ] Ολοκληρώστε το κουίζ μετά το μάθημα και επαναλάβετε όποιες έννοιες σάς δυσκόλεψαν
- [ ] Δημιουργήστε τον ολοκληρωμένο αναλυτή βαθμών από την πρόκληση του GitHub Copilot
- [ ] Δημιουργήστε ένα απλό καλάθι αγορών που προσθέτει και αφαιρεί προϊόντα
- [ ] Εξασκηθείτε στη μετατροπή μεταξύ διαφορετικών τύπων βρόχων
- [ ] Πειραματιστείτε με μεθόδους πινάκων όπως `push`, `pop`, `slice`, και `splice`

### 📅 **Το εβδομαδιαίο σας ταξίδι στην επεξεργασία δεδομένων**
- [ ] Ολοκληρώστε την εργασία «Διέσχισε έναν πίνακα» προσθέτοντας δημιουργικές βελτιώσεις
- [ ] Δημιουργήστε μια εφαρμογή λίστας εργασιών χρησιμοποιώντας πίνακες και βρόχους
- [ ] Δημιουργήστε έναν απλό υπολογιστή στατιστικών για αριθμητικά δεδομένα
- [ ] Εξασκηθείτε με τις [μεθόδους πινάκων του MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ ] Δημιουργήστε μια συλλογή φωτογραφιών ή μια διεπαφή λίστας αναπαραγωγής μουσικής
- [ ] Εξερευνήστε τον συναρτησιακό προγραμματισμό με τις `map`, `filter`, και `reduce`

### 🌟 **Η μεταμόρφωσή σας μέσα σε έναν μήνα**
- [ ] Κατακτήστε προηγμένες λειτουργίες πινάκων και τη βελτιστοποίηση της απόδοσης
- [ ] Δημιουργήστε έναν ολοκληρωμένο πίνακα ελέγχου οπτικοποίησης δεδομένων
- [ ] Συνεισφέρετε σε έργα ανοιχτού κώδικα που αφορούν την επεξεργασία δεδομένων
- [ ] Διδάξτε σε κάποιον άλλον για τους πίνακες και τους βρόχους με πρακτικά παραδείγματα
- [ ] Δημιουργήστε μια προσωπική βιβλιοθήκη επαναχρησιμοποιήσιμων συναρτήσεων επεξεργασίας δεδομένων
- [ ] Εξερευνήστε αλγορίθμους και δομές δεδομένων που βασίζονται σε πίνακες

### 🏆 **Τελικός απολογισμός του πρωταθλητή επεξεργασίας δεδομένων**

**Γιορτάστε την κατάκτηση των πινάκων και των βρόχων:**
- Ποια λειτουργία πινάκων που μάθατε είναι η πιο χρήσιμη για εφαρμογές του πραγματικού κόσμου;
- Ποιος τύπος βρόχου σάς φαίνεται πιο φυσικός και γιατί;
- Πώς άλλαξε η κατανόηση των πινάκων και των βρόχων τον τρόπο με τον οποίο οργανώνετε τα δεδομένα;
- Ποια σύνθετη εργασία επεξεργασίας δεδομένων θα θέλατε να αναλάβετε στη συνέχεια;

```mermaid
journey
    title Your Data Processing Evolution
    section Today
      Array Confusion: 3: You
      Loop Basics: 4: You
      Index Understanding: 5: You
    section This Week
      Method Mastery: 4: You
      Efficient Processing: 5: You
      Modern Syntax: 5: You
    section Next Month
      Complex Algorithms: 5: You
      Performance Optimization: 5: You
      Teaching Others: 5: You
```

> 📦 **Ξεκλειδώσατε τη δύναμη της οργάνωσης και της επεξεργασίας δεδομένων!** Οι πίνακες και οι βρόχοι αποτελούν τη βάση σχεδόν κάθε εφαρμογής που θα δημιουργήσετε ποτέ. Από απλές λίστες έως σύνθετες αναλύσεις δεδομένων, τώρα έχετε τα εργαλεία για να χειρίζεστε τις πληροφορίες αποτελεσματικά και με κομψό τρόπο. Κάθε δυναμικός ιστότοπος, εφαρμογή για κινητά και εφαρμογή που βασίζεται σε δεδομένα στηρίζεται σε αυτές τις θεμελιώδεις έννοιες. Καλώς ήρθατε στον κόσμο της επεξεργασίας δεδομένων που μπορεί να κλιμακωθεί! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->