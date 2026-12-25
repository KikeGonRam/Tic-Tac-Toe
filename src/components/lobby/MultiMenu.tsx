import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScaleBtn from '@/components/ui/ScaleBtn';
import SubHeader from '@/components/lobby/SubHeader';
import { rs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

interface Props {
  isLoading: boolean;
  onCreate: () => void;
  onJoin: () => void;
  onBack: () => void;
}

export default function MultiMenu({ isLoading, onCreate, onJoin, onBack }: Props) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.subSection}>
      <SubHeader title="MULTIJUGADOR" onBack={onBack} />

      <ScaleBtn style={[s.optionBtn, s.optionCreate]} onPress={onCreate} disabled={isLoading}>
        {isLoading ? <ActivityIndicator color={colors.onCyan} /> : (
          <>
            <Ionicons name="add-circle-outline" size={rs(26)} color={colors.onCyan} />
            <View style={s.optionTextGroup}>
              <Text style={[s.optionTitle, { color: colors.onCyan }]}>CREAR SALA</Text>
              <Text style={[s.optionDesc, { color: colors.onCyan, opacity: 0.65 }]}>
                Genera un código y compártelo
              </Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={rs(16)} color={colors.onCyan} style={{ opacity: 0.4 }} />
          </>
        )}
      </ScaleBtn>

      <ScaleBtn style={[s.optionBtn, s.optionJoin]} onPress={onJoin} disabled={isLoading}>
        <Ionicons name="enter-outline" size={rs(26)} color={colors.orange} />
        <View style={s.optionTextGroup}>
          <Text style={[s.optionTitle, { color: colors.orange }]}>UNIRSE A SALA</Text>
          <Text style={s.optionDesc}>Ingresa el código del rival</Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={rs(16)} color={colors.orange} style={{ opacity: 0.5 }} />
      </ScaleBtn>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  optionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: rs(14),
    paddingHorizontal: rs(18), paddingVertical: rs(18), borderRadius: 18, borderWidth: 1.5,
  },
  optionCreate: {
    backgroundColor: c.cyan, borderColor: c.cyan,
    shadowColor: c.cyan, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.65, shadowRadius: 14, elevation: 10,
  },
  optionJoin: {
    backgroundColor: c.orangeGlow, borderColor: c.orange,
    shadowColor: c.orange, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.35, shadowRadius: 10, elevation: 6,
  },
  optionTextGroup: { flex: 1 },
  optionTitle: { fontSize: rs(13), fontWeight: '900', letterSpacing: 2 },
  optionDesc: { fontSize: rs(11), color: c.gray, marginTop: 2 },
  subSection: { gap: rs(12) },
});
