# Cadre d’IA

Vous êtes-vous déjà senti dépassé en essayant de créer des applications d’IA à partir de zéro ? Vous n’êtes pas seul ! Les cadres d’IA sont comme un couteau suisse pour le développement de l’IA : ce sont des outils puissants qui peuvent vous faire gagner du temps et vous éviter bien des tracas lors de la création d’applications intelligentes. Imaginez un cadre d’IA comme une bibliothèque bien organisée : il fournit des composants préconstruits, des API standardisées et des abstractions intelligentes pour que vous puissiez vous concentrer sur la résolution de problèmes plutôt que de vous débattre avec les détails de mise en œuvre.

Dans cette leçon, nous allons découvrir comment des cadres comme LangChain peuvent transformer des tâches d’intégration d’IA autrefois complexes en un code clair et lisible. Vous découvrirez comment relever des défis concrets, comme le suivi des conversations, la mise en œuvre de l’appel d’outils et la gestion de différents modèles d’IA à travers une interface unifiée.

À la fin de cette leçon, vous saurez quand privilégier les cadres plutôt que les appels d’API bruts, comment utiliser efficacement leurs abstractions et comment créer des applications d’IA prêtes à être utilisées dans le monde réel. Découvrons ce que les cadres d’IA peuvent apporter à vos projets.

## ⚡ Ce que vous pouvez faire dans les 5 prochaines minutes

**Parcours de démarrage rapide pour les développeurs pressés**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **Minute 1** : Installez LangChain : `pip install langchain langchain-openai`
- **Minute 2** : Définissez `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL` pour votre fournisseur de modèle (voir [Connexion à un modèle d’IA](#connecting-to-an-ai-model)) et importez le client ChatOpenAI
- **Minute 3** : Créez une conversation simple avec des messages système et utilisateur
- **Minute 4** : Ajoutez un outil de base (comme une fonction d’addition) et observez l’appel d’outils par l’IA
- **Minute 5** : Découvrez la différence entre les appels d’API bruts et l’abstraction d’un cadre

**Code de test rapide** :
```python
import os
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"]
)

response = llm.invoke([
    SystemMessage(content="You are a helpful coding assistant"),
    HumanMessage(content="Explain Python functions briefly")
])
print(response.content)
```

**Pourquoi c’est important** : En 5 minutes, vous découvrirez comment les cadres d’IA transforment une intégration complexe de l’IA en simples appels de méthodes. C’est la base des applications d’IA en production.

## Pourquoi choisir un cadre ?

Vous êtes donc prêt à créer une application d’IA : génial ! Mais voici le hic : plusieurs chemins s’offrent à vous, et chacun a ses avantages et ses inconvénients. C’est un peu comme choisir entre marcher, faire du vélo ou conduire pour aller quelque part : toutes ces options vous y mèneront, mais l’expérience (et l’effort) sera complètement différente.

Passons en revue les trois principales façons d’intégrer l’IA à vos projets :

| Approche | Avantages | Idéal pour | Points à prendre en compte |
|----------|------------|----------|--------------|
| **Requêtes HTTP directes** | Contrôle total, aucune dépendance | Requêtes simples, apprentissage des fondamentaux | Code plus verbeux, gestion manuelle des erreurs |
| **Intégration SDK** | Moins de code répétitif, optimisation propre au modèle | Applications utilisant un seul modèle | Limité à certains fournisseurs |
| **Cadres d’IA** | API unifiée, abstractions intégrées | Applications multi-modèles, flux de travail complexes | Courbe d’apprentissage, risque de surabstraction |

### Avantages des cadres en pratique

```mermaid
graph TD
    A[Your Application] --> B[AI Framework]
    B --> C[OpenAI GPT]
    B --> D[Anthropic Claude]
    B --> E[Microsoft Foundry]
    B --> F[Local Models]
    
    B --> G[Built-in Tools]
    G --> H[Memory Management]
    G --> I[Conversation History]
    G --> J[Function Calling]
    G --> K[Error Handling]
```

**Pourquoi les cadres sont importants :**
- **Unifient** plusieurs fournisseurs d’IA sous une même interface
- **Gèrent** automatiquement la mémoire des conversations
- **Fournissent** des outils prêts à l’emploi pour des tâches courantes comme les intégrations vectorielles et les appels de fonctions
- **Gèrent** le traitement des erreurs et la logique de nouvelle tentative
- **Transforment** des flux de travail complexes en appels de méthodes lisibles

> 💡 **Conseil de pro** : Utilisez des cadres pour passer d’un modèle d’IA à un autre ou créer des fonctionnalités complexes comme les agents, la mémoire ou l’appel d’outils. Privilégiez les API directes pour apprendre les bases ou créer des applications simples et ciblées.

**En résumé** : Comme lorsqu’on choisit entre les outils spécialisés d’un artisan et un atelier complet, il s’agit d’adapter l’outil à la tâche. Les cadres excellent dans les applications complexes et riches en fonctionnalités, tandis que les API directes conviennent bien aux cas d’utilisation simples.

## 🗺️ Votre parcours d’apprentissage pour maîtriser les cadres d’IA

```mermaid
journey
    title From Raw APIs to Production AI Applications
    section Framework Foundations
      Understand abstraction benefits: 4: You
      Master LangChain basics: 6: You
      Compare approaches: 7: You
    section Conversation Systems
      Build chat interfaces: 5: You
      Implement memory patterns: 7: You
      Handle streaming responses: 8: You
    section Advanced Features
      Create custom tools: 6: You
      Master structured output: 8: You
      Build document systems: 8: You
    section Production Applications
      Combine all features: 7: You
      Handle error scenarios: 8: You
      Deploy complete systems: 9: You
```

**Votre destination** : À la fin de cette leçon, vous maîtriserez le développement avec des cadres d’IA et serez capable de créer des applications d’IA sophistiquées, prêtes pour la production et comparables aux assistants d’IA commerciaux.

## Introduction

Dans cette leçon, nous allons apprendre à :

- Utiliser un cadre d’IA courant.
- Résoudre des problèmes courants tels que les conversations par clavardage, l’utilisation d’outils, la mémoire et le contexte.
- Mettre cela à profit pour créer des applications d’IA.

## 🧠 Écosystème de développement des cadres d’IA

```mermaid
mindmap
  root((AI Frameworks))
    Abstraction Benefits
      Code Simplification
        Unified APIs
        Built-in Error Handling
        Consistent Patterns
        Reduced Boilerplate
      Multi-Model Support
        Provider Agnostic
        Easy Switching
        Fallback Options
        Cost Optimization
    Core Components
      Conversation Management
        Message Types
        Memory Systems
        Context Tracking
        History Persistence
      Tool Integration
        Function Calling
        API Connections
        Custom Tools
        Workflow Automation
    Advanced Features
      Structured Output
        Pydantic Models
        JSON Schemas
        Type Safety
        Validation Rules
      Document Processing
        Embeddings
        Vector Stores
        Similarity Search
        RAG Systems
    Production Patterns
      Application Architecture
        Modular Design
        Error Boundaries
        Async Operations
        State Management
      Deployment Strategies
        Scalability
        Monitoring
        Performance
        Security
```

**Principe fondamental** : Les cadres d’IA abstraient la complexité tout en fournissant de puissantes abstractions pour la gestion des conversations, l’intégration d’outils et le traitement de documents, ce qui permet aux développeurs de créer des applications d’IA sophistiquées avec un code clair et facile à maintenir.

## Votre premier prompt d’IA

Commençons par les fondamentaux en créant votre première application d’IA, qui envoie une question et renvoie une réponse. Comme Archimède découvrant le principe de la poussée dans son bain, les observations les plus simples mènent parfois aux idées les plus puissantes — et les cadres rendent ces idées accessibles.

### Connexion à un modèle d’IA

La classe `ChatOpenAI` de LangChain fonctionne avec tout service compatible avec l’API OpenAI. Vous pouvez donc choisir où votre modèle s’exécute et l’indiquer au code à l’aide de trois variables d’environnement :

| Variable | Ce qu’elle contient |
|----------|---------------|
| `LLM_BASE_URL` | L’adresse du service de modèle |
| `LLM_API_KEY` | La clé qui prouve que vous êtes autorisé à l’utiliser |
| `LLM_MODEL` | Le modèle à utiliser |

Utilisez Python 3.12 ou une version ultérieure. Si vous n’avez pas d’abonnement ou assez d’espace disque pour un modèle Ollama, commencez par [l’exercice d’écho local](./solution/README.md#practice-without-a-model). Vous pouvez tester les requêtes et l’historique des conversations sans GPU ni clé API. Pour générer de nouvelles réponses ou laisser un modèle choisir un outil, utilisez l’un des fournisseurs ci-dessous.

> ℹ️ Cette leçon utilisait auparavant GitHub Models. [GitHub a mis fin à GitHub Models le 30 juillet 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) et recommande désormais Microsoft Foundry.

**Option 1 : Microsoft Foundry (cloud).** Vous avez besoin d’un abonnement Azure, et l’utilisation des modèles peut être facturée. Vérifiez donc les tarifs et les quotas du modèle que vous déployez.

1. Accédez à [Microsoft Foundry](https://ai.azure.com/) et créez un projet (ou ouvrez-en un).
2. Ouvrez le [catalogue de modèles](https://ai.azure.com/catalog/models) et déployez un modèle de clavardage, par exemple `gpt-5-mini`.
3. Dans la page **Overview** du projet, copiez le **point de terminaison** et la **clé API**.
4. Définissez les variables. Utilisez le nom de votre ressource dans l’URL et le nom de votre déploiement comme modèle :

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**Option 2 : Ollama (gratuit, s’exécute sur votre ordinateur).** Aucun compte ni aucune clé n’est nécessaire, mais votre ordinateur effectue le travail. Les réponses sont donc plus lentes sur les machines sans GPU puissant.

1. Installez [Ollama](https://ollama.com/).
2. Téléchargez un modèle qui prend en charge l’appel d’outils : `ollama pull gemma4:e4b`
3. Définissez les variables. Ollama ignore la clé, mais le client en a tout de même besoin :

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

Dans Windows PowerShell, utilisez `$env:LLM_MODEL="gemma4:e4b"` (et ainsi de suite) au lieu de `export`. Dans GitHub Codespaces, vous pouvez les enregistrer en tant que [secrets Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) pour qu’ils soient définis à chaque fois.

Maintenant que les variables sont définies, il ne vous faut que quelques lignes pour commencer à discuter :

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

# Send a simple prompt
response = llm.invoke("What's the capital of France?")
print(response.content)
```

**Voici ce qui se passe :**
- **Crée** un client LangChain à l’aide de la classe `ChatOpenAI` — votre passerelle vers l’IA !
- **Configure** la connexion à votre fournisseur de modèle avec votre clé API, lue depuis une variable d’environnement pour qu’elle n’apparaisse jamais dans votre code
- **Indique** le modèle d’IA à utiliser (`LLM_MODEL`, comme `gpt-5-mini`) — imaginez que vous choisissez votre assistant d’IA
- **Envoie** votre question à l’aide de la méthode `invoke()` — c’est là que la magie opère
- **Extrait** et affiche la réponse — et voilà, vous discutez avec l’IA !

> 🔧 **Remarque sur la configuration** : Si vous voyez `KeyError: 'LLM_API_KEY'` (ou un autre nom `LLM_`), cette variable n’est pas définie dans le terminal que vous utilisez. Définissez-la de nouveau comme indiqué dans [Connexion à un modèle d’IA](#connecting-to-an-ai-model).

**Résultat attendu :**
```text
The capital of France is Paris.
```

```mermaid
sequenceDiagram
    participant App as Your Python App
    participant LC as LangChain
    participant MP as Model provider
    participant AI as AI model
    
    App->>LC: llm.invoke("What's the capital of France?")
    LC->>MP: HTTP request with prompt
    MP->>AI: Process prompt
    AI->>MP: Generated response
    MP->>LC: Return response
    LC->>App: response.content
```

## Créer une IA conversationnelle

Ce premier exemple présente les bases, mais il ne s’agit que d’un échange unique : vous posez une question, obtenez une réponse, et c’est tout. Dans les applications réelles, vous voulez que votre IA se souvienne de ce dont vous avez parlé, comme Watson et Holmes qui ont développé leurs conversations d’enquête au fil du temps.

C’est là que LangChain devient particulièrement utile. Il propose différents types de messages qui aident à structurer les conversations et à donner une personnalité à votre IA. Vous allez créer des expériences de clavardage qui préservent le contexte et le caractère.

### Comprendre les types de messages

Imaginez ces types de messages comme différents « chapeaux » que portent les participants à une conversation. LangChain utilise différentes classes de messages pour savoir qui dit quoi :

| Type de message | Objectif | Exemple d’utilisation |
|--------------|---------|------------------|
| `SystemMessage` | Définit la personnalité et le comportement de l’IA | « Vous êtes un assistant de programmation serviable » |
| `HumanMessage` | Représente les saisies de l’utilisateur | « Expliquez le fonctionnement des fonctions » |
| `AIMessage` | Stocke les réponses de l’IA | Réponses précédentes de l’IA dans la conversation |

### Créer votre première conversation

Créons une conversation dans laquelle notre IA adopte un rôle précis. Nous allons lui faire incarner le capitaine Picard, un personnage connu pour sa sagesse diplomatique et ses talents de meneur :

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**Décomposition de la configuration de cette conversation :**
- **Définit** le rôle et la personnalité de l’IA via `SystemMessage`
- **Fournit** la requête initiale de l’utilisateur via `HumanMessage`
- **Crée** une base pour les conversations à plusieurs tours

Voici à quoi ressemble le code complet de cet exemple :

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)
print(response.content)
```

Vous devriez obtenir un résultat similaire à ceci :

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

Pour assurer la continuité de la conversation (au lieu de réinitialiser le contexte à chaque fois), vous devez continuer à ajouter les réponses à votre liste de messages. Comme les traditions orales qui ont préservé des récits au fil des générations, cette approche crée une mémoire durable :

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)

print(response.content)

print("---- Next ----")

messages.append(response)
messages.append(HumanMessage(content="Now that I know about you, I'm Chris, can I be in your crew?"))

response  = llm.invoke(messages)

print(response.content)

```

Plutôt sympa, non ? Voici ce qui se passe : nous appelons le LLM deux fois — d’abord avec seulement nos deux messages initiaux, puis avec l’historique complet de la conversation. On dirait que l’IA suit vraiment notre discussion !

Lorsque vous exécuterez ce code, vous obtiendrez une deuxième réponse qui ressemblera à ceci :

```text
Welcome aboard, Chris! It's always a pleasure to meet those who share a passion for exploration and discovery. While I cannot formally offer you a position on the Enterprise right now, I encourage you to pursue your aspirations. We are always in need of talented individuals with diverse skills and backgrounds. 

If you are interested in space exploration, consider education and training in the sciences, engineering, or diplomacy. The values of curiosity, resilience, and teamwork are crucial in Starfleet. Should you ever find yourself on a starship, remember to uphold the principles of the Federation: peace, understanding, and respect for all beings. Your journey can lead you to remarkable adventures, whether in the stars or on the ground. Engage!
```

```mermaid
sequenceDiagram
    participant User
    participant App
    participant LangChain
    participant AI
    
    User->>App: "Tell me about you"
    App->>LangChain: [SystemMessage, HumanMessage]
    LangChain->>AI: Formatted conversation
    AI->>LangChain: Captain Picard response
    LangChain->>App: AIMessage object
    App->>User: Display response
    
    Note over App: Add AIMessage to conversation
    
    User->>App: "Can I join your crew?"
    App->>LangChain: [SystemMessage, HumanMessage, AIMessage, HumanMessage]
    LangChain->>AI: Full conversation context
    AI->>LangChain: Contextual response
    LangChain->>App: New AIMessage
    App->>User: Display contextual response
```

Je vais prendre ça pour un peut-être ;)

## Réponses en flux continu

Vous avez remarqué que ChatGPT semble « taper » ses réponses en temps réel ? C’est le flux continu en action. Comme regarder un calligraphe chevronné à l’œuvre — voir les caractères apparaître trait après trait plutôt que surgir instantanément — le flux continu rend l’interaction plus naturelle et fournit un retour immédiat.

### Mettre en œuvre le flux continu avec LangChain

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
    streaming=True
)

# Stream the response
for chunk in llm.stream("Write a short story about a robot learning to code"):
    print(chunk.content, end="", flush=True)
```

**Pourquoi le flux continu est formidable :**
- **Affiche** le contenu au fur et à mesure de sa création — fini les attentes gênantes !
- **Donne** aux utilisateurs l’impression qu’il se passe réellement quelque chose
- **Semble** plus rapide, même si ce n’est pas techniquement le cas
- **Permet** aux utilisateurs de commencer à lire pendant que l’IA « réfléchit »

> 💡 **Conseil sur l’expérience utilisateur** : Le flux continu est particulièrement utile pour les réponses longues, comme les explications de code, les textes créatifs ou les tutoriels détaillés. Vos utilisateurs apprécieront de voir la progression plutôt que de fixer un écran vide !

### 🎯 Point de réflexion pédagogique : avantages de l’abstraction des cadres

**Faites une pause et réfléchissez** : Vous venez de découvrir la puissance des abstractions des cadres d’IA. Comparez ce que vous avez appris aux appels d’API bruts des leçons précédentes.

**Autoévaluation rapide** :
- Pouvez-vous expliquer comment LangChain simplifie la gestion des conversations par rapport au suivi manuel des messages ?
- Quelle est la différence entre les méthodes `invoke()` et `stream()`, et quand utiliseriez-vous chacune d’elles ?
- Comment le système de types de messages du cadre améliore-t-il l’organisation du code ?

**Lien avec le monde réel** : Les modèles d’abstraction que vous avez appris (types de messages, interfaces de flux continu, mémoire des conversations) sont utilisés dans toutes les grandes applications d’IA, de l’interface de ChatGPT à l’assistance au codage de GitHub Copilot. Vous maîtrisez les mêmes modèles architecturaux que ceux utilisés par les équipes professionnelles de développement d’IA.

**Question défi** : Comment concevriez-vous une abstraction de cadre permettant de gérer différents fournisseurs de modèles d’IA (OpenAI, Anthropic, Google) à l’aide d’une seule interface ? Réfléchissez aux avantages et aux compromis.

## Modèles de prompt

Les modèles de prompt fonctionnent comme les structures rhétoriques utilisées dans l’art oratoire classique. Pensez à la façon dont Cicéron adaptait ses discours à différents publics tout en conservant la même structure persuasive. Ils vous permettent de créer des prompts réutilisables dans lesquels vous pouvez remplacer différentes informations sans tout réécrire depuis le début. Une fois le modèle configuré, il vous suffit de renseigner les variables avec les valeurs dont vous avez besoin.

### Créer des prompts réutilisables

```python
from langchain_core.prompts import ChatPromptTemplate

# Define a template for code explanations
template = ChatPromptTemplate.from_messages([
    ("system", "You are an expert programming instructor. Explain concepts clearly with examples."),
    ("human", "Explain {concept} in {language} with a practical example for {skill_level} developers")
])

# Use the template with different values
questions = [
    {"concept": "functions", "language": "JavaScript", "skill_level": "beginner"},
    {"concept": "classes", "language": "Python", "skill_level": "intermediate"},
    {"concept": "async/await", "language": "JavaScript", "skill_level": "advanced"}
]

for question in questions:
    prompt = template.format_messages(**question)
    response = llm.invoke(prompt)
    print(f"Topic: {question['concept']}\n{response.content}\n---\n")
```

**Pourquoi vous adorerez utiliser des modèles :**
- **Assurent** la cohérence de vos prompts dans toute votre application
- **Fini** la concaténation de chaînes de caractères désordonnée : place à des variables simples et claires
- **Votre IA** se comporte de manière prévisible, car la structure reste la même
- **Les mises à jour** sont un jeu d’enfant : modifiez le modèle une seule fois, et le changement s’applique partout

## Sortie structurée

Vous arrive-t-il d’être frustré en essayant d’analyser des réponses d’IA qui reviennent sous forme de texte non structuré ? La sortie structurée, c’est comme apprendre à votre IA à suivre l’approche systématique utilisée par Linné pour la classification biologique : organisée, prévisible et facile à exploiter. Vous pouvez demander du JSON, des structures de données spécifiques ou tout format dont vous avez besoin.

### Définir des schémas de sortie

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

class CodeReview(BaseModel):
    score: int = Field(description="Code quality score from 1-10")
    strengths: list[str] = Field(description="List of code strengths")
    improvements: list[str] = Field(description="List of suggested improvements")
    overall_feedback: str = Field(description="Summary feedback")

# Set up the parser
parser = JsonOutputParser(pydantic_object=CodeReview)

# Create prompt with format instructions
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a code reviewer. {format_instructions}"),
    ("human", "Review this code: {code}")
])

# Format the prompt with instructions
chain = prompt | llm | parser

# Get structured response
code_sample = """
def calculate_average(numbers):
    return sum(numbers) / len(numbers)
"""

result = chain.invoke({
    "code": code_sample,
    "format_instructions": parser.get_format_instructions()
})

print(f"Score: {result['score']}")
print(f"Strengths: {', '.join(result['strengths'])}")
```

**Pourquoi la sortie structurée change la donne :**
- **Fini** de deviner le format que vous allez recevoir : il est toujours cohérent
- **Se connecte** directement à vos bases de données et API, sans travail supplémentaire
- **Détecte** les réponses étranges de l’IA avant qu’elles ne fassent planter votre application
- **Rend** votre code plus propre, car vous savez exactement sur quoi vous travaillez

## Appel d’outils

Nous arrivons maintenant à l’une des fonctionnalités les plus puissantes : les outils. C’est ainsi que vous donnez à votre IA des capacités pratiques qui vont au-delà de la conversation. Tout comme les guildes médiévales ont développé des outils spécialisés pour des métiers spécifiques, vous pouvez équiper votre IA d’instruments ciblés. Vous décrivez les outils disponibles et, lorsqu’une personne demande quelque chose qui correspond à l’un d’eux, votre IA peut agir. 

### Utiliser Python

Ajoutons des outils comme ceci :

```python
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}
```

Que se passe-t-il ici ? Nous créons le plan d’un outil appelé `add`. En héritant de `TypedDict` et en utilisant ces types `Annotated` sophistiqués pour `a` et `b`, nous donnons au LLM une idée claire de ce que fait cet outil et de ce dont il a besoin. Le dictionnaire `functions` est comme notre boîte à outils : il indique précisément à notre code quoi faire lorsque l’IA décide d’utiliser un outil spécifique.

Voyons maintenant comment appeler le LLM avec cet outil :

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

Ici, nous appelons `bind_tools` avec notre tableau `tools`, ce qui permet au LLM `llm_with_tools` de connaître maintenant cet outil.

Pour utiliser ce nouveau LLM, nous pouvons saisir le code suivant :

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

Maintenant que nous appelons `invoke` sur ce nouveau LLM, qui dispose d’outils, il se peut que la propriété `tool_calls` soit renseignée. Si c’est le cas, chaque outil identifié possède les propriétés `name` et `args`, qui indiquent quel outil doit être appelé et avec quels arguments. Voici le code complet :

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

En exécutant ce code, vous devriez voir une sortie semblable à ceci :

```text
TOOL CALL:  15
CONTENT: 
```

L’IA a examiné « What is 3 + 12 » et a reconnu qu’il s’agissait d’une tâche pour l’outil `add`. Tout comme un bibliothécaire chevronné sait quel ouvrage de référence consulter selon le type de question posée, elle a pris cette décision en se fondant sur le nom, la description et les spécifications des champs de l’outil. Le résultat de 15 provient de l’exécution de l’outil par notre dictionnaire `functions` :

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### Un outil plus intéressant qui appelle une API web

L’addition de nombres illustre le concept, mais les vrais outils effectuent généralement des opérations plus complexes, comme appeler des API web. Étendons notre exemple pour que l’IA récupère du contenu sur Internet, à l’image des télégraphistes qui reliaient autrefois des lieux éloignés :

```python
class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

query = "Tell me a joke about animals"

# the rest of the code is the same
```

Si vous exécutez maintenant ce code, vous obtiendrez une réponse semblable à ceci :

```text
TOOL CALL:  Chuck Norris once rode a nine foot grizzly bear through an automatic car wash, instead of taking a shower.
CONTENT:  
```

```mermaid
flowchart TD
    A[User Query: "Tell me a joke about animals"] --> B[LangChain Analysis]
    B --> C{Tool Available?}
    C -->|Yes| D[Select joke tool]
    C -->|No| E[Generate direct response]
    
    D --> F[Extract Parameters]
    F --> G[Call joke(category="animals")]
    G --> H[API Request to chucknorris.io]
    H --> I[Return joke content]
    I --> J[Display to user]
    
    E --> K[AI-generated response]
    K --> J
    
    subgraph "Tool Definition Layer"
        L[TypedDict Schema]
        M[Function Implementation]
        N[Parameter Validation]
    end
    
    D --> L
    F --> N
    G --> M
```

Voici le code dans son intégralité :

```python
from langchain_openai import ChatOpenAI
import requests
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

tools = [add, joke]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "Tell me a joke about animals"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        # print("TOOL CALL: ", tool)
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

## Représentations vectorielles et traitement des documents

Les représentations vectorielles comptent parmi les solutions les plus élégantes de l’IA moderne. Imaginez pouvoir prendre n’importe quel texte et le convertir en coordonnées numériques qui en capturent le sens. C’est exactement ce que font les représentations vectorielles : elles transforment le texte en points dans un espace multidimensionnel où les concepts similaires se regroupent. C’est comme disposer d’un système de coordonnées pour les idées, à l’image de la façon dont Mendeleïev a organisé le tableau périodique selon les propriétés atomiques.

### Créer et utiliser des représentations vectorielles

```python
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import TextLoader
from langchain.text_splitter import CharacterTextSplitter

# Initialize embeddings
embeddings = OpenAIEmbeddings(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model="text-embedding-3-small"  # the name of an embedding model your provider serves
)

# Load and split documents
loader = TextLoader("documentation.txt")
documents = loader.load()

text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_documents(documents)

# Create vector store
vectorstore = FAISS.from_documents(texts, embeddings)

# Perform similarity search
query = "How do I handle user authentication?"
similar_docs = vectorstore.similarity_search(query, k=3)

for doc in similar_docs:
    print(f"Relevant content: {doc.page_content[:200]}...")
```

### Chargeurs de documents pour divers formats

```python
from langchain_community.document_loaders import (
    PyPDFLoader,
    CSVLoader,
    JSONLoader,
    WebBaseLoader
)

# Load different document types
pdf_loader = PyPDFLoader("manual.pdf")
csv_loader = CSVLoader("data.csv")
json_loader = JSONLoader("config.json")
web_loader = WebBaseLoader("https://example.com/docs")

# Process all documents
all_documents = []
for loader in [pdf_loader, csv_loader, json_loader, web_loader]:
    docs = loader.load()
    all_documents.extend(docs)
```

**Ce que vous pouvez faire avec les représentations vectorielles :**
- **Créer** une recherche qui comprend réellement ce que vous voulez dire, et pas seulement une correspondance de mots-clés
- **Créer** une IA capable de répondre à des questions sur vos documents
- **Créer** des systèmes de recommandation qui suggèrent du contenu vraiment pertinent
- **Organiser** et catégoriser automatiquement votre contenu

```mermaid
flowchart LR
    A[Documents] --> B[Text Splitter]
    B --> C[Create Embeddings]
    C --> D[Vector Store]
    
    E[User Query] --> F[Query Embedding]
    F --> G[Similarity Search]
    G --> D
    D --> H[Relevant Documents]
    H --> I[AI Response]
    
    subgraph "Vector Space"
        J[Document A: [0.1, 0.8, 0.3...]]
        K[Document B: [0.2, 0.7, 0.4...]]
        L[Query: [0.15, 0.75, 0.35...]]
    end
    
    C --> J
    C --> K
    F --> L
    G --> J
    G --> K
```

## Créer une application d’IA complète

Nous allons maintenant intégrer tout ce que vous avez appris dans une application complète : un assistant de programmation capable de répondre aux questions, d’utiliser des outils et de conserver la mémoire des conversations. Tout comme l’imprimerie a combiné des technologies existantes (caractères mobiles, encre, papier et pression) pour créer quelque chose de transformateur, nous allons combiner nos composants d’IA pour créer quelque chose de pratique et utile.

### Exemple d’application complète

```python
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
from langchain_community.vectorstores import FAISS
from typing_extensions import Annotated, TypedDict
import os
import requests

class CodingAssistant:
    def __init__(self):
        self.llm = ChatOpenAI(
            api_key=os.environ["LLM_API_KEY"],
            base_url=os.environ["LLM_BASE_URL"],
            model=os.environ["LLM_MODEL"]
        )
        
        self.conversation_history = [
            SystemMessage(content="""You are an expert coding assistant. 
            Help users learn programming concepts, debug code, and write better software.
            Use tools when needed and maintain a helpful, encouraging tone.""")
        ]
        
        # Define tools
        self.setup_tools()
    
    def setup_tools(self):
        class web_search(TypedDict):
            """Search for programming documentation or examples."""
            query: Annotated[str, "Search query for programming help"]
        
        class code_formatter(TypedDict):
            """Format and validate code snippets."""
            code: Annotated[str, "Code to format"]
            language: Annotated[str, "Programming language"]
        
        self.tools = [web_search, code_formatter]
        self.llm_with_tools = self.llm.bind_tools(self.tools)
    
    def chat(self, user_input: str):
        # Add user message to conversation
        self.conversation_history.append(HumanMessage(content=user_input))
        
        # Get AI response
        response = self.llm_with_tools.invoke(self.conversation_history)
        
        # Handle tool calls if any
        if response.tool_calls:
            for tool_call in response.tool_calls:
                tool_result = self.execute_tool(tool_call)
                print(f"🔧 Tool used: {tool_call['name']}")
                print(f"📊 Result: {tool_result}")
        
        # Add AI response to conversation
        self.conversation_history.append(response)
        
        return response.content
    
    def execute_tool(self, tool_call):
        tool_name = tool_call['name']
        args = tool_call['args']
        
        if tool_name == 'web_search':
            return f"Found documentation for: {args['query']}"
        elif tool_name == 'code_formatter':
            return f"Formatted {args['language']} code: {args['code'][:50]}..."
        
        return "Tool execution completed"

# Usage example
assistant = CodingAssistant()

print("🤖 Coding Assistant Ready! Type 'quit' to exit.\n")

while True:
    user_input = input("You: ")
    if user_input.lower() == 'quit':
        break
    
    response = assistant.chat(user_input)
    print(f"🤖 Assistant: {response}\n")
```

**Architecture de l’application :**

```mermaid
graph TD
    A[User Input] --> B[Coding Assistant]
    B --> C[Conversation Memory]
    B --> D[Tool Detection]
    B --> E[LLM Processing]
    
    D --> F[Web Search Tool]
    D --> G[Code Formatter Tool]
    
    E --> H[Response Generation]
    F --> H
    G --> H
    
    H --> I[User Interface]
    H --> C
```

**Principales fonctionnalités implémentées :**
- **Se souvient** de l’ensemble de votre conversation pour assurer la continuité du contexte
- **Effectue des actions** grâce à l’appel d’outils, et pas seulement des conversations
- **Suit** des schémas d’interaction prévisibles
- **Gère** automatiquement les erreurs et les flux de travail complexes

### 🎯 Point pédagogique : architecture d’IA en production

**Compréhension de l’architecture** : vous avez créé une application d’IA complète qui combine la gestion des conversations, l’appel d’outils et les flux de travail structurés. Cela correspond au développement d’applications d’IA de niveau production.

**Principaux concepts maîtrisés** :
- **Architecture fondée sur des classes** : structure organisée et facile à maintenir pour une application d’IA
- **Intégration d’outils** : fonctionnalités personnalisées qui vont au-delà de la conversation
- **Gestion de la mémoire** : contexte de conversation persistant
- **Gestion des erreurs** : comportement robuste de l’application

**Lien avec l’industrie** : les modèles d’architecture que vous avez mis en œuvre (classes de conversation, systèmes d’outils, gestion de la mémoire) sont les mêmes que ceux utilisés dans des applications d’IA d’entreprise comme l’assistant IA de Slack, GitHub Copilot et Microsoft Copilot. Vous adoptez une approche architecturale de qualité professionnelle.

**Question de réflexion** : comment étendriez-vous cette application pour gérer plusieurs utilisateurs, un stockage persistant ou une intégration avec des bases de données externes ? Pensez aux enjeux d’évolutivité et de gestion de l’état.

## Devoir : créer votre propre assistant d’étude propulsé par l’IA

**Objectif** : créer une application d’IA qui aide les étudiants à apprendre les concepts de programmation en leur fournissant des explications, des exemples de code et des quiz interactifs.

### Exigences

**Fonctionnalités essentielles (obligatoires) :**
1. **Interface conversationnelle** : implémentez un système de chat qui conserve le contexte d’une question à l’autre
2. **Outils pédagogiques** : créez au moins deux outils qui facilitent l’apprentissage :
   - Outil d’explication du code
   - Générateur de quiz sur les concepts
3. **Apprentissage personnalisé** : utilisez des messages système pour adapter les réponses à différents niveaux de compétence
4. **Formatage des réponses** : implémentez une sortie structurée pour les questions de quiz

### Étapes de mise en œuvre

**Étape 1 : configurer votre environnement**
```bash
pip install langchain langchain-openai
```

Définissez ensuite `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL` comme indiqué dans [Se connecter à un modèle d’IA](#connecting-to-an-ai-model).

**Étape 2 : fonctionnalités de base du chat**
- Créez une classe `StudyAssistant`
- Implémentez la mémoire de conversation
- Ajoutez une configuration de personnalité pour l’accompagnement pédagogique

**Étape 3 : ajouter des outils pédagogiques**
- **Explicateur de code** : décompose le code en éléments compréhensibles
- **Générateur de quiz** : crée des questions sur les concepts de programmation
- **Suivi des progrès** : garde une trace des sujets abordés

**Étape 4 : fonctionnalités améliorées (facultatif)**
- Implémentez des réponses en flux continu pour améliorer l’expérience utilisateur
- Ajoutez le chargement de documents pour intégrer le matériel de cours
- Créez des représentations vectorielles pour récupérer du contenu en fonction de sa similarité

### Critères d’évaluation

| Fonctionnalité | Excellent (4) | Bien (3) | Satisfaisant (2) | À améliorer (1) |
|---------|---------------|----------|------------------|----------------|
| **Déroulement de la conversation** | Réponses naturelles et tenant compte du contexte | Bonne conservation du contexte | Conversation de base | Aucune mémoire entre les échanges |
| **Intégration des outils** | Plusieurs outils utiles fonctionnant sans problème | Au moins 2 outils correctement implémentés | 1 ou 2 outils de base | Outils non fonctionnels |
| **Qualité du code** | Code propre et bien documenté, gestion des erreurs | Bonne structure, documentation partielle | Les fonctionnalités de base fonctionnent | Structure médiocre, aucune gestion des erreurs |
| **Valeur pédagogique** | Vraiment utile à l’apprentissage et adaptatif | Bon soutien à l’apprentissage | Explications de base | Avantages pédagogiques limités |

### Exemple de structure du code

```python
class StudyAssistant:
    def __init__(self, skill_level="beginner"):
        # Initialize LLM, tools, and conversation memory
        pass
    
    def explain_code(self, code, language):
        # Tool: Explain how code works
        pass
    
    def generate_quiz(self, topic, difficulty):
        # Tool: Create practice questions
        pass
    
    def chat(self, user_input):
        # Main conversation interface
        pass

# Example usage
assistant = StudyAssistant(skill_level="intermediate")
response = assistant.chat("Explain how Python functions work")
```

**Défis bonus :**
- Ajoutez des fonctionnalités de saisie et de sortie vocales
- Implémentez une interface web avec Streamlit ou Flask
- Créez une base de connaissances à partir du matériel de cours à l’aide de représentations vectorielles
- Ajoutez le suivi des progrès et des parcours d’apprentissage personnalisés

## 📈 Chronologie de votre maîtrise du développement de frameworks d’IA

```mermaid
timeline
    title Production AI Framework Development Journey
    
    section Framework Foundations
        Understanding Abstractions
            : Master framework vs API decisions
            : Learn LangChain core concepts
            : Implement message type systems
        
        Basic Integration
            : Connect to AI providers
            : Handle authentication
            : Manage configuration
    
    section Conversation Systems
        Memory Management
            : Build conversation history
            : Implement context tracking
            : Handle session persistence
        
        Advanced Interactions
            : Master streaming responses
            : Create prompt templates
            : Implement structured output
    
    section Tool Integration
        Custom Tool Development
            : Design tool schemas
            : Implement function calling
            : Handle external APIs
        
        Workflow Automation
            : Chain multiple tools
            : Create decision trees
            : Build agent behaviors
    
    section Production Applications
        Complete System Architecture
            : Combine all framework features
            : Implement error boundaries
            : Create maintainable code
        
        Enterprise Readiness
            : Handle scalability concerns
            : Implement monitoring
            : Build deployment strategies
```

**🎓 Étape de fin de formation** : vous avez maîtrisé avec succès le développement de frameworks d’IA en utilisant les mêmes outils et modèles que ceux qui alimentent les applications d’IA modernes. Ces compétences représentent la pointe du développement d’applications d’IA et vous préparent à créer des systèmes intelligents de niveau entreprise.

**🔄 Capacités de niveau supérieur** :
- Prêt à explorer des architectures d’IA avancées (agents, systèmes multi-agents)
- Préparé à créer des systèmes RAG avec des bases de données vectorielles
- En mesure de créer des applications d’IA multimodales
- Bases solides pour faire évoluer et optimiser des applications d’IA

## Résumé

🎉 Vous maîtrisez désormais les principes fondamentaux du développement de frameworks d’IA et avez appris à créer des applications d’IA sophistiquées avec LangChain. Comme au terme d’un apprentissage complet, vous avez acquis une vaste boîte à outils de compétences. Voyons ce que vous avez accompli.

### Ce que vous avez appris

**Concepts fondamentaux des frameworks :**
- **Avantages des frameworks** : comprendre quand privilégier les frameworks aux appels directs d’API
- **Principes de base de LangChain** : configurer les connexions aux modèles d’IA
- **Types de messages** : utiliser `SystemMessage`, `HumanMessage` et `AIMessage` pour structurer les conversations

**Fonctionnalités avancées :**
- **Appel d’outils** : créer et intégrer des outils personnalisés pour étendre les capacités de l’IA
- **Mémoire de conversation** : conserver le contexte au fil de plusieurs échanges
- **Réponses en flux continu** : mettre en œuvre la transmission des réponses en temps réel
- **Modèles de prompts** : créer des prompts réutilisables et dynamiques
- **Sortie structurée** : garantir des réponses d’IA cohérentes et analysables
- **Représentations vectorielles** : créer des capacités de recherche sémantique et de traitement de documents

**Applications pratiques :**
- **Créer des applications complètes** : combiner plusieurs fonctionnalités dans des applications prêtes pour la production
- **Gestion des erreurs** : mettre en œuvre une gestion des erreurs et une validation robustes
- **Intégration d’outils** : créer des outils personnalisés qui étendent les capacités de l’IA

### Principaux points à retenir

> 🎯 **À retenir** : les frameworks d’IA comme LangChain sont en quelque sorte vos meilleurs alliés : ils masquent la complexité et regorgent de fonctionnalités. Ils sont parfaits lorsque vous avez besoin de mémoire de conversation, d’appels d’outils ou de travailler avec plusieurs modèles d’IA sans perdre la tête.

**Cadre de décision pour l’intégration de l’IA :**

```mermaid
flowchart TD
    A[AI Integration Need] --> B{Simple single query?}
    B -->|Yes| C[Direct API calls]
    B -->|No| D{Need conversation memory?}
    D -->|No| E[SDK Integration]
    D -->|Yes| F{Need tools or complex features?}
    F -->|No| G[Framework with basic setup]
    F -->|Yes| H[Full framework implementation]
    
    C --> I[HTTP requests, minimal dependencies]
    E --> J[Provider SDK, model-specific]
    G --> K[LangChain basic chat]
    H --> L[LangChain with tools, memory, agents]
```

### Que faire ensuite ?

**Commencez à créer dès maintenant :**
- Appropriez-vous ces concepts et créez quelque chose qui VOUS enthousiasme !
- Explorez différents modèles d’IA avec LangChain : c’est comme disposer d’un terrain de jeu rempli de modèles d’IA
- Créez des outils qui résolvent de vrais problèmes que vous rencontrez dans votre travail ou vos projets

**Prêt à passer au niveau supérieur ?**
- **Agents d’IA** : créez des systèmes d’IA capables de planifier et d’exécuter seuls des tâches complexes
- **RAG (génération augmentée par récupération)** : combinez l’IA à vos propres bases de connaissances pour créer des applications surpuissantes
- **IA multimodale** : combinez texte, images et audio : les possibilités sont infinies !
- **Déploiement en production** : apprenez à faire évoluer vos applications d’IA et à les surveiller dans le monde réel

**Rejoignez la communauté :**
- La communauté LangChain est formidable pour rester à jour et découvrir les bonnes pratiques
- Le catalogue de modèles de Microsoft Foundry vous donne accès à des modèles d’IA de pointe, et Ollama vous permet d’expérimenter gratuitement en local
- Continuez à vous exercer avec différents cas d’usage : chaque projet vous apprendra quelque chose de nouveau

Vous disposez désormais des connaissances nécessaires pour créer des applications intelligentes et conversationnelles qui aident les gens à résoudre de vrais problèmes. À l’image des artisans de la Renaissance qui alliaient vision artistique et savoir-faire technique, vous pouvez désormais associer les capacités de l’IA à des applications pratiques. La question est : que allez-vous créer ? 🚀

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** créez un assistant avancé de révision de code propulsé par l’IA qui combine plusieurs fonctionnalités de LangChain, notamment l’appel d’outils, la sortie structurée et la mémoire de conversation, afin de fournir des commentaires complets sur les soumissions de code.

**Prompt :** créez une classe CodeReviewAssistant qui met en œuvre :
1. Un outil d’analyse de la complexité du code et de suggestion d’améliorations
2. Un outil de vérification du respect des bonnes pratiques par le code
3. Une sortie structurée utilisant des modèles Pydantic pour assurer un format de révision cohérent
4. Une mémoire de conversation pour suivre les sessions de révision
5. Une interface de chat principale capable de traiter les soumissions de code et de fournir des commentaires détaillés et exploitables

L’assistant doit pouvoir réviser du code dans plusieurs langages de programmation, conserver le contexte de plusieurs soumissions de code au cours d’une session et fournir à la fois des notes récapitulatives et des suggestions détaillées d’amélioration.

Pour en savoir plus sur le [mode agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->