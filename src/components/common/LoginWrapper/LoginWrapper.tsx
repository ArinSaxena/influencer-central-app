import {
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  ImageBackground,
  View,
  Pressable,
} from 'react-native';
import { LoginWrapperTypes } from './LoginWrapper.types';
import { loginWrapperStyles as styles } from './LoginWrapper.styles';
import { IMAGES } from '@/assets';
import AppImage from '@/components/ui/AppImage';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginWrapper: React.FC<LoginWrapperTypes> = ({
  children,
  isKeyboardVisible,
  contentStyle,
  handleBackPress,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView enabled={isKeyboardVisible} behavior="padding" style={styles.container}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ImageBackground source={IMAGES.loginScreen.loginBackground} style={styles.loginFrame}>
            <Pressable onPress={handleBackPress} style={styles.backButton}>
              <AppImage source={IMAGES.loginScreen.headerBackIcon} style={styles.loginBackIcon} />
            </Pressable>
            {children}
          </ImageBackground>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginWrapper;
