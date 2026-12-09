# Documentación del dominio

<<<<<<< HEAD
Este proyecto usa un único contexto. Antes de explorar una parte del código, leer `GLOSSARY.md` y las decisiones pertinentes en `docs/adr/`, si existen. Su ausencia no bloquea el trabajo: `domain-modeling` los crea cuando se definan términos o decisiones.

Usar los términos del glosario en issues, pruebas y propuestas. Si una propuesta contradice una decisión registrada, señalarlo expresamente antes de cambiarla.
=======
Race Circuit utiliza un único contexto de dominio.

## Antes de explorar o modificar el código

Leer, según el área afectada:

- `README.md`: estado, ejecución, controles y mapa general del proyecto.
- `dist/GUIA_THREEJS.md`: arquitectura y configuración del juego.
- `GLOSSARY.md`: vocabulario del dominio, cuando exista.
- `docs/adr/`: decisiones arquitectónicas relevantes, cuando existan.
- La GitHub Issue correspondiente a la tarea y su milestone.

La ausencia de `GLOSSARY.md` o de ADRs no bloquea el trabajo.
`domain-modeling` puede crearlos cuando se resuelvan términos o decisiones
que merezcan documentación permanente.

## Mapa técnico

- `dist/`: aplicación web y prototipo jugable.
- `dist/index.html`, `dist/script.js`, `dist/style.css` y `dist/themes.css`:
  presentación web.
- `dist/jugar.html`, `dist/juego.js`, `dist/juego.css` y `dist/interfaz.js`:
  arranque de la partida, menús y HUD.
- `dist/carrera.js`, `dist/movimiento.js`, `dist/marchas.js` y
  `dist/fisica.js`: reglas, conducción y física.
- `dist/modelos.js`, `dist/vehiculo.js` y `dist/config.js`: catálogo,
  carga, escala y ruedas de los coches jugables.
- `dist/terreno.js`, `dist/limites.js`, `dist/objetos.js` y `dist/nitro.js`:
  circuito y elementos interactivos.
- `dist/vendor/`: dependencias locales de navegador, incluyendo Three.js y
  Rapier.
- `dist/assets/`: recursos utilizados en tiempo de ejecución.
- `modelos/` y `Planos_3_Coches_Race_Circuit/`: fuentes y recursos
  relacionados con Blender.

## Reglas para las skills

- Analizar dependencias y llamadas existentes antes de editar un módulo.
- Respetar la separación actual entre interfaz, carrera, movimiento, física,
  terreno y recursos.
- No introducir herramientas de compilación o dependencias npm sin una
  decisión explícita del equipo.
- No modificar modelos de Blender o recursos binarios salvo que la tarea lo
  requiera.
- Usar los términos definidos por el proyecto en issues, pruebas y propuestas.
- Si una propuesta contradice un ADR, señalarlo antes de realizar el cambio.
- Mantener los cambios limitados al alcance de la tarea y su rama.
>>>>>>> MS2
