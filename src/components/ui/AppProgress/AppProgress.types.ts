import { StyleProp, ViewStyle } from 'react-native';

export interface AppProgressProps {
  barContainerStyles: StyleProp<ViewStyle>;
  barStyles: StyleProp<ViewStyle>;
  width: number | string;
}
// export interface AppProgressProps {
//   progressPercent: number;
// }