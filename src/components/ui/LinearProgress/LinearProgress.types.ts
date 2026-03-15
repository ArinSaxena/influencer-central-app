import { ViewStyle } from 'react-native';

export type LinearProgressProps = {
  styles: {
    progressBarContainer: ViewStyle;
    progressBarBackground: ViewStyle;
    progressBarFill: ViewStyle;
  };
  progressPercent: number;
}
