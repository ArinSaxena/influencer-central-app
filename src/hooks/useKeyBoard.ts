import { useState, useEffect } from 'react';
import { Keyboard } from 'react-native';

export const useKeyBoard = () => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);

  useEffect(() => {
    const keyBoardShown = Keyboard.addListener('keyboardDidShow', () => {
      setIsKeyboardVisible(true);
    });
    const keyBoardHidden = Keyboard.addListener('keyboardDidHide', () => {
      setIsKeyboardVisible(false);
    });

    return () => {
      keyBoardShown.remove();
      keyBoardHidden.remove();
    };
  }, []);

  return {
    isKeyboardVisible,
  };
};
