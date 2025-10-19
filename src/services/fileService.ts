import { Platform } from 'react-native';
import * as RNFS from '@dr.pogodin/react-native-fs';
import Share from 'react-native-share';

import type { Payslip } from '@/types/payslip';
import { showToast } from '@/hooks/toast/logic';
import {
  getAssetRelativePath,
  getBundledAssetPath,
} from '@/utils/assetHelper';

import { checkAndRequestStoragePermission } from './permissionService';

export type DownloadResult = {
  success: boolean;
  filePath?: string;
  error?: string;
};




function getDownloadDirectory(): string {
  
  
  return RNFS.DocumentDirectoryPath;
}






export async function downloadPayslip(
  payslip: Payslip,
): Promise<DownloadResult> {
  try {
    
    const hasPermission = await checkAndRequestStoragePermission();
    if (!hasPermission) {
      return {
        error: 'Storage permission denied',
        success: false,
      };
    }

    
    const downloadDir = getDownloadDirectory();

    
    const payslipsDir = `${downloadDir}/Payslips`;
    const dirExists = await RNFS.exists(payslipsDir);
    if (!dirExists) {
      await RNFS.mkdir(payslipsDir);
    }

    
    const fileExtension = payslip.file.type === 'pdf' ? 'pdf' : 'jpg';
    const fileName = `${payslip.id}.${fileExtension}`;
    const destPath = `${payslipsDir}/${fileName}`;

    
    const fileExists = await RNFS.exists(destPath);
    if (fileExists) {
      
      return {
        filePath: destPath,
        success: true,
      };
    }

    
    
    
    
    if (Platform.OS === 'android') {
      
      const assetPath = getAssetRelativePath(payslip.file.uri);
      await RNFS.copyFileAssets(assetPath, destPath);
    } else {
      
      const sourcePath = getBundledAssetPath(payslip.file.uri);

      
      const sourceExists = await RNFS.exists(sourcePath);
      if (!sourceExists) {
        return {
          error: `Bundled asset not found: ${payslip.file.uri}`,
          success: false,
        };
      }

      await RNFS.copyFile(sourcePath, destPath);
    }

    return {
      filePath: destPath,
      success: true,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.error('Error copying payslip:', errorMessage);
    }
    return {
      error: errorMessage,
      success: false,
    };
  }
}





export async function openPayslipFile(filePath: string): Promise<void> {
  try {
    const fileExists = await RNFS.exists(filePath);
    if (!fileExists) {
      showToast({
        message: 'File not found. Please download the payslip first',
        variant: 'error',
      });
      return;
    }

    
    await Share.open({
      url: Platform.OS === 'android' ? `file://${filePath}` : filePath,
      type: filePath.endsWith('.pdf') ? 'application/pdf' : 'image/*',
      failOnCancel: false,
    });
  } catch (error) {
    if (error instanceof Error && error.message !== 'User did not share') {
      showToast({
        message: 'Unable to open file',
        variant: 'error',
      });
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.error('Error opening file:', error);
      }
    }
  }
}





export async function sharePayslipFile(filePath: string): Promise<void> {
  try {
    const fileExists = await RNFS.exists(filePath);
    if (!fileExists) {
      showToast({
        message: 'File not found. Please download the payslip first',
        variant: 'error',
      });
      return;
    }

    await Share.open({
      url: Platform.OS === 'android' ? `file://${filePath}` : filePath,
      type: filePath.endsWith('.pdf') ? 'application/pdf' : 'image/*',
    });
  } catch (error) {
    if (error instanceof Error && error.message !== 'User did not share') {
      showToast({
        message: 'Unable to share file',
        variant: 'error',
      });
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.error('Error sharing file:', error);
      }
    }
  }
}
