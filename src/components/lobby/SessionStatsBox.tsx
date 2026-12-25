import { StyleSheet, Text, View } from 'react-native';
import type { SessionStats } from '@/types/game';
import { rs, hs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

export default function SessionStatsBox({ stats }: { stats: SessionStats }) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.statsBox}>
      <Text style={s.statsTitle}>ESTA SESIÓN</Text>
      <View style={s.statsRow}>
        <View style={s.statItem}>
          <Text style={[s.statNum, { color: colors.success }]}>{stats.wins}</Text>
          <Text style={s.statLabel}>VICTORIAS</Text>
        </View>
        <View style={s.statDivider} />
        <View style={s.statItem}>
          <Text style={[s.statNum, { color: colors.gold }]}>{stats.draws}</Text>
          <Text style={s.statLabel}>EMPATES</Text>
        </View>
        <View style={s.statDivider} />
        <View style={s.statItem}>
          <Text style={[s.statNum, { color: colors.error }]}>{stats.losses}</Text>
          <Text style={s.statLabel}>DERROTAS</Text>
        </View>
      </View>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  statsBox: {
    width: '100%', backgroundColor: c.goldGlow,
    borderWidth: 1, borderColor: c.goldDim,
    borderRadius: 16, padding: rs(16), marginBottom: hs(14), alignItems: 'center',
  },
  statsTitle: { fontSize: rs(9), fontWeight: '800', letterSpacing: 3, color: c.gold, marginBottom: rs(12) },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  statItem: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: rs(26), fontWeight: '900', fontFamily: 'Courier New', color: c.white },
  statLabel: { fontSize: rs(8), fontWeight: '700', letterSpacing: 1.5, color: c.gray, marginTop: 3 },
  statDivider: { width: 1, height: rs(32), backgroundColor: c.border },
});
