import LinearProgress from '@/components/ui/LinearProgress/LinearProgress.tsx';
import React from 'react';
import { View } from 'react-native';
import BioPreview from './components/BioPreview/BioPreview.tsx';
import CategorySelection from './components/CategorySelection/CategorySelection.tsx';
import Header from './components/Header/Header.tsx';
import LinkClaim from './components/LinkClaim/LinkClaim.tsx';
import { useProfileSetupScreen } from './hooks/useProfileSetupScreen';
import { profileSetupScreenStyles as styles } from './ProfileSetupScreen.styles';
import { categories } from './ProfileSetupScreen.utils.ts';
import LinearGradient from 'react-native-linear-gradient';
import { AuthStackColors } from '@/theme/colors';
import { globalStyles as commonStyles } from '@/theme/globalStyles';
import AppButton from '@/components/ui/AppButton';
import AppImage from '@/components/ui/AppImage';
import { IMAGES } from '@/assets';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfileSetupScreen = () => {
  const renderScreen = () => {
    switch (activeIndex) {
      case 0:
        return <LinkClaim />;
      case 1:
        return (
          <CategorySelection
            categories={categories}
            selectedCategories={selectedCategories}
            toggleCategory={toggleCategory}
          />
        );
      case 2:
        return <BioPreview />;
      default:
        return null;
    }
  };
  const {
    progressPercent,
    handleNext,
    activeIndex,
    handleBackPress,
    toggleCategory,
    selectedCategories,
  } = useProfileSetupScreen();

  console.log('activeIndex', activeIndex);
  return (
    <SafeAreaView style={styles.container}>
      <Header activeIndex={activeIndex} handleBackPress={handleBackPress} />
      <LinearProgress progressPercent={progressPercent} styles={styles} />

      <View style={styles.contentContainer}>
        <View style={styles.content}>
          {renderScreen()}

          <LinearGradient
            colors={[
              AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE,
              AuthStackColors.LOGIN_BUTTON_GRADIENT_TWO,
            ]}
            locations={[0, 0.5]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={commonStyles.loginButtonStyles}
          >
            <AppButton
              title="Next"
              onPress={() => handleNext(activeIndex + 1)}
              style={commonStyles.loginButtonStyles}
              buttonStyle={{ backgroundColor: 'transparent' }}
              textStyle={commonStyles.loginButtonTextStyles}
              icon={<AppImage source={IMAGES.profileSetup.navigateNext} />}
              showIcon={true}
            />
          </LinearGradient>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ProfileSetupScreen;
