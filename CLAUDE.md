# Instrucciones para Claude

## Git y GitHub
- Firma todos los commits como **Javi Romero <61710978+JaviRome94@users.noreply.github.com>**
  (configúralo con `git config user.name` y `git config user.email` antes del primer commit).
- Nunca añadas a Claude como autor ni co-autor: sin `Co-Authored-By: Claude`, sin `Claude-Session`
  y sin menciones a Claude o Claude Code en commits, pull requests ni comentarios.
- La rama principal es `master`. Trabaja en una rama aparte y pasa los cambios con un pull request.

## Proyecto
- Node.js 22.12 o superior. Comandos: `npm start`, `npm test`, `npm run lint`, `npm run build`.
- Cada cambio en `master` se publica solo en Netlify.
