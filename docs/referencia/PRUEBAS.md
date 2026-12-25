# Pruebas

| Nivel | Carpeta | Comando | Pruebas |
| --- | --- | --- | --- |
| UT | `tests/UT` | `npm test` | 21 |
| UAT | `tests/UAT` | `npm test` | 5 |
| SIT | `tests/SIT` | `npm run test:reglas` | 12 |

UT y UAT no usan la red. SIT descarga el emulador de Firebase la primera vez y necesita Java 25; usa el proyecto ficticio `demo-tictactoe`, que no puede alcanzar servicios reales.

## Qué cubre cada una

| Funcionalidad | Nivel | Archivo |
| --- | --- | --- |
| Jugadas, puntos, rondas y final de la serie | UT | `gameLogic.test.ts` |
| La máquina difícil no pierde con ninguna secuencia | UT | `ai.test.ts` |
| Formato de los códigos de sala | UT | `ai.test.ts` |
| Reloj del turno | UT | `useTurnTimer.test.ts` |
| Dos personas entran o avanzan a la vez | SIT | `rooms.test.ts` |
| Jugada fuera de turno o en casilla ocupada | SIT | `rooms.test.ts` |
| Reglas: lista de salas, borrado y datos ajenos | SIT | `rooms.test.ts` |
| Sala inexistente, sin conexión y cancelar la espera | UAT | `app.test.tsx` |
| Serie empatada y salir del modo solo | UAT | `app.test.tsx` |

## Evidencia de la última ejecución

24 de diciembre de 2026, Node 24:

```text
$ npm test
PASS UAT tests/UAT/app.test.tsx
PASS UT tests/UT/ai.test.ts
PASS UT tests/UT/gameLogic.test.ts
PASS UT tests/UT/useTurnTimer.test.ts
Test Suites: 4 passed, 4 total
Tests:       26 passed, 26 total
```

SIT se ejecuta en cada cambio en [GitHub Actions](https://github.com/KikeGonRam/Tic-Tac-Toe/actions/workflows/ci.yml), con sus 12 pruebas.

Además, el 24 de diciembre de 2026 se jugó una serie completa entre dos navegadores contra el emulador; de ahí salen las capturas de la [guía de uso](../manual/USO.md).

## Qué no se comprueba

- Sonido y música en un teléfono real.
- Builds nativos de Android e iOS: el CI solo compila la versión web.
- Qué reglas hay publicadas en la base real.
