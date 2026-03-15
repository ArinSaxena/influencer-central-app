import { BORDER_RADII, BORDER_WIDTHS } from '@/theme/borderStyles';
import { AuthStackColors, COLORS } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { FONT_FAMILIES, FONT_SIZES, FONT_WEIGHTS } from '@/theme/typography';
import { StyleSheet } from 'react-native';

export const splashScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AuthStackColors.SPLASH_SCREEN_ONE,
    paddingHorizontal: '4%',
    justifyContent: 'space-between',
    paddingTop: '14%',
    paddingBottom: '16%',
  },
  topSection: {
    ...flexStyles.flexRow,
    ...flexStyles.justifyEnd,
    width: '100%',
  },
  middleSection: {
    position: 'relative',
    ...flexStyles.alignCenter,
    flex: 1,
    justifyContent: 'center',
  },
  bottomSection: {
    ...flexStyles.alignCenter,
    gap: 40,
  },
  buttonStyles: {
    backgroundColor: 'transparent',
    borderColor: COLORS.WHITE,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: BORDER_WIDTHS.THIN,
    borderRadius: BORDER_RADII.CIRCLE,
  },
  buttonTextStyles: {
    color: COLORS.WHITE,
  },
  affiliateText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZES.HEADLINE_4,
    position: 'absolute',
    alignSelf: 'center',
    top: '40%',
    zIndex: 1,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD_ALT,
  },
  influencerImagesContainer: {
    ...flexStyles.flexRow,
    ...flexStyles.justifyCenter,
    width: '100%',
    gap: -10,
  },
  influencerImage: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADII.CIRCLE,
    borderWidth: 2,
    borderColor: COLORS.WHITE,
  },
  bottomSectionTextContainer: {
    ...flexStyles.alignCenter,
    width: '100%',
    gap: 4,
  },
  bottomSectionText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZES.HEADING_XXL,
    textAlign: 'center',
    fontWeight: FONT_WEIGHTS.BOLD,
    lineHeight: FONT_SIZES.HEADING_XXL * 1,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD_ALT,
  },
  sliderContainer: {
    ...flexStyles.flexRow,
    ...flexStyles.justifyCenter,
    width: '100%',
    gap: 8,
  },
  activeSliderDot: {
    backgroundColor: COLORS.WHITE,
    width: 24,
    height: 6,
    borderRadius: BORDER_RADII.CIRCLE,
  },
  sliderDot: {
    width: 12,
    height: 6,
    borderRadius: BORDER_RADII.CIRCLE,
    backgroundColor: COLORS.GRAY,
  },
  bottomSectionButtonContainer: {
    ...flexStyles.alignCenter,
    width: '100%',
    marginTop: 20,
  },
  bottomSectionButton: {
    backgroundColor: AuthStackColors.SPLASH_SCREEN_BUTTON,
    height: 56,
    width: 56,
    borderRadius: 28,
    ...flexStyles.flexCenter,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bottomSectionButtonText: {
    color: COLORS.WHITE,
    fontSize: 18,
    fontWeight: FONT_WEIGHTS.BOLD,
  },
});
