# Introduction à GitHub

Salut, futur développeur! 👋 Prêt à rejoindre des millions de programmeurs du monde entier ? Je suis vraiment ravi de te présenter GitHub : imagine un réseau social pour les programmeurs, sauf qu'au lieu de partager des photos de nos repas, nous partageons du code et créons ensemble des choses incroyables!

Voici ce qui me sidère complètement : chaque application sur ton téléphone, chaque site Web que tu visites et la plupart des outils que tu apprendras à utiliser ont été créés par des équipes de développeurs qui collaborent sur des plateformes comme GitHub. Cette application musicale que tu adores ? Quelqu'un comme toi y a contribué. Ce jeu dont tu ne peux plus te passer ? Oui, il a probablement été créé grâce à une collaboration sur GitHub. Et maintenant, TU vas apprendre à faire partie de cette incroyable communauté!

Je sais que cela peut sembler beaucoup au début — je me souviens très bien d'avoir fixé ma première page GitHub en me demandant « Mais qu'est-ce que tout cela veut dire ? » Mais voilà : chaque développeur a commencé exactement là où tu te trouves maintenant. À la fin de cette leçon, tu auras ton propre dépôt GitHub (considère-le comme une vitrine personnelle de tes projets dans le cloud), et tu sauras comment enregistrer ton travail, le partager avec d'autres et même contribuer à des projets utilisés par des millions de personnes. 

Nous allons faire ce voyage ensemble, étape par étape. Pas de précipitation, pas de pression : juste toi, moi et quelques outils vraiment géniaux qui vont devenir tes nouveaux meilleurs amis!

![Introduction à GitHub](../../../../translated_images/fr/webdev101-github.8846d7971abef6f9.webp)
> Sketchnote par [Tomomi Imura](https://twitter.com/girlie_mac)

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

## Quiz préliminaire
[Quiz préliminaire](https://ff-quizzes.netlify.app/web/quiz/3)

## Introduction

Avant de plonger dans les choses vraiment passionnantes, préparons ton ordinateur pour profiter de la magie de GitHub! Imagine que tu ranges tes fournitures artistiques avant de créer un chef-d'œuvre : avoir les bons outils à portée de main rend tout beaucoup plus simple et agréable.

Je vais te guider personnellement à travers chaque étape de la configuration, et je te promets que c'est loin d'être aussi intimidant que cela peut en avoir l'air au premier abord. Si tu ne comprends pas immédiatement quelque chose, c'est tout à fait normal! Je me souviens de la configuration de mon premier environnement de développement : j'avais l'impression d'essayer de lire des hiéroglyphes anciens. Chaque développeur est passé exactement par là, en se demandant s'il s'y prenait correctement. Révélation : si tu es ici en train d'apprendre, tu t'y prends déjà très bien! 🌟

Dans cette leçon, nous verrons :

- le suivi du travail que tu effectues sur ton ordinateur
- la collaboration avec d'autres personnes sur des projets
- comment contribuer à des logiciels open source

### Prérequis

Préparons ton ordinateur pour profiter de la magie de GitHub! Ne t'inquiète pas : tu n'auras à effectuer cette configuration qu'une seule fois, et tu seras ensuite prêt pour toute ton aventure de programmation.

Très bien, commençons par les bases! D'abord, vérifions si Git est déjà installé sur ton ordinateur. Git, c'est un peu comme un assistant très intelligent qui mémorise chaque modification apportée à ton code — bien mieux que d'appuyer frénétiquement sur Ctrl+S toutes les deux secondes (on est tous passés par là!).

Voyons si Git est déjà installé en saisissant cette commande magique dans ton terminal :
`git --version`

Si Git n'est pas encore installé, pas de souci! Rends-toi simplement sur [télécharger Git](https://git-scm.com/downloads) et télécharge-le. Une fois l'installation terminée, nous devons correctement présenter Git à ton sujet :

> 💡 **Première configuration**: Ces commandes indiquent à Git qui tu es. Ces informations seront associées à chacun de tes commits ; choisis donc un nom et une adresse e-mail que tu acceptes de partager publiquement.

```bash
git config --global user.name "your-name"
git config --global user.email "your-email"
```

Pour vérifier si Git est déjà configuré, tu peux saisir :
```bash
git config --list
```

Tu auras également besoin d'un compte GitHub, d'un éditeur de code (comme Visual Studio Code), et tu devras ouvrir ton terminal (ou l'invite de commandes).

Rends-toi sur [github.com](https://github.com/) et crée un compte si ce n'est pas déjà fait, ou connecte-toi et complète ton profil. 

💡 **Conseil moderne**: Envisage de configurer des [clés SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) ou d'utiliser [GitHub CLI](https://cli.github.com/) pour simplifier l'authentification sans mot de passe. 

✅ GitHub n'est pas la seule plateforme d'hébergement de code au monde ; il en existe d'autres, mais GitHub est la plus connue

### Préparation

Tu auras besoin d'un dossier contenant un projet de code sur ton ordinateur local (ordinateur portable ou PC), ainsi que d'un dépôt public sur GitHub qui servira d'exemple pour apprendre à contribuer aux projets d'autres personnes.  

### Protéger ton code

Parlons un instant de sécurité — mais ne t'inquiète pas, nous n'allons pas te submerger de choses effrayantes! Imagine ces pratiques de sécurité comme le fait de verrouiller ta voiture ou ta maison. Ce sont des habitudes simples qui deviennent naturelles et protègent tout le travail que tu as accompli.

Nous te montrerons dès le départ les façons modernes et sécurisées de travailler avec GitHub. Ainsi, tu prendras de bonnes habitudes qui te seront utiles tout au long de ta carrière dans le développement.

Lorsque tu travailles avec GitHub, il est important de respecter les bonnes pratiques de sécurité :

| Domaine de sécurité | Bonne pratique | Pourquoi c'est important |
|---------------|---------------|----------------|
| **Authentification** | Utilise des clés SSH ou des jetons d'accès personnels | Les mots de passe sont moins sécurisés et sont progressivement abandonnés |
| **Authentification à deux facteurs** | Active l'authentification à deux facteurs sur ton compte GitHub | Ajoute une couche de protection supplémentaire à ton compte |
| **Sécurité des dépôts** | Ne valide jamais d'informations sensibles | Les clés API et les mots de passe ne doivent jamais se trouver dans des dépôts publics |
| **Gestion des dépendances** | Active Dependabot pour les mises à jour | Tes dépendances restent ainsi sécurisées et à jour |

> ⚠️ **Rappel de sécurité essentiel**: Ne valide jamais de clés API, de mots de passe ni d'autres informations sensibles dans un dépôt. Utilise des variables d'environnement et des `.gitignore` fichiers pour protéger les données sensibles.

**Configuration de l'authentification moderne:**

```bash
# Generate SSH key (modern ed25519 algorithm)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Set up Git to use SSH
git remote set-url origin git@github.com:username/repository.git
```

> 💡 **Conseil de pro**: Les clés SSH évitent d'avoir à saisir des mots de passe à répétition et sont plus sécurisées que les méthodes d'authentification traditionnelles.

---

## Gérer ton code comme un pro

Bon, c'est LÀ que les choses deviennent vraiment passionnantes! 🎉 Nous allons apprendre à suivre et à gérer ton code comme les pros, et franchement, c'est l'une de mes choses préférées à enseigner, car cela change vraiment la donne.

Imagine que tu écrives une histoire géniale et que tu veuilles garder une trace de chaque brouillon, de chaque modification brillante et de chaque moment où tu te dis « Attends, c'est génial!! ». C'est exactement ce que Git fait pour ton code! C'est comme avoir le carnet de voyage dans le temps le plus incroyable qui soit, et qui se souvient de TOUT : chaque frappe, chaque modification, chaque moment où tu te dis « Oups, j'ai tout cassé », que tu peux annuler instantanément.

Pour être honnête, cela peut sembler difficile au début. Quand j'ai commencé, je me disais : « Pourquoi ne puis-je pas simplement enregistrer mes fichiers comme d'habitude ? » Mais crois-moi : une fois que tu auras compris Git (et tu y arriveras!), tu connaîtras l'un de ces moments de révélation où tu te demanderas : « Comment ai-je pu coder SANS ça ? » C'est comme découvrir que tu peux voler alors que tu as marché partout toute ta vie!

Imaginons que tu aies un dossier local contenant un projet de code et que tu veuilles commencer à suivre ta progression avec Git, le système de contrôle de version. Certaines personnes comparent l'utilisation de Git à l'écriture d'une lettre d'amour à ton futur toi. En relisant tes messages de commit quelques jours, semaines ou mois plus tard, tu pourras te rappeler pourquoi tu as pris une décision ou « revenir en arrière » sur une modification — à condition de rédiger de bons « messages de commit ».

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

### Tâche : créer ton premier dépôt!

> 🎯 **Ta mission (et je suis tellement ravi pour toi!)**: Nous allons créer ensemble ton tout premier dépôt GitHub! À la fin, tu auras ton petit coin d'Internet où se trouvera ton code, et tu auras effectué ton premier « commit » (c'est le terme des développeurs pour désigner l'enregistrement de ton travail de manière très intelligente). 
>
> C'est vraiment un moment spécial : tu es sur le point de rejoindre officiellement la communauté mondiale des développeurs! Je me souviens encore de l'excitation que j'ai ressentie en créant mon premier dépôt et en me disant : « Waouh, je suis vraiment en train de le faire!"

Parcourons cette aventure ensemble, étape par étape. Prends ton temps pour chaque partie : il n'y a aucun prix à gagner en se dépêchant, et je te promets que chaque étape sera claire. N'oublie pas que chaque superstar du code que tu admires était un jour exactement à ta place, sur le point de créer son premier dépôt. C'est génial, non ?

> Regarde la vidéo
> 
> [![Vidéo sur les bases de Git et GitHub](https://img.youtube.com/vi/9R31OUPpxU4/0.jpg)](https://www.youtube.com/watch?v=9R31OUPpxU4)

**Faisons-le ensemble:**

1. **Crée ton dépôt sur GitHub**. Rends-toi sur GitHub.com et cherche le bouton vert vif **Nouveau** bouton (ou le signe **+** dans le coin supérieur droit). Clique dessus et sélectionne **Nouveau dépôt**.

   Voici ce qu'il faut faire :
   1. Donne un nom à ton dépôt — choisis quelque chose qui a du sens pour toi!
   1. Ajoute une description si tu le souhaites (cela aidera les autres à comprendre le sujet de ton projet)
   1. Décide si tu veux qu'il soit public (tout le monde pourra le voir) ou privé (visible uniquement par toi)
   1. Je te recommande de cocher la case pour ajouter un fichier README — c'est comme la page d'accueil de ton projet
   1. Clique sur **Créer un dépôt** et célèbre ça : tu viens de créer ton premier dépôt! 🎉

2. **Accède au dossier de ton projet**. Ouvrons maintenant ton terminal (ne t'inquiète pas, c'est moins effrayant que ça en a l'air!). Nous devons indiquer à ton ordinateur où se trouvent les fichiers de ton projet. Saisis cette commande :

   ```bash
   cd [name of your folder]
   ```

   **Voici ce que nous faisons:**
   - En gros, nous disons : « Hé, ordinateur, conduis-moi au dossier de mon projet »
   - C'est comme ouvrir un dossier spécifique sur ton bureau, mais avec des commandes textuelles
   - Remplace `[name of your folder]` par le nom réel du dossier de ton projet

3. **Transforme ton dossier en dépôt Git**. C'est là que la magie opère! Saisis :

   ```bash
   git init
   ```

   **Voici ce qui vient de se passer (c'est plutôt chouette!):**
   - Git vient de créer un dossier `.git` caché dans ton projet — tu ne le verras pas, mais il est bien là!
   - Ton dossier habituel est maintenant un « dépôt » qui peut suivre toutes les modifications que tu apportes
   - Imagine que tu donnes des superpouvoirs à ton dossier pour qu'il se souvienne de tout

4. **Vérifie ce qui se passe**. Voyons ce que Git pense de ton projet pour le moment :

   ```bash
   git status
   ```

   **Comprendre ce que Git te dit:**
   
   Tu pourrais voir quelque chose qui ressemble à ceci :

   ```output
   Changes not staged for commit:
   (use "git add <file>..." to update what will be committed)
   (use "git restore <file>..." to discard changes in working directory)

        modified:   file.txt
        modified:   file2.txt
   ```

   **Pas de panique! Voici ce que cela signifie:**
   - Les fichiers en **rouge** ont été modifiés, mais ne sont pas encore prêts à être enregistrés
   - Les fichiers en **vert** (lorsque tu les vois) sont prêts à être enregistrés
   - Git t'indique gentiment exactement ce que tu peux faire ensuite

   > 💡 **Conseil de pro**: La commande `git status` est ta meilleure alliée! Utilise-la chaque fois que tu ne sais pas ce qui se passe. C'est comme demander à Git : « Hé, quelle est la situation en ce moment ? »

5. **Prépare tes fichiers pour l'enregistrement** (c'est ce qu'on appelle la « mise en zone de préparation »):

   ```bash
   git add .
   ```

   **Ce que nous venons de faire:**
   - Nous avons dit à Git : « Hé, je veux inclure TOUS mes fichiers dans le prochain enregistrement »
   - L'astérisque `.` signifie « tout ce qui se trouve dans ce dossier »
   - Tes fichiers sont maintenant « préparés » et prêts pour l'étape suivante

   **Tu veux être plus sélectif?** Tu peux n'ajouter que des fichiers spécifiques :

   ```bash
   git add [file or folder name]
   ```

   **Pourquoi vouloir faire ça?**
   - Parfois, tu veux enregistrer ensemble des modifications liées
   - Cela t'aide à organiser ton travail en groupes logiques
   - Il devient plus facile de comprendre ce qui a changé et à quel moment

   **Tu as changé d'avis?** Pas de souci! Tu peux retirer des fichiers de la zone de préparation comme ceci :

   ```bash
   # Unstage everything
   git reset
   
   # Unstage just one file
   git reset [file name]
   ```

   Ne t'inquiète pas : cela ne supprime pas ton travail, cela retire simplement les fichiers de la liste de ceux « prêts à être enregistrés ».

6. **Enregistre ton travail définitivement** (en créant ton premier commit!):

   ```bash
   git commit -m "first commit"
   ```

   **🎉 Félicitations! Tu viens de créer ton premier commit!**
   
   **Voici ce qui vient de se passer:**
   - Git a pris un « instantané » de tous les fichiers préparés à cet instant précis
   - Ton message de commit « first commit » explique ce que représente ce point d'enregistrement
   - Git a attribué un identifiant unique à cet instantané afin que tu puisses toujours le retrouver plus tard
   - Tu as officiellement commencé à suivre l'historique de ton projet!

   > 💡 **Tes futurs messages de commit**: Pour tes prochains commits, sois plus précis! Au lieu d'écrire « trucs mis à jour », essaie « Ajout du formulaire de contact à la page d'accueil » ou « Correction d'un bug dans le menu de navigation ». Ton futur toi te remerciera!

7. **Relie ton projet local à GitHub**. Pour le moment, ton projet n'existe que sur ton ordinateur. Relions-le à ton dépôt GitHub pour que tu puisses le partager avec le monde entier!

   Commence par accéder à la page de ton dépôt GitHub et copier son URL. Reviens ensuite ici et saisis :

   ```bash
   git remote add origin https://github.com/username/repository_name.git
   ```
   
   (Remplace cette URL par l'URL réelle de ton dépôt!)

   **Ce que nous venons de faire:**
   - Nous avons créé une connexion entre ton projet local et ton dépôt GitHub
   - « Origin » n’est qu’un surnom pour votre dépôt GitHub : c’est comme ajouter un contact à votre téléphone
   - Votre dépôt Git local sait maintenant où envoyer votre code lorsque vous serez prêt à le partager

   💡 **Méthode plus simple**: Si GitHub CLI est installé, vous pouvez le faire en une seule commande :
   ```bash
   gh repo create my-repo --public --push --source=.
   ```

8. **Envoyer votre code sur GitHub** (le grand moment!):

   ```bash
   git push -u origin main
   ```

   **🚀 Ça y est! Vous envoyez votre code sur GitHub!**
   
   **Que se passe-t-il:**
   - Vos commits quittent votre ordinateur pour rejoindre GitHub
   - L’option `-u` configure une connexion permanente pour faciliter les prochains envois
   - « main » est le nom de votre branche principale (comme le dossier principal)
   - Après cela, il vous suffira de saisir `git push` pour les prochains envois!

   💡 **Petite précision**: Si votre branche porte un autre nom (comme « master »), utilisez ce nom à la place. Vous pouvez le vérifier avec `git branch --show-current`.

9. **Votre nouveau rythme de programmation quotidien** (c’est là que ça devient addictif!):

   Désormais, chaque fois que vous apporterez des modifications à votre projet, il vous suffira de suivre ces trois étapes :

   ```bash
   git add .
   git commit -m "describe what you changed"
   git push
   ```

   **Cela deviendra le rythme naturel de votre travail:**
   - Apportez des modifications géniales à votre code ✨
   - Ajoutez-les à l’index avec `git add` (« Hé Git, prête attention à ces changements!")
   - Enregistrez-les avec `git commit` et un message descriptif (vous vous en remercierez plus tard!)
   - Partagez-les avec le monde entier à l’aide de `git push` 🚀
   - Et recommencez — sérieusement, cela deviendra aussi naturel que de respirer!

   J’adore cette méthode, car elle ressemble aux multiples points de sauvegarde d’un jeu vidéo. Vous avez fait une modification qui vous plaît ? Validez-la! Vous voulez tenter quelque chose de risqué ? Aucun problème : vous pouvez toujours revenir à votre dernier commit si les choses tournent mal!

   > 💡 **Conseil**: Vous voudrez peut-être aussi adopter un fichier `.gitignore` pour éviter que des fichiers que vous ne souhaitez pas suivre apparaissent sur GitHub — comme ce fichier de notes conservé dans le même dossier, mais qui n’a pas sa place dans un dépôt public. Vous trouverez des modèles de fichiers `.gitignore` dans [modèles .gitignore](https://github.com/github/gitignore) ou en créer un à l’aide de [gitignore.io](https://www.toptal.com/developers/gitignore).

### 🧠 **Premier dépôt : qu’en avez-vous pensé ??**

**Prenez un instant pour célébrer et faire le point:**
- Qu’avez-vous ressenti en voyant votre code apparaître sur GitHub pour la première fois ?
- Quelle étape vous a semblé la plus déroutante, et laquelle vous a paru étonnamment facile ?
- Pouvez-vous expliquer avec vos propres mots la différence entre `git add`, `git commit`, et `git push` ?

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

> **À retenir**: Même les développeurs expérimentés oublient parfois les commandes exactes. Il faut de la pratique pour que cette méthode devienne un automatisme — vous vous en sortez très bien!

#### Méthodes de travail Git modernes

Envisagez d’adopter les pratiques modernes suivantes :

- **Conventional Commits**: Utilisez un format de message de commit standardisé, comme `feat:`, `fix:`, `docs:`, etc. Pour en savoir plus, consultez [conventionalcommits.org](https://www.conventionalcommits.org/)
- **Commits atomiques**: Faites en sorte que chaque commit corresponde à un seul changement logique
- **Commits fréquents**: Validez souvent vos changements avec des messages descriptifs, plutôt que de faire de gros commits espacés

#### Messages de commit

Une excellente ligne d’objet pour un commit Git complète la phrase suivante :
Si ce commit est appliqué, il va <your subject line here>

Pour l’objet, utilisez l’impératif au présent : « modifier » et non « modifié » ni « modifie ». 
Comme pour l’objet, dans le corps du message (facultatif) utilisez également l’impératif au présent. Le corps du message doit expliquer la raison du changement et la comparer au comportement précédent. Vous expliquez `why`, et non `how`.

✅ Prenez quelques minutes pour parcourir GitHub. Pouvez-vous trouver un message de commit particulièrement réussi ? Et un message très minimaliste ? Selon vous, quelles informations sont les plus importantes et utiles à transmettre dans un message de commit ?

## Travailler avec d’autres personnes (La partie amusante!)

Accrochez-vous, car c’est là que GitHub devient absolument magique! 🪄 Vous maîtrisez la gestion de votre propre code, mais nous allons maintenant aborder ma partie préférée : collaborer avec des personnes formidables du monde entier.

Imaginez : demain matin, vous découvrez qu’une personne à Tokyo a amélioré votre code pendant que vous dormiez. Puis quelqu’un à Berlin corrige un bogue qui vous bloquait. Dans l’après-midi, un développeur de São Paulo ajoute une fonctionnalité à laquelle vous n’aviez même pas pensé. Ce n’est pas de la science-fiction : c’est simplement un mardi dans l’univers GitHub.!

Ce qui m’enthousiasme vraiment, c’est que les compétences de collaboration que vous allez apprendre sont EXACTEMENT celles que les équipes de Google, Microsoft et de vos jeunes entreprises préférées utilisent chaque jour. Vous n’apprenez pas seulement à utiliser un outil génial : vous apprenez le langage secret qui permet au monde entier du logiciel de collaborer. 

Sérieusement, lorsque vous aurez éprouvé l’excitation de voir quelqu’un fusionner votre première pull request, vous comprendrez pourquoi les développeurs sont si passionnés par l’open source. C’est comme faire partie du plus grand et du plus créatif des projets d’équipe au monde.!

> Regardez la vidéo
>
> [![Vidéo sur les bases de Git et GitHub](https://img.youtube.com/vi/bFCM-PC3cu8/0.jpg)](https://www.youtube.com/watch?v=bFCM-PC3cu8)

La principale raison de publier du contenu sur GitHub était de pouvoir collaborer avec d’autres développeurs.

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

Vous voulez donner à votre dépôt une apparence professionnelle et accueillante ? Accédez à votre dépôt et cliquez sur `Insights > Community`. Cette fonctionnalité pratique vous montre comment votre projet se compare aux pratiques que la communauté GitHub considère comme de bonnes pratiques pour un dépôt.

> 🎯 **Faites briller votre projet**: Un dépôt bien organisé et accompagné d’une bonne documentation, c’est comme une vitrine propre et accueillante. Cela montre que vous prenez votre travail au sérieux et donne envie aux autres d’y contribuer!

**Voici ce qui fait la qualité d’un dépôt:**

| Élément à ajouter | Pourquoi c’est important | Ce que cela vous apporte |
|-------------|-------------------|---------------------|
| **Description** | La première impression compte! | Les visiteurs comprennent immédiatement ce que fait votre projet |
| **README** | La page d’accueil de votre projet | Comme un guide accueillant pour les nouveaux visiteurs |
| **Consignes de contribution** | Montre que vous accueillez volontiers les contributions | Les gens savent exactement comment vous aider |
| **Code de conduite** | Crée un espace accueillant | Tout le monde se sent le bienvenu pour participer |
| **Licence** | Clarté juridique | Les autres savent comment utiliser votre code |
| **Politique de sécurité** | Montre que vous êtes responsable | Témoigne de pratiques professionnelles |

> 💡 **Conseil de pro**: GitHub propose des modèles pour tous ces fichiers. Lors de la création d’un dépôt, cochez les cases pour générer automatiquement ces fichiers.

**Fonctionnalités GitHub modernes à découvrir:**

🤖 **Automatisation et intégration continue/livraison continue:**
- **GitHub Actions** pour automatiser les tests et le déploiement
- **Dependabot** pour mettre automatiquement à jour les dépendances

💬 **Communauté et gestion de projet:**
- **GitHub Discussions** pour les échanges communautaires au-delà des issues
- **GitHub Projects** pour gérer des projets sous forme de tableau kanban
- **Règles de protection des branches** pour garantir le respect des normes de qualité du code


Toutes ces ressources faciliteront l’intégration des nouveaux membres de l’équipe. Ce sont généralement les éléments que les nouveaux contributeurs consultent avant même de regarder votre code, afin de savoir si votre projet est le bon endroit où consacrer leur temps.

✅ Les fichiers README, même s’ils prennent du temps à préparer, sont souvent négligés par les responsables de dépôt débordés. Pouvez-vous trouver un exemple particulièrement descriptif ? Remarque : il existe des [outils pour vous aider à créer de bons fichiers README](https://www.makeareadme.com/) que vous pourriez essayer.

### Exercice : fusionner du code

La documentation destinée aux contributeurs aide les gens à participer au projet. Elle explique les types de contributions que vous recherchez et décrit le fonctionnement du processus. Pour contribuer à votre dépôt GitHub, les contributeurs devront suivre plusieurs étapes :


1. **Créer un fork de votre dépôt** Vous voudrez probablement que les gens _créent un fork de_ votre projet. Créer un fork signifie créer une copie de votre dépôt sur leur profil GitHub.
1. **Cloner le dépôt**. À partir de là, ils cloneront le projet sur leur ordinateur. 
1. **Créer une branche**. Vous leur demanderez de créer une _branche_ pour y effectuer leur travail. 
1. **Limiter leurs changements à un seul domaine**. Demandez aux contributeurs de se concentrer sur une seule chose à la fois : ainsi, vous aurez davantage de chances de pouvoir _fusionner_ leurs changements. Imaginez qu’ils corrigent un bogue, ajoutent une fonctionnalité et mettent à jour plusieurs tests : que faire si vous voulez, ou ne pouvez, intégrer que deux de ces trois changements, voire un seul ?

✅ Imaginez une situation où les branches sont particulièrement essentielles pour écrire et livrer du bon code. Quels cas d’utilisation vous viennent à l’esprit ?

> N’oubliez pas : soyez le changement que vous voulez voir dans le monde et créez aussi des branches pour votre propre travail. Chaque commit que vous effectuez sera enregistré sur la branche sur laquelle vous vous trouvez actuellement. Utilisez `git status` pour savoir de quelle branche il s’agit.

Passons en revue le processus de contribution. Imaginons que le contributeur ait déjà _créé un fork_ et _cloné_ le dépôt afin d’avoir un dépôt Git prêt à être modifié sur son ordinateur :

1. **Créer une branche**. Utilisez la commande `git branch` pour créer une branche qui contiendra les changements qu’il souhaite proposer :

   ```bash
   git branch [branch-name]
   ```

   > 💡 **Méthode moderne**: Vous pouvez aussi créer la nouvelle branche et basculer dessus en une seule commande :
   ```bash
   git switch -c [branch-name]
   ```

1. **Basculer vers la branche de travail**. Basculez vers la branche indiquée et mettez à jour le répertoire de travail avec `git switch`:

   ```bash
   git switch [branch-name]
   ```

   > 💡 **À savoir : méthode moderne**: `git switch` est le remplacement moderne de `git checkout` pour changer de branche. Cette commande est plus claire et plus sûre pour les débutants.

1. **Effectuer le travail**. À ce stade, vous pouvez apporter vos changements. N’oubliez pas d’en informer Git à l’aide des commandes suivantes :

   ```bash
   git add .
   git commit -m "my changes"
   ```

   > ⚠️ **Qualité du message de commit**: Veillez à donner un nom pertinent à votre commit, pour vous-même comme pour la personne responsable du dépôt auquel vous contribuez. Précisez ce que vous avez modifié!

1. **Fusionner votre travail dans la branche `main` principale**. À un moment donné, vous aurez terminé votre travail et voudrez le combiner avec celui de la branche `main` principale. La branche `main` a peut-être changé entre-temps ; veillez donc d’abord à la mettre à jour avec les commandes suivantes :

   ```bash
   git switch main
   git pull
   ```

   À ce stade, vous devez vous assurer que les situations de _conflit_, où Git ne parvient pas facilement à _combiner_ les changements se produisent dans votre branche de travail. Exécutez donc les commandes suivantes :

   ```bash
   git switch [branch_name]
   git merge main
   ```

   La commande `git merge main` intégrera dans votre branche tous les changements provenant de `main` . Avec un peu de chance, vous pourrez continuer sans problème. Sinon, VS Code vous indiquera où Git est _perplexe_ et vous pourrez modifier les fichiers concernés pour préciser quel contenu est le plus exact.

   💡 **Autre méthode moderne**: Envisagez d’utiliser `git rebase` pour obtenir un historique plus clair :
   ```bash
   git rebase main
   ```
   Cette opération rejoue vos commits au-dessus de la dernière version de la branche main, créant ainsi un historique linéaire.

1. **Envoyer votre travail sur GitHub**. Envoyer votre travail sur GitHub implique deux choses : pousser votre branche vers votre dépôt, puis ouvrir une PR (pull request).

   ```bash
   git push --set-upstream origin [branch-name]
   ```

   La commande ci-dessus crée la branche dans votre dépôt forké.

### 🤝 **Bilan des compétences de collaboration : prêt à travailler avec les autres ??**

**Voyons ce que vous pensez de la collaboration:**
- Comprenez-vous maintenant le principe des forks et des pull requests ?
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

> **Un petit encouragement**: Tous les développeurs que vous admirez ont un jour été nerveux à l’idée d’envoyer leur première pull request. La communauté GitHub est incroyablement accueillante envers les débutants!

1. **Ouvrir une PR**. Ensuite, vous voudrez ouvrir une PR. Pour cela, accédez au dépôt forké sur GitHub. GitHub vous indiquera que vous pouvez créer une nouvelle PR. Cliquez dessus pour accéder à une interface où vous pourrez modifier le titre du message de commit et rédiger une description plus appropriée. La personne responsable du dépôt que vous avez forké verra alors cette PR et _avec un peu de chance_ l’appréciera et _fusionnera_ votre PR. Vous voilà contributeur, youpi :)

   💡 **Conseil moderne**: Vous pouvez également créer des PR avec GitHub CLI :
   ```bash
   gh pr create --title "Your PR title" --body "Description of changes"
   ```

   🔧 **Bonnes pratiques pour les PR**:
   - Associez les issues pertinentes à l’aide de mots-clés comme « Fixes #123 » #123"
   - Ajoutez des captures d’écran pour les changements d’interface
   - Demandez à des personnes précises d’effectuer une revue
   - Utilisez des PR en brouillon pour les travaux en cours
   - Assurez-vous que toutes les vérifications CI réussissent avant de demander une revue

1. **Nettoyer**. Il est considéré comme une bonne pratique de _nettoyer_ après avoir fusionné une PR avec succès. Vous devez nettoyer à la fois votre branche locale et la branche que vous avez poussée vers GitHub. Commençons par la supprimer localement à l’aide de la commande suivante : 

   ```bash
   git branch -d [branch-name]
   ```

   Veillez ensuite à accéder à la page GitHub du dépôt forké et à supprimer la branche distante que vous venez d’y pousser.

`Pull request` semble être un terme un peu absurde, car en réalité, vous voulez pousser vos modifications vers le projet. Mais la personne responsable de la maintenance (propriétaire du projet) ou l’équipe principale doit examiner vos modifications avant de les fusionner dans la branche « main » du projet ; vous demandez donc réellement à une personne responsable de la maintenance de décider si elle accepte vos modifications.  

Une pull request est l’endroit où comparer et discuter des différences apportées par une branche, grâce aux revues, aux commentaires, aux tests intégrés et bien plus encore. Une bonne pull request suit à peu près les mêmes règles qu’un message de commit. Vous pouvez faire référence à un problème dans le suivi des problèmes, par exemple lorsque votre travail résout un problème. Pour cela, utilisez `#` suivi du numéro de votre problème. Par exemple `#97`.

🤞Croisons les doigts pour que toutes les vérifications réussissent et que la personne responsable du projet(s) fusionnent vos modifications dans le projet🤞

Mettez à jour votre branche de travail locale actuelle avec tous les nouveaux commits de la branche distante correspondante sur GitHub :

`git pull`

## Contribuer à l’open source (Votre chance d’avoir un impact!)

Êtes-vous prêt à découvrir quelque chose qui va absolument vous époustoufler ? 🤯 Parlons de la contribution à des projets open source — rien que d’imaginer partager cela avec vous, j’en ai des frissons!

C’est l’occasion de faire partie de quelque chose de vraiment extraordinaire. Imaginez améliorer les outils que des millions de développeurs utilisent chaque jour, ou corriger un bogue dans une application que vos amis adorent. Ce n’est pas qu’un rêve : c’est exactement ce que signifie contribuer à l’open source!

Voici ce qui me donne des frissons à chaque fois que j’y pense : tous les outils avec lesquels vous avez appris — votre éditeur de code, les frameworks que nous allons découvrir, et même le navigateur dans lequel vous lisez ceci — ont commencé avec quelqu’un comme vous qui faisait sa toute première contribution. Le développeur brillant qui a créé votre extension VS Code préférée ? Il a lui aussi été débutant, cliquant sur « créer une pull request » les mains tremblantes, exactement comme vous êtes sur le point de le faire.

Et voici ce qu’il y a de plus beau : la communauté open source, c’est comme la plus grande accolade collective d’Internet. La plupart des projets recherchent activement des débutants et signalent des problèmes par l’étiquette « good first issue », spécialement pour des personnes comme vous! Les responsables de maintenance sont sincèrement ravis de voir de nouveaux contributeurs, car ils se souviennent de leurs propres débuts.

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

Ici, vous n’apprenez pas seulement à coder : vous vous préparez à rejoindre une famille mondiale de créateurs qui se réveillent chaque jour en se demandant : « Comment rendre le monde numérique un peu meilleur ? » Bienvenue au club! 🌟

Commençons par trouver un dépôt (ou **dépôt**) sur GitHub qui vous intéresse et auquel vous aimeriez apporter une modification. Vous devrez en copier le contenu sur votre machine.

✅ Pour trouver des dépôts accessibles aux débutants, une bonne méthode consiste à [rechercher l’étiquette « good-first-issue »](https://github.blog/2020-01-22-browse-good-first-issues-to-start-contributing-to-open-source/).

![Copier un dépôt en local](../../../../translated_images/fr/clone_repo.5085c48d666ead57.webp)

Il existe plusieurs façons de copier du code. Vous pouvez notamment « cloner » le contenu du dépôt en utilisant HTTPS, SSH ou l’interface en ligne de commande GitHub (interface en ligne de commande). 

Ouvrez votre terminal et clonez le dépôt comme ceci :
```bash
# Using HTTPS
git clone https://github.com/ProjectURL

# Using SSH (requires SSH key setup)
git clone git@github.com:username/repository.git

# Using GitHub CLI
gh repo clone username/repository
```

Pour travailler sur le projet, accédez au dossier approprié :
`cd ProjectURL`

Vous pouvez également ouvrir l’ensemble du projet avec :
- **[GitHub Codespaces](https://github.com/features/codespaces)** - L’environnement de développement cloud de GitHub, avec VS Code dans le navigateur
- **[GitHub Desktop](https://desktop.github.com/)** - Une application graphique pour les opérations Git  
- **[GitHub.dev](https://github.dev)** - Appuyez sur la `.` touche de n’importe quel dépôt GitHub pour ouvrir VS Code dans le navigateur
- **VS Code** avec l’extension GitHub Pull Requests

Enfin, vous pouvez télécharger le code dans un dossier compressé. 

### Quelques autres choses intéressantes à propos de GitHub

Vous pouvez attribuer une étoile à, suivre/ou « forker » n’importe quel dépôt public sur GitHub. Vous trouverez vos dépôts favoris dans le menu déroulant en haut à droite. C’est comme ajouter un signet, mais pour du code. 

Les projets disposent d’un outil de suivi des problèmes, généralement dans l’onglet « Issues » de GitHub, sauf indication contraire, où les utilisateurs discutent des problèmes liés au projet. L’onglet « Pull Requests » permet quant à lui de discuter des modifications en cours et de les examiner.

Les projets peuvent aussi proposer des discussions sur des forums, des listes de diffusion ou des canaux de discussion comme Slack, Discord ou IRC.

🔧 **Fonctionnalités modernes de GitHub**:
- **GitHub Discussions** - Forum intégré pour les échanges au sein de la communauté
- **GitHub Sponsors** - Soutenir financièrement les responsables de maintenance  
- **Onglet Security** - Rapports de vulnérabilités et avis de sécurité
- **Onglet Actions** - Consulter les flux de travail automatisés et l’intégration continue/et les pipelines de déploiement continu
- **Onglet Insights** - Analyses des contributeurs, des commits et de l’état du projet
- **Onglet Projects** - Outils de gestion de projet intégrés à GitHub

✅ Explorez votre nouveau dépôt GitHub et essayez quelques fonctionnalités, comme modifier les paramètres, ajouter des informations à votre dépôt ou créer un projet (comme un tableau Kanban), et configurer GitHub Actions pour automatiser des tâches. Vous pouvez faire beaucoup de choses!

---

## 🚀 Défi 

Bon, il est temps de mettre à l’épreuve vos nouveaux superpouvoirs GitHub tout juste acquis! 🚀 Voici un défi qui va vous aider à tout comprendre de la manière la plus satisfaisante qui soit :

Trouvez un ami (ou un membre de votre famille qui vous demande toujours ce que vous fabriquez avec tous ces « trucs informatiques ») et lancez-vous ensemble dans une aventure de programmation collaborative! C’est là que la vraie magie opère : créez un projet, demandez-lui de le forker, créez quelques branches et fusionnez des modifications comme les pros que vous êtes en train de devenir.

Je ne vais pas vous mentir : vous allez probablement rire à un moment donné (surtout si vous essayez tous les deux de modifier la même ligne), peut-être vous gratter la tête, perplexes, mais vous aurez assurément ces merveilleux moments de révélation « aha!» qui rendent tout cet apprentissage si gratifiant. En plus, partager cette première fusion réussie avec quelqu’un d’autre a quelque chose de spécial : c’est comme une petite célébration du chemin parcouru!

Vous n’avez pas encore de partenaire de programmation ? Aucun souci! La communauté GitHub regorge de personnes incroyablement accueillantes qui se souviennent de leurs débuts. Recherchez les dépôts portant l’étiquette « good first issue » : c’est en gros leur façon de dire « Hé, les débutants, venez apprendre avec nous!» C’est génial, non ?

## Quiz après la leçon
[Quiz après la leçon](https://ff-quizzes.netlify.app/web/quiz/4)

## Réviser et continuer à apprendre

Ouf! 🎉 Regardez-vous : vous venez de maîtriser les bases de GitHub comme un véritable champion! Si vous avez l’impression d’avoir la tête un peu pleine, c’est tout à fait normal et, franchement, bon signe. Quand j’ai commencé, il m’a fallu des semaines pour être à l’aise avec les outils que vous venez d’apprendre.

Git et GitHub sont incroyablement puissants (vraiment, vraiment puissants), et tous les développeurs que je connais — même ceux qui semblent être des magiciens aujourd’hui — ont dû s’entraîner et tâtonner un peu avant de tout comprendre. Le fait que vous soyez arrivé au bout de cette leçon signifie que vous êtes déjà en bonne voie pour maîtriser certains des outils les plus importants de la boîte à outils d’un développeur.

Voici d’excellentes ressources pour vous aider à vous entraîner et à progresser encore :

- [Guide pour contribuer à des logiciels open source](https://opensource.guide/how-to-contribute/#how-to-submit-a-contribution) – Votre feuille de route pour faire la différence
- [Aide-mémoire Git](https://training.github.com/downloads/github-git-cheat-sheet/) – Gardez-le à portée de main pour le consulter rapidement!

Et n’oubliez pas : la pratique mène au progrès, pas à la perfection! Plus vous utilisez Git et GitHub, plus cela devient naturel. GitHub a créé des cours interactifs formidables qui vous permettent de vous entraîner dans un environnement sûr :

- [Introduction à GitHub](https://github.com/skills/introduction-to-github)
- [Communiquer avec Markdown](https://github.com/skills/communicate-using-markdown)  
- [GitHub Pages](https://github.com/skills/github-pages)
- [Gérer les conflits de fusion](https://github.com/skills/resolve-merge-conflicts)

**Envie de relever un défi ? Découvrez ces outils modernes:**
- [Documentation de GitHub CLI](https://cli.github.com/manual/) – Pour vous donner l’impression d’être un as de la ligne de commande
- [Documentation de GitHub Codespaces](https://docs.github.com/en/codespaces) – Coder dans le cloud!
- [Documentation de GitHub Actions](https://docs.github.com/en/actions) – Tout automatiser
- [Bonnes pratiques Git](https://www.atlassian.com/git/tutorials/comparing-workflows) – Passez au niveau supérieur dans votre flux de travail 

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description:** Créez un projet collaboratif de développement Web qui illustre l’ensemble du flux de travail GitHub appris dans cette leçon. Ce défi vous permettra de vous exercer à créer un dépôt, à utiliser les fonctionnalités de collaboration et à suivre les flux de travail Git modernes dans un scénario réel.

**Consigne:** Créez un nouveau dépôt GitHub public pour un projet simple intitulé « Ressources de développement Web ». Le dépôt doit contenir un fichier README.md bien organisé, répertoriant des outils et des ressources utiles pour le développement Web et classés par catégories (HTML, CSS, JavaScript, etc.). Configurez le dépôt en respectant les bonnes pratiques communautaires, notamment en ajoutant une licence, des consignes de contribution et un code de conduite. Créez au moins deux branches de fonctionnalités : l’une pour ajouter des ressources CSS et l’autre pour des ressources JavaScript. Effectuez des commits sur chaque branche avec des messages descriptifs, puis créez des pull requests pour fusionner les modifications dans main. Activez des fonctionnalités GitHub comme Issues et Discussions, et configurez un flux de travail GitHub Actions de base pour effectuer des vérifications automatisées.

## Exercice 

Votre mission, si vous l’acceptez : suivez le cours [Introduction à GitHub](https://github.com/skills/introduction-to-github) sur GitHub Skills. Ce cours interactif vous permettra de mettre en pratique tout ce que vous avez appris dans un environnement sûr et guidé. En plus, vous recevrez un joli badge à la fin! 🏅

**Prêt à relever d’autres défis?**
- Configurez l’authentification SSH pour votre compte GitHub (fini les mots de passe!)
- Essayez d’utiliser GitHub CLI pour vos opérations Git quotidiennes
- Créez un dépôt avec un flux de travail GitHub Actions
- Découvrez GitHub Codespaces en ouvrant ce dépôt dans un éditeur basé dans le cloud

---

## 🚀 Votre parcours vers la maîtrise de GitHub

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ajoutez une étoile à ce dépôt et à 3 autres projets qui vous intéressent
- [ ] Configurez l’authentification à deux facteurs sur votre compte GitHub
- [ ] Créez un README simple pour votre premier dépôt
- [ ] Suivez 5 développeurs dont le travail vous inspire

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Faites le quiz de fin de leçon et réfléchissez à votre parcours avec GitHub
- [ ] Configurez des clés SSH pour vous authentifier sur GitHub sans mot de passe
- [ ] Effectuez votre premier commit significatif avec un excellent message de commit
- [ ] Explorez l’onglet « Explore » de GitHub pour découvrir les projets en vogue
- [ ] Entraînez-vous à forker un dépôt et à y apporter une petite modification

### 📅 **Votre aventure GitHub d’une semaine**
- [ ] Suivez les cours GitHub Skills (Introduction à GitHub, Markdown)
- [ ] Faites votre première pull request à un projet open source
- [ ] Créez un site GitHub Pages pour présenter votre travail
- [ ] Participez aux discussions GitHub sur les projets qui vous intéressent
- [ ] Créez un dépôt respectant les bonnes pratiques communautaires (README, licence, etc.)
- [ ] Essayez GitHub Codespaces pour développer dans le cloud

### 🌟 **Votre transformation en un mois**
- [ ] Contribuez à 3 projets open source différents
- [ ] Accompagnez une personne qui débute sur GitHub (et passez le relais!)
- [ ] Configurez des flux de travail automatisés avec GitHub Actions
- [ ] Créez un portfolio présentant vos contributions sur GitHub
- [ ] Participez à Hacktoberfest ou à des événements communautaires similaires
- [ ] Devenez responsable de maintenance de votre propre projet auquel d’autres contribuent

### 🎓 **Bilan final de votre maîtrise de GitHub**

**Célébrez le chemin parcouru:**
- Qu’est-ce que vous préférez dans l’utilisation de GitHub ?
- Quelle fonctionnalité de collaboration vous enthousiasme le plus ?
- À quel point vous sentez-vous capable de contribuer à l’open source maintenant ?
- À quel projet aimeriez-vous contribuer en premier ?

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

> 🌍 **Bienvenue dans la communauté mondiale des développeurs!** Vous disposez maintenant des outils nécessaires pour collaborer avec des millions de développeurs dans le monde entier. Votre première contribution peut sembler modeste, mais n’oubliez pas que tous les grands projets open source ont commencé avec quelqu’un qui faisait son tout premier commit. La question n’est pas de savoir si vous aurez un impact, mais quel projet formidable bénéficiera en premier de votre point de vue unique! 🚀

N’oubliez pas : chaque expert a un jour été débutant. Vous en êtes capable! 💪

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->