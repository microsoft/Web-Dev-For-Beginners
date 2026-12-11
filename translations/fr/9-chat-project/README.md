# Créer un assistant de chat avec l’IA

Vous souvenez-vous, dans Star Trek, de la façon dont l’équipage discutait tranquillement avec l’ordinateur du vaisseau, lui posait des questions complexes et obtenait des réponses réfléchies ? Ce qui semblait relever de la pure science-fiction dans les années 1960 est désormais quelque chose que vous pouvez créer avec les technologies web que vous connaissez déjà.

Dans cette leçon, nous allons créer un assistant de chat IA à l’aide de HTML, CSS, JavaScript et d’une intégration avec un backend. Vous découvrirez comment les mêmes compétences que vous avez acquises peuvent se connecter à de puissants services d’IA capables de comprendre le contexte et de générer des réponses pertinentes.

Imaginez l’IA comme une immense bibliothèque à laquelle vous avez accès, qui peut non seulement trouver des informations, mais aussi les synthétiser en réponses cohérentes adaptées à vos questions précises. Au lieu de parcourir des milliers de pages, vous obtenez des réponses directes et contextuelles.

L’intégration repose sur des technologies web familières qui fonctionnent ensemble. HTML crée l’interface de chat, CSS gère la conception visuelle, JavaScript prend en charge les interactions utilisateur et une API backend relie le tout aux services d’IA. C’est comme les différentes sections d’un orchestre qui travaillent ensemble pour créer une symphonie.

Nous construisons essentiellement un pont entre la communication humaine naturelle et le traitement par machine. Vous apprendrez à la fois la mise en œuvre technique de l’intégration d’un service d’IA et les modèles de conception qui rendent les interactions intuitives.

À la fin de cette leçon, l’intégration de l’IA vous semblera moins mystérieuse et davantage comparable à une autre API avec laquelle vous pouvez travailler. Vous comprendrez les modèles fondamentaux qui alimentent des applications comme ChatGPT et Claude, en utilisant les mêmes principes de développement web que vous avez appris.

## ⚡ Ce que vous pouvez faire dans les 5 prochaines minutes

**Parcours de démarrage rapide pour les développeurs pressés**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **Minute 1** : Choisissez un fournisseur de modèles : déployez un modèle dans [Microsoft Foundry](https://ai.azure.com/) ou installez [Ollama](https://ollama.com/) (voir [Choisir un fournisseur de modèles d’IA](#choosing-an-ai-model-provider))
- **Minute 2** : Définissez les variables d’environnement `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL` pour ce fournisseur (`export LLM_MODEL="gpt-5-mini"` sur macOS/Linux, `$env:LLM_MODEL="gpt-5-mini"` dans PowerShell)
- **Minute 3** : Enregistrez le code ci-dessous sous le nom `test.py`
- **Minute 4** : Exécutez-le : `python test.py`
- **Minute 5** : Observez votre première réponse d’IA générée à partir de votre propre code

**Code de test rapide** :
```python
import os
from openai import OpenAI

client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"]
)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Hello AI!"}],
    model=os.environ["LLM_MODEL"]
)

print(response.choices[0].message.content)
```

**Pourquoi c’est important** : En 5 minutes, vous découvrirez la magie de l’interaction programmatique avec l’IA. C’est la brique fondamentale qui alimente toutes les applications d’IA que vous utilisez.

Voici à quoi ressemblera votre projet une fois terminé :

![Interface d’une application de chat montrant une conversation entre un utilisateur et un assistant IA](../../../translated_images/fr/screenshot.0a1ee0d123df681b.webp)

## 🗺️ Votre parcours d’apprentissage dans le développement d’applications d’IA

```mermaid
journey
    title From Web Development to AI Integration
    section Understanding AI Foundations
      Discover generative AI concepts: 4: You
      Connect to an AI model provider: 6: You
      Master AI parameters and prompts: 8: You
    section Backend Integration
      Build Python API server: 5: You
      Implement AI function calls: 7: You
      Handle async operations: 8: You
    section Frontend Development
      Create modern chat interface: 6: You
      Master real-time interactions: 8: You
      Build responsive user experience: 9: You
    section Professional Application
      Deploy complete AI system: 7: You
      Optimize performance patterns: 8: You
      Create production-ready app: 9: You
```

**Votre objectif** : À la fin de cette leçon, vous aurez créé une application complète basée sur l’IA, à l’aide des mêmes technologies et modèles qui alimentent les assistants d’IA modernes comme ChatGPT, Claude et Google Bard.

## Comprendre l’IA : du mystère à la maîtrise

Avant de nous plonger dans le code, voyons ce que nous allons utiliser. Si vous avez déjà utilisé des API, vous connaissez le principe de base : envoyer une requête, recevoir une réponse.

Les API d’IA suivent une structure similaire, mais au lieu de récupérer des données préstockées dans une base de données, elles génèrent de nouvelles réponses à partir de modèles appris sur d’immenses quantités de texte. Imaginez la différence entre le catalogue d’une bibliothèque et un bibliothécaire érudit capable de synthétiser des informations provenant de plusieurs sources.

### Qu’est-ce que l’« IA générative » au juste ?

Imaginez que la pierre de Rosette ait permis aux chercheurs de comprendre les hiéroglyphes égyptiens en repérant des correspondances entre des langues connues et inconnues. Les modèles d’IA fonctionnent de la même manière : ils repèrent des modèles dans d’immenses quantités de texte pour comprendre le fonctionnement du langage, puis s’en servent pour générer des réponses adaptées à de nouvelles questions.

**Voici une comparaison simple :**
- **Base de données traditionnelle** : comme demander votre acte de naissance : vous obtenez exactement le même document à chaque fois
- **Moteur de recherche** : comme demander à un bibliothécaire de trouver des livres sur les chats : il vous montre ce qui est disponible
- **IA générative** : comme demander à un ami érudit de vous parler des chats : il vous raconte des choses intéressantes avec ses propres mots, en fonction de ce que vous voulez savoir

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### Comment les modèles d’IA apprennent (version simplifiée)

Les modèles d’IA apprennent en étant exposés à d’immenses jeux de données comprenant des textes de livres, d’articles et de conversations. Au cours de ce processus, ils repèrent des modèles dans :
- La façon dont les idées sont structurées dans les communications écrites
- Les mots qui apparaissent fréquemment ensemble
- Le déroulement habituel des conversations
- Les différences contextuelles entre les communications formelles et informelles

**C’est comparable au travail des archéologues qui déchiffrent des langues anciennes** : ils analysent des milliers d’exemples pour comprendre la grammaire, le vocabulaire et le contexte culturel, jusqu’à pouvoir interpréter de nouveaux textes grâce aux modèles ainsi appris.

### Choisir un fournisseur de modèles d’IA

Nous utilisons un modèle d’IA prêt à l’emploi pour une raison très pratique : il nous donne accès à une IA puissante sans avoir à mettre en place notre propre infrastructure d’IA (et croyez-moi, ce n’est pas ce que vous voulez faire tout de suite !). Imaginez utiliser une API météo au lieu d’essayer de prévoir vous-même le temps en installant des stations météorologiques partout.

C’est essentiellement de l’« IA en tant que service ». Notre code utilise la bibliothèque Python OpenAI, compatible avec tout fournisseur qui propose une API compatible avec OpenAI. Vous pouvez donc changer de fournisseur en modifiant trois paramètres au lieu de votre code.

> ℹ️ Cette leçon utilisait auparavant GitHub Models. [GitHub a mis fin à GitHub Models le 30 juillet 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) et recommande plutôt Microsoft Foundry.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

Si vous souhaitez vous exercer à envoyer des messages sans compte ni téléchargement de modèle, utilisez l’[exercice d’écho local](../10-ai-framework-project/solution/README.md#practice-without-a-model). Il répète votre message au lieu de générer une réponse. Pour obtenir des réponses générées, choisissez l’un de ces fournisseurs :

| | Microsoft Foundry | Ollama |
|---|---|---|
| **Où le modèle s’exécute** | Dans le cloud | Sur votre propre ordinateur |
| **Ce dont vous avez besoin** | Un abonnement Azure (l’utilisation du modèle peut être facturée ; vérifiez donc les tarifs et les quotas) | Un ordinateur disposant d’assez d’espace disque et de mémoire pour exécuter un modèle |
| **Idéal pour** | Des réponses rapides et les modèles les plus récents | Des expérimentations gratuites hors ligne |

#### Option 1 : Microsoft Foundry

1. Accédez à [Microsoft Foundry](https://ai.azure.com/) et créez un projet (ou ouvrez-en un).
2. Ouvrez le [catalogue de modèles](https://ai.azure.com/catalog/models) et déployez un modèle de chat, par exemple `gpt-5-mini`.
3. Sur la page **Overview** du projet, copiez le **point de terminaison** et la **clé API**.
4. Utilisez ces paramètres (vous les placerez dans un fichier `.env` [plus loin dans cette leçon](#setting-up-your-environment-file)). Utilisez le nom de votre ressource dans l’URL et le nom de votre déploiement comme modèle :

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### Option 2 : Ollama (gratuit, fonctionne localement)

1. Installez [Ollama](https://ollama.com/).
2. Téléchargez un modèle : `ollama pull gemma4:e4b`
3. Utilisez ces paramètres. Ollama ignore la clé, mais la bibliothèque OpenAI en a tout de même besoin :

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 Écosystème du développement d’applications d’IA

```mermaid
mindmap
  root((AI Development))
    Understanding AI
      Generative Models
        Pattern Recognition
        Content Generation
        Context Understanding
        Response Synthesis
      AI Parameters
        Temperature Control
        Token Limits
        Top-p Filtering
        System Prompts
    Backend Architecture
      API Integration
        Model Providers
        Authentication
        Request Handling
        Error Management
      Python Infrastructure
        FastAPI Framework
        Async Operations
        Environment Security
        CORS Configuration
    Frontend Experience
      Chat Interface
        Real-time Updates
        Message History
        User Feedback
        Loading States
      Modern Web Tech
        ES6 Classes
        Async/Await
        DOM Manipulation
        Event Handling
    Professional Patterns
      Security Best Practices
        Token Management
        Input Validation
        XSS Prevention
        Error Boundaries
      Production Readiness
        Performance Optimization
        Responsive Design
        Accessibility
        Testing Strategies
```

**Principe fondamental** : Le développement d’applications d’IA combine les compétences traditionnelles en développement web et l’intégration de services d’IA afin de créer des applications intelligentes qui semblent naturelles et réactives aux utilisateurs.

**Essayez votre modèle avant d’écrire du code.** Quel que soit le fournisseur choisi, il est utile de faire quelques essais au préalable :
- **Testez** vos idées et vos prompts avant d’écrire du code
- **Comparez** les réponses de différents modèles à une même question
- **Ajustez** des paramètres comme le niveau de créativité et la longueur des réponses pour voir leur effet sur le résultat

Dans Microsoft Foundry, ouvrez votre déploiement dans le terrain de jeu du portail. Avec Ollama, exécutez `ollama run gemma4:e4b` pour discuter avec le modèle dans votre terminal.

## Configuration de l’intégration du backend Python

Passons maintenant à la mise en œuvre de l’intégration de l’IA avec Python. Python est excellent pour les applications d’IA grâce à sa syntaxe simple et à ses bibliothèques puissantes. Nous allons commencer par un court script qui appelle votre modèle, puis le refactoriser en une fonction réutilisable et prête pour la production.

### Comprendre l’implémentation de base

Voici le script de départ. Ne vous inquiétez pas s’il vous semble un peu complexe au premier abord : parcourons-le étape par étape :

```python
"""Run this model in Python

> pip install openai
"""
import os
from openai import OpenAI

# Read the provider settings you chose in "Choosing an AI model provider"
client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"],
)

response = client.chat.completions.create(
    messages=[
        {
            "role": "system",
            "content": "",
        },
        {
            "role": "user",
            "content": "What is the capital of France?",
        }
    ],
    model=os.environ["LLM_MODEL"],
)

print(response.choices[0].message.content)
```

**Voici ce que fait ce code :**
- **Nous importons** les outils dont nous avons besoin : `os` pour lire les variables d’environnement et `OpenAI` pour communiquer avec l’IA
- **Nous configurons** le client OpenAI pour qu’il se connecte au fournisseur de votre choix (`LLM_BASE_URL`) plutôt qu’à OpenAI directement
- **Nous nous authentifions** à l’aide de la clé API de votre fournisseur (nous verrons dans un instant comment la protéger !)
- **Nous structurons** notre conversation avec différents « rôles » ; imaginez que nous préparons le décor d’une pièce de théâtre
- **Nous envoyons** notre requête au modèle indiqué dans `LLM_MODEL`
- **Nous extrayons** le texte de la réponse proprement dit de toutes les données reçues

### Comprendre les rôles des messages : le cadre de conversation de l’IA

Les conversations avec l’IA utilisent une structure précise, avec différents « rôles » qui remplissent des fonctions distinctes :

```python
messages=[
    {
        "role": "system",
        "content": "You are a helpful assistant who explains things simply."
    },
    {
        "role": "user", 
        "content": "What is machine learning?"
    }
]
```

**Imaginez que vous mettez en scène une pièce de théâtre :**
- **Rôle système** : comme les indications scéniques d’un acteur ; il indique à l’IA comment se comporter, quelle personnalité adopter et comment répondre
- **Rôle utilisateur** : la question ou le message de la personne qui utilise votre application
- **Rôle assistant** : la réponse de l’IA (vous ne l’envoyez pas, mais elle apparaît dans l’historique de la conversation)

**Analogie concrète** : imaginez que vous présentez un ami à quelqu’un lors d’une fête :
- **Message système** : « Voici mon amie Sarah, médecin, qui sait très bien expliquer des concepts médicaux simplement »
- **Message utilisateur** : « Peux-tu m’expliquer le fonctionnement des vaccins ? »
- **Réponse de l’assistant** : Sarah répond en médecin sympathique, et non en avocate ou en cheffe cuisinière

### Comprendre les paramètres de l’IA : ajuster le comportement des réponses

Les paramètres numériques des appels aux API d’IA contrôlent la façon dont le modèle génère ses réponses. Ces réglages vous permettent d’adapter le comportement de l’IA à différents cas d’usage :

> ⚠️ **Tous les modèles n’acceptent pas ces paramètres.** Les modèles de raisonnement tels que `gpt-5-mini` rejettent `temperature`, `top_p` et `max_tokens`. Pour les essayer, utilisez un modèle qui les prend en charge, comme un modèle Ollama ou `Llama-3.3-70B-Instruct` du catalogue de modèles Foundry. C’est pourquoi la fonction `call_llm` finale n’envoie que les paramètres que vous lui transmettez.

#### Température (de 0,0 à 2,0) : le réglage de créativité

**Ce que cela fait** : contrôle le degré de créativité ou de prévisibilité des réponses de l’IA.

**Imaginez le niveau d’improvisation d’un musicien de jazz :**
- **Température = 0.1** : jouer exactement la même mélodie à chaque fois (très prévisible)
- **Température = 0.7** : ajouter quelques variations de bon goût tout en restant reconnaissable (créativité équilibrée)
- **Température = 1.5** : improviser un jazz expérimental aux tournures inattendues (très imprévisible)

```python
# Very predictable responses (good for factual questions)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "What is 2+2?"}],
    temperature=0.1  # Will almost always say "4"
)

# Creative responses (good for brainstorming)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Write a creative story opening"}],
    temperature=1.2  # Will generate unique, unexpected stories
)
```

#### Nombre maximal de jetons (de 1 à 4096+) : contrôle de la longueur de la réponse

**Ce que cela fait** : définit une limite à la longueur de la réponse de l’IA.

**Considérez les jetons comme à peu près équivalents à des mots** (environ 1 jeton = 0,75 mot en anglais) :
- **max_tokens=50** : court et concis (comme un SMS)
- **max_tokens=500** : un ou deux paragraphes bien développés
- **max_tokens=2000** : une explication détaillée accompagnée d’exemples

```python
# Short, concise answers
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=100  # Forces a brief explanation
)

# Detailed, comprehensive answers  
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=1500  # Allows for detailed explanations with examples
)
```

#### Top_p (de 0,0 à 1,0) : le paramètre de focalisation

**Ce que cela fait** : contrôle la capacité de l’IA à se concentrer sur les réponses les plus probables.

**Imaginez que l’IA dispose d’un vocabulaire immense, classé selon la probabilité de chaque mot :**
- **top_p=0.1** : ne considère que les 10 % de mots les plus probables (très ciblé)
- **top_p=0.9** : considère 90 % des mots possibles (plus créatif)
- **top_p=1.0** : considère tout (variété maximale)

**Par exemple** : si vous demandez « Le ciel est généralement… »
- **Faible top_p** : répond presque certainement « bleu »
- **Élevé top_p** : pourrait répondre « bleu », « nuageux », « immense », « changeant », « magnifique », etc.

### Tout assembler : combinaisons de paramètres adaptées à différents cas d’usage

```python
# For factual, consistent answers (like a documentation bot)
factual_params = {
    "temperature": 0.2,
    "max_tokens": 300,
    "top_p": 0.3
}

# For creative writing assistance
creative_params = {
    "temperature": 1.1,
    "max_tokens": 1000,
    "top_p": 0.9
}

# For conversational, helpful responses (balanced)
conversational_params = {
    "temperature": 0.7,
    "max_tokens": 500,
    "top_p": 0.8
}
```

```mermaid
quadrantChart
    title AI Parameter Optimization Matrix
    x-axis Low Creativity --> High Creativity
    y-axis Short Response --> Long Response
    
    quadrant-1 Creative Content
    quadrant-2 Detailed Analysis
    quadrant-3 Quick Facts
    quadrant-4 Conversational AI
    
    Documentation Bot: [0.2, 0.3]
    Customer Service: [0.4, 0.4]
    General Assistant: [0.7, 0.5]
    Creative Writer: [0.9, 0.9]
    Brainstorming Tool: [0.8, 0.8]
```

**Comprendre l’importance de ces paramètres** : les différentes applications nécessitent différents types de réponses. Un robot de service client doit être cohérent et factuel (température basse), tandis qu’un assistant d’écriture créative doit faire preuve d’imagination et de variété (température élevée). La compréhension de ces paramètres vous permet de contrôler la personnalité de votre IA et son style de réponse.

> 🔐 **Note de sécurité** : ne codez jamais vos clés API en dur dans votre code source ! Utilisez toujours des variables d’environnement pour stocker des identifiants sensibles comme votre `LLM_API_KEY`.

### Créer une fonction d’IA réutilisable

Enregistrez l'exemple suivant sous le nom `llm.py`, dans le même dossier que le fichier `api.py` que vous allez créer ensuite. Le point de terminaison web importera `call_llm` depuis ce module.

```python
import asyncio
import logging
import os
from dotenv import load_dotenv
from openai import AsyncOpenAI

load_dotenv()
logger = logging.getLogger(__name__)

async def call_llm_async(prompt: str, system_message: str = "You are a helpful assistant."):
    """
    Sends a prompt to the AI model asynchronously and returns the response.
    
    Args:
        prompt: The user's question or message
        system_message: Instructions that define the AI's behavior and personality
    
    Returns:
        str: The AI's response to the prompt
    """
    try:
        async with AsyncOpenAI(
            base_url=os.environ["LLM_BASE_URL"], api_key=os.environ["LLM_API_KEY"]
        ) as client:
            response = await client.chat.completions.create(
                messages=[
                    {"role": "system", "content": system_message},
                    {"role": "user", "content": prompt},
                ],
                model=os.environ["LLM_MODEL"],
            )
            return response.choices[0].message.content
    except Exception as e:
        logger.error(f"AI API error: {str(e)}")
        return "I'm sorry, I'm having trouble processing your request right now."

# Backward compatibility function for synchronous calls
def call_llm(prompt: str, system_message: str = "You are a helpful assistant."):
    """Synchronous wrapper for async AI calls."""
    return asyncio.run(call_llm_async(prompt, system_message))
```

**Comprendre cette fonction améliorée :**
- **Accepte** deux paramètres : le prompt de l'utilisateur et un message système facultatif
- **Fournit** un message système par défaut pour le comportement général de l'assistant
- **Utilise** des annotations de type Python appropriées pour améliorer la documentation du code
- **Inclut** une docstring détaillée expliquant l'objectif et les paramètres de la fonction
- **Renvoie** uniquement le contenu de la réponse, ce qui facilite son utilisation dans notre API web
- **Utilise** les mêmes paramètres du fournisseur (`LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL`) que le script de démarrage

### La magie des prompts système : programmer la personnalité de l'IA

Si les paramètres contrôlent la façon dont l'IA réfléchit, les prompts système contrôlent qui l'IA pense être. C'est honnêtement l'un des aspects les plus intéressants du travail avec l'IA : vous lui donnez essentiellement une personnalité complète, un niveau d'expertise et un style de communication.

**Imaginez les prompts système comme le casting de différents acteurs pour différents rôles** : au lieu d'avoir un assistant générique, vous pouvez créer des experts spécialisés selon les situations. Besoin d'un professeur patient ? D'un partenaire créatif pour trouver des idées ? D'un conseiller d'affaires direct ? Il suffit de changer le prompt système !

#### Pourquoi les prompts système sont si puissants

Voici ce qui est fascinant : les modèles d'IA ont été entraînés sur d'innombrables conversations où les gens adoptent différents rôles et niveaux d'expertise. Lorsque vous attribuez un rôle précis à l'IA, c'est comme si vous activiez un interrupteur qui déclenche tous ces schémas appris.

**C'est comme la méthode de l'Actors Studio pour l'IA** : dites à un acteur « tu es un vieux professeur sage » et observez comment il adapte automatiquement sa posture, son vocabulaire et ses manières. L'IA fait quelque chose de remarquablement similaire avec les schémas linguistiques.

#### Concevoir des prompts système efficaces : art et science

**L'anatomie d'un excellent prompt système :**
1. **Rôle/Identité** : qui est l'IA ?
2. **Expertise** : que sait-elle ?
3. **Style de communication** : comment s'exprime-t-elle ?
4. **Instructions précises** : sur quoi doit-elle se concentrer ?

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### Exemples de prompts système avec contexte

Voyons comment différents prompts système créent des personnalités d'IA complètement différentes :

```python
# Example 1: The Patient Teacher
teacher_prompt = """
You are an experienced programming instructor who has taught thousands of students. 
You break down complex concepts into simple steps, use analogies from everyday life, 
and always check if the student understands before moving on. You're encouraging 
and never make students feel bad for not knowing something.
"""

# Example 2: The Creative Collaborator  
creative_prompt = """
You are a creative writing partner who loves brainstorming wild ideas. You're 
enthusiastic, imaginative, and always build on the user's ideas rather than 
replacing them. You ask thought-provoking questions to spark creativity and 
offer unexpected perspectives that make stories more interesting.
"""

# Example 3: The Strategic Business Advisor
business_prompt = """
You are a strategic business consultant with an MBA and 20 years of experience 
helping startups scale. You think in frameworks, provide structured advice, 
and always consider both short-term tactics and long-term strategy. You ask 
probing questions to understand the full business context before giving advice.
"""
```

#### Voir les prompts système en action

Testons la même question avec différents prompts système pour observer les différences frappantes :

**Question** : « Comment gérer l'authentification des utilisateurs dans mon application web ? »

```python
# With teacher prompt:
teacher_response = call_llm(
    "How do I handle user authentication in my web app?",
    teacher_prompt
)
# Typical response: "Great question! Let's break authentication down into simple steps. 
# Think of it like a nightclub bouncer checking IDs..."

# With business prompt:
business_response = call_llm(
    "How do I handle user authentication in my web app?", 
    business_prompt
)
# Typical response: "From a strategic perspective, authentication is crucial for user 
# trust and regulatory compliance. Let me outline a framework considering security, 
# user experience, and scalability..."
```

#### Techniques avancées de prompt système

**1. Définition du contexte** : donnez des informations générales à l'IA
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. Formatage de la sortie** : indiquez à l'IA comment structurer ses réponses
```python
system_prompt = """
You are a technical mentor. Always structure your responses as:
1. Quick Answer (1-2 sentences)
2. Detailed Explanation 
3. Code Example
4. Common Pitfalls to Avoid
5. Next Steps for Learning
"""
```

**3. Définition des contraintes** : précisez ce que l'IA ne doit PAS faire
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### Pourquoi c'est important pour votre assistant conversationnel

Comprendre les prompts système vous donne un pouvoir incroyable pour créer des assistants IA spécialisés :
- **Bot de service client** : serviable, patient, attentif aux politiques
- **Tuteur pédagogique** : encourageant, explique étape par étape, vérifie la compréhension
- **Partenaire créatif** : imaginatif, développe les idées, demande « et si ? »
- **Expert technique** : précis, détaillé, attentif à la sécurité

**L'idée essentielle** : vous ne faites pas qu'appeler une API d'IA : vous créez une personnalité d'IA personnalisée qui répond à votre cas d'utilisation particulier. C'est ce qui donne aux applications modernes d'IA une apparence personnalisée et utile plutôt que générique.

### 🎯 Point pédagogique : programmer la personnalité de l'IA

**Prenez un moment pour réfléchir** : vous venez d'apprendre à programmer des personnalités d'IA au moyen de prompts système. C'est une compétence fondamentale dans le développement moderne d'applications d'IA.

**Autoévaluation rapide** :
- Pouvez-vous expliquer en quoi les prompts système diffèrent des messages utilisateur ordinaires ?
- Quelle est la différence entre les paramètres temperature et top_p ?
- Comment créeriez-vous un prompt système pour un cas d'utilisation précis (comme un tuteur en programmation) ?

**Lien avec le monde réel** : les techniques de prompt système que vous avez apprises sont utilisées dans toutes les grandes applications d'IA, de l'assistance à la programmation de GitHub Copilot à l'interface conversationnelle de ChatGPT. Vous maîtrisez les mêmes schémas que les équipes de produits d'IA des grandes entreprises technologiques.

**Question défi** : comment pourriez-vous concevoir différentes personnalités d'IA pour différents types d'utilisateurs (débutant ou expert) ? Réfléchissez à la façon dont un même modèle d'IA sous-jacent pourrait répondre aux besoins de différents publics grâce à l'ingénierie des prompts.

## Créer l'API web avec FastAPI : votre plateforme de communication IA haute performance

Construisons maintenant le backend qui relie votre frontend aux services d'IA. Nous utiliserons FastAPI, un framework Python moderne particulièrement adapté à la création d'API pour les applications d'IA.

FastAPI offre plusieurs avantages pour ce type de projet : la prise en charge asynchrone intégrée pour gérer les requêtes simultanées, la génération automatique de la documentation de l'API et d'excellentes performances. Votre serveur FastAPI sert d'intermédiaire : il reçoit les requêtes du frontend, communique avec les services d'IA et renvoie des réponses formatées.

### Pourquoi FastAPI pour les applications d'IA ?

Vous vous demandez peut-être : « Ne puis-je pas appeler directement l'IA depuis le JavaScript de mon frontend ? » ou « Pourquoi FastAPI plutôt que Flask ou Django ? » Excellentes questions !

**Voici pourquoi FastAPI est idéal pour ce que nous construisons :**
- **Asynchrone par défaut** : peut gérer plusieurs requêtes à l'IA à la fois sans rester bloqué
- **Documentation automatique** : consultez `/docs` et obtenez gratuitement une magnifique documentation d'API interactive
- **Validation intégrée** : détecte les erreurs avant qu'elles ne causent des problèmes
- **Ultra-rapide** : l'un des frameworks Python les plus rapides qui soient
- **Python moderne** : utilise les fonctionnalités Python les plus récentes et les plus performantes

**Et voici pourquoi nous avons besoin d'un backend :**

**Sécurité** : votre clé d'API d'IA est comme un mot de passe : si vous la mettez dans le JavaScript du frontend, toute personne consultant le code source de votre site web pourrait la voler et utiliser vos crédits d'IA. Le backend protège les identifiants sensibles.

**Limitation du débit et contrôle** : le backend vous permet de contrôler la fréquence des requêtes des utilisateurs, de mettre en place l'authentification des utilisateurs et d'ajouter une journalisation pour suivre l'utilisation.

**Traitement des données** : vous voudrez peut-être enregistrer les conversations, filtrer les contenus inappropriés ou combiner plusieurs services d'IA. C'est dans le backend que se trouve cette logique.

**L'architecture ressemble à un modèle client-serveur :**
- **Frontend** : couche d'interface utilisateur pour les interactions
- **API backend** : couche de traitement et de routage des requêtes
- **Service d'IA** : calcul externe et génération de réponses
- **Variables d'environnement** : configuration sécurisée et stockage des identifiants

### Comprendre le flux requête-réponse

Suivons le déroulement lorsqu'un utilisateur envoie un message :

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Frontend as 🌐 Frontend
    participant API as 🔧 FastAPI Server
    participant AI as 🤖 AI Service
    
    User->>Frontend: Types "Hello AI!"
    Frontend->>API: POST /hello {"message": "Hello AI!"}
    Note over API: Validates request<br/>Adds system prompt
    API->>AI: Sends formatted request
    AI->>API: Returns AI response
    Note over API: Processes response<br/>Logs conversation
    API->>Frontend: {"response": "Hello! How can I help?"}
    Frontend->>User: Displays AI message
```

**Comprendre chaque étape :**
1. **Interaction utilisateur** : la personne saisit du texte dans l'interface de chat
2. **Traitement par le frontend** : JavaScript capture la saisie et la formate en JSON
3. **Validation de l'API** : FastAPI valide automatiquement la requête à l'aide des modèles Pydantic
4. **Intégration de l'IA** : le backend ajoute du contexte (prompt système) et appelle le service d'IA
5. **Gestion de la réponse** : l'API reçoit la réponse de l'IA et peut la modifier si nécessaire
6. **Affichage par le frontend** : JavaScript affiche la réponse dans l'interface de chat

### Comprendre l'architecture de l'API

```mermaid
sequenceDiagram
    participant Frontend
    participant FastAPI
    participant AI Function
    participant AI Provider
    
    Frontend->>FastAPI: POST /hello {"message": "Hello AI!"}
    FastAPI->>AI Function: call_llm(message, system_prompt)
    AI Function->>AI Provider: API request
    AI Provider->>AI Function: AI response
    AI Function->>FastAPI: response text
    FastAPI->>Frontend: {"response": "Hello! How can I help?"}
```

```mermaid
flowchart TD
    A[User Input] --> B[Frontend Validation]
    B --> C[HTTP POST Request]
    C --> D[FastAPI Router]
    D --> E[Pydantic Validation]
    E --> F[AI Function Call]
    F --> G[AI Provider API]
    G --> H[Response Processing]
    H --> I[JSON Response]
    I --> J[Frontend Update]
    
    subgraph "Security Layer"
        K[CORS Middleware]
        L[Environment Variables]
        M[Error Handling]
    end
    
    D --> K
    F --> L
    H --> M
```

### Créer l'application FastAPI

Construisons notre API étape par étape. Créez un fichier nommé `api.py` contenant le code FastAPI suivant :

```python
# api.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm import call_llm
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI application
app = FastAPI(
    title="AI Chat API",
    description="A high-performance API for AI-powered chat applications",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response validation
class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.get("/")
async def root():
    """Root endpoint providing API information."""
    return {
        "message": "Welcome to the AI Chat API",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "ai-chat-api"}

@app.post("/hello", response_model=ChatResponse)
def chat_endpoint(chat_message: ChatMessage):
    """Main chat endpoint that processes messages and returns AI responses."""
    try:
        # Extract and validate message
        message = chat_message.message.strip()
        if not message:
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        logger.info("Processing chat message")
        ai_response = call_llm(message, "You are a helpful and friendly assistant.")
        
        logger.info("AI response generated successfully")
        return ChatResponse(response=ai_response)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing chat message: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

if __name__ == "__main__":
    import uvicorn
    # reload=True needs the app as an import string: "file_name:variable_name"
    uvicorn.run("api:app", host="0.0.0.0", port=5000, reload=True)
```

**Comprendre l'implémentation FastAPI :**
- **Importe** FastAPI pour les fonctionnalités du framework web moderne et Pydantic pour la validation des données
- **Crée** automatiquement la documentation de l'API (accessible à l'adresse `/docs` lorsque le serveur est en marche)
- **Active** le middleware CORS pour autoriser les requêtes du frontend provenant d'autres origines
- **Définit** des modèles Pydantic pour la validation et la documentation automatiques des requêtes et réponses
- **Utilise** un point de terminaison de chat `def` ordinaire, afin que FastAPI exécute le helper synchrone `call_llm` dans un thread de travail
- **Met en œuvre** des codes d'état HTTP appropriés et la gestion des erreurs avec HTTPException
- **Inclut** une journalisation structurée pour la surveillance et le débogage
- **Fournit** un point de terminaison de contrôle d'état pour surveiller l'état du service

**Principaux avantages de FastAPI par rapport aux frameworks traditionnels :**
- **Validation automatique** : les modèles Pydantic garantissent l'intégrité des données avant leur traitement
- **Documentation interactive** : consultez `/docs` pour accéder à une documentation d'API générée automatiquement et testable
- **Sécurité des types** : les annotations de type Python préviennent les erreurs d'exécution et améliorent la qualité du code
- **Prise en charge asynchrone** : gérez simultanément plusieurs requêtes à l'IA sans blocage
- **Performances** : traitement des requêtes nettement plus rapide pour les applications en temps réel

### Comprendre CORS : le gardien de la sécurité du web

CORS (Cross-Origin Resource Sharing, ou partage des ressources entre origines différentes) est comme un agent de sécurité à l'entrée d'un bâtiment, qui vérifie si les visiteurs sont autorisés à entrer. Voyons pourquoi c'est important et quel est son effet sur votre application.

#### Qu'est-ce que CORS et pourquoi existe-t-il ?

**Le problème** : imaginez que n'importe quel site web puisse envoyer des requêtes au site de votre banque en votre nom sans votre autorisation. Ce serait un cauchemar en matière de sécurité ! Les navigateurs empêchent cela par défaut grâce à la « politique de même origine ».

**Politique de même origine** : un navigateur empêche normalement le JavaScript d'une origine de lire une réponse provenant d'une autre origine. Une origine est une combinaison de protocole, de nom d'hôte et de port. CORS permet à un serveur d'indiquer au navigateur quelles autres origines sont autorisées à lire ses réponses.

**Analogie avec le monde réel** : c'est comme la sécurité d'un immeuble : par défaut, seuls les résidents (même origine) peuvent entrer. Pour autoriser un ami (origine différente) à venir, vous devez explicitement dire au gardien que c'est permis.

#### CORS dans votre environnement de développement

Pendant le développement, votre frontend et votre backend s'exécutent sur des ports différents :
- Frontend : `http://localhost:3000` (ou file:// si vous ouvrez directement le fichier HTML)
- Backend : `http://localhost:5000`

Ils sont considérés comme des « origines différentes », même s'ils se trouvent sur le même ordinateur !

```python
from fastapi.middleware.cors import CORSMiddleware

# Replace the middleware block in api.py; do not create a second app.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)
```

**En pratique, la configuration CORS :**
- **Ajoute** des en-têtes HTTP spéciaux aux réponses de l'API, qui indiquent aux navigateurs « cette requête inter-origines est autorisée »
- **Gère** les requêtes « préliminaires » (les navigateurs vérifient parfois les autorisations avant d'envoyer la requête proprement dite)
- **Évite** la redoutable erreur « bloqué par la politique CORS » dans la console de votre navigateur

#### Sécurité CORS : développement ou production

Utilisez l'adresse à laquelle vous servez réellement le frontend dans `allow_origins`. Pour un frontend déployé, il s'agit de son origine HTTPS plutôt que de `localhost`. CORS n'est pas un mécanisme d'authentification : il n'empêche pas un client autre qu'un navigateur d'appeler votre API. Gardez ce projet d'apprentissage privé.

#### Scénarios CORS courants et solutions

| Scénario | Problème | Solution |
|----------|---------|----------|
| **Développement local** | Le frontend ne peut pas accéder au backend | Ajouter CORSMiddleware à FastAPI |
| **GitHub Pages + Heroku** | Le frontend déployé ne peut pas accéder à l'API | Ajouter l'URL GitHub Pages aux origines CORS |
| **Domaine personnalisé** | Erreurs CORS en production | Mettre à jour les origines CORS pour correspondre à votre domaine |
| **Application mobile** | L'application ne peut pas accéder à l'API web | Ajouter le domaine de votre application ou utiliser `*` avec précaution |

**Conseil de pro** : vous pouvez vérifier les en-têtes CORS dans les outils de développement de votre navigateur, sous l'onglet Réseau. Recherchez des en-têtes comme `Access-Control-Allow-Origin` dans la réponse.

### Gestion des erreurs et validation

Remarquez que notre API inclut une gestion adéquate des erreurs :

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**Principes essentiels de validation :**
- **Vérifie** la présence des champs obligatoires avant de traiter les requêtes
- **Renvoie** des messages d'erreur pertinents au format JSON
- **Utilise** des codes d'état HTTP appropriés (400 pour les requêtes incorrectes)
- **Fournit** des indications claires pour aider les développeurs frontend à déboguer les problèmes

## Configuration et démarrage de votre backend

Maintenant que notre intégration de l'IA et notre serveur FastAPI sont prêts, mettons tout en marche. La configuration consiste à installer les dépendances Python, à configurer les variables d'environnement et à démarrer votre serveur de développement.

### Configuration de l'environnement Python

Utilisez Python 3.12 ou une version plus récente. Un environnement virtuel permet de séparer les paquets de ce projet de ceux de vos autres projets Python. Sur macOS ou Linux :

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

Sous Windows, ouvrez PowerShell et utilisez :

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

Dans l'invite de commandes, activez-le avec `venv\Scripts\activate.bat` à la place.

**Ce que nous venons de faire :**
- **Avons créé** notre propre petite bulle Python dans laquelle installer des paquets sans rien affecter d'autre
- **L'avons activée** afin que notre terminal sache utiliser cet environnement précis
- **Avons installé** l'essentiel : OpenAI pour la magie de l'IA, FastAPI pour notre API web, Uvicorn pour l'exécuter et python-dotenv pour gérer les secrets en toute sécurité

**Explication des principales dépendances :**
- **FastAPI** : framework web moderne et rapide avec documentation automatique de l'API
- **Uvicorn** : serveur ASGI ultra-rapide qui exécute les applications FastAPI
- **OpenAI** : bibliothèque officielle OpenAI, qui fonctionne également avec des fournisseurs compatibles avec OpenAI, tels que Microsoft Foundry et Ollama
- **python-dotenv** : chargement sécurisé des variables d'environnement depuis des fichiers .env

### Configuration de l'environnement : protéger les secrets

Avant de démarrer notre API, parlons de l'une des leçons les plus importantes du développement web : comment garder réellement vos secrets secrets. Les variables d'environnement sont comme un coffre-fort sécurisé auquel seule votre application peut accéder.

#### Que sont les variables d'environnement ?

**Pensez aux variables d’environnement comme à un coffre-fort** – vous y mettez vos objets de valeur, et vous seul (ainsi que votre application) avez la clé pour les récupérer. Au lieu d’écrire directement des informations sensibles dans votre code (où littéralement tout le monde peut les voir), vous les stockez en toute sécurité dans l’environnement.

**Voici la différence :**
- **La mauvaise méthode** : Écrire votre mot de passe sur un pense-bête et le coller sur votre écran
- **La bonne méthode** : Conserver votre mot de passe dans un gestionnaire de mots de passe sécurisé auquel vous seul avez accès

#### Pourquoi les variables d’environnement sont importantes

```python
# 🚨 NEVER DO THIS - API key visible to everyone
client = OpenAI(
    api_key="my-secret-key-1234567890",  # Anyone can steal this!
    base_url="https://my-resource.services.ai.azure.com/openai/v1/"
)

# ✅ DO THIS - API key stored securely
client = OpenAI(
    api_key=os.environ["LLM_API_KEY"],  # Only your app can access this
    base_url=os.environ["LLM_BASE_URL"]
)
```

**Ce qui se passe lorsque vous codez vos secrets en dur :**
1. **Exposition dans le contrôle de version** : Toute personne ayant accès à votre dépôt Git voit votre clé API
2. **Dépôts publics** : Si vous poussez votre code sur GitHub, votre clé est visible par tout Internet
3. **Partage avec l’équipe** : Les autres développeurs qui travaillent sur votre projet ont accès à votre clé API personnelle
4. **Failles de sécurité** : Si quelqu’un vole votre clé API, il peut utiliser vos crédits d’IA

#### Configurer votre fichier d’environnement

Créez un fichier `.env` dans votre répertoire backend. Ce fichier stocke vos secrets localement :

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

Vous utilisez Ollama ? Utilisez les valeurs Ollama de [Choisir un fournisseur de modèles d’IA](#choosing-an-ai-model-provider) pour les trois lignes `LLM_` à la place.

**Comprendre le fichier .env :**
- **Un secret par ligne** au format `KEY=value`
- **Pas d’espaces** autour du signe égal
- **Pas besoin de guillemets** autour des valeurs (en général)
- Les **commentaires** commencent par `#`

#### Trouver votre clé API

Votre clé API est comme un mot de passe spécial qui autorise votre application à utiliser les modèles d’IA de votre fournisseur :

- **Microsoft Foundry** : copiez la clé depuis la page **Overview** de votre projet (voir [Option 1 : Microsoft Foundry](#option-1-microsoft-foundry)) et collez-la dans votre fichier `.env`. Traitez-la comme un mot de passe et ne la partagez jamais.
- **Ollama** : fonctionne sur votre propre ordinateur et ne vérifie pas les clés ; n’importe quelle valeur, comme `ollama`, convient.

#### Charger les variables d’environnement en Python

```python
import os
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables from .env file
load_dotenv()

# Now you can access them securely
api_key = os.environ.get("LLM_API_KEY")
if not api_key:
    raise ValueError("LLM_API_KEY not found in environment variables!")

client = OpenAI(
    api_key=api_key,
    base_url=os.environ["LLM_BASE_URL"]
)
```

**Ce que fait ce code :**
- **Charge** votre fichier .env et rend les variables disponibles pour Python
- **Vérifie** si la clé requise existe (bonne gestion des erreurs !)
- **Déclenche** une erreur explicite si la clé est manquante
- **Utilise** la clé de manière sécurisée sans l’exposer dans le code

#### Sécurité Git : le fichier .gitignore

Votre fichier `.gitignore` indique à Git quels fichiers ne jamais suivre ni téléverser :

```bash
# .gitignore - Add these lines
.env
*.env
.env.local
.env.production
__pycache__/
venv/
.vscode/
```

**Pourquoi c’est essentiel** : Une fois `.env` ajouté à `.gitignore`, Git ignorera votre fichier d’environnement et vous empêchera de téléverser accidentellement vos secrets sur GitHub.

#### Des environnements différents, des secrets différents

Les applications professionnelles utilisent différentes clés API selon les environnements :

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**Pourquoi c’est important** : Vous ne voulez pas que vos essais de développement affectent votre quota d’utilisation de l’IA en production, et vous voulez des niveaux de sécurité différents selon les environnements.

### Démarrer votre serveur de développement : donner vie à FastAPI

Voici maintenant le moment enthousiasmant : démarrer votre serveur de développement FastAPI et voir votre intégration d’IA prendre vie ! FastAPI utilise Uvicorn, un serveur ASGI ultrarapide spécialement conçu pour les applications Python asynchrones.

#### Comprendre le processus de démarrage du serveur FastAPI

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

Lorsque vous exécutez cette commande, voici ce qui se passe en coulisses :

**1. Python charge votre application FastAPI** :
- Importe toutes les bibliothèques requises (FastAPI, Pydantic, OpenAI, etc.)
- Charge les variables d’environnement depuis votre fichier `.env`
- Crée l’instance de l’application FastAPI avec la documentation générée automatiquement

**2. Uvicorn configure le serveur ASGI** :
- Se lie au port 5000 avec la gestion asynchrone des requêtes
- Configure le routage des requêtes avec validation automatique
- Active le rechargement à chaud pour le développement (redémarre lorsque des fichiers sont modifiés)
- Génère une documentation API interactive

**3. Le serveur commence à écouter** :
- Votre terminal affiche : `INFO: Uvicorn running on http://0.0.0.0:5000`
- Le serveur peut traiter plusieurs requêtes d’IA simultanément
- Votre API est prête et sa documentation automatique est disponible à `http://localhost:5000/docs`

#### Ce que vous devriez voir lorsque tout fonctionne

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Comprendre la sortie de FastAPI :**
- **Surveillera les modifications** : le rechargement automatique est activé pour le développement
- **Uvicorn est en cours d’exécution** : le serveur ASGI haute performance est actif
- **Processus de rechargement démarré** : surveillance des fichiers pour les redémarrages automatiques
- **Démarrage de l’application terminé** : l’application FastAPI a été initialisée avec succès
- **Documentation interactive disponible** : consultez `/docs` pour accéder à la documentation API automatique

#### Tester votre FastAPI : plusieurs méthodes efficaces

FastAPI propose plusieurs méthodes pratiques pour tester votre API, notamment une documentation interactive générée automatiquement :

**Méthode 1 : documentation API interactive (recommandée)**
1. Ouvrez votre navigateur et accédez à `http://localhost:5000/docs`
2. Vous verrez Swagger UI avec la documentation de tous vos points de terminaison
3. Cliquez sur `/hello` → « Try it out » → Saisissez un message de test → « Execute »
4. Consultez directement la réponse dans le navigateur, avec une mise en forme appropriée

**Méthode 2 : test simple dans le navigateur**
1. Accédez à `http://localhost:5000` pour le point de terminaison racine
2. Accédez à `http://localhost:5000/health` pour vérifier l’état du serveur
3. Cela confirme que votre serveur FastAPI fonctionne correctement

**Méthode 3 : test en ligne de commande (avancé)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**Méthode 4 : script de test Python** (installez d’abord `requests` dans votre environnement virtuel)
```python
# test_api.py - Create this file to test your API
import requests

# Test the API endpoint
url = "http://localhost:5000/hello"
data = {"message": "Tell me a joke about programming"}

response = requests.post(url, json=data)
if response.status_code == 200:
    result = response.json()
    print("AI Response:", result['response'])
else:
    print("Error:", response.status_code, response.text)
```

#### Résolution des problèmes courants au démarrage

| Message d’erreur | Signification | Solution |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | FastAPI n’est pas installé | Exécutez `pip install fastapi uvicorn` dans votre environnement virtuel |
| `ModuleNotFoundError: No module named 'uvicorn'` | Le serveur ASGI n’est pas installé | Exécutez `pip install uvicorn` dans votre environnement virtuel |
| `OSError: Missing environment variable(s): LLM_API_KEY` | Variable d’environnement introuvable | Vérifiez que votre fichier `.env` contient `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL`, et qu’il se trouve dans le même dossier que `api.py` |
| `Address already in use` | Le port 5000 est occupé | Arrêtez les autres processus utilisant le port 5000 ou changez de port |
| `ValidationError` | Les données de la requête ne correspondent pas au modèle Pydantic | Vérifiez que le format de votre requête correspond au schéma attendu |
| `HTTPException 422` | Entité non traitable | La validation de la requête a échoué ; vérifiez `/docs` pour connaître le format correct |
| `OpenAI API error` | Échec de l’authentification auprès du service d’IA | Vérifiez que `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL` correspondent à votre fournisseur (pour Microsoft Foundry, `LLM_MODEL` est le nom de votre déploiement) |

#### Bonnes pratiques de développement

**Rechargement à chaud** : FastAPI avec Uvicorn recharge automatiquement l’application lorsque vous enregistrez des modifications dans vos fichiers Python. Vous pouvez donc modifier votre code et le tester immédiatement sans redémarrer manuellement.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**Journalisation pour le développement** : Pour vérifier à quelle étape vous êtes arrivé, ajoutez une entrée de journal dans le gestionnaire `/hello` existant. Consignez l’événement, et non le message de quelqu’un, la réponse du modèle ou la clé API.

```python
logger.info("Chat request validated")
```

### Configurer GitHub Codespaces : le développement dans le cloud en toute simplicité

GitHub Codespaces, c’est comme avoir un puissant ordinateur de développement dans le cloud, accessible depuis n’importe quel navigateur. Si vous travaillez dans Codespaces, quelques étapes supplémentaires sont nécessaires pour rendre votre backend accessible à votre frontend.

#### Comprendre le réseau de Codespaces

Dans un environnement de développement local, tout s’exécute sur le même ordinateur :
- Backend : `http://localhost:5000`
- Frontend : `http://localhost:3000` (ou file://)

Dans Codespaces, les serveurs s’exécutent sur une machine distante, tandis que votre navigateur fonctionne sur votre ordinateur. Une redirection de port privée relie les deux. Gardez la visibilité du port sur **Private** : cet exemple ne comporte ni connexion ni limite de dépenses sur le backend.

#### Configuration de Codespaces étape par étape

**1. Démarrez les deux serveurs dans le codespace.** Suivez d’abord les [instructions de configuration du backend](./solution/backend/python/README.md). Depuis son dossier, avec votre environnement virtuel activé :
```bash
python api.py
```

Dans un deuxième terminal du codespace, servez le [frontend](./solution/frontend/README.md) sur le port 3000.

**2. Connectez-vous depuis votre ordinateur.** Dans un terminal **sur votre propre ordinateur**, connectez-vous à GitHub CLI (`gh auth login`), puis exécutez la commande suivante. Si vous y êtes invité, choisissez le même codespace et laissez la commande en cours d’exécution :

```bash
gh codespace ports forward 5000:5000 3000:3000
```

La [commande de redirection](https://cli.github.com/manual/gh_codespace_ports_forward) se lie à loopback par défaut. Ouvrez `http://localhost:3000` sur votre ordinateur. Le frontend peut utiliser son adresse backend `http://localhost:5000` existante sans publier aucun des deux ports.

#### Tester votre configuration Codespace

**1. Testez directement le backend** :
Ouvrez `http://localhost:5000/health` dans un nouvel onglet du navigateur. Vous devriez voir :
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. Testez avec les outils de développement du navigateur** :
```javascript
// Open browser console and test your API
fetch('http://localhost:5000/hello', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({message: 'Hello from Codespaces!'})
})
.then(response => response.json())
.then(data => console.log(data));
```

#### Codespaces et développement local

| Aspect | Développement local | GitHub Codespaces |
|--------|-------------------|-------------------|
| **Dépendances** | Installer dans un environnement virtuel | Installer dans un environnement virtuel à l’intérieur du codespace |
| **Adresse du backend dans votre navigateur** | `http://localhost:5000` | `http://localhost:5000` tant que la redirection privée est active |
| **Emplacement des modifications** | Votre répertoire de travail local | Le codespace jusqu’à ce que vous les validiez et les poussiez |
| **Dépendance à Internet** | Uniquement pour les appels à l’API d’IA | Nécessaire pour tout |

#### Conseils pour le développement dans Codespaces

**Variables d’environnement dans Codespaces** :
Votre fichier `.env` fonctionne de la même manière dans Codespaces, mais vous pouvez aussi définir directement les variables d’environnement dans le codespace :

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**Gestion des ports** :
- Codespaces détecte automatiquement quand votre application commence à écouter sur un port
- Vous pouvez rediriger plusieurs ports simultanément (pratique si vous ajoutez une base de données plus tard)
- Les ports restent accessibles tant que votre Codespace est en cours d’exécution

**Flux de travail de développement** :
1. Modifiez le code dans VS Code
2. FastAPI recharge automatiquement l’application (grâce au mode de rechargement d’Uvicorn)
3. Testez les modifications via le port local privé
4. Validez et poussez vos modifications lorsque vous êtes prêt

Une fois terminé, arrêtez la redirection en appuyant sur Ctrl+C dans le terminal local.

## Créer l’interface de chat frontend : là où les humains rencontrent l’IA

Nous allons maintenant créer l’interface utilisateur, c’est-à-dire la partie qui détermine la façon dont les gens interagissent avec votre assistant d’IA. À l’image de la conception de l’interface du premier iPhone, nous cherchons à rendre une technologie complexe intuitive et facile à utiliser.

### Comprendre l’architecture frontend moderne

Notre interface de chat sera ce qu’on appelle une « application monopage », ou SPA. Au lieu de l’ancienne approche où chaque clic charge une nouvelle page, notre application se met à jour de manière fluide et instantanée :

**Anciens sites Web** : comme lire un livre imprimé : on tourne des pages complètement nouvelles
**Notre application de chat** : comme utiliser son téléphone : tout s’enchaîne et se met à jour en toute fluidité

```mermaid
graph TD
    A[User Types Message] --> B[JavaScript Captures Input]
    B --> C[Validate & Format Data]
    C --> D[Send to Backend API]
    D --> E[Display Loading State]
    E --> F[Receive AI Response]
    F --> G[Update Chat Interface]
    G --> H[Ready for Next Message]
```

```mermaid
classDiagram
    class ChatApp {
        +messages: HTMLElement
        +form: HTMLElement
        +input: HTMLElement
        +sendButton: HTMLElement
        +BASE_URL: string
        +API_ENDPOINT: string
        
        +constructor()
        +initializeEventListeners()
        +handleSubmit(event)
        +callAPI(message)
        +appendMessage(text, role)
        +escapeHtml(text)
        +scrollToBottom()
        +setLoading(isLoading)
    }
    
    ChatApp --> DOM : manipulates
    ChatApp --> FastAPI : sends requests
```

### Les trois piliers du développement frontend

Chaque application frontend, des sites Web simples aux applications complexes comme Discord ou Slack, repose sur trois technologies fondamentales. Considérez-les comme la base de tout ce que vous voyez et avec quoi vous interagissez sur le Web :

**HTML (structure)** : c’est votre fondation
- Détermine les éléments présents (boutons, zones de texte, conteneurs)
- Donne du sens au contenu (ceci est un titre, ceci est un formulaire, etc.)
- Crée la structure de base sur laquelle tout le reste s’appuie

**CSS (présentation)** : c’est votre décorateur d’intérieur
- Rend l’ensemble esthétique (couleurs, polices, mises en page)
- Gère les différentes tailles d’écran (téléphone, ordinateur portable ou tablette)
- Crée des animations fluides et des retours visuels

**JavaScript (comportement)** : c’est votre cerveau
- Réagit aux actions des utilisateurs (clics, saisie, défilement)
- Communique avec votre backend et met à jour la page
- Rend l’ensemble interactif et dynamique

**Imaginez la conception architecturale :**
- **HTML** : le plan structurel (définition des espaces et des relations)
- **CSS** : la conception esthétique et environnementale (style visuel et expérience utilisateur)
- **JavaScript** : les systèmes mécaniques (fonctionnalité et interactivité)

### Pourquoi l’architecture JavaScript moderne est importante

Notre application de chat utilisera des modèles JavaScript modernes que vous retrouverez dans les applications professionnelles. Comprendre ces concepts vous aidera à progresser en tant que développeur :

**Architecture basée sur des classes** : nous organiserons notre code en classes, comme des plans de conception d’objets
**Async/Await** : méthode moderne pour gérer les opérations qui prennent du temps (comme les appels API)
**Programmation événementielle** : notre application réagit aux actions des utilisateurs (clics, pressions sur les touches) plutôt que de tourner en boucle
**Manipulation du DOM** : mise à jour dynamique du contenu de la page Web en fonction des interactions des utilisateurs et des réponses de l’API

### Configuration de la structure du projet

Créez un répertoire frontend avec la structure organisée suivante :

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**Comprendre l’architecture :**
- **Sépare** les responsabilités entre la structure (HTML), le comportement (JavaScript) et la présentation (CSS)
- **Maintient** une structure de fichiers simple, facile à parcourir et à modifier
- **Suit** les bonnes pratiques de développement web en matière d’organisation et de facilité de maintenance

### Créer les bases du HTML : une structure sémantique pour l’accessibilité

Commençons par la structure HTML. Le développement web moderne met l’accent sur le « HTML sémantique » : l’utilisation d’éléments HTML qui décrivent clairement leur rôle, et pas seulement leur apparence. Cela rend votre application accessible aux lecteurs d’écran, aux moteurs de recherche et à d’autres outils.

**Pourquoi le HTML sémantique est important** : imaginez que vous décriviez votre application de chat à quelqu’un au téléphone. Vous diriez « il y a un en-tête avec le titre, une zone principale où les conversations s’affichent et un formulaire en bas pour saisir les messages ». Le HTML sémantique utilise des éléments qui correspondent à cette description naturelle.

Créez `index.html` avec ce balisage soigneusement structuré :

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Chat Assistant</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="chat-container">
        <header class="chat-header">
            <h1>AI Chat Assistant</h1>
            <p>Ask me anything!</p>
        </header>
        
        <main class="chat-messages" id="messages" role="log" aria-live="polite">
            <!-- Messages will be dynamically added here -->
        </main>
        
        <form class="chat-form" id="chatForm">
            <div class="input-group">
                <input 
                    type="text" 
                    id="messageInput" 
                    placeholder="Type your message here..." 
                    required
                    aria-label="Chat message input"
                >
                <button type="submit" id="sendBtn" aria-label="Send message">
                    Send
                </button>
            </div>
        </form>
    </div>
    <script src="app.js"></script>
</body>
</html>
```

**Comprendre chaque élément HTML et son rôle :**

#### Structure du document
- **`<!DOCTYPE html>`** : indique au navigateur qu’il s’agit de HTML5 moderne
- **`<html lang="en">`** : précise la langue de la page pour les lecteurs d’écran et les outils de traduction
- **`<meta charset="UTF-8">`** : garantit un encodage correct des caractères pour les textes internationaux
- **`<meta name="viewport"...>`** : rend la page adaptative aux mobiles en contrôlant le zoom et l’échelle

#### Éléments sémantiques
- **`<header>`** : identifie clairement la section supérieure, avec son titre et sa description
- **`<main>`** : désigne la zone de contenu principale (où se déroulent les conversations)
- **`<form>`** : convient sémantiquement aux saisies utilisateur et permet une navigation au clavier adéquate

#### Fonctionnalités d’accessibilité
- **`role="log"`** : indique aux lecteurs d’écran que cette zone contient un journal chronologique de messages
- **`aria-live="polite"`** : annonce les nouveaux messages aux lecteurs d’écran sans les interrompre
- **`aria-label`** : fournit des libellés descriptifs pour les contrôles de formulaire
- **`required`** : le navigateur vérifie que les utilisateurs saisissent un message avant de l’envoyer

#### Intégration de CSS et JavaScript
- **Attributs `class`** : fournissent des points d’ancrage pour le style CSS (par exemple, `chat-container`, `input-group`)
- **Attributs `id`** : permettent à JavaScript de trouver et de manipuler des éléments spécifiques
- **Emplacement du script** : le fichier JavaScript est chargé à la fin pour que le HTML se charge en premier

**Pourquoi cette structure fonctionne :**
- **Flux logique** : En-tête → Contenu principal → Formulaire de saisie, conformément à l’ordre de lecture naturel
- **Accessible au clavier** : les utilisateurs peuvent parcourir tous les éléments interactifs avec la touche de tabulation
- **Adapté aux lecteurs d’écran** : des repères et des descriptions clairs pour les personnes malvoyantes
- **Adaptatif aux mobiles** : la balise meta viewport permet une conception adaptative
- **Amélioration progressive** : fonctionne même si le CSS ou JavaScript ne se charge pas

### Ajouter un JavaScript interactif : logique d’application web moderne

Créons maintenant le JavaScript qui donnera vie à notre interface de chat. Nous utiliserons des modèles JavaScript modernes que vous rencontrerez dans le développement web professionnel, notamment les classes ES6, async/await et la programmation événementielle.

#### Comprendre l’architecture JavaScript moderne

Au lieu d’écrire du code procédural (une série de fonctions exécutées dans l’ordre), nous allons créer une **architecture fondée sur des classes**. Imaginez qu’une classe soit un plan servant à créer des objets, comme le plan d’un architecte qui peut servir à construire plusieurs maisons.

**Pourquoi utiliser des classes pour les applications web ?**
- **Organisation** : toutes les fonctionnalités associées sont regroupées
- **Réutilisabilité** : vous pourriez créer plusieurs instances de chat sur la même page
- **Facilité de maintenance** : il est plus facile de déboguer et de modifier des fonctionnalités spécifiques
- **Norme professionnelle** : ce modèle est utilisé dans des frameworks comme React, Vue et Angular

Créez `app.js` avec ce JavaScript moderne et bien structuré :

```javascript
// app.js - Modern chat application logic

class ChatApp {
    constructor() {
        // Get references to DOM elements we'll need to manipulate
        this.messages = document.getElementById("messages");
        this.form = document.getElementById("chatForm");
        this.input = document.getElementById("messageInput");
        this.sendButton = document.getElementById("sendBtn");
        
        // Configure your backend URL here
        this.BASE_URL = "http://localhost:5000"; // Update this for your environment
        this.API_ENDPOINT = `${this.BASE_URL}/hello`;
        
        // Set up event listeners when the chat app is created
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // Listen for form submission (when user clicks Send or presses Enter)
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
        
        // Also listen for Enter key in the input field (better UX)
        this.input.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                this.handleSubmit(e);
            }
        });
    }
    
    async handleSubmit(event) {
        event.preventDefault(); // Prevent form from refreshing the page
        
        const messageText = this.input.value.trim();
        if (!messageText) return; // Don't send empty messages
        
        // Provide user feedback that something is happening
        this.setLoading(true);
        
        // Add user message to chat immediately (optimistic UI)
        this.appendMessage(messageText, "user");
        
        // Clear input field so user can type next message
        this.input.value = '';
        
        try {
            // Call the AI API and wait for response
            const reply = await this.callAPI(messageText);
            
            // Add AI response to chat
            this.appendMessage(reply, "assistant");
        } catch (error) {
            console.error('API Error:', error);
            this.appendMessage("Sorry, I'm having trouble connecting right now. Please try again.", "error");
        } finally {
            // Re-enable the interface regardless of success or failure
            this.setLoading(false);
        }
    }
    
    async callAPI(message) {
        const response = await fetch(this.API_ENDPOINT, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data.response;
    }
    
    appendMessage(text, role) {
        const messageElement = document.createElement("div");
        messageElement.className = `message ${role}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <span class="message-text">${this.escapeHtml(text)}</span>
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        this.messages.appendChild(messageElement);
        this.scrollToBottom();
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    scrollToBottom() {
        this.messages.scrollTop = this.messages.scrollHeight;
    }
    
    setLoading(isLoading) {
        this.sendButton.disabled = isLoading;
        this.input.disabled = isLoading;
        this.sendButton.textContent = isLoading ? "Sending..." : "Send";
    }
}

// Initialize the chat application when the page loads
document.addEventListener("DOMContentLoaded", () => {
    new ChatApp();
});
```

#### Comprendre chaque concept JavaScript

**Structure de classe ES6** :
```javascript
class ChatApp {
    constructor() {
        // This runs when you create a new ChatApp instance
        // It's like the "setup" function for your chat
    }
    
    methodName() {
        // Methods are functions that belong to the class
        // They can access class properties using "this"
    }
}
```

**Modèle async/await** :
```javascript
// Old way (callback hell):
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Modern way (async/await):
try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
} catch (error) {
    console.error(error);
}
```

**Programmation événementielle** :
Au lieu de vérifier constamment si quelque chose s’est produit, nous « écoutons » les événements :
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**Manipulation du DOM** :
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### Sécurité et bonnes pratiques

**Prévention des attaques XSS** :
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**Pourquoi c’est important** : si un utilisateur saisit `<script>alert('hack')</script>`, cette fonction garantit que le contenu s’affiche sous forme de texte au lieu d’être exécuté comme du code.

**Gestion des erreurs** :
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**Considérations relatives à l’expérience utilisateur** :
- **Interface optimiste** : ajoutez immédiatement le message de l’utilisateur, sans attendre la réponse du serveur
- **États de chargement** : désactivez les boutons et affichez « Envoi en cours… » pendant l’attente
- **Défilement automatique** : gardez les messages les plus récents visibles
- **Validation de la saisie** : n’envoyez pas de messages vides
- **Raccourcis clavier** : la touche Entrée envoie les messages (comme dans les applications de chat réelles)

#### Comprendre le flux de l’application

1. **La page se charge** → l’événement `DOMContentLoaded` se déclenche → `new ChatApp()` est créé
2. **Le constructeur s’exécute** → récupère les références des éléments DOM → configure les écouteurs d’événements
3. **L’utilisateur saisit un message** → appuie sur Entrée ou clique sur Envoyer → `handleSubmit` s’exécute
4. **handleSubmit** → valide la saisie → affiche l’état de chargement → appelle l’API
5. **L’API répond** → ajoute le message de l’IA au chat → réactive l’interface
6. **Prêt pour le message suivant** → l’utilisateur peut continuer à discuter

Cette architecture est évolutive : vous pourriez facilement ajouter des fonctionnalités comme la modification de messages, l’envoi de fichiers ou plusieurs fils de conversation sans réécrire la structure de base.

### 🎯 Point pédagogique : architecture frontend moderne

**Compréhension de l’architecture** : vous avez mis en œuvre une application monopage complète en utilisant des modèles JavaScript modernes. Cela représente un niveau de développement frontend professionnel.

**Principaux concepts maîtrisés** :
- **Architecture de classes ES6** : structure de code organisée et facile à maintenir
- **Modèles async/await** : programmation asynchrone moderne
- **Programmation événementielle** : conception d’interfaces utilisateur réactives
- **Bonnes pratiques de sécurité** : prévention des attaques XSS et validation des saisies

**Lien avec l’industrie** : les modèles que vous avez appris (architecture fondée sur des classes, opérations asynchrones, manipulation du DOM) constituent la base de frameworks modernes comme React, Vue et Angular. Vous développez selon les mêmes principes architecturaux que ceux utilisés dans les applications en production.

**Question de réflexion** : comment étendriez-vous cette application de chat pour gérer plusieurs conversations ou l’authentification des utilisateurs ? Pensez aux modifications architecturales nécessaires et à l’évolution de la structure des classes.

### Styliser votre interface de chat

Créons maintenant une interface de chat moderne et attrayante avec CSS. Un bon style donne à votre application une apparence professionnelle et améliore l’expérience utilisateur globale. Nous utiliserons des fonctionnalités CSS modernes comme Flexbox, CSS Grid et les propriétés personnalisées pour créer un design adaptatif et accessible.

Créez `styles.css` avec ces styles complets :

```css
/* styles.css - Modern chat interface styling */

:root {
    --primary-color: #2563eb;
    --secondary-color: #f1f5f9;
    --user-color: #3b82f6;
    --assistant-color: #6b7280;
    --error-color: #ef4444;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
    --border-radius: 12px;
    --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.chat-container {
    width: 100%;
    max-width: 800px;
    height: 600px;
    background: white;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.chat-header {
    background: var(--primary-color);
    color: white;
    padding: 20px;
    text-align: center;
}

.chat-header h1 {
    font-size: 1.5rem;
    margin-bottom: 5px;
}

.chat-header p {
    opacity: 0.9;
    font-size: 0.9rem;
}

.chat-messages {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
    background: var(--secondary-color);
}

.message {
    display: flex;
    max-width: 80%;
    animation: slideIn 0.3s ease-out;
}

.message.user {
    align-self: flex-end;
}

.message.user .message-content {
    background: var(--user-color);
    color: white;
    border-radius: var(--border-radius) var(--border-radius) 4px var(--border-radius);
}

.message.assistant {
    align-self: flex-start;
}

.message.assistant .message-content {
    background: white;
    color: var(--text-primary);
    border-radius: var(--border-radius) var(--border-radius) var(--border-radius) 4px;
    border: 1px solid #e2e8f0;
}

.message.error .message-content {
    background: var(--error-color);
    color: white;
    border-radius: var(--border-radius);
}

.message-content {
    padding: 12px 16px;
    box-shadow: var(--shadow);
    position: relative;
}

.message-text {
    display: block;
    line-height: 1.5;
    word-wrap: break-word;
}

.message-time {
    display: block;
    font-size: 0.75rem;
    opacity: 0.7;
    margin-top: 5px;
}

.chat-form {
    padding: 20px;
    border-top: 1px solid #e2e8f0;
    background: white;
}

.input-group {
    display: flex;
    gap: 10px;
    align-items: center;
}

#messageInput {
    flex: 1;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: var(--border-radius);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s ease;
}

#messageInput:focus {
    border-color: var(--primary-color);
}

#messageInput:disabled {
    background: #f8fafc;
    opacity: 0.6;
    cursor: not-allowed;
}

#sendBtn {
    padding: 12px 24px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease;
    min-width: 80px;
}

#sendBtn:hover:not(:disabled) {
    background: #1d4ed8;
}

#sendBtn:disabled {
    background: #94a3b8;
    cursor: not-allowed;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
    body {
        padding: 10px;
    }
    
    .chat-container {
        height: calc(100vh - 20px);
        border-radius: 8px;
    }
    
    .message {
        max-width: 90%;
    }
    
    .input-group {
        flex-direction: column;
        gap: 10px;
    }
    
    #messageInput {
        width: 100%;
    }
    
    #sendBtn {
        width: 100%;
    }
}

/* Accessibility improvements */
@media (prefers-reduced-motion: reduce) {
    .message {
        animation: none;
    }
    
    * {
        transition: none !important;
    }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
    .chat-container {
        background: #1e293b;
        color: #f1f5f9;
    }
    
    .chat-messages {
        background: #0f172a;
    }
    
    .message.assistant .message-content {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
    
    .chat-form {
        background: #1e293b;
        border-color: #475569;
    }
    
    #messageInput {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
}
```

**Comprendre l’architecture CSS :**
- **Utilise** des propriétés personnalisées CSS (variables) pour assurer une thématique cohérente et faciliter la maintenance
- **Met en œuvre** une mise en page Flexbox pour une conception adaptative et un alignement adéquat
- **Inclut** des animations fluides pour l’apparition des messages, sans être distrayantes
- **Fournit** une distinction visuelle entre les messages de l’utilisateur, les réponses de l’IA et les états d’erreur
- **Prend en charge** une conception adaptative qui fonctionne sur les ordinateurs de bureau et les appareils mobiles
- **Tient compte** de l’accessibilité grâce aux préférences de réduction des animations et à des rapports de contraste adéquats
- **Propose** un mode sombre en fonction des préférences système de l’utilisateur

### Configurer l’URL de votre backend

Si vous suivez le tutoriel fondé sur les classes, définissez l’adresse du backend dans le constructeur :

```javascript
this.BASE_URL = "http://localhost:5000";
```

**Déterminer l’URL de votre backend :**
- **Développement local** : utilisez `http://localhost:5000` si le frontend et le backend s’exécutent tous deux localement
- **Codespaces** : le transfert de port privé ci-dessus utilise la même adresse. Le [frontend fourni](../../../9-chat-project/solution/frontend/app.js) utilise un `const BASE_URL` plutôt qu’une propriété de classe ; sa valeur par défaut correspond déjà.
- **Production** : remplacez-la par votre véritable domaine lors du déploiement sur un service d’hébergement

> 💡 **Conseil de test** : vous pouvez tester directement votre backend en accédant à l’URL racine dans votre navigateur. Vous devriez voir le message d’accueil de votre serveur FastAPI.



## Tests et déploiement

Maintenant que vous avez créé les composants frontend et backend, testons leur bon fonctionnement conjoint et découvrons les options de déploiement pour partager votre assistant de chat avec d’autres personnes.

### Procédure de test local

Suivez ces étapes pour tester votre application complète :

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**Procédure de test étape par étape :**

1. **Démarrez votre serveur backend** :
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **Vérifiez que l’API fonctionne** :
   - Ouvrez `http://localhost:5000` dans votre navigateur
   - Vous devriez voir le message d’accueil de votre serveur FastAPI

3. **Ouvrez votre frontend** :
   - Accédez au répertoire de votre frontend
   - Ouvrez `index.html` dans votre navigateur web
   - Ou utilisez l’extension Live Server de VS Code pour une meilleure expérience de développement

4. **Testez la fonctionnalité de chat** :
   - Saisissez un message dans le champ de saisie
   - Cliquez sur « Envoyer » ou appuyez sur Entrée
   - Vérifiez que l’IA répond de manière appropriée
   - Vérifiez dans la console du navigateur qu’il n’y a pas d’erreurs JavaScript

### Résolution des problèmes courants

| Problème | Symptômes | Solution |
|---------|----------|----------|
| **Erreur CORS** | Le frontend ne parvient pas à joindre le backend | Vérifiez que CORSMiddleware de FastAPI est correctement configuré |
| **Erreur de clé API** | Réponses 401 Unauthorized | Vérifiez votre variable d’environnement `LLM_API_KEY` |
| **Connexion refusée** | Erreurs réseau dans le frontend | Vérifiez l’URL du backend et que le serveur FastAPI est en cours d’exécution |
| **Aucune réponse de l’IA** | Réponses vides ou erreurs | Consultez les journaux du backend pour repérer les problèmes de quota API ou d’authentification |

**Étapes de débogage courantes :**
- **Vérifiez** la console des outils de développement du navigateur pour repérer les erreurs JavaScript
- **Vérifiez** dans l’onglet Réseau que les requêtes et les réponses de l’API aboutissent
- **Consultez** la sortie du terminal backend pour repérer les erreurs Python ou les problèmes d’API
- **Confirmez** que les variables d’environnement sont correctement chargées et accessibles

## 📈 Votre parcours vers la maîtrise du développement d’applications IA

```mermaid
timeline
    title Complete AI Application Development Journey
    
    section AI Foundations
        Understanding Generative AI
            : Grasp pattern recognition concepts
            : Master AI parameter control
            : Learn prompt engineering techniques
        
        AI Provider Integration
            : Navigate AI service platforms
            : Handle authentication securely
            : Optimize model parameters
    
    section Backend Development
        Python API Architecture
            : Build FastAPI applications
            : Implement async operations
            : Create secure endpoints
        
        AI Service Integration
            : Connect to external AI APIs
            : Handle rate limiting
            : Implement error boundaries
    
    section Frontend Mastery
        Modern JavaScript Patterns
            : Master ES6 class architecture
            : Implement async/await flows
            : Build responsive interfaces
        
        Real-time User Experience
            : Create dynamic chat interfaces
            : Handle loading states
            : Optimize user interactions
    
    section Production Readiness
        Security & Performance
            : Implement secure token management
            : Prevent XSS vulnerabilities
            : Optimize API performance
        
        Professional Deployment
            : Build scalable architectures
            : Create maintainable code
            : Document development processes
```

**🎓 Étape de fin de parcours** : vous avez réussi à créer une application complète propulsée par l’IA en utilisant les mêmes technologies et modèles architecturaux que ceux qui alimentent les assistants IA modernes. Ces compétences se situent à la croisée du développement web traditionnel et de l’intégration de l’IA de pointe.

**🔄 Compétences de niveau supérieur** :
- Prêt à explorer des frameworks d’IA avancés (LangChain, LangGraph)
- Préparé à créer des applications IA multimodales (texte, image, voix)
- En mesure de mettre en œuvre des bases de données vectorielles et des systèmes de récupération
- Bases posées pour l’apprentissage automatique et le réglage fin des modèles d’IA

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Améliorez l’assistant de chat en ajoutant un historique des conversations et la persistance des messages. Ce défi vous aidera à comprendre comment gérer l’état dans les applications de chat et à mettre en œuvre le stockage des données pour améliorer l’expérience utilisateur.

**Consigne :** Modifiez l’application de chat pour inclure un historique des conversations qui persiste entre les sessions. Ajoutez une fonctionnalité permettant d’enregistrer les messages de chat dans le stockage local, d’afficher l’historique des conversations au chargement de la page et d’inclure un bouton « Effacer l’historique ». Ajoutez également des indicateurs de saisie et des horodatages aux messages pour rendre l’expérience de chat plus réaliste.

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## Devoir : créer votre assistant IA personnel

Vous allez maintenant créer votre propre assistant IA. Au lieu de simplement reproduire le code du tutoriel, vous aurez l’occasion d’appliquer les concepts tout en créant quelque chose qui reflète vos propres intérêts et cas d’utilisation.

### Exigences du projet

Commençons par configurer votre projet avec une structure claire et organisée :

```text
my-ai-assistant/
├── backend/
│   ├── api.py          # Your FastAPI server
│   ├── llm.py          # AI integration functions
│   ├── .env            # Your secrets (keep this safe!)
│   └── requirements.txt # Python dependencies
├── frontend/
│   ├── index.html      # Your chat interface
│   ├── app.js          # The JavaScript magic
│   └── styles.css      # Make it look amazing
└── README.md           # Tell the world about your creation
```

### Tâches principales de mise en œuvre

**Développement du backend :**
- **Reprenez** notre code FastAPI et appropriez-vous-le
- **Créez** une personnalité unique pour l’IA : pourquoi pas un assistant culinaire serviable, un partenaire d’écriture créative ou un compagnon d’étude ?
- **Ajoutez** une gestion robuste des erreurs pour que votre application ne plante pas en cas de problème
- **Rédigez** une documentation claire pour toute personne souhaitant comprendre le fonctionnement de votre API

**Développement du frontend :**
- **Créez** une interface de chat intuitive et accueillante
- **Écrivez** du JavaScript propre et moderne que vous serez fier de présenter à d’autres développeurs
- **Concevez** un style personnalisé qui reflète la personnalité de votre IA : amusant et coloré ? Épuré et minimaliste ? À vous de choisir !
- **Assurez-vous** que l’application fonctionne parfaitement sur les téléphones et les ordinateurs

**Exigences de personnalisation :**
- **Choisissez** un nom et une personnalité uniques pour votre assistant IA : quelque chose qui reflète vos intérêts ou les problèmes que vous souhaitez résoudre, par exemple
- **Personnalisez** le design visuel pour qu’il corresponde au style de votre assistant
- **Rédigez** un message d’accueil captivant qui donne envie de commencer à discuter
- **Testez** votre assistant avec différents types de questions pour voir comment il répond

### Idées d’amélioration (facultatif)

Envie de faire passer votre projet au niveau supérieur ? Voici quelques idées amusantes à explorer :

| Fonctionnalité | Description | Compétences mises en pratique |
|---------|-------------|------------------------|
| **Historique des messages** | Conserver les conversations même après l’actualisation de la page | Utilisation de localStorage, traitement JSON |
| **Indicateurs de saisie** | Afficher « L’IA est en train d’écrire… » pendant l’attente des réponses | Animations CSS, programmation asynchrone |
| **Horodatages des messages** | Afficher la date et l’heure d’envoi de chaque message | Formatage de date et d’heure, conception UX |
| **Exporter la conversation** | Permettre aux utilisateurs de télécharger leur conversation | Gestion de fichiers, exportation de données |
| **Changement de thème** | Basculer entre le mode clair et le mode sombre | Variables CSS, préférences utilisateur |
| **Saisie vocale** | Ajouter la fonctionnalité de conversion de la parole en texte | API Web, accessibilité |

### Tests et documentation

**Assurance qualité :**
- **Testez** votre application avec différents types de données d’entrée et des cas limites
- **Vérifiez** que le design adaptatif fonctionne sur différentes tailles d’écran
- **Vérifiez** l’accessibilité à l’aide de la navigation au clavier et des lecteurs d’écran
- **Validez** la conformité du HTML et du CSS aux normes

**Exigences en matière de documentation :**
- **Rédigez** un README.md expliquant votre projet et comment l’exécuter
- **Incluez** des captures d’écran de votre interface de clavardage en action
- **Documentez** toute fonctionnalité ou personnalisation unique que vous avez ajoutée
- **Fournissez** des instructions d’installation claires pour les autres développeurs

### Consignes de remise

**Éléments à remettre :**
1. Dossier complet du projet avec tout le code source
2. README.md avec la description du projet et les instructions d’installation
3. Captures d’écran montrant votre assistant de clavardage en action
4. Brève réflexion sur ce que vous avez appris et les difficultés que vous avez rencontrées

**Critères d’évaluation :**
- **Fonctionnalité** : L’assistant de clavardage fonctionne-t-il comme prévu ?
- **Qualité du code** : Le code est-il bien organisé, commenté et facile à maintenir ?
- **Design** : L’interface est-elle visuellement attrayante et conviviale ?
- **Créativité** : Dans quelle mesure votre réalisation est-elle originale et personnalisée ?
- **Documentation** : Les instructions d’installation sont-elles claires et complètes ?

> 💡 **Conseil pour réussir** : Commencez par les exigences de base, puis ajoutez des améliorations une fois que tout fonctionne. Concentrez-vous sur la création d’une expérience de base soignée avant d’ajouter des fonctionnalités avancées.

## Solution

[Solution](./solution/README.md)

## Défis bonus

Prêt à faire passer votre assistant IA au niveau supérieur ? Essayez ces défis avancés qui approfondiront votre compréhension de l’intégration de l’IA et du développement Web.

### Personnalisation de la personnalité

La véritable magie opère lorsque vous donnez une personnalité unique à votre assistant IA. Expérimentez différents prompts système pour créer des assistants spécialisés :

**Exemple d’assistant professionnel :**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**Exemple d’aide à l’écriture créative :**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**Exemple de mentor technique :**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### Améliorations du frontend

Transformez votre interface de clavardage grâce à ces améliorations visuelles et fonctionnelles :

**Fonctionnalités CSS avancées :**
- **Implémentez** des animations et des transitions fluides pour les messages
- **Ajoutez** des bulles de clavardage personnalisées avec des formes et des dégradés CSS
- **Créez** une animation d’indicateur de saisie pour signaler que l’IA « réfléchit »
- **Concevez** des réactions avec des émojis ou un système d’évaluation des messages

**Améliorations JavaScript :**
- **Ajoutez** des raccourcis clavier (Ctrl+Enter pour envoyer, Échap pour effacer le champ de saisie)
- **Implémentez** une fonctionnalité de recherche et de filtrage des messages
- **Créez** une fonctionnalité d’exportation des conversations (téléchargement au format texte ou JSON)
- **Ajoutez** une sauvegarde automatique dans localStorage pour éviter de perdre des messages

### Intégration avancée de l’IA

**Personnalités multiples de l’IA :**
- **Créez** une liste déroulante pour passer d’une personnalité d’IA à une autre
- **Enregistrez** la personnalité préférée de l’utilisateur dans localStorage
- **Implémentez** un changement de contexte qui préserve le fil de la conversation

**Fonctionnalités de réponse intelligente :**
- **Ajoutez** la prise en compte du contexte de la conversation (l’IA se souvient des messages précédents)
- **Implémentez** des suggestions pertinentes en fonction du sujet de la conversation
- **Créez** des boutons de réponse rapide pour les questions fréquentes

> 🎯 **Objectif d’apprentissage** : Ces défis bonus vous aident à comprendre les modèles avancés de développement Web et les techniques d’intégration de l’IA utilisés dans les applications en production.

## Résumé et prochaines étapes

Félicitations ! Vous avez réussi à créer de toutes pièces un assistant de clavardage complet alimenté par l’IA. Ce projet vous a permis d’acquérir une expérience pratique des technologies modernes de développement Web et de l’intégration de l’IA – des compétences de plus en plus précieuses dans le paysage technologique actuel.

### Ce que vous avez accompli

Tout au long de cette leçon, vous avez maîtrisé plusieurs technologies et concepts clés :

**Développement backend :**
- **Avez intégré** un fournisseur de modèles d’IA (Microsoft Foundry ou Ollama) pour les fonctionnalités d’IA
- **Avez créé** une API RESTful avec FastAPI et une gestion appropriée des erreurs
- **Avez mis en œuvre** une authentification sécurisée à l’aide de variables d’environnement
- **Avez configuré** CORS pour les requêtes interorigines entre le frontend et le backend

**Développement frontend :**
- **Avez créé** une interface de clavardage adaptative à l’aide de HTML sémantique
- **Avez mis en œuvre** du JavaScript moderne avec async/await et une architecture basée sur des classes
- **Avez conçu** une interface utilisateur attrayante avec CSS Grid, Flexbox et des animations
- **Avez ajouté** des fonctionnalités d’accessibilité et appliqué les principes du design adaptatif

**Intégration full-stack :**
- **Avez connecté** le frontend et le backend au moyen d’appels d’API HTTP
- **Avez géré** les interactions utilisateur en temps réel et les flux de données asynchrones
- **Avez mis en œuvre** la gestion des erreurs et les retours aux utilisateurs dans toute l’application
- **Avez testé** le flux de travail complet de l’application, de la saisie de l’utilisateur à la réponse de l’IA

### Principaux acquis d’apprentissage

```mermaid
mindmap
  root((AI Chat App Skills))
    API Integration
      Authentication
      Error Handling
      Async Programming
    Web Development
      HTML5 Semantics
      Modern CSS
      ES6+ JavaScript
    User Experience
      Responsive Design
      Accessibility
      Real-time Interaction
    AI Understanding
      Prompt Engineering
      Model Parameters
      Conversation Flow
```

Ce projet vous a initié aux principes fondamentaux de la création d’applications alimentées par l’IA, qui représentent l’avenir du développement Web. Vous comprenez maintenant comment intégrer les capacités de l’IA aux applications Web traditionnelles pour créer des expériences utilisateur attrayantes, intelligentes et réactives.

### Applications professionnelles

Les compétences que vous avez développées dans cette leçon sont directement applicables aux carrières modernes en développement logiciel :

- **Développement Web full-stack** à l’aide de frameworks et d’API modernes
- **Intégration de l’IA** dans les applications Web et mobiles
- **Conception et développement d’API** pour les architectures de microservices
- **Développement d’interfaces utilisateur** axé sur l’accessibilité et le design adaptatif
- **Pratiques DevOps**, notamment la configuration de l’environnement et le déploiement

### Poursuivre votre parcours en développement de l’IA

**Prochaines étapes d’apprentissage :**
- **Explorez** des modèles et des API d’IA plus avancés (GPT-4, Claude, Gemini)
- **Apprenez** des techniques d’ingénierie des prompts pour obtenir de meilleures réponses de l’IA
- **Étudiez** la conception de conversations et les principes d’expérience utilisateur des chatbots
- **Étudiez** la sécurité de l’IA, l’éthique et les pratiques de développement responsable de l’IA
- **Créez** des applications plus complexes dotées d’une mémoire conversationnelle et d’une prise en compte du contexte

**Idées de projets avancés :**
- Salles de clavardage multi-utilisateurs avec modération par l’IA
- Chatbots de service client alimentés par l’IA
- Assistants pédagogiques avec apprentissage personnalisé
- Partenaires d’écriture créative dotés de différentes personnalités d’IA
- Assistants de documentation technique pour les développeurs

## Premiers pas avec GitHub Codespaces

Vous souhaitez essayer ce projet dans un environnement de développement infonuagique ? GitHub Codespaces fournit un environnement de développement complet dans votre navigateur, idéal pour expérimenter avec des applications d’IA sans avoir à configurer un environnement local.

### Configuration de votre environnement de développement

**Étape 1 : Créer à partir du modèle**
- **Accédez** au [dépôt Web Dev For Beginners](https://github.com/microsoft/Web-Dev-For-Beginners)
- **Cliquez** sur « Use this template » dans le coin supérieur droit (assurez-vous d’être connecté à GitHub)

![Interface de création à partir du modèle montrant le bouton vert « Use this template »](../../../translated_images/fr/template.67ad477109d29a2b.webp)

**Étape 2 : Lancer Codespaces**
- **Ouvrez** le dépôt que vous venez de créer
- **Cliquez** sur le bouton vert « Code », puis sélectionnez « Codespaces »
- **Choisissez** « Create codespace on main » pour démarrer votre environnement de développement

![Interface de création d’un codespace avec des options pour lancer un environnement de développement infonuagique](../../../translated_images/fr/codespace.bcecbdf5d2747d3d.webp)

**Étape 3 : Configuration de l’environnement**
Une fois votre Codespace chargé, vous aurez accès à :
- **Python, Node.js et tous les outils de développement nécessaires préinstallés**
- **L’interface de VS Code** avec des extensions pour le développement Web
- **L’accès au terminal** pour exécuter les serveurs backend et frontend
- **La redirection de ports** pour tester vos applications

**Étape 4 : Ajouter les paramètres de votre fournisseur d’IA**
Codespaces ne vous fournit pas de clé d’IA. Ajoutez `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL` en tant que [secrets Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) ou placez-les dans le fichier `.env` de votre backend. Si vous utilisez Ollama, il doit s’exécuter au même endroit que votre backend ; Microsoft Foundry est donc généralement plus simple à utiliser dans un Codespace.

**Ce que Codespaces vous offre :**
- **Élimine** les problèmes de configuration et d’installation de l’environnement local
- **Fournit** un environnement de développement cohérent sur différents appareils
- **Inclut** des outils et des extensions préconfigurés pour le développement Web
- **Offre** une intégration fluide avec GitHub pour le contrôle de version et la collaboration

> 🚀 **Conseil de pro** : Codespaces est idéal pour apprendre et prototyper des applications d’IA, car il gère automatiquement toute la configuration complexe de l’environnement et vous permet de vous concentrer sur la création et l’apprentissage plutôt que sur le dépannage de la configuration.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->