## Les bases de GIT pour les débutants en développement web👶


## Qu'est-ce que `Git` ?
      1. Git is a distributed version control system.
      2. The entire codebase and history is available on every developer’s computer, 
         which allows for easy branching and merging.
      3. It is used as Version Control System (VCS) for tracking changes in computer files.
      
* Système de gestion de versions distribué
* Coordonne le travail entre plusieurs développeurs  
* Qui a apporté quelles modifications et quand
* Revenir en arrière à tout moment
* Dépôts locaux et distants

## CONCEPTS DE GIT
* Suit l'historique du code
* Prend des « instantanés » de vos fichiers
* Vous décidez quand prendre un instantané en créant un « commit »
* Vous pouvez consulter n'importe quel instantané à tout moment
* Vous pouvez indexer des fichiers avant de créer un commit

### Différence entre Git et GitHub

| Git | GitHub |
| ------- | ----------- |
| Git est un logiciel | GitHub est un service cloud |
| Git s'installe localement sur le système | GitHub est hébergé sur le Web |
| C'est un outil en ligne de commande | C'est une interface utilisateur graphique |
| Git est maintenu par Linux | GitHub est maintenu par Microsoft |
| Il est axé sur le contrôle de version et le partage de code | Il est axé sur l'hébergement centralisé du code source |
| Git est distribué sous une licence open source | GitHub propose une offre gratuite et une offre payante à l'usage |
| Git a été publié en 2005 | GitHub a été lancé en 2008 |


## Installation de GIT
* Linux (Debian)
    `$sudo apt-get install git`
* Linux (Fedora)
    `$sudo yum install git`
* [Télécharger](http://git-scm.com/download/mac) pour Mac
* [Télécharger](http://git-scm.com/download/win) pour Windows


### Étapes de l'installation : 
1. <img width="500" height="400" alt="Programme d'installation de Git pour Windows, étape 1" src="https://user-images.githubusercontent.com/61585443/190359823-e421b976-515a-4565-990d-2f2e4e62977a.png"/>
2. <img width="500" height="400" alt="Programme d'installation de Git pour Windows, étape 2" src="https://user-images.githubusercontent.com/61585443/190360530-a7bfa681-47f4-4859-9b8a-4120e0cad348.png"/>
3. <img width="500" height="400" alt="Programme d'installation de Git pour Windows, étape 3" src="https://user-images.githubusercontent.com/61585443/190360760-30db7768-19e0-4848-a99d-a6c955e041e2.png"/>
4. <img width="500" height="400" alt="Programme d'installation de Git pour Windows, étape 4" src="https://user-images.githubusercontent.com/61585443/190360896-473e1e54-f083-4b5c-a5f0-539f70469142.png"/>
5. <img width="500" height="400" alt="Programme d'installation de Git pour Windows, étape 5" src="https://user-images.githubusercontent.com/61585443/190361144-bc670a2b-b776-4867-9785-7b509d416fbb.png"/>
6. Ensuite, cliquez sur Continue > Next > Next > Next > <b>Installer</b>
7. <img width="500" height="400" alt="Programme d'installation de Git pour Windows, étape 7" src="https://user-images.githubusercontent.com/61585443/190361548-4b700d85-c7d5-4d26-90e7-e5cc3ce24311.png"/>







### Après l'installation, configurez Git à l'aide de Git Bash
  1. `git config --global user.name 'YourName'`
  2. `git config --global user.email 'YourEmail'`
___



## Commandes Git
___

### Obtenir et créer des projets

| Commande | Description |
| ------- | ----------- |
| `git init` | Initialiser un dépôt Git local |
| `git clone ssh://git@github.com/[username]/[repository-name].git` | Créer une copie locale d'un dépôt distant |

### Création d'instantanés de base

| Commande | Description |
| ------- | ----------- |
| `git status` | Vérifier l'état |
| `git add [file-name.txt]` | Ajouter un fichier à la zone d'indexation |
| `git add -A` | Ajouter tous les fichiers nouveaux et modifiés à la zone d'indexation |
| `git commit -m "[commit message]"` | Valider les modifications |
| `git rm -r [file-name.txt]` | Supprimer un fichier (ou un dossier) |
| `git push` | Envoyer vers le dépôt distant |
| `git pull` | Récupérer les dernières modifications du dépôt distant |

### Branches et fusion

| Commande | Description |
| ------- | ----------- |
| `git branch` | Lister les branches (l'astérisque indique la branche actuelle) |
| `git branch -a` | Lister toutes les branches (locales et distantes) |
| `git branch [branch name]` | Créer une nouvelle branche |
| `git branch -D [branch name]` | Supprimer une branche |
| `git push origin --delete [branch name]` | Supprimer une branche distante |
| `git checkout -b [branch name]` | Créer une nouvelle branche et basculer vers celle-ci |
| `git checkout -b [branch name] origin/[branch name]` | Cloner une branche distante et basculer vers celle-ci |
| `git branch -m [old branch name] [new branch name]` | Renommer une branche locale |
| `git checkout [branch name]` | Basculer vers une branche |
| `git checkout -` | Basculer vers la dernière branche consultée |
| `git checkout -- [file-name.txt]` | Annuler les modifications apportées à un fichier |
| `git merge [branch name]` | Fusionner une branche dans la branche active |
| `git merge [source branch] [target branch]` | Fusionner une branche dans une branche cible |
| `git stash` | Mettre de côté les modifications dans un répertoire de travail avec des modifications non validées |
| `git stash clear` | Supprimer toutes les entrées mises de côté |

### Partager et mettre à jour des projets

| Commande | Description |
| ------- | ----------- |
| `git push origin [branch name]` | Envoyer une branche vers votre dépôt distant |
| `git push -u origin [branch name]` | Envoyer les modifications vers le dépôt distant (et mémoriser la branche) |
| `git push` | Envoyer les modifications vers le dépôt distant (branche mémorisée) |
| `git push origin --delete [branch name]` | Supprimer une branche distante |
| `git pull` | Mettre à jour le dépôt local avec le commit le plus récent |
| `git pull origin [branch name]` | Récupérer les modifications du dépôt distant |
| `git remote add origin ssh://git@github.com/[username]/[repository-name].git` | Ajouter un dépôt distant |
| `git remote set-url origin ssh://git@github.com/[username]/[repository-name].git` | Définir la branche d'origine d'un dépôt sur SSH |

### Inspection et comparaison

| Commande | Description |
| ------- | ----------- |
| `git log` | Voir les modifications |
| `git log --summary` | Voir les modifications (en détail) |
| `git log --oneline` | Voir les modifications (en résumé) |
| `git diff [source branch] [target branch]` | Prévisualiser les modifications avant la fusion |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->