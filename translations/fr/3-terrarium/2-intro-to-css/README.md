# Projet Terrarium, partie 2 : introduction à CSS

```mermaid
journey
    title Your CSS Styling Journey
    section Foundation
      Link CSS file: 3: Student
      Understand cascade: 4: Student
      Learn inheritance: 4: Student
    section Selectors
      Element targeting: 4: Student
      Class patterns: 5: Student
      ID specificity: 5: Student
    section Layout
      Position elements: 4: Student
      Create containers: 5: Student
      Build terrarium: 5: Student
    section Polish
      Add visual effects: 5: Student
      Responsive design: 5: Student
      Glass reflections: 5: Student
```

![Introduction à CSS](../../../../translated_images/fr/webdev101-css.3f7af5991bf53a20.webp)
> Croquis réalisé par [Tomomi Imura](https://twitter.com/girlie_mac)

Vous souvenez-vous de l’aspect assez basique de votre terrarium en HTML ? C’est avec CSS que nous transformons cette structure simple en un ensemble attrayant.

Si le HTML revient à construire l’ossature d’une maison, CSS correspond à tout ce qui la rend accueillante : les couleurs des murs, la disposition des meubles, l’éclairage et l’agencement des pièces. Pensez au château de Versailles : simple pavillon de chasse à l’origine, il est devenu l’un des bâtiments les plus magnifiques au monde grâce au soin apporté à sa décoration et à son agencement.

Aujourd’hui, nous allons donner une finition soignée à votre terrarium fonctionnel. Vous apprendrez à positionner précisément les éléments, à adapter les mises en page aux différentes tailles d’écran et à créer une esthétique qui rend les sites web attrayants.

À la fin de cette leçon, vous verrez comment une utilisation judicieuse de CSS peut considérablement améliorer votre projet. Donnons du style à votre terrarium.

```mermaid
mindmap
  root((CSS Fundamentals))
    Cascade
      Specificity Rules
      Inheritance
      Priority Order
      Conflict Resolution
    Selectors
      Element Tags
      Classes (.class)
      IDs (#id)
      Combinators
    Box Model
      Margin
      Border
      Padding
      Content
    Layout
      Positioning
      Display Types
      Flexbox
      Grid
    Visual Effects
      Colors
      Shadows
      Transitions
      Animations
    Responsive Design
      Media Queries
      Flexible Units
      Viewport Meta
      Mobile First
```

## Quiz préalable à la leçon

[Quiz préalable à la leçon](https://ff-quizzes.netlify.app/web/quiz/17)

## Premiers pas avec CSS

On pense souvent que CSS sert uniquement à « embellir les choses », mais son rôle est bien plus vaste. CSS, c’est comme réaliser un film : vous contrôlez non seulement l’apparence de chaque élément, mais aussi ses mouvements, sa réaction aux interactions et son adaptation aux différentes situations.

Le CSS moderne offre des possibilités remarquables. Vous pouvez écrire du code qui adapte automatiquement les mises en page aux téléphones, aux tablettes et aux ordinateurs. Vous pouvez créer des animations fluides qui attirent l’attention des utilisateurs là où c’est nécessaire. Lorsque tout fonctionne ensemble, les résultats peuvent être impressionnants.

> 💡 **Conseil de pro**: CSS évolue constamment avec de nouvelles fonctionnalités. Consultez toujours [CanIUse.com](https://caniuse.com) pour vérifier la prise en charge des fonctionnalités CSS récentes par les navigateurs avant de les utiliser dans des projets en production.

**Voici ce que nous allons accomplir dans cette leçon:**
- **Créer** une conception visuelle complète pour votre terrarium à l’aide de techniques CSS modernes
- **Explorer** des concepts fondamentaux comme la cascade, l’héritage et les sélecteurs CSS
- **Mettre en œuvre** des stratégies de positionnement et de mise en page adaptatifs
- **Construire** le conteneur du terrarium à l’aide de formes et de styles CSS

### Prérequis

Vous devez avoir terminé la structure HTML de votre terrarium dans la leçon précédente et être prêt à la mettre en forme.

> 📺 **Ressource vidéo**: Consultez ce tutoriel vidéo utile
>
> [![Tutoriel sur les bases de CSS](https://img.youtube.com/vi/6yIdOIV9p1I/0.jpg)](https://www.youtube.com/watch?v=6yIdOIV9p1I)

### Configurer votre fichier CSS

Avant de commencer la mise en forme, nous devons relier CSS à notre HTML. Ce lien indique au navigateur où trouver les instructions de mise en forme de notre terrarium.

Dans le dossier de votre terrarium, créez un fichier nommé `style.css`, puis ajoutez un lien vers celui-ci dans la section `<head>` de votre document HTML :

```html
<link rel="stylesheet" href="./style.css" />
```

**Voici ce que fait ce code:**
- **Crée** un lien entre vos fichiers HTML et CSS
- **Indique** au navigateur de charger et d’appliquer les styles provenant de `style.css`
- **Utilise** l’attribut `rel="stylesheet"` pour préciser qu’il s’agit d’un fichier CSS
- **Indique** le chemin du fichier à l’aide de `href="./style.css"`

## Comprendre la cascade CSS

Vous êtes-vous déjà demandé pourquoi CSS signifie « feuilles de style en cascade » ? Les styles se propagent comme une cascade et entrent parfois en conflit.

Imaginez une chaîne de commandement militaire : un ordre général peut indiquer « toutes les troupes portent du vert », mais un ordre spécifique à votre unité peut préciser « portez la tenue bleue pour la cérémonie ». L’instruction la plus spécifique prévaut. CSS suit une logique similaire, et comprendre cette hiérarchie facilite grandement le débogage.

### Expérimenter la priorité dans la cascade

Observons la cascade en action en créant un conflit de styles. Ajoutez d’abord un style en ligne à votre balise `<h1>` :

```html
<h1 style="color: red">My Terrarium</h1>
```

**Ce que fait ce code:**
- **Applique** une couleur rouge directement à l’élément `<h1>` à l’aide d’un style en ligne
- **Utilise** l’attribut `style` pour intégrer du CSS directement dans le HTML
- **Crée** la règle de style la plus prioritaire pour cet élément précis

Ajoutez ensuite cette règle à votre fichier `style.css` :

```css
h1 {
  color: blue;
}
```

**Dans le code ci-dessus, nous avons:**
- **Défini** une règle CSS qui cible tous les éléments `<h1>` concernés
- **Défini** la couleur du texte en bleu à l’aide d’une feuille de style externe
- **Créé** une règle moins prioritaire que les styles en ligne

✅ **Vérification des connaissances**: Quelle couleur s’affiche dans votre application web ? Pourquoi cette couleur l’emporte-t-elle ? Pouvez-vous imaginer des situations où vous souhaiteriez remplacer des styles ?

```mermaid
flowchart TD
    A["Browser encounters h1 element"] --> B{"Check for inline styles"}
    B -->|Found| C["style='color: red'"] 
    B -->|None| D{"Check for ID rules"}
    C --> E["Apply red color (1000 points)"]
    D -->|Found| F["#heading { color: green }"]
    D -->|None| G{"Check for class rules"}
    F --> H["Apply green color (100 points)"]
    G -->|Found| I[".title { color: blue }"]
    G -->|None| J{"Check element rules"}
    I --> K["Apply blue color (10 points)"]
    J -->|Found| L["h1 { color: purple }"]
    J -->|None| M["Use browser default"]
    L --> N["Apply purple color (1 point)"]
    
    style C fill:#ff6b6b
    style F fill:#51cf66
    style I fill:#339af0
    style L fill:#9775fa
```

> 💡 **Ordre de priorité CSS (du plus élevé au plus faible):**
> 1. **Styles en ligne** (attribut style)
> 2. **Identifiants** (#myId)
> 3. **Classes** (.myClass) et attributs
> 4. **Sélecteurs d’éléments** (h1, div, p)
> 5. **Valeurs par défaut du navigateur**

## L’héritage CSS en action

L’héritage CSS fonctionne comme la génétique : les éléments héritent de certaines propriétés de leurs éléments parents. Si vous définissez la famille de polices sur l’élément body, tout le texte qu’il contient utilise automatiquement cette même police. C’est un peu comme la mâchoire caractéristique des Habsbourg, apparue au fil des générations sans être définie pour chaque individu.

Cependant, tout ne se transmet pas. Les styles de texte comme les polices et les couleurs sont hérités, mais pas les propriétés de mise en page comme les marges et les bordures. De même, les enfants peuvent hériter de traits physiques, mais pas des choix vestimentaires de leurs parents.

### Observer l’héritage des polices

Observons l’héritage en action en définissant une famille de polices sur l’élément `<body>` :

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Décomposons ce qui se passe ici:**
- **Définit** la famille de polices de toute la page en ciblant l’élément `<body>` concerné
- **Utilise** une liste de polices de remplacement pour une meilleure compatibilité avec les navigateurs
- **Applique** des polices système modernes qui s’affichent bien sur différents systèmes d’exploitation
- **Garantit** que tous les éléments enfants héritent de cette police, sauf indication contraire

Ouvrez les outils de développement de votre navigateur (F12), accédez à l’onglet Elements et inspectez votre élément `<h1>` . Vous verrez qu’il hérite de la famille de polices de body :

![police héritée](../../../../translated_images/fr/1.cc07a5cbe114ad1d.webp)

✅ **À vous d’expérimenter**: Essayez de définir d’autres propriétés héritables sur l’élément `<body>` , comme `color`, `line-height`, ou `text-align`. Qu’arrive-t-il à votre titre et aux autres éléments ?

> 📝 **Parmi les propriétés héritables**: `color`, `font-family`, `font-size`, `line-height`, `text-align`, `visibility`
>
> **Parmi les propriétés non héritables**: `margin`, `padding`, `border`, `width`, `height`, `position`

### 🔄 **Point pédagogique**
**Compréhension des bases de CSS**: Avant de passer aux sélecteurs, assurez-vous de savoir :
- ✅ Expliquer la différence entre cascade et héritage
- ✅ Prévoir quel style l’emportera en cas de conflit de spécificité
- ✅ Identifier les propriétés héritées des éléments parents
- ✅ Relier correctement les fichiers CSS au HTML

**Test rapide**: Avec ces styles, quelle sera la couleur d’un élément `<h1>` à l’intérieur d’un élément `<div class="special">` ?
```css
div { color: blue; }
.special { color: green; }
h1 { color: red; }
```
*Réponse : rouge (le sélecteur d’élément cible directement h1)*

## Maîtriser les sélecteurs CSS

Les sélecteurs CSS permettent de cibler des éléments précis pour leur appliquer des styles. Ils fonctionnent comme des indications précises : au lieu de dire « la maison », vous pourriez dire « la maison bleue avec la porte rouge, rue des Érables ».

CSS offre différentes façons d’être précis, et choisir le bon sélecteur revient à choisir l’outil adapté à la tâche. Il faut parfois mettre en forme toutes les portes du quartier, et parfois une seule porte précise.

### Sélecteurs d’éléments (Balises)

Les sélecteurs d’éléments ciblent les éléments HTML par leur nom de balise. Ils sont parfaits pour définir des styles de base qui s’appliquent largement à votre page :

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
}

h1 {
  color: #3a241d;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
```

**Comprendre ces styles:**
- **Définit** une typographie cohérente sur toute la page grâce au sélecteur `body` indiqué
- **Supprime** les marges et espacements internes par défaut du navigateur pour un meilleur contrôle
- **Met en forme** tous les éléments de titre avec des couleurs, un alignement et des espacements
- **Utilise** `rem` comme unités pour une taille de police adaptable et accessible

Les sélecteurs d’éléments conviennent bien à la mise en forme générale, mais vous aurez besoin de sélecteurs plus précis pour les composants individuels, comme les plantes de votre terrarium.

### Sélecteurs d’identifiant pour les éléments uniques

Les sélecteurs d’identifiant utilisent le symbole `#` et ciblent les éléments dotés d’attributs `id` spécifiques. Les identifiants devant être uniques sur une page, ils sont parfaits pour mettre en forme des éléments particuliers, comme nos conteneurs de plantes gauche et droit.

Créons les styles des conteneurs latéraux de notre terrarium, qui accueilleront les plantes :

```css
#left-container {
  background-color: #f5f5f5;
  width: 15%;
  left: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#right-container {
  background-color: #f5f5f5;
  width: 15%;
  right: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}
```

**Voici ce que fait ce code:**
- **Positionne** les conteneurs aux extrémités gauche et droite à l’aide du positionnement `absolute` indiqué
- **Utilise** `vh` (hauteur de la zone d’affichage) comme unité pour une hauteur qui s’adapte à la taille de l’écran
- **Applique** `box-sizing: border-box` afin d’inclure l’espacement interne dans la largeur totale
- **Supprime** les unités `px` inutiles des valeurs nulles pour un code plus propre
- **Définit** une couleur de fond subtile, plus agréable à regarder qu’un gris uniforme

✅ **Défi de qualité du code**: Remarquez comment ce CSS enfreint le principe DRY (ne vous répétez pas) . Pouvez-vous le remanier en utilisant à la fois un identifiant et une classe ?

**Approche améliorée:**
```html
<div id="left-container" class="container"></div>
<div id="right-container" class="container"></div>
```

```css
.container {
  background-color: #f5f5f5;
  width: 15%;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#left-container {
  left: 0;
}

#right-container {
  right: 0;
}
```

### Sélecteurs de classe pour des styles réutilisables

Les sélecteurs de classe utilisent le symbole `.` et sont parfaits pour appliquer les mêmes styles à plusieurs éléments. Contrairement aux identifiants, les classes peuvent être réutilisées dans tout votre HTML, ce qui les rend idéales pour des styles cohérents.

Dans notre terrarium, chaque plante a besoin d’un style similaire, mais aussi d’un positionnement individuel. Nous utiliserons une combinaison de classes pour les styles communs et d’identifiants pour les positionnements uniques.

**Voici la structure HTML de chaque plante:**
```html
<div class="plant-holder">
  <img class="plant" alt="Decorative plant for terrarium" id="plant1" src="./images/plant1.png" />
</div>
```

**Explication des éléments clés:**
- **Utilise** `class="plant-holder"` pour une mise en forme cohérente des conteneurs de toutes les plantes
- **Applique** `class="plant"` pour une mise en forme et un comportement communs des images
- **Inclut** un identifiant unique `id="plant1"` pour le positionnement individuel et l’interaction avec JavaScript
- **Fournit** un texte alternatif descriptif pour l’accessibilité aux lecteurs d’écran

Ajoutez maintenant ces styles à votre fichier `style.css` :

```css
.plant-holder {
  position: relative;
  height: 13%;
  left: -0.6rem;
}

.plant {
  position: absolute;
  max-width: 150%;
  max-height: 150%;
  z-index: 2;
  transition: transform 0.3s ease;
}

.plant:hover {
  transform: scale(1.05);
}
```

**Décomposition de ces styles:**
- **Crée** un positionnement relatif pour le support de plante afin d’établir un contexte de positionnement
- **Définit** la hauteur de chaque support de plante à 13 %, afin que toutes les plantes tiennent verticalement sans défilement
- **Décale** légèrement les supports vers la gauche pour mieux centrer les plantes dans leurs conteneurs
- **Permet** aux plantes de s’adapter à la taille disponible grâce aux propriétés `max-width` et `max-height` indiquées
- **Utilise** `z-index` pour superposer les plantes aux autres éléments du terrarium
- **Ajoute** un effet de survol subtil avec des transitions CSS pour améliorer l’interaction utilisateur

✅ **Réflexion critique**: Pourquoi avons-nous besoin à la fois des sélecteurs `.plant-holder` et `.plant` ? Que se passerait-il si nous essayions de n’en utiliser qu’un seul ?

> 💡 **Modèle de conception**: Le conteneur (`.plant-holder`) contrôle la mise en page et le positionnement, tandis que le contenu (`.plant`) contrôle l’apparence et le redimensionnement. Cette séparation rend le code plus facile à maintenir et plus flexible.

## Comprendre le positionnement CSS

Le positionnement CSS ressemble à la mise en scène d’une pièce de théâtre : vous décidez où chaque acteur se place et comment il se déplace sur scène. Certains suivent la disposition habituelle, tandis que d’autres ont besoin d’un placement précis pour produire un effet dramatique.

Une fois le positionnement compris, de nombreux problèmes de mise en page deviennent plus faciles à résoudre. Vous avez besoin d’une barre de navigation qui reste en haut pendant le défilement ? Le positionnement s’en charge. Vous voulez une infobulle qui apparaît à un endroit précis ? C’est aussi du positionnement.

### Les cinq valeurs de position

```mermaid
quadrantChart
    title CSS Positioning Strategy
    x-axis Document Flow --> Removed from Flow
    y-axis Static Position --> Precise Control
    quadrant-1 Absolute
    quadrant-2 Fixed
    quadrant-3 Static
    quadrant-4 Sticky
    
    Static: [0.2, 0.2]
    Relative: [0.3, 0.6]
    Absolute: [0.8, 0.8]
    Fixed: [0.9, 0.7]
    Sticky: [0.5, 0.9]
```

| Valeur de position | Comportement | Cas d’utilisation |
|----------------|----------|----------|
| `static` | Flux par défaut, ignore top/left/right/bottom | Mise en page normale du document |
| `relative` | Positionné par rapport à sa position normale | Petits ajustements, création d’un contexte de positionnement |
| `absolute` | Positionné par rapport à l’ancêtre positionné le plus proche | Placement précis, superpositions |
| `fixed` | Positionné par rapport à la zone d’affichage | Barres de navigation, éléments flottants |
| `sticky` | Bascule entre relatif et fixe selon le défilement | En-têtes qui restent visibles lors du défilement |

### Le positionnement dans notre terrarium

Notre terrarium utilise une combinaison judicieuse de types de positionnement pour obtenir la mise en page souhaitée :

```css
/* Container positioning */
.container {
  position: absolute; /* Removes from normal flow */
  /* ... other styles ... */
}

/* Plant holder positioning */
.plant-holder {
  position: relative; /* Creates positioning context */
  /* ... other styles ... */
}

/* Plant positioning */
.plant {
  position: absolute; /* Allows precise placement within holder */
  /* ... other styles ... */
}
```

**Comprendre la stratégie de positionnement:**
- **Conteneurs en position absolue** sont retirés du flux normal du document et fixés aux bords de l’écran
- **Supports de plantes en position relative** créent un contexte de positionnement tout en restant dans le flux du document
- **Les plantes en position absolue** peuvent être positionnées avec précision dans leurs conteneurs relatifs
- **Cette combinaison** permet aux plantes de s’empiler verticalement tout en pouvant être positionnées individuellement

> 🎯 **Pourquoi est-ce important**: Les `plant` éléments doivent être positionnés de manière absolue pour pouvoir être déplacés dans la prochaine leçon. Le positionnement absolu les retire du flux normal de la mise en page, ce qui rend possibles les interactions de glisser-déposer.

✅ **À vous d’expérimenter**: Essayez de modifier les valeurs de positionnement et observez les résultats :
- Que se passe-t-il si vous remplacez `.container` par `absolute` ? `relative`?
- Comment la mise en page change-t-elle si `.plant-holder` utilise `absolute` au lieu de `relative`?
- Que se passe-t-il lorsque vous passez `.plant` au positionnement `relative` ?

### 🔄 **Point pédagogique**
**Maîtrise du positionnement CSS**: Faites une pause pour vérifier votre compréhension :
- ✅ Pouvez-vous expliquer pourquoi les plantes doivent être positionnées de manière absolue pour permettre le glisser-déposer ?
- ✅ Comprenez-vous comment les conteneurs relatifs définissent un contexte de positionnement ?
- ✅ Pourquoi les conteneurs latéraux utilisent-ils un positionnement absolu ?
- ✅ Que se passerait-il si vous supprimiez toutes les déclarations de position ?

**Lien avec le monde réel**: Voyez comment le positionnement CSS reflète la disposition des objets dans le monde réel :
- **Statique**: Des livres sur une étagère (ordre naturel)
- **Relatif**: Déplacer légèrement un livre tout en le laissant à sa place
- **Absolu**: Placer un marque-page à une page précise
- **Fixe**: Un pense-bête qui reste visible quand vous tournez les pages

## Créer le terrarium avec CSS

Nous allons maintenant créer un bocal en verre uniquement avec CSS, sans images ni logiciel graphique.

La création d’effets réalistes de verre, d’ombres et de profondeur à l’aide du positionnement et de la transparence montre les capacités visuelles du CSS. Cette technique rappelle la façon dont les architectes du mouvement Bauhaus utilisaient des formes géométriques simples pour créer des structures complexes et magnifiques. Une fois ces principes compris, vous reconnaîtrez les techniques CSS qui se cachent derrière de nombreux designs Web.

```mermaid
flowchart LR
    A[Jar Top] --> E[Complete Terrarium]
    B[Jar Walls] --> E
    C[Dirt Layer] --> E
    D[Jar Bottom] --> E
    F[Glass Effects] --> E
    
    A1["50% width<br/>5% height<br/>Top position"] --> A
    B1["60% width<br/>80% height<br/>Rounded corners<br/>0.5 opacity"] --> B
    C1["60% width<br/>5% height<br/>Dark brown<br/>Bottom layer"] --> C
    D1["50% width<br/>1% height<br/>Bottom position"] --> D
    F1["Subtle shadows<br/>Transparency<br/>Z-index layering"] --> F
    
    style E fill:#d1e1df,stroke:#3a241d
    style A fill:#e8f5e8
    style B fill:#e8f5e8
    style C fill:#8B4513
    style D fill:#e8f5e8
```

### Créer les éléments du bocal en verre

Construisons le bocal du terrarium pièce par pièce. Chaque élément utilise un positionnement absolu et des dimensions en pourcentage pour une conception adaptative :

```css
.jar-walls {
  height: 80%;
  width: 60%;
  background: #d1e1df;
  border-radius: 1rem;
  position: absolute;
  bottom: 0.5%;
  left: 20%;
  opacity: 0.5;
  z-index: 1;
  box-shadow: inset 0 0 2rem rgba(0, 0, 0, 0.1);
}

.jar-top {
  width: 50%;
  height: 5%;
  background: #d1e1df;
  position: absolute;
  bottom: 80.5%;
  left: 25%;
  opacity: 0.7;
  z-index: 1;
  border-radius: 0.5rem 0.5rem 0 0;
}

.jar-bottom {
  width: 50%;
  height: 1%;
  background: #d1e1df;
  position: absolute;
  bottom: 0;
  left: 25%;
  opacity: 0.7;
  border-radius: 0 0 0.5rem 0.5rem;
}

.dirt {
  width: 60%;
  height: 5%;
  background: #3a241d;
  position: absolute;
  border-radius: 0 0 1rem 1rem;
  bottom: 1%;
  left: 20%;
  opacity: 0.7;
  z-index: -1;
}
```

**Comprendre la construction du terrarium:**
- **Utilise** des dimensions en pourcentage pour une mise à l’échelle adaptative sur toutes les tailles d’écran
- **Positionne** les éléments de façon absolue pour les empiler et les aligner avec précision
- **Applique** différentes valeurs d’opacité pour créer l’effet de transparence du verre
- **Met en œuvre** `z-index` la superposition afin que les plantes semblent se trouver à l’intérieur du bocal
- **Ajoute** une ombre portée subtile et un rayon de bordure raffiné pour un aspect plus réaliste

### Conception adaptative avec des pourcentages

Remarquez que toutes les dimensions sont exprimées en pourcentages plutôt qu’en pixels fixes :

**Pourquoi est-ce important:**
- **Garantit** que le terrarium conserve ses proportions sur tous les écrans
- **Préserve** les relations visuelles entre les éléments du bocal
- **Offre** une expérience cohérente, des téléphones mobiles aux grands écrans d’ordinateur
- **Permet** à la conception de s’adapter sans perturber la mise en page visuelle

### Les unités CSS en action

Nous utilisons des unités `rem` pour le rayon de bordure, qui varient en fonction de la taille de la police racine. Cela permet de créer des conceptions plus accessibles, qui respectent les préférences de l’utilisateur en matière de taille de police. Pour en savoir plus sur les [unités CSS relatives](https://www.w3.org/TR/css-values-3/#font-relative-lengths) dans la spécification officielle.

✅ **Expérimentation visuelle**: Essayez de modifier ces valeurs et observez les effets :
- Faites passer l’opacité du bocal de 0,5 à 0,8 : quel effet cela a-t-il sur l’aspect du verre ?
- Modifiez la couleur de la terre de `#3a241d` à `#8B4513` : quel effet visuel cela a-t-il ?
- Modifiez le `z-index` de la terre à 2 : que se passe-t-il avec la superposition ?

### 🔄 **Point pédagogique**
**Comprendre la conception visuelle en CSS**: Vérifiez que vous maîtrisez les aspects visuels du CSS :
- ✅ Comment les dimensions en pourcentage permettent-elles de créer une conception adaptative ?
- ✅ Pourquoi l’opacité crée-t-elle un effet de transparence du verre ?
- ✅ Quel rôle joue z-index dans la superposition des éléments ?
- ✅ Comment les valeurs de rayon de bordure donnent-elles sa forme au bocal ?

**Principe de conception**: Remarquez que nous créons des visuels complexes à partir de formes simples :
1. **Rectangles** → **Rectangles arrondis** → **Éléments du bocal**
2. **Couleurs unies** → **Opacité** → **Effet de verre**
3. **Éléments individuels** → **Composition en couches** → **Aspect tridimensionnel**

---

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description:** Créez une animation CSS qui fait doucement osciller les plantes du terrarium, comme sous l’effet d’une brise naturelle. Vous pourrez ainsi vous exercer aux animations CSS, aux transformations et aux images clés, tout en améliorant l’aspect visuel de votre terrarium.

**Invite:** Ajoutez des animations par images clés en CSS pour faire doucement osciller les plantes du terrarium d’un côté à l’autre. Créez une animation d’oscillation qui fait pivoter légèrement chaque plante de (2 à 3 degrés) vers la gauche et vers la droite, avec une durée de 3 à 4 secondes, puis appliquez-la à la classe `.plant` . Veillez à ce que l’animation boucle indéfiniment et utilise une fonction d’accélération pour obtenir un mouvement naturel.

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) , cliquez ici.

## 🚀 Défi : ajouter des reflets sur le verre

Prêt à embellir votre terrarium avec des reflets réalistes sur le verre ? Cette technique ajoutera de la profondeur et du réalisme à la conception.

Vous allez créer de subtils reflets qui simulent la façon dont la lumière se réfléchit sur les surfaces en verre. Cette approche rappelle la manière dont des peintres de la Renaissance comme Jan van Eyck utilisaient la lumière et les reflets pour donner un aspect tridimensionnel au verre peint. Voici le résultat visé :

![terrarium terminé](../../../../translated_images/fr/terrarium-final.2f07047ffc597d0a.webp)

**Votre défi:**
- **Créez** des formes ovales subtiles, blanches ou de couleur claire, pour représenter les reflets sur le verre
- **Positionnez** ces formes stratégiquement sur le côté gauche du bocal
- **Appliquez** des effets d’opacité et de flou adaptés pour obtenir un reflet lumineux réaliste
- **Utilisez** `border-radius` pour créer des formes organiques évoquant des bulles
- **Expérimentez** avec des dégradés ou des ombres portées pour renforcer le réalisme

## Quiz de fin de leçon

[Quiz de fin de leçon](https://ff-quizzes.netlify.app/web/quiz/18)

## Approfondissez vos connaissances en CSS

Le CSS peut sembler complexe au début, mais la compréhension de ces concepts fondamentaux constitue une base solide pour aborder des techniques plus avancées.

**Les domaines du CSS à explorer ensuite:**
- **Flexbox** - simplifie l’alignement et la répartition des éléments
- **CSS Grid** - fournit des outils puissants pour créer des mises en page complexes
- **Variables CSS** - réduisent les répétitions et facilitent la maintenance
- **Conception adaptative** - garantit le bon fonctionnement des sites sur différentes tailles d’écran

### Ressources d’apprentissage interactives

Mettez ces concepts en pratique avec ces jeux interactifs :
- 🐸 [Flexbox Froggy](https://flexboxfroggy.com/) - Maîtrisez Flexbox grâce à des défis amusants
- 🌱 [Grid Garden](https://codepip.com/games/grid-garden/) - Apprenez CSS Grid en faisant pousser des carottes virtuelles
- 🎯 [CSS Battle](https://cssbattle.dev/) - Mettez vos compétences en CSS à l’épreuve avec des défis de programmation

### Pour aller plus loin

Pour acquérir une solide maîtrise des fondamentaux du CSS, suivez ce module Microsoft Learn : [Mettre en forme votre application HTML avec CSS](https://learn.microsoft.com/training/modules/build-simple-website/4-css-basics/?WT.mc_id=academic-77807-sagibbon)

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ouvrez les outils de développement et examinez les styles CSS de n’importe quel site Web avec le panneau Éléments
- [ ] Créez un fichier CSS simple et associez-le à une page HTML
- [ ] Essayez de modifier les couleurs en utilisant différentes méthodes : hexadécimal, RVB et noms de couleurs
- [ ] Exercez-vous au modèle de boîte en ajoutant du remplissage et des marges à un div

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Faites le quiz de fin de leçon et révisez les fondamentaux du CSS
- [ ] Mettez en forme votre page HTML avec des polices, des couleurs et des espacements
- [ ] Créez une mise en page simple avec Flexbox ou Grid
- [ ] Expérimentez avec les transitions CSS pour créer des effets fluides
- [ ] Exercez-vous à la conception adaptative avec des requêtes média

### 📅 **Votre aventure CSS d’une semaine**
- [ ] Terminez le travail pratique de mise en forme du terrarium en laissant libre cours à votre créativité
- [ ] Maîtrisez CSS Grid en créant une galerie de photos
- [ ] Apprenez les animations CSS pour donner vie à vos créations
- [ ] Découvrez les préprocesseurs CSS comme Sass ou Less
- [ ] Étudiez les principes de conception et appliquez-les à votre CSS
- [ ] Analysez et reproduisez des créations intéressantes trouvées en ligne

### 🌟 **Un mois pour maîtriser la conception**
- [ ] Créez un système de conception complet pour un site Web adaptatif
- [ ] Apprenez CSS-in-JS ou des frameworks utilitaires comme Tailwind
- [ ] Contribuez à des projets open source en apportant des améliorations CSS
- [ ] Maîtrisez des concepts CSS avancés comme les propriétés personnalisées CSS et le confinement
- [ ] Créez des bibliothèques de composants réutilisables avec du CSS modulaire
- [ ] Accompagnez d’autres personnes dans leur apprentissage du CSS et partagez vos connaissances en conception

## 🎯 Votre parcours vers la maîtrise du CSS

```mermaid
timeline
    title CSS Learning Progression
    
    section Foundation (10 minutes)
        File Connection: Link CSS to HTML
                       : Understand cascade rules
                       : Learn inheritance basics
        
    section Selectors (15 minutes)
        Targeting Elements: Element selectors
                          : Class patterns
                          : ID specificity
                          : Combinators
        
    section Box Model (20 minutes)
        Layout Fundamentals: Margin and padding
                           : Border properties
                           : Content sizing
                           : Box-sizing behavior
        
    section Positioning (25 minutes)
        Element Placement: Static vs relative
                         : Absolute positioning
                         : Z-index layering
                         : Responsive units
        
    section Visual Design (30 minutes)
        Styling Mastery: Colors and opacity
                       : Shadows and effects
                       : Transitions
                       : Transform properties
        
    section Responsive Design (45 minutes)
        Multi-Device Support: Media queries
                            : Flexible layouts
                            : Mobile-first approach
                            : Viewport optimization
        
    section Advanced Techniques (1 week)
        Modern CSS: Flexbox layouts
                  : CSS Grid systems
                  : Custom properties
                  : Animation keyframes
        
    section Professional Skills (1 month)
        CSS Architecture: Component patterns
                        : Maintainable code
                        : Performance optimization
                        : Cross-browser compatibility
```

### 🛠️ Récapitulatif de votre boîte à outils CSS

À l’issue de cette leçon, vous maîtrisez désormais :
- **Compréhension de la cascade**: La façon dont les styles sont hérités et se remplacent les uns les autres
- **Maîtrise des sélecteurs**: Ciblage précis à l’aide d’éléments, de classes et d’identifiants
- **Compétences en positionnement**: Placement stratégique et superposition des éléments
- **Conception visuelle**: Création d’effets de verre, d’ombres et de transparence
- **Techniques adaptatives**: Mises en page en pourcentage qui s’adaptent à tous les écrans
- **Organisation du code**: Structure CSS claire et facile à maintenir
- **Pratiques modernes**: Utilisation d’unités relatives et de modèles de conception accessibles

**Prochaines étapes**: Votre terrarium possède maintenant une structure (HTML) et un style (CSS). La dernière leçon ajoutera de l’interactivité avec JavaScript!

## Travail pratique

[Refactorisation CSS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->