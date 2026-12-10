# Introduction à GitHub

Salut, futur développeur ! 👋 Prêt à rejoindre des millions de codeurs du monde entier ? Je suis vraiment ravi de te présenter GitHub – imagine un réseau social pour les programmeurs, sauf qu'au lieu de partager des photos de ton déjeuner, on partage du code et on crée ensemble des choses incroyables !

Voici ce qui me sidère vraiment : chaque appli sur ton téléphone, chaque site Web que tu consultes et la plupart des outils que tu apprendras à utiliser ont été créés par des équipes de développeurs qui collaborent sur des plateformes comme GitHub. Cette appli musicale que tu adores ? Quelqu'un comme toi y a contribué. Ce jeu dont tu ne peux plus te passer ? Oui, il a probablement été créé grâce à la collaboration sur GitHub. Et maintenant, TU vas apprendre à faire partie de cette incroyable communauté !

Je sais que ça peut sembler beaucoup au début – franchement, je me souviens d'avoir fixé ma première page GitHub en me demandant : « Mais qu'est-ce que tout ça veut dire ? » Mais voilà : chaque développeur a commencé exactement là où tu en es maintenant. À la fin de cette leçon, tu auras ton propre dépôt GitHub (imagine une vitrine personnelle de tes projets dans le nuage) et tu sauras comment sauvegarder ton travail, le partager avec d'autres et même contribuer à des projets utilisés par des millions de personnes. 

Nous allons faire ce parcours ensemble, une étape à la fois. Pas de précipitation, pas de pression – juste toi, moi et quelques outils vraiment géniaux qui vont devenir tes nouveaux meilleurs amis !

![Introduction à GitHub](../../../../translated_images/fr/webdev101-github.8846d7971abef6f9.webp)
> Croquis-notes par [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your GitHub Adventure Today
    section Setup
      Install Git: 4: You
      Create Account: 5: You
      First Repository: 5: You
    section Master Git
      Local Changes: 4: You
      Commits & Pushes: 5: You
      Branching: 4: You
    section Collaborate
      Fork Projects: 4: You
      Pull Requests: 5: You
      Open Source: 5: You
```

## Quiz pré-cours
[Quiz pré-cours](https://ff-quizzes.netlify.app/web/quiz/3)

## Introduction

Avant de plonger dans les choses vraiment passionnantes, préparons ton ordinateur à la magie de GitHub ! Imagine que tu ranges ton matériel artistique avant de créer un chef-d'œuvre : avoir les bons outils à portée de main rend tout beaucoup plus simple et amusant.

Je vais te guider personnellement à travers chaque étape de configuration, et je te promets que ce n'est pas aussi intimidant que ça peut en avoir l'air au premier abord. Si tu ne comprends pas quelque chose tout de suite, c'est tout à fait normal ! Je me souviens avoir configuré mon premier environnement de développement et avoir eu l'impression d'essayer de lire d'anciens hiéroglyphes. Tous les développeurs sont passés exactement par là, en se demandant s'ils faisaient les choses correctement. La bonne nouvelle, c'est que si tu es là pour apprendre, tu t'y prends déjà bien ! 🌟

Dans cette leçon, nous allons voir :

- suivre le travail que tu fais sur ta machine
- travailler sur des projets avec d'autres personnes
- comment contribuer à des logiciels libres

### Prérequis

Préparons ton ordinateur à la magie de GitHub ! Ne t'inquiète pas : tu n'as besoin de faire cette configuration qu'une seule fois, et tu seras ensuite prêt pour tout ton parcours de programmation.

Très bien, commençons par les bases ! D'abord, nous devons vérifier si Git est déjà installé sur ton ordinateur. Git, c'est comme un assistant super malin qui se souvient de chacun des changements que tu apportes à ton code – bien mieux que d'appuyer frénétiquement sur Ctrl+S toutes les deux secondes (on est tous passés par là !).

Voyons si Git est déjà installé en saisissant cette commande magique dans ton terminal :
`git --version`

Si Git n'est pas encore installé, pas de souci ! Va simplement sur [télécharger Git](https://git-scm.com/downloads) pour le récupérer. Une fois installé, nous devons bien te présenter à Git :

> 💡 **Configuration initiale** : Ces commandes indiquent à Git qui tu es. Ces informations seront associées à chacun de tes commits ; choisis donc un nom et une adresse e-mail que tu acceptes de partager publiquement.

```bash
git config --global user.name "your-name"
git config --global user.email "your-email"
```

Pour vérifier si Git est déjà configuré, tu peux saisir :
```bash
git config --list
```

Tu auras également besoin d'un compte GitHub, d'un éditeur de code (comme Visual Studio Code) et d'ouvrir ton terminal (ou l'invite de commandes).

Va sur [github.com](https://github.com/) et crée un compte si tu ne l'as pas encore fait, ou connecte-toi et complète ton profil. 

💡 **Conseil moderne** : Pense à configurer des [clés SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) ou à utiliser [GitHub CLI](https://cli.github.com/) pour t'authentifier plus facilement, sans mot de passe. 

✅ GitHub n'est pas le seul dépôt de code au monde ; il en existe d'autres, mais GitHub est le plus connu

### Préparation

Tu auras besoin à la fois d'un dossier contenant un projet de code sur ta machine locale (ordinateur portable ou PC) et d'un dépôt public sur GitHub, qui servira d'exemple pour apprendre à contribuer aux projets d'autres personnes.  

### Garder ton code en sécurité

Parlons un instant de sécurité – mais ne t'inquiète pas, nous n'allons pas te submerger avec des choses effrayantes ! Imagine ces pratiques de sécurité comme le fait de verrouiller ta voiture ou ta maison. Ce sont de simples habitudes qui deviennent naturelles et protègent tout le travail que tu as accompli.

Nous allons te montrer dès le départ les façons modernes et sécurisées de travailler avec GitHub. Tu prendras ainsi de bonnes habitudes qui te seront utiles tout au long de ta carrière de programmeur.

Quand tu travailles avec GitHub, il est important de suivre les bonnes pratiques de sécurité :

| Domaine de sécurité | Bonne pratique | Pourquoi c'est important |
|---------------|---------------|----------------|
| **Authentification** | Utiliser des clés SSH ou des jetons d'accès personnels | Les mots de passe sont moins sûrs et sont progressivement abandonnés |
| **Authentification à deux facteurs** | Activer l'authentification à deux facteurs sur ton compte GitHub | Ajoute une couche de protection supplémentaire à ton compte |
| **Sécurité des dépôts** | Ne jamais enregistrer d'informations sensibles dans un commit | Les clés d'API et les mots de passe ne doivent jamais se trouver dans des dépôts publics |
| **Gestion des dépendances** | Activer Dependabot pour les mises à jour | Garantit que tes dépendances restent sécurisées et à jour |

> ⚠️ **Rappel de sécurité essentiel** : N'enregistre jamais de clés d'API, de mots de passe ou d'autres informations sensibles dans un dépôt. Utilise des variables d'environnement et des fichiers `.gitignore` pour protéger les données sensibles.

**Configuration de l'authentification moderne :**

```bash
# Generate SSH key (modern ed25519 algorithm)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Set up Git to use SSH
git remote set-url origin git@github.com:username/repository.git
```

> 💡 **Conseil de pro** : Les clés SSH évitent d'avoir à saisir sans cesse des mots de passe et sont plus sécurisées que les méthodes d'authentification traditionnelles.

---

## Gérer ton code comme un pro

Bon, c'est LÀ que ça devient vraiment passionnant ! 🎉 Nous allons apprendre à suivre et à gérer ton code comme les pros, et honnêtement, c'est l'une de mes choses préférées à enseigner, parce que ça change vraiment la donne.

Imagine que tu écris une histoire géniale et que tu veux garder une trace de chaque brouillon, de chaque retouche brillante et de chaque moment où tu te dis « Attends, c'est génial ! ». C'est exactement ce que Git fait pour ton code ! C'est comme un incroyable carnet qui voyage dans le temps et se souvient de TOUT – chaque frappe au clavier, chaque modification, chaque moment où tu te dis « Oups, j'ai tout cassé », que tu peux annuler instantanément.

Je vais être honnête : ça peut sembler un peu intimidant au début. Quand j'ai commencé, je me disais : « Pourquoi je ne peux pas simplement enregistrer mes fichiers normalement ? » Mais crois-moi : une fois que tu auras compris Git (et tu y arriveras !), tu auras l'une de ces révélations où tu te diras : « Comment ai-je pu programmer SANS ça ? » C'est comme découvrir que tu peux voler alors que tu as toujours marché partout !

Imaginons que tu aies un dossier local contenant un projet de code et que tu souhaites suivre tes progrès à l'aide de git, le système de contrôle de version. Certaines personnes comparent l'utilisation de git à l'écriture d'une lettre d'amour à ton futur toi. En relisant tes messages de commit quelques jours, semaines ou mois plus tard, tu pourras te rappeler pourquoi tu as pris une décision ou « revenir en arrière » sur une modification – à condition d'écrire de bons « messages de commit ».

```mermaid
flowchart TD
    A[📁 Your Project Files] --> B{Is it a Git Repository?}
    B -->|No| C[git init]
    B -->|Yes| D[Make Changes]
    C --> D
    D --> E[git add .]
    E --> F["git commit -m 'message'"]
    F --> G[git push]
    G --> H[🌟 Code on GitHub!]
    
    H --> I{Want to collaborate?}
    I -->|Yes| J[Fork & Clone]
    I -->|No| D
    J --> K[Create Branch]
    K --> L[Make Changes]
    L --> M[Pull Request]
    M --> N[🎉 Contributing!]
    
    style A fill:#fff59d
    style H fill:#c8e6c9
    style N fill:#ff4081,color:#fff
```

### Tâche : crée ton premier dépôt !

> 🎯 **Ta mission (et j'en suis tellement ravi pour toi !)** : Nous allons créer ensemble ton tout premier dépôt GitHub ! À la fin, tu auras ton propre petit coin d'Internet où se trouvera ton code, et tu auras effectué ton premier « commit » (c'est le terme des développeurs pour désigner une façon très intelligente d'enregistrer ton travail). 
>
> C'est vraiment un moment spécial : tu vas officiellement rejoindre la communauté mondiale des développeurs ! Je me souviens encore de l'excitation ressentie en créant mon premier dépôt et en me disant : « Waouh, je le fais vraiment ! »

Parcourons cette aventure ensemble, étape par étape. Prends ton temps pour chacune d'elles : il n'y a aucun prix à gagner en allant vite, et je te promets que chaque étape aura du sens. N'oublie pas que toutes les stars de la programmation que tu admires se sont un jour retrouvées exactement là où tu en es, sur le point de créer leur premier dépôt. C'est génial, non ?

> Regarde la vidéo
> 
> [![Vidéo sur les bases de Git et GitHub](https://img.youtube.com/vi/9R31OUPpxU4/0.jpg)](https://www.youtube.com/watch?v=9R31OUPpxU4)

**Faisons-le ensemble :**

1. **Crée ton dépôt sur GitHub**. Va sur GitHub.com et repère le bouton vert vif **Nouveau** (ou le signe **+** dans le coin supérieur droit). Clique dessus et sélectionne **Nouveau dépôt**.

   Voici la marche à suivre :
   1. Donne un nom à ton dépôt – choisis quelque chose qui a du sens pour toi !
   1. Ajoute une description si tu le souhaites (cela aidera les autres à comprendre le sujet de ton projet)
   1. Décide si tu veux qu'il soit public (tout le monde peut le voir) ou privé (réservé à toi)
   1. Je te recommande de cocher la case pour ajouter un fichier README – c'est comme la page d'accueil de ton projet
   1. Clique sur **Créer un dépôt** et célèbre ça : tu viens de créer ton premier dépôt ! 🎉

2. **Accède au dossier de ton projet**. Ouvrons maintenant ton terminal (ne t'inquiète pas, ce n'est pas aussi effrayant que ça en a l'air !). Nous devons indiquer à ton ordinateur où se trouvent les fichiers de ton projet. Saisis cette commande :

   ```bash
   cd [name of your folder]
   ```

   **Voici ce que nous faisons :**
   - Nous disons en gros : « Hé, ordinateur, emmène-moi dans le dossier de mon projet »
   - C'est comme ouvrir un dossier précis sur ton bureau, mais en utilisant des commandes textuelles
   - Remplace `[name of your folder]` par le nom réel du dossier de ton projet

3. **Transforme ton dossier en dépôt Git**. C'est là que la magie opère ! Saisis :

   ```bash
   git init
   ```

   **Voici ce qui vient de se passer (plutôt génial, non ?) :**
   - Git vient de créer un dossier caché `.git` dans ton projet – tu ne le verras pas, mais il est bien là !
   - Ton dossier habituel est maintenant un « dépôt » capable de suivre chaque modification que tu apportes
   - Imagine que tu as donné à ton dossier des superpouvoirs pour tout mémoriser

4. **Vérifie ce qui se passe**. Voyons ce que Git pense de ton projet en ce moment :

   ```bash
   git status
   ```

   **Comprendre ce que Git te dit :**
   
   Tu pourrais voir quelque chose qui ressemble à ceci :

   ```output
   Changes not staged for commit:
   (use "git add <file>..." to update what will be committed)
   (use "git restore <file>..." to discard changes in working directory)

        modified:   file.txt
        modified:   file2.txt
   ```

   **Pas de panique ! Voici ce que cela signifie :**
   - Les fichiers en **rouge** sont des fichiers qui ont été modifiés, mais qui ne sont pas encore prêts à être enregistrés
   - Les fichiers en **vert** (quand tu en vois) sont prêts à être enregistrés
   - Git t'aide en t'indiquant précisément ce que tu peux faire ensuite

   > 💡 **Conseil de pro** : La commande `git status` est ta meilleure amie ! Utilise-la chaque fois que tu ne sais pas ce qui se passe. C'est comme demander à Git : « Hé, où en sommes-nous ? »

5. **Prépare tes fichiers pour l'enregistrement** (c'est ce qu'on appelle la « préparation ») :

   ```bash
   git add .
   ```

   **Voici ce que nous venons de faire :**
   - Nous avons dit à Git : « Hé, je veux inclure TOUS mes fichiers dans le prochain enregistrement »
   - Le `.` revient à dire « tout ce qui se trouve dans ce dossier »
   - Tes fichiers sont maintenant « préparés » et prêts pour l'étape suivante

   **Tu veux être plus sélectif ?** Tu peux ajouter uniquement certains fichiers :

   ```bash
   git add [file or folder name]
   ```

   **Pourquoi faire cela ?**
   - Parfois, tu veux enregistrer ensemble des modifications liées
   - Cela t'aide à organiser ton travail en parties cohérentes
   - Cela permet de comprendre plus facilement ce qui a changé et quand

   **Tu as changé d'avis ?** Pas de souci ! Tu peux retirer des fichiers de la préparation comme ceci :

   ```bash
   # Unstage everything
   git reset
   
   # Unstage just one file
   git reset [file name]
   ```

   Ne t'inquiète pas : cela ne supprime pas ton travail, cela retire simplement les fichiers de la pile « prêts à être enregistrés ».

6. **Enregistre ton travail définitivement** (en faisant ton premier commit !) :

   ```bash
   git commit -m "first commit"
   ```

   **🎉 Félicitations ! Tu viens de faire ton premier commit !**
   
   **Voici ce qui vient de se passer :**
   - Git a pris un « instantané » de tous les fichiers préparés à cet instant précis
   - Ton message de commit « first commit » explique le contenu de ce point d'enregistrement
   - Git a attribué un identifiant unique à cet instantané pour que tu puisses toujours le retrouver plus tard
   - Tu as officiellement commencé à suivre l'historique de ton projet !

   > 💡 **Pour tes prochains messages de commit** : Sois plus précis pour tes prochains commits ! Au lieu d'écrire « trucs mis à jour », essaie « Ajouter un formulaire de contact à la page d'accueil » ou « Corriger le bogue du menu de navigation ». Ton futur toi te remerciera !

7. **Relie ton projet local à GitHub**. Pour le moment, ton projet n'existe que sur ton ordinateur. Relions-le à ton dépôt GitHub pour que tu puisses le partager avec le monde entier !

Commence par aller sur la page de ton dépôt GitHub et copier l'URL. Reviens ensuite ici et saisis :

   ```bash
   git remote add origin https://github.com/username/repository_name.git
   ```
   
   (Remplace cette URL par l'URL réelle de ton dépôt !)

   **Voici ce que nous venons de faire :**
   - Nous avons établi une connexion entre ton projet local et ton dépôt GitHub
   - « Origin » n’est qu’un surnom pour votre dépôt GitHub : c’est comme ajouter un contact à votre téléphone
   - Votre dépôt Git local sait maintenant où envoyer votre code lorsque vous serez prêt à le partager

   💡 **Méthode plus simple** : Si GitHub CLI est installé, vous pouvez faire cela en une seule commande :
   ```bash
   gh repo create my-repo --public --push --source=.
   ```

8. **Envoyez votre code sur GitHub** (le grand moment !) :

   ```bash
   git push -u origin main
   ```

   **🚀 Ça y est ! Vous téléversez votre code sur GitHub !**
   
   **Voici ce qui se passe :**
   - Vos commits voyagent de votre ordinateur vers GitHub
   - L’option `-u` configure une connexion permanente pour faciliter les prochains envois
   - « main » est le nom de votre branche principale (comme le dossier principal)
   - Après cela, il vous suffira de saisir `git push` pour les prochains envois !

   💡 **Petite remarque** : Si votre branche porte un autre nom (comme « master »), utilisez ce nom à la place. Vous pouvez le vérifier avec `git branch --show-current`.

9. **Votre nouveau rythme de codage quotidien** (c’est là que ça devient addictif !) :

   À partir de maintenant, chaque fois que vous apporterez des modifications à votre projet, vous suivrez cette petite danse en trois étapes :

   ```bash
   git add .
   git commit -m "describe what you changed"
   git push
   ```

   **Cela devient le rythme de votre codage :**
   - Apportez des modifications géniales à votre code ✨
   - Préparez-les avec `git add` (« Hé Git, prête attention à ces modifications ! »)
   - Enregistrez-les avec `git commit` et un message descriptif (vous vous en remercierez plus tard !)
   - Partagez-les avec le monde entier grâce à `git push` 🚀
   - Et recommencez — sérieusement, cela devient aussi naturel que de respirer !

   J’adore ce flux de travail, car c’est comme avoir plusieurs points de sauvegarde dans un jeu vidéo. Vous avez fait une modification qui vous plaît ? Validez-la ! Vous voulez tenter quelque chose de risqué ? Pas de problème : vous pouvez toujours revenir à votre dernier commit si les choses tournent mal !

   > 💡 **Conseil** : Vous pourriez aussi créer un fichier `.gitignore` pour empêcher les fichiers que vous ne souhaitez pas suivre d’apparaître sur GitHub — comme ce fichier de notes que vous conservez dans le même dossier, mais qui n’a pas sa place dans un dépôt public. Vous trouverez des modèles de fichiers `.gitignore` sur [.gitignore templates](https://github.com/github/gitignore) ou vous pouvez en créer un avec [gitignore.io](https://www.toptal.com/developers/gitignore).

### 🧠 **Premier envoi dans un dépôt : qu’avez-vous ressenti ?**

**Prenez un moment pour célébrer et réfléchir :**
- Qu’avez-vous ressenti en voyant votre code apparaître sur GitHub pour la première fois ?
- Quelle étape vous a semblé la plus déroutante, et laquelle vous a paru étonnamment facile ?
- Pouvez-vous expliquer avec vos propres mots la différence entre `git add`, `git commit` et `git push` ?

```mermaid
stateDiagram-v2
    [*] --> LocalFiles: Create project
    LocalFiles --> Staged: git add .
    Staged --> Committed: git commit
    Committed --> GitHub: git push
    GitHub --> [*]: Success! 🎉
    
    note right of Staged
        Files ready to save
    end note
    
    note right of Committed
        Snapshot created
    end note
```

> **N’oubliez pas** : Même les développeurs expérimentés oublient parfois les commandes exactes. Il faut s’exercer pour que ce flux de travail devienne un réflexe — vous vous en sortez très bien !

#### Flux de travail Git modernes

Envisagez d’adopter ces pratiques modernes :

- **Conventional Commits** : Utilisez un format standardisé pour les messages de commit, comme `feat:`, `fix:`, `docs:`, etc. Pour en savoir plus, consultez [conventionalcommits.org](https://www.conventionalcommits.org/)
- **Commits atomiques** : Faites en sorte que chaque commit corresponde à une seule modification logique
- **Commits fréquents** : Faites souvent des commits avec des messages descriptifs plutôt que de gros commits peu fréquents

#### Messages de commit

Un excellent sujet de commit Git complète la phrase suivante :
Si appliqué, ce commit va <votre sujet ici>

Pour le sujet, utilisez l’impératif au présent : « modifier » et non « modifié » ou « modifie ». 
Comme pour le sujet, utilisez aussi l’impératif au présent dans le corps du message (facultatif). Le corps doit expliquer la motivation du changement et le comparer au comportement précédent. Vous expliquez le `why`, pas le `how`.

✅ Prenez quelques minutes pour parcourir GitHub. Pouvez-vous trouver un excellent message de commit ? Et un message très minimaliste ? Quelles informations vous semblent les plus importantes et utiles à transmettre dans un message de commit ?

## Travailler avec les autres (la partie amusante !)

Accrochez-vous, car c’est LÀ que GitHub devient absolument magique ! 🪄 Vous avez maîtrisé la gestion de votre propre code, mais nous allons maintenant découvrir ma partie préférée : collaborer avec des personnes formidables du monde entier.

Imaginez : demain matin, vous vous réveillez et découvrez qu’une personne à Tokyo a amélioré votre code pendant que vous dormiez. Puis quelqu’un à Berlin corrige un bogue sur lequel vous butiez depuis longtemps. Dans l’après-midi, un développeur de São Paulo a ajouté une fonctionnalité à laquelle vous n’aviez même pas pensé. Ce n’est pas de la science-fiction : c’est juste un mardi dans l’univers GitHub !

Ce qui m’enthousiasme vraiment, c’est que les compétences de collaboration que vous allez apprendre ? Ce sont EXACTEMENT les mêmes méthodes de travail qu’utilisent chaque jour les équipes de Google, Microsoft et de vos jeunes entreprises préférées. Vous n’apprenez pas seulement à utiliser un outil génial : vous apprenez le langage secret qui permet à tout le monde du logiciel de travailler ensemble. 

Sérieusement, une fois que vous aurez ressenti l’excitation de voir quelqu’un fusionner votre première pull request, vous comprendrez pourquoi les développeurs sont si passionnés par l’open source. C’est comme faire partie du plus grand et du plus créatif des projets d’équipe au monde !

> Regardez la vidéo
>
> [![Vidéo sur les bases de Git et GitHub](https://img.youtube.com/vi/bFCM-PC3cu8/0.jpg)](https://www.youtube.com/watch?v=bFCM-PC3cu8)

La principale raison de publier des éléments sur GitHub était de permettre la collaboration avec d’autres développeurs.

```mermaid
flowchart LR
    A[🔍 Find Project] --> B[🍴 Fork Repository]
    B --> C[📥 Clone to Local]
    C --> D[🌿 Create Branch]
    D --> E[✏️ Make Changes]
    E --> F[💾 Commit Changes]
    F --> G[📤 Push Branch]
    G --> H[🔄 Create Pull Request]
    H --> I{Maintainer Review}
    I -->|✅ Approved| J[🎉 Merge!]
    I -->|❓ Changes Requested| K[📝 Make Updates]
    K --> F
    J --> L[🧹 Clean Up Branches]
    
    style A fill:#e3f2fd
    style J fill:#e8f5e8
    style L fill:#fff3e0
```

Dans votre dépôt, accédez à `Insights > Community` pour voir comment votre projet se compare aux normes recommandées par la communauté.

Vous voulez donner à votre dépôt une apparence professionnelle et accueillante ? Rendez-vous sur votre dépôt et cliquez sur `Insights > Community`. Cette fonctionnalité pratique vous montre comment votre projet se compare aux pratiques que la communauté GitHub considère comme de « bonnes pratiques pour les dépôts ».

> 🎯 **Faites rayonner votre projet** : Un dépôt bien organisé et bien documenté, c’est comme une boutique propre et accueillante. Il montre aux gens que vous vous souciez de votre travail et donne envie aux autres de contribuer !

**Voici ce qui fait la qualité d’un dépôt :**

| À ajouter | Pourquoi c’est important | Ce que cela vous apporte |
|-------------|-------------------|---------------------|
| **Description** | La première impression compte ! | Les gens comprennent immédiatement ce que fait votre projet |
| **README** | La page d’accueil de votre projet | Comme un guide sympathique pour les nouveaux visiteurs |
| **Consignes de contribution** | Montrent que vous êtes ouvert à l’aide | Les gens savent exactement comment vous aider |
| **Code de conduite** | Crée un espace accueillant | Tout le monde se sent le bienvenu pour participer |
| **Licence** | Clarté juridique | Les autres savent comment ils peuvent utiliser votre code |
| **Politique de sécurité** | Montre que vous êtes responsable | Témoigne de pratiques professionnelles |

> 💡 **Conseil de pro** : GitHub fournit des modèles pour tous ces fichiers. Lors de la création d’un nouveau dépôt, cochez les cases pour générer automatiquement ces fichiers.

**Fonctionnalités modernes de GitHub à découvrir :**

🤖 **Automatisation et CI/CD :**
- **GitHub Actions** pour les tests et le déploiement automatisés
- **Dependabot** pour les mises à jour automatiques des dépendances

💬 **Communauté et gestion de projet :**
- **GitHub Discussions** pour les échanges communautaires au-delà des problèmes
- **GitHub Projects** pour la gestion de projet de type kanban
- **Règles de protection des branches** pour faire respecter les normes de qualité du code


Toutes ces ressources faciliteront l’intégration des nouveaux membres de l’équipe. Ce sont généralement le genre de choses que les nouveaux contributeurs consultent avant même de regarder votre code, afin de déterminer si votre projet est le bon endroit où consacrer leur temps.

✅ Les fichiers README, bien qu’ils prennent du temps à préparer, sont souvent négligés par les responsables de projet débordés. Pouvez-vous trouver un exemple particulièrement descriptif ? Remarque : il existe des [outils pour vous aider à créer de bons fichiers README](https://www.makeareadme.com/) que vous pourriez essayer.

### Tâche : Fusionner du code

Les documents de contribution aident les gens à contribuer au projet. Ils expliquent les types de contributions que vous recherchez et le fonctionnement du processus. Les contributeurs devront suivre une série d’étapes pour pouvoir contribuer à votre dépôt sur GitHub :


1. **Créer un fork de votre dépôt** Vous voudrez probablement que les gens _forkent_ votre projet. Créer un fork signifie créer une réplique de votre dépôt sur leur profil GitHub.
1. **Cloner**. À partir de là, ils cloneront le projet sur leur ordinateur local. 
1. **Créer une branche**. Vous leur demanderez de créer une _branche_ pour leur travail. 
1. **Concentrer leurs modifications sur un seul sujet**. Demandez aux contributeurs de concentrer leurs contributions sur une seule chose à la fois : ils auront ainsi plus de chances de pouvoir _fusionner_ leur travail. Imaginez qu’ils corrigent un bogue, ajoutent une nouvelle fonctionnalité et mettent à jour plusieurs tests : et si vous vouliez, ou ne pouviez, implémenter que 2 modifications sur 3, ou 1 sur 3 ?

✅ Imaginez une situation où les branches sont particulièrement cruciales pour écrire et livrer du code de qualité. Quels cas d’utilisation vous viennent à l’esprit ?

> Remarque : soyez le changement que vous voulez voir dans le monde et créez aussi des branches pour votre propre travail. Tous les commits que vous effectuez seront créés sur la branche sur laquelle vous êtes actuellement « positionné ». Utilisez `git status` pour voir de quelle branche il s’agit.

Passons en revue le flux de travail d’un contributeur. Supposons que le contributeur ait déjà _forké_ et _cloné_ le dépôt, afin de disposer d’un dépôt Git prêt à être utilisé sur son ordinateur local :

1. **Créer une branche**. Utilisez la commande `git branch` pour créer une branche qui contiendra les modifications qu’il souhaite proposer :

   ```bash
   git branch [branch-name]
   ```

   > 💡 **Approche moderne** : Vous pouvez aussi créer la branche et basculer dessus en une seule commande :
   ```bash
   git switch -c [branch-name]
   ```

1. **Basculer vers la branche de travail**. Basculez vers la branche spécifiée et mettez à jour le répertoire de travail avec `git switch` :

   ```bash
   git switch [branch-name]
   ```

   > 💡 **Remarque moderne** : `git switch` est le remplacement moderne de `git checkout` pour changer de branche. C’est plus clair et plus sûr pour les débutants.

1. **Effectuer le travail**. À ce stade, vous devez ajouter vos modifications. N’oubliez pas de les signaler à Git avec les commandes suivantes :

   ```bash
   git add .
   git commit -m "my changes"
   ```

   > ⚠️ **Qualité du message de commit** : Veillez à donner un bon nom à votre commit, pour vous-même et pour le responsable du dépôt auquel vous apportez votre aide. Soyez précis sur les modifications effectuées !

1. **Combiner votre travail avec la branche `main`**. À un moment donné, vous aurez terminé votre travail et voudrez le combiner avec celui de la branche `main`. La branche `main` a peut-être changé entre-temps ; veillez donc d’abord à la mettre à jour avec la dernière version à l’aide des commandes suivantes :

   ```bash
   git switch main
   git pull
   ```

   À ce stade, vous devez vous assurer que tout _conflit_ — une situation où Git ne peut pas facilement _combiner_ les modifications — se produit dans votre branche de travail. Exécutez donc les commandes suivantes :

   ```bash
   git switch [branch_name]
   git merge main
   ```

   La commande `git merge main` intégrera toutes les modifications de `main` à votre branche. Avec un peu de chance, vous pourrez simplement continuer. Sinon, VS Code vous indiquera où Git est _perdu_, et vous n’aurez qu’à modifier les fichiers concernés pour indiquer quel contenu est le plus exact.

   💡 **Alternative moderne** : Envisagez d’utiliser `git rebase` pour obtenir un historique plus propre :
   ```bash
   git rebase main
   ```
   Cette commande rejoue vos commits au-dessus de la dernière branche main, créant ainsi un historique linéaire.

1. **Envoyer votre travail sur GitHub**. Envoyer votre travail sur GitHub implique deux choses : pousser votre branche vers votre dépôt, puis ouvrir une PR, ou pull request.

   ```bash
   git push --set-upstream origin [branch-name]
   ```

   La commande ci-dessus crée la branche dans votre dépôt forké.

### 🤝 **Vérification de vos compétences de collaboration : prêt à travailler avec les autres ?**

**Voyons ce que vous pensez de la collaboration :**
- L’idée des forks et des pull requests vous paraît-elle claire maintenant ?
- Quel aspect du travail avec des branches aimeriez-vous davantage pratiquer ?
- Dans quelle mesure vous sentez-vous à l’aise à l’idée de contribuer au projet de quelqu’un d’autre ?

```mermaid
mindmap
  root((Git Collaboration))
    Branching
      Feature branches
      Bug fix branches
      Experimental work
    Pull Requests
      Code review
      Discussion
      Testing
    Best Practices
      Clear commit messages
      Small focused changes
      Good documentation
```

> **De quoi vous donner confiance** : Tous les développeurs que vous admirez ont un jour été nerveux à l’idée de leur première pull request. La communauté GitHub est incroyablement accueillante envers les nouveaux venus !

1. **Ouvrir une PR**. Ensuite, vous devez ouvrir une PR. Pour cela, accédez au dépôt forké sur GitHub. GitHub vous indiquera que vous pouvez créer une nouvelle PR ; cliquez dessus pour accéder à une interface où vous pourrez modifier le titre du message de commit et ajouter une description plus appropriée. Le responsable du dépôt que vous avez forké verra alors cette PR et, avec un peu de chance, l’appréciera et la _fusionnera_. Vous êtes maintenant contributeur, bravo :)

   💡 **Conseil moderne** : Vous pouvez aussi créer des PR à l’aide de GitHub CLI :
   ```bash
   gh pr create --title "Your PR title" --body "Description of changes"
   ```

   🔧 **Bonnes pratiques pour les PR :**
   - Liez les problèmes associés à l’aide de mots-clés comme « Fixes #123 »
   - Ajoutez des captures d’écran pour les modifications de l’interface utilisateur
   - Demandez à des réviseurs précis de participer à la revue
   - Utilisez des PR en brouillon pour les travaux en cours
   - Vérifiez que tous les contrôles CI réussissent avant de demander une revue

1. **Nettoyage**. Il est considéré comme une bonne pratique de _faire le ménage_ après avoir réussi à fusionner une PR. Vous devez nettoyer à la fois votre branche locale et la branche que vous avez envoyée sur GitHub. Commençons par la supprimer localement avec la commande suivante : 

   ```bash
   git branch -d [branch-name]
   ```

   Veillez ensuite à accéder à la page GitHub du dépôt forké et à supprimer la branche distante que vous venez d'y envoyer.

`Pull request` semble être un terme étrange, car en réalité, vous voulez envoyer vos modifications au projet. Mais le responsable du projet (propriétaire du projet) ou l'équipe principale doit examiner vos modifications avant de les fusionner avec la branche « main » du projet ; vous demandez donc réellement à un responsable de décider s'il convient d'apporter une modification.  

Une pull request est l'endroit où l'on peut comparer et discuter des différences introduites dans une branche, avec des revues, des commentaires, des tests intégrés, et bien plus encore. Une bonne pull request suit à peu près les mêmes règles qu'un message de commit. Vous pouvez faire référence à un problème dans le suivi des problèmes, par exemple lorsque votre travail résout un problème. Pour cela, utilisez `#` suivi du numéro de votre problème. Par exemple `#97`.

🤞Croisons les doigts pour que toutes les vérifications réussissent et que le ou les propriétaires du projet fusionnent vos modifications dans le projet🤞

Mettez à jour votre branche de travail locale actuelle avec tous les nouveaux commits de la branche distante correspondante sur GitHub :

`git pull`

## Contribuer à l'open source (une occasion d'avoir un impact !)

Êtes-vous prêt pour quelque chose qui va absolument vous époustoufler ? 🤯 Parlons de la contribution aux projets open source – rien que de penser à partager cela avec vous, j'en ai la chair de poule !

C'est l'occasion de faire partie de quelque chose de vraiment extraordinaire. Imaginez améliorer les outils que des millions de développeurs utilisent chaque jour, ou corriger un bug dans une application que vos amis adorent. Ce n'est pas qu'un rêve – c'est tout l'intérêt de contribuer à l'open source !

Voici ce qui me donne des frissons à chaque fois que j'y pense : chacun des outils avec lesquels vous avez appris – votre éditeur de code, les frameworks que nous allons découvrir, et même le navigateur dans lequel vous lisez ceci – a commencé grâce à quelqu'un exactement comme vous qui faisait sa toute première contribution. Ce brillant développeur qui a créé votre extension VS Code préférée ? Il a lui aussi été débutant et a cliqué sur « créer une pull request » d'une main tremblante, comme vous êtes sur le point de le faire.

Et voici le plus beau : la communauté open source ressemble à la plus grande étreinte collective d'Internet. La plupart des projets recherchent activement de nouveaux contributeurs et comportent des problèmes portant l'étiquette « good first issue », spécialement destinés à des personnes comme vous ! Les responsables sont vraiment ravis de voir de nouveaux contributeurs, car ils se souviennent de leurs propres débuts.

```mermaid
flowchart TD
    A[🔍 Explore GitHub] --> B[🏷️ Find "good first issue"]
    B --> C[📖 Read Contributing Guidelines]
    C --> D[🍴 Fork Repository]
    D --> E[💻 Set Up Local Environment]
    E --> F[🌿 Create Feature Branch]
    F --> G[✨ Make Your Contribution]
    G --> H[🧪 Test Your Changes]
    H --> I[📝 Write Clear Commit]
    I --> J[📤 Push & Create PR]
    J --> K[💬 Engage with Feedback]
    K --> L[🎉 Merged! You're a Contributor!]
    L --> M[🌟 Find Next Issue]
    
    style A fill:#e1f5fe
    style L fill:#c8e6c9
    style M fill:#fff59d
```

Vous n'apprenez pas seulement à coder ici – vous vous préparez à rejoindre une famille mondiale de créateurs qui se réveillent chaque jour en se demandant : « Comment rendre le monde numérique un peu meilleur ? » Bienvenue dans le club ! 🌟

Tout d'abord, trouvons sur GitHub un dépôt (ou **repo**) qui vous intéresse et auquel vous aimeriez apporter une modification. Vous voudrez en copier le contenu sur votre machine.

✅ Pour trouver des dépôts adaptés aux débutants, vous pouvez [effectuer une recherche avec l'étiquette « good-first-issue »](https://github.blog/2020-01-22-browse-good-first-issues-to-start-contributing-to-open-source/).

![Copier un dépôt localement](../../../../translated_images/fr/clone_repo.5085c48d666ead57.webp)

Il existe plusieurs façons de copier du code. L'une d'elles consiste à « cloner » le contenu du dépôt, en utilisant HTTPS, SSH ou GitHub CLI (interface en ligne de commande GitHub). 

Ouvrez votre terminal et clonez le dépôt comme ceci :
```bash
# Using HTTPS
git clone https://github.com/ProjectURL

# Using SSH (requires SSH key setup)
git clone git@github.com:username/repository.git

# Using GitHub CLI
gh repo clone username/repository
```

Pour travailler sur le projet, accédez au bon dossier :
`cd ProjectURL`

Vous pouvez également ouvrir l'ensemble du projet avec :
- **[GitHub Codespaces](https://github.com/features/codespaces)** - L'environnement de développement cloud de GitHub avec VS Code dans le navigateur
- **[GitHub Desktop](https://desktop.github.com/)** - Une application graphique pour les opérations Git  
- **[GitHub.dev](https://github.dev)** - Appuyez sur la touche `.` dans n'importe quel dépôt GitHub pour ouvrir VS Code dans le navigateur
- **VS Code** avec l'extension GitHub Pull Requests

Enfin, vous pouvez télécharger le code dans un dossier compressé. 

### Quelques autres choses intéressantes à propos de GitHub

Vous pouvez ajouter une étoile, suivre et/ou « forker » n'importe quel dépôt public sur GitHub. Vous trouverez les dépôts auxquels vous avez ajouté une étoile dans le menu déroulant en haut à droite. C'est comme ajouter un favori, mais pour du code. 

Les projets ont un suivi des problèmes, généralement sur GitHub dans l'onglet « Issues », sauf indication contraire, où les gens discutent des problèmes liés au projet. L'onglet Pull Requests est l'endroit où les gens discutent et examinent les modifications en cours.

Les projets peuvent aussi avoir des discussions sur des forums, des listes de diffusion ou des canaux de discussion comme Slack, Discord ou IRC.

🔧 **Fonctionnalités modernes de GitHub** :
- **GitHub Discussions** - Forum intégré pour les échanges de la communauté
- **GitHub Sponsors** - Soutenez financièrement les responsables  
- **Onglet Security** - Rapports de vulnérabilités et avis de sécurité
- **Onglet Actions** - Consultez les workflows automatisés et les pipelines CI/CD
- **Onglet Insights** - Analyses des contributeurs, des commits et de l'état du projet
- **Onglet Projects** - Outils de gestion de projet intégrés à GitHub

✅ Explorez votre nouveau dépôt GitHub et essayez quelques fonctionnalités, comme modifier les paramètres, ajouter des informations à votre dépôt, créer un projet (comme un tableau Kanban) et configurer GitHub Actions pour automatiser certaines tâches. Vous pouvez faire beaucoup de choses !

---

## 🚀 Défi 

Très bien, il est temps de mettre à l'épreuve vos nouveaux superpouvoirs GitHub tout neufs ! 🚀 Voici un défi qui va vous aider à tout comprendre de la manière la plus satisfaisante qui soit :

Trouvez un ami (ou ce membre de la famille qui vous demande toujours ce que vous faites avec tout ce « truc d'informatique ») et lancez-vous ensemble dans une aventure de programmation collaborative ! C'est là que la vraie magie opère : créez un projet, demandez-lui de le forker, créez quelques branches et fusionnez des modifications comme les pros que vous êtes en train de devenir.

Je ne vais pas vous mentir : vous allez probablement rire à un moment (surtout si vous essayez tous les deux de modifier la même ligne), peut-être vous gratter la tête en pleine confusion, mais vous vivrez certainement ces merveilleux moments de révélation qui rendent tout cet apprentissage si précieux. En plus, partager cette première fusion réussie avec quelqu'un d'autre a quelque chose de spécial : c'est comme une petite célébration du chemin parcouru !

Vous n'avez pas encore de partenaire de programmation ? Pas de souci ! La communauté GitHub regorge de personnes incroyablement accueillantes qui se souviennent de ce que c'était que de débuter. Cherchez des dépôts portant l'étiquette « good first issue » : ils vous disent en gros « Hé, les débutants, venez apprendre avec nous ! » N'est-ce pas génial ?

## Quiz de fin de cours
[Quiz de fin de cours](https://ff-quizzes.netlify.app/web/quiz/4)

## Révision et poursuite de l'apprentissage

Ouf ! 🎉 Regardez-vous : vous venez de maîtriser les bases de GitHub comme un véritable champion ! Si vous avez l'esprit un peu saturé en ce moment, c'est tout à fait normal et, honnêtement, c'est bon signe. Vous venez d'apprendre des outils avec lesquels il m'a fallu des semaines pour me sentir à l'aise quand j'ai commencé.

Git et GitHub sont incroyablement puissants (vraiment, très puissants), et tous les développeurs que je connais – y compris ceux qui semblent être des magiciens aujourd'hui – ont dû s'entraîner et tâtonner un peu avant que tout ne devienne clair. Le fait que vous soyez arrivé au bout de cette leçon signifie que vous êtes déjà en bonne voie pour maîtriser certains des outils les plus importants de la boîte à outils d'un développeur.

Voici quelques ressources absolument fantastiques pour vous aider à vous entraîner et à devenir encore plus formidable :

- [Guide de contribution aux logiciels open source](https://opensource.guide/how-to-contribute/#how-to-submit-a-contribution) – Votre feuille de route pour faire la différence
- [Antisèche Git](https://training.github.com/downloads/github-git-cheat-sheet/) – Gardez-la à portée de main pour pouvoir la consulter rapidement !

Et n'oubliez pas : c'est en pratiquant qu'on progresse, pas en cherchant la perfection ! Plus vous utilisez Git et GitHub, plus cela devient naturel. GitHub a créé des cours interactifs formidables qui vous permettent de vous entraîner dans un environnement sécurisé :

- [Introduction à GitHub](https://github.com/skills/introduction-to-github)
- [Communiquer avec Markdown](https://github.com/skills/communicate-using-markdown)  
- [GitHub Pages](https://github.com/skills/github-pages)
- [Gérer les conflits de fusion](https://github.com/skills/resolve-merge-conflicts)

**Envie d'aller à l'aventure ? Découvrez ces outils modernes :**
- [Documentation de GitHub CLI](https://cli.github.com/manual/) – Pour vous sentir comme un magicien de la ligne de commande
- [Documentation de GitHub Codespaces](https://docs.github.com/en/codespaces) – Codez dans le cloud !
- [Documentation de GitHub Actions](https://docs.github.com/en/actions) – Automatisez tout
- [Bonnes pratiques Git](https://www.atlassian.com/git/tutorials/comparing-workflows) – Passez au niveau supérieur dans votre workflow 

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Créez un projet collaboratif de développement web qui illustre le workflow GitHub complet que vous avez appris dans cette leçon. Ce défi vous permettra de vous exercer à créer un dépôt, à utiliser les fonctionnalités de collaboration et à suivre des workflows Git modernes dans un scénario concret.

**Consigne :** Créez un nouveau dépôt GitHub public pour un projet simple intitulé « Ressources de développement web ». Le dépôt doit contenir un fichier README.md bien structuré, répertoriant des outils et des ressources utiles au développement web, organisés par catégories (HTML, CSS, JavaScript, etc.). Configurez le dépôt conformément aux normes communautaires, notamment en ajoutant une licence, des consignes de contribution et un code de conduite. Créez au moins deux branches de fonctionnalités : l'une pour ajouter des ressources CSS et l'autre pour ajouter des ressources JavaScript. Effectuez des commits sur chaque branche avec des messages descriptifs, puis créez des pull requests pour fusionner les modifications dans main. Activez des fonctionnalités GitHub telles que Issues et Discussions, et configurez un workflow GitHub Actions de base pour les vérifications automatisées.

## Devoir 

Votre mission, si vous décidez de l'accepter : suivez le cours [Introduction à GitHub](https://github.com/skills/introduction-to-github) sur GitHub Skills. Ce cours interactif vous permettra de mettre en pratique tout ce que vous avez appris dans un environnement sécurisé et guidé. En plus, vous obtiendrez un badge sympa à la fin ! 🏅

**Prêt à relever d'autres défis ?**
- Configurez l'authentification SSH pour votre compte GitHub (fini les mots de passe !)
- Essayez d'utiliser GitHub CLI pour vos opérations Git quotidiennes
- Créez un dépôt avec un workflow GitHub Actions
- Découvrez GitHub Codespaces en ouvrant ce dépôt dans un éditeur cloud

---

## 🚀 Votre parcours vers la maîtrise de GitHub

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ajoutez une étoile à ce dépôt et à 3 autres projets qui vous intéressent
- [ ] Configurez l'authentification à deux facteurs sur votre compte GitHub
- [ ] Créez un README simple pour votre premier dépôt
- [ ] Suivez 5 développeurs dont le travail vous inspire

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Terminez le quiz de fin de leçon et faites le point sur votre parcours avec GitHub
- [ ] Configurez des clés SSH pour vous authentifier sur GitHub sans mot de passe
- [ ] Effectuez votre premier commit significatif avec un excellent message de commit
- [ ] Explorez l'onglet « Explore » de GitHub pour découvrir les projets tendance
- [ ] Entraînez-vous à forker un dépôt et à y apporter une petite modification

### 📅 **Votre aventure GitHub d'une semaine**
- [ ] Suivez les cours GitHub Skills (Introduction à GitHub, Markdown)
- [ ] Effectuez votre première pull request sur un projet open source
- [ ] Configurez un site GitHub Pages pour présenter votre travail
- [ ] Participez aux discussions GitHub sur les projets qui vous intéressent
- [ ] Créez un dépôt respectant les normes communautaires (README, licence, etc.)
- [ ] Essayez GitHub Codespaces pour le développement dans le cloud

### 🌟 **Votre transformation en un mois**
- [ ] Contribuez à 3 projets open source différents
- [ ] Accompagnez une personne qui débute sur GitHub (et faites passer le message !)
- [ ] Configurez des workflows automatisés avec GitHub Actions
- [ ] Créez un portfolio présentant vos contributions sur GitHub
- [ ] Participez à Hacktoberfest ou à d'autres événements communautaires similaires
- [ ] Devenez responsable de votre propre projet auquel d'autres personnes contribuent

### 🎓 **Bilan final de votre maîtrise de GitHub**

**Célébrez le chemin parcouru :**
- Qu'est-ce que vous préférez dans l'utilisation de GitHub ?
- Quelle fonctionnalité de collaboration vous enthousiasme le plus ?
- À quel point vous sentez-vous prêt à contribuer à l'open source maintenant ?
- Quel est le premier projet auquel vous souhaitez contribuer ?

```mermaid
journey
    title Your GitHub Confidence Journey
    section Today
      Nervous: 3: You
      Curious: 4: You
      Excited: 5: You
    section This Week
      Practicing: 4: You
      Contributing: 5: You
      Connecting: 5: You
    section Next Month
      Collaborating: 5: You
      Leading: 5: You
      Inspiring Others: 5: You
```

> 🌍 **Bienvenue dans la communauté mondiale des développeurs !** Vous avez désormais les outils pour collaborer avec des millions de développeurs dans le monde entier. Votre première contribution peut vous sembler modeste, mais n'oubliez pas que chaque grand projet open source a commencé par quelqu'un qui effectuait son tout premier commit. La question n'est pas de savoir si vous aurez un impact, mais quel merveilleux projet bénéficiera en premier de votre point de vue unique ! 🚀

N'oubliez pas : tous les experts ont un jour été débutants. Vous en êtes capable ! 💪

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->