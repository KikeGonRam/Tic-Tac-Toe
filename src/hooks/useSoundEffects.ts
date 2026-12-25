import { AudioPlayer, useAudioPlayer } from 'expo-audio';

function replay(player: AudioPlayer) {
  // El sonido es un adorno: si falla, la partida sigue igual.
  player.seekTo(0).then(() => player.play()).catch(() => {});
}

export function useSoundEffects() {
  const tap = useAudioPlayer(require('@/assets/sounds/tap.wav'));
  const win = useAudioPlayer(require('@/assets/sounds/win.wav'));
  const lose = useAudioPlayer(require('@/assets/sounds/lose.wav'));
  const draw = useAudioPlayer(require('@/assets/sounds/draw.wav'));

  return {
    playTap: () => replay(tap),
    playWin: () => replay(win),
    playLose: () => replay(lose),
    playDraw: () => replay(draw),
  };
}
