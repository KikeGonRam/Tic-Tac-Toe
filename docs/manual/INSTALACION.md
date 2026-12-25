# Instalación

Requisitos: Node 24. Para verla en el teléfono, Expo Go. Para el emulador de Firebase, Java 25 o posterior.

```bash
npm ci
npx expo start
```

Escanea el código QR con Expo Go o pulsa `w` para abrirla en el navegador. La app ya apunta a la base del proyecto.

## Usar tu propia base

1. Crea un proyecto en la [consola de Firebase](https://console.firebase.google.com) y una Realtime Database en **modo bloqueado**. El modo de prueba deja la base abierta a cualquiera.
2. Registra una app web y copia sus datos en `src/services/firebase.ts`. Son públicos por diseño: identifican el proyecto, no dan permisos.
3. Publica las reglas:

```bash
npx firebase-tools deploy --only database --project TU-PROYECTO
```

## Desarrollar sin tocar la base real

```bash
cp .env.example .env
npm run emulador
```

En `.env` pon `EXPO_PUBLIC_DATABASE_EMULATOR=127.0.0.1:9000` y arranca la app en otra terminal con `npx expo start --web`.

| Variable | Para qué sirve | Valor por defecto |
| --- | --- | --- |
| `EXPO_PUBLIC_DATABASE_EMULATOR` | Dirección del emulador | vacía: usa la base real |

## Problemas comunes

| Síntoma | Causa y solución |
| --- | --- |
| No suena nada en el navegador | Los navegadores bloquean el sonido hasta el primer toque: usa el botón de música |
| El emulador no arranca | `firebase-tools` 16 exige Java 25; compruébalo con `java -version` |
| Dos versiones de un paquete de Expo | Instala con `npx expo install paquete`, no con `npm install` |
