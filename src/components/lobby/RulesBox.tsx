import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { rs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

export default function RulesBox() {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.rulesBox}>
      <View style={s.rulesHeader}>
        <Ionicons name="information-circle-outline" size={rs(14)} color={colors.gold} />
        <Text style={s.rulesTitle}>REGLAS</Text>
      </View>
      <Text style={s.ruleItem}>● Jugador 1 juega con ○ · Jugador 2 / IA con ✕</Text>
      <Text style={s.ruleItem}>● Se juegan 5 rondas como máximo</Text>
      <Text style={s.ruleItem}>● Gana quien llegue primero a 3 victorias</Text>
      <Text style={s.ruleItem}>● Tienes 15 segundos por turno; al agotarse se juega al azar</Text>
      <Text style={s.ruleItem}>● En modo difícil la IA usa el algoritmo Minimax</Text>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  rulesBox: {
    width: '100%', backgroundColor: c.surface, borderWidth: 1,
    borderColor: c.border, borderRadius: 16, padding: rs(16), gap: 8,
  },
  rulesHeader: { flexDirection: 'row', alignItems: 'center', gap: rs(6), marginBottom: 8 },
  rulesTitle: { fontSize: rs(10), fontWeight: '800', letterSpacing: 3, color: c.gold },
  ruleItem: { fontSize: rs(11), color: c.gray, lineHeight: rs(20) },
});
