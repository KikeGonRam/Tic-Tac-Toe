import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScaleBtn from '@/components/ui/ScaleBtn';
import { rs, hs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

export default function SubHeader({ title, onBack }: { title: string; onBack: () => void }) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.row}>
      <ScaleBtn onPress={onBack} style={s.backBtn}>
        <Ionicons name="arrow-back-outline" size={rs(20)} color={colors.gray} />
      </ScaleBtn>
      <Text style={s.title}>{title}</Text>
      <View style={s.spacer} />
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: hs(22) },
  backBtn: {
    width: rs(36), height: rs(36), borderRadius: rs(18),
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: c.surface2, borderWidth: 1, borderColor: c.border,
  },
  title: { flex: 1, textAlign: 'center', fontSize: rs(11), fontWeight: '800', letterSpacing: 3, color: c.white },
  spacer: { width: rs(36) },
});
