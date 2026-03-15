import { useState } from 'react';
import { splashScreenDynamicItems } from '../SplashScreen.utils';
import { ActiveDetailsProps, splashScreenProps } from '../SplashScreen.types';

export const useSplashScreens = ({ navigation }: splashScreenProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeDetails, setActiveDetails] = useState<ActiveDetailsProps>({
    backgroundColor: splashScreenDynamicItems[0].backgroundColor,
    title: splashScreenDynamicItems[0].title,
  });

  const skipScreens = () => {
    navigation.navigate('LoginScreen');
  };

  const handleNextPress = (index: number) => {
    const nextIndex = index + 1;

    const isLastScreen = nextIndex > 2;
    const isValidIndex = splashScreenDynamicItems[nextIndex] !== undefined;

    if (isLastScreen || !isValidIndex) {
      setActiveIndex(0);
      skipScreens();
      return;
    }

    setActiveIndex(nextIndex);
    setActiveDetails({
      backgroundColor: splashScreenDynamicItems[nextIndex].backgroundColor,
      title: splashScreenDynamicItems[nextIndex].title,
    });
  };

  return { activeIndex, setActiveIndex, activeDetails, handleNextPress, skipScreens };
};
