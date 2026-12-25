# Base de datos

Firebase Realtime Database. Cada partida es un nodo `rooms/CÓDIGO`; no hay usuarios ni historial.

```mermaid
erDiagram
  SALA ||--|{ JUGADOR : sienta
  SALA ||--|| MARCADOR : lleva
  SALA ||--o{ CASILLA : contiene
  SALA {
    string codigo PK "6 caracteres, sin 0, 1, I ni O"
    string phase "waiting, playing, round_over, game_over"
    string currentTurn "player1 o player2"
    int round "1 a 5"
    string roundWinner "player1, player2 o draw"
    string gameWinner "vacío si la serie se empata"
  }
  JUGADOR {
    string player1 "CÓDIGO_p1"
    string player2 "CÓDIGO_p2"
  }
  MARCADOR {
    int player1 "0 a 5"
    int player2 "0 a 5"
  }
  CASILLA {
    int posicion PK "0 a 8"
    string simbolo "O o X"
  }
```

## Qué permiten las reglas

Están en `database.rules.json` y las prueba `tests/SIT/rooms.test.ts`.

- Solo se lee una sala conociendo su código; la lista de salas no es accesible.
- Una sala nueva nace en espera. Después no puede volver a la espera, borrarse ni quedarse sin rival.
- Solo se admiten los campos del diagrama, con esos valores.

**Lo que no hacen:** comprobar quién mueve. No hay cuentas, así que quien tenga el código puede escribir una jugada con formato válido.
