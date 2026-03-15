import { PHONE_REGEX } from '@/constants/regex';
import { useKeyBoard } from '@/hooks/useKeyBoard';
import { useCallback, useEffect, useState } from 'react';
import { loginType } from '../LoginScreen.types';
import { useFocusEffect } from '@react-navigation/native';

export const useLogin = ({ navigation }: loginType) => {
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [isMobileNumberInvalid, setIsMobileNumberInvalid] = useState<boolean>(false);
  const { isKeyboardVisible } = useKeyBoard();

  const onMobileNumberChange = (text: string) => {
    setMobileNumber(text.trim());
  };

  useEffect(() => {
    if (mobileNumber.trim() && isMobileNumberInvalid) {
      setTimeout(() => {
        setIsMobileNumberInvalid(false);
      }, 2000);
    }
  }, [isMobileNumberInvalid, mobileNumber]);

  const onMobileNumberSubmit = () => {
    if (PHONE_REGEX.test(mobileNumber.trim())) {
      navigation.navigate('OtpScreen');
      //perform some action here
    } else {
      setIsMobileNumberInvalid(true);
    }
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  //when screen loses focus, set mobile number to empty string
  useFocusEffect(
    useCallback(() => {
      return () => {
        setMobileNumber('');
      };
    }, [])
  );

  return {
    mobileNumber,
    setMobileNumber,
    isMobileNumberInvalid,
    onMobileNumberChange,
    onMobileNumberSubmit,
    isKeyboardVisible,
    handleBackPress,
  };
};
