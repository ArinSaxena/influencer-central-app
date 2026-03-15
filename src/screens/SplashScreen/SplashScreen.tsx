import { Text, View } from 'react-native';
import { splashScreenStyles as styles } from './SplashScreen.styles';
import AppButton from '@/components/ui/AppButton';
import AppImage from '@/components/ui/AppImage';
import CircularProgress from '@/components/ui/CircularProgress';
import { InfluencerImages, getLoadingProgress } from './SplashScreen.utils';
import { AuthStackColors } from '@/theme/colors';
import { useSplashScreens } from './hooks/useSplashScreens';
import { IMAGES } from '@/assets';
import { splashScreenProps } from './SplashScreen.types';

const SplashScreen = ({ navigation, route }: splashScreenProps) => {
  const { activeIndex, handleNextPress, activeDetails, skipScreens } = useSplashScreens({
    navigation,
    route,
  });

  return (
    <View style={[styles.container, { backgroundColor: activeDetails.backgroundColor }]}>
      <View style={styles.topSection}>
        <AppButton
          title="Skip >"
          onPress={skipScreens}
          buttonStyle={styles.buttonStyles}
          textStyle={styles.buttonTextStyles}
        />
      </View>

      <View style={styles.middleSection}>
        <Text style={styles.affiliateText}>{activeDetails.title}</Text>
        <AppImage source={IMAGES.splashScreen.globeImage} />
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.influencerImagesContainer}>
          {InfluencerImages.map((item) => {
            return (
              <AppImage source={{ uri: item.image }} style={styles.influencerImage} key={item.id} />
            );
          })}
        </View>
        <View style={styles.bottomSectionTextContainer}>
          <Text style={styles.bottomSectionText}>Turn Your</Text>
          <Text style={styles.bottomSectionText}>Influence into</Text>
          <Text style={styles.bottomSectionText}>Income</Text>
        </View>
        <View style={styles.sliderContainer}>
          {Array.from({ length: 3 }).map((_, index) => {
            return (
              <View
                style={[styles.sliderDot, activeIndex === index && styles.activeSliderDot]}
                key={index}
              />
            );
          })}
        </View>
        <View style={styles.bottomSectionButtonContainer}>
          <CircularProgress
            size={80}
            strokeWidth={2}
            progressPercent={getLoadingProgress(activeIndex)}
            bgColor="rgba(255, 255, 255, 0.3)"
            progressColor={AuthStackColors.SPLASH_SCREEN_BUTTON}
          >
            <AppButton
              onPress={() => handleNextPress(activeIndex)}
              buttonStyle={styles.bottomSectionButton}
              textStyle={styles.bottomSectionButtonText}
              icon={<AppImage source={IMAGES.splashScreen.arrowRight} />}
              showIcon={true}
            />
          </CircularProgress>
        </View>
      </View>
    </View>
  );
};

export default SplashScreen;