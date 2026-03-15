import RootStackParamList from '@/navigation/stacks/RootStack/RootStack.types';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';

export const useProfileSetupScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const getProgressPercent = (index: number) => {
    const progress = [33, 66, 100];
    return progress[index] || 0;
  };

  const handleNext = (index: number) => {
    if (index < 3) {
      setActiveIndex(index);
    } else {
      navigation.navigate('AppTab', {
        screen: 'Home',
      });
    }
  };

  const handleBackPress = () => {
    if (activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  const progressPercent = getProgressPercent(activeIndex);

  const toggleCategory = (name: string) => {
    setSelectedCategories((prev) =>
      prev.includes(name) ? prev.filter((cat) => cat !== name) : [...prev, name]
    );
  };

  return {
    activeIndex,
    progressPercent,
    handleNext,
    handleBackPress,
    toggleCategory,
    selectedCategories,
  };
};
