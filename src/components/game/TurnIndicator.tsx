import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTurnTimer } from '@/hooks/useTurnTimer';
import type { Player } from '@/types/game';
import { rs, hs, nativeDriver, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
interface Status { text: string; icon: IconName; color: string }

function getStatus(colors: ThemeColors, myColor: string, isMyTurn: boolean, isAIThinking: boolean): Status {
  if (isAIThinking) return { text: 'IA PENSANDO...', icon: 'sync-outline', color: colors.gold };
  if (isMyTurn) return { text: 'TU TURNO', icon: 'person-outline', color: myColor };
  return { text: 'TURNO DEL RIVAL', icon: 'hourglass-outline', color: colors.grayMuted };
}

interface Props {
  myRole: Player;
  isMyTurn: boolean;
  isAIThinking: boolean;
  showRivalClock: boolean;
  onExpire: () => void;
}

export default function TurnIndicator({ myRole, isMyTurn, isAIThinking, showRivalClock, onExpire }: Props) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  const myColor = myRole === 'player1' ? colors.cyan : colors.orange;
  const myBgGlow = myRole === 'player1' ? colors.cyanGlow : colors.orangeGlow;
  const { timeLeft, fraction, isUrgent } = useTurnTimer(isMyTurn, onExpire);
  const timerColor = isUrgent ? colors.error : myColor;
  const { text, icon, color } = getStatus(colors, myColor, isMyTurn, isAIThinking);

  // Barra del tiempo
  const [timerAnim] = useState(() => new Animated.Value(1));
  useEffect(() => {
    Animated.timing(timerAnim, {
      toValue: fraction,
      duration: 850,
      useNativeDriver: false,
    }).start();
  }, [fraction, timerAnim]);

  // Latido del punto durante mi turno
  const [pulseAnim] = useState(() => new Animated.Value(1));
  useEffect(() => {
    if (!isMyTurn) {
      pulseAnim.setValue(1);
      return;
    }
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 0.55, duration: 700, useNativeDriver: nativeDriver }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 700, useNativeDriver: nativeDriver }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [isMyTurn, pulseAnim]);

  return (
    <View style={s.turnSection}>
      <Animated.View
        style={[
          s.turnPill,
          isMyTurn
            ? { backgroundColor: myBgGlow, borderColor: myColor }
            : { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Animated.View style={[s.turnDotLarge, {
          backgroundColor: isMyTurn ? myColor : colors.grayMuted,
          opacity: isMyTurn ? pulseAnim : 0.4,
          shadowColor: myColor,
          shadowOpacity: isMyTurn ? 0.8 : 0,
          shadowRadius: 6,
        }]} />
        <Ionicons
          name={icon}
          size={rs(15)}
          color={color}
        />
        <Text style={[s.turnText, { color }]}>{text}</Text>
      </Animated.View>

      {/* Timer — shows during your turn with countdown */}
      {isMyTurn && (
        <View style={s.timerRow}>
          <View style={s.timerTrack}>
            <Animated.View
              style={[
                s.timerFill,
                {
                  width: timerAnim.interpolate({
                    inputRange: [0, 1], outputRange: ['0%', '100%'],
                  }),
                  backgroundColor: timerColor,
                  shadowColor: timerColor,
                  shadowOpacity: isUrgent ? 0.7 : 0,
                  shadowRadius: 4,
                },
              ]}
            />
          </View>
          <Text style={[s.timerNum, { color: isUrgent ? colors.error : colors.gray }]}>
            {timeLeft}s
          </Text>
        </View>
      )}

      {/* Opponent timer placeholder — shows opponent is also on a clock */}
      {showRivalClock && (
        <View style={s.timerRow}>
          <View style={[s.timerTrack, { opacity: 0.3 }]}>
            <View style={[s.timerFill, { width: '100%', backgroundColor: colors.grayMuted }]} />
          </View>
          <Text style={[s.timerNum, { color: colors.grayMuted }]}>···</Text>
        </View>
      )}
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  turnSection: {
    alignItems: 'center',
    paddingHorizontal: rs(20),
    paddingTop: hs(6),
    paddingBottom: hs(4),
    gap: hs(6),
  },
  turnPill: {
    flexDirection: 'row', alignItems: 'center', gap: rs(8),
    paddingHorizontal: rs(20), paddingVertical: rs(9),
    borderRadius: 30, borderWidth: 1.5,
  },
  turnDotLarge: {
    width: 9, height: 9, borderRadius: 4.5,
    shadowOffset: { width: 0, height: 0 }, elevation: 4,
  },
  turnText: { fontSize: rs(13), fontWeight: '900', letterSpacing: 2 },
  timerRow: {
    flexDirection: 'row', alignItems: 'center',
    width: '100%', gap: rs(8),
  },
  timerTrack: {
    flex: 1, height: 5, borderRadius: 3,
    backgroundColor: c.border, overflow: 'hidden',
  },
  timerFill: {
    height: '100%', borderRadius: 3,
    shadowOffset: { width: 0, height: 0 }, elevation: 3,
  },
  timerNum: {
    fontSize: rs(11), fontWeight: '900',
    fontFamily: 'Courier New', minWidth: rs(24), textAlign: 'right',
  },
});
