# Projet Terrarium, partie 1 : Introduction au HTML

```mermaid
journey
    title Your HTML Learning Journey
    section Foundation
      Create HTML file: 3: Student
      Add DOCTYPE: 4: Student
      Structure document: 5: Student
    section Content
      Add metadata: 4: Student
      Include images: 5: Student
      Organize layout: 5: Student
    section Semantics
      Use proper tags: 4: Student
      Enhance accessibility: 5: Student
      Build terrarium: 5: Student
```

![Introduction au HTML](../../../../translated_images/fr/webdev101-html.4389c2067af68e98.webp)
> Sketchnote par [Tomomi Imura](https://twitter.com/girlie_mac)

HTML, ou langage de balisage hypertexte, est le fondement de tous les sites Web que vous avez visités. Imaginez le HTML comme le squelette qui donne sa structure aux pages Web : il définit où se trouve le contenu, comment il est organisé et ce que représente chaque élément. Plus tard, CSS « habillera » votre HTML avec des couleurs et des mises en page, et JavaScript lui donnera vie grâce à l’interactivité, mais le HTML fournit la structure essentielle qui rend tout le reste possible.

Dans cette leçon, vous allez créer la structure HTML d’une interface de terrarium virtuel. Ce projet pratique vous enseignera les concepts fondamentaux du HTML tout en vous permettant de créer quelque chose de visuellement attrayant. Vous apprendrez à organiser le contenu à l’aide d’éléments sémantiques, à travailler avec des images et à créer les bases d’une application Web interactive.

À la fin de cette leçon, vous disposerez d’une page HTML fonctionnelle qui affiche des images de plantes organisées en colonnes, prête à être mise en forme dans la prochaine leçon. Ne vous inquiétez pas si son apparence est rudimentaire au début : c’est exactement le rôle du HTML avant que CSS n’apporte la touche visuelle finale.

```mermaid
mindmap
  root((HTML Fundamentals))
    Structure
      DOCTYPE Declaration
      HTML Element
      Head Section
      Body Content
    Elements
      Tags & Attributes
      Self-closing Tags
      Nested Elements
      Block vs Inline
    Content
      Text Elements
      Images
      Containers (div)
      Lists
    Semantics
      Meaningful Tags
      Accessibility
      Screen Readers
      SEO Benefits
    Best Practices
      Proper Nesting
      Valid Markup
      Descriptive Alt Text
      Organized Structure
```

## Quiz préalable au cours

[Quiz préalable au cours](https://ff-quizzes.netlify.app/web/quiz/15)

> 📺 **Regardez et apprenez** : Découvrez cette vidéo récapitulative utile
> 
> [![Vidéo sur les fondamentaux du HTML](https://img.youtube.com/vi/1TvxJKBzhyQ/0.jpg)](https://www.youtube.com/watch?v=1TvxJKBzhyQ)

## Configuration de votre projet

Avant de nous plonger dans le code HTML, configurons un espace de travail adapté à votre projet de terrarium. Créer une structure de fichiers organisée dès le départ est une habitude essentielle qui vous sera utile tout au long de votre parcours en développement Web.

### Tâche : créer la structure de votre projet

Vous allez créer un dossier dédié à votre projet de terrarium et y ajouter votre premier fichier HTML. Voici deux méthodes possibles :

**Option 1 : avec Visual Studio Code**
1. Ouvrez Visual Studio Code
2. Cliquez sur « Fichier » → « Ouvrir le dossier » ou utilisez `Ctrl+K, Ctrl+O` (Windows/Linux) ou `Cmd+K, Cmd+O` (Mac)
3. Créez un nouveau dossier appelé `terrarium` et sélectionnez-le
4. Dans le volet Explorateur, cliquez sur l’icône « Nouveau fichier »
5. Nommez votre fichier `index.html`

![Explorateur de VS Code montrant la création d’un nouveau fichier](../../../../translated_images/fr/vs-code-index.e2986cf919471eb9.webp)

**Option 2 : avec des commandes de terminal**
```bash
mkdir terrarium
cd terrarium
touch index.html
code index.html
```

**Voici ce que font ces commandes :**
- **Crée** un nouveau répertoire appelé `terrarium` pour votre projet
- **Accède** au répertoire terrarium 
- **Crée** un fichier `index.html` vide
- **Ouvre** le fichier dans Visual Studio Code pour le modifier

> Sous Windows, `touch` n’est pas disponible dans PowerShell ni dans l’invite de commandes. Utilisez `New-Item index.html` dans PowerShell ou `type nul > index.html` dans l’invite de commandes.

> 💡 **Conseil de pro** : Le nom de fichier `index.html` est particulier en développement Web. Lorsqu’une personne visite un site Web, les navigateurs recherchent automatiquement `index.html` comme page par défaut à afficher. Ainsi, une URL comme `https://mysite.com/projects/` servira automatiquement le fichier `index.html` du dossier `projects` sans qu’il soit nécessaire de préciser le nom du fichier dans l’URL.

## Comprendre la structure d’un document HTML

Chaque document HTML suit une structure précise que les navigateurs doivent comprendre pour l’afficher correctement. Imaginez cette structure comme celle d’une lettre officielle : elle comporte des éléments requis dans un ordre particulier, qui aident le destinataire (ici, le navigateur) à traiter correctement le contenu.

```mermaid
flowchart TD
    A["<!DOCTYPE html>"] --> B["<html>"]
    B --> C["<head>"]
    C --> D["<title>"]
    C --> E["<meta charset>"]
    C --> F["<meta viewport>"]
    B --> G["<body>"]
    G --> H["<h1> Heading"]
    G --> I["<div> Containers"]
    G --> J["<img> Images"]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#fff3e0
    style G fill:#e8f5e8
```

Commençons par ajouter les bases essentielles dont chaque document HTML a besoin.

### La déclaration DOCTYPE et l’élément racine

Les deux premières lignes de tout fichier HTML servent d’« introduction » du document au navigateur :

```html
<!DOCTYPE html>
<html></html>
```

**Comprendre le rôle de ce code :**
- **Déclare** le type du document comme étant HTML5 à l’aide de `<!DOCTYPE html>`
- **Crée** l’élément racine `<html>` qui contiendra tout le contenu de la page
- **Établit** les normes Web modernes pour assurer un rendu correct dans les navigateurs
- **Garantit** un affichage cohérent dans différents navigateurs et sur différents appareils

> 💡 **Conseil pour VS Code** : Survolez n’importe quelle balise HTML dans VS Code pour voir des informations utiles de MDN Web Docs, notamment des exemples d’utilisation et des détails sur la compatibilité avec les navigateurs.

> 📚 **Pour en savoir plus** : La déclaration DOCTYPE empêche les navigateurs de passer en « mode quirks », qui était utilisé pour prendre en charge les très anciens sites Web. Le développement Web moderne utilise la simple déclaration `<!DOCTYPE html>` pour garantir un [rendu conforme aux normes](https://developer.mozilla.org/docs/Web/HTML/Quirks_Mode_and_Standards_Mode).

### 🔄 **Point pédagogique**
**Prenez le temps de réfléchir** : Avant de continuer, assurez-vous d’avoir compris :
- ✅ Pourquoi chaque document HTML doit comporter une déclaration DOCTYPE
- ✅ Ce que contient l’élément racine `<html>`
- ✅ Comment cette structure aide les navigateurs à afficher correctement les pages

**Petit test** : Pouvez-vous expliquer avec vos propres mots ce que signifie « rendu conforme aux normes » ?

## Ajouter les métadonnées essentielles du document

La section `<head>` d’un document HTML contient des informations essentielles dont les navigateurs et les moteurs de recherche ont besoin, mais que les visiteurs ne voient pas directement sur la page. Imaginez-les comme les informations « en coulisses » qui permettent à votre page Web de fonctionner correctement et de s’afficher comme prévu sur différents appareils et plateformes.

Ces métadonnées indiquent aux navigateurs comment afficher votre page, quel encodage de caractères utiliser et comment gérer différentes tailles d’écran : autant d’éléments essentiels pour créer des pages Web professionnelles et accessibles.

### Tâche : ajouter l’en-tête du document

Insérez cette section `<head>` entre vos balises `<html>` ouvrante et fermante :

```html
<head>
	<title>Welcome to my Virtual Terrarium</title>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

**Rôle de chaque élément :**
- **Définit** le titre de la page qui apparaît dans les onglets du navigateur et les résultats de recherche
- **Spécifie** l’encodage de caractères UTF-8 pour afficher correctement le texte partout dans le monde
- **Garantit** la compatibilité avec les versions modernes d’Internet Explorer
- **Configure** le design adaptatif en réglant la fenêtre d’affichage à la largeur de l’appareil
- **Contrôle** le niveau de zoom initial pour afficher le contenu à sa taille naturelle

> 🤔 **Réfléchissez à ceci** : Que se passerait-il si vous définissiez une balise meta viewport comme celle-ci : `<meta name="viewport" content="width=600">` ? La page ferait toujours 600 pixels de large, ce qui nuirait au design adaptatif ! Pour en savoir plus, consultez [la configuration correcte de la fenêtre d’affichage](https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag).

## Créer le corps du document

L’élément `<body>` contient tout le contenu visible de votre page Web : tout ce que les utilisateurs verront et avec quoi ils interagiront. Alors que la section `<head>` fournissait des instructions au navigateur, la section `<body>` contient le contenu proprement dit : du texte, des images, des boutons et d’autres éléments qui constituent votre interface utilisateur.

Ajoutons la structure du corps et voyons comment les balises HTML fonctionnent ensemble pour créer un contenu cohérent.

### Comprendre la structure des balises HTML

HTML utilise des balises par paires pour définir des éléments. La plupart des balises ont une balise ouvrante comme `<p>` et une balise fermante comme `</p>`, avec du contenu entre les deux : `<p>Hello, world!</p>`. Cela crée un élément paragraphe contenant le texte « Hello, world! ».

### Tâche : ajouter l’élément body

Mettez à jour votre fichier HTML pour inclure l’élément `<body>` :

```html
<!DOCTYPE html>
<html>
	<head>
		<title>Welcome to my Virtual Terrarium</title>
		<meta charset="utf-8" />
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
	</head>
	<body></body>
</html>
```

**Voici ce que fournit cette structure complète :**
- **Établit** la structure de base d’un document HTML5
- **Inclut** les métadonnées essentielles pour un rendu correct dans les navigateurs
- **Crée** un corps vide prêt à accueillir votre contenu visible
- **Respecte** les bonnes pratiques modernes du développement Web

Vous êtes maintenant prêt à ajouter les éléments visibles de votre terrarium. Nous utiliserons des éléments `<div>` comme conteneurs pour organiser différentes sections de contenu et des éléments `<img>` pour afficher les images des plantes.

### Utiliser des images et des conteneurs de mise en page

Les images sont particulières en HTML, car elles utilisent des balises « autofermantes ». Contrairement aux éléments comme `<p></p>` qui encadrent du contenu, la balise `<img>` contient toutes les informations nécessaires directement dans la balise, au moyen d’attributs comme `src` pour le chemin du fichier image et `alt` pour l’accessibilité.

Avant d’ajouter des images à votre HTML, vous devrez organiser correctement les fichiers de votre projet en créant un dossier d’images et en y ajoutant les illustrations des plantes.

**Tout d’abord, préparez vos images :**
1. Créez un dossier appelé `images` dans le dossier de votre projet terrarium
2. Téléchargez les images des plantes depuis le [dossier de solution](../../../../3-terrarium/solution/images) (14 images de plantes au total)
3. Copiez toutes les images de plantes dans votre nouveau dossier `images`

### Tâche : créer la mise en page d’affichage des plantes

Ajoutez maintenant les images des plantes organisées en deux colonnes entre vos balises `<body></body>` :

```html
<div id="page">
	<div id="left-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant1" src="./images/plant1.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant2" src="./images/plant2.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant3" src="./images/plant3.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant4" src="./images/plant4.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant5" src="./images/plant5.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant6" src="./images/plant6.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant7" src="./images/plant7.png" />
		</div>
	</div>
	<div id="right-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant8" src="./images/plant8.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant9" src="./images/plant9.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant10" src="./images/plant10.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant11" src="./images/plant11.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant12" src="./images/plant12.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant13" src="./images/plant13.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant14" src="./images/plant14.png" />
		</div>
	</div>
</div>
```

**Voici, étape par étape, ce que fait ce code :**
- **Crée** un conteneur principal de page avec `id="page"` pour accueillir tout le contenu
- **Met en place** deux conteneurs de colonnes : `left-container` et `right-container`
- **Organise** 7 plantes dans la colonne de gauche et 7 plantes dans celle de droite
- **Place** chaque image de plante dans une div `plant-holder` pour la positionner individuellement
- **Applique** des noms de classes cohérents pour la mise en forme CSS de la prochaine leçon
- **Attribue** des identifiants uniques à chaque image de plante pour une interaction ultérieure avec JavaScript
- **Inclut** des chemins de fichiers corrects pointant vers le dossier d’images

> 🤔 **À vous de réfléchir** : Remarquez que toutes les images ont actuellement le même texte alternatif « plant ». Ce n’est pas idéal pour l’accessibilité. Les utilisateurs de lecteurs d’écran entendraient « plant » 14 fois sans savoir de quelle plante il s’agit pour chaque image. Pouvez-vous trouver un texte alternatif plus précis et descriptif pour chaque image ?

> 📝 **Types d’éléments HTML** : Les éléments `<div>` sont « de type bloc » et occupent toute la largeur, tandis que les éléments `<span>` sont « en ligne » et n’occupent que la largeur nécessaire. À votre avis, que se passerait-il si vous remplaciez toutes ces balises `<div>` par des balises `<span>` ?

### 🔄 **Point pédagogique**
**Comprendre la structure** : Prenez un instant pour examiner votre structure HTML :
- ✅ Pouvez-vous identifier les conteneurs principaux de votre mise en page ?
- ✅ Comprenez-vous pourquoi chaque image possède un identifiant unique ?
- ✅ Comment décririez-vous le rôle des div `plant-holder` ?

**Examen visuel** : Ouvrez votre fichier HTML dans un navigateur. Vous devriez voir :
- Une liste simple d’images de plantes
- Des images organisées en deux colonnes
- Une mise en page simple, sans mise en forme

**N’oubliez pas** : Cette apparence sobre est exactement celle que le HTML doit avoir avant la mise en forme CSS !

Une fois ce balisage ajouté, les plantes apparaîtront à l’écran, même si leur apparence ne sera pas encore soignée : c’est le rôle du CSS dans la prochaine leçon ! Pour l’instant, vous disposez de bases HTML solides qui organisent correctement votre contenu et respectent les bonnes pratiques en matière d’accessibilité.

## Utiliser le HTML sémantique pour l’accessibilité

Le HTML sémantique consiste à choisir des éléments HTML en fonction de leur signification et de leur rôle, et pas seulement de leur apparence. En utilisant un balisage sémantique, vous communiquez la structure et le sens de votre contenu aux navigateurs, aux moteurs de recherche et aux technologies d’assistance comme les lecteurs d’écran.

```mermaid
flowchart TD
    A[Need to add content?] --> B{What type?}
    B -->|Main heading| C["<h1>"]
    B -->|Subheading| D["<h2>, <h3>, etc."]
    B -->|Paragraph| E["<p>"]
    B -->|List| F["<ul>, <ol>"]
    B -->|Navigation| G["<nav>"]
    B -->|Article| H["<article>"]
    B -->|Section| I["<section>"]
    B -->|Generic container| J["<div>"]
    
    C --> K[Screen readers announce as main title]
    D --> L[Creates proper heading hierarchy]
    E --> M[Provides proper text spacing]
    F --> N[Enables list navigation shortcuts]
    G --> O[Identifies navigation landmarks]
    H --> P[Marks standalone content]
    I --> Q[Groups related content]
    J --> R[Use only when no semantic tag fits]
    
    style C fill:#4caf50
    style D fill:#4caf50
    style E fill:#4caf50
    style F fill:#4caf50
    style G fill:#2196f3
    style H fill:#2196f3
    style I fill:#2196f3
    style J fill:#ff9800
```

Cette approche rend vos sites Web plus accessibles aux personnes en situation de handicap et aide les moteurs de recherche à mieux comprendre votre contenu. C’est un principe fondamental du développement Web moderne, qui permet de créer de meilleures expériences pour tout le monde.

### Ajouter un titre de page sémantique

Ajoutons un titre approprié à votre page de terrarium. Insérez cette ligne juste après votre balise `<body>` ouvrante :

```html
<h1>My Terrarium</h1>
```

**Pourquoi le balisage sémantique est important :**
- **Aide** les lecteurs d’écran à parcourir et à comprendre la structure de la page
- **Améliore** le référencement naturel (SEO) en clarifiant la hiérarchie du contenu
- **Renforce** l’accessibilité pour les personnes ayant une déficience visuelle ou des différences cognitives
- **Crée** de meilleures expériences utilisateur sur tous les appareils et toutes les plateformes
- **Respecte** les normes Web et les bonnes pratiques du développement professionnel

**Exemples de choix sémantiques et non sémantiques :**

| Rôle | ✅ Choix sémantique | ❌ Choix non sémantique |
|---------|-------------------|------------------------|
| Titre principal | `<h1>Title</h1>` | `<div class="big-text">Title</div>` |
| Navigation | `<nav><ul><li></li></ul></nav>` | `<div class="menu"><div></div></div>` |
| Bouton | `<button>Click me</button>` | `<span onclick="...">Click me</span>` |
| Contenu d’article | `<article><p></p></article>` | `<div class="content"><div></div></div>` |

> 🎥 **Voyez-le en action** : Regardez [comment les lecteurs d’écran interagissent avec les pages Web](https://www.youtube.com/watch?v=OUDV1gqs9GA) pour comprendre pourquoi le balisage sémantique est essentiel à l’accessibilité. Observez comment une structure HTML appropriée aide les utilisateurs à naviguer efficacement.

## Créer le conteneur du terrarium

Ajoutons maintenant la structure HTML du terrarium lui-même : le récipient en verre où les plantes seront placées. Cette section illustre un concept important : HTML fournit la structure, mais sans mise en forme CSS, ces éléments ne seront pas encore visibles.

Le balisage du terrarium utilise des noms de classe descriptifs qui faciliteront la mise en forme CSS et sa maintenance dans la prochaine leçon.

### Tâche : ajouter la structure du terrarium

Insérez ce balisage au-dessus de la dernière balise `</div>` (avant la balise fermante du conteneur de la page) :

```html
<div id="terrarium">
	<div class="jar-top"></div>
	<div class="jar-walls">
		<div class="jar-glossy-long"></div>
		<div class="jar-glossy-short"></div>
	</div>
	<div class="dirt"></div>
	<div class="jar-bottom"></div>
</div>
```

**Comprendre cette structure de terrarium :**
- **Crée** un conteneur principal de terrarium avec un ID unique pour le style
- **Définit** des éléments distincts pour chaque composant visuel (partie supérieure, parois, terre, fond)
- **Inclut** des éléments imbriqués pour les effets de réflexion du verre (éléments brillants)
- **Utilise** des noms de classes descriptifs qui indiquent clairement l’objectif de chaque élément
- **Prépare** la structure pour le style CSS qui créera l’apparence d’un terrarium en verre

> 🤔 **Vous remarquez quelque chose ?** : Même après avoir ajouté ce balisage, vous ne voyez rien de nouveau sur la page ! Cela illustre parfaitement la façon dont HTML fournit la structure tandis que CSS fournit l’apparence. Ces éléments `<div>` existent, mais n’ont encore aucun style visuel – nous verrons cela dans la prochaine leçon !

```mermaid
flowchart TD
    A[HTML Document] --> B[Document Head]
    A --> C[Document Body]
    B --> D[Title Element]
    B --> E[Meta Charset]
    B --> F[Meta Viewport]
    C --> G[Main Heading]
    C --> H[Page Container]
    H --> I[Left Container with 7 plants]
    H --> J[Right Container with 7 plants]
    H --> K[Terrarium Structure]
    
    style A fill:#e1f5fe
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style H fill:#f3e5f5
```

### 🔄 **Point pédagogique**
**Maîtrise de la structure HTML** : Avant de continuer, assurez-vous de pouvoir :
- ✅ Expliquer la différence entre la structure HTML et l’apparence visuelle
- ✅ Distinguer les éléments HTML sémantiques des éléments non sémantiques
- ✅ Décrire les avantages d’un balisage correct pour l’accessibilité
- ✅ Reconnaître la structure complète de l’arborescence du document

**Vérifiez votre compréhension** : Essayez d’ouvrir votre fichier HTML dans un navigateur avec JavaScript désactivé et CSS supprimé. Cela vous montre la structure sémantique pure que vous avez créée !

---

## Défi GitHub Copilot Agent

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Créez une structure HTML sémantique pour une section de guide d’entretien des plantes qui pourrait être ajoutée au projet de terrarium.

**Prompt :** Créez une section HTML sémantique qui comprend un titre principal « Guide d’entretien des plantes », trois sous-sections intitulées « Arrosage », « Besoins en lumière » et « Entretien du sol », chacune contenant un paragraphe d’informations sur l’entretien des plantes. Utilisez des balises HTML sémantiques appropriées comme `<section>`, `<h2>`, `<h3>` et `<p>` pour structurer le contenu comme il convient.

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## Défi : Explorer l’histoire du HTML

**Découvrir l’évolution du Web**

Le HTML a considérablement évolué depuis que Tim Berners-Lee a créé le premier navigateur Web au CERN en 1990. Certaines balises plus anciennes, comme `<marquee>`, sont maintenant obsolètes, car elles ne sont pas compatibles avec les normes modernes d’accessibilité et les principes de conception adaptative.

**Essayez cette expérience :**
1. Entourez temporairement votre titre `<h1>` d’une balise `<marquee>` : `<marquee><h1>My Terrarium</h1></marquee>`
2. Ouvrez votre page dans un navigateur et observez l’effet de défilement
3. Demandez-vous pourquoi cette balise est devenue obsolète (indice : pensez à l’expérience utilisateur et à l’accessibilité)
4. Supprimez la balise `<marquee>` et rétablissez un balisage sémantique

**Questions de réflexion :**
- En quoi un titre défilant pourrait-il affecter les personnes ayant une déficience visuelle ou sensibles aux mouvements ?
- Quelles techniques CSS modernes pourraient produire des effets visuels similaires de manière plus accessible ?
- Pourquoi est-il important d’utiliser les normes Web actuelles plutôt que des éléments obsolètes ?

Découvrez-en plus sur les [éléments HTML obsolètes et déconseillés](https://developer.mozilla.org/docs/Web/HTML/Element#Obsolete_and_deprecated_elements) pour comprendre comment les normes du Web évoluent afin d’améliorer l’expérience utilisateur.


## Quiz de fin de cours

[Quiz de fin de cours](https://ff-quizzes.netlify.app/web/quiz/16)

## Révision et étude autonome

**Approfondissez vos connaissances en HTML**

Le HTML est le fondement du Web depuis plus de 30 ans. Il est passé d’un simple langage de balisage de documents à une plateforme sophistiquée pour la création d’applications interactives. Comprendre cette évolution vous aide à apprécier les normes modernes du Web et à prendre de meilleures décisions de développement.

**Parcours d’apprentissage recommandés :**

1. **Histoire et évolution du HTML**
   - Faites des recherches sur l’évolution de HTML 1.0 à HTML5
   - Découvrez pourquoi certaines balises sont devenues obsolètes (accessibilité, compatibilité mobile, facilité de maintenance)
   - Étudiez les nouvelles fonctionnalités et propositions HTML

2. **Plongée approfondie dans le HTML sémantique**
   - Étudiez la liste complète des [éléments sémantiques HTML5](https://developer.mozilla.org/docs/Web/HTML/Element)
   - Exercez-vous à déterminer quand utiliser `<article>`, `<section>`, `<aside>` et `<main>`
   - Découvrez les attributs ARIA qui améliorent l’accessibilité

3. **Développement Web moderne**
   - Découvrez comment [créer des sites Web adaptatifs](https://learn.microsoft.com/training/modules/build-simple-website/?WT.mc_id=academic-77807-sagibbon) sur Microsoft Learn
   - Comprenez comment HTML s’intègre à CSS et JavaScript
   - Découvrez les bonnes pratiques en matière de performance Web et de SEO

**Questions de réflexion :**
- Quelles balises HTML obsolètes avez-vous découvertes, et pourquoi ont-elles été supprimées ?
- Quelles nouvelles fonctionnalités HTML sont proposées pour les versions futures ?
- Comment le HTML sémantique contribue-t-il à l’accessibilité du Web et au SEO ?

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ouvrez les outils de développement (F12) et examinez la structure HTML de votre site Web préféré
- [ ] Créez un fichier HTML simple avec les balises de base : `<h1>`, `<p>` et `<img>`
- [ ] Validez votre HTML en ligne à l’aide du validateur HTML du W3C
- [ ] Essayez d’ajouter un commentaire à votre HTML à l’aide de `<!-- comment -->`

### 🎯 **Ce que vous pouvez accomplir cette heure-ci**
- [ ] Répondez au quiz de fin de leçon et révisez les concepts du HTML sémantique
- [ ] Créez une page Web simple à votre sujet en utilisant une structure HTML appropriée
- [ ] Expérimentez avec différents niveaux de titres et des balises de mise en forme du texte
- [ ] Ajoutez des images et des liens pour vous exercer à intégrer des éléments multimédias
- [ ] Faites des recherches sur les fonctionnalités HTML5 que vous n’avez pas encore essayées

### 📅 **Votre parcours HTML d’une semaine**
- [ ] Terminez le devoir du projet de terrarium avec un balisage sémantique
- [ ] Créez une page Web accessible à l’aide de libellés et de rôles ARIA
- [ ] Exercez-vous à créer des formulaires avec différents types de champs de saisie
- [ ] Explorez les API HTML5, comme localStorage ou la géolocalisation
- [ ] Étudiez les modèles HTML adaptatifs et la conception axée sur les appareils mobiles
- [ ] Examinez le code HTML d’autres développeurs pour découvrir les bonnes pratiques

### 🌟 **Votre mois pour maîtriser les bases du Web**
- [ ] Créez un site Web portfolio qui met en valeur votre maîtrise du HTML
- [ ] Découvrez la création de modèles HTML avec un framework comme Handlebars
- [ ] Contribuez à des projets open source en améliorant la documentation HTML
- [ ] Maîtrisez des concepts HTML avancés comme les éléments personnalisés
- [ ] Intégrez HTML à des frameworks CSS et à des bibliothèques JavaScript
- [ ] Accompagnez d’autres personnes qui apprennent les bases du HTML

## 🎯 Votre calendrier de maîtrise du HTML

```mermaid
timeline
    title HTML Learning Progression
    
    section Foundation (5 minutes)
        Document Structure: DOCTYPE declaration
                         : HTML root element
                         : Head vs Body understanding
        
    section Metadata (10 minutes)
        Essential Meta Tags: Character encoding
                           : Viewport configuration
                           : Browser compatibility
        
    section Content Creation (15 minutes)
        Image Integration: Proper file paths
                         : Alt text importance
                         : Self-closing tags
        
    section Layout Organization (20 minutes)
        Container Strategy: Div elements for structure
                          : Class and ID naming
                          : Nested element hierarchy
        
    section Semantic Mastery (30 minutes)
        Meaningful Markup: Heading hierarchy
                         : Screen reader navigation
                         : Accessibility best practices
        
    section Advanced Concepts (1 hour)
        HTML5 Features: Modern semantic elements
                      : ARIA attributes
                      : Performance considerations
        
    section Professional Skills (1 week)
        Code Organization: File structure patterns
                         : Maintainable markup
                         : Team collaboration
        
    section Expert Level (1 month)
        Modern Web Standards: Progressive enhancement
                            : Cross-browser compatibility
                            : HTML specification updates
```

### 🛠️ Récapitulatif de votre boîte à outils HTML

À la fin de cette leçon, vous maîtrisez désormais :
- **Structure du document** : Une base HTML5 complète avec un DOCTYPE approprié
- **Balisage sémantique** : Des balises pertinentes qui améliorent l’accessibilité et le SEO
- **Intégration des images** : Une organisation correcte des fichiers et de bonnes pratiques pour le texte alternatif
- **Conteneurs de mise en page** : Une utilisation stratégique des div avec des noms de classes descriptifs
- **Sensibilisation à l’accessibilité** : La compréhension de la navigation avec un lecteur d’écran
- **Normes modernes** : Les pratiques HTML5 actuelles et la connaissance des balises obsolètes
- **Fondation du projet** : Une base solide pour le style CSS et l’interactivité JavaScript

**Prochaines étapes** : Votre structure HTML est prête pour le style CSS ! Les fondations sémantiques que vous avez établies faciliteront grandement la compréhension de la prochaine leçon.


## Devoir

[Mettez votre HTML en pratique : créez une maquette de blog](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->