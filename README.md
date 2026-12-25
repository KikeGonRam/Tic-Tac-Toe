# TicTacToe X

[![CI](https://github.com/KikeGonRam/Tic-Tac-Toe/actions/workflows/ci.yml/badge.svg)](https://github.com/KikeGonRam/Tic-Tac-Toe/actions/workflows/ci.yml)

Tres en raya para dos personas en dos teléfonos distintos, en tiempo real, o contra la máquina. Hecho con Expo, React Native, TypeScript y Firebase Realtime Database.

[Documentación](docs/README.md) · [Contribuir](CONTRIBUTING.md) · [Seguridad](SECURITY.md)

![Menú, sala en espera, partida, fin de ronda y aviso de sala inexistente](docs/assets/pantallas.png)

## Qué hace

- **Multijugador:** una persona crea la sala y comparte un código de 6 caracteres; la otra entra con él.
- **Modo solo:** fácil (jugadas al azar) o difícil (minimax, no se le puede ganar).
- Serie de hasta 5 rondas; gana quien llega antes a 3. Con puntos iguales tras la quinta decide quien ganó esa ronda y, si también fue empate, la serie queda empatada.
- 15 segundos por turno. Al agotarse, se juega una casilla libre al azar.
- Tema claro y oscuro, sonidos y música.

## Arrancar

Necesitas Node 24 y Expo Go en el teléfono, o un navegador.

```bash
git clone https://github.com/KikeGonRam/Tic-Tac-Toe.git
cd Tic-Tac-Toe
npm ci
npx expo start      # escanea el QR, o pulsa "w" para abrirlo en el navegador
```

### Usar tu propia base de Firebase

1. Crea un proyecto en la [consola de Firebase](https://console.firebase.google.com) y una **Realtime Database** en modo bloqueado.
2. Registra una app web y copia sus datos en `src/services/firebase.ts`.
3. Publica las reglas: `npx firebase-tools deploy --only database --project TU-PROYECTO`.

No uses el modo de prueba de Firebase: deja la base abierta a cualquiera.

### Desarrollar sin tocar la base real

Requiere Java 21 o posterior.

```bash
cp .env.example .env    # y pon EXPO_PUBLIC_DATABASE_EMULATOR=127.0.0.1:9000
npm run emulador        # en otra terminal: npx expo start --web
```

## Comandos

| Comando | Qué comprueba |
| --- | --- |
| `npm run lint` | ESLint con las reglas de Expo, sin avisos |
| `npm run typecheck` | Tipos de TypeScript |
| `npm test` | Reglas del juego, reloj y recorridos de pantalla |
| `npm run test:reglas` | Dos clientes reales contra el emulador con `database.rules.json` |
| `npm run build:web` | Compila la versión web en `dist/` |

## Organización

```
src/
  app/          rutas de Expo Router: layout y pantalla única
  screens/      menú, espera y partida
  components/   ui/ (genéricos), lobby/ (menú), game/ (partida)
  hooks/        partida en solitario, multijugador, reloj, sonido
  services/     conexión a Firebase y operaciones de la sala
  utils/        reglas del juego, rival de la máquina, códigos de sala
  theme/        colores, tamaños y estilos según el tema
  types/        tipos compartidos
tests/          UT (unidades), SIT (emulador), UAT (recorridos)
```

## Límites

- Sin cuentas: quien tenga el código de una sala puede escribir en ella. Las reglas validan el formato de los datos, no quién mueve.
- Si una persona cierra la app, la otra no recibe aviso, y su reloj no se agota porque corre en el dispositivo de quien tiene el turno.
- Las salas terminadas no se borran solas: hay que limpiarlas desde la consola.
- `npm audit` señala fallos altos en `image-size`, `decode-uri-component` y `parse5`, que llegan con Expo SDK 56 y Jest y no tienen versión compatible. No hay ninguno crítico.
- La versión web se ha probado en Edge. Los builds nativos con `expo-audio` no se han probado en un teléfono.
