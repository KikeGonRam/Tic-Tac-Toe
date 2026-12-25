# Arquitectura

## Capas

```mermaid
flowchart TB
  subgraph gVista [Vista]
    ruta([<b>src/app</b><br/>qué pantalla se ve]) --> pantallas([<b>src/screens</b><br/>menú, espera y partida])
    pantallas --> componentes([<b>src/components</b><br/>ui, lobby y game])
  end
  subgraph gEstado [Estado]
    multi[<b>useMultiplayerGame</b>]
    solo[<b>useSinglePlayerGame</b>]
    reloj[<b>useTurnTimer</b>]
  end
  subgraph gLogica [Lógica]
    salas[<b>services/rooms</b><br/>transacciones]
    reglas[<b>utils/gameLogic</b><br/>reglas del juego]
    maquina[<b>utils/ai</b><br/>minimax]
  end
  db[(<b>Firebase</b><br/>rooms)]
  ruta --> multi & solo
  componentes --> reloj
  multi --> salas --> reglas
  solo --> reglas & maquina
  salas <--> db

  classDef grupo fill:none,stroke:#8c959f,stroke-dasharray:4 4
  classDef cliente fill:#0969da,stroke:#0a3069,color:#fff,rx:8,ry:8
  classDef entrada fill:#8250df,stroke:#512a97,color:#fff,rx:8,ry:8
  classDef logica fill:#1a7f37,stroke:#0f5323,color:#fff,rx:8,ry:8
  classDef dato fill:#bc4c00,stroke:#762c00,color:#fff,rx:8,ry:8
  classDef externo fill:#57606a,stroke:#32383f,color:#fff,rx:8,ry:8
  class ruta,pantallas,componentes cliente
  class multi,solo,reloj entrada
  class salas,reglas,maquina logica
  class db dato
  class gVista,gEstado,gLogica grupo
```

Cada capa solo usa las de abajo. `src/services` es el único sitio que habla con Firebase y `src/utils` no conoce React ni la red.

## Recorrido de una jugada en línea

```mermaid
sequenceDiagram
  autonumber
  actor J as Jugador
  box rgba(130, 80, 223, 0.25) App
    participant B as Board
    participant H as useMultiplayerGame
  end
  box rgba(26, 127, 55, 0.25) Reglas
    participant S as services/rooms
  end
  box rgba(188, 76, 0, 0.25) Datos
    participant F as Firebase
  end
  actor R as Rival
  J->>B: toca una casilla
  B->>H: makeMove(4)
  H->>S: playMove
  S->>F: runTransaction(applyMove)
  alt jugada válida
    F-->>H: estado nuevo
    F-->>R: estado nuevo
  else casilla ocupada o fuera de turno
    S-->>H: la transacción se anula y nada cambia
  end
```

Si otra persona cambió la sala mientras tanto, Firebase repite la transacción con el estado del servidor.

## Fases de una sala

```mermaid
stateDiagram-v2
  direction LR
  [*] --> waiting: crear sala
  waiting --> playing: entra el rival
  playing --> round_over: línea o empate
  round_over --> playing: siguiente ronda
  playing --> game_over: 3 victorias o ronda 5
  game_over --> playing: revancha
```

## Carpetas

| Carpeta | Contenido |
| --- | --- |
| `src/app` | Rutas de Expo Router: layout y pantalla única |
| `src/screens` | `LobbyScreen`, `WaitingScreen`, `GameScreen` |
| `src/components` | `ui/` genéricos, `lobby/` menú, `game/` partida |
| `src/hooks` | Partidas, reloj, sonido y transición del menú |
| `src/services` | Conexión a Firebase y operaciones de la sala |
| `src/utils` | Reglas, máquina y códigos de sala |
| `src/theme`, `src/types` | Colores, tamaños y tipos compartidos |
