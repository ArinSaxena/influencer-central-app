import { BORDER_RADII } from '@/theme/borderStyles';
import { COLORS } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { FONT_FAMILIES, FONT_SIZES, FONT_WEIGHTS } from '@/theme/typography';
import { StyleSheet } from 'react-native';

export const otpScreenStyles = StyleSheet.create({
  container: {
    borderColor: COLORS.WHITE,
  },

  otpInputSection: {
    ...flexStyles.alignCenter,
    ...flexStyles.justifyCenter,
    paddingHorizontal: '4%',
  },
  logoSection: {
    ...flexStyles.alignCenter,
    gap: 16,
  },

  otpInputContainer: {
    ...flexStyles.flexRow,
    gap: 20,
    marginTop: '6%',
  },
  otpInputStyles: {
    height: 70,
    width: 70,
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADII.XL,
    fontSize: FONT_SIZES.L,
    fontWeight: FONT_WEIGHTS.MEDIUM,
    color: COLORS.BLACK,
  },
  logo: {
    height: 48,
    width: 52,
  },
  labeltext: {
    fontSize: FONT_SIZES.HEADING_3XL,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD,
    color: COLORS.WHITE,
  },
  textSection: {
    ...flexStyles.flexRow,
    gap: 10,
    marginTop: '4%',
  },
  notReceivedText: {
    color: COLORS.GREY_TEXT,
    fontSize: FONT_SIZES.M,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_MEDIUM,
  },
  resendTextStyles: {
    color: COLORS.WHITE,
    textDecorationLine: 'underline',
    fontSize: FONT_SIZES.M,
  },
  resendStyles: {
    ...flexStyles.flexCenter,
  },
  buttonStyles: {
    marginTop: '6%',
  },
});
