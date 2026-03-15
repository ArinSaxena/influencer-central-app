import { View, Text } from 'react-native';
import React from 'react';
import { switchSelectorStyles as styles } from './Switch.styles';
import SwitchSelector from 'react-native-switch-selector';
import { SwitchProps } from './Switch.types';

const SwitchSelectorComponent: React.FC<SwitchProps> = ({
  options,
  onPress,
  selectedValue,
  ...rest
}) => {
  return (
    <SwitchSelector options={options} onPress={onPress} selectedValue={selectedValue} {...rest} />
  );
};

export default SwitchSelectorComponent;
