## A GIT alapjai webfejlesztés-kezdőknek 👶


## Mi az a `Git`?
      1. Git is a distributed version control system.
      2. The entire codebase and history is available on every developer’s computer, 
         which allows for easy branching and merging.
      3. It is used as Version Control System (VCS) for tracking changes in computer files.
      
* Elosztott verziókövetés
* Összehangolja több fejlesztő munkáját  
* Nyomon követi, ki milyen változtatásokat végzett és mikor
* Bármikor visszaállhatsz egy korábbi állapotra
* Helyi és távoli tárolók

## A GIT FOGALMAI
* Nyomon követi a kód előzményeit
* „Pillanatfelvételeket” készít a fájljaidról
* Te döntöd el, mikor készítesz pillanatfelvételt egy „commit” létrehozásával
* Bármikor megtekintheted az összes pillanatfelvételt
* A commit előtt előkészítheted a fájlokat

### A Git és a GitHub közötti különbségek

| Git | GitHub |
| ------- | ----------- |
| A Git egy szoftver | A GitHub egy felhőszolgáltatás |
| A Git helyileg van telepítve a rendszerre | A GitHub az interneten érhető el |
| Parancssori eszköz | Grafikus felhasználói felület |
| A Gitet a Linux tartja karban | A GitHubot a Microsoft tartja karban |
| A verziókövetésre és a kódmegosztásra összpontosít | A központosított forráskód-tárolásra összpontosít |
| A Git nyílt forráskódú licenc alatt érhető el | A GitHub ingyenes és használatalapú csomagot kínál |
| A Git 2005-ben jelent meg | A GitHub 2008-ban jelent meg |


## A GIT telepítése
* Linux(Debian)
    `$sudo apt-get install git`
* Linux(Fedora)
    `$sudo yum install git`
* [Letöltés](http://git-scm.com/download/mac) Macre
* [Letöltés](http://git-scm.com/download/win) Windowsra


### A telepítés lépései: 
1. <img width="500" height="400" alt="Git for Windows installer, step 1" src="https://user-images.githubusercontent.com/61585443/190359823-e421b976-515a-4565-990d-2f2e4e62977a.png"/>
2. <img width="500" height="400" alt="Git for Windows installer, step 2" src="https://user-images.githubusercontent.com/61585443/190360530-a7bfa681-47f4-4859-9b8a-4120e0cad348.png"/>
3. <img width="500" height="400" alt="Git for Windows installer, step 3" src="https://user-images.githubusercontent.com/61585443/190360760-30db7768-19e0-4848-a99d-a6c955e041e2.png"/>
4. <img width="500" height="400" alt="Git for Windows installer, step 4" src="https://user-images.githubusercontent.com/61585443/190360896-473e1e54-f083-4b5c-a5f0-539f70469142.png"/>
5. <img width="500" height="400" alt="Git for Windows installer, step 5" src="https://user-images.githubusercontent.com/61585443/190361144-bc670a2b-b776-4867-9785-7b509d416fbb.png"/>
6. Ezután kattints a > Tovább > Tovább > <b>Telepítés</b>
7. <img width="500" height="400" alt="Git for Windows installer, step 7" src="https://user-images.githubusercontent.com/61585443/190361548-4b700d85-c7d5-4d26-90e7-e5cc3ce24311.png"/>







### A telepítés után konfiguráld a Gitet a Git Bash segítségével
  1. `git config --global user.name 'YourName'`
  2. `git config --global user.email 'YourEmail'`
___



## Git-parancsok
___

### Projektek beszerzése és létrehozása

| Parancs | Leírás |
| ------- | ----------- |
| `git init` | Helyi Git-tároló inicializálása |
| `git clone ssh://git@github.com/[username]/[repository-name].git` | Távoli tároló helyi másolatának létrehozása |

### Alapvető pillanatfelvételek kezelése

| Parancs | Leírás |
| ------- | ----------- |
| `git status` | Állapot ellenőrzése |
| `git add [file-name.txt]` | Fájl hozzáadása az előkészítési területhez |
| `git add -A` | Az összes új és módosított fájl hozzáadása az előkészítési területhez |
| `git commit -m "[commit message]"` | Változtatások véglegesítése |
| `git rm -r [file-name.txt]` | Fájl eltávolítása (vagy mappa) |
| `git push` | Feltöltés távoli tárolóba |
| `git pull` | A távoli tároló legújabb változtatásainak letöltése |

### Elágaztatás és egyesítés

| Parancs | Leírás |
| ------- | ----------- |
| `git branch` | Ágak listázása (A csillag az aktuális ágat jelöli) |
| `git branch -a` | Összes ág listázása (helyi és távoli) |
| `git branch [branch name]` | Új ág létrehozása |
| `git branch -D [branch name]` | Ág törlése |
| `git push origin --delete [branch name]` | Távoli ág törlése |
| `git checkout -b [branch name]` | Új ág létrehozása és átváltás rá |
| `git checkout -b [branch name] origin/[branch name]` | Távoli ág klónozása és átváltás rá |
| `git branch -m [old branch name] [new branch name]` | Helyi ág átnevezése |
| `git checkout [branch name]` | Átváltás egy ágra |
| `git checkout -` | Átváltás a legutóbb használt ágra |
| `git checkout -- [file-name.txt]` | Egy fájl módosításainak elvetése |
| `git merge [branch name]` | Ág egyesítése az aktív ággal |
| `git merge [source branch] [target branch]` | Ág egyesítése egy célággal |
| `git stash` | Változtatások félretétele egy módosításokat tartalmazó munkakönyvtárban |
| `git stash clear` | Az összes félretett bejegyzés eltávolítása |

### Projektek megosztása és frissítése

| Parancs | Leírás |
| ------- | ----------- |
| `git push origin [branch name]` | Ág feltöltése a távoli tárolóba |
| `git push -u origin [branch name]` | Változtatások feltöltése a távoli tárolóba (és az ág megjegyzése) |
| `git push` | Változtatások feltöltése a távoli tárolóba (megjegyzett ág) |
| `git push origin --delete [branch name]` | Távoli ág törlése |
| `git pull` | Helyi tároló frissítése a legújabb véglegesítésre |
| `git pull origin [branch name]` | Változtatások letöltése a távoli tárolóból |
| `git remote add origin ssh://git@github.com/[username]/[repository-name].git` | Távoli tároló hozzáadása |
| `git remote set-url origin ssh://git@github.com/[username]/[repository-name].git` | A tároló eredeti ágának SSH használatára állítása |

### Vizsgálat és összehasonlítás

| Parancs | Leírás |
| ------- | ----------- |
| `git log` | Változtatások megtekintése |
| `git log --summary` | Változtatások megtekintése (részletesen) |
| `git log --oneline` | Változtatások megtekintése (röviden) |
| `git diff [source branch] [target branch]` | Változtatások előnézete egyesítés előtt |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->