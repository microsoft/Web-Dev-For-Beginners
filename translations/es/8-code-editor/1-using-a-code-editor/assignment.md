# Crea un sitio web de currículum usando VSCode.dev

Transforma tus perspectivas profesionales creando un sitio web de currículum profesional que muestre tus habilidades y experiencia en un formato interactivo y moderno. En lugar de enviar archivos PDF tradicionales, imagina ofrecer a los reclutadores un sitio web elegante y adaptable que demuestre tanto tus cualificaciones como tus capacidades de desarrollo web.

Esta tarea práctica pone en uso todas tus habilidades de VSCode.dev mientras creas algo realmente útil para tu carrera. Experimentarás el flujo de trabajo completo de desarrollo web —desde la creación del repositorio hasta la implementación— todo desde tu navegador.

Al completar este proyecto, tendrás una presencia profesional en línea que podrás compartir fácilmente con posibles empleadores, actualizar a medida que crezcan tus habilidades y personalizar para que coincida con tu marca personal. Este es exactamente el tipo de proyecto práctico que demuestra habilidades de desarrollo web aplicables al mundo real.

## Objetivos de aprendizaje

Después de completar esta tarea, podrás:

- **Crear** y gestionar un proyecto completo de desarrollo web usando VSCode.dev
- **Estructurar** un sitio web profesional usando elementos HTML semánticos
- **Diseñar** diseños adaptables con técnicas CSS modernas
- **Implementar** funciones interactivas usando tecnologías web básicas
- **Implementar** un sitio web activo accesible mediante una URL para compartir
- **Demostrar** las mejores prácticas de control de versiones durante todo el proceso de desarrollo

## Requisitos previos

Antes de comenzar esta tarea, asegúrate de tener:

- Una cuenta de GitHub (crea una en [github.com](https://github.com/) si la necesitas)
- Haber completado la lección de VSCode.dev sobre navegación por la interfaz y operaciones básicas
- Conocimientos básicos de la estructura HTML y los conceptos de estilo CSS

## Configuración del proyecto y creación del repositorio

Empecemos por sentar las bases de tu proyecto. Este proceso refleja los flujos de trabajo de desarrollo del mundo real, donde los proyectos comienzan con la inicialización adecuada del repositorio y la planificación de la estructura.

### Paso 1: Crea tu repositorio de GitHub

Configurar un repositorio dedicado garantiza que tu proyecto esté correctamente organizado y bajo control de versiones desde el principio.

1. **Ve** a [GitHub.com](https://github.com) e inicia sesión en tu cuenta
2. **Haz clic** en el botón verde "New" o en el icono "+" de la esquina superior derecha
3. **Asigna** a tu repositorio el nombre `my-resume` (o elige un nombre personalizado como `john-smith-resume`)
4. **Añade** una descripción breve: "Sitio web de currículum profesional creado con HTML y CSS"
5. **Selecciona** "Public" para que los posibles empleadores puedan acceder a tu currículum
6. **Marca** "Add a README file" para crear una descripción inicial del proyecto
7. **Haz clic** en "Create repository" para finalizar la configuración

> 💡 **Consejo para nombrar el repositorio**: Usa nombres descriptivos y profesionales que indiquen claramente el propósito del proyecto. Esto resulta útil al compartirlo con empleadores o durante las revisiones de portafolios.

### Paso 2: Inicializa la estructura del proyecto

Como VSCode.dev requiere al menos un archivo para abrir un repositorio, crearemos nuestro archivo HTML principal directamente en GitHub antes de cambiar al editor web.

1. **Haz clic** en el enlace "creating a new file" en tu nuevo repositorio
2. **Escribe** `index.html` como nombre del archivo
3. **Añade** esta estructura HTML inicial:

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

4. **Escribe** un mensaje de confirmación: "Add initial HTML structure"
5. **Haz clic** en "Commit new file" para guardar los cambios

![Creación del archivo inicial en GitHub](../../../../translated_images/es/new-file-github.com.c886796d800e8056.webp)

**Esto es lo que consigue esta configuración inicial:**
- **Establece** una estructura adecuada de documento HTML5 con elementos semánticos
- **Incluye** la metaetiqueta viewport para la compatibilidad con el diseño adaptable
- **Define** un título de página descriptivo que aparece en las pestañas del navegador
- **Crea** los cimientos para una organización profesional del contenido


## Trabajar en VSCode.dev

Ahora que ya sentaste las bases de tu repositorio, pasemos a VSCode.dev para realizar el trabajo principal de desarrollo. Este editor web ofrece todas las herramientas necesarias para el desarrollo web profesional.

### Paso 3: Abre tu proyecto en VSCode.dev

1. **Ve** a [vscode.dev](https://vscode.dev) en una nueva pestaña del navegador
2. **Haz clic** en "Open Remote Repository" en la pantalla de bienvenida
3. **Copia** la URL de tu repositorio desde GitHub y pégala en el campo de entrada

   Formato: `https://github.com/your-username/my-resume`
   
   *Reemplaza `your-username` con tu nombre de usuario real de GitHub*

4. **Pulsa** Enter para cargar tu proyecto

✅ **Indicador de éxito**: Deberías ver los archivos de tu proyecto en la barra lateral del Explorador y `index.html` disponible para editar en el área principal del editor.

![Proyecto cargado en VSCode.dev](../../../../translated_images/es/project-on-vscode.dev.e79815a9a95ee7fe.webp)

**Lo que verás en la interfaz:**
- **Barra lateral del Explorador**: **Muestra** los archivos y la estructura de carpetas de tu repositorio
- **Área del editor**: **Muestra** el contenido de los archivos seleccionados para editarlos
- **Barra de actividades**: **Proporciona** acceso a funciones como Control de código fuente y Extensiones
- **Barra de estado**: **Indica** el estado de la conexión y la información de la rama actual

### Paso 4: Crea el contenido de tu currículum

Reemplaza el contenido de ejemplo en `index.html` por una estructura de currículum completa. Este HTML proporciona la base para una presentación profesional de tus cualificaciones.

<details>
<summary><b>Estructura HTML completa del currículum</b></summary>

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

**Pautas de personalización:**
- **Reemplaza** todo el texto de ejemplo con tu información real
- **Ajusta** las secciones según tu nivel de experiencia y enfoque profesional
- **Añade** o elimina secciones según sea necesario (p. ej., certificaciones, trabajo voluntario, idiomas)
- **Incluye** enlaces a tus perfiles y proyectos reales

### Paso 5: Crea los archivos complementarios

Los sitios web profesionales requieren estructuras de archivos organizadas. Crea la hoja de estilos CSS y los archivos de configuración necesarios para completar el proyecto.

1. **Pasa el cursor** sobre el nombre de la carpeta de tu proyecto en la barra lateral del Explorador
2. **Haz clic** en el icono "New File" (📄+) que aparece
3. **Crea** estos archivos de uno en uno:
   - `style.css` (para los estilos y el diseño)
   - `codeswing.json` (para la configuración de la extensión de vista previa)

**Creación del archivo CSS (`style.css`):**

<details>
<summary><b>Estilos CSS profesionales</b></summary>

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

**Creación del archivo de configuración (`codeswing.json`):**

```json
{
    "scripts": [],
    "styles": []
}
```

**Características de CSS:**
- **Usa** CSS Grid para una estructura de diseño adaptable y profesional
- **Implementa** esquemas de color modernos con encabezados degradados
- **Incluye** efectos al pasar el cursor y transiciones suaves para la interactividad
- **Ofrece** un diseño adaptable que funciona en dispositivos de todos los tamaños
- **Añade** estilos aptos para impresión para generar archivos PDF


### Paso 6: Instala y configura extensiones

Las extensiones mejoran tu experiencia de desarrollo al ofrecer capacidades de vista previa en vivo y herramientas de flujo de trabajo mejoradas. La extensión CodeSwing es especialmente útil para proyectos de desarrollo web.

**Instalación de la extensión CodeSwing:**

1. **Haz clic** en el icono de Extensiones (🧩) de la Barra de actividades
2. **Busca** "CodeSwing" en el cuadro de búsqueda del mercado
3. **Selecciona** la extensión CodeSwing en los resultados de búsqueda
4. **Haz clic** en el botón azul "Install"

![Instalación de la extensión CodeSwing](../../../../8-code-editor/images/install-extension.gif)

**Lo que ofrece CodeSwing:**
- **Permite** ver una vista previa en vivo de tu sitio web mientras lo editas
- **Muestra** los cambios en tiempo real sin necesidad de actualizar manualmente
- **Admite** varios tipos de archivo, incluidos HTML, CSS y JavaScript
- **Ofrece** una experiencia de entorno de desarrollo integrado

**Resultados inmediatos después de la instalación:**
Una vez instalado CodeSwing, verás una vista previa en vivo de tu sitio web de currículum en el editor. Esto te permite ver exactamente cómo luce tu sitio a medida que haces cambios.

![Extensión CodeSwing que muestra una vista previa en vivo](../../../../translated_images/es/after-codeswing-extension-pb.0ebddddcf73b5509.webp)

**Cómo entender la interfaz mejorada:**
- **Vista dividida**: **Muestra** tu código en un lado y la vista previa en vivo en el otro
- **Actualizaciones en tiempo real**: **Refleja** los cambios de inmediato a medida que escribes
- **Vista previa interactiva**: **Te permite** probar enlaces e interacciones
- **Simulación móvil**: **Ofrece** capacidades para probar diseños adaptables

### Paso 7: Control de versiones y publicación

Ahora que tu sitio web de currículum está completo, usa Git para guardar tu trabajo y ponerlo a disposición en línea.

**Confirmar tus cambios:**

1. **Haz clic** en el icono de Control de código fuente (🌿) de la Barra de actividades
2. **Revisa** todos los archivos que has creado y modificado en la sección "Changes"
3. **Prepara** tus cambios haciendo clic en el icono "+" junto a cada archivo
4. **Escribe** un mensaje de confirmación descriptivo, como:
   - "Add complete resume website with responsive design"
   - "Implement professional styling and content structure"
5. **Haz clic** en la marca de verificación (✓) para confirmar y subir tus cambios

**Ejemplos de mensajes de confirmación eficaces:**
- "Add professional resume content and styling"
- "Implement responsive design for mobile compatibility"
- "Update contact information and project links"

> 💡 **Consejo profesional**: Los buenos mensajes de confirmación ayudan a hacer un seguimiento de la evolución de tu proyecto y demuestran atención al detalle, cualidades que los empleadores valoran.

**Acceso a tu sitio publicado:**
Una vez confirmados los cambios, puedes volver a tu repositorio de GitHub usando el menú de hamburguesa (☰) de la esquina superior izquierda. Tu sitio web de currículum ya está bajo control de versiones y listo para implementarse o compartirse.

## Resultados y próximos pasos

**¡Felicitaciones! 🎉** Has creado correctamente un sitio web de currículum profesional usando VSCode.dev. Tu proyecto demuestra:
**Habilidades técnicas demostradas:**
- **Gestión del repositorio**: Creaste y organizaste la estructura completa de un proyecto
- **Desarrollo web**: Creaste un sitio web adaptable usando HTML5 y CSS3 modernos
- **Control de versiones**: Implementaste un flujo de trabajo de Git adecuado con confirmaciones significativas
- **Dominio de herramientas**: Usaste eficazmente la interfaz y el sistema de extensiones de VSCode.dev

**Resultados profesionales alcanzados:**
- **Presencia en línea**: Una URL para compartir que muestra tus cualificaciones
- **Formato moderno**: Una alternativa interactiva a los currículums tradicionales en PDF
- **Habilidades demostrables**: Pruebas concretas de tus capacidades de desarrollo web
- **Actualizaciones sencillas**: Una base que puedes mejorar y personalizar continuamente

### Opciones de implementación

Para que los empleadores puedan acceder a tu currículum, considera estas opciones de alojamiento:

**GitHub Pages (recomendado):**
1. Ve a la configuración de tu repositorio en GitHub
2. Desplázate hasta la sección "Pages"
3. Selecciona "Deploy from a branch" y elige "main"
4. Tu sitio estará disponible en `https://your-username.github.io/my-resume`

**Plataformas alternativas:**
- **Netlify**: Implementación automática con dominios personalizados
- **Vercel**: Implementación rápida con funciones modernas de alojamiento
- **GitHub Codespaces**: Entorno de desarrollo con vista previa integrada

### Sugerencias de mejora

Sigue desarrollando tus habilidades añadiendo estas funciones:

**Mejoras técnicas:**
- **Interactividad con JavaScript**: Añade desplazamiento fluido o elementos interactivos
- **Alternancia del modo oscuro**: Implementa el cambio de tema según las preferencias del usuario
- **Formulario de contacto**: Permite que los posibles empleadores se comuniquen directamente contigo
- **Optimización SEO**: Añade metadatos y datos estructurados para mejorar la visibilidad en las búsquedas

**Mejoras del contenido:**
- **Portafolio de proyectos**: Enlaza a repositorios de GitHub y demostraciones en vivo
- **Visualización de habilidades**: Crea barras de progreso o sistemas de calificación de habilidades
- **Sección de testimonios**: Incluye recomendaciones de colegas o instructores
- **Integración de blog**: Añade una sección de blog para mostrar tu trayectoria de aprendizaje

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Mejora tu sitio web de currículum con funciones avanzadas que demuestren capacidades profesionales de desarrollo web y principios de diseño modernos.

**Instrucción:** A partir del sitio web de currículum que ya tienes, implementa estas funciones avanzadas:
1. Añade un selector de tema oscuro/claro con transiciones fluidas
2. Crea una sección interactiva de habilidades con barras de progreso animadas
3. Implementa un formulario de contacto con validación de datos
4. Añade una sección de portafolio de proyectos con efectos al pasar el cursor y ventanas emergentes modales
5. Incluye una sección de blog con al menos 3 publicaciones de ejemplo sobre tu trayectoria de aprendizaje
6. Optimiza el SEO con metadatos adecuados, datos estructurados y mejoras de rendimiento
7. Implementa el sitio mejorado usando GitHub Pages o Netlify
8. Documenta todas las funciones nuevas en tu README.md con capturas de pantalla

Tu sitio web mejorado debe demostrar dominio de las prácticas modernas de desarrollo web, incluidos el diseño adaptable, la interactividad con JavaScript y los flujos de trabajo profesionales de implementación.

## Ampliación del desafío

¿Listo para llevar tus habilidades más lejos? Prueba estos desafíos avanzados:

**📱 Rediseño con prioridad para dispositivos móviles:** Reconstruye por completo tu sitio usando un enfoque que priorice los dispositivos móviles, con CSS Grid y Flexbox

**🔍 Optimización SEO:** Implementa un SEO completo que incluya metadatos, datos estructurados y optimización del rendimiento

**🌐 Compatibilidad con varios idiomas:** Añade funciones de internacionalización para admitir varios idiomas

**📊 Integración de analíticas:** Añade Google Analytics para hacer un seguimiento de la interacción de los visitantes y optimizar tu contenido

**🚀 Optimización del rendimiento:** Consigue puntuaciones perfectas de Lighthouse en todas las categorías

## Repaso y estudio autónomo

Amplía tus conocimientos con estos recursos:

**Funciones avanzadas de VSCode.dev:**
- [Documentación de VSCode.dev](https://code.visualstudio.com/docs/editor/vscode-web?WT.mc_id=academic-0000-alfredodeza) - Guía completa para editar desde la web
- [GitHub Codespaces](https://docs.github.com/en/codespaces) - Entornos de desarrollo en la nube

**Mejores prácticas de desarrollo web:**
- **Diseño adaptable**: Estudia CSS Grid y Flexbox para crear diseños modernos
- **Accesibilidad**: Aprende las pautas WCAG para un diseño web inclusivo
- **Rendimiento**: Explora herramientas como Lighthouse para optimizar
- **SEO**: Comprende los fundamentos de la optimización para motores de búsqueda

**Desarrollo profesional:**
- **Creación de un portafolio**: Crea proyectos adicionales para mostrar diversas habilidades
- **Código abierto**: Contribuye a proyectos existentes para adquirir experiencia colaborativa
- **Networking**: Comparte tu sitio web de currículum en comunidades de desarrolladores para recibir comentarios
- **Aprendizaje continuo**: Mantente al día con las tendencias y tecnologías del desarrollo web

---

**Tus próximos pasos:** Comparte tu sitio web de currículum con amigos, familiares o mentores para recibir comentarios. Usa sus sugerencias para iterar y mejorar tu diseño. Recuerda que este proyecto no es solo un currículum: ¡es una demostración de tu crecimiento como desarrollador web!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->