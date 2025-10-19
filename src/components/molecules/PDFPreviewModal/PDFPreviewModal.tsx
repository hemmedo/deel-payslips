import React from 'react';
import { Dimensions, Platform, StyleSheet, View } from 'react-native';
import Pdf from 'react-native-pdf';

import { BottomSheetModal } from '@/components/atoms';

type PDFPreviewModalProps = {
  filePath: string;
  onClose: () => void;
};

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export function PDFPreviewModal({
  filePath,
  onClose,
}: PDFPreviewModalProps) {

  const source = {
    uri: Platform.OS === 'android' ? `file://${filePath}` : filePath,
    cache: true,
  };

  return (
    <BottomSheetModal onClose={onClose} title="PDF Preview">
      <View style={styles.container}>
        <Pdf
          enablePaging
          fitPolicy={0}
          onError={error => {
            
            if (__DEV__) {
              // eslint-disable-next-line no-console
              console.error('PDF Error:', error);
            }
          }}
          onLoadComplete={numberOfPages => {
            
            if (__DEV__) {
              // eslint-disable-next-line no-console
              console.log(`PDF loaded: ${numberOfPages} pages`);
            }
          }}
          source={source}
          style={styles.pdf}
          trustAllCerts={false}
        />
      </View>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: SCREEN_HEIGHT * 0.9 - 100, 
    padding: 16,
  },
  pdf: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
