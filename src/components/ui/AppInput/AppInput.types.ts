import { StyleProp, TextInputProps, TextStyle } from 'react-native';

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  isPassword?: boolean;
  isEmail?: boolean;
  isPhone?: boolean;
  isNumber?: boolean;
  isDate?: boolean;
  isTime?: boolean;
  placeHolderTextColor?: string;
  textStyle?: StyleProp<TextStyle>;
}
