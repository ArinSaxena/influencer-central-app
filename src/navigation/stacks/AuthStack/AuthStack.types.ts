import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  SplashScreen: undefined;
  LoginScreen: undefined;
  OtpScreen: undefined;
  ProfileSetupScreen: undefined;
};

export type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'SplashScreen'>;

export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'LoginScreen'>;

export type OtpScreenProps = NativeStackScreenProps<RootStackParamList, 'OtpScreen'>;

export type ProfileSetupScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ProfileSetupScreen'
>;
