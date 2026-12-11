# Asignación de refactorización de CSS

## Objetivo

¡Transforma tu proyecto de terrario para que utilice técnicas modernas de diseño CSS! Refactoriza el enfoque actual de posicionamiento absoluto e implementa **Flexbox** o **CSS Grid** para lograr un diseño más fácil de mantener y adaptable. Esta asignación te desafía a aplicar estándares modernos de CSS sin perder el atractivo visual de tu terrario.

Comprender cuándo y cómo usar distintos métodos de diseño es una habilidad crucial para el desarrollo web moderno. Este ejercicio conecta las técnicas de posicionamiento tradicionales con los sistemas de diseño CSS contemporáneos.

## Instrucciones de la asignación

### Fase 1: Análisis y planificación
1. **Revisa el código actual de tu terrario** - Identifica qué elementos utilizan actualmente el posicionamiento absoluto
2. **Elige el método de diseño** - Decide si Flexbox o CSS Grid se adapta mejor a tus objetivos de diseño
3. **Esboza la nueva estructura de diseño** - Planifica cómo se organizarán los contenedores y los elementos de las plantas

### Fase 2: Implementación
1. **Crea una nueva versión** de tu proyecto de terrario en una carpeta aparte
2. **Actualiza la estructura HTML** según sea necesario para admitir el método de diseño elegido
3. **Refactoriza el CSS** para usar Flexbox o CSS Grid en lugar del posicionamiento absoluto
4. **Mantén la coherencia visual** - Asegúrate de que tus plantas y el frasco del terrario aparezcan en las mismas posiciones
5. **Implementa un comportamiento adaptable** - El diseño debe adaptarse adecuadamente a distintos tamaños de pantalla

### Fase 3: Pruebas y documentación
1. **Pruebas en distintos navegadores** - Verifica que tu diseño funcione en Chrome, Firefox, Edge y Safari
2. **Pruebas de adaptabilidad** - Comprueba el diseño en pantallas de móviles, tabletas y computadoras
3. **Documentación** - Añade comentarios al CSS para explicar tus decisiones de diseño
4. **Capturas de pantalla** - Captura tu terrario en distintos navegadores y tamaños de pantalla

## Requisitos técnicos

### Implementación del diseño
- **Elige UNO**: Implementa Flexbox O CSS Grid (no ambos para los mismos elementos)
- **Diseño adaptable**: Usa unidades relativas (`rem`, `em`, `%`, `vw`, `vh`) en lugar de píxeles fijos
- **Accesibilidad**: Mantén una estructura HTML semántica adecuada y texto alternativo
- **Calidad del código**: Usa convenciones de nomenclatura coherentes y organiza el CSS de forma lógica

### Funciones modernas de CSS que debes incluir
```css
/* Example Flexbox approach */
.terrarium-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
}

.plant-containers {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
}

/* Example Grid approach */
.terrarium-layout {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  gap: 1rem;
}
```

### Requisitos de compatibilidad con navegadores
- **Chrome/Edge**: Las 2 versiones más recientes
- **Firefox**: Las 2 versiones más recientes  
- **Safari**: Las 2 versiones más recientes
- **Navegadores móviles**: iOS Safari, Chrome Mobile

## Entregables

1. **Archivo HTML actualizado** con una estructura semántica mejorada
2. **Archivo CSS refactorizado** que utilice técnicas de diseño modernas
3. **Colección de capturas de pantalla** que muestre la compatibilidad entre navegadores:
   - Vista de escritorio (1920x1080)
   - Vista de tableta (768x1024) 
   - Vista móvil (375x667)
   - Al menos 2 navegadores distintos
4. **Archivo README.md** que documente:
   - El método de diseño que elegiste (Flexbox o Grid) y los motivos
   - Las dificultades que encontraste durante la refactorización
   - Notas sobre la compatibilidad con navegadores
   - Instrucciones para ejecutar tu código

## Rúbrica de evaluación

| Criterios | Sobresaliente (4) | Competente (3) | En desarrollo (2) | Inicial (1) |
|----------|---------------|----------------|---------------|---------------|
| **Implementación del diseño** | Uso magistral de Flexbox/Grid con funciones avanzadas; totalmente adaptable | Implementación correcta con buen comportamiento adaptable | Implementación básica con problemas menores de adaptabilidad | Implementación incompleta o incorrecta del diseño |
| **Calidad del código** | CSS limpio y bien organizado, con comentarios útiles y nomenclatura coherente | Buena organización con algunos comentarios | Organización adecuada con pocos comentarios | Mala organización; difícil de entender |
| **Compatibilidad entre navegadores** | Coherencia perfecta en todos los navegadores requeridos, con capturas de pantalla | Buena compatibilidad con diferencias menores documentadas | Algunos problemas de compatibilidad que no afectan la funcionalidad | Problemas graves de compatibilidad o falta de pruebas |
| **Diseño adaptable** | Enfoque excepcional centrado en móviles, con puntos de interrupción fluidos | Buen comportamiento adaptable con puntos de interrupción adecuados | Funciones básicas de adaptación con algunos problemas de diseño | Comportamiento adaptable limitado o defectuoso |
| **Documentación** | README completo con explicaciones detalladas y análisis | Buena documentación que cubre todos los elementos requeridos | Documentación básica con explicaciones mínimas | Documentación incompleta o inexistente |

## Recursos útiles

### Guías sobre métodos de diseño
- 📖 [Guía completa de Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- 📖 [Guía completa de CSS Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- 📖 [Relación del diseño de cuadrícula con otros métodos de diseño](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)

### Herramientas para probar navegadores
- 🛠️ [Modo adaptable de las herramientas para desarrolladores del navegador](https://developer.chrome.com/docs/devtools/device-mode/)
- 🛠️ [Can I Use - Compatibilidad de funciones](https://caniuse.com/)
- 🛠️ [BrowserStack - Pruebas entre navegadores](https://www.browserstack.com/)

### Herramientas para la calidad del código
- ✅ [Validador de CSS](https://jigsaw.w3.org/css-validator/)
- ✅ [Validador de HTML](https://validator.w3.org/)
- ✅ [Comprobador de contraste de WebAIM](https://webaim.org/resources/contrastchecker/)

## Desafíos adicionales

🌟 **Diseños avanzados**: Implementa Flexbox Y Grid en distintas partes de tu diseño
🌟 **Integración de animaciones**: Añade transiciones o animaciones CSS que funcionen con tu nuevo diseño
🌟 **Modo oscuro**: Implementa un selector de temas basado en propiedades personalizadas de CSS
🌟 **Consultas de contenedor**: Usa técnicas modernas de consultas de contenedor para lograr adaptabilidad a nivel de componente

> 💡 **Recuerda**: ¡El objetivo no es solo hacer que funcione, sino comprender POR QUÉ el método de diseño elegido es la mejor solución para este desafío de diseño en particular!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->