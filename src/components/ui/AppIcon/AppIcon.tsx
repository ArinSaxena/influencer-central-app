import React, { forwardRef } from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';
import { AppIconProps } from './AppIcon.types';



 const AppIcon = forwardRef<Icon, AppIconProps>(
  ({iconColor, iconSize, style, ...rest }, ref) => {
    return (
      <Icon
        color={iconColor}
        size={iconSize}
        style={style}
        {...rest}
        ref={ref}
      />
    );
  }
);

export default AppIcon;
