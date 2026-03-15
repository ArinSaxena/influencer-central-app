import { forwardRef } from "react";
import { Image } from "react-native";
import { AppImageProps } from "./AppImage.types";


 const AppImage = forwardRef<Image, AppImageProps>((props, ref) => {
  return <Image ref={ref} {...props} />;
});

export default AppImage;