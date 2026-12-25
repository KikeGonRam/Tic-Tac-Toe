# Despliegue

## Reglas de Firebase

`database.rules.json` no se publica solo. Tras cambiarlo:

```bash
npx firebase-tools deploy --only database --project tictactoe-multiplayer-8dcb3
```

## Builds con EAS

Los flujos de `.eas/workflows` los ejecuta EAS, no GitHub:

| Flujo | Cuándo | Qué hace |
| --- | --- | --- |
| `create-preview-builds.yml` | push a `main` | APK interno de Android |
| `create-production-builds.yml` | push a `main` y etiquetas `v*.*.*` | Compila Android e iOS y los envía a las tiendas |
| `app-store-connect-events.yml` | cambios en App Store Connect | Avisa por Slack |

Cada push a `main` compila y envía la versión de producción. Para evitarlo, añade `[eas skip]` al mensaje del commit.

Los avisos usan la variable `SLACK_WEBHOOK_URL`, que se define en el panel de EAS y nunca en el repositorio.
