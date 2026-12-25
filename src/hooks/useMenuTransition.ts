import { useCallback, useState } from 'react';
import { Animated } from 'react-native';
import { nativeDriver } from '@/theme/theme';

/** Menú actual con una transición corta: el anterior se desvanece y el nuevo entra desde abajo. */
export function useMenuTransition<T extends string>(initial: T) {
  const [menu, setMenu] = useState<T>(initial);
  const [opacity] = useState(() => new Animated.Value(1));
  const [slide] = useState(() => new Animated.Value(0));

  const navigate = useCallback((to: T) => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 110, useNativeDriver: nativeDriver }),
      Animated.timing(slide, { toValue: -10, duration: 110, useNativeDriver: nativeDriver }),
    ]).start(() => {
      setMenu(to);
      slide.setValue(14);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: nativeDriver }),
        Animated.spring(slide, { toValue: 0, tension: 120, friction: 14, useNativeDriver: nativeDriver }),
      ]).start();
    });
  }, [opacity, slide]);

  return { menu, navigate, opacity, slide };
}
