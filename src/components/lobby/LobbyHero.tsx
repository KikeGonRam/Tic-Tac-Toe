import { StyleSheet, Text, View } from 'react-native';
import { rs, hs, type ThemeColors } from '@/theme/theme';
import { useStyles } from '@/theme/useStyles';

export default function LobbyHero() {
  const s = useStyles(makeStyles);
  return (
    <View style={s.heroSection}>
      <View style={s.badge}>
        <Text style={s.badgeText}>MULTIJUGADOR EN TIEMPO REAL</Text>
      </View>
      <Text style={s.mainTitle}>TIC</Text>
      <View style={s.titleRow}>
        <View style={s.oSymbol}><Text style={s.oText}>○</Text></View>
        <Text style={s.dashTitle}>—</Text>
        <View style={s.xSymbol}><Text style={s.xText}>✕</Text></View>
      </View>
      <Text style={s.mainTitle}>TAC TOE</Text>
      <Text style={s.subtitle}>5 RONDAS · 2 DISPOSITIVOS · 1 CAMPEÓN</Text>
    </View>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  heroSection: { alignItems: 'center', marginBottom: hs(20) },
  badge: {
    backgroundColor: c.cyanGlow, borderWidth: 1, borderColor: c.cyanDim,
    paddingHorizontal: rs(12), paddingVertical: 5,
    borderRadius: 20, marginBottom: hs(14),
  },
  badgeText: { fontSize: rs(9), fontWeight: '800', letterSpacing: 3, color: c.cyan },
  mainTitle: {
    fontSize: rs(44), fontWeight: '900', color: c.white,
    letterSpacing: rs(10), fontFamily: 'Courier New', lineHeight: rs(54),
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: rs(10), marginVertical: rs(6) },
  oSymbol: {
    width: rs(40), height: rs(40), borderRadius: rs(20), borderWidth: 3,
    borderColor: c.cyan, alignItems: 'center', justifyContent: 'center',
    shadowColor: c.cyan, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity, shadowRadius: 8, elevation: 8,
  },
  oText: { fontSize: rs(20), color: c.cyan, fontWeight: '300', lineHeight: rs(24) },
  dashTitle: { fontSize: rs(24), color: c.gray },
  xSymbol: {
    width: rs(40), height: rs(40), borderRadius: 10, borderWidth: 3,
    borderColor: c.orange, alignItems: 'center', justifyContent: 'center',
    shadowColor: c.orange, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: c.glowIntensity, shadowRadius: 8, elevation: 8,
  },
  xText: { fontSize: rs(20), color: c.orange, fontWeight: '900' },
  subtitle: { fontSize: rs(9), fontWeight: '700', letterSpacing: 2, color: c.gray, marginTop: rs(12), textAlign: 'center' },
});
