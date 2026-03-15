import { COLORS } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { FONT_FAMILIES, FONT_WEIGHTS } from '@/theme/typography';
import { getFontSize } from '@/utils/fontScaling';
import { horizontalScale } from '@/utils/scaling';
import { verticalScale } from '@/utils/scaling';
import { StyleSheet } from 'react-native';

export const pieChartToggleStyles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(16),
    width: '100%',
    ...flexStyles.flexCenter,
  },
  title: {
    fontSize: getFontSize(16),
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD_ALT,
    color: COLORS.BLACK,
    marginBottom: verticalScale(16),
    fontWeight: FONT_WEIGHTS.MEDIUM,
  },
  buttonContainer: {
    ...flexStyles.flexRow,
    borderRadius: 8.91,
    backgroundColor: 'rgba(118, 118, 128, 0.12)',
    paddingVertical: verticalScale(2),
    paddingHorizontal: horizontalScale(2),
    gap: horizontalScale(8),
  },
  button: {
    flex: 1,
    height: verticalScale(28),
    borderRadius: 6.93,
    backgroundColor: 'transparent',
    ...flexStyles.flexCenter,
    width: horizontalScale(200),
  },
  activeButton: {
    backgroundColor: COLORS.WHITE,
    width: horizontalScale(200),
  },
});
