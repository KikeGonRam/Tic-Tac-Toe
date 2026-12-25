import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { rs, hs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

interface Props { value: string; onChange: (name: string) => void }

export default function NameInput({ value, onChange }: Props) {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.nameSection}>
      <Ionicons name="person-outline" size={rs(14)} color={colors.cyan} />
      <TextInput
        style={s.nameInput}
        value={value}
        onChangeText={onChange}
        placeholder="Tu nombre"
        placeholderTextColor={colors.cyanDim}
        maxLength={12}
        autoCapitalize="words"
        returnKeyType="done"
      />
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  nameSection: {
    width: '100%', flexDirection: 'row', alignItems: 'center', gap: rs(10),
    marginBottom: hs(14), backgroundColor: c.cyanGlow,
    borderWidth: 1, borderColor: c.cyanDim,
    borderRadius: 14, paddingHorizontal: rs(14), paddingVertical: rs(12),
  },
  nameInput: { flex: 1, fontSize: rs(14), fontWeight: '700', color: c.white, padding: 0 },
});
