import { Platform } from 'react-native';
import * as RNFS from '@dr.pogodin/react-native-fs';






export function getAssetRelativePath(assetName: string): string {
  return `payslips/${assetName}`;
}






export function getBundledAssetPath(assetName: string): string {
  
  return `${RNFS.MainBundlePath}/assets/payslips/${assetName}`;
}







export async function bundledAssetExists(assetName: string): Promise<boolean> {
  if (Platform.OS === 'android') {
    
    
    return true;
  }

  const assetPath = getBundledAssetPath(assetName);
  return RNFS.exists(assetPath);
}
