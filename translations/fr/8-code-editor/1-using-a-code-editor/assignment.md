# Créer un site web de CV avec VSCode.dev

Transformez vos perspectives de carrière en créant un site web de CV professionnel qui met en valeur vos compétences et votre expérience dans un format interactif et moderne. Au lieu d’envoyer des fichiers PDF traditionnels, imaginez que vous puissiez fournir aux recruteurs un site web élégant et adaptatif qui démontre à la fois vos qualifications et vos compétences en développement web.

Ce travail pratique vous permet de mettre en application toutes vos compétences sur VSCode.dev tout en créant quelque chose de vraiment utile pour votre carrière. Vous découvrirez l’ensemble du flux de travail de développement web – de la création du dépôt au déploiement – directement dans votre navigateur.

À la fin de ce projet, vous disposerez d’une présence professionnelle en ligne que vous pourrez facilement partager avec des employeurs potentiels, mettre à jour au fil du développement de vos compétences et personnaliser pour qu’elle corresponde à votre image de marque personnelle. C’est exactement le genre de projet pratique qui démontre de réelles compétences en développement web.

## Objectifs d’apprentissage

À la fin de ce travail, vous serez en mesure de :

- **Créer** et gérer un projet complet de développement web avec VSCode.dev
- **Structurer** un site web professionnel à l’aide d’éléments HTML sémantiques
- **Mettre en forme** des mises en page adaptatives avec des techniques CSS modernes
- **Implémenter** des fonctionnalités interactives à l’aide des technologies web de base
- **Déployer** un site web en ligne accessible via une URL partageable
- **Démontrer** les bonnes pratiques de contrôle de version tout au long du processus de développement

## Prérequis

Avant de commencer ce travail, assurez-vous d’avoir :

- Un compte GitHub (créez-en un sur [github.com](https://github.com/) si nécessaire)
- Terminé la leçon sur VSCode.dev consacrée à la navigation dans l’interface et aux opérations de base
- Une compréhension de base de la structure HTML et des concepts de mise en forme CSS

## Configuration du projet et création du dépôt

Commençons par mettre en place les fondations de votre projet. Ce processus reflète les flux de travail de développement en conditions réelles, où les projets commencent par une initialisation correcte du dépôt et une planification de la structure.

### Étape 1 : Créer votre dépôt GitHub

La création d’un dépôt dédié garantit que votre projet est bien organisé et soumis au contrôle de version dès le début.

1. **Accédez** à [GitHub.com](https://github.com) et connectez-vous à votre compte
2. **Cliquez** sur le bouton vert "New" ou sur l’icône "+" dans le coin supérieur droit
3. **Nommez** votre dépôt `my-resume` (ou choisissez un nom personnalisé comme `john-smith-resume`)
4. **Ajoutez** une brève description : "Site web de CV professionnel créé avec HTML et CSS"
5. **Sélectionnez** "Public" pour rendre votre CV accessible aux employeurs potentiels
6. **Cochez** "Add a README file" pour créer une description initiale du projet
7. **Cliquez** sur "Create repository" pour terminer la configuration

> 💡 **Conseil pour nommer votre dépôt** : Utilisez des noms descriptifs et professionnels qui indiquent clairement l’objectif du projet. Cela vous aidera lorsque vous le partagerez avec des employeurs ou lors d’évaluations de portfolio.

### Étape 2 : Initialiser la structure du projet

Comme VSCode.dev nécessite au moins un fichier pour ouvrir un dépôt, nous allons créer notre fichier HTML principal directement sur GitHub avant de passer à l’éditeur web.

1. **Cliquez** sur le lien "creating a new file" dans votre nouveau dépôt
2. **Saisissez** `index.html` comme nom de fichier
3. **Ajoutez** cette structure HTML initiale :

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <h1>Your Name</h1>
    <p>Professional Resume Website</p>
</body>
</html>
```

4. **Rédigez** un message de commit : "Add initial HTML structure"
5. **Cliquez** sur "Commit new file" pour enregistrer vos modifications

![Création du fichier initial sur GitHub](../../../../translated_images/fr/new-file-github.com.c886796d800e8056.webp)

**Voici ce que permet cette configuration initiale :**
- **Établit** une structure de document HTML5 correcte avec des éléments sémantiques
- **Inclut** une balise meta viewport pour la compatibilité avec les mises en page adaptatives
- **Définit** un titre de page descriptif qui apparaît dans les onglets du navigateur
- **Crée** les fondations d’une organisation professionnelle du contenu


## Travailler dans VSCode.dev

Maintenant que les fondations de votre dépôt sont en place, passons à VSCode.dev pour effectuer le principal travail de développement. Cet éditeur web fournit tous les outils nécessaires au développement web professionnel.

### Étape 3 : Ouvrir votre projet dans VSCode.dev

1. **Accédez** à [vscode.dev](https://vscode.dev) dans un nouvel onglet du navigateur
2. **Cliquez** sur "Open Remote Repository" dans l’écran d’accueil
3. **Copiez** l’URL de votre dépôt depuis GitHub et collez-la dans le champ de saisie

   Format : `https://github.com/your-username/my-resume`
   
   *Remplacez `your-username` par votre véritable nom d’utilisateur GitHub*

4. **Appuyez** sur Entrée pour charger votre projet

✅ **Indicateur de réussite** : Vos fichiers de projet devraient apparaître dans la barre latérale Explorer, et `index.html` devrait être disponible pour modification dans la zone principale de l’éditeur.

![Projet chargé dans VSCode.dev](../../../../translated_images/fr/project-on-vscode.dev.e79815a9a95ee7fe.webp)

**Voici ce que vous verrez dans l’interface :**
- **Barre latérale Explorer** : **Affiche** les fichiers et la structure des dossiers de votre dépôt
- **Zone de l’éditeur** : **Affiche** le contenu des fichiers sélectionnés pour modification
- **Barre d’activité** : **Donne** accès à des fonctionnalités telles que Source Control et Extensions
- **Barre d’état** : **Indique** l’état de la connexion et les informations sur la branche actuelle

### Étape 4 : Rédiger le contenu de votre CV

Remplacez le contenu fictif de `index.html` par une structure de CV complète. Ce code HTML constitue la base d’une présentation professionnelle de vos qualifications.

<details>
<summary><b>Structure HTML complète du CV</b></summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="style.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/css/all.min.css" integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg==" crossorigin="anonymous" referrerpolicy="no-referrer">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <header id="header">
        <h1>Your Full Name</h1>
        <hr>
        <p class="role">Your Professional Title</p>
        <hr>
    </header>
    
    <main>
        <article id="mainLeft">
            <section>
                <h2>CONTACT</h2>
                <p>
                    <i class="fa fa-envelope" aria-hidden="true"></i>
                    <a href="mailto:your.email@domain.com">your.email@domain.com</a>
                </p>
                <p>
                    <i class="fab fa-github" aria-hidden="true"></i>
                    <a href="https://github.com/your-username">github.com/your-username</a>
                </p>
                <p>
                    <i class="fab fa-linkedin" aria-hidden="true"></i>
                    <a href="https://linkedin.com/in/your-profile">linkedin.com/in/your-profile</a>
                </p>
            </section>
            
            <section>
                <h2>SKILLS</h2>
                <ul>
                    <li>HTML5 & CSS3</li>
                    <li>JavaScript (ES6+)</li>
                    <li>Responsive Web Design</li>
                    <li>Version Control (Git)</li>
                    <li>Problem Solving</li>
                </ul>
            </section>
            
            <section>
                <h2>EDUCATION</h2>
                <h3>Your Degree or Certification</h3>
                <p>Institution Name</p>
                <p>Start Date - End Date</p>
            </section>
        </article>
        
        <article id="mainRight">
            <section>
                <h2>ABOUT</h2>
                <p>Write a compelling summary that highlights your passion for web development, key achievements, and career goals. This section should give employers insight into your personality and professional approach.</p>
            </section>
            
            <section>
                <h2>WORK EXPERIENCE</h2>
                <div class="job">
                    <h3>Job Title</h3>
                    <p class="company">Company Name | Start Date – End Date</p>
                    <ul>
                        <li>Describe a key accomplishment or responsibility</li>
                        <li>Highlight specific skills or technologies used</li>
                        <li>Quantify impact where possible (e.g., "Improved efficiency by 25%")</li>
                    </ul>
                </div>
                
                <div class="job">
                    <h3>Previous Job Title</h3>
                    <p class="company">Previous Company | Start Date – End Date</p>
                    <ul>
                        <li>Focus on transferable skills and achievements</li>
                        <li>Demonstrate growth and learning progression</li>
                        <li>Include any leadership or collaboration experiences</li>
                    </ul>
                </div>
            </section>
            
            <section>
                <h2>PROJECTS</h2>
                <div class="project">
                    <h3>Project Name</h3>
                    <p>Brief description of what the project accomplishes and technologies used.</p>
                    <a href="#" target="_blank">View Project</a>
                </div>
            </section>
        </article>
    </main>
</body>
</html>
```
</details>

**Conseils de personnalisation :**
- **Remplacez** tout le texte fictif par vos véritables informations
- **Adaptez** les sections selon votre niveau d’expérience et votre domaine professionnel
- **Ajoutez** ou supprimez des sections selon vos besoins (par exemple, Certifications, Bénévolat, Langues)
- **Incluez** des liens vers vos véritables profils et projets

### Étape 5 : Créer les fichiers complémentaires

Les sites web professionnels nécessitent une structure de fichiers organisée. Créez la feuille de style CSS et les fichiers de configuration nécessaires à un projet complet.

1. **Survolez** le nom du dossier de votre projet dans la barre latérale Explorer
2. **Cliquez** sur l’icône "New File" (📄+) qui apparaît
3. **Créez** ces fichiers un par un :
   - `style.css` (pour la mise en forme et la mise en page)
   - `codeswing.json` (pour la configuration de l’extension d’aperçu)

**Création du fichier CSS (`style.css`) :**

<details>
<summary><b>Mise en forme CSS professionnelle</b></summary>

```css
/* Modern Resume Styling */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    max-width: 960px;
    margin: 0 auto;
    padding: 20px;
    color: #333;
    background-color: #f9f9f9;
}

/* Header Styling */
header {
    text-align: center;
    margin-bottom: 3em;
    padding: 2em;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h1 {
    font-size: 3em;
    letter-spacing: 0.1em;
    margin-bottom: 0.2em;
    font-weight: 300;
}

.role {
    font-size: 1.3em;
    font-weight: 300;
    margin: 1em 0;
}

/* Main Content Layout */
main {
    display: grid;
    grid-template-columns: 35% 65%;
    gap: 3em;
    margin-top: 3em;
    background: white;
    padding: 2em;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Typography */
h2 {
    font-size: 1.4em;
    font-weight: 600;
    margin-bottom: 1em;
    color: #667eea;
    border-bottom: 2px solid #667eea;
    padding-bottom: 0.3em;
}

h3 {
    font-size: 1.1em;
    font-weight: 600;
    margin-bottom: 0.5em;
    color: #444;
}

/* Section Styling */
section {
    margin-bottom: 2.5em;
}

#mainLeft {
    border-right: 1px solid #e0e0e0;
    padding-right: 2em;
}

/* Contact Links */
section a {
    color: #667eea;
    text-decoration: none;
    transition: color 0.3s ease;
}

section a:hover {
    color: #764ba2;
    text-decoration: underline;
}

/* Icons */
i {
    margin-right: 0.8em;
    width: 20px;
    text-align: center;
    color: #667eea;
}

/* Lists */
ul {
    list-style: none;
    padding-left: 0;
}

li {
    margin: 0.5em 0;
    padding: 0.3em 0;
    position: relative;
}

li:before {
    content: "▸";
    color: #667eea;
    margin-right: 0.5em;
}

/* Work Experience */
.job, .project {
    margin-bottom: 2em;
    padding-bottom: 1.5em;
    border-bottom: 1px solid #f0f0f0;
}

.company {
    font-style: italic;
    color: #666;
    margin-bottom: 0.5em;
}

/* Responsive Design */
@media (max-width: 768px) {
    main {
        grid-template-columns: 1fr;
        gap: 2em;
    }
    
    #mainLeft {
        border-right: none;
        border-bottom: 1px solid #e0e0e0;
        padding-right: 0;
        padding-bottom: 2em;
    }
    
    h1 {
        font-size: 2.2em;
    }
    
    body {
        padding: 10px;
    }
}

/* Print Styles */
@media print {
    body {
        background: white;
        color: black;
        font-size: 12pt;
    }
    
    header {
        background: none;
        color: black;
        box-shadow: none;
    }
    
    main {
        box-shadow: none;
    }
}
```
</details>

**Création du fichier de configuration (`codeswing.json`) :**

```json
{
    "scripts": [],
    "styles": []
}
```

**Comprendre les fonctionnalités CSS :**
- **Utilise** CSS Grid pour une mise en page adaptative et professionnelle
- **Met en œuvre** des palettes de couleurs modernes avec des en-têtes en dégradé
- **Inclut** des effets de survol et des transitions fluides pour ajouter de l’interactivité
- **Propose** une mise en page adaptative qui fonctionne sur toutes les tailles d’appareil
- **Ajoute** des styles adaptés à l’impression pour générer des PDF


### Étape 6 : Installer et configurer des extensions

Les extensions améliorent votre expérience de développement en offrant un aperçu en direct et des outils de flux de travail plus efficaces. L’extension CodeSwing est particulièrement utile pour les projets de développement web.

**Installation de l’extension CodeSwing :**

1. **Cliquez** sur l’icône Extensions (🧩) dans la barre d’activité
2. **Recherchez** "CodeSwing" dans la zone de recherche de la marketplace
3. **Sélectionnez** l’extension CodeSwing dans les résultats de recherche
4. **Cliquez** sur le bouton bleu "Install"

![Installation de l’extension CodeSwing](../../../../8-code-editor/images/install-extension.gif)

**Fonctionnalités de CodeSwing :**
- **Permet** de prévisualiser votre site web en direct pendant que vous le modifiez
- **Affiche** les modifications en temps réel sans actualisation manuelle
- **Prend en charge** plusieurs types de fichiers, notamment HTML, CSS et JavaScript
- **Offre** une expérience d’environnement de développement intégré

**Résultats immédiats après l’installation :**
Une fois CodeSwing installé, un aperçu en direct de votre site web de CV s’affichera dans l’éditeur. Vous pourrez ainsi voir exactement à quoi ressemble votre site au fur et à mesure de vos modifications.

![Extension CodeSwing affichant un aperçu en direct](../../../../translated_images/fr/after-codeswing-extension-pb.0ebddddcf73b5509.webp)

**Comprendre l’interface enrichie :**
- **Vue fractionnée** : **Affiche** votre code d’un côté et l’aperçu en direct de l’autre
- **Mises à jour en temps réel** : **Reflètent** immédiatement les modifications à mesure que vous saisissez du texte
- **Aperçu interactif** : **Vous permet** de tester les liens et les interactions
- **Simulation mobile** : **Permet** de tester la mise en page adaptative

### Étape 7 : Contrôle de version et publication

Maintenant que votre site web de CV est terminé, utilisez Git pour enregistrer votre travail et le rendre accessible en ligne.

**Valider vos modifications :**

1. **Cliquez** sur l’icône Source Control (🌿) dans la barre d’activité
2. **Examinez** tous les fichiers que vous avez créés et modifiés dans la section "Changes"
3. **Préparez** vos modifications en cliquant sur l’icône "+" à côté de chaque fichier
4. **Rédigez** un message de commit descriptif, par exemple :
   - "Add complete resume website with responsive design"
   - "Implement professional styling and content structure"
5. **Cliquez** sur la coche (✓) pour valider et envoyer vos modifications

**Exemples de messages de commit efficaces :**
- "Add professional resume content and styling"
- "Implement responsive design for mobile compatibility"
- "Update contact information and project links"

> 💡 **Conseil professionnel** : De bons messages de commit aident à suivre l’évolution de votre projet et témoignent d’un souci du détail – des qualités appréciées par les employeurs.

**Accéder à votre site publié :**
Une fois vos modifications validées, vous pouvez revenir à votre dépôt GitHub à l’aide du menu hamburger (☰) dans le coin supérieur gauche. Votre site web de CV est maintenant soumis au contrôle de version et prêt à être déployé ou partagé.

## Résultats et prochaines étapes

**Félicitations ! 🎉** Vous avez créé avec succès un site web de CV professionnel à l’aide de VSCode.dev. Votre projet démontre :
**Compétences techniques démontrées :**
- **Gestion de dépôt** : Création et organisation d’une structure de projet complète
- **Développement web** : Création d’un site web adaptatif avec HTML5 et CSS3 modernes
- **Contrôle de version** : Mise en place d’un flux de travail Git adapté avec des commits pertinents
- **Maîtrise des outils** : Utilisation efficace de l’interface et du système d’extensions de VSCode.dev

**Résultats professionnels obtenus :**
- **Présence en ligne** : Une URL partageable qui met en valeur vos qualifications
- **Format moderne** : Une alternative interactive aux CV PDF traditionnels
- **Compétences démontrables** : Une preuve concrète de vos capacités en développement web
- **Mises à jour faciles** : Une base que vous pouvez continuellement améliorer et personnaliser

### Options de déploiement

Pour rendre votre CV accessible aux employeurs, envisagez ces options d’hébergement :

**GitHub Pages (recommandé) :**
1. Accédez aux paramètres de votre dépôt sur GitHub
2. Faites défiler jusqu’à la section "Pages"
3. Sélectionnez "Deploy from a branch" et choisissez "main"
4. Votre site sera accessible à l’adresse `https://your-username.github.io/my-resume`

**Plateformes alternatives :**
- **Netlify** : Déploiement automatique avec des domaines personnalisés
- **Vercel** : Déploiement rapide avec des fonctionnalités d’hébergement modernes
- **GitHub Codespaces** : Environnement de développement avec aperçu intégré

### Suggestions d’amélioration

Continuez à développer vos compétences en ajoutant les fonctionnalités suivantes :

**Améliorations techniques :**
- **Interactivité JavaScript** : Ajoutez un défilement fluide ou des éléments interactifs
- **Bascule du mode sombre** : Mettez en place un changement de thème selon les préférences de l’utilisateur
- **Formulaire de contact** : Permettez aux employeurs potentiels de vous contacter directement
- **Optimisation SEO** : Ajoutez des balises meta et des données structurées pour améliorer la visibilité dans les moteurs de recherche

**Améliorations du contenu :**
- **Portfolio de projets** : Ajoutez des liens vers vos dépôts GitHub et vos démonstrations en ligne
- **Visualisation des compétences** : Créez des barres de progression ou des systèmes d’évaluation des compétences
- **Section de témoignages** : Incluez des recommandations de collègues ou de formateurs
- **Intégration d’un blog** : Ajoutez une section de blog pour présenter votre parcours d’apprentissage

## Défi de l’agent GitHub Copilot 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Améliorez votre site web de CV avec des fonctionnalités avancées qui démontrent des capacités professionnelles en développement web et une maîtrise des principes de conception modernes.

**Invite :** En vous appuyant sur votre site web de CV existant, implémentez les fonctionnalités avancées suivantes :
1. Ajoutez une bascule entre les thèmes sombre et clair avec des transitions fluides
2. Créez une section de compétences interactive avec des barres de progression animées
3. Implémentez un formulaire de contact avec validation des champs
4. Ajoutez une section portfolio de projets avec des effets de survol et des fenêtres modales
5. Incluez une section de blog comprenant au moins 3 articles d’exemple sur votre parcours d’apprentissage
6. Optimisez le référencement avec des balises meta appropriées, des données structurées et des optimisations de performance
7. Déployez le site amélioré avec GitHub Pages ou Netlify
8. Documentez toutes les nouvelles fonctionnalités dans votre README.md avec des captures d’écran

Votre site web amélioré devrait démontrer une maîtrise des pratiques modernes de développement web, notamment la conception adaptative, l’interactivité JavaScript et les flux de travail de déploiement professionnels.

## Prolongement du défi

Prêt à approfondir vos compétences ? Essayez ces défis avancés :

**📱 Refonte mobile-first :** Reconstruisez entièrement votre site en adoptant une approche mobile-first avec CSS Grid et Flexbox

**🔍 Optimisation SEO :** Mettez en œuvre une stratégie SEO complète comprenant des balises meta, des données structurées et une optimisation des performances

**🌐 Prise en charge de plusieurs langues :** Ajoutez des fonctionnalités d’internationalisation pour prendre en charge plusieurs langues

**📊 Intégration d’outils d’analyse :** Ajoutez Google Analytics pour suivre l’engagement des visiteurs et optimiser votre contenu

**🚀 Optimisation des performances :** Obtenez des scores Lighthouse parfaits dans toutes les catégories

## Révision et étude autonome

Approfondissez vos connaissances grâce à ces ressources :

**Fonctionnalités avancées de VSCode.dev :**
- [Documentation de VSCode.dev](https://code.visualstudio.com/docs/editor/vscode-web?WT.mc_id=academic-0000-alfredodeza) - Guide complet de l’édition web
- [GitHub Codespaces](https://docs.github.com/en/codespaces) - Environnements de développement cloud

**Bonnes pratiques de développement web :**
- **Conception adaptative** : Étudiez CSS Grid et Flexbox pour créer des mises en page modernes
- **Accessibilité** : Découvrez les recommandations WCAG pour une conception web inclusive
- **Performances** : Explorez des outils d’optimisation comme Lighthouse
- **SEO** : Comprenez les principes fondamentaux de l’optimisation pour les moteurs de recherche

**Développement professionnel :**
- **Constitution d’un portfolio** : Créez des projets supplémentaires pour mettre en valeur la diversité de vos compétences
- **Open source** : Contribuez à des projets existants pour acquérir de l’expérience en collaboration
- **Réseautage** : Partagez votre site web de CV dans des communautés de développeurs pour obtenir des commentaires
- **Apprentissage continu** : Tenez-vous au courant des tendances et des technologies du développement web

---

**Prochaines étapes :** Partagez votre site web de CV avec vos amis, votre famille ou vos mentors pour obtenir des commentaires. Servez-vous de leurs suggestions pour faire évoluer et améliorer votre design. N’oubliez pas que ce projet n’est pas qu’un CV : c’est une démonstration de votre progression en tant que développeur web !

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->