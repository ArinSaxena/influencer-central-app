import { TextInput } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { OtpInputsProps } from './OtpInput.types';
import { useFocusEffect } from '@react-navigation/native';

const OtpInput: React.FC<OtpInputsProps> = ({ getOtp, otpLength = 4, inputBoxStyles }) => {
  const [otp, setOtp] = useState<string[]>(Array(otpLength).fill(''));
  const otpTextInput = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (otpTextInput.current[0]) {
      otpTextInput.current[0]?.focus();
    }
  }, []);

  const focusNext = (index: number, value: string) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    getOtp(newOtp.join(''));

    if (value && index < otpTextInput.current.length - 1) {
      otpTextInput.current[index + 1]?.focus();
    }
    if (index === otpTextInput.current.length - 1) {
      otpTextInput.current[index]?.blur();
    }
  };

  const focusPrevious = (key: string, index: number) => {
    if (key === 'Backspace' && index !== 0) {
      otpTextInput.current[index - 1]?.focus();
    }
  };

  const renderInputs = () => {
    return Array(otpLength)
      .fill(0)
      .map((_, index) => (
        <TextInput
          key={index}
          style={inputBoxStyles}
          keyboardType="numeric"
          maxLength={1}
          textAlign="center"
          onChangeText={(value) => focusNext(index, value)}
          onKeyPress={({ nativeEvent }) => focusPrevious(nativeEvent.key, index)}
          ref={(ref) => {
            otpTextInput.current[index] = ref;
          }}
        />
      ));
  };

  return <>{renderInputs()}</>;
};

export default OtpInput;
