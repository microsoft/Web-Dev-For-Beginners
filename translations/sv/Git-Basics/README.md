## Grunderna i Git för nybörjare inom webbutveckling👶


## Vad är `Git`?
      1. Git is a distributed version control system.
      2. The entire codebase and history is available on every developer’s computer, 
         which allows for easy branching and merging.
      3. It is used as Version Control System (VCS) for tracking changes in computer files.
      
* Distribuerad versionshantering
* Samordnar arbetet mellan flera utvecklare  
* Vem gjorde vilka ändringar och när
* Återställ när som helst
* Lokala och fjärrbaserade arkiv

## GIT-KONCEPT
* Håller reda på kodhistoriken
* Tar ”ögonblicksbilder” av dina filer
* Du väljer när du vill ta en ögonblicksbild genom att skapa en ”commit”
* Du kan när som helst gå till valfri ögonblicksbild
* Du kan mellanlagra filer innan du skapar en commit

### Skillnaden mellan Git och GitHub

| Git | GitHub |
| ------- | ----------- |
| Git är en programvara | GitHub är en molntjänst |
| Git installeras lokalt på systemet | GitHub finns på webben |
| Det är ett kommandoradsverktyg | Det är ett grafiskt användargränssnitt |
| Git underhålls av Linux | GitHub underhålls av Microsoft |
| Fokuserar på versionshantering och koddelning | Fokuserar på centraliserad värdtjänst för källkod |
| Git är licensierat som öppen källkod | GitHub erbjuder en kostnadsfri nivå och en nivå där man betalar för användningen |
| Git släpptes 2005 | GitHub släpptes 2008 |


## Installation av Git
* Linux(Debian)
    `$sudo apt-get install git`
* Linux(Fedora)
    `$sudo yum install git`
* [Ladda ned](http://git-scm.com/download/mac) för Mac
* [Ladda ned](http://git-scm.com/download/win) för Windows


### Installationssteg: 
1. <img width="500" height="400" alt="Git for Windows installer, step 1" src="https://user-images.githubusercontent.com/61585443/190359823-e421b976-515a-4565-990d-2f2e4e62977a.png"/>
2. <img width="500" height="400" alt="Git for Windows installer, step 2" src="https://user-images.githubusercontent.com/61585443/190360530-a7bfa681-47f4-4859-9b8a-4120e0cad348.png"/>
3. <img width="500" height="400" alt="Git for Windows installer, step 3" src="https://user-images.githubusercontent.com/61585443/190360760-30db7768-19e0-4848-a99d-a6c955e041e2.png"/>
4. <img width="500" height="400" alt="Git for Windows installer, step 4" src="https://user-images.githubusercontent.com/61585443/190360896-473e1e54-f083-4b5c-a5f0-539f70469142.png"/>
5. <img width="500" height="400" alt="Git for Windows installer, step 5" src="https://user-images.githubusercontent.com/61585443/190361144-bc670a2b-b776-4867-9785-7b509d416fbb.png"/>
6. Och klicka sedan på Fortsätt och Nästa > Nästa > Nästa > <b>Installera</b>
7. <img width="500" height="400" alt="Git for Windows installer, step 7" src="https://user-images.githubusercontent.com/61585443/190361548-4b700d85-c7d5-4d26-90e7-e5cc3ce24311.png"/>







### Konfigurera Git med Git Bash efter installationen
  1. `git config --global user.name 'YourName'`
  2. `git config --global user.email 'YourEmail'`
___



## Git-kommandon
___

### Hämta och skapa projekt

| Kommando | Beskrivning |
| ------- | ----------- |
| `git init` | Initiera ett lokalt Git-arkiv |
| `git clone ssh://git@github.com/[username]/[repository-name].git` | Skapa en lokal kopia av ett fjärrarkiv |

### Grundläggande ögonblicksbilder

| Kommando | Beskrivning |
| ------- | ----------- |
| `git status` | Kontrollera status |
| `git add [file-name.txt]` | Lägg till en fil i mellanlagringsområdet |
| `git add -A` | Lägg till alla nya och ändrade filer i mellanlagringsområdet |
| `git commit -m "[commit message]"` | Skapa en commit med ändringarna |
| `git rm -r [file-name.txt]` | Ta bort en fil (eller mapp) |
| `git push` | Skicka till fjärrarkivet |
| `git pull` | Hämta de senaste ändringarna från fjärrarkivet |

### Förgrening och sammanfogning

| Kommando | Beskrivning |
| ------- | ----------- |
| `git branch` | Visa grenar (Asterisken markerar den aktuella grenen) |
| `git branch -a` | Visa alla grenar (lokala och fjärrbaserade) |
| `git branch [branch name]` | Skapa en ny gren |
| `git branch -D [branch name]` | Ta bort en gren |
| `git push origin --delete [branch name]` | Ta bort en fjärrgren |
| `git checkout -b [branch name]` | Skapa en ny gren och växla till den |
| `git checkout -b [branch name] origin/[branch name]` | Klona en fjärrgren och växla till den |
| `git branch -m [old branch name] [new branch name]` | Byt namn på en lokal gren |
| `git checkout [branch name]` | Växla till en gren |
| `git checkout -` | Växla till den senast utcheckade grenen |
| `git checkout -- [file-name.txt]` | Kasta ändringar i en fil |
| `git merge [branch name]` | Sammanfoga en gren med den aktiva grenen |
| `git merge [source branch] [target branch]` | Sammanfoga en gren med en målgren |
| `git stash` | Lagra ändringar i en arbetskatalog med ocommitterade ändringar |
| `git stash clear` | Ta bort alla lagrade poster |

### Dela och uppdatera projekt

| Kommando | Beskrivning |
| ------- | ----------- |
| `git push origin [branch name]` | Skicka en gren till ditt fjärrarkiv |
| `git push -u origin [branch name]` | Skicka ändringar till fjärrarkivet (och kom ihåg grenen) |
| `git push` | Skicka ändringar till fjärrarkivet (kom ihåg grenen) |
| `git push origin --delete [branch name]` | Ta bort en fjärrgren |
| `git pull` | Uppdatera det lokala arkivet till den senaste commiten |
| `git pull origin [branch name]` | Hämta ändringar från fjärrarkivet |
| `git remote add origin ssh://git@github.com/[username]/[repository-name].git` | Lägg till ett fjärrarkiv |
| `git remote set-url origin ssh://git@github.com/[username]/[repository-name].git` | Ange SSH som ursprung för ett arkiv |

### Granskning och jämförelse

| Kommando | Beskrivning |
| ------- | ----------- |
| `git log` | Visa ändringar |
| `git log --summary` | Visa ändringar (detaljerat) |
| `git log --oneline` | Visa ändringar (kortfattat) |
| `git diff [source branch] [target branch]` | Förhandsgranska ändringar innan de sammanfogas |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->