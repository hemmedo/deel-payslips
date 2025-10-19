import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import FastImage from 'react-native-fast-image';

import { BottomSheetModal } from '@/components/atoms';

type ImagePreviewModalProps = {
  filePath: string;
  onClose: () => void;
};

export function ImagePreviewModal({
  filePath,
  onClose,
}: ImagePreviewModalProps) {

  const imageUri = Platform.OS === 'android' ? `file://${filePath}` : filePath;

  return (
    <BottomSheetModal onClose={onClose} title="Image Preview">
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <FastImage
          resizeMode={FastImage.resizeMode.contain}
          source={{ uri: imageUri }}
          style={styles.image}
        />
      </ScrollView>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  image: {
    height: 600,
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  scrollView: {
    flex: 1,
  },
});
