import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import type { ThemeColors } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

/** Crea los estilos del componente y los rehace al cambiar el tema o el tamaño de la ventana. */
export function useStyles<T>(makeStyles: (c: ThemeColors) => T): T {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  // rs() y hs() leen el tamaño de la ventana, por eso cuenta como dependencia.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => makeStyles(colors), [makeStyles, colors, width, height]);
}
