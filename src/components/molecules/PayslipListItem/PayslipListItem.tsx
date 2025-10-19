import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';

import FileIcon from '@/components/atoms/FileIcon/FileIcon';
import { useTheme } from '@/theme';
import type { Payslip } from '@/types/payslip';
import { formatDateRange } from '@/utils/dateFormatter';
import { getFileTypeLabel } from '@/utils/fileTypeUtils';

type PayslipListItemProps = {
  payslip: Payslip;
  onPress: () => void;
  style?: ViewStyle;
};

export default function PayslipListItem({
  onPress,
  payslip,
  style = undefined,
}: PayslipListItemProps) {
  const { colors, fonts } = useTheme();

  const dateRange = formatDateRange(payslip.fromDate, payslip.toDate);
  const fileTypeLabel = getFileTypeLabel(payslip.file.type);

  return (
    <Pressable
      accessibilityHint="Double tap to view payslip details"
      accessibilityLabel={`Payslip for period ${dateRange}, ${fileTypeLabel}`}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.gray800,
          borderColor: colors.gray700,
        },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.iconContainer}>
        <FileIcon color={colors.purple500} size={32} type={payslip.file.type} />
      </View>

      <View style={styles.content}>
        <Text
          style={[
            styles.periodText,
            fonts.gray400,
            { color: colors.gray400, fontSize: 16, fontWeight: '600' },
          ]}
        >
          {dateRange}
        </Text>
        <Text
          style={[
            styles.fileTypeText,
            { color: colors.gray500, fontSize: 14 },
          ]}
        >
          {fileTypeLabel}
        </Text>
      </View>

      <View style={styles.chevronContainer}>
        <Text style={{ color: colors.gray500, fontSize: 20 }}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chevronContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  container: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 72,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 12,
  },
  fileTypeText: {
    marginTop: 4,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
  },
  periodText: {
    lineHeight: 22,
  },
  pressed: {
    opacity: 0.7,
  },
});
