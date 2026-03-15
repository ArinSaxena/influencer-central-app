import { StyleProp, ViewStyle } from 'react-native';

export interface LoginWrapperTypes {
  children: React.ReactNode;
  isKeyboardVisible: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  handleBackPress: () => void;
}
