# Contribuir

1. Crea una rama desde `main` e instala con `npm ci` (Node 24).
2. Coloca cada cosa en su capa; [docs/referencia/ARQUITECTURA.md](docs/referencia/ARQUITECTURA.md) explica cuál es cuál.
3. Añade o ajusta una prueba si cambias el comportamiento.
4. Antes del PR ejecuta `npm run lint`, `npm run typecheck` y `npm test`. Si tocas `src/services/rooms.ts` o `database.rules.json`, también `npm run test:reglas`.

Las versiones de Expo y React Native van fijadas por el SDK: usa `npx expo install paquete`, no `npm install`.

Un push a `main` lanza builds en EAS. Añade `[eas skip]` al mensaje del commit si no quieres generarlos.
