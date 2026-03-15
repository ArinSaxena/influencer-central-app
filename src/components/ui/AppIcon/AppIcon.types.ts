import { StyleProp, TextStyle } from 'react-native';
import { IconProps } from 'react-native-vector-icons/Icon';

export interface AppIconProps extends IconProps {
  iconSize?: number;
  iconColor?: string;
  iconStyle?: StyleProp<TextStyle>;
}
