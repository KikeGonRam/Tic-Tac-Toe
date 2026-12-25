# TicTacToe X

Tres en raya para dos personas en dos teléfonos distintos, en tiempo real, o contra la máquina.

[![CI](https://github.com/KikeGonRam/Tic-Tac-Toe/actions/workflows/ci.yml/badge.svg)](https://github.com/KikeGonRam/Tic-Tac-Toe/actions/workflows/ci.yml)

[Documentación](docs/README.md) · [Arquitectura](docs/referencia/ARQUITECTURA.md) · [Contribuir](CONTRIBUTING.md) · [Seguridad](SECURITY.md)

<p align="center"><img src="docs/assets/capturas/partida/02-tu-turno.png" alt="Partida en línea con el turno, el marcador y el tablero" width="300"></p>

## Funcionalidades

- Partida entre dos dispositivos: quien crea la sala comparte un código de 6 caracteres.
- Modo solo con dos niveles; en el difícil la máquina no pierde nunca.
- Serie de hasta 5 rondas: gana quien llega antes a 3.
- 15 segundos por turno; al agotarse se juega una casilla libre al azar.
- Tema claro y oscuro, sonidos y música.

## Arquitectura

```mermaid
flowchart LR
  subgraph gApp [App en cada teléfono]
    pantallas([<b>screens y components</b><br/>React Native]) --> hooks[<b>hooks</b><br/>estado de la partida]
    hooks --> salas[<b>services</b><br/>transacciones de la sala]
    hooks --> reglas[<b>utils</b><br/>reglas y máquina]
    salas --> reglas
  end
  salas <-->|tiempo real| db[(<b>Firebase</b><br/>rooms/CÓDIGO)]

  classDef grupo fill:none,stroke:#8c959f,stroke-dasharray:4 4
  classDef cliente fill:#0969da,stroke:#0a3069,color:#fff,rx:8,ry:8
  classDef entrada fill:#8250df,stroke:#512a97,color:#fff,rx:8,ry:8
  classDef logica fill:#1a7f37,stroke:#0f5323,color:#fff,rx:8,ry:8
  classDef dato fill:#bc4c00,stroke:#762c00,color:#fff,rx:8,ry:8
  classDef externo fill:#57606a,stroke:#32383f,color:#fff,rx:8,ry:8
  class pantallas cliente
  class hooks entrada
  class salas,reglas logica
  class db dato
  class gApp grupo
```

| Componente | Tecnología |
| --- | --- |
| App | Expo SDK 56, React Native, Expo Router, TypeScript |
| Tiempo real | Firebase Realtime Database con reglas propias |
| Pruebas | Jest, Testing Library y emulador de Firebase |
| Builds | EAS |

## Inicio rápido

Necesitas Node 24 y Expo Go en el teléfono, o un navegador.

```bash
git clone https://github.com/KikeGonRam/Tic-Tac-Toe.git
cd Tic-Tac-Toe
npm ci
npx expo start
```

Para usar tu propia base o el emulador, sigue la [guía de instalación](docs/manual/INSTALACION.md).

## Vista previa

| Menú | Sala en espera | Fin de ronda |
| --- | --- | --- |
| ![Menú principal](docs/assets/capturas/menu/01-inicio.png) | ![Código de sala para compartir](docs/assets/capturas/partida/01-sala-en-espera.png) | ![Aviso de ronda ganada](docs/assets/capturas/partida/03-ronda-ganada.png) |

Todas las pantallas están en la [guía de uso](docs/manual/USO.md).

## Pruebas

| Nivel | Comando | Qué comprueba |
| --- | --- | --- |
| UT y UAT | `npm test` | Reglas del juego, máquina, reloj y recorridos de pantalla |
| SIT | `npm run test:reglas` | Tres clientes contra el emulador con las reglas reales |

Cobertura por función y última ejecución en la [guía de pruebas](docs/referencia/PRUEBAS.md).

## Documentación

| Necesidad | Guía |
| --- | --- |
| Instalar y configurar | [Instalación](docs/manual/INSTALACION.md) |
| Jugar | [Uso](docs/manual/USO.md) |
| Entender el código | [Arquitectura](docs/referencia/ARQUITECTURA.md) y [decisiones](docs/referencia/DECISIONES.md) |
| Publicar reglas o builds | [Despliegue](docs/referencia/DESPLIEGUE.md) |
