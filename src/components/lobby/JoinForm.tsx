import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScaleBtn from '@/components/ui/ScaleBtn';
import SubHeader from '@/components/lobby/SubHeader';
import { rs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';

interface Props { isLoading: boolean; onJoin: (code: string) => void; onBack: () => void }

const CODE_LENGTH = 6;

export default function JoinForm({ isLoading, onJoin, onBack }: Props) {
  const [code, setCode] = useState('');
  const isComplete = code.length === CODE_LENGTH;
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  return (
    <View style={s.subSection}>
      <SubHeader title="UNIRSE A SALA" onBack={onBack} />
      <Text style={s.joinLabel}>CÓDIGO DE SALA</Text>
      <TextInput
        style={s.codeInput}
        value={code}
        onChangeText={(t) => setCode(t.toUpperCase().slice(0, CODE_LENGTH))}
        placeholder="XXXXXX"
        placeholderTextColor={colors.orangeDim}
        maxLength={CODE_LENGTH}
        autoCapitalize="characters"
        autoFocus
      />
      <Text style={s.codeHint}>{code.length}/{CODE_LENGTH} caracteres</Text>
      <ScaleBtn
        style={[s.joinBtn, !isComplete && s.joinBtnDisabled]}
        onPress={() => onJoin(code)}
        disabled={!isComplete || isLoading}
      >
        <View style={s.joinBtnInner}>
          {isLoading ? (
            <ActivityIndicator color={colors.onCyan} />
          ) : (
            <>
              <Text style={s.joinBtnText}>ENTRAR</Text>
              <Ionicons name="arrow-forward-outline" size={rs(16)} color={colors.onCyan} />
            </>
          )}
        </View>
      </ScaleBtn>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  subSection: { gap: rs(12) },
  joinLabel: { fontSize: rs(10), fontWeight: '800', letterSpacing: 4, color: c.orange, marginBottom: rs(14), alignSelf: 'flex-start' },
  codeInput: {
    width: '100%', height: rs(60), borderWidth: 2, borderColor: c.orange, borderRadius: 16,
    textAlign: 'center', fontSize: rs(28), fontWeight: '900', fontFamily: 'Courier New',
    color: c.orange, backgroundColor: c.orangeGlow, letterSpacing: 8,
    shadowColor: c.orange, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.45, shadowRadius: 8, elevation: 6,
  },
  codeHint: { fontSize: rs(11), color: c.gray, marginTop: 8, marginBottom: rs(18), alignSelf: 'flex-start' },
  joinBtn: {
    width: '100%', borderRadius: 14, backgroundColor: c.orange,
    shadowColor: c.orange, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity * 0.7, shadowRadius: 10, elevation: 8,
  },
  joinBtnDisabled: { opacity: 0.4, shadowOpacity: 0, elevation: 0 },
  joinBtnInner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: rs(8), paddingVertical: rs(16),
  },
  joinBtnText: { fontSize: rs(15), fontWeight: '900', color: c.onCyan, letterSpacing: 3 },
});
