import { initializeApp, getApps } from 'firebase/app';
import { connectDatabaseEmulator, getDatabase } from 'firebase/database';

// Estos datos identifican el proyecto y viajan en cualquier app publicada: no son secretos.
// Lo que protege la base son las reglas de database.rules.json.
const firebaseConfig = {
  apiKey: "AIzaSyDS0ksvON0PnHZWkVntmXwF-vHhhiEPfWA",
  authDomain: "tictactoe-multiplayer-8dcb3.firebaseapp.com",
  databaseURL: "https://tictactoe-multiplayer-8dcb3-default-rtdb.firebaseio.com",
  projectId: "tictactoe-multiplayer-8dcb3",
  storageBucket: "tictactoe-multiplayer-8dcb3.firebasestorage.app",
  messagingSenderId: "93443450346",
  appId: "1:93443450346:web:a6105d1c514d322b223e93"
};

const isNewApp = getApps().length === 0;
const app = isNewApp ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getDatabase(app);

// Para desarrollar sin tocar la base real: EXPO_PUBLIC_DATABASE_EMULATOR=127.0.0.1:9000
const emulator = process.env.EXPO_PUBLIC_DATABASE_EMULATOR;
if (isNewApp && emulator) {
  const [host, port] = emulator.split(':');
  connectDatabaseEmulator(db, host, Number(port));
}
