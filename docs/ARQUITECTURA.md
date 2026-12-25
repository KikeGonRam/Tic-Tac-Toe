# Arquitectura

## Capas

| Carpeta | Responsabilidad | Puede usar |
| --- | --- | --- |
| `src/app` | Decide qué pantalla se ve | screens, hooks |
| `src/screens` | Compone una pantalla | components, hooks |
| `src/components` | Dibuja y avisa de toques; sin red | theme, types |
| `src/hooks` | Estado de React | services, utils |
| `src/services` | Único sitio que habla con Firebase | utils |
| `src/utils` | Reglas puras, sin React ni red | types |

## Recorrido de una jugada en línea

```mermaid
sequenceDiagram
  participant B as Board
  participant H as useMultiplayerGame
  participant S as services/rooms
  participant F as Firebase
  participant R as Rival
  B->>H: makeMove(4)
  H->>S: playMove(db, código, jugador, 4)
  S->>F: runTransaction(applyMove)
  Note over S,F: si el estado cambió, Firebase repite con el del servidor
  F-->>H: nuevo estado (watchRoom)
  F-->>R: nuevo estado (watchRoom)
```

## Decisiones

- **Una sola implementación de las reglas.** `applyMove`, `startNextRound`, `restartSeries` y `seatPlayer2` devuelven el estado nuevo o `null` si la acción no vale. Las usan igual el modo solo y la sala.
- **Toda escritura es una transacción.** Entrar a la sala, mover, avanzar y reiniciar se deciden sobre el estado del servidor. Si dos personas entran o pulsan a la vez, solo cuenta la primera.
- **La serie empatada se guarda como `gameWinner: null` con `phase: 'game_over'`.** Las reglas de la base solo admiten `player1` o `player2` en ese campo, y así no cambia el formato de las salas existentes.
- **El reloj corre en el dispositivo de quien tiene el turno.** No hace falta servidor, a cambio de no poder forzar el turno de quien cerró la app.
- **Tablero normalizado.** Firebase no guarda los `null` y puede devolver el tablero como lista corta u objeto; `normalizeBoard` lo reconstruye siempre con 9 casillas.

## Estado de una sala (`rooms/CÓDIGO`)

`board`, `currentTurn`, `scores`, `round` (1 a 5), `phase` (`waiting`, `playing`, `round_over`, `game_over`), `roundWinner`, `gameWinner` y `players`.

## Dependencias forzadas

`package.json` usa `overrides` para tres paquetes: `@grpc/grpc-js` y `zod`, por fallos de seguridad corregidos en versiones posteriores, y `react-native-worklets`, porque npm elegía una versión que `expo-modules-core` no admite.
