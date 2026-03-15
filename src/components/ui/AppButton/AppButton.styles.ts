import { flexStyles } from '@/theme/flexStyles';
import { StyleSheet } from 'react-native';

export const appButtonStyles = StyleSheet.create({
  buttonContent: {
    ...flexStyles.flexRow,
    ...flexStyles.flexCenter,
  },
});
