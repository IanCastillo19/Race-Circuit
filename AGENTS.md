# Instrucciones para agentes

## Proyecto

Race Circuit es un proyecto académico desarrollado en equipo con JavaScript,
Three.js, Rapier.js y modelos creados con Blender.

Antes de implementar o proponer cambios:

1. Analizar el código y la documentación existentes.
2. Leer `README.md` y, para cambios del juego, `dist/GUIA_THREEJS.md`.
3. Identificar los módulos afectados y respetar la arquitectura actual.
4. Evitar refactorizaciones o cambios ajenos a la tarea.

## Flujo de Git

- Cada tarea se desarrolla en una rama independiente `T<n>`.
- Las ramas de tarea se integran en la rama del milestone correspondiente.
- No integrar cambios directamente en `main` hasta que finalice MS3.
- No hacer commits, merges ni push sin autorización explícita del usuario.
- No mezclar cambios pertenecientes a tareas distintas.
- Antes de operar con GitHub, verificar que el repositorio sea
  `IanCastillo19/Race-Circuit`.

## Agent skills

### Issue tracker

Las tareas y especificaciones se gestionan mediante GitHub Issues y milestones
de `IanCastillo19/Race-Circuit`. Ver `docs/agents/issue-tracker.md`.

### Domain docs

Proyecto de contexto único: consultar la documentación técnica, `GLOSSARY.md`
y las decisiones relevantes de `docs/adr/` cuando existan. Ver
`docs/agents/domain.md`.
