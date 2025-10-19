import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

type DetailRowProps = {
  label: string;
  value: string;
};

function DetailRow({ label, value }: DetailRowProps) {
  const { colors, fonts } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.gray500 }]}>{label}</Text>
      <Text
        style={[styles.value, fonts.gray400, { color: colors.gray400, fontSize: 16 }]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
  },
  value: {
    fontWeight: '600',
  },
});

export default DetailRow;
