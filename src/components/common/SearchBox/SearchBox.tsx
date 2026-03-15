import { View, Text, TextInput } from 'react-native';
import React, { forwardRef } from 'react';
import { SearchBoxInputProps } from './SearchBox.types';
import AppInput from '@/components/ui/AppInput/AppInput';
import { searchBoxStyles as styles } from './SearchBox.styles';

const SearchBox = forwardRef<TextInput, SearchBoxInputProps>(({ searchIcon, ...rest }, ref) => {
  return (
    <View style={styles.container}>
      {searchIcon}
      <AppInput ref={ref} {...rest} />
    </View>
  );
});

export default SearchBox;
