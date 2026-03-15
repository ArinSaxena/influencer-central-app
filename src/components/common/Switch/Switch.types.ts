import { SwitchSelectorProps } from 'react-native-switch-selector';

export interface SwitchProps extends SwitchSelectorProps {
  options: SwitchOption[];
  onPress: (value: string) => void;
  selectedValue: string;
}

export interface SwitchOption {
  label: string;
  value: string;
  testID?: string;
  accessibilityLabel?: string;
}
