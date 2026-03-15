import { Text, View } from 'react-native';
import { useOtpScreen } from './hooks/useOtpScreen';
import { otpScreenStyles as styles } from './OtpScreen.styles';
import { otpScreenTypes } from './OtpScreen.types';
import { IMAGES } from '@/assets';
import OtpInput from '@/components/forms/OtpInput/OtpInput';
import AppImage from '@/components/ui/AppImage';
import { LOGIN_SCREEN_TEXT, OTP_SCREEN_TEXT } from '@/constants/text';
import LoginWrapper from '@/components/common/LoginWrapper/LoginWrapper';
import AppButton from '@/components/ui/AppButton';
import { AuthStackColors } from '@/theme/colors';
import LinearGradient from 'react-native-linear-gradient';
import { globalStyles as commonStyles } from '@/theme/globalStyles';

const OtpScreen = ({ navigation, route }: otpScreenTypes) => {
  const { isKeyboardVisible, handleOtpSubmit, handleOtpCode, handleBackPress } = useOtpScreen({
    navigation,
    route,
  });
  return (
    <LoginWrapper isKeyboardVisible={isKeyboardVisible} handleBackPress={handleBackPress}>
      <View style={styles.container}>
        <View style={styles.logoSection}>
          <AppImage
            source={IMAGES.loginScreen.logo}
            style={styles.logo}
            accessibilityLabel={LOGIN_SCREEN_TEXT.APP_LOGO}
          />
          <Text style={styles.labeltext}>{OTP_SCREEN_TEXT.ENTER_DIGIT_CODE}</Text>
        </View>
        <View style={styles.otpInputSection}>
          <View style={styles.otpInputContainer}>
            <OtpInput getOtp={handleOtpCode} otpLength={4} inputBoxStyles={styles.otpInputStyles} />
          </View>
          <View style={styles.textSection}>
            <Text style={styles.notReceivedText}>{OTP_SCREEN_TEXT.NOT_RECEIVED}</Text>
            <AppButton
              title={OTP_SCREEN_TEXT.RESEND_CODE}
              textStyle={styles.resendTextStyles}
              style={styles.resendStyles}
              showIcon={false}
            />
          </View>
          <LinearGradient
            colors={[
              AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE,
              AuthStackColors.LOGIN_BUTTON_GRADIENT_TWO,
            ]}
            style={[commonStyles.loginButtonStyles, styles.buttonStyles]}
          >
            <AppButton
              title={OTP_SCREEN_TEXT.DONE}
              style={commonStyles.loginButtonStyles}
              disabled={false}
              textStyle={commonStyles.loginButtonTextStyles}
              onPress={handleOtpSubmit}
            />
          </LinearGradient>
        </View>
      </View>
    </LoginWrapper>
  );
};

export default OtpScreen;
