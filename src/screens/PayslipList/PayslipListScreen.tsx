import React from 'react';
import type {
  ListRenderItem} from 'react-native';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { PayslipListItem } from '@/components/molecules';
import { SafeScreen } from '@/components/templates';
import { usePayslips } from '@/context/PayslipContext';
import { Paths } from '@/navigation/paths';
import type { RootScreenProps } from '@/navigation/types';
import { useTheme } from '@/theme';
import type { Payslip } from '@/types/payslip';

type Props = RootScreenProps<Paths.PayslipList>;

export default function PayslipListScreen({ navigation }: Props) {
  const { payslips } = usePayslips();
  const { colors, fonts } = useTheme();

  const handlePayslipPress = (payslipId: string) => {
    navigation.navigate(Paths.PayslipDetails, { payslipId });
  };

  const renderItem: ListRenderItem<Payslip> = ({ item }) => (
    <PayslipListItem
      onPress={() => handlePayslipPress(item.id)}
      payslip={item}
      style={styles.listItem}
    />
  );

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text
        style={[
          styles.emptyText,
          fonts.gray500,
          { color: colors.gray500, fontSize: 16 },
        ]}
      >
        No payslips available
      </Text>
    </View>
  );

  return (
    <SafeScreen>
      <View style={[styles.container, { backgroundColor: colors.gray900 }]}>
        <FlatList
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={renderEmptyComponent}
          accessible
          accessibilityLabel="List of payslips"
          contentContainerStyle={styles.listContent}
          data={payslips}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  listItem: {
    marginBottom: 0,
  },
  separator: {
    height: 12,
  },
});
