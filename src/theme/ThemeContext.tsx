import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeColors, darkColors, lightColors } from './theme';

interface ThemeCtx {
  colors: ThemeColors;
  isDark: boolean;
  toggle: () => void;
}

const Ctx = createContext<ThemeCtx>({ colors: darkColors, isDark: true, toggle: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme();
  // null: se sigue el tema del sistema hasta que la persona elija uno.
  const [manual, setManual] = useState<boolean | null>(null);
  const isDark = manual ?? scheme !== 'light';

  return (
    <Ctx.Provider value={{ colors: isDark ? darkColors : lightColors, isDark, toggle: () => setManual(!isDark) }}>
      {children}
    </Ctx.Provider>
  );
}

export const useTheme = () => useContext(Ctx);
