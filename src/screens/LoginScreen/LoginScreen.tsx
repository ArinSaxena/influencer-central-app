import { Text, View } from 'react-native';
import { LoginScreenStyles as styles } from './LoginScreen.styles';
import { IMAGES } from '@/assets';
import AppImage from '@/components/ui/AppImage';
import LinearGradient from 'react-native-linear-gradient';
import { AuthStackColors } from '@/theme/colors';
import AppInput from '@/components/ui/AppInput/AppInput';
import AppButton from '@/components/ui/AppButton';
import { useLogin } from './hooks/useLogin';
import { LOGIN_SCREEN_TEXT } from '@/constants/text';
import { loginType } from './LoginScreen.types';
import LoginWrapper from '@/components/common/LoginWrapper/LoginWrapper';
import { globalStyles as commonStyles } from '@/theme/globalStyles';

const LoginScreen = ({ navigation, route }: loginType) => {
  const { ...rest } = useLogin({ navigation, route });
  return (
    <LoginWrapper isKeyboardVisible={rest.isKeyboardVisible} handleBackPress={rest.handleBackPress}>
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <AppImage
            source={IMAGES.loginScreen.logo}
            style={styles.logo}
            accessibilityLabel={LOGIN_SCREEN_TEXT.APP_LOGO}
          />
          <View style={styles.logoTextContainer}>
            <Text
              style={styles.logoText}
              accessible={true}
              accessibilityLabel={LOGIN_SCREEN_TEXT.WELCOME_TO}
            >
              {LOGIN_SCREEN_TEXT.WELCOME_TO}
            </Text>
            <Text style={styles.logoText}>{LOGIN_SCREEN_TEXT.IMA_APP}</Text>
          </View>
        </View>

        <View style={styles.inputDetailsContainer}>
          <View style={styles.mobileDetailsContainer}>
            <Text style={styles.inputLabel}>Mobile Number</Text>
            <AppInput
              placeholder={LOGIN_SCREEN_TEXT.MOBILE_NUMBER_LABEL}
              placeHolderTextColor={AuthStackColors.PLACEHOLDER_TEXT_COLOR}
              style={styles.input}
              keyboardType="phone-pad"
              value={rest.mobileNumber}
              onChangeText={(text) => rest.onMobileNumberChange(text)}
              maxLength={10}
            />
            {rest.isMobileNumberInvalid && (
              <Text style={styles.errorText}>{LOGIN_SCREEN_TEXT.ERROR_MESSAGE}</Text>
            )}
          </View>
          <LinearGradient
            colors={[
              AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE,
              AuthStackColors.LOGIN_BUTTON_GRADIENT_TWO,
            ]}
            style={commonStyles.loginButtonStyles}
          >
            <AppButton
              title={LOGIN_SCREEN_TEXT.LOGIN_BUTTON_TITLE}
              style={commonStyles.loginButtonStyles}
              disabled={!rest.mobileNumber.trim()}
              textStyle={commonStyles.loginButtonTextStyles}
              onPress={rest.onMobileNumberSubmit}
            />
          </LinearGradient>
        </View>
      </View>
    </LoginWrapper>
  );
};

export default LoginScreen;
