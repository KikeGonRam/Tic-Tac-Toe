import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import ScaleBtn from '@/components/ui/ScaleBtn';
import LobbyScreen from '@/screens/LobbyScreen';
import WaitingScreen from '@/screens/WaitingScreen';
import GameScreen from '@/screens/GameScreen';
import { useMultiplayerGame } from '@/hooks/useMultiplayerGame';
import { useSinglePlayerGame } from '@/hooks/useSinglePlayerGame';
import { useBackgroundMusic } from '@/hooks/useBackgroundMusic';
import { useTheme } from '@/theme/ThemeContext';
import type { Difficulty } from '@/types/game';
import { rs } from '@/theme/theme';

export default function Index() {
  const { colors } = useTheme();
  const [isSolo, setIsSolo] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [isLoading, setIsLoading] = useState(false);
  const [playerName, setPlayerName] = useState('Jugador');

  const multi = useMultiplayerGame();
  const solo = useSinglePlayerGame(difficulty);
  const music = useBackgroundMusic();

  const withLoading = async (action: () => Promise<void>) => {
    setIsLoading(true);
    await action();
    setIsLoading(false);
  };

  const handleStartSolo = (diff: Difficulty) => {
    setDifficulty(diff);
    solo.resetGame();
    setIsSolo(true);
  };

  const handleLeaveSolo = () => {
    solo.resetGame();
    setIsSolo(false);
  };

  const musicButton = music.available ? (
    <ScaleBtn onPress={music.toggle} style={{ padding: rs(8), borderRadius: rs(20) }}>
      <Ionicons
        name={music.isPlaying ? 'volume-high' : 'volume-mute'}
        size={rs(22)}
        color={music.isPlaying ? colors.cyan : colors.gray}
      />
    </ScaleBtn>
  ) : null;

  if (isSolo) {
    return (
      <GameScreen
        gameState={solo.gameState}
        myRole="player1"
        isMyTurn={solo.isMyTurn}
        winningCombo={solo.winningCombo}
        roomCode={null}
        onMove={solo.makeMove}
        onNextRound={solo.nextRound}
        onReset={solo.resetGame}
        onLeave={handleLeaveSolo}
        isAIThinking={solo.isAIThinking}
        musicButton={musicButton}
        playerName={playerName}
      />
    );
  }

  // Solo se sale del menú cuando la sala existe de verdad: si algo falla, el error se ve allí.
  if (multi.roomCode && multi.myRole) {
    if (!multi.gameState || multi.gameState.phase === 'waiting') {
      return <WaitingScreen roomCode={multi.roomCode} onLeave={multi.leaveRoom} />;
    }
    return (
      <GameScreen
        gameState={multi.gameState}
        myRole={multi.myRole}
        isMyTurn={multi.isMyTurn}
        winningCombo={multi.winningCombo}
        roomCode={multi.roomCode}
        onMove={multi.makeMove}
        onNextRound={multi.nextRound}
        onReset={multi.resetGame}
        onLeave={multi.leaveRoom}
        musicButton={musicButton}
        playerName={playerName}
      />
    );
  }

  return (
    <LobbyScreen
      onCreateRoom={() => withLoading(multi.createRoom)}
      onJoinRoom={code => withLoading(() => multi.joinRoom(code))}
      onStartSolo={handleStartSolo}
      error={multi.error}
      isLoading={isLoading}
      musicButton={musicButton}
      playerName={playerName}
      onNameChange={setPlayerName}
      stats={solo.stats}
    />
  );
}
