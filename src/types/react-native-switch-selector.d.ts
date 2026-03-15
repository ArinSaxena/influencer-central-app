declare module 'react-native-switch-selector' {
  import * as React from 'react';

  export interface SwitchSelectorOption {
    label: string;
    value: any;
    testID?: string;
    accessibilityLabel?: string;
  }

  export interface SwitchSelectorProps {
    options: SwitchSelectorOption[];
    selectedValue: string;
    initial?: number;
    onPress(value: any): void;
    textColor?: string;
    selectedColor?: string;
    buttonColor?: string;
    borderColor?: string;
    borderRadius?: number;
    height?: number;
    hasPadding?: boolean;
    animationDuration?: number;
    valuePadding?: number;
    style?: any;
  }

  export default class SwitchSelector extends React.Component<SwitchSelectorProps> {}
}
