import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import type { ReactNode } from 'react';

import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { useCallback, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

type BottomSheetModalProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function BottomSheetModal({
  children,
  onClose,
  title,
}: BottomSheetModalProps) {
  const { colors } = useTheme();
  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleSheetChanges = useCallback(
    (index: number) => {
      if (index === -1) {
        onClose();
      }
    },
    [onClose],
  );

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.5}
        pressBehavior="close"
      />
    ),
    [],
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      activeOffsetY={[-10, 10]}
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: colors.background }}
      enableContentPanningGesture={false}
      enablePanDownToClose
      failOffsetX={[-10, 10]}
      handleIndicatorStyle={{ backgroundColor: colors.gray700 }}
      index={0}
      onChange={handleSheetChanges}
      snapPoints={['90%']}
    >
      <BottomSheetView style={styles.container}>
        {}
        <View style={[styles.header, { borderBottomColor: colors.gray800 }]}>
          <View style={styles.headerLeft} />
          <Text style={[styles.title, { color: colors.gray400 }]}>{title}</Text>
          <Pressable
            accessibilityLabel="Close modal"
            accessibilityRole="button"
            onPress={onClose}
            style={styles.closeButton}
          >
            <Text style={[styles.closeText, { color: colors.purple500 }]}>
              Close
            </Text>
          </Pressable>
        </View>

        {}
        <View style={styles.content}>{children}</View>
      </BottomSheetView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  closeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  closeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  headerLeft: {
    width: 60,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
