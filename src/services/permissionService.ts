import { Platform, Alert } from 'react-native';
import {
  PERMISSIONS,
  RESULTS,
  check,
  request,
  type Permission,
} from 'react-native-permissions';








export async function checkAndRequestStoragePermission(): Promise<boolean> {
  if (Platform.OS === 'ios') {
    
    return true;
  }

  
  if (Platform.OS === 'android') {
    const androidVersion = Platform.Version;

    
    
    if (typeof androidVersion === 'number' && androidVersion >= 29) {
      return true;
    }

    
    const permission: Permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;

    try {
      const result = await check(permission);

      switch (result) {
        case RESULTS.GRANTED:
          return true;

        case RESULTS.DENIED:
          const requestResult = await request(permission);
          if (requestResult === RESULTS.GRANTED) {
            return true;
          }
          Alert.alert(
            'Permission Required',
            'Storage permission is required to download payslips.',
          );
          return false;

        case RESULTS.BLOCKED:
          Alert.alert(
            'Permission Blocked',
            'Storage permission is blocked. Please enable it in app settings.',
          );
          return false;

        case RESULTS.UNAVAILABLE:
        case RESULTS.LIMITED:
        default:
          return false;
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error checking storage permission:', error);
      return false;
    }
  }

  return false;
}
