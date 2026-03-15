import { StyleSheet } from 'react-native';
import { horizontalScale, verticalScale } from '../../../../utils/scaling';
import { getFontSize } from '../../../../utils/fontScaling';
import { FONT_WEIGHTS, FONT_FAMILIES } from '../../../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: horizontalScale(12),
    gap: verticalScale(14),
    alignSelf: 'stretch',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: horizontalScale(14),
  },
  leftContent: {
    flexDirection: 'column',
    gap: verticalScale(6),
    flex: 1,
  },
  title: {
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_MEDIUM,
    fontWeight: FONT_WEIGHTS.MEDIUM,
    fontSize: getFontSize(13),
    lineHeight: getFontSize(16.4),
    color: '#64748B',
    textAlign: 'left',
  },
  value: {
    fontFamily: 'Inter',
    fontWeight: FONT_WEIGHTS.MEDIUM,
    fontSize: getFontSize(24),
    lineHeight: getFontSize(24),
    color: '#000000',
    textAlign: 'left',
  },
  arrowIcon: {
    width: horizontalScale(24),
    height: verticalScale(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: horizontalScale(4),
  },
  percentageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(4),
  },
  percentageChange: {
    fontFamily: 'Inter',
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    fontSize: getFontSize(13),
    lineHeight: getFontSize(16),
    color: '#65C565',
    textAlign: 'center',
  },
  comparisonText: {
    fontFamily: 'Inter',
    fontWeight: FONT_WEIGHTS.MEDIUM,
    fontSize: getFontSize(13),
    lineHeight: getFontSize(16),
    color: '#93A3AB',
    textAlign: 'left',
    letterSpacing: -0.13,
  },
});
