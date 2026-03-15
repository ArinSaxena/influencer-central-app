import { StyleSheet } from 'react-native';

export const BORDER_RADII = {
  XXXS: 2,
  XXS: 4,
  XS: 6,
  S: 8,
  M: 10,
  L: 12,
  XL: 16,
  XXL: 20,
  SEMI_CIRCLE: 30,
  CIRCLE: 50,
  CIRCLE_LARGE: 80,
  CIRCLE_LARGEST: 100,
};

export const BORDER_WIDTHS = {
  NONE: 0,
  LIGHT: 0.5,
  THIN: 1,
  MEDIUM: 2,
  SLENDER: 3,
  THICK: 4,
  THICKER: 5,
  DENSE: 8,
};

export const borderStyles = StyleSheet.create({
  borderRadiusSmall: {
    borderRadius: BORDER_RADII.XXS,
  },
  borderRadiusRegular: {
    borderRadius: BORDER_RADII.XS,
  },
  borderRadiusMedium: {
    borderRadius: BORDER_RADII.S,
  },
  borderRadiusLarge: {
    borderRadius: BORDER_RADII.L,
  },
  borderRadiusExtraLarge: {
    borderRadius: BORDER_RADII.XL,
  },
  borderRadiusSuperLarge: {
    borderRadius: BORDER_RADII.XXL,
  },
  borderRadiusSemiCircle: {
    borderRadius: BORDER_RADII.SEMI_CIRCLE,
  },
  borderRadiusCircle: {
    borderRadius: BORDER_RADII.CIRCLE,
  },
  borderWidthThin: {
    borderWidth: BORDER_WIDTHS.THIN,
  },
  borderWidthMedium: {
    borderWidth: BORDER_WIDTHS.MEDIUM,
  },
  borderWidthThick: {
    borderWidth: BORDER_WIDTHS.THICK,
  },
});
