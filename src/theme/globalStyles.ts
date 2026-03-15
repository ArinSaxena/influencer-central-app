import { StyleSheet } from 'react-native';
import { BORDER_RADII } from './borderStyles';
import { flexStyles } from './flexStyles';
import { FONT_FAMILIES, FONT_SIZES } from './typography';
import { COLORS } from './colors';

export const globalStyles = StyleSheet.create({
  loginButtonStyles: {
    width: '100%',
    height: 50,
    borderRadius: BORDER_RADII.M,
    backgroundColor: 'transparent',
    ...flexStyles.flexCenter,
  },
  loginButtonTextStyles: {
    fontSize: FONT_SIZES.S,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD,
    color: COLORS.WHITE,
  },
  ProfileButtonStyles: {
    width: '100%',
    height: 50,
    borderRadius: BORDER_RADII.M,
    backgroundColor: 'transparent',
    ...flexStyles.flexCenter,
  },
});
