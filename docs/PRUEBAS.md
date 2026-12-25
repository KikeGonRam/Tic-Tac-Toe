# Pruebas

| Nivel | Carpeta | Qué cubre |
| --- | --- | --- |
| UT | `tests/UT` | Jugadas válidas e inválidas, final de la serie, cambios de fase, minimax, códigos de sala y reloj del turno |
| SIT | `tests/SIT` | Tres clientes de Firebase contra el emulador: entrada simultánea, turnos, avance de ronda y las reglas de `database.rules.json` |
| UAT | `tests/UAT` | Recorridos con la app dibujada: sala inexistente, sin conexión, cancelar la espera, serie empatada y salir del modo solo |

`npm test` ejecuta UT y UAT, sin red. `npm run test:reglas` descarga el emulador de Firebase la primera vez y necesita Java 21 o posterior; usa el proyecto ficticio `demo-tictactoe`, que no puede alcanzar servicios reales.

## Sin cubrir

- Sonido y música en un teléfono real.
- Builds nativos de Android e iOS: el CI solo compila la versión web.
