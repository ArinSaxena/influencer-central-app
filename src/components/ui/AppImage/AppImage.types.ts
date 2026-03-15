import { ImageProps, ImageSourcePropType, ImageStyle, StyleProp } from 'react-native';

export interface AppImageProps extends ImageProps {
  source: ImageSourcePropType;
  resizeMode?: ImageProps['resizeMode'];
  style?: StyleProp<ImageStyle>;
}
