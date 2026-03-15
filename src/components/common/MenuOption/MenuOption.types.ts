import { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

export interface MenuOptionItem {
  optionName: string;
  onPress: () => void;
  icon?: ReactNode;
}

export interface MenuOptionProps {
  visible: boolean;
  onClose: () => void;
  options: MenuOptionItem[];
  anchorPosition?: {
    x: number;
    y: number;
  };
  containerStyle?: StyleProp<ViewStyle>;
  optionStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<ViewStyle>;
}
