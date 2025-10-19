import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import type { ComponentTheme } from '@/theme/types/theme';

interface AllStyle
  extends Record<string, AllStyle | ImageStyle | TextStyle | ViewStyle> {}

export default ({ backgrounds, fonts, layout, borders, gutters }: ComponentTheme) => {
  return {
    
    buttonCircle: {
      ...layout.justifyCenter,
      ...layout.itemsCenter,
      ...backgrounds.purple100,
      ...fonts.gray400,
      borderRadius: 35,
      height: 64,
      width: 64,
    },
    circle250: { borderRadius: 140, height: 250, width: 250 },

    card: {
      ...backgrounds.gray50,
      ...borders.rounded_16,
      ...gutters.padding_16,
    },

    qtyStepper: {
      container: { ...layout.row, ...layout.itemsCenter, ...gutters.gap_12 },
      sm: {
        btn: { ...borders.w_1, ...borders.rounded_8, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
        btnText: { ...fonts.bold, ...(fonts.size_18 ?? {}) },
        qtyWrap: { minWidth: 24, alignItems: 'center', justifyContent: 'center' },
        qtyText: { ...fonts.bold, ...(fonts.size_16 ?? {}), textAlign: 'center' },
      },
      md: {
        btn: { ...borders.w_1, ...borders.rounded_10, width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
        btnText: { ...fonts.bold, ...(fonts.size_20 ?? {}) },
        qtyWrap: { minWidth: 28, alignItems: 'center', justifyContent: 'center' },
        qtyText: { ...fonts.bold, ...(fonts.size_16 ?? {}), textAlign: 'center' },
      },
    },

    
    button: {
      lg: {
        container: {
          ...layout.row,
          ...layout.itemsCenter,
          ...layout.justifyCenter,
          ...backgrounds.gray800,
          borderRadius: 35,
          height: 64,           
          minWidth: 160,
          paddingHorizontal: 20,
        },
        label: {
          ...fonts.bold,
          ...(fonts.size_16 ?? {}),
          ...fonts.gray50,
        },
      },
      md: {
        container: {
          ...layout.row,
          ...layout.itemsCenter,
          ...layout.justifyCenter,
          ...backgrounds.gray800,
          borderRadius: 24,
          height: 48,
          minWidth: 140,
          paddingHorizontal: 16,
        },
        label: {
          ...fonts.bold,
          ...(fonts.size_14 ?? {}),
          ...fonts.gray50,
        },
      },
      sm: {
        container: {
          ...layout.row,
          ...layout.itemsCenter,
          ...layout.justifyCenter,
          ...backgrounds.gray800,
          borderRadius: 20,
          height: 40,
          minWidth: 120,
          paddingHorizontal: 14,
        },
        label: {
          ...fonts.bold,
          ...(fonts.size_14 ?? {}),
          ...fonts.gray50,
        },
      },
    },
  } as const satisfies AllStyle;
};
