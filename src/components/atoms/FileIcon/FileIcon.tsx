import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import type { FileType } from '@/types/payslip';
import { useTheme } from '@/theme';

type FileIconProps = {
  type: FileType;
  size?: number;
  color?: string;
};

export default function FileIcon({
  color = undefined,
  size = 24,
  type,
}: FileIconProps) {
  const { colors } = useTheme();
  const iconColor = color ?? colors.purple500;
  if (type === 'pdf') {
    return (
      <View style={[styles.container, { height: size, width: size }]}>
        <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
          <Path
            d="M7 18H17V16H7V18Z"
            fill={iconColor}
            stroke={iconColor}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <Path
            d="M17 14H7V12H17V14Z"
            fill={iconColor}
            stroke={iconColor}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <Path
            d="M7 10H11V8H7V10Z"
            fill={iconColor}
            stroke={iconColor}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <Path
            d="M19 2H5C3.89543 2 3 2.89543 3 4V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V4C21 2.89543 20.1046 2 19 2Z"
            stroke={iconColor}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </Svg>
      </View>
    );
  }

  
  return (
    <View style={[styles.container, { height: size, width: size }]}>
      <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
        <Rect
          height="18"
          rx="2"
          stroke={iconColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          width="18"
          x="3"
          y="3"
        />
        <Path
          d="M8.5 10C9.32843 10 10 9.32843 10 8.5C10 7.67157 9.32843 7 8.5 7C7.67157 7 7 7.67157 7 8.5C7 9.32843 7.67157 10 8.5 10Z"
          fill={iconColor}
        />
        <Path
          d="M21 15L16 10L5 21"
          stroke={iconColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
