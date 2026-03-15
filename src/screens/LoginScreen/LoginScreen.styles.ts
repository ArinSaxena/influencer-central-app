import { BORDER_RADII } from '@/theme/borderStyles';
import { COLORS } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { FONT_FAMILIES, FONT_SIZES } from '@/theme/typography';
import { StyleSheet } from 'react-native';

export const LoginScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '4%',
    gap: '6%',
  },

  logoContainer: {
    ...flexStyles.alignCenter,
    alignSelf: 'center',
  },
  logo: {
    height: 48,
    width: 52,
  },
  logoTextContainer: {
    width: '100%',
    ...flexStyles.alignCenter,
    marginTop: '4%',
  },
  logoText: {
    fontSize: FONT_SIZES.HEADING_3XL,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD,
    color: COLORS.WHITE,
    opacity: 4,
  },
  inputDetailsContainer: {
    gap: 20,
  },
  mobileDetailsContainer: {
    width: '100%',
    rowGap: 10,
  },
  inputLabel: {
    fontSize: FONT_SIZES.S,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_MEDIUM,
    color: COLORS.WHITE,
  },
  input: {
    borderRadius: BORDER_RADII.M,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: '4%',
    height: 50,
    fontSize: FONT_SIZES.M,
  },

  errorText: {
    color: COLORS.ERROR_TEXT,
    fontSize: FONT_SIZES.M,
  },
});
