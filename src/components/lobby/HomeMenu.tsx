import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScaleBtn from '@/components/ui/ScaleBtn';
import { rs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

interface Props { onSolo: () => void; onMulti: () => void }

export default function HomeMenu({ onSolo, onMulti }: Props) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.optionsSection}>
      <ScaleBtn style={[s.optionBtn, s.optionSolo]} onPress={onSolo}>
        <Ionicons name="hardware-chip-outline" size={rs(26)} color={colors.gold} />
        <View style={s.optionTextGroup}>
          <Text style={[s.optionTitle, { color: colors.gold }]}>MODO SOLO</Text>
          <Text style={s.optionDesc}>Juega contra la IA</Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={rs(16)} color={colors.gold} style={{ opacity: 0.5 }} />
      </ScaleBtn>

      <ScaleBtn style={[s.optionBtn, s.optionMulti]} onPress={onMulti}>
        <Ionicons name="game-controller-outline" size={rs(26)} color={colors.cyan} />
        <View style={s.optionTextGroup}>
          <Text style={[s.optionTitle, { color: colors.cyan }]}>MULTIJUGADOR</Text>
          <Text style={s.optionDesc}>2 dispositivos en tiempo real</Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={rs(16)} color={colors.cyan} style={{ opacity: 0.5 }} />
      </ScaleBtn>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  optionsSection: { gap: rs(14) },
  optionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: rs(14),
    paddingHorizontal: rs(18), paddingVertical: rs(18), borderRadius: 18, borderWidth: 1.5,
  },
  optionSolo: {
    backgroundColor: c.goldGlow, borderColor: c.gold,
    shadowColor: c.gold, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.35, shadowRadius: 10, elevation: 6,
  },
  optionMulti: {
    backgroundColor: c.cyanGlow, borderColor: c.cyan,
    shadowColor: c.cyan, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.35, shadowRadius: 10, elevation: 6,
  },
  optionTextGroup: { flex: 1 },
  optionTitle: { fontSize: rs(13), fontWeight: '900', letterSpacing: 2 },
  optionDesc: { fontSize: rs(11), color: c.gray, marginTop: 2 },
});
