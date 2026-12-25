import React from 'react';
import { Animated, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import HomeMenu from '@/components/lobby/HomeMenu';
import JoinForm from '@/components/lobby/JoinForm';
import LobbyHero from '@/components/lobby/LobbyHero';
import MultiMenu from '@/components/lobby/MultiMenu';
import NameInput from '@/components/lobby/NameInput';
import RulesBox from '@/components/lobby/RulesBox';
import SessionStatsBox from '@/components/lobby/SessionStatsBox';
import SoloMenu from '@/components/lobby/SoloMenu';
import ScaleBtn from '@/components/ui/ScaleBtn';
import { useMenuTransition } from '@/hooks/useMenuTransition';
import { rs, hs, type ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { useStyles } from '@/theme/useStyles';
import type { Difficulty, SessionStats } from '@/types/game';

interface LobbyScreenProps {
  onCreateRoom: () => void;
  onJoinRoom: (code: string) => void;
  onStartSolo: (difficulty: Difficulty) => void;
  error: string | null;
  isLoading: boolean;
  musicButton: React.ReactNode;
  playerName: string;
  onNameChange: (name: string) => void;
  stats: SessionStats;
}

type Menu = 'home' | 'multi' | 'join' | 'solo';

export default function LobbyScreen({
  onCreateRoom, onJoinRoom, onStartSolo, error, isLoading,
  musicButton, playerName, onNameChange, stats,
}: LobbyScreenProps) {
  const { colors, isDark, toggle } = useTheme();
  const s = useStyles(makeStyles);
  const { menu, navigate, opacity, slide } = useMenuTransition<Menu>('home');
  const totalGames = stats.wins + stats.losses + stats.draws;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={s.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={s.topRow}>
            <ScaleBtn onPress={toggle} style={s.topBtn}>
              <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={rs(20)} color={colors.gray} />
            </ScaleBtn>
            {musicButton}
          </View>

          <LobbyHero />
          {menu === 'home' && <NameInput value={playerName} onChange={onNameChange} />}

          <View style={s.decorGrid}>
            {['○', '✕', '○'].map((sym, i) => (
              <View key={i} style={[s.decorCell, i === 1 && s.decorCellFilled]}>
                <Text style={i === 1 ? s.decorX : s.decorO}>{sym}</Text>
              </View>
            ))}
          </View>

          <Animated.View style={[s.contentArea, { opacity, transform: [{ translateY: slide }] }]}>
            {menu === 'home' && <HomeMenu onSolo={() => navigate('solo')} onMulti={() => navigate('multi')} />}
            {menu === 'solo' && <SoloMenu onStart={onStartSolo} onBack={() => navigate('home')} />}
            {menu === 'multi' && (
              <MultiMenu
                isLoading={isLoading}
                onCreate={onCreateRoom}
                onJoin={() => navigate('join')}
                onBack={() => navigate('home')}
              />
            )}
            {menu === 'join' && (
              <JoinForm isLoading={isLoading} onJoin={onJoinRoom} onBack={() => navigate('multi')} />
            )}
          </Animated.View>

          {error && (
            <View style={s.errorBox}>
              <Ionicons name="warning-outline" size={rs(14)} color={colors.error} />
              <Text style={s.errorText}>{error}</Text>
            </View>
          )}

          {totalGames > 0 && <SessionStatsBox stats={stats} />}
          <RulesBox />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  container: {
    paddingHorizontal: rs(24),
    paddingTop: hs(12),
    paddingBottom: hs(40),
    alignItems: 'center',
    minHeight: '100%',
  },
  topRow: { flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center', gap: rs(6), marginBottom: hs(8) },
  topBtn: { padding: rs(8), borderRadius: rs(20) },
  decorGrid: { flexDirection: 'row', gap: 8, marginBottom: hs(20), opacity: 0.4 },
  decorCell: {
    width: rs(32), height: rs(32), borderRadius: 8, borderWidth: 1,
    borderColor: c.cyanDim, alignItems: 'center', justifyContent: 'center',
  },
  decorCellFilled: { backgroundColor: c.orangeGlow, borderColor: c.orangeDim },
  decorO: { fontSize: rs(16), color: c.cyan },
  decorX: { fontSize: rs(14), color: c.orange, fontWeight: '900' },
  contentArea: { width: '100%', marginBottom: hs(20) },
  errorBox: {
    flexDirection: 'row', alignItems: 'center', gap: rs(8),
    backgroundColor: c.errorGlow, borderWidth: 1, borderColor: c.error,
    borderRadius: 12, paddingHorizontal: rs(16), paddingVertical: rs(12),
    marginBottom: hs(16), width: '100%',
  },
  errorText: { color: c.error, fontSize: rs(13), flex: 1 },
});
