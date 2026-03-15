import { useKeyBoard } from '@/hooks/useKeyBoard';
import { otpScreenTypes } from '../OtpScreen.types';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';

export const useOtpScreen = ({ navigation }: otpScreenTypes) => {
  const { isKeyboardVisible } = useKeyBoard();
  const [otpCode, setOtpCode] = useState<number | null>();

  const handleOtpSubmit = () => {
    navigation.navigate('ProfileSetupScreen');
  };

  const handleOtpCode = (val: string) => {
    setOtpCode(Number(val));
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  useFocusEffect(
    useCallback(() => {
      return () => {
        setOtpCode(null);
      };
    }, [])
  );

  return { isKeyboardVisible, handleOtpSubmit, setOtpCode, handleOtpCode, handleBackPress };
};
