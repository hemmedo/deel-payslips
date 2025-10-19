import type { ViewStyle } from 'react-native';
import type { Backgrounds } from '@/theme/types/backgrounds';
import type { UnionConfiguration } from '@/theme/types/config';





export const generateBackgrounds = (configuration: UnionConfiguration) => {
  return Object.entries(configuration.backgrounds ?? {}).reduce(
    (acc, [key, value]) => {
      return Object.assign(acc, {
        [`${key}`]: {
          backgroundColor: value,
        },
      });
    },
    {} as Backgrounds,
  );
};





export const staticBackgroundStyles = {} as const satisfies Record<
  string,
  ViewStyle
>;
