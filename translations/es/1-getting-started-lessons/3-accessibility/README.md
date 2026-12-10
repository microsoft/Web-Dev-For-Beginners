# Creación de páginas web accesibles

![Todo sobre accesibilidad](../../../../translated_images/es/webdev101-a11y.8ef3025c858d897a.webp)
> Apunte visual de [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Accessibility Learning Adventure
    section Foundation
      Understanding Users: 5: You
      Testing Tools: 4: You
      POUR Principles: 5: You
    section Build Skills
      Semantic HTML: 4: You
      Visual Design: 5: You
      ARIA Techniques: 4: You
    section Master Practice
      Keyboard Navigation: 5: You
      Form Accessibility: 4: You
      Real-world Testing: 5: You
```

## Cuestionario previo a la lección
[Cuestionario previo a la lección](https://ff-quizzes.netlify.app/web/quiz/5)

> El poder de la Web reside en su universalidad. El acceso de todas las personas, independientemente de su discapacidad, es un aspecto esencial.
>
> \- Sir Timothy Berners-Lee, director del W3C e inventor de la World Wide Web

Aquí tienes algo que podría sorprenderte: cuando creas sitios web accesibles, no solo ayudas a las personas con discapacidades, sino que, en realidad, haces que la web sea mejor para todo el mundo.

¿Te has fijado alguna vez en los rebajes de las aceras en las esquinas? Originalmente se diseñaron para sillas de ruedas, pero ahora también ayudan a las personas con cochecitos, al personal de reparto con carretillas, a quienes viajan con maletas con ruedas y a los ciclistas. Así es exactamente como funciona el diseño web accesible: las soluciones que ayudan a un grupo suelen acabar beneficiando a todo el mundo. Genial, ¿verdad?

En esta lección, exploraremos cómo crear sitios web que realmente funcionen para todo el mundo, sin importar cómo navegue por la web. Descubrirás técnicas prácticas que ya están integradas en los estándares web, experimentarás con herramientas de prueba y verás cómo la accesibilidad hace que tus sitios sean más fáciles de usar para todas las personas.

Al final de esta lección, tendrás la confianza necesaria para integrar la accesibilidad de forma natural en tu flujo de trabajo de desarrollo. ¿Listo para descubrir cómo las decisiones de diseño bien pensadas pueden abrir la web a miles de millones de usuarios? ¡Vamos allá!

```mermaid
mindmap
  root((Web Accessibility))
    Users
      Screen readers
      Keyboard navigation
      Voice control
      Magnification
    Technologies
      HTML semantics
      ARIA attributes
      CSS focus indicators
      Keyboard events
    Benefits
      Wider audience
      Better SEO
      Legal compliance
      Universal design
    Testing
      Automated tools
      Manual testing
      User feedback
      Real assistive tech
```

> ¡Puedes hacer esta lección en [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101/accessibility/?WT.mc_id=academic-77807-sagibbon)!

## Comprender las tecnologías de asistencia

Antes de empezar a programar, dediquemos un momento a entender cómo experimentan la web las personas con distintas capacidades. Esto no es solo teoría: comprender estos patrones reales de navegación te convertirá en un desarrollador mucho mejor.

Las tecnologías de asistencia son herramientas increíbles que ayudan a las personas con discapacidades a interactuar con los sitios web de maneras que podrían sorprenderte. Cuando entiendas cómo funcionan, crear experiencias web accesibles te resultará mucho más intuitivo. Es como aprender a ver tu código con los ojos de otra persona.

### Lectores de pantalla

Los [lectores de pantalla](https://en.wikipedia.org/wiki/Screen_reader) son herramientas tecnológicas bastante sofisticadas que convierten el texto digital en voz o en salida braille. Aunque los usan principalmente las personas con discapacidad visual, también son muy útiles para usuarios con dificultades de aprendizaje como la dislexia.

Me gusta imaginar que un lector de pantalla tiene un narrador muy inteligente que te lee un libro. Lee el contenido en voz alta en un orden lógico, anuncia los elementos interactivos como «botón» o «enlace» y ofrece atajos de teclado para desplazarse por una página. Pero aquí está la clave: los lectores de pantalla solo pueden hacer su magia si creamos sitios web con una estructura adecuada y contenido significativo. ¡Ahí es donde entras tú como desarrollador!

**Lectores de pantalla populares en distintas plataformas:**
- **Windows**: [NVDA](https://www.nvaccess.org/about-nvda/) (gratuito y el más popular), [JAWS](https://webaim.org/articles/jaws/), [Narrator](https://support.microsoft.com/en-us/accessibility/windows/narrator/complete-guide-to-narrator) (integrado)
- **macOS/iOS**: [VoiceOver](https://support.apple.com/guide/voiceover/welcome/10) (integrado y muy completo)
- **Android**: [TalkBack](https://support.google.com/accessibility/android/answer/6283677) (integrado)
- **Linux**: [Orca](https://wiki.gnome.org/Projects/Orca) (gratuito y de código abierto)

**Cómo navegan los lectores de pantalla por el contenido web:**

Los lectores de pantalla ofrecen varios métodos de navegación que facilitan la exploración a los usuarios con experiencia:
- **Lectura secuencial**: Lee el contenido de arriba abajo, como si siguiera un libro
- **Navegación por puntos de referencia**: Salta entre las secciones de la página (encabezado, navegación, contenido principal, pie de página)
- **Navegación por encabezados**: Salta entre encabezados para comprender la estructura de la página
- **Listas de enlaces**: Genera una lista de todos los enlaces para acceder a ellos rápidamente
- **Controles de formulario**: Navega directamente entre campos de entrada y botones

> 💡 **Esto me dejó boquiabierto**: el 68 % de los usuarios de lectores de pantalla navega principalmente por encabezados ([encuesta de WebAIM](https://webaim.org/projects/screenreadersurvey9/#finding)). Esto significa que la estructura de encabezados es como un mapa para los usuarios: si la organizas bien, ¡ayudas literalmente a las personas a encontrar el contenido más rápido!

### Crear tu flujo de trabajo de pruebas

Aquí tienes una buena noticia: ¡hacer pruebas de accesibilidad eficaces no tiene por qué ser abrumador! Conviene combinar herramientas automatizadas (son fantásticas para detectar problemas evidentes) con algunas pruebas prácticas. Este es un método sistemático que, según mi experiencia, detecta la mayoría de los problemas sin ocupar todo el día:

**Flujo de trabajo esencial para las pruebas manuales:**

```mermaid
flowchart TD
    A[🚀 Start Testing] --> B{⌨️ Keyboard Navigation}
    B --> C[Tab through all interactive elements]
    C --> D{🎧 Screen Reader Testing}
    D --> E[Test with NVDA/VoiceOver]
    E --> F{🔍 Zoom Testing}
    F --> G[Zoom to 200% and test functionality]
    G --> H{🎨 Color/Contrast Check}
    H --> I[Verify all text meets contrast ratios]
    I --> J{👁️ Focus Management}
    J --> K[Ensure focus indicators are visible]
    K --> L[✅ Testing Complete]
    
    style A fill:#e3f2fd
    style L fill:#e8f5e8
    style B fill:#fff3e0
    style D fill:#f3e5f5
    style F fill:#e0f2f1
    style H fill:#fce4ec
    style J fill:#e8eaf6
```

**Lista de comprobación paso a paso:**
1. **Navegación con teclado**: Usa solo Tab, Mayús+Tab, Intro, Espacio y las teclas de flecha
2. **Pruebas con lectores de pantalla**: Activa NVDA, VoiceOver o Narrator y navega con los ojos cerrados
3. **Pruebas de zoom**: Prueba con niveles de zoom del 200 % y del 400 %
4. **Verificación del contraste de color**: Comprueba todo el texto y los componentes de la interfaz
5. **Pruebas de indicadores de foco**: Asegúrate de que todos los elementos interactivos tengan estados de foco visibles

✅ **Empieza con Lighthouse**: Abre las herramientas de desarrollo del navegador, ejecuta una auditoría de accesibilidad de Lighthouse y usa los resultados para orientar las áreas en las que centrar las pruebas manuales.

### Herramientas de zoom y ampliación

¿Sabes cuando pellizcas la pantalla del teléfono para ampliar el texto porque es demasiado pequeño, o entrecierras los ojos para ver la pantalla del portátil bajo la luz del sol? Muchas personas usan herramientas de ampliación todos los días para poder leer el contenido. Entre ellas se encuentran las personas con baja visión, los adultos mayores y cualquiera que haya intentado leer un sitio web al aire libre.

Las tecnologías modernas de zoom han evolucionado y ya no se limitan a agrandar el contenido. Comprender cómo funcionan estas herramientas te ayudará a crear diseños adaptables que sigan siendo funcionales y atractivos con cualquier nivel de ampliación.

**Capacidades de zoom de los navegadores modernos:**
- **Zoom de página**: Escala proporcionalmente todo el contenido (texto, imágenes y diseño); este es el método recomendado
- **Zoom solo de texto**: Aumenta el tamaño de la fuente y mantiene el diseño original
- **Ampliación con pellizco**: Compatibilidad con el gesto móvil de ampliación temporal
- **Compatibilidad con navegadores**: Todos los navegadores modernos admiten un zoom de hasta el 500 % sin que se pierda la funcionalidad

**Software de ampliación especializado:**
- **Windows**: [Magnifier](https://support.microsoft.com/windows/use-magnifier-to-make-things-on-the-screen-easier-to-see-414948ba-8b1c-d3bd-8615-0e5e32204198) (integrado), [ZoomText](https://www.freedomscientific.com/training/zoomtext/getting-started/)
- **macOS/iOS**: [Zoom](https://www.apple.com/accessibility/mac/vision/) (integrado y con funciones avanzadas)

> ⚠️ **Consideración de diseño**: WCAG exige que el contenido siga siendo funcional al ampliarlo al 200 %. A este nivel, el desplazamiento horizontal debe ser mínimo y todos los elementos interactivos deben seguir siendo accesibles.

✅ **Pon a prueba tu diseño adaptable**: Amplía el navegador al 200 % y al 400 %. ¿Se adapta bien el diseño? ¿Puedes seguir accediendo a todas las funciones sin desplazarte demasiado?

## Herramientas modernas para probar la accesibilidad

Ahora que ya sabes cómo navegan por la web las personas que utilizan tecnologías de asistencia, exploremos las herramientas que te ayudan a crear y probar sitios web accesibles.

Piénsalo así: las herramientas automatizadas son excelentes para detectar problemas evidentes (como la falta de texto alternativo), mientras que las pruebas prácticas te ayudan a asegurarte de que tu sitio resulte cómodo de usar en la vida real. Juntas, te dan la confianza de que tus sitios funcionan para todo el mundo.

### Pruebas de contraste de color

Aquí tienes una buena noticia: el contraste de color es uno de los problemas de accesibilidad más habituales, pero también uno de los más fáciles de resolver. Un buen contraste beneficia a todo el mundo, desde las personas con discapacidad visual hasta quienes intentan leer en el teléfono en la playa.

**Requisitos de contraste de WCAG:**

| Tipo de texto | WCAG AA (mínimo) | WCAG AAA (mejorado) |
|-----------|-------------------|---------------------|
| **Texto normal** (menos de 18 pt) | Relación de contraste de 4.5:1 | Relación de contraste de 7:1 |
| **Texto grande** (18 pt o más, o 14 pt o más en negrita) | Relación de contraste de 3:1 | Relación de contraste de 4.5:1 |
| **Componentes de la interfaz** (botones, bordes de formularios) | Relación de contraste de 3:1 | Relación de contraste de 3:1 |

**Herramientas de prueba esenciales:**
- [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/) - Aplicación de escritorio con selector de color
- [Comprobador de contraste de WebAIM](https://webaim.org/resources/contrastchecker/) - Herramienta web con resultados instantáneos
- [Stark](https://www.getstark.co/) - Complemento para Figma, Sketch y Adobe XD
- [Colores accesibles](https://accessible-colors.com/) - Encuentra paletas de colores accesibles

✅ **Crea mejores paletas de colores**: Empieza con los colores de tu marca y usa comprobadores de contraste para crear variaciones accesibles. Documéntalas como tokens de color accesibles en tu sistema de diseño.

### Auditoría integral de accesibilidad

Las pruebas de accesibilidad más eficaces combinan varios métodos. Ninguna herramienta por sí sola lo detecta todo, así que crear una rutina de pruebas con distintos métodos garantiza una cobertura exhaustiva.

**Pruebas integradas en el navegador (incluidas en las herramientas de desarrollo):**
- **Chrome/Edge**: Auditoría de accesibilidad de Lighthouse y panel de accesibilidad
- **Firefox**: Inspector de accesibilidad con vista detallada en árbol
- **Safari**: Pestaña de auditoría en Web Inspector con simulación de VoiceOver

**Extensiones profesionales para pruebas:**
- [axe DevTools](https://www.deque.com/axe/devtools/) - Herramienta de pruebas automatizadas estándar del sector
- [WAVE](https://wave.webaim.org/extension/) - Información visual con errores resaltados
- [Accessibility Insights](https://accessibilityinsights.io/) - Suite integral de pruebas de Microsoft

**Integración con la línea de comandos y CI/CD:**
- [axe-core](https://github.com/dequelabs/axe-core) - Biblioteca de JavaScript para pruebas automatizadas
- [Pa11y](https://pa11y.org/) - Herramienta de pruebas de accesibilidad para la línea de comandos
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) - Evaluación automatizada de accesibilidad

> 🎯 **Objetivo de las pruebas**: Procura obtener una puntuación de accesibilidad de Lighthouse de 95 o más como punto de partida. Recuerda: las herramientas automatizadas solo detectan alrededor del 30-40 % de los problemas de accesibilidad; ¡las pruebas manuales siguen siendo esenciales!

### 🧠 **Comprueba tus habilidades de prueba: ¿Listo para encontrar problemas?**

**Veamos qué te parece hacer pruebas de accesibilidad:**
- ¿Qué método de prueba te parece más fácil de abordar ahora mismo?
- ¿Te imaginas usando únicamente la navegación con teclado durante un día entero?
- ¿Cuál es una barrera de accesibilidad que hayas encontrado personalmente en internet?

```mermaid
pie title "Accessibility Issues Caught by Different Methods"
    "Automated Tools" : 35
    "Manual Testing" : 40
    "User Feedback" : 25
```

> **Un impulso de confianza**: Los profesionales de pruebas de accesibilidad usan exactamente esta combinación de métodos. ¡Estás aprendiendo prácticas estándar del sector!

## Crear accesibilidad desde los cimientos

La clave para lograr la accesibilidad es integrarla en los cimientos desde el primer día. Sé que resulta tentador pensar «ya añadiré la accesibilidad más adelante», pero es como intentar añadir una rampa a una casa una vez construida. ¿Es posible? Sí. ¿Es fácil? No mucho.

Piensa en la accesibilidad como en la planificación de una casa: es mucho más fácil incluir la accesibilidad para sillas de ruedas en los planos arquitectónicos iniciales que adaptarlo todo después.

### Los principios POUR: los cimientos de la accesibilidad

Las Pautas de Accesibilidad para el Contenido Web (WCAG) se basan en cuatro principios fundamentales cuyas iniciales forman POUR. ¡No te preocupes, no son conceptos académicos aburridos! En realidad, son pautas prácticas para crear contenido que funcione para todo el mundo.

Cuando comprendas POUR, tomar decisiones de accesibilidad te resultará mucho más intuitivo. Es como tener una lista mental que guía tus decisiones de diseño. Veámoslo en detalle:

```mermaid
flowchart LR
    A[🔍 PERCEIVABLE<br/>Can users sense it?] --> B[🎮 OPERABLE<br/>Can users use it?]
    B --> C[📖 UNDERSTANDABLE<br/>Can users get it?]
    C --> D[💪 ROBUST<br/>Does it work everywhere?]
    
    A1[Alt text<br/>Captions<br/>Contrast] --> A
    B1[Keyboard access<br/>No seizures<br/>Time limits] --> B
    C1[Clear language<br/>Predictable<br/>Error help] --> C
    D1[Valid code<br/>Compatible<br/>Future-proof] --> D
    
    style A fill:#e1f5fe
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
```

**🔍 Perceptible**: La información debe presentarse de manera que los usuarios puedan percibirla mediante los sentidos que tengan disponibles

- Ofrece alternativas textuales para el contenido no textual (imágenes, videos y audio)
- Garantiza un contraste de color suficiente para todo el texto y los componentes de la interfaz
- Ofrece subtítulos y transcripciones para el contenido multimedia
- Diseña contenido que siga siendo funcional al ampliarlo hasta un 200 %
- Usa varias características sensoriales (no solo el color) para transmitir información

**🎮 Operable**: Todos los componentes de la interfaz deben poder utilizarse con los métodos de entrada disponibles

- Haz que todas las funciones sean accesibles mediante la navegación con teclado
- Da a los usuarios tiempo suficiente para leer e interactuar con el contenido
- Evita el contenido que pueda provocar convulsiones o trastornos vestibulares
- Ayuda a los usuarios a navegar con eficiencia mediante una estructura clara y puntos de referencia
- Asegúrate de que los elementos interactivos tengan un tamaño de destino adecuado (44px como mínimo)

**📖 Comprensible**: La información y el funcionamiento de la interfaz deben ser claros y comprensibles

- Usa un lenguaje claro y sencillo, adecuado para tu audiencia
- Asegúrate de que el contenido se presente y funcione de manera predecible y coherente
- Ofrece instrucciones y mensajes de error claros para los datos que introduzcan los usuarios
- Ayuda a los usuarios a comprender y corregir los errores en los formularios
- Organiza el contenido con un orden de lectura lógico y una jerarquía de información

**💪 Robusto**: El contenido debe funcionar de forma fiable con distintas tecnologías y dispositivos de asistencia

- **Usa HTML semántico y válido como base**
- **Garantiza la compatibilidad con las tecnologías de asistencia actuales y futuras**
- **Sigue los estándares web y las prácticas recomendadas para el marcado**
- **Haz pruebas en distintos navegadores, dispositivos y herramientas de asistencia**
- **Estructura el contenido para que siga funcionando adecuadamente si no se admiten las funciones avanzadas**

### 🎯 **Comprueba los principios POUR: afianza lo aprendido**

**Una breve reflexión sobre los fundamentos:**
- ¿Se te ocurre una función de un sitio web que incumpla cada principio POUR?
- ¿Qué principio te resulta más natural como desarrollador?
- ¿Cómo podrían estos principios mejorar el diseño para todo el mundo, no solo para los usuarios con discapacidades?

```mermaid
quadrantChart
    title POUR Principles Impact Matrix
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 Quick Wins
    quadrant-2 Major Projects
    quadrant-3 Consider Later
    quadrant-4 Strategic Focus
    
    Alt Text: [0.2, 0.9]
    Color Contrast: [0.3, 0.8]
    Semantic HTML: [0.4, 0.9]
    Keyboard Nav: [0.6, 0.8]
    ARIA Complex: [0.8, 0.7]
    Screen Reader Testing: [0.7, 0.6]
```

> **Recuerda**: Empieza por las mejoras de mayor impacto y menor esfuerzo. ¡El HTML semántico y el texto alternativo son las mejoras de accesibilidad que más aportan con menos esfuerzo!

## Crear un diseño visual accesible

El buen diseño visual y la accesibilidad van de la mano. Cuando diseñas teniendo en cuenta la accesibilidad, a menudo descubres que estas limitaciones conducen a soluciones más limpias y elegantes que benefician a todos los usuarios.

Exploremos cómo crear diseños visualmente atractivos que funcionen para todos, independientemente de sus capacidades visuales o de las condiciones en las que vean tu contenido.

### Estrategias de accesibilidad visual y del color

El color es un medio de comunicación poderoso, pero nunca debería ser la única forma de transmitir información importante. Diseñar sin depender solo del color crea experiencias más sólidas e inclusivas que funcionan en más situaciones.

**Diseñar teniendo en cuenta las diferencias en la percepción del color:**

Aproximadamente el 8 % de los hombres y el 0,5 % de las mujeres tienen algún tipo de diferencia en la percepción del color (a menudo llamada «daltonismo»). Los tipos más comunes son:
- **Deuteranopía**: Dificultad para distinguir el rojo y el verde
- **Protanopía**: El rojo se percibe más apagado
- **Tritanopía**: Dificultad para distinguir el azul y el amarillo (poco frecuente)

**Estrategias de color inclusivas:**

```css
/* ❌ Bad: Using only color to indicate status */
.error { color: red; }
.success { color: green; }

/* ✅ Good: Color plus icons and context */
.error {
  color: #d32f2f;
  border-left: 4px solid #d32f2f;
}
.error::before {
  content: "⚠️";
  margin-right: 8px;
}

.success {
  color: #2e7d32;
  border-left: 4px solid #2e7d32;
}
.success::before {
  content: "✅";
  margin-right: 8px;
}
```

**Más allá de los requisitos básicos de contraste:**
- Prueba tus elecciones de color con simuladores de daltonismo
- Usa patrones, texturas o formas junto con la codificación por colores
- Asegúrate de que los estados interactivos sigan siendo distinguibles sin color
- Considera cómo se ve tu diseño en el modo de alto contraste

✅ **Prueba la accesibilidad de tus colores**: Usa herramientas como [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/) para ver cómo se muestra tu sitio a usuarios con distintos tipos de percepción del color.

### Indicadores de foco y diseño de interacciones

Los indicadores de foco son el equivalente digital de un cursor: muestran a los usuarios de teclado dónde se encuentran en la página. Los indicadores de foco bien diseñados mejoran la experiencia de todos al hacer que las interacciones sean claras y predecibles.

**Prácticas recomendadas modernas para los indicadores de foco:**

```css
/* Enhanced focus styles that work across browsers */
button:focus-visible {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.25);
}

/* Remove focus outline for mouse users, preserve for keyboard users */
button:focus:not(:focus-visible) {
  outline: none;
}

/* Focus-within for complex components */
.card:focus-within {
  box-shadow: 0 0 0 3px rgba(74, 144, 164, 0.5);
  border-color: #4A90A4;
}

/* Ensure focus indicators meet contrast requirements */
.custom-focus:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 2px;
  box-shadow: 0 0 0 6px #000000;
}
```

**Requisitos de los indicadores de foco:**
- **Visibilidad**: Deben tener una relación de contraste de al menos 3:1 con los elementos circundantes
- **Grosor**: Un grosor mínimo de 2px alrededor de todo el elemento
- **Persistencia**: Deben permanecer visibles hasta que el foco se desplace a otro lugar
- **Distinción**: Deben ser visualmente diferentes de otros estados de la interfaz de usuario

> 💡 **Consejo de diseño**: Los indicadores de foco excelentes suelen combinar contorno, box-shadow y cambios de color para garantizar la visibilidad en distintos fondos y contextos.

✅ **Audita los indicadores de foco**: Recorre tu sitio web con la tecla Tab y anota qué elementos tienen indicadores de foco claros. ¿Hay alguno difícil de ver o que falte por completo?

### HTML semántico: la base de la accesibilidad

El HTML semántico es como darle a las tecnologías de asistencia un sistema GPS para tu sitio web. Cuando usas los elementos HTML adecuados para el propósito para el que fueron concebidos, básicamente proporcionas a los lectores de pantalla, los teclados y otras herramientas un mapa detallado que ayuda a los usuarios a navegar de forma eficaz.

Aquí tienes una analogía que a mí me hizo entenderlo todo: el HTML semántico es la diferencia entre una biblioteca bien organizada, con categorías claras y letreros útiles, y un almacén donde los libros están esparcidos al azar. Ambos lugares tienen los mismos libros, pero ¿en cuál preferirías intentar encontrar algo? ¡Exactamente!

```mermaid
flowchart TD
    A[🏠 HTML Document] --> B[📰 header]
    A --> C[🧭 nav]
    A --> D[📄 main]
    A --> E[📋 footer]
    
    B --> B1[h1: Site Name<br/>Logo & branding]
    C --> C1[ul: Navigation<br/>Primary links]
    D --> D1[article: Content<br/>section: Subsections]
    D --> D2[aside: Sidebar<br/>Related content]
    E --> E1[nav: Footer links<br/>Copyright info]
    
    D1 --> D1a[h1: Page title<br/>h2: Major sections<br/>h3: Subsections]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

**Bloques básicos de una estructura de página accesible:**

```html
<!-- Landmark elements provide page navigation structure -->
<header>
  <h1>Your Site Name</h1>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/home">Home</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/services">Services</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <header>
      <h1>Article Title</h1>
      <p>Published on <time datetime="2024-10-14">October 14, 2024</time></p>
    </header>
    
    <section>
      <h2>First Section</h2>
      <p>Content that relates to this section...</p>
    </section>
    
    <section>
      <h2>Second Section</h2>
      <p>More related content...</p>
    </section>
  </article>
  
  <aside>
    <h2>Related Links</h2>
    <nav aria-label="Related articles">
      <ul>
        <li><a href="/related-1">First related article</a></li>
        <li><a href="/related-2">Second related article</a></li>
      </ul>
    </nav>
  </aside>
</main>

<footer>
  <p>&copy; 2024 Your Site Name. All rights reserved.</p>
  <nav aria-label="Footer links">
    <ul>
      <li><a href="/privacy">Privacy Policy</a></li>
      <li><a href="/contact">Contact Us</a></li>
    </ul>
  </nav>
</footer>
```

**Por qué el HTML semántico transforma la accesibilidad:**

| Elemento semántico | Propósito | Beneficio para lectores de pantalla |
|------------------|---------|----------------------|
| `<header>` | Encabezado de página o sección | «Punto de referencia de banner»: navegación rápida a la parte superior |
| `<nav>` | Enlaces de navegación | «Punto de referencia de navegación»: lista de secciones de navegación |
| `<main>` | Contenido principal de la página | «Punto de referencia principal»: ir directamente al contenido |
| `<article>` | Contenido independiente | Anuncia los límites del artículo |
| `<section>` | Grupos de contenido temático | Proporciona estructura al contenido |
| `<aside>` | Contenido relacionado en la barra lateral | «Punto de referencia complementario» |
| `<footer>` | Pie de página o sección | «Punto de referencia de información del contenido» |

**Superpoderes de los lectores de pantalla con HTML semántico:**
- **Navegación por puntos de referencia**: Salta al instante entre las secciones principales de la página
- **Esquemas de encabezados**: Genera una tabla de contenidos a partir de la estructura de encabezados
- **Listas de elementos**: Crea listas de todos los enlaces, botones o controles de formulario
- **Comprensión del contexto**: Entiende las relaciones entre las secciones del contenido

> 🎯 **Prueba rápida**: Intenta navegar por tu sitio con un lector de pantalla usando los atajos para puntos de referencia (D para punto de referencia, H para encabezado, K para enlace en NVDA/JAWS). ¿La navegación tiene sentido?

### 🏗️ **Comprobación del dominio del HTML semántico: construir bases sólidas**

**Evaluemos tu comprensión de la semántica:**
- ¿Puedes identificar los puntos de referencia de una página web con solo mirar el HTML?
- ¿Cómo le explicarías a un amigo la diferencia entre `<section>` y `<div>`?
- ¿Qué es lo primero que comprobarías si un usuario de lector de pantalla informara de problemas de navegación?

```mermaid
stateDiagram-v2
    [*] --> UnsementicHTML: div soup
    UnsementicHTML --> SemanticHTML: Add landmarks
    SemanticHTML --> AccessibleHTML: Test with AT
    AccessibleHTML --> [*]: User success!
    
    note right of UnsementicHTML
        Screen readers lost
        Keyboard nav broken
    end note
    
    note right of AccessibleHTML
        Clear navigation
        Efficient browsing
    end note
```

> **Consejo profesional**: Un buen HTML semántico resuelve automáticamente alrededor del 70 % de los problemas de accesibilidad. ¡Domina esta base y estarás muy bien encaminado!

✅ **Audita tu estructura semántica**: Usa el panel de Accesibilidad de las herramientas de desarrollo de tu navegador para ver el árbol de accesibilidad y asegurarte de que tu marcado crea una estructura lógica.

### Jerarquía de encabezados: crear un esquema lógico del contenido

Los encabezados son absolutamente esenciales para el contenido accesible: son como la columna vertebral que lo mantiene todo unido. Los usuarios de lectores de pantalla dependen mucho de los encabezados para entender y recorrer tu contenido. Piensa en ello como si proporcionaras una tabla de contenidos para tu página.

**Esta es la regla de oro de los encabezados:**
Nunca te saltes niveles. Avanza siempre de forma lógica de `<h1>` a `<h2>` a `<h3>`, y así sucesivamente. ¿Recuerdas cuando hacías esquemas en la escuela? Es exactamente el mismo principio: no saltarías de «I. Idea principal» directamente a «C. Subpunto secundario» sin incluir antes «A. Subpunto», ¿verdad?

**Ejemplo de una estructura de encabezados perfecta:**

```html
<!-- ✅ Excellent: Logical, hierarchical progression -->
<main>
  <h1>Complete Guide to Web Accessibility</h1>
  
  <section>
    <h2>Understanding Screen Readers</h2>
    <p>Introduction to screen reader technology...</p>
    
    <h3>Popular Screen Reader Software</h3>
    <p>NVDA, JAWS, and VoiceOver comparison...</p>
    
    <h3>Testing with Screen Readers</h3>
    <p>Step-by-step testing instructions...</p>
  </section>
  
  <section>
    <h2>Color and Contrast Guidelines</h2>
    <p>Designing with sufficient contrast...</p>
    
    <h3>WCAG Contrast Requirements</h3>
    <p>Understanding the different contrast levels...</p>
    
    <h3>Testing Tools and Techniques</h3>
    <p>Tools for verifying contrast ratios...</p>
  </section>
</main>
```

```html
<!-- ❌ Problematic: Skipping levels, inconsistent structure -->
<h1>Page Title</h1>
<h3>Subsection</h3> <!-- Skipped h2 -->
<h2>This should come before h3</h2>
<h1>Another main heading?</h1> <!-- Multiple h1s -->
```

**Prácticas recomendadas para encabezados:**
- **Un `<h1>` por página**: Normalmente, el título principal de la página o el encabezado del contenido principal
- **Progresión lógica**: Nunca te saltes niveles (h1 → h2 → h3, no h1 → h3)
- **Contenido descriptivo**: Haz que los encabezados tengan sentido cuando se lean fuera de contexto
- **Estilo visual con CSS**: Usa CSS para la apariencia y los niveles HTML para la estructura

**Estadísticas de navegación con lectores de pantalla:**
- El 68 % de los usuarios de lectores de pantalla navega por encabezados ([encuesta de WebAIM](https://webaim.org/projects/screenreadersurvey9/#finding))
- Los usuarios esperan encontrar un esquema lógico de encabezados
- Los encabezados ofrecen la forma más rápida de entender la estructura de la página

> 💡 **Consejo profesional**: Usa extensiones del navegador como «HeadingsMap» para visualizar la estructura de encabezados. Debería leerse como una tabla de contenidos bien organizada.

✅ **Prueba la estructura de encabezados**: Usa la navegación por encabezados de un lector de pantalla (la tecla H en NVDA) para recorrerlos. ¿La progresión cuenta la historia de tu contenido de forma lógica?

### Técnicas avanzadas de accesibilidad visual

Más allá de los aspectos básicos del contraste y el color, hay técnicas sofisticadas que ayudan a crear experiencias visuales verdaderamente inclusivas. Estos métodos garantizan que tu contenido funcione en distintas condiciones de visualización y con tecnologías de asistencia.

**Estrategias esenciales de comunicación visual:**

- **Retroalimentación multimodal**: Combina señales visuales, textuales y, a veces, auditivas
- **Divulgación progresiva**: Presenta la información en fragmentos fáciles de asimilar
- **Patrones de interacción coherentes**: Usa convenciones familiares de la interfaz de usuario
- **Tipografía adaptable**: Ajusta el tamaño del texto adecuadamente en los distintos dispositivos
- **Estados de carga y error**: Proporciona comentarios claros para todas las acciones del usuario

**Utilidades CSS para mejorar la accesibilidad:**

```css
/* Screen reader only text - visually hidden but accessible */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Skip link for keyboard navigation */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #000000;
  color: #ffffff;
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: top 0.3s ease;
  z-index: 1000;
}

.skip-link:focus {
  top: 6px;
}

/* Reduced motion respect */
@media (prefers-reduced-motion: reduce) {
  .skip-link {
    transition: none;
  }
  
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .button {
    border: 2px solid;
  }
}
```

> 🎯 **Patrón de accesibilidad**: El «enlace para saltar al contenido» es esencial para los usuarios de teclado. Debe ser el primer elemento enfocable de la página y llevar directamente al área del contenido principal.

✅ **Implementa la navegación para saltar al contenido**: Añade enlaces para saltar al contenido en tus páginas y pruébalos pulsando Tab en cuanto se cargue la página. Deberían aparecer y permitirte ir directamente al contenido principal.

## Crear textos de enlace significativos

Los enlaces son básicamente las autopistas de la web, pero un texto de enlace mal redactado es como tener señales de tráfico que solo dicen «Lugar» en vez de «Centro de Chicago». No es muy útil, ¿verdad?

Esto me dejó asombrado cuando lo aprendí por primera vez: los lectores de pantalla pueden extraer todos los enlaces de una página y mostrarlos en una gran lista. Imagina que alguien te entregara un directorio con todos los enlaces de tu página. ¿Tendría sentido cada uno por sí solo? ¡Esa es la prueba que debe superar el texto de tus enlaces!

### Comprender los patrones de navegación por enlaces

Los lectores de pantalla ofrecen potentes funciones de navegación por enlaces que dependen de textos de enlace bien redactados:

**Métodos de navegación por enlaces:**
- **Lectura secuencial**: Los enlaces se leen en contexto, como parte del flujo del contenido
- **Generación de listas de enlaces**: Todos los enlaces de la página se recopilan en un directorio que permite hacer búsquedas
- **Navegación rápida**: Salta entre enlaces usando atajos de teclado (K en NVDA)
- **Función de búsqueda**: Encuentra enlaces específicos escribiendo parte del texto

**Por qué importa el contexto:**
Cuando los usuarios de lectores de pantalla generan una lista de enlaces, ven algo como esto:
- «Descargar informe»
- «Más información»
- «Haz clic aquí»
- «Política de privacidad»
- «Haz clic aquí»

¡Solo dos de estos enlaces proporcionan información útil cuando se leen fuera de contexto!

> 📊 **Impacto en los usuarios**: Los usuarios de lectores de pantalla recorren las listas de enlaces para entender rápidamente el contenido de la página. Los textos de enlace genéricos les obligan a volver al contexto de cada enlace, lo que ralentiza considerablemente su navegación.

### Errores comunes en los textos de enlace que debes evitar

Entender qué no funciona te ayuda a reconocer y corregir problemas de accesibilidad en el contenido existente.

**❌ Textos de enlace genéricos que no aportan contexto:**

```html
<!-- Meaningless when read from a link list -->
<p>Our sustainability efforts are detailed in our recent report. 
   <a href="/sustainability-2024.pdf">Click here</a> to view it.</p>

<!-- Repeated generic text throughout the page -->
<div class="article-card">
  <h3>Web Accessibility Guide</h3>
  <p>Learn the fundamentals...</p>
  <a href="/accessibility-guide">Read more</a>
</div>
<div class="article-card">
  <h3>Color Contrast Tips</h3>
  <p>Improve your design...</p>
  <a href="/color-contrast">Read more</a>
</div>

<!-- URLs as link text (difficult for screen readers to announce) -->
<p>Visit https://www.w3.org/WAI/WCAG21/quickref/ for WCAG guidelines.</p>

<!-- Vague action words -->
<a href="/contact">Go</a> | <a href="/about">See</a> | <a href="/help">View</a>
```

**Por qué fallan estos patrones:**
- **«Haz clic aquí»** no informa a los usuarios sobre el destino
- **«Leer más»** repetido varias veces genera confusión
- **Las URL sin formato** son difíciles de pronunciar con claridad para los lectores de pantalla
- **Las palabras sueltas** como «Ir» o «Ver» carecen de contexto descriptivo

### Redactar excelentes textos de enlace

Los textos de enlace descriptivos benefician a todos: los usuarios que ven la pantalla pueden recorrer rápidamente los enlaces y los usuarios de lectores de pantalla entienden los destinos de inmediato.

**✅ Ejemplos de textos de enlace claros y descriptivos:**

```html
<!-- Descriptive text that explains the destination -->
<p>Our comprehensive <a href="/sustainability-2024.pdf">2024 sustainability report (PDF, 2.1MB)</a> details our environmental initiatives.</p>

<!-- Specific, unique link text for each card -->
<div class="article-card">
  <h3>Web Accessibility Guide</h3>
  <p>Learn the fundamentals of inclusive design...</p>
  <a href="/accessibility-guide">Read our complete web accessibility guide</a>
</div>
<div class="article-card">
  <h3>Color Contrast Tips</h3>
  <p>Improve your design with better color choices...</p>
  <a href="/color-contrast">Explore color contrast best practices</a>
</div>

<!-- Meaningful text instead of raw URLs -->
<p>The <a href="https://www.w3.org/WAI/WCAG21/quickref/">WCAG 2.1 Quick Reference guide</a> provides comprehensive accessibility guidelines.</p>

<!-- Descriptive action links -->
<a href="/contact">Contact our support team</a> | 
<a href="/about">About our company</a> | 
<a href="/help">Get help with your account</a>
```

**Prácticas recomendadas para los textos de enlace:**
- **Sé específico**: «Descargar el informe financiero trimestral» en lugar de «Descargar»
- **Incluye el tipo y el tamaño del archivo**: «(PDF, 1,2 MB)» para los archivos descargables
- **Indica si los enlaces se abren en otra ventana**: «(se abre en una ventana nueva)» cuando corresponda
- **Usa un lenguaje activo**: «Contáctanos» en lugar de «Página de contacto»
- **Sé conciso**: Cuando sea posible, intenta usar entre 2 y 8 palabras

### Patrones avanzados de accesibilidad para enlaces

A veces, las limitaciones del diseño visual o los requisitos técnicos necesitan soluciones especiales. Aquí tienes técnicas sofisticadas para situaciones complejas habituales:

**Usar ARIA para proporcionar más contexto:**

```html
<!-- When button text must be short but needs more context -->
<a href="/report.pdf" 
   aria-label="Download 2024 annual financial report, PDF format, 2.3MB">
  Download Report
</a>

<!-- When the full context comes from surrounding content -->
<h3 id="sustainability-heading">Sustainability Initiative</h3>
<p>Our efforts to reduce environmental impact...</p>
<a href="/sustainability-details" 
   aria-labelledby="sustainability-heading"
   aria-describedby="sustainability-summary">
  Learn more
</a>
<p id="sustainability-summary">Detailed breakdown of our 2024 environmental goals and achievements</p>
```

**Indicar tipos de archivo y destinos externos:**

```html
<!-- Method 1: Include information in visible link text -->
<a href="/annual-report.pdf">
  Download our 2024 annual report (PDF, 2.3MB)
</a>

<!-- Method 2: Use screen reader-only text for file details -->
<a href="/annual-report.pdf">
  Download our 2024 annual report
  <span class="sr-only">(PDF format, 2.3MB)</span>
</a>

<!-- Method 3: External link indication -->
<a href="https://example.com" 
   target="_blank" 
   aria-describedby="external-link-warning">
  Visit external resource
</a>
<span id="external-link-warning" class="sr-only">
  (opens in new window)
</span>

<!-- Method 4: Using CSS for visual indicators -->
<a href="https://example.com" class="external-link">
  External resource
</a>
```

```css
/* Visual indicator for external links */
.external-link::after {
  content: " ↗";
  font-size: 0.8em;
  color: #666;
}

/* Screen reader announcement for external links */
.external-link::before {
  content: "External link: ";
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
```

> ⚠️ **Importante**: Cuando uses `target="_blank"`, informa siempre a los usuarios de que el enlace se abre en una ventana o pestaña nueva. Los cambios de navegación inesperados pueden desorientar.

✅ **Prueba el contexto de tus enlaces**: Usa las herramientas de desarrollo de tu navegador para generar una lista de todos los enlaces de tu página. ¿Puedes entender el propósito de cada enlace sin ningún contexto alrededor?

## ARIA: potenciar la accesibilidad del HTML

[Aplicaciones de Internet enriquecidas y accesibles (ARIA)](https://developer.mozilla.org/docs/Web/Accessibility/ARIA) es como disponer de un traductor universal entre tus complejas aplicaciones web y las tecnologías de asistencia. Cuando el HTML por sí solo no puede expresar todo lo que hacen tus componentes interactivos, ARIA interviene para llenar esos vacíos.

Me gusta pensar en ARIA como un conjunto de anotaciones útiles que se añaden al HTML, algo parecido a las acotaciones de un guion teatral que ayudan a los actores a entender sus papeles y relaciones.

**Esta es la regla más importante sobre ARIA**: Usa siempre primero HTML semántico y luego añade ARIA para mejorarlo. Piensa en ARIA como un condimento, no como el plato principal. Debe aclarar y mejorar la estructura de tu HTML, nunca sustituirla. ¡Asegúrate primero de establecer bien esa base!

### Implementación estratégica de ARIA

ARIA es potente, pero un gran poder conlleva una gran responsabilidad. Un uso incorrecto de ARIA puede empeorar la accesibilidad más que no usar ARIA en absoluto. Aquí te explicamos cuándo y cómo usarlo de forma eficaz:

**✅ Usa ARIA cuando:**
- Crees widgets interactivos personalizados (acordeones, pestañas, carruseles)
- Crees contenido dinámico que cambie sin recargar la página
- Proporciones contexto adicional para relaciones complejas de la interfaz de usuario
- Indiques estados de carga o actualizaciones de contenido en vivo
- Crees interfaces similares a aplicaciones con controles personalizados

**❌ Evita ARIA cuando:**
- Los elementos HTML estándar ya proporcionen la semántica necesaria
- No estés seguro de cómo implementarlo correctamente
- Duplique información que ya proporciona el HTML semántico
- No hayas probado con tecnologías de asistencia reales

> 🎯 **Regla de oro de ARIA**: «No cambies la semántica a menos que sea absolutamente necesario, garantiza siempre la accesibilidad mediante teclado y prueba con tecnologías de asistencia reales».

**Las cinco categorías de ARIA:**

1. **Roles**: ¿Qué es este elemento? (`button`, `tab`, `dialog`)
2. **Propiedades**: ¿Qué características tiene? (`aria-required`, `aria-haspopup`)
3. **Estados**: ¿Cuál es su estado actual? (`aria-expanded`, `aria-checked`)
4. **Puntos de referencia**: ¿Dónde se encuentra dentro de la estructura de la página? (`banner`, `navigation`, `main`)
5. **Regiones dinámicas**: ¿Cómo se deben anunciar los cambios? (`aria-live`, `aria-atomic`)

### Patrones ARIA esenciales para aplicaciones web modernas

Estos patrones resuelven los desafíos de accesibilidad más comunes en las aplicaciones web interactivas:

**Cómo nombrar y describir elementos:**

```html
<!-- aria-label: Provides accessible name when visible text isn't sufficient -->
<button aria-label="Close newsletter subscription dialog">×</button>

<!-- aria-labelledby: References existing text as the accessible name -->
<section aria-labelledby="news-heading">
  <h2 id="news-heading">Latest News</h2>
  <!-- news content -->
</section>

<!-- aria-describedby: Links to additional descriptive text -->
<input type="password" 
       aria-describedby="pwd-requirements pwd-strength"
       required>
<div id="pwd-requirements">
  Password must contain at least 8 characters, including uppercase, lowercase, and numbers.
</div>
<div id="pwd-strength" aria-live="polite">
  <!-- Dynamic password strength indicator -->
</div>
```

**Regiones dinámicas para contenido dinámico:**

```html
<!-- Polite announcements (don't interrupt current speech) -->
<div aria-live="polite" id="status-updates">
  <!-- Status messages appear here -->
</div>

<!-- Assertive announcements (interrupt and announce immediately) -->
<div aria-live="assertive" id="urgent-alerts">
  <!-- Error messages and critical alerts -->
</div>

<!-- Loading states with live regions -->
<button id="submit-btn" aria-describedby="loading-status">
  Submit Application
</button>
<div id="loading-status" aria-live="polite" aria-atomic="true">
  <!-- "Processing your application..." appears here -->
</div>
```

**Ejemplo de widget interactivo (acordeón):**

```html
<div class="accordion">
  <h3>
    <button aria-expanded="false" 
            aria-controls="panel-1" 
            id="accordion-trigger-1"
            class="accordion-trigger">
      Accessibility Guidelines
    </button>
  </h3>
  <div id="panel-1" 
       role="region"
       aria-labelledby="accordion-trigger-1" 
       hidden>
    <p>WCAG 2.1 provides comprehensive guidelines...</p>
  </div>
</div>
```

```javascript
// JavaScript to manage accordion state
function toggleAccordion(trigger) {
  const panel = document.getElementById(trigger.getAttribute('aria-controls'));
  const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
  
  // Toggle states
  trigger.setAttribute('aria-expanded', !isExpanded);
  panel.hidden = isExpanded;
  
  // Announce change to screen readers
  const status = document.getElementById('status-updates');
  status.textContent = isExpanded ? 'Section collapsed' : 'Section expanded';
}
```

### Prácticas recomendadas para implementar ARIA

ARIA es potente, pero requiere una implementación cuidadosa. Seguir estas pautas ayuda a garantizar que ARIA mejore la accesibilidad en lugar de obstaculizarla:

**🛡️ Principios básicos:**

```mermaid
flowchart TD
    A[🚀 Start with semantic HTML] --> B{Does HTML provide needed semantics?}
    B -->|Yes| C[✅ Use HTML only]
    B -->|No| D[Consider ARIA enhancement]
    D --> E{Can you achieve it with simpler means?}
    E -->|Yes| F[🔄 Simplify approach]
    E -->|No| G[📝 Implement ARIA carefully]
    G --> H[🧪 Test with real AT]
    H --> I{Works as expected?}
    I -->|No| J[🔧 Debug and fix]
    I -->|Yes| K[✅ Success!]
    J --> H
    F --> C
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style K fill:#e8f5e8
    style G fill:#fff3e0
    style H fill:#f3e5f5
```

1. **Primero, HTML semántico**: Prefiere siempre `<button>` en lugar de `<div role="button">`
2. **No rompas la semántica**: Nunca sobrescribas el significado existente de HTML (evita `<h1 role="button">`)
3. **Mantén la accesibilidad con teclado**: Todos los elementos ARIA interactivos deben ser completamente accesibles con el teclado
4. **Prueba con usuarios reales**: La compatibilidad con ARIA varía significativamente entre las tecnologías de asistencia
5. **Empieza de forma sencilla**: Es más probable que las implementaciones complejas de ARIA tengan errores

**🔍 Flujo de pruebas:**

```mermaid
graph TD
    A[Write ARIA code] --> B[Validate HTML]
    B --> C[Test with keyboard only]
    C --> D[Test with screen reader]
    D --> E[Test across browsers]
    E --> F{Issues found?}
    F -->|Yes| G[Fix and re-test]
    F -->|No| H[Implementation complete]
    G --> B
```

**🚫 Errores comunes de ARIA que debes evitar:**

- **Información contradictoria**: No contradigas la semántica de HTML
- **Exceso de etiquetas**: Demasiada información ARIA abruma a los usuarios
- **ARIA estática**: No olvides actualizar los estados ARIA cuando cambie el contenido
- **Implementaciones sin probar**: ARIA que funciona en teoría, pero falla en la práctica
- **Falta de compatibilidad con el teclado**: Roles ARIA sin interacciones de teclado correspondientes

> 💡 **Recursos de prueba**: Usa herramientas como el [comprobador de accesibilidad](https://github.com/IBMa/equal-access) de IBM para validar ARIA automáticamente, pero prueba siempre con lectores de pantalla reales para obtener una experiencia completa.

### 🎭 **Evaluación de conocimientos de ARIA: ¿Listo para interacciones complejas?**

**Evalúa tu confianza en ARIA:**
- ¿Cuándo elegirías ARIA en lugar de HTML semántico? (Pista: ¡casi nunca!)
- ¿Puedes explicar por qué `<div role="button">` suele ser peor que `<button>`?
- ¿Qué es lo más importante que debes recordar sobre las pruebas de ARIA?

```mermaid
pie title "Common ARIA Usage Patterns"
    "Labels & Descriptions" : 40
    "Live Regions" : 25
    "Widget States" : 20
    "Complex Controls" : 15
```

> **Idea clave**: La mayor parte del uso de ARIA consiste en etiquetar y describir elementos. ¡Los patrones de widgets complejos son mucho menos comunes de lo que podrías pensar!

✅ **Aprende de los expertos**: Consulta la [Guía de prácticas de autoría de ARIA](https://w3c.github.io/aria-practices/) para ver patrones probados en la práctica e implementaciones de widgets interactivos complejos.

## Cómo hacer accesibles las imágenes y los medios

El contenido visual y de audio son partes esenciales de las experiencias web modernas, pero pueden crear barreras si no se implementan con cuidado. El objetivo es garantizar que la información y el impacto emocional de tus medios lleguen a todos los usuarios. Una vez que le tomes el ritmo, se volverá algo natural.

Los distintos tipos de medios requieren diferentes enfoques de accesibilidad. Es como cocinar: no tratarías un pescado delicado igual que un buen bistec. Comprender estas diferencias te ayuda a elegir la solución adecuada para cada situación.

### Accesibilidad estratégica de las imágenes

Cada imagen de tu sitio web cumple una función. Comprender esa función te ayuda a escribir mejores textos alternativos y a crear experiencias más inclusivas.

**Los cuatro tipos de imágenes y sus estrategias de texto alternativo:**

**Imágenes informativas**: transmiten información importante:
```html
<img src="chart.png" alt="Sales increased 25% from Q1 to Q2 2024">
```

**Imágenes decorativas**: son puramente visuales y carecen de valor informativo:
```html
<img src="decorative-border.png" alt="" role="presentation">
```

**Imágenes funcionales**: sirven como botones o controles:
```html
<button>
  <img src="search-icon.svg" alt="Search">
</button>
```

**Imágenes complejas**: gráficos, diagramas e infografías:
```html
<img src="complex-chart.png" alt="Quarterly sales data" aria-describedby="chart-description">
<div id="chart-description">
  <p>Detailed description: Sales data shows a steady increase across all quarters...</p>
</div>
```

### Accesibilidad de video y audio

**Requisitos para el video:**
- **Subtítulos**: Versión en texto del contenido hablado y los efectos de sonido
- **Audiodescripciones**: Narración de los elementos visuales para usuarios ciegos
- **Transcripciones**: Versión en texto completo de todo el contenido de audio y visual

```html
<video controls>
  <source src="video.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
  <track kind="descriptions" src="descriptions.vtt" srclang="en" label="Audio descriptions">
</video>
```

**Requisitos para el audio:**
- **Transcripciones**: Versión en texto de todo el contenido hablado
- **Indicadores visuales**: Para contenido solo de audio, proporciona señales visuales

### Técnicas modernas para imágenes

**Uso de CSS para imágenes decorativas:**
```css
.hero-section {
  background-image: url('decorative-hero.jpg');
  /* Decorative images in CSS don't need alt text */
}
```

**Imágenes adaptables con accesibilidad:**
```html
<picture>
  <source media="(min-width: 800px)" srcset="large-chart.png">
  <source media="(min-width: 400px)" srcset="medium-chart.png">
  <img src="small-chart.png" alt="Website traffic increased 40% after accessibility improvements">
</picture>
```

✅ **Prueba la accesibilidad de las imágenes**: Usa un lector de pantalla para recorrer una página con imágenes. ¿Recibes suficiente información para comprender el contenido?

## Navegación con teclado y gestión del foco

Muchos usuarios navegan por la web exclusivamente con el teclado. Entre ellos se encuentran personas con discapacidades motrices, usuarios avanzados que encuentran el teclado más rápido que el ratón y cualquiera cuyo ratón haya dejado de funcionar. Asegurarse de que tu sitio funcione bien con el teclado es esencial y, a menudo, lo hace más eficiente para todos.

```mermaid
flowchart LR
    A[⌨️ Keyboard Navigation] --> B[Tab Order]
    A --> C[Focus Indicators]
    A --> D[Skip Links]
    A --> E[Keyboard Shortcuts]
    
    B --> B1[Logical sequence<br/>All interactive elements<br/>No tab traps]
    C --> C1[Visible outlines<br/>High contrast<br/>Clear boundaries]
    D --> D1[Skip to main<br/>Skip to nav<br/>Bypass repetitive]
    E --> E1[Escape to close<br/>Enter to activate<br/>Arrows in groups]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Patrones esenciales de navegación con teclado

**Interacciones de teclado estándar:**
- **Tab**: Mover el foco hacia delante entre los elementos interactivos
- **Shift + Tab**: Mover el foco hacia atrás
- **Enter**: Activar botones y enlaces
- **Space**: Activar botones y marcar casillas
- **Teclas de flecha**: Navegar dentro de grupos de componentes (botones de opción, menús)
- **Escape**: Cerrar ventanas modales, menús desplegables o cancelar operaciones

### Prácticas recomendadas para gestionar el foco

**Indicadores de foco visibles:**
```css
/* Ensure focus is always visible */
button:focus-visible {
  outline: 2px solid #4A90A4;
  outline-offset: 2px;
}

/* Custom focus styles for different components */
.card:focus-within {
  box-shadow: 0 0 0 3px rgba(74, 144, 164, 0.5);
}
```

**Enlaces para saltar al contenido y navegar de forma eficiente:**
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
<a href="#navigation" class="skip-link">Skip to navigation</a>

<nav id="navigation">
  <!-- navigation content -->
</nav>
<main id="main-content">
  <!-- main content -->
</main>
```

**Orden de tabulación adecuado:**
```html
<!-- Use semantic HTML for natural tab order -->
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" tabindex="0">
  
  <label for="email">Email:</label>
  <input type="email" id="email" tabindex="0">
  
  <button type="submit" tabindex="0">Submit</button>
</form>
```

### Mantener el foco dentro de ventanas modales

Al abrir diálogos modales, el foco debe permanecer dentro del modal:

```javascript
// Modern focus trap implementation
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
    
    if (e.key === 'Escape') {
      closeModal();
    }
  });
  
  // Focus first element when modal opens
  firstElement.focus();
}
```

✅ **Prueba la navegación con teclado**: Intenta recorrer tu sitio web usando solo la tecla Tab. ¿Puedes llegar a todos los elementos interactivos? ¿El orden del foco es lógico? ¿Los indicadores de foco son claramente visibles?

## Accesibilidad de formularios

Los formularios son fundamentales para la interacción del usuario y requieren especial atención en cuanto a la accesibilidad.

### Asociación entre etiquetas y controles de formulario

**Todos los controles de formulario necesitan una etiqueta:**
```html
<!-- Explicit labeling (preferred) -->
<label for="username">Username:</label>
<input type="text" id="username" name="username" required>

<!-- Implicit labeling -->
<label>
  Password:
  <input type="password" name="password" required>
</label>

<!-- Using aria-label when visual label isn't desired -->
<input type="search" aria-label="Search products" placeholder="Search...">
```

### Gestión de errores y validación

**Mensajes de error accesibles:**
```html
<label for="email">Email Address:</label>
<input type="email" id="email" name="email" 
       aria-describedby="email-error" 
       aria-invalid="true" required>
<div id="email-error" role="alert">
  Please enter a valid email address
</div>
```

**Prácticas recomendadas para validar formularios:**
- Usa `aria-invalid` para indicar los campos no válidos
- Proporciona mensajes de error claros y específicos
- Usa `role="alert"` para anunciar errores importantes
- Muestra los errores tanto inmediatamente como al enviar el formulario

### Conjuntos de campos y agrupación

**Agrupa los controles de formulario relacionados:**
```html
<fieldset>
  <legend>Shipping Address</legend>
  <label for="street">Street Address:</label>
  <input type="text" id="street" name="street">
  
  <label for="city">City:</label>
  <input type="text" id="city" name="city">
</fieldset>

<fieldset>
  <legend>Preferred Contact Method</legend>
  <input type="radio" id="contact-email" name="contact" value="email">
  <label for="contact-email">Email</label>
  
  <input type="radio" id="contact-phone" name="contact" value="phone">
  <label for="contact-phone">Phone</label>
</fieldset>
```

## Tu recorrido hacia la accesibilidad: puntos clave

¡Felicitaciones! Acabas de adquirir los conocimientos básicos para crear experiencias web verdaderamente inclusivas. ¡Es algo muy emocionante! La accesibilidad web no consiste solo en marcar casillas de cumplimiento: se trata de reconocer las diversas formas en que las personas interactúan con el contenido digital y diseñar para esa maravillosa complejidad.

Ahora formas parte de una comunidad cada vez mayor de desarrolladores que entienden que un buen diseño funciona para todos. ¡Te damos la bienvenida!

**🎯 Tu kit de herramientas de accesibilidad ahora incluye:**

| Principio básico | Implementación | Impacto |
|----------------|----------------|---------|
| **Fundamentos de HTML semántico** | Usa los elementos HTML adecuados para el propósito para el que fueron diseñados | Los lectores de pantalla pueden navegar de forma eficiente y los teclados funcionan automáticamente |
| **Diseño visual inclusivo** | Contraste suficiente, uso significativo del color e indicadores de foco visibles | Claridad para todos y en cualquier condición de iluminación |
| **Contenido descriptivo** | Texto significativo en los enlaces, texto alternativo y encabezados | Los usuarios comprenden el contenido sin contexto visual |
| **Accesibilidad mediante teclado** | Orden de tabulación, atajos de teclado y gestión del foco | Accesibilidad motriz y eficiencia para usuarios avanzados |
| **Mejoras con ARIA** | Uso estratégico para cubrir brechas semánticas | Las aplicaciones complejas funcionan con tecnologías de asistencia |
| **Pruebas exhaustivas** | Herramientas automatizadas + verificación manual + pruebas con usuarios reales | Detectar problemas antes de que afecten a los usuarios |

**🚀 Próximos pasos:**

1. **Incorpora la accesibilidad a tu flujo de trabajo**: Haz que las pruebas sean una parte natural de tu proceso de desarrollo
2. **Aprende de usuarios reales**: Busca comentarios de personas que usan tecnologías de asistencia
3. **Mantente al día**: Las técnicas de accesibilidad evolucionan junto con las nuevas tecnologías y los estándares
4. **Promueve la inclusión**: Comparte tus conocimientos y haz de la accesibilidad una prioridad del equipo

> 💡 **Recuerda**: Las limitaciones de accesibilidad suelen dar lugar a soluciones innovadoras y elegantes que benefician a todos. Los rebajes en las aceras, los subtítulos y los controles de voz empezaron como funciones de accesibilidad y acabaron convirtiéndose en mejoras de uso general.

**El argumento comercial es clarísimo**: Los sitios web accesibles llegan a más usuarios, se posicionan mejor en los motores de búsqueda, tienen menores costos de mantenimiento y evitan riesgos legales. Pero, sinceramente, el verdadero motivo para preocuparse por la accesibilidad va mucho más allá. Los sitios web accesibles representan los mejores valores de la web: apertura, inclusión y la idea de que todos merecen tener el mismo acceso a la información.

Ahora tienes las herramientas para construir la web inclusiva del futuro. Cada sitio accesible que creas hace de internet un lugar más acogedor para todos. ¡Es algo increíble cuando lo piensas!

## Recursos adicionales

Continúa tu aprendizaje sobre accesibilidad con estos recursos esenciales:

**📚 Estándares y directrices oficiales:**
- [Directrices WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/) - El estándar oficial de accesibilidad con una guía de referencia rápida
- [Guía de prácticas de autoría de ARIA](https://w3c.github.io/aria-practices/) - Patrones completos para widgets interactivos
- [Directrices de WebAIM](https://webaim.org/) - Orientación práctica sobre accesibilidad, apta para principiantes

**🛠️ Herramientas y recursos de pruebas:**
- [axe DevTools](https://www.deque.com/axe/devtools/) - Pruebas de accesibilidad estándar de la industria
- [Lista de verificación del Proyecto A11y](https://www.a11yproject.com/checklist/) - Verificación de accesibilidad paso a paso
- [Accessibility Insights](https://accessibilityinsights.io/) - Suite completa de pruebas de Microsoft
- [Color Oracle](https://colororacle.org/) - Simulador de daltonismo para probar diseños

**🎓 Aprendizaje y comunidad:**
- [Encuesta de lectores de pantalla de WebAIM](https://webaim.org/projects/screenreadersurvey9/) - Preferencias y comportamientos de usuarios reales
- [Componentes inclusivos](https://inclusive-components.design/) - Patrones modernos de componentes accesibles
- [A11y Coffee](https://a11y.coffee/) - Consejos e ideas rápidas sobre accesibilidad
- [Iniciativa de Accesibilidad Web (WAI)](https://www.w3.org/WAI/) - Recursos completos sobre accesibilidad del W3C

**🎥 Aprendizaje práctico:**
- [Guía para desarrolladores sobre accesibilidad](https://www.accessibility-developer-guide.com/) - Orientación práctica para la implementación
- [Deque University](https://dequeuniversity.com/) - Cursos profesionales de capacitación en accesibilidad

## Desafío de GitHub Copilot Agent 🚀

Usa el modo Agent para completar el siguiente desafío:

**Descripción:** Crea un componente de diálogo modal accesible que demuestre una gestión adecuada del foco, atributos ARIA y patrones de navegación con teclado.

**Instrucción:** Crea un componente completo de diálogo modal con HTML, CSS y JavaScript que incluya: una gestión adecuada del foco para mantenerlo dentro del modal, cierre con la tecla ESC, cierre al hacer clic fuera, atributos ARIA para lectores de pantalla e indicadores de foco visibles. El modal debe contener un formulario con etiquetas y gestión de errores adecuadas. Asegúrate de que el componente cumpla con los estándares WCAG 2.1 AA.


## 🚀 Desafío

Toma este HTML y reescríbelo para que sea lo más accesible posible, aplicando las estrategias que has aprendido.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Turtle Ipsum - The World's Premier Turtle Fan Club</title>
    <link href='../assets/style.css' rel='stylesheet' type='text/css'>
  </head>
  <body>
    <header class="site-header">
      <h1 class="site-title">Turtle Ipsum</h1>
      <p class="site-subtitle">The World's Premier Turtle Fan Club</p>
    </header>
    
    <nav class="main-nav" aria-label="Main navigation">
      <h2 class="nav-header">Resources</h2>
      <ul class="nav-list">
        <li><a href="https://www.youtube.com/watch?v=CMNry4PE93Y">"I like turtles" video</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Turtle">Basic turtle information</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Turtles_(chocolate)">Chocolate turtles candy</a></li>
      </ul>
    </nav>
    
    <main class="main-content">
      <article>
        <h1>Welcome to Turtle Ipsum</h1>
        <p class="intro">
          <a href="/about">Learn more about our turtle community</a> and discover fascinating facts about these amazing creatures.
        </p>
        <p class="article-text">
          Turtle ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </article>
    </main>
    
    <footer class="footer">
      <section class="newsletter-signup">
        <h2>Stay Updated</h2>
        <button type="button" onclick="showNewsletterForm()">Sign up for turtle news</button>
      </section>
      
      <nav class="footer-nav" aria-label="Footer navigation">
        <h2>Site Pages</h2>
        <ul>
          <li><a href="../">Home</a></li>
          <li><a href="../semantic">Semantic HTML example</a></li>
        </ul>
      </nav>
      
      <p class="footer-copyright">&copy; 2024 Instrument. All rights reserved.</p>
    </footer>
  </body>
</html>
```

**Mejoras clave realizadas:**
- Se añadió una estructura HTML semántica adecuada
- Se corrigió la jerarquía de encabezados (un solo h1, progresión lógica)
- Se añadió texto significativo en los enlaces en lugar de «haz clic aquí»
- Se incluyeron etiquetas ARIA adecuadas para la navegación
- Se añadió el atributo lang y las etiquetas meta adecuadas
- Se usó el elemento button para los elementos interactivos
- Se estructuró el contenido del pie de página con puntos de referencia adecuados

## Cuestionario posterior a la lección
[Cuestionario posterior a la lección](https://ff-quizzes.netlify.app/web/quiz/6)

## Repaso y estudio autodidacta

Muchos gobiernos tienen leyes sobre los requisitos de accesibilidad. Infórmate sobre las leyes de accesibilidad de tu país. ¿Qué abarcan y qué no? Un ejemplo es [este sitio web gubernamental](https://accessibility.blog.gov.uk/).

## Tarea
 
[Analiza un sitio web inaccesible](assignment.md)

Créditos: [Turtle Ipsum](https://github.com/Instrument/semantic-html-sample) de Instrument

---

## 🚀 Tu cronograma para dominar la accesibilidad

### ⚡ **Lo que puedes hacer en los próximos 5 minutos**
- [ ] Instala la extensión axe DevTools en tu navegador
- [ ] Ejecuta una auditoría de accesibilidad de Lighthouse en tu sitio web favorito
- [ ] Intenta navegar por cualquier sitio web usando solo la tecla Tab
- [ ] Prueba el lector de pantalla integrado de tu navegador (Narrator/VoiceOver)

### 🎯 **Lo que puedes lograr en esta hora**
- [ ] Completa el cuestionario posterior a la lección y reflexiona sobre lo aprendido en accesibilidad
- [ ] Practica escribir textos alternativos significativos para 10 imágenes diferentes
- [ ] Audita la estructura de encabezados de un sitio web con la extensión HeadingsMap
- [ ] Corrige los problemas de accesibilidad encontrados en el HTML del desafío
- [ ] Prueba el contraste de colores de tu proyecto actual con la herramienta de WebAIM

### 📅 **Tu recorrido de una semana hacia la accesibilidad**
- [ ] Completa la tarea de análisis de un sitio web inaccesible
- [ ] Configura tu entorno de desarrollo con herramientas de pruebas de accesibilidad
- [ ] Practica la navegación con teclado en 5 sitios web complejos diferentes
- [ ] Crea un formulario sencillo con etiquetas adecuadas, gestión de errores y ARIA
- [ ] Únete a una comunidad de accesibilidad (A11y Slack, foro de WebAIM)
- [ ] Mira cómo navegan por sitios web usuarios con discapacidades (YouTube tiene excelentes ejemplos)

### 🌟 **Tu transformación a lo largo de un mes**
- [ ] Integra las pruebas de accesibilidad en tu flujo de trabajo de desarrollo
- [ ] Colabora en un proyecto de código abierto corrigiendo problemas de accesibilidad
- [ ] Realiza pruebas de usabilidad con alguien que use tecnología de asistencia
- [ ] Crear una biblioteca de componentes accesible para tu equipo
- [ ] Promover la accesibilidad en tu lugar de trabajo o comunidad
- [ ] Guiar a alguien que esté empezando a aprender conceptos de accesibilidad

### 🏆 **Última revisión como defensor/a de la accesibilidad**

**Celebra tu recorrido en materia de accesibilidad:**
- ¿Qué es lo más sorprendente que aprendiste sobre cómo las personas usan la web?
- ¿Qué principio de accesibilidad se identifica más con tu estilo de desarrollo?
- ¿Cómo ha cambiado tu perspectiva sobre el diseño al aprender sobre accesibilidad?
- ¿Cuál es la primera mejora de accesibilidad que quieres implementar en un proyecto real?

```mermaid
journey
    title Your Accessibility Confidence Evolution
    section Today
      Overwhelmed: 3: You
      Curious: 4: You
      Motivated: 5: You
    section This Week
      Practicing: 4: You
      Testing: 5: You
      Understanding: 5: You
    section Next Month
      Advocating: 5: You
      Leading: 5: You
      Inclusive by Default: 5: You
```

> 🌍 **¡Ahora eres un/a defensor/a de la accesibilidad!** Entiendes que las excelentes experiencias web funcionan para todas las personas, independientemente de cómo accedan a la web. Cada función accesible que creas hace que internet sea más inclusivo. La web necesita desarrolladores como tú, que ven la accesibilidad no como una limitación, sino como una oportunidad para crear mejores experiencias para todas las personas. ¡Te damos la bienvenida al movimiento! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->