import { StyleProp, TextInputProps, TextStyle } from 'react-native';

export interface OtpInputsProps extends TextInputProps {
  getOtp: (otp: string) => void;
  inputBoxStyles?: StyleProp<TextStyle>;
  otpLength?: number;
}
