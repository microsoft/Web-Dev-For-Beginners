# Introducción a GitHub

¡Hola, futuro desarrollador! 👋 ¿Listo para unirte a millones de programadores de todo el mundo? Me hace muchísima ilusión presentarte GitHub: piensa en ello como la red social para programadores, solo que, en lugar de compartir fotos de lo que comimos, ¡compartimos código y creamos cosas increíbles juntos!

Esto es lo que realmente me deja boquiabierto: todas las aplicaciones de tu teléfono, todos los sitios web que visitas y la mayoría de las herramientas que aprenderás a usar fueron creados por equipos de desarrolladores que colaboran en plataformas como GitHub. ¿Esa aplicación de música que tanto te gusta? Alguien como tú contribuyó a ella. ¿Ese juego que no puedes dejar de jugar? Sí, probablemente se creó gracias a la colaboración en GitHub. ¡Y ahora TÚ vas a aprender a formar parte de esa increíble comunidad!

Sé que al principio puede parecer mucho; vaya, recuerdo que me quedé mirando mi primera página de GitHub y pensando: «¿Qué significa todo esto?». Pero aquí está la cosa: todos y cada uno de los desarrolladores empezaron justo donde estás ahora. Al terminar esta lección, tendrás tu propio repositorio de GitHub (piensa en él como una muestra personal de tus proyectos en la nube) y sabrás cómo guardar tu trabajo, compartirlo con otros e incluso contribuir a proyectos que usan millones de personas. 

Haremos este recorrido juntos, paso a paso. Sin prisas, sin presión: solo tú, yo y unas herramientas realmente geniales que están a punto de convertirse en tus nuevas mejores amigas.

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

Antes de sumergirnos en lo más emocionante, ¡preparemos tu computadora para la magia de GitHub! Piensa en esto como organizar tus materiales de arte antes de crear una obra maestra: tener las herramientas adecuadas a mano hace que todo sea mucho más sencillo y divertido.

Te guiaré personalmente por cada paso de la configuración y te prometo que no es ni de lejos tan intimidante como puede parecer a primera vista. Si algo no te queda claro enseguida, ¡es completamente normal! Recuerdo que cuando configuré mi primer entorno de desarrollo sentía que intentaba leer antiguos jeroglíficos. Todos y cada uno de los desarrolladores han estado justo donde estás ahora, preguntándose si lo están haciendo bien. Alerta de spoiler: si estás aquí aprendiendo, ¡ya lo estás haciendo bien! 🌟

En esta lección, veremos:

- hacer un seguimiento del trabajo que haces en tu computadora
- trabajar en proyectos con otras personas
- cómo contribuir al software de código abierto

### Requisitos previos

¡Preparemos tu computadora para la magia de GitHub! No te preocupes: solo tienes que hacer esta configuración una vez y después tendrás todo listo para el resto de tu recorrido en el mundo de la programación.

Muy bien, ¡empecemos por los cimientos! Primero, tenemos que comprobar si Git ya está instalado en tu computadora. Git es básicamente como tener un asistente superinteligente que recuerda todos y cada uno de los cambios que haces en tu código; mucho mejor que pulsar Ctrl+S frenéticamente cada dos segundos (¡a todos nos ha pasado!).

Veamos si Git ya está instalado escribiendo este comando mágico en la terminal:
`git --version`

Si aún no tienes Git, ¡no te preocupes! Solo tienes que ir a [descargar Git](https://git-scm.com/downloads) y obtenerlo. Una vez instalado, tenemos que presentarte a Git como es debido:

> 💡 **Configuración inicial**: Estos comandos le indican a Git quién eres. Esta información se adjuntará a cada confirmación que hagas, así que elige un nombre y un correo electrónico que te sientas cómodo compartiendo públicamente.

```bash
git config --global user.name "your-name"
git config --global user.email "your-email"
```

Para comprobar si Git ya está configurado, puedes escribir:
```bash
git config --list
```

También necesitarás una cuenta de GitHub, un editor de código (como Visual Studio Code) y abrir la terminal (o el símbolo del sistema).

Ve a [github.com](https://github.com/) y crea una cuenta si aún no tienes una, o inicia sesión y completa tu perfil. 

💡 **Consejo actual**: Considera configurar [claves SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) o usar [GitHub CLI](https://cli.github.com/) para facilitar la autenticación sin contraseñas. 

✅ GitHub no es el único repositorio de código del mundo; hay otros, pero GitHub es el más conocido

### Preparación

Necesitarás una carpeta con un proyecto de código en tu computadora local (portátil o de escritorio) y un repositorio público en GitHub, que servirá como ejemplo para aprender a contribuir a los proyectos de otras personas.  

### Mantén tu código seguro

Hablemos un momento de seguridad, pero no te preocupes, ¡no vamos a abrumarte con cosas que den miedo! Piensa en estas prácticas de seguridad como cerrar con llave tu auto o tu casa. Son hábitos sencillos que se vuelven automáticos y protegen todo el trabajo que has hecho.

Desde el principio te mostraremos las formas modernas y seguras de trabajar con GitHub. Así desarrollarás buenos hábitos que te serán útiles durante toda tu carrera como programador.

Al trabajar con GitHub, es importante seguir las prácticas recomendadas de seguridad:

| Área de seguridad | Práctica recomendada | Por qué es importante |
|---------------|---------------|----------------|
| **Autenticación** | Usa claves SSH o tokens de acceso personal | Las contraseñas son menos seguras y se están dejando de usar |
| **Autenticación de dos factores** | Activa la autenticación de dos factores en tu cuenta de GitHub | Añade una capa adicional de protección a la cuenta |
| **Seguridad del repositorio** | Nunca confirmes información confidencial | Las claves de API y las contraseñas nunca deben estar en repositorios públicos |
| **Administración de dependencias** | Activa Dependabot para recibir actualizaciones | Mantiene tus dependencias seguras y actualizadas |

> ⚠️ **Recordatorio de seguridad fundamental**: Nunca confirmes claves de API, contraseñas ni otra información confidencial en ningún repositorio. Usa variables de entorno y archivos `.gitignore` para proteger los datos confidenciales.

**Configuración de autenticación moderna:**

```bash
# Generate SSH key (modern ed25519 algorithm)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Set up Git to use SSH
git remote set-url origin git@github.com:username/repository.git
```

> 💡 **Consejo profesional**: Las claves SSH eliminan la necesidad de introducir contraseñas repetidamente y son más seguras que los métodos de autenticación tradicionales.

---

## Administra tu código como un profesional

¡Muy bien, AQUÍ es donde las cosas se ponen realmente emocionantes! 🎉 Vamos a aprender a hacer un seguimiento de tu código y administrarlo como lo hacen los profesionales y, sinceramente, es una de mis cosas favoritas para enseñar porque cambia las reglas del juego.

Imagínate esto: estás escribiendo una historia increíble y quieres llevar un registro de cada borrador, cada edición brillante y cada momento de «espera, ¡esa idea es genial!» por el camino. ¡Eso es exactamente lo que Git hace con tu código! Es como tener el cuaderno de viajes en el tiempo más increíble, que lo recuerda TODO: cada pulsación de tecla, cada cambio, cada momento de «ups, esto lo ha estropeado todo» que puedes deshacer al instante.

Te seré sincero: al principio puede parecer abrumador. Cuando empecé, pensé: «¿Por qué no puedo guardar mis archivos como siempre?». Pero créeme: cuando entiendas Git (¡y lo entenderás!), tendrás uno de esos momentos de revelación en los que pensarás: «¿Cómo pude programar SIN esto?». ¡Es como descubrir que puedes volar después de pasarte toda la vida caminando a todas partes!

Supongamos que tienes una carpeta local con un proyecto de código y quieres empezar a hacer un seguimiento de tu progreso usando git, el sistema de control de versiones. Hay quien compara el uso de git con escribirle una carta de amor a tu yo del futuro. Al leer tus mensajes de confirmación días, semanas o meses después, podrás recordar por qué tomaste una decisión o «revertir» un cambio, siempre y cuando escribas buenos «mensajes de confirmación».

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

### Tarea: ¡Crea tu primer repositorio!

> 🎯 **Tu misión (¡y me hace muchísima ilusión por ti!)**: ¡Vamos a crear juntos tu primer repositorio de GitHub! Cuando terminemos, tendrás tu propio rinconcito en internet donde estará tu código y habrás hecho tu primera «confirmación» (así llaman los desarrolladores a guardar tu trabajo de una forma muy inteligente). 
>
> Sinceramente, es un momento muy especial: ¡estás a punto de unirte oficialmente a la comunidad mundial de desarrolladores! Todavía recuerdo la emoción de crear mi primer repositorio y pensar: «¡Vaya, de verdad lo estoy haciendo!».

Recorramos esta aventura juntos, paso a paso. Tómate tu tiempo con cada parte: no hay ningún premio por apresurarse y te prometo que cada paso tendrá sentido. Recuerda que todas las estrellas de la programación que admiras estuvieron alguna vez justo donde estás ahora, a punto de crear su primer repositorio. ¿No es genial?

> Mira el video
> 
> [![Video sobre los conceptos básicos de Git y GitHub](https://img.youtube.com/vi/9R31OUPpxU4/0.jpg)](https://www.youtube.com/watch?v=9R31OUPpxU4)

**Hagámoslo juntos:**

1. **Crea tu repositorio en GitHub**. Ve a GitHub.com y busca el botón verde brillante **New** (o el signo **+** en la esquina superior derecha). Haz clic y selecciona **New repository**.

   Esto es lo que tienes que hacer:
   1. Ponle un nombre a tu repositorio: ¡elige algo que tenga significado para ti!
   1. Añade una descripción si quieres (esto ayuda a los demás a entender de qué trata tu proyecto)
   1. Decide si quieres que sea público (cualquiera puede verlo) o privado (solo tú)
   1. Te recomiendo marcar la casilla para añadir un archivo README: es como la portada de tu proyecto
   1. Haz clic en **Create repository** y celebra: ¡acabas de crear tu primer repositorio! 🎉

2. **Ve a la carpeta de tu proyecto**. Ahora abramos la terminal (¡no te preocupes, no es tan aterradora como parece!). Tenemos que indicarle a tu computadora dónde están los archivos de tu proyecto. Escribe este comando:

   ```bash
   cd [name of your folder]
   ```

   **Lo que estamos haciendo aquí:**
   - Básicamente, le estamos diciendo a la computadora: «Oye, llévame a la carpeta de mi proyecto»
   - Es como abrir una carpeta específica en tu escritorio, pero lo hacemos con comandos de texto
   - Sustituye `[name of your folder]` por el nombre real de la carpeta de tu proyecto

3. **Convierte tu carpeta en un repositorio de Git**. ¡Aquí es donde ocurre la magia! Escribe:

   ```bash
   git init
   ```

   **Esto es lo que acaba de pasar (¡qué genial!):**
   - Git acaba de crear una carpeta oculta `.git` en tu proyecto: ¡no la verás, pero está ahí!
   - Tu carpeta normal ahora es un «repositorio» que puede registrar cada cambio que hagas
   - Piensa en ello como si le dieras superpoderes a tu carpeta para que lo recuerde todo

4. **Comprueba qué está pasando**. Veamos qué piensa Git de tu proyecto ahora mismo:

   ```bash
   git status
   ```

   **Entender lo que te dice Git:**
   
   Puede que veas algo parecido a esto:

   ```output
   Changes not staged for commit:
   (use "git add <file>..." to update what will be committed)
   (use "git restore <file>..." to discard changes in working directory)

        modified:   file.txt
        modified:   file2.txt
   ```

   **¡Que no cunda el pánico! Esto es lo que significa:**
   - Los archivos en **rojo** son archivos que tienen cambios, pero que aún no están listos para guardarse
   - Los archivos en **verde** (cuando los veas) están listos para guardarse
   - Git te ayuda indicándote exactamente qué puedes hacer a continuación

   > 💡 **Consejo profesional**: El comando `git status` es tu mejor aliado. Úsalo siempre que tengas dudas sobre lo que está pasando. Es como preguntarle a Git: «Oye, ¿cuál es la situación ahora mismo?».

5. **Prepara tus archivos para guardarlos** (esto se llama «preparación»):

   ```bash
   git add .
   ```

   **Lo que acabamos de hacer:**
   - Le dijimos a Git: «Oye, quiero incluir TODOS mis archivos en el próximo guardado»
   - `.` es como decir «todo lo que hay en esta carpeta»
   - Ahora tus archivos están «preparados» y listos para el siguiente paso

   **¿Quieres elegir con más precisión?** Puedes añadir solo archivos específicos:

   ```bash
   git add [file or folder name]
   ```

   **¿Por qué querrías hacer esto?**
   - A veces quieres guardar juntos los cambios relacionados
   - Te ayuda a organizar tu trabajo en partes lógicas
   - Facilita entender qué cambió y cuándo

   **¿Has cambiado de opinión?** ¡No te preocupes! Puedes quitar archivos de la preparación así:

   ```bash
   # Unstage everything
   git reset
   
   # Unstage just one file
   git reset [file name]
   ```

   No te preocupes: esto no elimina tu trabajo, solo quita los archivos de la pila de «listos para guardar».

6. **Guarda tu trabajo de forma permanente** (¡haz tu primera confirmación!):

   ```bash
   git commit -m "first commit"
   ```

   **🎉 ¡Felicidades! ¡Acabas de hacer tu primera confirmación!**
   
   **Esto es lo que acaba de pasar:**
   - Git tomó una «instantánea» de todos tus archivos preparados en este preciso momento
   - El mensaje de confirmación «first commit» explica de qué trata este punto de guardado
   - Git asignó un ID único a esta instantánea para que siempre puedas encontrarla más adelante
   - ¡Has empezado oficialmente a llevar un registro del historial de tu proyecto!

   > 💡 **Mensajes de confirmación futuros**: Para tus próximas confirmaciones, sé más descriptivo. En lugar de «actualicé cosas», prueba con «Añadir formulario de contacto a la página de inicio» o «Corregir error en el menú de navegación». ¡Tu yo del futuro te lo agradecerá!

7. **Conecta tu proyecto local a GitHub**. Ahora mismo, tu proyecto solo existe en tu computadora. ¡Conectémoslo a tu repositorio de GitHub para que puedas compartirlo con el mundo!

Primero, ve a la página de tu repositorio de GitHub y copia la URL. Luego vuelve aquí y escribe:

   ```bash
   git remote add origin https://github.com/username/repository_name.git
   ```
   
   (¡Sustituye esa URL por la URL real de tu repositorio!)

   **Lo que acabamos de hacer:**
   - Creamos una conexión entre tu proyecto local y tu repositorio de GitHub
   - "Origin" es solo un apodo para tu repositorio de GitHub: es como añadir un contacto a tu teléfono
   - Ahora tu Git local sabe adónde enviar tu código cuando estés listo para compartirlo

   💡 **Una forma más fácil**: Si tienes GitHub CLI instalado, puedes hacerlo con un solo comando:
   ```bash
   gh repo create my-repo --public --push --source=.
   ```

8. **Envía tu código a GitHub** (¡el gran momento!):

   ```bash
   git push -u origin main
   ```

   **🚀 ¡Este es el momento! ¡Estás subiendo tu código a GitHub!**
   
   **Qué está pasando:**
   - Tus confirmaciones viajan desde tu computadora hasta GitHub
   - La marca `-u` configura una conexión permanente para que los futuros envíos sean más fáciles
   - "main" es el nombre de tu rama principal (como la carpeta principal)
   - ¡Después de esto, solo tendrás que escribir `git push` para las futuras cargas!

   💡 **Nota rápida**: Si tu rama se llama de otra forma (como "master"), usa ese nombre en su lugar. Puedes comprobarlo con `git branch --show-current`.

9. **Tu nuevo ritmo diario de programación** (¡aquí es donde se vuelve adictivo!):

   A partir de ahora, cada vez que hagas cambios en tu proyecto, tendrás esta sencilla rutina de tres pasos:

   ```bash
   git add .
   git commit -m "describe what you changed"
   git push
   ```

   **Esto se convertirá en el latido de tu programación:**
   - Haz algunos cambios increíbles en tu código ✨
   - Ponlos en preparación con `git add` ("¡Oye, Git, presta atención a estos cambios!")
   - Guárdalos con `git commit` y un mensaje descriptivo (¡tu yo del futuro te lo agradecerá!)
   - Compártelos con el mundo usando `git push` 🚀
   - Y vuelve a empezar; ¡en serio, esto se vuelve tan natural como respirar!

   Me encanta este flujo de trabajo porque es como tener varios puntos de guardado en un videojuego. ¿Hiciste un cambio que te encanta? ¡Confírmalo! ¿Quieres probar algo arriesgado? No hay problema: siempre puedes volver a tu última confirmación si las cosas salen mal.

   > 💡 **Consejo**: También te convendría adoptar un archivo `.gitignore` para evitar que aparezcan en GitHub archivos que no quieres rastrear; por ejemplo, ese archivo de notas que guardas en la misma carpeta, pero que no tiene cabida en un repositorio público. Puedes encontrar plantillas de archivos `.gitignore` en [plantillas de .gitignore](https://github.com/github/gitignore) o crear uno con [gitignore.io](https://www.toptal.com/developers/gitignore).

### 🧠 **Primera confirmación en un repositorio: ¿Qué te pareció?**

**Tómate un momento para celebrar y reflexionar:**
- ¿Qué sentiste al ver tu código aparecer en GitHub por primera vez?
- ¿Qué paso te pareció más confuso y cuál te resultó sorprendentemente fácil?
- ¿Puedes explicar con tus propias palabras la diferencia entre `git add`, `git commit` y `git push`?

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

> **Recuerda**: Incluso los desarrolladores con experiencia a veces olvidan los comandos exactos. Hace falta practicar para que este flujo de trabajo se vuelva automático; ¡lo estás haciendo muy bien!

#### Flujos de trabajo modernos con Git

Considera adoptar estas prácticas modernas:

- **Commits convencionales**: Usa un formato estandarizado para los mensajes de confirmación, como `feat:`, `fix:`, `docs:`, etc. Obtén más información en [conventionalcommits.org](https://www.conventionalcommits.org/)
- **Commits atómicos**: Haz que cada confirmación represente un único cambio lógico
- **Commits frecuentes**: Confirma los cambios a menudo con mensajes descriptivos en lugar de hacer confirmaciones grandes y poco frecuentes

#### Mensajes de confirmación

Una excelente línea de asunto para un commit de Git completa la siguiente oración:
Si se aplica, este commit <tu línea de asunto aquí>

Para el asunto, usa el imperativo en presente: "cambiar", no "cambiado" ni "cambia". 
Al igual que en el asunto, en el cuerpo (opcional) usa también el imperativo en presente. El cuerpo debe incluir el motivo del cambio y contrastarlo con el comportamiento anterior. Estás explicando el `why`, no el `how`.

✅ Dedica unos minutos a explorar GitHub. ¿Puedes encontrar un mensaje de confirmación realmente bueno? ¿Y uno realmente breve? ¿Qué información te parece más importante y útil para incluir en un mensaje de confirmación?

## Trabajar con otras personas (¡la parte divertida!)

¡Agárrate, porque AQUÍ es donde GitHub se vuelve absolutamente mágico! 🪄 Ya dominas la gestión de tu propio código, pero ahora vamos a adentrarnos en mi parte favorita: colaborar con gente increíble de todo el mundo.

Imagínate esto: mañana te despiertas y ves que alguien en Tokio mejoró tu código mientras dormías. Luego, alguien en Berlín corrige un error con el que llevabas tiempo atascado. Por la tarde, un desarrollador de São Paulo añade una función que ni siquiera se te había ocurrido. Eso no es ciencia ficción: ¡es un martes cualquiera en el universo de GitHub!

Lo que más me entusiasma es que las habilidades de colaboración que estás a punto de aprender son EXACTAMENTE los mismos flujos de trabajo que los equipos de Google, Microsoft y tus startups favoritas usan todos los días. No solo estás aprendiendo a usar una herramienta genial: estás aprendiendo el lenguaje secreto que permite que todo el mundo del software trabaje en conjunto. 

En serio, cuando sientas la emoción de que alguien integre tu primera solicitud de incorporación de cambios, entenderás por qué a los desarrolladores les apasiona tanto el código abierto. ¡Es como formar parte del proyecto colaborativo más grande y creativo del mundo!

> Mira el video
>
> [![Video sobre los conceptos básicos de Git y GitHub](https://img.youtube.com/vi/bFCM-PC3cu8/0.jpg)](https://www.youtube.com/watch?v=bFCM-PC3cu8)

El principal motivo para poner cosas en GitHub era hacer posible la colaboración con otros desarrolladores.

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

En tu repositorio, ve a `Insights > Community` para ver cómo se compara tu proyecto con los estándares recomendados por la comunidad.

¿Quieres que tu repositorio tenga un aspecto profesional y acogedor? Ve a tu repositorio y haz clic en `Insights > Community`. Esta interesante función te muestra cómo se compara tu proyecto con lo que la comunidad de GitHub considera «buenas prácticas para repositorios».

> 🎯 **Haz que tu proyecto destaque**: Un repositorio bien organizado y con buena documentación es como tener un escaparate limpio y acogedor. Les dice a los demás que te importa tu trabajo y hace que quieran contribuir.

**Esto es lo que hace que un repositorio sea excelente:**

| Qué añadir | Por qué es importante | Qué aporta |
|-------------|-------------------|---------------------|
| **Descripción** | ¡La primera impresión importa! | La gente sabe al instante qué hace tu proyecto |
| **README** | La página principal de tu proyecto | Como una guía amable para quienes lo visitan por primera vez |
| **Pautas para contribuir** | Muestra que aceptas ayuda | La gente sabe exactamente cómo puede ayudarte |
| **Código de conducta** | Crea un entorno cordial | Todo el mundo se siente bienvenido a participar |
| **Licencia** | Claridad legal | Los demás saben cómo pueden usar tu código |
| **Política de seguridad** | Muestra que eres responsable | Demuestra prácticas profesionales |

> 💡 **Consejo profesional**: GitHub proporciona plantillas para todos estos archivos. Al crear un repositorio nuevo, marca las casillas para generar estos archivos automáticamente.

**Funciones modernas de GitHub que puedes explorar:**

🤖 **Automatización y CI/CD:**
- **GitHub Actions** para pruebas y despliegues automatizados
- **Dependabot** para actualizar dependencias automáticamente

💬 **Comunidad y gestión de proyectos:**
- **GitHub Discussions** para conversar con la comunidad más allá de las incidencias
- **GitHub Projects** para gestionar proyectos con tableros Kanban
- **Reglas de protección de ramas** para aplicar estándares de calidad del código


Todos estos recursos facilitarán la incorporación de nuevos miembros al equipo. Y ese suele ser el tipo de cosas que los nuevos colaboradores revisan antes incluso de mirar tu código, para saber si tu proyecto es el lugar adecuado para dedicar su tiempo.

✅ Aunque preparar los archivos README lleva tiempo, quienes mantienen proyectos suelen descuidarlos por estar ocupados. ¿Puedes encontrar un ejemplo de uno especialmente descriptivo? Nota: hay algunas [herramientas que ayudan a crear buenos archivos README](https://www.makeareadme.com/) que quizá quieras probar.

### Tarea: Integrar código

La documentación para contribuir ayuda a la gente a colaborar con el proyecto. Explica qué tipos de contribuciones buscas y cómo funciona el proceso. Los colaboradores deberán seguir una serie de pasos para poder contribuir a tu repositorio en GitHub:


1. **Crear una bifurcación de tu repositorio** Probablemente quieras que la gente haga una _bifurcación_ de tu proyecto. Bifurcar significa crear una réplica de tu repositorio en su perfil de GitHub.
1. **Clonar**. A partir de ahí, clonarán el proyecto en su máquina local. 
1. **Crear una rama**. Deberás pedirles que creen una _rama_ para su trabajo. 
1. **Centrar su cambio en un área**. Pide a los colaboradores que concentren sus contribuciones en una sola cosa a la vez; así aumentan las probabilidades de que puedas _integrar_ su trabajo. Imagina que corrigen un error, añaden una función nueva y actualizan varias pruebas: ¿qué pasa si quieres implementar, o solo puedes implementar, 2 de los 3 cambios o 1 de los 3?

✅ Imagina una situación en la que las ramas sean especialmente importantes para escribir y publicar código de calidad. ¿Qué casos de uso se te ocurren?

> Nota: sé el cambio que quieres ver en el mundo y crea ramas también para tu propio trabajo. Todas las confirmaciones que hagas se harán en la rama en la que estés actualmente «posicionado». Usa `git status` para ver cuál es.

Repasemos el flujo de trabajo de un colaborador. Supongamos que ya ha hecho una _bifurcación_ y ha _clonado_ el repositorio, así que tiene un repositorio Git listo para trabajar en su máquina local:

1. **Crea una rama**. Usa el comando `git branch` para crear una rama que contenga los cambios que quiere aportar:

   ```bash
   git branch [branch-name]
   ```

   > 💡 **Enfoque moderno**: También puedes crear la rama nueva y cambiarte a ella con un solo comando:
   ```bash
   git switch -c [branch-name]
   ```

1. **Cámbiate a la rama de trabajo**. Cambia a la rama especificada y actualiza el directorio de trabajo con `git switch`:

   ```bash
   git switch [branch-name]
   ```

   > 💡 **Nota moderna**: `git switch` es el reemplazo moderno de `git checkout` para cambiar de rama. Es más claro y seguro para principiantes.

1. **Trabaja**. En este momento, debes añadir tus cambios. No olvides informárselo a Git con los siguientes comandos:

   ```bash
   git add .
   git commit -m "my changes"
   ```

   > ⚠️ **Calidad del mensaje de confirmación**: Asegúrate de ponerle un buen nombre a tu confirmación, tanto por ti como por quien mantiene el repositorio al que estás ayudando. ¡Especifica qué cambiaste!

1. **Combina tu trabajo con la rama `main`**. En algún momento terminarás de trabajar y querrás combinar tu trabajo con el de la rama `main`. Es posible que la rama `main` haya cambiado mientras tanto, así que asegúrate de actualizarla primero a la versión más reciente con los siguientes comandos:

   ```bash
   git switch main
   git pull
   ```

   En este momento, debes asegurarte de que cualquier _conflicto_ —situaciones en las que Git no puede _combinar_ los cambios fácilmente— se produzca en tu rama de trabajo. Por lo tanto, ejecuta los siguientes comandos:

   ```bash
   git switch [branch_name]
   git merge main
   ```

   El comando `git merge main` incorporará a tu rama todos los cambios de `main`. Con suerte, podrás continuar sin problemas. Si no, VS Code te indicará dónde está _confundido_ Git y solo tendrás que modificar los archivos afectados para indicar qué contenido es el más correcto.

   💡 **Alternativa moderna**: Considera usar `git rebase` para mantener un historial más limpio:
   ```bash
   git rebase main
   ```
   Esto vuelve a aplicar tus confirmaciones sobre la rama main más reciente y crea un historial lineal.

1. **Envía tu trabajo a GitHub**. Enviar tu trabajo a GitHub significa dos cosas: subir tu rama a tu repositorio y luego abrir una PR (solicitud de incorporación de cambios).

   ```bash
   git push --set-upstream origin [branch-name]
   ```

   El comando anterior crea la rama en tu repositorio bifurcado.

### 🤝 **Evalúa tus habilidades de colaboración: ¿estás listo para trabajar con otras personas?**

**Veamos qué te parece colaborar:**
- ¿Te queda clara ahora la idea de las bifurcaciones y las solicitudes de incorporación de cambios?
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

> **Un impulso de confianza**: Todos los desarrolladores que admiras estuvieron nerviosos alguna vez ante su primera solicitud de incorporación de cambios. ¡La comunidad de GitHub es increíblemente acogedora con quienes empiezan!

1. **Abre una PR**. A continuación, debes abrir una PR. Para hacerlo, ve al repositorio bifurcado en GitHub. Verás una indicación de GitHub que te pregunta si quieres crear una PR nueva. Haz clic en ella y accederás a una interfaz donde podrás cambiar el título del mensaje de confirmación y escribir una descripción más adecuada. Ahora quien mantiene el repositorio que bifurcaste verá esta PR y, _con los dedos cruzados_, la apreciará e _integrará_. ¡Ahora eres colaborador, yay :)

   💡 **Consejo moderno**: También puedes crear PR con GitHub CLI:
   ```bash
   gh pr create --title "Your PR title" --body "Description of changes"
   ```

   🔧 **Buenas prácticas para las PR:**
   - Enlaza las incidencias relacionadas con palabras clave como "Fixes #123"
   - Añade capturas de pantalla para los cambios en la interfaz de usuario
   - Solicita la revisión de personas específicas
   - Usa PR en borrador para el trabajo en curso
   - Asegúrate de que todas las comprobaciones de CI se completen correctamente antes de solicitar una revisión

1. **Limpieza**. Se considera una buena práctica _limpiar_ después de combinar correctamente un PR. Debes limpiar tanto tu rama local como la rama que subiste a GitHub. Primero, vamos a eliminarla localmente con el siguiente comando: 

   ```bash
   git branch -d [branch-name]
   ```

   Asegúrate de ir después a la página de GitHub del repositorio bifurcado y eliminar la rama remota que acabas de subir.

`Pull request` parece un término absurdo porque, en realidad, quieres subir tus cambios al proyecto. Pero el encargado del mantenimiento (propietario del proyecto) o el equipo principal debe revisar tus cambios antes de combinarlos con la rama "main" del proyecto, así que, en realidad, estás solicitando que un encargado del mantenimiento decida si acepta el cambio.  

Una solicitud de incorporación de cambios es el lugar donde se comparan y debaten las diferencias introducidas en una rama, mediante revisiones, comentarios, pruebas integradas y más. Una buena solicitud de incorporación de cambios sigue aproximadamente las mismas reglas que un mensaje de confirmación. Puedes añadir una referencia a un problema en el rastreador de problemas, por ejemplo, cuando tu trabajo soluciona un problema. Esto se hace usando `#` seguido del número del problema. Por ejemplo, `#97`.

🤞¡Crucemos los dedos para que se superen todas las comprobaciones y los propietarios del proyecto combinen tus cambios con el proyecto!🤞

Actualiza tu rama de trabajo local actual con todas las confirmaciones nuevas de la rama remota correspondiente en GitHub:

`git pull`

## Contribuir al código abierto (¡tu oportunidad de generar un impacto!)

¿Estás listo para algo que te va a dejar totalmente boquiabierto? 🤯 Hablemos de contribuir a proyectos de código abierto; ¡se me pone la piel de gallina solo de pensar en compartir esto contigo!

Esta es tu oportunidad de formar parte de algo realmente extraordinario. Imagina mejorar las herramientas que millones de desarrolladores usan cada día o corregir un error en una aplicación que les encanta a tus amigos. ¡Eso no es solo un sueño: de eso se trata contribuir al código abierto!

Esto es lo que me emociona cada vez que lo pienso: todas y cada una de las herramientas con las que has estado aprendiendo —tu editor de código, los frameworks que exploraremos e incluso el navegador en el que estás leyendo esto— comenzaron cuando alguien exactamente como tú hizo su primera contribución. ¿Ese brillante desarrollador que creó tu extensión favorita de VS Code? En algún momento fue principiante e hizo clic en «crear solicitud de incorporación de cambios» con las manos temblorosas, igual que estás a punto de hacer tú.

Y esta es la parte más bonita: la comunidad de código abierto es como el mayor abrazo grupal de Internet. La mayoría de los proyectos buscan activamente a quienes recién comienzan y tienen problemas etiquetados como "good first issue" específicamente para personas como tú. ¡A los encargados del mantenimiento les entusiasma de verdad ver a nuevos colaboradores porque recuerdan sus propios primeros pasos!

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

Aquí no solo estás aprendiendo a programar: te estás preparando para unirte a una familia global de creadores que se despiertan cada día pensando: «¿Cómo podemos hacer que el mundo digital sea un poquito mejor?». ¡Te damos la bienvenida! 🌟

Primero, busquemos en GitHub un repositorio (o **repo**) que te interese y al que te gustaría contribuir con un cambio. Querrás copiar su contenido a tu máquina.

✅ Una buena manera de encontrar repositorios «aptos para principiantes» es [buscar la etiqueta 'good-first-issue'](https://github.blog/2020-01-22-browse-good-first-issues-to-start-contributing-to-open-source/).

![Copiar un repositorio localmente](../../../../translated_images/es/clone_repo.5085c48d666ead57.webp)

Hay varias maneras de copiar código. Una forma es «clonar» el contenido del repositorio mediante HTTPS, SSH o la CLI de GitHub (interfaz de línea de comandos). 

Abre tu terminal y clona el repositorio así:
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

También puedes abrir todo el proyecto con:
- **[GitHub Codespaces](https://github.com/features/codespaces)** - El entorno de desarrollo en la nube de GitHub con VS Code en el navegador
- **[GitHub Desktop](https://desktop.github.com/)** - Una aplicación de interfaz gráfica para operaciones de Git  
- **[GitHub.dev](https://github.dev)** - Pulsa la tecla `.` en cualquier repositorio de GitHub para abrir VS Code en el navegador
- **VS Code** con la extensión GitHub Pull Requests

Por último, puedes descargar el código en una carpeta comprimida. 

### Algunas cosas más interesantes sobre GitHub

Puedes marcar con una estrella, seguir o «bifurcar» cualquier repositorio público en GitHub. Puedes encontrar tus repositorios marcados con una estrella en el menú desplegable de la esquina superior derecha. Es como guardar marcadores, pero para código. 

Los proyectos tienen un rastreador de problemas, normalmente en GitHub, en la pestaña "Issues", salvo que se indique lo contrario, donde las personas debaten sobre cuestiones relacionadas con el proyecto. La pestaña Pull Requests es donde se debaten y revisan los cambios en curso.

Los proyectos también pueden tener debates en foros, listas de correo o canales de chat como Slack, Discord o IRC.

🔧 **Funciones modernas de GitHub**:
- **GitHub Discussions** - Foro integrado para conversar con la comunidad
- **GitHub Sponsors** - Apoya económicamente a los encargados del mantenimiento  
- **Pestaña Security** - Informes de vulnerabilidades y avisos de seguridad
- **Pestaña Actions** - Consulta los flujos de trabajo automatizados y las canalizaciones de CI/CD
- **Pestaña Insights** - Estadísticas sobre colaboradores, confirmaciones y el estado del proyecto
- **Pestaña Projects** - Herramientas de gestión de proyectos integradas en GitHub

✅ Echa un vistazo a tu nuevo repositorio de GitHub y prueba algunas cosas, como editar la configuración, añadir información al repositorio, crear un proyecto (como un tablero Kanban) y configurar GitHub Actions para automatizar tareas. ¡Hay mucho que puedes hacer!

---

## 🚀 Desafío 

¡Muy bien, llegó el momento de poner a prueba tus flamantes superpoderes de GitHub! 🚀 Aquí tienes un desafío que hará que todo encaje de la manera más satisfactoria:

¡Busca a un amigo (o a ese familiar que siempre pregunta qué haces con todas estas «cosas de computadoras») y embárcate con él en una aventura de programación colaborativa! Aquí es donde ocurre la verdadera magia: crea un proyecto, deja que lo bifurque, creen algunas ramas y combinen cambios como profesionales en los que se están convirtiendo.

No voy a mentirte: probablemente os reiréis en algún momento (sobre todo cuando ambos intentéis cambiar la misma línea), quizá os rasquéis la cabeza confundidos, pero sin duda tendréis esos increíbles momentos de «¡ajá!» que hacen que todo el aprendizaje valga la pena. Además, hay algo especial en compartir esa primera combinación exitosa con otra persona: ¡es como una pequeña celebración de lo lejos que has llegado!

¿Aún no tienes un compañero de programación? ¡No te preocupes! La comunidad de GitHub está llena de gente increíblemente acogedora que recuerda lo que era ser nuevo. Busca repositorios con etiquetas "good first issue": básicamente dicen «¡Oye, principiante, ven a aprender con nosotros!». ¿A que es genial?

## Cuestionario posterior a la lección
[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/4)

## Repaso y sigue aprendiendo

¡Uf! 🎉 ¡Mírate: acabas de dominar los conceptos básicos de GitHub como todo un campeón! Si ahora mismo sientes la cabeza un poco llena, es completamente normal y, sinceramente, una buena señal. Acabas de aprender herramientas que a mí me llevaron semanas aprender a manejar con soltura cuando empecé.

Git y GitHub son increíblemente poderosos (en serio, muchísimo), y todos los desarrolladores que conozco —incluso quienes ahora parecen magos— tuvieron que practicar y tropezarse un poco antes de que todo encajara. El hecho de que hayas llegado hasta el final de esta lección significa que ya vas camino de dominar algunas de las herramientas más importantes del conjunto de herramientas de un desarrollador.

Aquí tienes algunos recursos fantásticos que te ayudarán a practicar y a volverte aún más increíble:

- [Guía para contribuir al software de código abierto](https://opensource.guide/how-to-contribute/#how-to-submit-a-contribution) – Tu hoja de ruta para marcar la diferencia
- [Hoja de referencia de Git](https://training.github.com/downloads/github-git-cheat-sheet/) – ¡Tenla a mano para consultarla rápidamente!

Y recuerda: ¡la práctica permite progresar, no alcanzar la perfección! Cuanto más uses Git y GitHub, más natural te resultará. GitHub ha creado cursos interactivos increíbles que te permiten practicar en un entorno seguro:

- [Introducción a GitHub](https://github.com/skills/introduction-to-github)
- [Comunícate usando Markdown](https://github.com/skills/communicate-using-markdown)  
- [GitHub Pages](https://github.com/skills/github-pages)
- [Gestión de conflictos de combinación](https://github.com/skills/resolve-merge-conflicts)

**¿Te sientes aventurero? Echa un vistazo a estas herramientas modernas:**
- [Documentación de GitHub CLI](https://cli.github.com/manual/) – Para cuando quieras sentirte como un mago de la línea de comandos
- [Documentación de GitHub Codespaces](https://docs.github.com/en/codespaces) – ¡Programa en la nube!
- [Documentación de GitHub Actions](https://docs.github.com/en/actions) – Automatiza todo
- [Buenas prácticas de Git](https://www.atlassian.com/git/tutorials/comparing-workflows) – Mejora tu flujo de trabajo 

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea un proyecto colaborativo de desarrollo web que demuestre el flujo de trabajo completo de GitHub que aprendiste en esta lección. Este desafío te ayudará a practicar la creación de repositorios, las funciones de colaboración y los flujos de trabajo modernos de Git en un escenario real.

**Instrucción:** Crea un nuevo repositorio público de GitHub para un proyecto sencillo de «Recursos de desarrollo web». El repositorio debe incluir un archivo README.md bien estructurado que enumere herramientas y recursos útiles para el desarrollo web, organizados por categorías (HTML, CSS, JavaScript, etc.). Configura el repositorio con las normas adecuadas para la comunidad, incluida una licencia, directrices para contribuir y un código de conducta. Crea al menos dos ramas de funcionalidad: una para añadir recursos de CSS y otra para los de JavaScript. Haz confirmaciones en cada rama con mensajes descriptivos y luego crea solicitudes de incorporación de cambios para combinar los cambios de vuelta en main. Activa funciones de GitHub como Issues y Discussions, y configura un flujo de trabajo básico de GitHub Actions para realizar comprobaciones automatizadas.

## Tarea 

Tu misión, si decides aceptarla: completa el curso [Introducción a GitHub](https://github.com/skills/introduction-to-github) en GitHub Skills. Este curso interactivo te permitirá practicar todo lo que has aprendido en un entorno seguro y guiado. Además, ¡recibirás una insignia genial cuando termines! 🏅

**¿Listo para más desafíos?**
- Configura la autenticación SSH para tu cuenta de GitHub (¡no más contraseñas!)
- Prueba GitHub CLI para tus operaciones diarias de Git
- Crea un repositorio con un flujo de trabajo de GitHub Actions
- Explora GitHub Codespaces abriendo este mismo repositorio en un editor en la nube

---

## 🚀 Tu cronograma para dominar GitHub

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Marca este repositorio y otros 3 proyectos que te interesen con una estrella
- [ ] Configura la autenticación en dos pasos en tu cuenta de GitHub
- [ ] Crea un README sencillo para tu primer repositorio
- [ ] Sigue a 5 desarrolladores cuyo trabajo te inspire

### 🎯 **Lo que puedes lograr en una hora**
- [ ] Completa el cuestionario posterior a la lección y reflexiona sobre tu experiencia con GitHub
- [ ] Configura claves SSH para autenticarte en GitHub sin contraseña
- [ ] Crea tu primera confirmación significativa con un buen mensaje
- [ ] Explora la pestaña "Explore" de GitHub para descubrir proyectos populares
- [ ] Practica cómo bifurcar un repositorio y hacer un pequeño cambio

### 📅 **Tu aventura de una semana con GitHub**
- [ ] Completa los cursos de GitHub Skills (Introducción a GitHub, Markdown)
- [ ] Haz tu primera solicitud de incorporación de cambios a un proyecto de código abierto
- [ ] Configura un sitio de GitHub Pages para mostrar tu trabajo
- [ ] Únete a los debates de GitHub Discussions sobre los proyectos que te interesan
- [ ] Crea un repositorio con las normas adecuadas para la comunidad (README, licencia, etc.)
- [ ] Prueba GitHub Codespaces para desarrollar en la nube

### 🌟 **Tu transformación de un mes**
- [ ] Contribuye a 3 proyectos de código abierto diferentes
- [ ] Guía a alguien que acaba de empezar a usar GitHub (¡devuelve el favor!)
- [ ] Configura flujos de trabajo automatizados con GitHub Actions
- [ ] Crea un portafolio que muestre tus contribuciones en GitHub
- [ ] Participa en Hacktoberfest o en eventos comunitarios similares
- [ ] Conviértete en encargado del mantenimiento de tu propio proyecto al que contribuyan otras personas

### 🎓 **Revisión final de tu dominio de GitHub**

**Celebra lo lejos que has llegado:**
- ¿Qué es lo que más te gusta de usar GitHub?
- ¿Qué función de colaboración te entusiasma más?
- ¿Qué seguridad sientes ahora al contribuir al código abierto?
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

> 🌍 **¡Te damos la bienvenida a la comunidad global de desarrolladores!** Ahora tienes las herramientas para colaborar con millones de desarrolladores de todo el mundo. Puede que tu primera contribución parezca pequeña, pero recuerda: todo gran proyecto de código abierto comenzó cuando alguien hizo su primera confirmación. La pregunta no es si generarás un impacto, sino qué proyecto increíble se beneficiará primero de tu perspectiva única. 🚀

Recuerda: todos los expertos fueron principiantes alguna vez. ¡Tú puedes! 💪

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->