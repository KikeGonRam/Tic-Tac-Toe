# Decisiones y límites

## Decisiones

| Decisión | Motivo |
| --- | --- |
| Las reglas del juego están una sola vez, en `utils/gameLogic` | Las usan igual el modo solo y la sala; antes estaban repetidas y contaban distinto |
| Toda escritura es una transacción | Si dos personas entran o pulsan a la vez, solo cuenta la primera |
| La serie empatada se guarda sin `gameWinner` | Las reglas solo admiten `player1` o `player2`, y así no cambia el formato de las salas existentes |
| El reloj corre en el teléfono de quien tiene el turno | Evita necesitar un servidor |
| `normalizeBoard` reconstruye siempre 9 casillas | Firebase no guarda los vacíos y puede devolver el tablero como lista corta u objeto |
| `overrides` de `@grpc/grpc-js` y `zod` | Corrigen fallos de seguridad de versiones anteriores |
| `override` de `react-native-worklets` | npm elegía una versión que `expo-modules-core` no admite |

## Límites conocidos

- Sin cuentas: quien tenga el código de una sala puede escribir en ella.
- Si una persona cierra la app, la otra no recibe aviso y su turno no se agota.
- Las salas terminadas no se borran solas; hay que limpiarlas desde la consola.
- `npm audit` señala fallos altos en dependencias de Expo SDK 56 y Jest sin versión compatible. No hay ninguno crítico; el CI falla si aparece uno.
