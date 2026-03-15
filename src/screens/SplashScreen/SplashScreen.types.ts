import { RootStackParamList } from '@/navigation/stacks/AuthStack/AuthStack.types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export interface ActiveDetailsProps {
  title: string;
  backgroundColor: string;
}

export type splashScreenProps = NativeStackScreenProps<RootStackParamList, 'SplashScreen'>;
