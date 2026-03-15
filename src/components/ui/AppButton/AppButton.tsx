import React, { forwardRef } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { AppButtonProps } from './AppButton.types';
import { appButtonStyles as styles } from './AppButton.styles';

const AppButton = forwardRef<React.ElementRef<typeof TouchableOpacity>, AppButtonProps>(
  (
    {
      icon,
      showIcon = false,
      title,
      loading = false,
      disabled = false,
      onPress,
      textStyle,
      buttonStyle,
      indicatorStyle,
      ...rest
    },
    ref
  ) => {
    return (
      <TouchableOpacity
        ref={ref}
        style={buttonStyle}
        disabled={disabled || loading}
        onPress={onPress}
        accessible
        accessibilityLabel={title}
        accessibilityRole="button"
        {...rest}
      >
        {loading ? (
          <ActivityIndicator style={indicatorStyle} />
        ) : (
          <View style={styles.buttonContent}>
            {title && <Text style={textStyle}>{title}</Text>}
            {showIcon && icon}
          </View>
        )}
      </TouchableOpacity>
    );
  }
);

export default AppButton;
