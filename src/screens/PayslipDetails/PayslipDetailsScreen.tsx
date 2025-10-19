import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { FileIcon } from '@/components/atoms';
import {
  DetailRow,
  ImagePreviewModal,
  PDFPreviewModal,
} from '@/components/molecules';
import { SafeScreen } from '@/components/templates';
import { usePayslips } from '@/context/PayslipContext';
import { showToast } from '@/hooks/toast/logic';
import type { Paths } from '@/navigation/paths';
import type { RootScreenProps } from '@/navigation/types';
import { downloadPayslip, sharePayslipFile } from '@/services/fileService';
import { useTheme } from '@/theme';
import { formatDateCompact } from '@/utils/dateFormatter';
import { getFileTypeLabel } from '@/utils/fileTypeUtils';

type Props = RootScreenProps<Paths.PayslipDetails>;

export default function PayslipDetailsScreen({ route }: Props) {
  const { payslipId } = route.params;
  const {
    getDownloadedFilePath,
    getPayslipById,
    setDownloadedFilePath: saveDownloadedFilePath,
  } = usePayslips();
  const { colors } = useTheme();

  const [isDownloading, setIsDownloading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const payslip = useMemo(() => getPayslipById(payslipId), [getPayslipById, payslipId]);
  const downloadedFilePath = useMemo(
    () => getDownloadedFilePath(payslipId),
    [getDownloadedFilePath, payslipId],
  );

  if (!payslip) {
    return (
      <SafeScreen>
        <View
          style={[
            styles.container,
            styles.centerContent,
            { backgroundColor: colors.gray900 },
          ]}
        >
          <Text style={[styles.errorText, { color: colors.gray400 }]}>
            Payslip not found
          </Text>
        </View>
      </SafeScreen>
    );
  }

  const handleDownload = useCallback(async () => {
    if (!payslip) return;

    setIsDownloading(true);
    try {
      const result = await downloadPayslip(payslip);

      if (result.success && result.filePath) {
        saveDownloadedFilePath(payslipId, result.filePath);
        showToast({
          message: 'Payslip downloaded successfully',
          variant: 'success',
        });
      } else {
        showToast({
          message: result.error || 'Unable to download payslip',
          variant: 'error',
        });
      }
    } catch {
      showToast({
        message: 'An unexpected error occurred',
        variant: 'error',
      });
    } finally {
      setIsDownloading(false);
    }
  }, [payslip, payslipId, saveDownloadedFilePath]);

  const handlePreview = useCallback(() => {
    if (!downloadedFilePath) {
      showToast({
        message: 'Please download the payslip first to preview it',
        variant: 'info',
      });
      return;
    }

    setShowPreview(true);
  }, [downloadedFilePath]);

  const handleShare = useCallback(async () => {
    if (!downloadedFilePath) {
      showToast({
        message: 'Please download the payslip first to share it',
        variant: 'info',
      });
      return;
    }

    await sharePayslipFile(downloadedFilePath);
  }, [downloadedFilePath]);

  const fromDateFormatted = useMemo(
    () => formatDateCompact(payslip.fromDate),
    [payslip.fromDate],
  );
  const toDateFormatted = useMemo(
    () => formatDateCompact(payslip.toDate),
    [payslip.toDate],
  );
  const fileTypeLabel = useMemo(
    () => getFileTypeLabel(payslip.file.type),
    [payslip.file.type],
  );

  return (
    <SafeScreen>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        style={[styles.container, { backgroundColor: colors.gray900 }]}
      >
        <View style={styles.content}>
          {}
          <View style={styles.iconContainer}>
            <FileIcon
              color={colors.purple500}
              size={80}
              type={payslip.file.type}
            />
          </View>

          {}
          <View style={styles.detailsContainer}>
            <DetailRow label="Payslip ID" value={payslip.id} />
            <DetailRow label="From Date" value={fromDateFormatted} />
            <DetailRow label="To Date" value={toDateFormatted} />
            <DetailRow label="File Type" value={fileTypeLabel} />
          </View>

          {}
          <Pressable
            accessibilityHint="Double tap to download the payslip to your device"
            accessibilityLabel={`Download payslip for ${fromDateFormatted} to ${toDateFormatted}`}
            accessibilityRole="button"
            disabled={isDownloading}
            onPress={handleDownload}
            style={({ pressed }) => [
              styles.button,
              styles.primaryButton,
              { backgroundColor: colors.purple500 },
              pressed && !isDownloading && styles.buttonPressed,
              isDownloading && styles.buttonDisabled,
            ]}
          >
            {isDownloading ? (
              <ActivityIndicator color={colors.background} size="small" />
            ) : (
              <Text
                style={[styles.buttonText, { color: colors.background, fontSize: 16 }]}
              >
                Download Payslip
              </Text>
            )}
          </Pressable>

          {}
          {downloadedFilePath && (
            <View style={styles.optionalActions}>
              <Pressable
                accessibilityHint="Double tap to preview the downloaded payslip"
                accessibilityLabel="Preview payslip"
                accessibilityRole="button"
                onPress={handlePreview}
                style={({ pressed }) => [
                  styles.button,
                  styles.secondaryButton,
                  { borderColor: colors.purple500 },
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text
                  style={[
                    styles.buttonText,
                    { color: colors.purple500, fontSize: 16 },
                  ]}
                >
                  Preview
                </Text>
              </Pressable>

              <Pressable
                accessibilityHint="Double tap to share the payslip"
                accessibilityLabel="Share payslip"
                accessibilityRole="button"
                onPress={handleShare}
                style={({ pressed }) => [
                  styles.button,
                  styles.secondaryButton,
                  { borderColor: colors.purple500 },
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text
                  style={[
                    styles.buttonText,
                    { color: colors.purple500, fontSize: 16 },
                  ]}
                >
                  Share
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>

      {}
      {showPreview && downloadedFilePath && (
        payslip.file.type === 'pdf' ? (
          <PDFPreviewModal
            filePath={downloadedFilePath}
            onClose={() => setShowPreview(false)}
          />
        ) : (
          <ImagePreviewModal
            filePath={downloadedFilePath}
            onClose={() => setShowPreview(false)}
          />
        )
      )}
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 12,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontWeight: '600',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  detailsContainer: {
    marginTop: 32,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  optionalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  primaryButton: {
    marginTop: 32,
  },
  scrollContent: {
    flexGrow: 1,
  },
  secondaryButton: {
    borderWidth: 2,
    flex: 1,
  },
});
