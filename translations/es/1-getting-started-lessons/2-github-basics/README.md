# Introducción a GitHub

¡Hola, futuro desarrollador! 👋 ¿Listo para unirte a millones de programadores de todo el mundo? Me hace muchísima ilusión presentarte GitHub: piensa en él como una red social para programadores, solo que en lugar de compartir fotos de lo que comimos, compartimos código y creamos cosas increíbles juntos!

Esto es lo que me deja boquiabierto: todas las aplicaciones de tu teléfono, todos los sitios web que visitas y la mayoría de las herramientas que aprenderás a usar fueron creados por equipos de desarrolladores que colaboran en plataformas como GitHub. ¿Esa aplicación de música que tanto te gusta? Alguien como tú contribuyó a ella. ¿Ese juego que no puedes dejar de jugar? Sí, probablemente se creó gracias a la colaboración en GitHub. Y ahora TÚ vas a aprender a formar parte de esa increíble comunidad!

Sé que al principio puede parecer mucho; vaya, recuerdo que me quedé mirando mi primera página de GitHub pensando: «¿Qué significa todo esto?». Pero aquí está la cuestión: todos y cada uno de los desarrolladores empezaron exactamente donde estás ahora. Al terminar esta lección, tendrás tu propio repositorio de GitHub (piensa en él como una muestra de tus proyectos personales en la nube), y sabrás cómo guardar tu trabajo, compartirlo con otras personas e incluso contribuir a proyectos que usan millones de personas. 

Recorreremos este camino juntos, paso a paso. Sin prisas ni presión: solo tú, yo y unas herramientas muy interesantes que pronto se convertirán en tus nuevas mejores amigas!

![Introducción a GitHub](../../../../translated_images/es/webdev101-github.8846d7971abef6f9.webp)
> Apunte visual de [Tomomi Imura](https://twitter.com/girlie_mac)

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

## Cuestionario previo a la lección
[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/3)

## Introducción

Antes de meternos de lleno en lo más emocionante, preparemos tu computadora para la magia de GitHub! Piensa en esto como organizar tus materiales de arte antes de crear una obra maestra: tener las herramientas adecuadas a mano hace que todo sea mucho más sencillo y divertido.

Te guiaré personalmente por cada paso de la configuración y te prometo que no es ni de lejos tan intimidante como podría parecer a primera vista. Si algo no te queda claro de inmediato, es completamente normal! Recuerdo haber configurado mi primer entorno de desarrollo y sentir que intentaba leer jeroglíficos antiguos. Todos los desarrolladores han estado exactamente donde estás ahora, preguntándose si lo están haciendo bien. Spoiler: si estás aquí aprendiendo, ya lo estás haciendo bien! 🌟

En esta lección veremos:

- llevar un registro del trabajo que haces en tu computadora
- trabajar en proyectos con otras personas
- cómo contribuir al software de código abierto

### Requisitos previos

Preparemos tu computadora para la magia de GitHub! No te preocupes: solo tienes que hacer esta configuración una vez y luego estará todo listo para tu recorrido por el mundo de la programación.

Muy bien, empecemos por los fundamentos! Primero, tenemos que comprobar si Git ya está instalado en tu computadora. Git es básicamente como tener un asistente superinteligente que recuerda cada cambio que haces en tu código; es mucho mejor que pulsar Ctrl+S frenéticamente cada dos segundos (a todos nos ha pasado!).

Veamos si Git ya está instalado. Escribe este comando mágico en la terminal:
`git --version`

Si todavía no tienes Git, no te preocupes! Solo tienes que ir a [descargar Git](https://git-scm.com/downloads) e instalarlo. Una vez instalado, tenemos que presentarte a Git como es debido:

> 💡 **Configuración inicial**: Estos comandos le indican a Git quién eres. Esta información se asociará a cada commit que hagas, así que elige un nombre y un correo electrónico que no te importe compartir públicamente.

```bash
git config --global user.name "your-name"
git config --global user.email "your-email"
```

Para comprobar si Git ya está configurado, puedes escribir:
```bash
git config --list
```

También necesitarás una cuenta de GitHub, un editor de código (como Visual Studio Code)y abrir la terminal (o el símbolo del sistema).

Ve a [github.com](https://github.com/) y crea una cuenta si todavía no tienes una, o inicia sesión y completa tu perfil. 

💡 **Consejo actual**: Considera configurar [claves SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) o usar [GitHub CLI](https://cli.github.com/) para autenticarte más fácilmente sin contraseñas. 

✅ GitHub no es el único repositorio de código del mundo; hay otros, pero GitHub es el más conocido

### Preparación

Necesitarás una carpeta con un proyecto de código en tu computadora local (portátil o de escritorio)y un repositorio público en GitHub, que servirá de ejemplo para aprender a contribuir a los proyectos de otras personas.  

### Mantén tu código a salvo

Hablemos un momento de seguridad, pero no te preocupes: no vamos a abrumarte con cosas aterradoras! Piensa en estas prácticas de seguridad como si cerraras con llave el auto o la casa. Son hábitos sencillos que se vuelven automáticos y protegen todo el trabajo que tanto te ha costado hacer.

Desde el principio te mostraremos formas modernas y seguras de trabajar con GitHub. Así desarrollarás buenos hábitos que te serán útiles durante toda tu carrera como programador.

Al trabajar con GitHub, es importante seguir las prácticas recomendadas de seguridad:

| Área de seguridad | Práctica recomendada | Por qué es importante |
|---------------|---------------|----------------|
| **Autenticación** | Usa claves SSH o tokens de acceso personal | Las contraseñas son menos seguras y se están dejando de usar |
| **Autenticación de dos factores** | Activa la autenticación de dos factores en tu cuenta de GitHub | Añade una capa adicional de protección a tu cuenta |
| **Seguridad del repositorio** | Nunca incluyas información confidencial en un commit | Las claves de API y las contraseñas nunca deben estar en repositorios públicos |
| **Administración de dependencias** | Activa Dependabot para recibir actualizaciones | Mantiene tus dependencias seguras y actualizadas |

> ⚠️ **Recordatorio de seguridad importante**: Nunca incluyas claves de API, contraseñas ni otra información confidencial en ningún repositorio. Usa variables de entorno y `.gitignore` archivos para proteger los datos confidenciales.

**Configuración de autenticación moderna:**

```bash
# Generate SSH key (modern ed25519 algorithm)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Set up Git to use SSH
git remote set-url origin git@github.com:username/repository.git
```

> 💡 **Consejo profesional**: Las claves SSH evitan que tengas que introducir contraseñas una y otra vez, y son más seguras que los métodos de autenticación tradicionales.

---

## Administra tu código como un profesional

Muy bien, AQUÍ es donde las cosas se ponen realmente emocionantes! 🎉 Estamos a punto de aprender a llevar un registro y administrar tu código como lo hacen los profesionales y, sinceramente, es una de mis cosas favoritas para enseñar porque marca una gran diferencia.

Imagínate que estás escribiendo una historia increíble y quieres llevar un registro de cada borrador, cada edición brillante y cada momento de «espera, ¡esa idea es genial!!» que surja por el camino. Eso es exactamente lo que Git hace con tu código! Es como tener el cuaderno de viajes en el tiempo más increíble, que lo recuerda TODO: cada pulsación de tecla, cada cambio y cada momento de «ups, lo rompí todo» que puedes deshacer al instante.

Seré sincero: al principio puede parecer abrumador. Cuando empecé, pensé: «¿Por qué no puedo guardar mis archivos como siempre?». Pero créeme: una vez que entiendas Git (y lo entenderás!), tendrás uno de esos momentos reveladores en los que piensas: «¿Cómo pude programar SIN esto?». Es como descubrir que puedes volar después de pasarte toda la vida caminando a todas partes!

Supongamos que tienes una carpeta local con un proyecto de código y quieres empezar a seguir su progreso usando git, el sistema de control de versiones. Algunas personas comparan el uso de git con escribirle una carta de amor a tu yo del futuro. Al leer tus mensajes de commit días, semanas o meses después, podrás recordar por qué tomaste una decisión o «revertir» un cambio; para eso, tendrás que escribir buenos «mensajes de commit».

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

### Tarea: crea tu primer repositorio!

> 🎯 **Tu misión (y me hace muchísima ilusión por ti!)**: Vamos a crear juntos tu primer repositorio de GitHub! Cuando terminemos, tendrás tu propio rinconcito de Internet donde vivirá tu código y habrás hecho tu primer «commit» (así llaman los desarrolladores a guardar tu trabajo de una forma muy inteligente). 
>
> Este es, sinceramente, un momento muy especial: estás a punto de unirte oficialmente a la comunidad mundial de desarrolladores! Todavía recuerdo la emoción de crear mi primer repositorio y pensar: «Vaya, de verdad estoy haciendo esto!"

Recorramos esta aventura juntos, paso a paso. Tómate tu tiempo en cada parte: no hay ningún premio por ir deprisa y te prometo que cada paso tendrá sentido. Recuerda que todas las superestrellas de la programación que admiras estuvieron alguna vez exactamente donde estás tú, a punto de crear su primer repositorio. ¿No es genial?

> Mira el video
> 
> [![Video sobre los fundamentos de Git y GitHub](https://img.youtube.com/vi/9R31OUPpxU4/0.jpg)](https://www.youtube.com/watch?v=9R31OUPpxU4)

**Hagámoslo juntos:**

1. **Crea tu repositorio en GitHub**. Ve a GitHub.com y busca el botón verde brillante **Nuevo** botón (o el signo **+** en la esquina superior derecha). Haz clic y selecciona **Nuevo repositorio**.

   Esto es lo que tienes que hacer:
   1. Ponle un nombre a tu repositorio; elige algo que tenga significado para ti!
   1. Añade una descripción si quieres (esto ayudará a otras personas a entender de qué trata tu proyecto)
   1. Decide si quieres que sea público (para que todo el mundo pueda verlo) o privado (solo para ti)
   1. Te recomiendo marcar la casilla para añadir un archivo README: será como la página de inicio de tu proyecto
   1. Haz clic en **Crear repositorio** y celébralo: acabas de crear tu primer repositorio! 🎉

2. **Ve a la carpeta de tu proyecto**. Ahora abramos la terminal (no te preocupes, no es tan aterradora como parece!). Tenemos que indicarle a tu computadora dónde están los archivos de tu proyecto. Escribe este comando:

   ```bash
   cd [name of your folder]
   ```

   **Esto es lo que estamos haciendo:**
   - Básicamente, le estamos diciendo: «Oye, computadora, llévame a la carpeta de mi proyecto»
   - Es como abrir una carpeta específica en tu escritorio, pero usando comandos de texto
   - Reemplaza `[name of your folder]` por el nombre real de la carpeta de tu proyecto

3. **Convierte tu carpeta en un repositorio de Git**. Aquí es donde ocurre la magia! Escribe:

   ```bash
   git init
   ```

   **Esto es lo que acaba de ocurrir (bastante genial!):**
   - Git acaba de crear una carpeta oculta `.git` en tu proyecto. No la verás, pero está ahí!
   - Ahora tu carpeta normal es un «repositorio» que puede llevar un registro de cada cambio que hagas
   - Piensa que le estás dando superpoderes a tu carpeta para que lo recuerde todo

4. **Comprueba qué está pasando**. Veamos qué opina Git de tu proyecto ahora mismo:

   ```bash
   git status
   ```

   **Entiende lo que te dice Git:**
   
   Es posible que veas algo parecido a esto:

   ```output
   Changes not staged for commit:
   (use "git add <file>..." to update what will be committed)
   (use "git restore <file>..." to discard changes in working directory)

        modified:   file.txt
        modified:   file2.txt
   ```

   **No te asustes! Esto es lo que significa:**
   - Los archivos en **rojo** son archivos que tienen cambios, pero aún no están listos para guardarse
   - Los archivos en **verde** (cuando los veas) están listos para guardarse
   - Git te ayuda indicándote exactamente qué puedes hacer a continuación

   > 💡 **Consejo profesional**: El comando `git status` es tu mejor aliado! Úsalo siempre que no tengas claro qué está pasando. Es como preguntarle a Git: «Oye, ¿cuál es la situación ahora mismo?»

5. **Prepara tus archivos para guardarlos** (esto se llama «preparación»):

   ```bash
   git add .
   ```

   **Esto es lo que acabamos de hacer:**
   - Le dijimos a Git: «Oye, quiero incluir TODOS mis archivos en el próximo guardado»
   - El símbolo `.` es como decir «todo lo que hay en esta carpeta»
   - Ahora tus archivos están preparados para el siguiente paso

   **¿Quieres elegir con más cuidado?** Puedes añadir solo archivos específicos:

   ```bash
   git add [file or folder name]
   ```

   **¿Por qué querrías hacer esto?**
   - A veces quieres guardar juntos los cambios relacionados
   - Te ayuda a organizar tu trabajo en partes lógicas
   - Facilita entender qué cambió y cuándo

   **¿Cambiaste de opinión?** No te preocupes! Puedes quitar archivos de la preparación así:

   ```bash
   # Unstage everything
   git reset
   
   # Unstage just one file
   git reset [file name]
   ```

   No te preocupes: esto no elimina tu trabajo, solo quita los archivos de la lista de «listos para guardar».

6. **Guarda tu trabajo de forma permanente** (al crear tu primer commit!):

   ```bash
   git commit -m "first commit"
   ```

   **🎉 ¡Felicidades! Acabas de hacer tu primer commit!**
   
   **Esto es lo que acaba de ocurrir:**
   - Git tomó una «instantánea» de todos tus archivos preparados justo en este momento
   - El mensaje de commit «first commit» explica de qué trata este punto de guardado
   - Git le asignó a esta instantánea un identificador único para que siempre puedas encontrarla más adelante
   - Has empezado oficialmente a llevar un registro del historial de tu proyecto!

   > 💡 **Mensajes de commit futuros**: En tus próximos commits, sé más descriptivo! En lugar de «actualicé algunas cosas», prueba con «Añadir formulario de contacto a la página de inicio» o «Corregir error del menú de navegación». Tu yo del futuro te lo agradecerá!

7. **Conecta tu proyecto local con GitHub**. Ahora mismo, tu proyecto solo existe en tu computadora. Conectémoslo con tu repositorio de GitHub para que puedas compartirlo con el mundo!

   Primero, ve a la página de tu repositorio de GitHub y copia la URL. Luego vuelve aquí y escribe:

   ```bash
   git remote add origin https://github.com/username/repository_name.git
   ```
   
   (Reemplaza esa URL por la URL real de tu repositorio!)

   **Esto es lo que acabamos de hacer:**
   - Creamos una conexión entre tu proyecto local y tu repositorio de GitHub
   - «Origin» es simplemente un apodo para tu repositorio de GitHub: es como añadir un contacto a tu teléfono
   - Ahora tu Git local sabe adónde enviar tu código cuando estés listo para compartirlo

   💡 **Una forma más sencilla**: Si tienes instalada la CLI de GitHub, puedes hacerlo con un solo comando:
   ```bash
   gh repo create my-repo --public --push --source=.
   ```

8. **Envía tu código a GitHub** (el gran momento!):

   ```bash
   git push -u origin main
   ```

   **🚀 Llegó el momento! Vas a subir tu código a GitHub!**
   
   **Qué está pasando:**
   - Tus commits están viajando de tu computadora a GitHub
   - La `-u` opción configura una conexión permanente para que los próximos envíos sean más sencillos
   - «main» es el nombre de tu rama principal (como la carpeta principal)
   - Después de esto, solo tendrás que escribir `git push` para las próximas subidas!

   💡 **Nota rápida**: Si tu rama se llama de otra manera (como «master»), usa ese nombre en su lugar. Puedes comprobarlo con `git branch --show-current`.

9. **Tu nuevo ritmo diario de programación** (¡aquí es donde se vuelve adictivo!!):

   A partir de ahora, cada vez que hagas cambios en tu proyecto, seguirás esta sencilla rutina de tres pasos:

   ```bash
   git add .
   git commit -m "describe what you changed"
   git push
   ```

   **Esto se convertirá en el latido de tu programación:**
   - Haz algunos cambios geniales en tu código ✨
   - Prepáralos con `git add` («Oye, Git, presta atención a estos cambios!")
   - Guárdalos con `git commit` y un mensaje descriptivo (tu yo del futuro te lo agradecerá!)
   - Compártelos con el mundo usando `git push` 🚀
   - Y vuelta a empezar; en serio, se volverá tan natural como respirar!

   Me encanta este flujo de trabajo porque es como tener varios puntos de guardado en un videojuego. ¿Hiciste un cambio que te encanta? Haz un commit! ¿Quieres probar algo arriesgado? No hay problema: siempre puedes volver a tu último commit si las cosas salen mal!

   > 💡 **Consejo**: También podrías adoptar un archivo `.gitignore` para evitar que aparezcan en GitHub archivos que no quieres incluir en el seguimiento, como ese archivo de notas que guardas en la misma carpeta, pero que no tiene cabida en un repositorio público. Puedes encontrar plantillas de archivos `.gitignore` en [plantillas de .gitignore](https://github.com/github/gitignore) o crear uno usando [gitignore.io](https://www.toptal.com/developers/gitignore).

### 🧠 **Primer check-in del repositorio: ¿qué te pareció??**

**Tómate un momento para celebrar y reflexionar:**
- ¿Qué sentiste al ver tu código en GitHub por primera vez?
- ¿Qué paso te pareció más confuso y cuál te resultó sorprendentemente fácil?
- ¿Puedes explicar con tus propias palabras la diferencia entre `git add`, `git commit`, y `git push` ?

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

> **Recuerda**: Incluso los desarrolladores con experiencia a veces olvidan los comandos exactos. Convertir este flujo de trabajo en algo automático requiere práctica; lo estás haciendo muy bien!

#### Flujos de trabajo modernos con Git

Considera adoptar estas prácticas modernas:

- **Commits convencionales**: Usa un formato estandarizado para los mensajes de commit, como `feat:`, `fix:`, `docs:`, etc. Más información en [conventionalcommits.org](https://www.conventionalcommits.org/)
- **Commits atómicos**: Haz que cada commit represente un único cambio lógico
- **Commits frecuentes**: Haz commits a menudo con mensajes descriptivos, en lugar de hacer commits grandes e infrecuentes

#### Mensajes de commit

Un buen asunto para un commit de Git completa la siguiente frase:
Si se aplica, este commit <your subject line here>

Para el asunto, usa el imperativo en presente: «cambiar», no «cambiado» ni «cambia». 
Al igual que en el asunto, en el cuerpo (opcional) usa también el imperativo en presente. El cuerpo debe explicar la motivación del cambio y contrastarla con el comportamiento anterior. Estás explicando el `why`, no el `how`.

✅ Dedica unos minutos a explorar GitHub. ¿Puedes encontrar un mensaje de commit especialmente bueno? ¿Y uno realmente breve? ¿Qué información te parece más importante y útil incluir en un mensaje de commit?

## Trabajar con otras personas (¡La parte divertida!!)

Agárrate, porque AQUÍ es donde GitHub se vuelve absolutamente mágico! 🪄 Ya dominas la gestión de tu propio código, pero ahora nos adentramos en mi parte favorita: colaborar con personas increíbles de todo el mundo.

Imagínate esto: mañana te despiertas y ves que alguien en Tokio mejoró tu código mientras dormías. Luego, alguien en Berlín corrige un error que te tenía atascado. Por la tarde, un desarrollador de São Paulo añade una función que ni siquiera se te había ocurrido. No es ciencia ficción: es un martes cualquiera en el universo de GitHub!

Lo que de verdad me entusiasma es que las habilidades de colaboración que vas a aprender son EXACTAMENTE los mismos flujos de trabajo que los equipos de Google, Microsoft y tus startups favoritas usan a diario. No solo estás aprendiendo a usar una herramienta genial: estás aprendiendo el lenguaje secreto que permite colaborar a todo el mundo del software. 

En serio, cuando sientas la emoción de que alguien fusione tu primera solicitud de incorporación de cambios, entenderás por qué a los desarrolladores les apasiona tanto el código abierto. Es como formar parte del proyecto en equipo más grande y creativo del mundo!

> Mira el video
>
> [![Video sobre los conceptos básicos de Git y GitHub](https://img.youtube.com/vi/bFCM-PC3cu8/0.jpg)](https://www.youtube.com/watch?v=bFCM-PC3cu8)

El principal motivo para subir cosas a GitHub era hacer posible la colaboración con otros desarrolladores.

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

En tu repositorio, ve a `Insights > Community` para ver cómo se compara tu proyecto con los estándares comunitarios recomendados.

¿Quieres que tu repositorio tenga un aspecto profesional y acogedor? Ve a tu repositorio y haz clic en `Insights > Community`. Esta función genial te muestra cómo se compara tu proyecto con lo que la comunidad de GitHub considera «buenas prácticas para repositorios».

> 🎯 **Haz que tu proyecto destaque**: Un repositorio bien organizado y con buena documentación es como una tienda limpia y acogedora. Demuestra que te importa tu trabajo y anima a otras personas a colaborar!

**Esto es lo que hace que un repositorio sea genial:**

| Qué añadir | Por qué es importante | Qué aporta |
|-------------|-------------------|---------------------|
| **Descripción** | La primera impresión importa! | Las personas entienden enseguida qué hace tu proyecto |
| **README** | La página principal de tu proyecto | Como un guía amable para quienes lo visitan por primera vez |
| **Directrices para contribuir** | Demuestra que aceptas ayuda | Las personas saben exactamente cómo pueden ayudarte |
| **Código de conducta** | Crea un espacio acogedor | Todas las personas se sienten bienvenidas a participar |
| **Licencia** | Claridad jurídica | Otras personas saben cómo pueden usar tu código |
| **Política de seguridad** | Demuestra que eres responsable | Demuestra prácticas profesionales |

> 💡 **Consejo profesional**: GitHub ofrece plantillas para todos estos archivos. Al crear un repositorio, marca las casillas para generarlos automáticamente.

**Funciones modernas de GitHub para explorar:**

🤖 **Automatización e integración continua/y entrega continua:**
- **GitHub Actions** para automatizar las pruebas y la implementación
- **Dependabot** para actualizar las dependencias automáticamente

💬 **Comunidad y gestión de proyectos:**
- **GitHub Discussions** para conversaciones de la comunidad más allá de los issues
- **GitHub Projects** para gestionar proyectos al estilo kanban
- **Reglas de protección de ramas** para exigir estándares de calidad del código


Todos estos recursos facilitarán la incorporación de nuevos miembros al equipo. Además, suelen ser el tipo de cosas que los nuevos colaboradores consultan antes incluso de mirar tu código, para decidir si tu proyecto es el lugar adecuado para dedicar su tiempo.

✅ Aunque preparar los archivos README lleva tiempo, quienes mantienen los proyectos suelen descuidarlos por estar ocupados. ¿Puedes encontrar un ejemplo de uno especialmente descriptivo? Nota: hay algunas [herramientas para crear buenos archivos README](https://www.makeareadme.com/) que quizá quieras probar.

### Tarea: fusionar código

La documentación para contribuir ayuda a las personas a colaborar en el proyecto. Explica qué tipos de contribuciones buscas y cómo funciona el proceso. Quienes colaboren deberán seguir una serie de pasos para poder contribuir a tu repositorio en GitHub:


1. **Crear un fork de tu repositorio** Probablemente querrás que las personas hagan un _fork_ de tu proyecto. Hacer un fork significa crear una réplica de tu repositorio en su perfil de GitHub.
1. **Clonar**. Después, clonarán el proyecto en su computadora local. 
1. **Crear una rama**. Querrás pedirles que creen una _branch_ para su trabajo. 
1. **Limitar el cambio a un área**. Pide a quienes contribuyan que se centren en una sola cosa a la vez; así habrá más probabilidades de que puedas _merge_ sus cambios. Imagina que corrigen un error, añaden una función y actualizan varias pruebas: ¿qué pasa si quieres implementar, o solo puedes implementar, 2 de los 3 cambios o 1 de los 3?

✅ Imagina una situación en la que las ramas sean especialmente importantes para escribir y publicar buen código. ¿Qué casos de uso se te ocurren?

> Recuerda: sé el cambio que quieres ver en el mundo y crea ramas también para tu propio trabajo. Todos los commits que hagas se crearán en la rama en la que estés actualmente. Usa `git status` para ver cuál es.

Veamos el flujo de trabajo de una persona colaboradora. Supongamos que ya ha _hecho un fork_ y _clonado_ el repositorio, así que ya tiene un repositorio Git listo para trabajar en su computadora local:

1. **Crear una rama**. Usa el comando `git branch` para crear una rama que contenga los cambios que quiere aportar:

   ```bash
   git branch [branch-name]
   ```

   > 💡 **Enfoque moderno**: También puedes crear la rama nueva y cambiarte a ella con un solo comando:
   ```bash
   git switch -c [branch-name]
   ```

1. **Cambiar a la rama de trabajo**. Cambia a la rama indicada y actualiza el directorio de trabajo con `git switch`:

   ```bash
   git switch [branch-name]
   ```

   > 💡 **Nota moderna**: `git switch` es el reemplazo moderno de `git checkout` para cambiar de rama. Es más claro y seguro para principiantes.

1. **Trabajar en los cambios**. En este punto, debes añadir tus cambios. No olvides indicárselos a Git con los siguientes comandos:

   ```bash
   git add .
   git commit -m "my changes"
   ```

   > ⚠️ **Calidad de los mensajes de commit**: Asegúrate de ponerle un buen nombre a tu commit, tanto por ti como por quien mantiene el repositorio al que estás ayudando. Especifica qué cambiaste!

1. **Combina tu trabajo con la rama `main` principal**. En algún momento terminarás tu trabajo y querrás combinarlo con el de la rama `main` . La rama `main` puede haber cambiado mientras tanto, así que asegúrate de actualizarla primero a la versión más reciente con los siguientes comandos:

   ```bash
   git switch main
   git pull
   ```

   En este punto, debes asegurarte de que cualquier situación de _conflicto_, en la que Git no pueda _combinar_ fácilmente los cambios ocurra en tu rama de trabajo. Para ello, ejecuta los siguientes comandos:

   ```bash
   git switch [branch_name]
   git merge main
   ```

   El comando `git merge main` incorporará todos los cambios de `main` a tu rama. Con suerte, podrás continuar sin más. Si no, VS Code te indicará dónde está teniendo problemas Git _para decidir_ y solo tendrás que modificar los archivos afectados para indicar qué contenido es el más correcto.

   💡 **Alternativa moderna**: Considera usar `git rebase` para tener un historial más limpio:
   ```bash
   git rebase main
   ```
   Esto vuelve a aplicar tus commits sobre la rama main más reciente y crea un historial lineal.

1. **Envía tu trabajo a GitHub**. Enviar tu trabajo a GitHub implica dos cosas: hacer push de tu rama a tu repositorio y luego abrir una PR (solicitud de incorporación de cambios).

   ```bash
   git push --set-upstream origin [branch-name]
   ```

   El comando anterior crea la rama en tu repositorio derivado.

### 🤝 **Evaluación de habilidades de colaboración: ¿listo para trabajar con otras personas??**

**Veamos qué tal te sientes con la colaboración:**
- ¿Te queda claro ahora cómo funcionan los forks y las solicitudes de incorporación de cambios?
- ¿Qué aspecto del trabajo con ramas te gustaría practicar más?
- ¿Qué tan cómodo te sientes contribuyendo al proyecto de otra persona?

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

> **Un impulso de confianza**: Todos los desarrolladores que admiras estuvieron nerviosos alguna vez antes de abrir su primera solicitud de incorporación de cambios. La comunidad de GitHub es increíblemente acogedora con quienes empiezan!

1. **Abre una PR**. Después, querrás abrir una PR. Para hacerlo, ve al repositorio derivado en GitHub. Verás una indicación para crear una PR nueva; haz clic en ella y llegarás a una interfaz donde puedes cambiar el título del mensaje de commit y escribir una descripción más adecuada. Quien mantiene el repositorio del que hiciste el fork verá esta PR y _crucemos los dedos_ la apreciará y _fusionará_ tu PR. ¡Ya eres colaborador, qué bien!)

   💡 **Consejo moderno**: También puedes crear PR con GitHub CLI:
   ```bash
   gh pr create --title "Your PR title" --body "Description of changes"
   ```

   🔧 **Buenas prácticas para las PR**:
   - Enlaza los issues relacionados con palabras clave como «Fixes #123» #123"
   - Añade capturas de pantalla para los cambios en la interfaz
   - Solicita la revisión de personas específicas
   - Usa PR en borrador para el trabajo en curso
   - Asegúrate de que todas las comprobaciones de CI pasen antes de solicitar una revisión

1. **Limpiar**. Se considera una buena práctica _limpiar_ después de fusionar correctamente una PR. Conviene limpiar tanto tu rama local como la rama que subiste a GitHub. Primero, vamos a eliminarla localmente con el siguiente comando: 

   ```bash
   git branch -d [branch-name]
   ```

   A continuación, ve a la página de GitHub del repositorio bifurcado y elimina la rama remota que acabas de subir.

`Pull request` parece un término un poco tonto porque, en realidad, quieres enviar tus cambios al proyecto. Pero quien mantiene el (propietario del proyecto) o el equipo principal debe considerar tus cambios antes de fusionarlos con la rama «main» del proyecto, así que, en realidad, estás solicitando que quien mantiene el proyecto decida si acepta el cambio.  

Una solicitud de incorporación de cambios es el lugar donde se comparan y debaten las diferencias introducidas en una rama mediante revisiones, comentarios, pruebas integradas y más. Una buena solicitud de incorporación de cambios sigue aproximadamente las mismas reglas que un mensaje de confirmación. Puedes añadir una referencia a una incidencia en el rastreador de incidencias cuando, por ejemplo, tu trabajo la resuelva. Para hacerlo, usa `#` seguido del número de la incidencia. Por ejemplo `#97`.

🤞¡Crucemos los dedos para que se superen todas las comprobaciones y el/los propietario(s) fusionen tus cambios con el proyecto🤞

Actualiza la rama de trabajo local en la que estás con todas las confirmaciones nuevas de la rama remota correspondiente en GitHub:

`git pull`

## Contribuir al código abierto (Tu oportunidad de marcar la diferencia!)

¿Listo para algo que te va a dejar con la boca abierta? 🤯 Hablemos de contribuir a proyectos de código abierto; ¡se me pone la piel de gallina solo de pensar en compartir esto contigo!!

Esta es tu oportunidad de formar parte de algo realmente extraordinario. Imagina mejorar las herramientas que millones de desarrolladores usan a diario o corregir un error en una aplicación que les encanta a tus amigos. No es solo un sueño: de eso se trata contribuir al código abierto.!

Esto es lo que me emociona cada vez que lo pienso: todas y cada una de las herramientas con las que has estado aprendiendo —tu editor de código, los frameworks que exploraremos e incluso el navegador en el que estás leyendo esto— empezaron con alguien como tú haciendo su primera contribución. Ese brillante desarrollador que creó tu extensión favorita para VS Code también fue principiante alguna vez y pulsó «crear solicitud de incorporación de cambios» con las manos temblorosas, igual que estás a punto de hacer tú.

Y aquí viene lo más bonito: la comunidad del código abierto es como el mayor abrazo grupal de Internet. La mayoría de los proyectos busca activamente personas nuevas y etiqueta ciertas incidencias como «good first issue» específicamente para gente como tú.! A quienes mantienen los proyectos les entusiasma de verdad ver a nuevos colaboradores, porque recuerdan sus propios primeros pasos.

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

Aquí no solo estás aprendiendo a programar: te estás preparando para formar parte de una familia global de creadores que se despiertan cada día pensando: «¿Cómo podemos mejorar un poquito el mundo digital?». ¡Te damos la bienvenida!! 🌟

Primero, busquemos un repositorio (o **repo**) en GitHub que te interese y al que quieras contribuir con algún cambio. Tendrás que copiar su contenido a tu equipo.

✅ Una buena manera de encontrar repositorios «aptos para principiantes» es [buscar la etiqueta «good-first-issue»](https://github.blog/2020-01-22-browse-good-first-issues-to-start-contributing-to-open-source/).

![Copiar un repositorio localmente](../../../../translated_images/es/clone_repo.5085c48d666ead57.webp)

Hay varias maneras de copiar código. Una es «clonar» el contenido del repositorio mediante HTTPS, SSH o la CLI de GitHub (interfaz de línea de comandos). 

Abre la terminal y clona el repositorio así:
```bash
# Using HTTPS
git clone https://github.com/ProjectURL

# Using SSH (requires SSH key setup)
git clone git@github.com:username/repository.git

# Using GitHub CLI
gh repo clone username/repository
```

Para trabajar en el proyecto, cambia a la carpeta correcta:
`cd ProjectURL`

También puedes abrir el proyecto completo con:
- **[GitHub Codespaces](https://github.com/features/codespaces)** - Entorno de desarrollo en la nube de GitHub, con VS Code en el navegador
- **[GitHub Desktop](https://desktop.github.com/)** - Aplicación con interfaz gráfica para las operaciones de Git  
- **[GitHub.dev](https://github.dev)** - Pulsa la tecla `.` en cualquier repositorio de GitHub para abrir VS Code en el navegador
- **VS Code** con la extensión GitHub Pull Requests

Por último, puedes descargar el código en una carpeta comprimida. 

### Algunos datos más interesantes sobre GitHub

Puedes marcar con una estrella, seguir/o «bifurcar» cualquier repositorio público de GitHub. Puedes encontrar los repositorios que marcaste con una estrella en el menú desplegable de la esquina superior derecha. Es como guardar un marcador, pero para código. 

Los proyectos tienen un rastreador de incidencias, normalmente en la pestaña «Issues» de GitHub, salvo que se indique lo contrario, donde la gente debate temas relacionados con el proyecto. La pestaña «Pull Requests» es donde se debaten y revisan los cambios en curso.

Los proyectos también pueden tener debates en foros, listas de correo o canales de chat como Slack, Discord o IRC.

🔧 **Funciones modernas de GitHub**:
- **GitHub Discussions** - Foro integrado para conversaciones de la comunidad
- **GitHub Sponsors** - Apoya económicamente a quienes mantienen proyectos  
- **Pestaña Security** - Informes de vulnerabilidades y avisos de seguridad
- **Pestaña Actions** - Consulta los flujos de trabajo automatizados y la integración continua/y la entrega continua
- **Pestaña Insights** - Estadísticas sobre colaboradores, confirmaciones y el estado del proyecto
- **Pestaña Projects** - Herramientas de gestión de proyectos integradas en GitHub

✅ Explora tu nuevo repositorio de GitHub y prueba algunas cosas, como editar la configuración, añadir información al repositorio o crear un proyecto (como un tablero Kanban), y configurar GitHub Actions para automatizar tareas. Hay muchísimo que puedes hacer!

---

## 🚀 Desafío 

Muy bien, es hora de poner a prueba tus flamantes superpoderes de GitHub! 🚀 Aquí tienes un desafío que hará que todo encaje de la manera más satisfactoria:

Busca a un amigo (o a ese familiar que siempre pregunta qué haces con todo ese «asunto de las computadoras») y embárcate con esa persona en una aventura de programación colaborativa! Aquí es donde ocurre la verdadera magia: creen un proyecto, deja que lo bifurque, creen algunas ramas y fusionen cambios como los profesionales en los que se están convirtiendo.

No te voy a mentir: probablemente se reirán en algún momento (sobre todo cuando ambos intenten cambiar la misma línea), quizá se rasquen la cabeza confundidos, pero seguro que tendrán esos increíbles momentos de «¡ajá!!» que hacen que todo el aprendizaje valga la pena. Además, compartir esa primera fusión exitosa con otra persona tiene algo especial: es como una pequeña celebración de todo lo que has avanzado!

¿Todavía no tienes un compañero de programación? No te preocupes! La comunidad de GitHub está llena de gente increíblemente acogedora que recuerda lo que era empezar. Busca repositorios con etiquetas «good first issue»: básicamente te están diciendo «¡Oye, principiante, ven a aprender con nosotros!!». ¿No es genial?

## Cuestionario posterior a la lección
[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/4)

## Repasa y sigue aprendiendo

¡Uf!! 🎉 ¡Mírate! Acabas de dominar los conceptos básicos de GitHub como todo un campeón! Si ahora sientes que tienes la cabeza un poco llena, es completamente normal y, la verdad, es buena señal. Acabas de aprender a usar herramientas con las que tardé semanas en sentirme a gusto cuando empecé.

Git y GitHub son increíblemente potentes (de verdad, muy potentes), y todos los desarrolladores que conozco —incluso quienes ahora parecen magos— tuvieron que practicar y tropezar un poco antes de que todo les hiciera clic. Haber llegado al final de esta lección significa que ya estás en camino de dominar algunas de las herramientas más importantes del conjunto de herramientas de un desarrollador.

Aquí tienes recursos realmente fantásticos para practicar y volverte aún mejor:

- [Guía para contribuir al software de código abierto](https://opensource.guide/how-to-contribute/#how-to-submit-a-contribution) – Tu hoja de ruta para marcar la diferencia
- [Hoja de referencia de Git](https://training.github.com/downloads/github-git-cheat-sheet/) – Tenla a mano para consultarla rápidamente!

Y recuerda: practicar te permite progresar, no alcanzar la perfección! Cuanto más uses Git y GitHub, más natural te resultará. GitHub ha creado cursos interactivos estupendos que te permiten practicar en un entorno seguro:

- [Introducción a GitHub](https://github.com/skills/introduction-to-github)
- [Comunícate con Markdown](https://github.com/skills/communicate-using-markdown)  
- [GitHub Pages](https://github.com/skills/github-pages)
- [Administrar conflictos de fusión](https://github.com/skills/resolve-merge-conflicts)

**¿Te sientes con ganas de aventura? Echa un vistazo a estas herramientas modernas:**
- [Documentación de GitHub CLI](https://cli.github.com/manual/) – Para cuando quieras sentirte como un mago de la línea de comandos
- [Documentación de GitHub Codespaces](https://docs.github.com/en/codespaces) – Programa en la nube!
- [Documentación de GitHub Actions](https://docs.github.com/en/actions) – Automatiza todo lo que puedas
- [Buenas prácticas de Git](https://www.atlassian.com/git/tutorials/comparing-workflows) – Mejora tu flujo de trabajo 

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea un proyecto colaborativo de desarrollo web que muestre el flujo de trabajo completo de GitHub que aprendiste en esta lección. Este desafío te ayudará a practicar la creación de repositorios, las funciones de colaboración y los flujos de trabajo modernos de Git en una situación real.

**Instrucción:** Crea un nuevo repositorio público de GitHub para un proyecto sencillo de «Recursos de desarrollo web». El repositorio debe incluir un archivo README.md bien estructurado que enumere herramientas y recursos útiles para el desarrollo web, organizados por categorías (HTML, CSS, JavaScript, etc.). Configura el repositorio según los estándares adecuados para la comunidad, incluyendo una licencia, pautas para contribuir y un código de conducta. Crea al menos dos ramas de funcionalidades: una para añadir recursos de CSS y otra para recursos de JavaScript. Haz confirmaciones en cada rama con mensajes descriptivos y, después, crea solicitudes de incorporación de cambios para fusionarlas de nuevo con main. Habilita funciones de GitHub como Issues y Discussions, y configura un flujo de trabajo básico de GitHub Actions para realizar comprobaciones automatizadas.

## Tarea 

Tu misión, si decides aceptarla: completa el curso [Introducción a GitHub](https://github.com/skills/introduction-to-github) de GitHub Skills. Este curso interactivo te permitirá practicar todo lo que has aprendido en un entorno seguro y guiado. Además, al terminar recibirás una insignia genial! 🏅

**¿Te sientes listo para más desafíos?**
- Configura la autenticación SSH para tu cuenta de GitHub (¡se acabaron las contraseñas!!)
- Prueba a usar GitHub CLI para tus operaciones diarias con Git
- Crea un repositorio con un flujo de trabajo de GitHub Actions
- Explora GitHub Codespaces abriendo este mismo repositorio en un editor en la nube

---

## 🚀 Tu cronograma para dominar GitHub

### ⚡ **Qué puedes hacer en los próximos 5 minutos**
- [ ] Marca con una estrella este repositorio y otros 3 proyectos que te interesen
- [ ] Configura la autenticación en dos pasos para tu cuenta de GitHub
- [ ] Crea un README sencillo para tu primer repositorio
- [ ] Sigue a 5 desarrolladores cuyo trabajo te inspire

### 🎯 **Qué puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y reflexiona sobre tu experiencia con GitHub
- [ ] Configura claves SSH para autenticarte en GitHub sin contraseña
- [ ] Crea tu primera confirmación significativa con un excelente mensaje
- [ ] Explora la pestaña «Explore» de GitHub para descubrir proyectos populares
- [ ] Practica cómo bifurcar un repositorio y hacer un pequeño cambio

### 📅 **Tu aventura de una semana con GitHub**
- [ ] Completa los cursos de GitHub Skills (Introducción a GitHub, Markdown)
- [ ] Envía tu primera solicitud de incorporación de cambios a un proyecto de código abierto
- [ ] Configura un sitio de GitHub Pages para mostrar tu trabajo
- [ ] Únete a GitHub Discussions en proyectos que te interesen
- [ ] Crea un repositorio que cumpla los estándares de la comunidad (README, licencia, etc.)
- [ ] Prueba GitHub Codespaces para desarrollar en la nube

### 🌟 **Tu transformación de un mes**
- [ ] Contribuye a 3 proyectos diferentes de código abierto
- [ ] Guía a alguien que acaba de empezar a usar GitHub (devuelve el favor!)
- [ ] Configura flujos de trabajo automatizados con GitHub Actions
- [ ] Crea un portafolio que muestre tus contribuciones en GitHub
- [ ] Participa en Hacktoberfest o en eventos comunitarios similares
- [ ] Conviértete en responsable de tu propio proyecto al que contribuyan otras personas

### 🎓 **Evaluación final de tu dominio de GitHub**

**Celebra todo lo que has avanzado:**
- ¿Qué es lo que más te gusta de usar GitHub?
- ¿Qué función de colaboración te entusiasma más?
- ¿Qué tan seguro te sientes ahora para contribuir al código abierto?
- ¿A qué proyecto te gustaría contribuir primero?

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

> 🌍 **¡Te damos la bienvenida a la comunidad global de desarrolladores!!** Ahora tienes las herramientas para colaborar con millones de desarrolladores de todo el mundo. Puede que tu primera contribución parezca pequeña, pero recuerda: todo gran proyecto de código abierto empezó cuando alguien hizo su primera confirmación. La pregunta no es si vas a marcar la diferencia, sino qué proyecto increíble se beneficiará primero de tu perspectiva única! 🚀

Recuerda: todos los expertos fueron principiantes alguna vez. ¡Tú puedes!! 💪

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->