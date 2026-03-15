import { forwardRef } from 'react';
import { TextInput } from 'react-native';
import { AppInputProps } from './AppInput.types';

const AppInput = forwardRef<TextInput, AppInputProps>(({ placeHolderTextColor, ...rest }, ref) => {
  return <TextInput ref={ref} {...rest} placeholderTextColor={placeHolderTextColor}/>;
});

export default AppInput;
