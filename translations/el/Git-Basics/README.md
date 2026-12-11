## Βασικά στοιχεία του GIT για αρχάριους στην ανάπτυξη ιστού👶


## Τι είναι το `Git`?
      1. Git is a distributed version control system.
      2. The entire codebase and history is available on every developer’s computer, 
         which allows for easy branching and merging.
      3. It is used as Version Control System (VCS) for tracking changes in computer files.
      
* Κατανεμημένος έλεγχος εκδόσεων
* Συντονίζει την εργασία πολλών προγραμματιστών  
* Ποιος έκανε ποιες αλλαγές και πότε
* Επαναφορά οποιαδήποτε στιγμή
* Τοπικά και απομακρυσμένα αποθετήρια

## ΕΝΝΟΙΕΣ ΤΟΥ GIT
* Παρακολουθεί το ιστορικό του κώδικα
* Δημιουργεί «στιγμιότυπα» των αρχείων σας
* Εσείς επιλέγετε πότε θα δημιουργήσετε ένα στιγμιότυπο κάνοντας ένα «commit»
* Μπορείτε να επισκεφθείτε οποιοδήποτε στιγμιότυπο ανά πάσα στιγμή
* Μπορείτε να προετοιμάσετε αρχεία πριν από το commit

### Διαφορά μεταξύ Git και GitHub

| Git | GitHub |
| ------- | ----------- |
| Το Git είναι λογισμικό | Το GitHub είναι μια υπηρεσία cloud |
| Το Git εγκαθίσταται τοπικά στο σύστημα | Το GitHub φιλοξενείται στον ιστό |
| Είναι εργαλείο γραμμής εντολών | Είναι γραφικό περιβάλλον χρήστη |
| Το Git συντηρείται από τη Linux | Το GitHub συντηρείται από τη Microsoft |
| Εστιάζει στον έλεγχο εκδόσεων και στην κοινή χρήση κώδικα | Εστιάζει στην κεντρική φιλοξενία πηγαίου κώδικα |
| Το Git διατίθεται με άδεια ανοικτού κώδικα | Το GitHub προσφέρει δωρεάν πρόγραμμα και πρόγραμμα επί πληρωμή |
| Το Git κυκλοφόρησε το 2005 | Το GitHub κυκλοφόρησε το 2008 |


## Εγκατάσταση του GIT
* Linux(Debian)
    `$sudo apt-get install git`
* Linux(Fedora)
    `$sudo yum install git`
* [Λήψη](http://git-scm.com/download/mac) για Mac
* [Λήψη](http://git-scm.com/download/win) για Windows


### Βήματα εγκατάστασης: 
1. <img width="500" height="400" alt="Git for Windows installer, step 1" src="https://user-images.githubusercontent.com/61585443/190359823-e421b976-515a-4565-990d-2f2e4e62977a.png"/>
2. <img width="500" height="400" alt="Git for Windows installer, step 2" src="https://user-images.githubusercontent.com/61585443/190360530-a7bfa681-47f4-4859-9b8a-4120e0cad348.png"/>
3. <img width="500" height="400" alt="Git for Windows installer, step 3" src="https://user-images.githubusercontent.com/61585443/190360760-30db7768-19e0-4848-a99d-a6c955e041e2.png"/>
4. <img width="500" height="400" alt="Git for Windows installer, step 4" src="https://user-images.githubusercontent.com/61585443/190360896-473e1e54-f083-4b5c-a5f0-539f70469142.png"/>
5. <img width="500" height="400" alt="Git for Windows installer, step 5" src="https://user-images.githubusercontent.com/61585443/190361144-bc670a2b-b776-4867-9785-7b509d416fbb.png"/>
6. Και μετά επιλέξτε Συνέχεια και Επόμενο > Επόμενο > Επόμενο > <b>Εγκατάσταση</b>
7. <img width="500" height="400" alt="Git for Windows installer, step 7" src="https://user-images.githubusercontent.com/61585443/190361548-4b700d85-c7d5-4d26-90e7-e5cc3ce24311.png"/>







### Μετά την εγκατάσταση, ρυθμίστε το Git χρησιμοποιώντας το Git Bash
  1. `git config --global user.name 'YourName'`
  2. `git config --global user.email 'YourEmail'`
___



## Εντολές Git
___

### Λήψη και δημιουργία έργων

| Εντολή | Περιγραφή |
| ------- | ----------- |
| `git init` | Αρχικοποίηση ενός τοπικού αποθετηρίου Git |
| `git clone ssh://git@github.com/[username]/[repository-name].git` | Δημιουργία τοπικού αντιγράφου ενός απομακρυσμένου αποθετηρίου |

### Βασικά στιγμιότυπα

| Εντολή | Περιγραφή |
| ------- | ----------- |
| `git status` | Έλεγχος κατάστασης |
| `git add [file-name.txt]` | Προσθήκη αρχείου στην περιοχή προετοιμασίας |
| `git add -A` | Προσθήκη όλων των νέων και τροποποιημένων αρχείων στην περιοχή προετοιμασίας |
| `git commit -m "[commit message]"` | Υποβολή αλλαγών |
| `git rm -r [file-name.txt]` | Αφαίρεση αρχείου (ή φακέλου) |
| `git push` | Αποστολή στο απομακρυσμένο αποθετήριο |
| `git pull` | Λήψη των πιο πρόσφατων αλλαγών από το απομακρυσμένο αποθετήριο |

### Διακλαδώσεις και συγχωνεύσεις

| Εντολή | Περιγραφή |
| ------- | ----------- |
| `git branch` | Εμφάνιση διακλαδώσεων (Ο αστερίσκος υποδεικνύει την τρέχουσα διακλάδωση) |
| `git branch -a` | Εμφάνιση όλων των διακλαδώσεων (τοπικών και απομακρυσμένων) |
| `git branch [branch name]` | Δημιουργία νέας διακλάδωσης |
| `git branch -D [branch name]` | Διαγραφή διακλάδωσης |
| `git push origin --delete [branch name]` | Διαγραφή απομακρυσμένης διακλάδωσης |
| `git checkout -b [branch name]` | Δημιουργία νέας διακλάδωσης και μετάβαση σε αυτή |
| `git checkout -b [branch name] origin/[branch name]` | Κλωνοποίηση απομακρυσμένης διακλάδωσης και μετάβαση σε αυτή |
| `git branch -m [old branch name] [new branch name]` | Μετονομασία τοπικής διακλάδωσης |
| `git checkout [branch name]` | Μετάβαση σε διακλάδωση |
| `git checkout -` | Μετάβαση στην τελευταία διακλάδωση που επιλέχθηκε |
| `git checkout -- [file-name.txt]` | Απόρριψη αλλαγών σε αρχείο |
| `git merge [branch name]` | Συγχώνευση διακλάδωσης στην ενεργή διακλάδωση |
| `git merge [source branch] [target branch]` | Συγχώνευση διακλάδωσης σε διακλάδωση-στόχο |
| `git stash` | Προσωρινή αποθήκευση αλλαγών σε μη καθαρό κατάλογο εργασίας |
| `git stash clear` | Αφαίρεση όλων των προσωρινά αποθηκευμένων καταχωρίσεων |

### Κοινή χρήση και ενημέρωση έργων

| Εντολή | Περιγραφή |
| ------- | ----------- |
| `git push origin [branch name]` | Αποστολή διακλάδωσης στο απομακρυσμένο αποθετήριό σας |
| `git push -u origin [branch name]` | Αποστολή αλλαγών στο απομακρυσμένο αποθετήριο (και απομνημόνευση της διακλάδωσης) |
| `git push` | Αποστολή αλλαγών στο απομακρυσμένο αποθετήριο (απομνημονευμένη διακλάδωση) |
| `git push origin --delete [branch name]` | Διαγραφή απομακρυσμένης διακλάδωσης |
| `git pull` | Ενημέρωση τοπικού αποθετηρίου στην πιο πρόσφατη υποβολή |
| `git pull origin [branch name]` | Λήψη αλλαγών από απομακρυσμένο αποθετήριο |
| `git remote add origin ssh://git@github.com/[username]/[repository-name].git` | Προσθήκη απομακρυσμένου αποθετηρίου |
| `git remote set-url origin ssh://git@github.com/[username]/[repository-name].git` | Ορισμός του κλάδου προέλευσης ενός αποθετηρίου σε SSH |

### Επιθεώρηση και σύγκριση

| Εντολή | Περιγραφή |
| ------- | ----------- |
| `git log` | Προβολή αλλαγών |
| `git log --summary` | Προβολή αλλαγών (με λεπτομέρειες) |
| `git log --oneline` | Προβολή αλλαγών (συνοπτικά) |
| `git diff [source branch] [target branch]` | Προεπισκόπηση αλλαγών πριν από τη συγχώνευση |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->