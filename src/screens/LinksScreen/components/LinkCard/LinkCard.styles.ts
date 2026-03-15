import { StyleSheet } from 'react-native';
import { BORDER_WIDTHS, BORDER_RADII } from '@/theme/borderStyles';
import { BORDER_COLORS, LinkScreenColors } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { FONT_SIZES } from '@/theme/typography';

export const linkCardStyles = StyleSheet.create({
  container: {
    width: '100%',
    borderWidth: BORDER_WIDTHS.LIGHT,
    borderColor: BORDER_COLORS.BORDER_PRIMARY,
    borderRadius: BORDER_RADII.M,
    paddingVertical: 12,
    paddingHorizontal: 10,
    gap: 10,
  },

  topSection: {
    marginBottom: 4,
  },

  titleText: {
    fontSize: FONT_SIZES.L,
  },

  midSection: {
    ...flexStyles.flexRow,
    paddingVertical: 8,
  },

  leftMid: {
    width: '70%',
    ...flexStyles.flexRow,
    ...flexStyles.flexStart,
    ...flexStyles.alignCenter,
    gap: 10,
  },

  rightMid: {
    width: '30%',
    ...flexStyles.flexRow,
    ...flexStyles.justifyEnd,
    gap: 10,
  },

  bottomSection: {
    gap: 10,
  },

  bottomFirst: {
    ...flexStyles.flexRow,
    ...flexStyles.alignCenter,
    gap: 10,
  },

  bottomSecond: {
    ...flexStyles.flexRow,
    ...flexStyles.alignCenter,
    gap: 10,
  },

  iconStyles: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },

  secondaryText: {
    color: LinkScreenColors.LINKSCREEN_TEXT,
  },

  shortLinktext: {
    color: LinkScreenColors.SHORT_LINK_TEXT,
    fontSize: FONT_SIZES.M,
  },
});
