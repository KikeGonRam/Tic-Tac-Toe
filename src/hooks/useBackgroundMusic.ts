import { useCallback, useEffect } from 'react';
import { Platform } from 'react-native';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

export function useBackgroundMusic() {
  const player = useAudioPlayer(require('@/assets/music/background.mp3'));
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false }).catch(() => {});
    // expo-audio se configura así, asignando propiedades al reproductor.
    // eslint-disable-next-line react-hooks/immutability
    player.loop = true;
    player.volume = 0.6;
    // Los navegadores no dejan sonar nada antes del primer toque: en web se enciende con el botón.
    if (Platform.OS !== 'web') player.play();
  }, [player]);

  const toggle = useCallback(() => {
    if (player.playing) player.pause();
    else player.play();
  }, [player]);

  return { isPlaying: status.playing, available: status.isLoaded, toggle };
}
