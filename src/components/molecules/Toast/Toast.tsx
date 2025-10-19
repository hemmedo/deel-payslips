import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import {
  subscribeToast,
  type ToastPayload,
} from '@/hooks/toast/logic';

const SHOW_Y = 0;
const HIDDEN_Y = 40;

export default function ToastHost() {
  const { fonts, colors, borders } = useTheme();
  const insets = useSafeAreaInsets();

  const [toast, setToast] = useState<ToastPayload | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const ty = useSharedValue(HIDDEN_Y);
  const opacity = useSharedValue(0);

  const aStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: ty.value }],
    opacity: opacity.value,
  }));

  useEffect(() => {
    const unsub = subscribeToast((payload) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      if (!payload) {
        ty.value = withTiming(HIDDEN_Y, { duration: 160 });
        opacity.value = withTiming(0, { duration: 140 });
        setTimeout(() => setToast(null), 180);
        return;
      }

      setToast(payload);
      ty.value = withSequence(
        withTiming(HIDDEN_Y, { duration: 0 }),
        withTiming(SHOW_Y, { duration: 180 })
      );
      opacity.value = withTiming(1, { duration: 160 });

      const dur = payload.duration ?? 1800;
      timeoutRef.current = setTimeout(() => {
        ty.value = withTiming(HIDDEN_Y, { duration: 180 });
        opacity.value = withTiming(0, { duration: 160 });
        setTimeout(() => setToast(null), 200);
      }, dur);
    });

    return () => {
      unsub();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [opacity, ty]);

  if (!toast) return null;

  const bg =
    toast.variant === 'success'
      ? colors.purple500
      : toast.variant === 'error'
        ? colors.red500
        : colors.gray800;

  const gray50Font = fonts.gray50 as { color?: string } | undefined;
  const fg = gray50Font?.color ?? colors.background;

  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <View
        pointerEvents="box-none"
        style={[
          styles.wrap,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        <Animated.View
          style={[
            aStyle,
            styles.toast,
            { backgroundColor: bg },
            borders?.rounded_16
          ]}
        >
          <Text style={[fonts.size_14, fonts.bold, { color: fg }]}>
            {toast.message}
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    alignItems: 'center',
  },
  toast: {
    alignSelf: 'center',
    alignItems: 'center',
    width: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});
