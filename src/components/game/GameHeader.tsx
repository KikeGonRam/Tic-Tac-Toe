import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScaleBtn from '@/components/ui/ScaleBtn';
import type { Player } from '@/types/game';
import { rs, hs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

interface Props {
  myRole: Player;
  roomCode: string | null; // null en el modo solo
  musicButton?: React.ReactNode;
  onLeave: () => void;
}

export default function GameHeader({ myRole, roomCode, musicButton, onLeave }: Props) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  const mySymbol = myRole === 'player1' ? '○' : '✕';
  const myColor = myRole === 'player1' ? colors.cyan : colors.orange;

  return (
    <View style={s.header}>
      <ScaleBtn style={s.leaveBtn} onPress={onLeave}>
        <View style={s.leaveBtnInner}>
          <Ionicons name="close-outline" size={rs(14)} color={colors.error} />
          <Text style={[s.leaveBtnText, { color: colors.error }]}>SALIR</Text>
        </View>
      </ScaleBtn>

      <View style={s.roomCodeBadge}>
        <Text style={s.roomCodeLabel}>{roomCode ? 'SALA' : 'MODO'}</Text>
        <Text style={s.roomCodeValue}>{roomCode ?? 'SOLO'}</Text>
      </View>

      <View style={s.headerRight}>
        {musicButton}
        <View style={[s.mySymbolBadge, { borderColor: myColor }]}>
          <Text style={[s.mySymbolText, { color: myColor }]}>{mySymbol}</Text>
        </View>
      </View>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: rs(14),
    paddingTop: hs(10),
    paddingBottom: hs(10),
    borderBottomWidth: 1,
    borderBottomColor: c.border,
  },
  leaveBtn: {
    paddingHorizontal: rs(12), paddingVertical: rs(7),
    borderRadius: 10, borderWidth: 1,
    borderColor: c.error,
    backgroundColor: c.errorGlow,
  },
  leaveBtnInner: { flexDirection: 'row', alignItems: 'center', gap: rs(4) },
  leaveBtnText: { fontSize: rs(9), fontWeight: '800', letterSpacing: 1.5 },
  roomCodeBadge: {
    flexDirection: 'row', alignItems: 'center', gap: rs(5),
    paddingHorizontal: rs(12), paddingVertical: rs(7),
    borderRadius: 10, borderWidth: 1,
    borderColor: c.border, backgroundColor: c.surface,
  },
  roomCodeLabel: { fontSize: rs(9), fontWeight: '700', color: c.gray, letterSpacing: 1 },
  roomCodeValue: {
    fontSize: rs(12), fontWeight: '900', fontFamily: 'Courier New',
    color: c.white, letterSpacing: 2,
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: rs(6) },
  mySymbolBadge: {
    width: rs(34), height: rs(34), borderRadius: 10, borderWidth: 2,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: c.surface,
  },
  mySymbolText: { fontSize: rs(16), fontWeight: '700', lineHeight: rs(20) },
});
