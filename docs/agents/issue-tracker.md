# Issue tracker: GitHub

Repositorio: `IanCastillo19/Race-Circuit`.
<<<<<<< HEAD
Las tareas y especificaciones se publican en GitHub Issues.
Desde un clon, usar `gh`; mediante una integración, verificar siempre que el destino sea este repositorio.

## Operaciones

- Crear: `gh issue create --title "..." --body-file <archivo>`.
- Leer: `gh issue view <n> --json number,title,body,labels,comments`.
- Listar: `gh issue list --state open --json number,title,body,labels`.
- Comentar y cerrar: `gh issue comment <n> --body "..."`; después, `gh issue close <n>`.
- Relacionar subtareas con la issue principal mediante sub-issues. Si no están disponibles, usar `Part of #<n>` en la subtarea.
- Registrar dependencias nativas cuando estén disponibles. Si no, usar `Blocked by: #<n>` en el cuerpo.
- Las PR no son solicitudes para clasificar como tareas.

## Wayfinder

Una issue `wayfinder:map` agrupa las subtareas. Elegir la primera subtarea abierta, sin responsable ni bloqueos abiertos; asignarla al comenzar y documentar la resolución antes de cerrarla.
=======

Las tareas, especificaciones y milestones se gestionan en GitHub. Desde un
clon se utiliza GitHub CLI (`gh`). Antes de cualquier escritura, comprobar el
destino con:

```bash
gh repo view --json nameWithOwner
```

El resultado debe ser `IanCastillo19/Race-Circuit`.

## Convenciones del equipo

- Cada tarea debe tener un identificador `T<n>`.
- La rama de trabajo correspondiente se llama `T<n>`.
- Cada tarea se asigna al milestone que corresponda.
- Las ramas `T<n>` se integran en la rama `MS<n>` correspondiente.
- No se integran cambios directamente en `main` hasta finalizar MS3.
- No hacer commits, merges ni push sin autorización explícita.
- Una tarea no debe incorporar cambios pertenecientes a otras tareas.
- Las pull requests no se consideran solicitudes nuevas para triage.

## Operaciones con issues

- Crear:
  `gh issue create --title "T<n>: ..." --body-file <archivo> --milestone "MS<n>"`
- Leer:
  `gh issue view <n> --json number,title,body,state,labels,comments,milestone`
- Listar:
  `gh issue list --state open --json number,title,labels,milestone,assignees`
- Comentar:
  `gh issue comment <n> --body "..."`
- Cerrar: documentar primero el resultado y después ejecutar
  `gh issue close <n>`.
- Relacionar subtareas mediante sub-issues. Si no están disponibles, incluir
  `Part of #<n>` en el cuerpo.
- Registrar bloqueos mediante dependencias nativas. Como alternativa, incluir
  `Blocked by: #<n>`.

## Pull requests y ramas

Cuando se autorice crear una pull request, su base debe ser la rama del
milestone correspondiente, no `main`.

Ejemplo:

```bash
gh pr create --base MS3 --head T21
```

Crear, actualizar o fusionar una pull request no autoriza automáticamente
commits, push o merges posteriores.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## Cuando una skill diga "publicar en el issue tracker"

Crear o actualizar una GitHub Issue en este repositorio respetando el
identificador de tarea y el milestone correspondiente.

## Cuando una skill diga "obtener el ticket relevante"

Leer la GitHub Issue y comprobar también su milestone, dependencias,
comentarios y estado antes de analizar el código.
>>>>>>> MS2
