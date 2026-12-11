# Juego de memoria

Voltea dos cartas a la vez. Si coinciden, se quedan visibles; si no, recuerda dónde las viste e inténtalo de nuevo. Empieza con un tablero de 2 × 2 y luego prueba con una cuadrícula par más grande.

## Ejecutar el juego

Instala [Node.js](https://nodejs.org/) 26. Desde la raíz del repositorio:

```bash
cd memory-game
npm ci
npm run dev
```

Abre `http://localhost:3000` (o la dirección que aparece en tu terminal). Para probar la versión de producción, detén el servidor de desarrollo con Ctrl+C, ejecuta `npm run build` y luego `npm start`.

El [componente del juego](../../../memory-game/components/MemoryGame.jsx) usa los arreglos y controladores de eventos presentados en [Conceptos básicos de JavaScript](../2-js-basics/README.md). Intenta seguir lo que sucede con el arreglo de cartas volteadas después del segundo clic. La [guía de pruebas del curso](../tests/README.md) explica cómo ejecutar las comprobaciones de coincidencia y de repetición.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->