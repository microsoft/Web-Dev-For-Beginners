# Βασικά στοιχεία JavaScript: Λήψη αποφάσεων

![Βασικά στοιχεία JavaScript - Λήψη αποφάσεων](../../../../translated_images/el/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> Σκιτσοσημείωση από τον/την [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Decision-Making Adventure
    section Foundation
      Boolean Values: 5: You
      Comparison Operators: 4: You
      Logical Thinking: 5: You
    section Basic Decisions
      If Statements: 4: You
      If-Else Logic: 5: You
      Switch Statements: 4: You
    section Advanced Logic
      Logical Operators: 5: You
      Complex Conditions: 4: You
      Ternary Expressions: 5: You
```

Έχετε αναρωτηθεί ποτέ πώς οι εφαρμογές παίρνουν έξυπνες αποφάσεις; Για παράδειγμα, πώς ένα σύστημα πλοήγησης επιλέγει την ταχύτερη διαδρομή ή πώς ένας θερμοστάτης αποφασίζει πότε θα ανάψει τη θέρμανση; Αυτή είναι η θεμελιώδης έννοια της λήψης αποφάσεων στον προγραμματισμό.

Όπως ακριβώς η Αναλυτική Μηχανή του Charles Babbage σχεδιάστηκε ώστε να ακολουθεί διαφορετικές ακολουθίες λειτουργιών ανάλογα με τις συνθήκες, έτσι και τα σύγχρονα προγράμματα JavaScript πρέπει να κάνουν επιλογές με βάση τις εκάστοτε περιστάσεις. Αυτή η δυνατότητα διακλάδωσης και λήψης αποφάσεων είναι εκείνη που μετατρέπει τον στατικό κώδικα σε εφαρμογές που ανταποκρίνονται στις συνθήκες και διαθέτουν ευφυΐα.

Σε αυτό το μάθημα, θα μάθετε πώς να εφαρμόζετε συνθήκες στα προγράμματά σας. Θα εξερευνήσουμε τις εντολές υπό συνθήκη, τους τελεστές σύγκρισης και τις λογικές εκφράσεις, που επιτρέπουν στον κώδικά σας να αξιολογεί καταστάσεις και να ανταποκρίνεται κατάλληλα.

## Κουίζ πριν από το μάθημα

[Κουίζ πριν από το μάθημα](https://ff-quizzes.netlify.app/web/quiz/11)

Η δυνατότητα λήψης αποφάσεων και ελέγχου της ροής ενός προγράμματος αποτελεί θεμελιώδη πτυχή του προγραμματισμού. Σε αυτή την ενότητα θα δούμε πώς να ελέγχετε τη διαδρομή εκτέλεσης των προγραμμάτων JavaScript χρησιμοποιώντας Boolean τιμές και λογική υπό συνθήκη.

[![Λήψη αποφάσεων](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Making Decisions")

> 🎥 Κάντε κλικ στην παραπάνω εικόνα για ένα βίντεο σχετικά με τη λήψη αποφάσεων.

> Μπορείτε να παρακολουθήσετε αυτό το μάθημα στο [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Decision Making))
    Boolean Logic
      true/false
      Comparison results
      Logical expressions
    Conditional Statements
      if statements
        Single condition
        Code execution
      if-else
        Two paths
        Alternative actions
      switch
        Multiple options
        Clean structure
    Operators
      Comparison
        === !== < > <= >=
        Value relationships
      Logical
        && || !
        Combine conditions
    Advanced Patterns
      Ternary
        ? : syntax
        Inline decisions
      Complex Logic
        Nested conditions
        Multiple criteria
```

## Σύντομη επανάληψη στις Boolean τιμές

Πριν εξερευνήσουμε τη λήψη αποφάσεων, ας θυμηθούμε τις Boolean τιμές από το προηγούμενο μάθημά μας. Αυτές οι τιμές, που πήραν το όνομά τους από τον μαθηματικό George Boole, αναπαριστούν δυαδικές καταστάσεις – είτε `true` είτε `false`. Δεν υπάρχει ασάφεια ούτε ενδιάμεση κατάσταση.

Αυτές οι δυαδικές τιμές αποτελούν τη βάση κάθε υπολογιστικής λογικής. Κάθε απόφαση που παίρνει το πρόγραμμά σας καταλήγει τελικά σε μια Boolean αξιολόγηση.

Η δημιουργία Boolean μεταβλητών είναι απλή:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

Αυτό δημιουργεί δύο μεταβλητές με ρητές Boolean τιμές.

✅ Οι Boolean τιμές πήραν το όνομά τους από τον Άγγλο μαθηματικό, φιλόσοφο και λογικολόγο George Boole (1815–1864).

## Τελεστές σύγκρισης και Boolean τιμές

Στην πράξη, σπάνια θα ορίζετε τις Boolean τιμές χειροκίνητα. Αντίθετα, θα τις παράγετε αξιολογώντας συνθήκες: «Είναι αυτός ο αριθμός μεγαλύτερος από εκείνον;» ή «Είναι αυτές οι τιμές ίσες;»

Οι τελεστές σύγκρισης επιτρέπουν αυτές τις αξιολογήσεις. Συγκρίνουν τιμές και επιστρέφουν Boolean αποτελέσματα με βάση τη σχέση μεταξύ των τελεστέων.

| Σύμβολο | Περιγραφή                                                                                                                                                   | Παράδειγμα            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **Μικρότερο από**: Συγκρίνει δύο τιμές και επιστρέφει τον τύπο δεδομένων `true` Boolean, αν η τιμή στα αριστερά είναι μικρότερη από τη δεξιά                              | `5 < 6 // true`    |
| `<=`   | **Μικρότερο από ή ίσο με**: Συγκρίνει δύο τιμές και επιστρέφει τον τύπο δεδομένων `true` Boolean, αν η τιμή στα αριστερά είναι μικρότερη από ή ίση με τη δεξιά      | `5 <= 6 // true`   |
| `>`    | **Μεγαλύτερο από**: Συγκρίνει δύο τιμές και επιστρέφει τον τύπο δεδομένων `true` Boolean, αν η τιμή στα αριστερά είναι μεγαλύτερη από τη δεξιά                         | `5 > 6 // false`   |
| `>=`   | **Μεγαλύτερο από ή ίσο με**: Συγκρίνει δύο τιμές και επιστρέφει τον τύπο δεδομένων `true` Boolean, αν η τιμή στα αριστερά είναι μεγαλύτερη από ή ίση με τη δεξιά | `5 >= 6 // false`  |
| `===`  | **Αυστηρή ισότητα**: Συγκρίνει δύο τιμές και επιστρέφει τον τύπο δεδομένων `true` Boolean, αν οι τιμές δεξιά και αριστερά είναι ίσες ΚΑΙ έχουν τον ίδιο τύπο δεδομένων.       | `5 === 6 // false` |
| `!==`  | **Ανισότητα**: Συγκρίνει δύο τιμές και επιστρέφει την αντίθετη Boolean τιμή από εκείνη που θα επέστρεφε ένας τελεστής αυστηρής ισότητας                                    | `5 !== 6 // true`  |

✅ Ελέγξτε τις γνώσεις σας γράφοντας μερικές συγκρίσεις στην κονσόλα του προγράμματος περιήγησής σας. Σας εκπλήσσει κάποιο από τα δεδομένα που επιστρέφονται;

```mermaid
flowchart LR
    A["🔢 Values"] --> B["⚖️ Comparison"]
    B --> C["✅ Boolean Result"]
    
    D["5"] --> E["< 6"]
    E --> F["true"]
    
    G["10"] --> H["=== '10'"]
    H --> I["false"]
    
    J["'hello'"] --> K["!== 'world'"]
    K --> L["true"]
    
    M["📋 Operator Types"] --> M1["Equality: === !=="]
    M --> M2["Relational: < > <= >="]
    M --> M3["Strict vs Loose"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style M fill:#fff3e0
```

### 🧠 **Έλεγχος κατανόησης τελεστών σύγκρισης: Κατανόηση της λογικής Boolean**

**Ελέγξτε την κατανόησή σας για τις συγκρίσεις:**
- Γιατί πιστεύετε ότι η `===` (αυστηρή ισότητα) προτιμάται γενικά από τη `==` (χαλαρή ισότητα)?
- Μπορείτε να προβλέψετε τι `5 === '5'` επιστρέφει; Και τι γίνεται με το `5 == '5'`?
- Ποια είναι η διαφορά μεταξύ `!==` και `!=`?

```mermaid
stateDiagram-v2
    [*] --> Comparison: Two values
    Comparison --> StrictEqual: === or !==
    Comparison --> Relational: < > <= >=
    
    StrictEqual --> TypeCheck: Check type AND value
    Relational --> NumberCompare: Convert to numbers
    
    TypeCheck --> BooleanResult: true or false
    NumberCompare --> BooleanResult
    
    note right of StrictEqual
        Preferred approach
        No type conversion
    end note
    
    note right of Relational
        Useful for ranges
        Numerical comparisons
    end note
```

> **Συμβουλή**: Χρησιμοποιείτε πάντα τα `===` και `!==` για ελέγχους ισότητας, εκτός αν χρειάζεστε συγκεκριμένα μετατροπή τύπου. Έτσι αποφεύγεται η απρόσμενη συμπεριφορά!

## Εντολή if

Η εντολή `if` μοιάζει με μια ερώτηση στον κώδικά σας: «Αν αυτή η συνθήκη είναι αληθής, κάνε αυτό». Είναι πιθανότατα το σημαντικότερο εργαλείο που θα χρησιμοποιήσετε για τη λήψη αποφάσεων στη JavaScript.

Δείτε πώς λειτουργεί:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

Η συνθήκη μπαίνει μέσα στις παρενθέσεις και, αν είναι `true`αληθής `false`ψευδής

Συχνά θα χρησιμοποιείτε τελεστές σύγκρισης για να δημιουργείτε αυτές τις συνθήκες. Ας δούμε ένα πρακτικό παράδειγμα:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

Αφού το `1000 >= 800` αξιολογείται ως `true`αληθές!ο κώδικας μέσα στο μπλοκ εκτελείται και εμφανίζει «Αγορά νέου φορητού υπολογιστή

```mermaid
flowchart TD
    A["🚀 Program Start"] --> B{"💰 currentMoney >= laptopPrice?"}
    B -->|true| C["🎉 'Getting a new laptop!'"]
    B -->|false| D["⏭️ Skip code block"]
    C --> E["📋 Continue program"]
    D --> E
    
    F["📊 If Statement Structure"] --> F1["if (condition) {"]
    F1 --> F2["  // code to run if true"]
    F2 --> F3["}"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
    style F fill:#e3f2fd
```

## Εντολή if..else

Τι γίνεται όμως αν θέλετε το πρόγραμμά σας να κάνει κάτι διαφορετικό όταν η συνθήκη είναι ψευδής; Τότε χρησιμεύει η `else` εντολή if..else – είναι σαν να έχετε ένα εναλλακτικό σχέδιο.

Η εντολή `else` σάς επιτρέπει να πείτε «αν αυτή η συνθήκη δεν είναι αληθής, κάνε κάτι άλλο».

```javascript
let currentMoney = 500;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

Εφόσον τώρα το `500 >= 800` είναι `false`ψευδές `else` μπλοκ!αντί γι’ αυτό. Θα εμφανιστεί στην κονσόλα το μήνυμα «Δεν μπορώ να αγοράσω ακόμα καινούργιο φορητό υπολογιστή

✅ Ελέγξτε την κατανόησή σας για αυτόν και τον επόμενο κώδικα εκτελώντας τους στην κονσόλα του προγράμματος περιήγησης. Αλλάξτε τις τιμές των μεταβλητών currentMoney και laptopPrice για να αλλάξετε την τιμή που επιστρέφεται `console.log()`.

### 🎯 **Έλεγχος λογικής if-else: Διαδρομές διακλάδωσης**

**Αξιολογήστε την κατανόησή σας για τη λογική υπό συνθήκη:**
- Τι συμβαίνει αν το `currentMoney` είναι ακριβώς ίσο με το `laptopPrice`?
- Μπορείτε να σκεφτείτε ένα πραγματικό σενάριο όπου θα ήταν χρήσιμη η λογική if-else;
- Πώς θα μπορούσατε να επεκτείνετε αυτό το παράδειγμα ώστε να χειρίζεται πολλαπλά εύρη τιμών;

```mermaid
flowchart TD
    A["🔍 Evaluate Condition"] --> B{"Condition True?"}
    B -->|Yes| C["📤 Execute IF block"]
    B -->|No| D["📥 Execute ELSE block"]
    
    C --> E["✅ One path taken"]
    D --> E
    
    F["🌐 Real-world Examples"] --> F1["User login status"]
    F --> F2["Age verification"]
    F --> F3["Form validation"]
    F --> F4["Game state changes"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#e3f2fd
    style F fill:#f3e5f5
```

> **Βασική επισήμανση**: Η εντολή if-else διασφαλίζει ότι ακολουθείται ακριβώς μία διαδρομή. Έτσι, το πρόγραμμά σας έχει πάντα απάντηση για κάθε συνθήκη!

## Εντολή switch

Μερικές φορές χρειάζεται να συγκρίνετε μία τιμή με πολλές επιλογές. Θα μπορούσατε να συνδέσετε πολλές εντολές `if..else` , όμως αυτή η προσέγγιση γίνεται δυσκίνητη. Η εντολή `switch` προσφέρει μια πιο καθαρή δομή για τον χειρισμό πολλών διακριτών τιμών.

Η ιδέα θυμίζει τα μηχανικά συστήματα μεταγωγής που χρησιμοποιούνταν στα πρώτα τηλεφωνικά κέντρα – μία τιμή εισόδου καθορίζει τη συγκεκριμένη διαδρομή που θα ακολουθήσει η εκτέλεση.

```javascript
switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
    // code block
}
```

Δείτε τη δομή της:
- Η JavaScript αξιολογεί την έκφραση μία φορά
- Εξετάζει κάθε `case` για να βρει μια αντιστοιχία
- Όταν βρίσκει αντιστοιχία, εκτελεί αυτό το μπλοκ κώδικα
- Η εντολή `break` λέει στη JavaScript να σταματήσει και να εξέλθει από την εντολή switch
- Αν δεν ταιριάζει καμία περίπτωση, εκτελεί το μπλοκ `default` default (αν υπάρχει)

```javascript
// Program using switch statement for day of week
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown day";
    break;
}
console.log(`Today is ${dayName}`);
```

Σε αυτό το παράδειγμα, η JavaScript βλέπει ότι το `dayNumber` είναι `2`και βρίσκει το αντίστοιχο `case 2`case `dayName` ορίζει το

```mermaid
flowchart TD
    A["📥 switch(expression)"] --> B["🔍 Evaluate once"]
    B --> C{"Match case 1?"}
    C -->|Yes| D["📋 Execute case 1"]
    C -->|No| E{"Match case 2?"}
    E -->|Yes| F["📋 Execute case 2"]
    E -->|No| G{"Match case 3?"}
    G -->|Yes| H["📋 Execute case 3"]
    G -->|No| I["📋 Execute default"]
    
    D --> J["🛑 break"]
    F --> K["🛑 break"]
    H --> L["🛑 break"]
    
    J --> M["✅ Exit switch"]
    K --> M
    L --> M
    I --> M
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style M fill:#e8f5e8
```

✅ Ελέγξτε την κατανόησή σας για αυτόν και τον επόμενο κώδικα εκτελώντας τους στην κονσόλα του προγράμματος περιήγησης. Αλλάξτε τις τιμές της μεταβλητής a για να αλλάξετε την τιμή που επιστρέφεται `console.log()`.

### 🔄 **Κατανόηση της εντολής switch: Πολλαπλές επιλογές**

**Ελέγξτε την κατανόησή σας για την εντολή switch:**
- Τι συμβαίνει αν παραλείψετε μια εντολή `break` ;
- Πότε θα χρησιμοποιούσατε την εντολή `switch` αντί για πολλές εντολές `if-else` ;
- Γιατί είναι χρήσιμη η περίπτωση `default` ακόμα κι αν πιστεύετε ότι έχετε καλύψει όλες τις πιθανότητες;

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **Βέλτιστη πρακτική**: Χρησιμοποιείτε την εντολή `switch` όταν συγκρίνετε μία μεταβλητή με πολλές συγκεκριμένες τιμές. Χρησιμοποιείτε την εντολή `if-else` για ελέγχους εύρους τιμών ή σύνθετες συνθήκες!

## Λογικοί τελεστές και Boolean τιμές

Οι σύνθετες αποφάσεις συχνά απαιτούν την ταυτόχρονη αξιολόγηση πολλών συνθηκών. Όπως η άλγεβρα Boole επιτρέπει στους μαθηματικούς να συνδυάζουν λογικές εκφράσεις, έτσι και ο προγραμματισμός παρέχει λογικούς τελεστές για τη σύνδεση πολλών Boolean συνθηκών.

αληθών/ψευδών

| Σύμβολο | Περιγραφή                                                                                     | Παράδειγμα                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **Λογικό AND**: Συγκρίνει δύο Boolean εκφράσεις. Επιστρέφει true **μόνο** αν και οι δύο πλευρές είναι true | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **Λογικό OR**: Συγκρίνει δύο Boolean εκφράσεις. Επιστρέφει true αν τουλάχιστον η μία πλευρά είναι true     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **Λογικό NOT**: Επιστρέφει την αντίθετη τιμή μιας Boolean έκφρασης                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

Αυτοί οι τελεστές σάς επιτρέπουν να συνδυάζετε συνθήκες με χρήσιμους τρόπους:
- AND (`&&`) σημαίνει ότι και οι δύο συνθήκες πρέπει να είναι αληθείς
- OR (`||`) σημαίνει ότι τουλάχιστον μία συνθήκη πρέπει να είναι αληθής  
- NOT (`!`) αντιστρέφει το true σε false (και το αντίστροφο)

```mermaid
flowchart LR
    A["🔗 Logical Operators"] --> B["&& AND"]
    A --> C["|| OR"]
    A --> D["! NOT"]
    
    B --> B1["Both must be true"]
    B --> B2["true && true = true"]
    B --> B3["true && false = false"]
    
    C --> C1["At least one true"]
    C --> C2["true || false = true"]
    C --> C3["false || false = false"]
    
    D --> D1["Flips the value"]
    D --> D2["!true = false"]
    D --> D3["!false = true"]
    
    E["🌍 Real Examples"] --> E1["Age >= 18 && hasLicense"]
    E --> E2["isWeekend || isHoliday"]
    E --> E3["!isLoggedIn"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

## Συνθήκες και αποφάσεις με λογικούς τελεστές

Ας δούμε αυτούς τους λογικούς τελεστές στην πράξη με ένα πιο ρεαλιστικό παράδειγμα:

```javascript
let currentMoney = 600;
let laptopPrice = 800;
let laptopDiscountPrice = laptopPrice - (laptopPrice * 0.2); // Laptop price at 20 percent off

if (currentMoney >= laptopPrice || currentMoney >= laptopDiscountPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

Σε αυτό το παράδειγμα, υπολογίζουμε μια τιμή με έκπτωση 20% (640), και στη συνέχεια ελέγχουμε αν τα διαθέσιμα χρήματά μας καλύπτουν είτε την πλήρη τιμή είτε την τιμή με έκπτωση. Εφόσον το 600 καλύπτει το όριο της τιμής με έκπτωση, δηλαδή το 640, η συνθήκη αξιολογείται ως αληθής.

### 🧮 **Έλεγχος λογικών τελεστών: Συνδυασμός συνθηκών**

**Ελέγξτε την κατανόησή σας για τους λογικούς τελεστές:**
- Στην έκφραση `A && B`, τι συμβαίνει αν το A είναι false; Αξιολογείται καν το B;
- Μπορείτε να σκεφτείτε μια περίσταση όπου θα χρειάζονταν και οι τρεις τελεστές (&&, ||, !) μαζί;
- Ποια είναι η διαφορά μεταξύ `!user.isActive` και `user.isActive !== true`?

```mermaid
stateDiagram-v2
    [*] --> EvaluateA: A && B
    EvaluateA --> CheckB: A is true
    EvaluateA --> ReturnFalse: A is false
    CheckB --> ReturnTrue: B is true
    CheckB --> ReturnFalse: B is false
    
    [*] --> EvaluateC: A || B
    EvaluateC --> ReturnTrue: A is true
    EvaluateC --> CheckD: A is false
    CheckD --> ReturnTrue: B is true
    CheckD --> ReturnFalse: B is false
    
    note right of EvaluateA
        Short-circuit evaluation:
        If A is false, B is never checked
    end note
```

> **Συμβουλή απόδοσης**: Η JavaScript χρησιμοποιεί «αξιολόγηση βραχυκυκλώματος» – στο `A && B`, αν το A είναι false, το B δεν αξιολογείται καν. Εκμεταλλευτείτε το!

### Τελεστής άρνησης

Μερικές φορές είναι ευκολότερο να σκεφτείτε πότε κάτι ΔΕΝ ισχύει. Αντί να ρωτήσετε «Είναι συνδεδεμένος ο χρήστης;», μπορεί να θέλετε να ρωτήσετε «ΔΕΝ είναι συνδεδεμένος ο χρήστης;». Το θαυμαστικό (`!`) αντιστρέφει τη λογική για εσάς.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

Ο τελεστής `!` είναι σαν να λέμε «το αντίθετο του...» – αν κάτι είναι `true`, `!` το κάνει `false`και το αντίστροφο.

### Τριαδικές εκφράσεις

Για απλές εκχωρήσεις υπό συνθήκη, η JavaScript παρέχει τον **τριαδικό τελεστή**. Αυτή η συνοπτική σύνταξη σάς επιτρέπει να γράψετε μια έκφραση υπό συνθήκη σε μία μόνο γραμμή, χρήσιμη όταν πρέπει να εκχωρήσετε μία από δύο τιμές ανάλογα με μια συνθήκη.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

Διαβάζεται σαν ερώτηση: «Ισχύει αυτή η συνθήκη; Αν ναι, χρησιμοποίησε αυτή την τιμή. Αν όχι, χρησιμοποίησε εκείνη την τιμή».

Ακολουθεί ένα πιο απτό παράδειγμα:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ Αφιερώστε λίγο χρόνο για να διαβάσετε αυτόν τον κώδικα μερικές φορές. Καταλαβαίνετε πώς λειτουργούν αυτοί οι τελεστές;

Αυτή η γραμμή λέει: «Είναι το `firstNumber` μεγαλύτερο από το `secondNumber`; Αν ναι, βάλε το `firstNumber` στο `biggestNumber`. Αν όχι, βάλε το `secondNumber` στο `biggestNumber`."

Ο τριαδικός τελεστής είναι απλώς ένας συντομότερος τρόπος να γράψετε την παραδοσιακή εντολή `if..else` if

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

Και οι δύο προσεγγίσεις παράγουν τα ίδια αποτελέσματα. Ο τριαδικός τελεστής προσφέρει συντομία, ενώ η παραδοσιακή δομή if-else μπορεί να είναι πιο ευανάγνωστη για σύνθετες συνθήκες.

```mermaid
flowchart LR
    A["🤔 Ternary Operator"] --> B["condition ?"]
    B --> C["valueIfTrue :"]
    C --> D["valueIfFalse"]
    
    E["📝 Traditional If-Else"] --> F["if (condition) {"]
    F --> G["  return valueIfTrue"]
    G --> H["} else {"]
    H --> I["  return valueIfFalse"]
    I --> J["}"]
    
    K["⚡ When to Use"] --> K1["Simple assignments"]
    K --> K2["Short conditions"]
    K --> K3["Inline decisions"]
    K --> K4["Return statements"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style K fill:#e8f5e8
```

---



## 🚀 Πρόκληση

Δημιουργήστε ένα πρόγραμμα που αρχικά χρησιμοποιεί λογικούς τελεστές και, στη συνέχεια, ξαναγράψτε το χρησιμοποιώντας μια τριαδική έκφραση. Ποια σύνταξη προτιμάτε;

---

## Πρόκληση GitHub Copilot Agent 🚀

Χρησιμοποιήστε τη λειτουργία Agent για να ολοκληρώσετε την ακόλουθη πρόκληση:

**Περιγραφή:** Δημιουργήστε έναν ολοκληρωμένο υπολογιστή βαθμολογίας που παρουσιάζει πολλές έννοιες λήψης αποφάσεων από αυτό το μάθημα, όπως εντολές if-else, εντολές switch, λογικούς τελεστές και τριαδικές εκφράσεις.

**Προτροπή:** Γράψτε ένα πρόγραμμα JavaScript που δέχεται τη βαθμολογία ενός μαθητή ως αριθμητική τιμή (0-100) και καθορίζει τον αντίστοιχο βαθμό με γράμμα, χρησιμοποιώντας τα ακόλουθα κριτήρια:
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: Κάτω από 60

Απαιτήσεις:
1. Χρησιμοποιήστε μια εντολή if-else για να προσδιορίσετε τον βαθμό με γράμμα
2. Χρησιμοποιήστε λογικούς τελεστές για να ελέγξετε αν ο μαθητής περνάει (βαθμός >= 60) ΚΑΙ έχει διάκριση (βαθμός >= 90)
3. Χρησιμοποιήστε μια εντολή switch για να παρέχετε συγκεκριμένη ανατροφοδότηση για κάθε βαθμό με γράμμα
4. Χρησιμοποιήστε έναν τριαδικό τελεστή για να προσδιορίσετε αν ο μαθητής δικαιούται να παρακολουθήσει το επόμενο μάθημα (βαθμός >= 70)
5. Συμπεριλάβετε επικύρωση εισόδου για να διασφαλίσετε ότι η βαθμολογία είναι μεταξύ 0 και 100

Δοκιμάστε το πρόγραμμά σας με διάφορες βαθμολογίες, συμπεριλαμβανομένων οριακών περιπτώσεων όπως 59, 60, 89, 90 και μη έγκυρων τιμών εισόδου.

Μάθετε περισσότερα για [τη λειτουργία agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) εδώ.


## Κουίζ μετά το μάθημα

[Κουίζ μετά το μάθημα](https://ff-quizzes.netlify.app/web/quiz/12)

## Επανάληψη και αυτοδιδασκαλία

Διαβάστε περισσότερα για τους πολλούς τελεστές που είναι διαθέσιμοι στον χρήστη [στο MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

Μελετήστε την εξαιρετική [αναφορά τελεστών](https://joshwcomeau.com/operator-lookup/)!

## Εργασία

[Τελεστές](assignment.md)

---

## 🧠 **Σύνοψη της εργαλειοθήκης λήψης αποφάσεων**

```mermaid
graph TD
    A["🎯 JavaScript Decisions"] --> B["🔍 Boolean Logic"]
    A --> C["📊 Conditional Statements"]
    A --> D["🔗 Logical Operators"]
    A --> E["⚡ Advanced Patterns"]
    
    B --> B1["true/false values"]
    B --> B2["Comparison operators"]
    B --> B3["Truthiness concepts"]
    
    C --> C1["if statements"]
    C --> C2["if-else chains"]
    C --> C3["switch statements"]
    
    D --> D1["&& (AND)"]
    D --> D2["|| (OR)"]
    D --> D3["! (NOT)"]
    
    E --> E1["Ternary operator"]
    E --> E2["Short-circuit evaluation"]
    E --> E3["Complex conditions"]
    
    F["💡 Key Principles"] --> F1["Clear readable conditions"]
    F --> F2["Consistent comparison style"]
    F --> F3["Proper operator precedence"]
    F --> F4["Efficient evaluation order"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Το χρονοδιάγραμμά σας για την κατάκτηση της λήψης αποφάσεων με JavaScript

### ⚡ **Τι μπορείτε να κάνετε μέσα στα επόμενα 5 λεπτά**
- [ ] Εξασκηθείτε στους τελεστές σύγκρισης στην κονσόλα του προγράμματος περιήγησής σας
- [ ] Γράψτε μια απλή εντολή if-else που ελέγχει την ηλικία σας
- [ ] Δοκιμάστε την πρόκληση: ξαναγράψτε μια εντολή if-else χρησιμοποιώντας έναν τριαδικό τελεστή
- [ ] Δοκιμάστε τι συμβαίνει με διαφορετικές τιμές «truthy» και «falsy»

### 🎯 **Τι μπορείτε να καταφέρετε μέσα σε αυτήν την ώρα**
- [ ] Ολοκληρώστε το κουίζ μετά το μάθημα και επανεξετάστε όποιες έννοιες σάς φαίνονται συγκεχυμένες
- [ ] Δημιουργήστε την ολοκληρωμένη αριθμομηχανή βαθμολογίας από την πρόκληση του GitHub Copilot
- [ ] Δημιουργήστε ένα απλό δέντρο αποφάσεων για ένα σενάριο της πραγματικής ζωής (όπως η επιλογή ρούχων)
- [ ] Εξασκηθείτε στον συνδυασμό πολλαπλών συνθηκών με λογικούς τελεστές
- [ ] Πειραματιστείτε με εντολές switch για διαφορετικές περιπτώσεις χρήσης

### 📅 **Κατακτήστε τη λογική μέσα σε μία εβδομάδα**
- [ ] Ολοκληρώστε την εργασία για τους τελεστές με δημιουργικά παραδείγματα
- [ ] Δημιουργήστε μια μικρή εφαρμογή κουίζ χρησιμοποιώντας διάφορες δομές υπό συνθήκη
- [ ] Δημιουργήστε έναν επικυρωτή φόρμας που ελέγχει πολλαπλές συνθήκες εισόδου
- [ ] Εξασκηθείτε στις ασκήσεις της [αναφοράς τελεστών](https://joshwcomeau.com/operator-lookup/) του Josh Comeau
- [ ] Αναδιαρθρώστε υπάρχοντα κώδικα ώστε να χρησιμοποιεί καταλληλότερες δομές υπό συνθήκη
- [ ] Μελετήστε την αξιολόγηση βραχυκυκλώματος και τις επιπτώσεις της στην απόδοση

### 🌟 **Η μεταμόρφωσή σας μέσα σε έναν μήνα**
- [ ] Κατακτήστε σύνθετες εμφωλευμένες συνθήκες και διατηρήστε τον κώδικα ευανάγνωστο
- [ ] Δημιουργήστε μια εφαρμογή με εξελιγμένη λογική λήψης αποφάσεων
- [ ] Συνεισφέρετε σε έργα ανοικτού κώδικα βελτιώνοντας τη λογική υπό συνθήκη σε υπάρχοντα έργα
- [ ] Διδάξτε σε κάποιον άλλον τις διαφορετικές δομές υπό συνθήκη και πότε να χρησιμοποιεί καθεμία
- [ ] Εξερευνήστε προσεγγίσεις λειτουργικού προγραμματισμού για τη λογική υπό συνθήκη
- [ ] Δημιουργήστε έναν προσωπικό οδηγό αναφοράς για τις βέλτιστες πρακτικές υπό συνθήκη

### 🏆 **Τελικός έλεγχος για πρωταθλητές στη λήψη αποφάσεων**

**Γιορτάστε την κατάκτηση της λογικής σκέψης:**
- Ποια είναι η πιο σύνθετη λογική αποφάσεων που έχετε υλοποιήσει με επιτυχία;
- Ποια δομή υπό συνθήκη σάς φαίνεται πιο φυσική και γιατί;
- Πώς άλλαξε η εκμάθηση των λογικών τελεστών την προσέγγισή σας στην επίλυση προβλημάτων;
- Ποια εφαρμογή της πραγματικής ζωής θα ωφελούνταν από μια εξελιγμένη λογική λήψης αποφάσεων;

```mermaid
journey
    title Your Logical Thinking Evolution
    section Today
      Boolean Confusion: 3: You
      If-Else Understanding: 4: You
      Operator Recognition: 5: You
    section This Week
      Complex Conditions: 4: You
      Switch Mastery: 5: You
      Logical Combinations: 5: You
    section Next Month
      Advanced Patterns: 5: You
      Performance Awareness: 5: You
      Teaching Others: 5: You
```

> 🧠 **Κατακτήσατε την τέχνη της ψηφιακής λήψης αποφάσεων!** Κάθε διαδραστική εφαρμογή βασίζεται στη λογική υπό συνθήκη για να ανταποκρίνεται έξυπνα στις ενέργειες των χρηστών και στις μεταβαλλόμενες συνθήκες. Τώρα καταλαβαίνετε πώς να κάνετε τα προγράμματά σας να σκέφτονται, να αξιολογούν και να επιλέγουν τις κατάλληλες αποκρίσεις. Αυτό το λογικό θεμέλιο θα τροφοδοτεί κάθε δυναμική εφαρμογή που δημιουργείτε! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->