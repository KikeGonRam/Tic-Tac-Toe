import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Board from '@/components/game/Board';
import GameHeader from '@/components/game/GameHeader';
import RoundOverlay from '@/components/game/RoundOverlay';
import ScoreBoard from '@/components/game/ScoreBoard';
import TurnIndicator from '@/components/game/TurnIndicator';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { rs, hs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';
import type { GameState, Player } from '@/types/game';
import { randomMove } from '@/utils/ai';

interface GameScreenProps {
  gameState: GameState;
  myRole: Player;
  isMyTurn: boolean;
  winningCombo: number[] | null;
  roomCode: string | null; // null en el modo solo
  onMove: (index: number) => void;
  onNextRound: () => void;
  onReset: () => void;
  onLeave: () => void;
  isAIThinking?: boolean;
  musicButton?: React.ReactNode;
  playerName?: string;
}

export default function GameScreen({
  gameState, myRole, isMyTurn, winningCombo, roomCode,
  onMove, onNextRound, onReset, onLeave,
  isAIThinking = false, musicButton, playerName,
}: GameScreenProps) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  const sounds = useSoundEffects();

  const { phase } = gameState;
  const isSolo = roomCode === null;
  const isOverlay = phase === 'round_over' || phase === 'game_over';

  // Se acabó el tiempo: se juega una casilla libre al azar para no bloquear la partida.
  const playRandomMove = () => {
    const index = randomMove(gameState.board);
    if (index !== -1) onMove(index);
  };

  const prevPhase = useRef(phase);
  useEffect(() => {
    const justEnded = isOverlay && prevPhase.current === 'playing';
    prevPhase.current = phase;
    if (!justEnded) return;
    const winner = phase === 'game_over' ? gameState.gameWinner : gameState.roundWinner;
    if (winner === myRole) sounds.playWin();
    else if (winner === 'draw' || winner === null) sounds.playDraw();
    else sounds.playLose();
  }, [phase, isOverlay, gameState.gameWinner, gameState.roundWinner, myRole, sounds]);

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: colors.bg }]}>
      <GameHeader myRole={myRole} roomCode={roomCode} musicButton={musicButton} onLeave={onLeave} />
      <ScoreBoard
        gameState={gameState}
        myRole={myRole}
        playerName={playerName}
        opponentName={isSolo ? 'IA' : 'RIVAL'}
      />
      <TurnIndicator
        myRole={myRole}
        isMyTurn={isMyTurn}
        isAIThinking={isAIThinking}
        showRivalClock={!isSolo && !isMyTurn && gameState.phase === 'playing'}
        onExpire={playRandomMove}
      />

      <View style={s.boardWrapper}>
        <Board
          board={gameState.board}
          onCellPress={onMove}
          isMyTurn={isMyTurn}
          winningCombo={winningCombo}
          disabled={isOverlay}
          onValidPress={sounds.playTap}
        />
      </View>

      <View style={s.bottomDecor}>
        <View style={[s.decorLine, { backgroundColor: colors.cyan }]} />
        <View style={s.decorDot} />
        <View style={[s.decorLine, { backgroundColor: colors.orange }]} />
      </View>

      {isOverlay && (
        <RoundOverlay
          gameState={gameState}
          myRole={myRole}
          onNextRound={onNextRound}
          onReset={onReset}
          onLeave={onLeave}
        />
      )}
    </SafeAreaView>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  safe: { flex: 1 },
  boardWrapper: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: rs(20), paddingVertical: hs(4),
  },
  bottomDecor: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: rs(40), paddingBottom: hs(12), justifyContent: 'center',
  },
  decorLine: { flex: 1, height: 1.5, opacity: 0.4 },
  decorDot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: c.gold, marginHorizontal: 10,
    shadowColor: c.gold, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity, shadowRadius: 4, elevation: 4,
  },
});
