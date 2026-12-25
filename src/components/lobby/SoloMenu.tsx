import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScaleBtn from '@/components/ui/ScaleBtn';
import SubHeader from '@/components/lobby/SubHeader';
import type { Difficulty } from '@/types/game';
import { rs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

interface Props { onStart: (difficulty: Difficulty) => void; onBack: () => void }

export default function SoloMenu({ onStart, onBack }: Props) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.subSection}>
      <SubHeader title="DIFICULTAD" onBack={onBack} />
      <View style={s.diffRow}>
        <View style={s.diffCol}>
          <ScaleBtn style={[s.diffBtn, s.diffEasy]} onPress={() => onStart('easy')}>
            <Ionicons name="happy-outline" size={rs(36)} color={colors.success} />
            <Text style={[s.diffTitle, { color: colors.success }]}>FÁCIL</Text>
            <Text style={s.diffDesc}>IA aleatoria</Text>
          </ScaleBtn>
        </View>
        <View style={s.diffCol}>
          <ScaleBtn style={[s.diffBtn, s.diffHard]} onPress={() => onStart('hard')}>
            <Ionicons name="skull-outline" size={rs(36)} color={colors.error} />
            <Text style={[s.diffTitle, { color: colors.error }]}>DIFÍCIL</Text>
            <Text style={s.diffDesc}>IA Minimax</Text>
          </ScaleBtn>
        </View>
      </View>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  subSection: { gap: rs(12) },
  diffRow: { flexDirection: 'row', gap: rs(14) },
  // El ancho se reparte aquí: ScaleBtn aplica el estilo a su contenido, no al botón.
  diffCol: { flex: 1 },
  diffBtn: {
    alignItems: 'center', paddingVertical: rs(26),
    borderRadius: 18, borderWidth: 1.5, gap: rs(10),
  },
  diffEasy: {
    backgroundColor: c.successGlow, borderColor: c.success,
    shadowColor: c.success, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.45, shadowRadius: 12, elevation: 6,
  },
  diffHard: {
    backgroundColor: c.errorGlow, borderColor: c.error,
    shadowColor: c.error, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.45, shadowRadius: 12, elevation: 6,
  },
  diffTitle: { fontSize: rs(13), fontWeight: '900', letterSpacing: 2 },
  diffDesc: { fontSize: rs(10), color: c.gray },
});
