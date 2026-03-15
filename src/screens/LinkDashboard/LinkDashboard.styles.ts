import { BORDER_RADII, BORDER_WIDTHS } from '@/theme/borderStyles';
import { ANALYTICS_COLORS, BRANDS_COLORS, COLORS } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { FONT_FAMILIES, FONT_WEIGHTS } from '@/theme/typography';
import { getFontSize } from '@/utils/fontScaling';
import { horizontalScale, verticalScale } from '@/utils/scaling';
import { StyleSheet } from 'react-native';

export const linkDashboardStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: horizontalScale(16),
  },
  switchStyles: {
    marginBottom: verticalScale(20),
    backgroundColor: COLORS.GREY_BACKGROUND,
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(8),
    borderRadius: BORDER_RADII.SEMI_CIRCLE,
  },
  areaChartContainer: {
    borderWidth: BORDER_WIDTHS.LIGHT,
    borderColor: ANALYTICS_COLORS.Y_AXIS_FONT_COLOR,
    gap: verticalScale(20),
    paddingVertical: verticalScale(16),
    paddingHorizontal: horizontalScale(16),
    borderRadius: BORDER_RADII.S,
  },
  areaChartHeaderContainer: {
    ...flexStyles.flexRow,
    gap: horizontalScale(10),
  },
  pieChartContainer: {
    ...flexStyles.flexCenter,
    marginTop: verticalScale(20),
    borderRadius: BORDER_RADII.S,
    borderWidth: BORDER_WIDTHS.LIGHT,
    borderColor: ANALYTICS_COLORS.Y_AXIS_FONT_COLOR,
    paddingVertical: verticalScale(16),
    paddingHorizontal: horizontalScale(16),
  },
  centerLabelComponent: {
    ...flexStyles.flexCenter,
  },
  primaryText: {
    fontSize: getFontSize(20),
    fontWeight: FONT_WEIGHTS.MEDIUM,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD_ALT,
  },
  secondaryText: {
    fontSize: getFontSize(14),
    fontWeight: FONT_WEIGHTS.MEDIUM,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD_ALT,
    color: ANALYTICS_COLORS.INACTIVE_LABEL_COLOR,
  },
  pieChartLegendContainer: {
    width: horizontalScale(273.21),
    ...flexStyles.flexColumn,
    gap: verticalScale(16),
    alignSelf: 'center',
    marginTop: verticalScale(30),
  },
  pieChartLegendRow: {
    ...flexStyles.flexRow,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pieChartLegendRowFirst: {
    ...flexStyles.flexRow,
    ...flexStyles.spaceBetween,
  },
  pieChartLegendRowSecond: {
    ...flexStyles.flexRow,
    ...flexStyles.spaceBetween,
  },
  pieChartItem: {
    ...flexStyles.flexRow,
    alignItems: 'center',
    gap: horizontalScale(8),
  },
  pieChartItemColor: {
    width: horizontalScale(12),
    height: verticalScale(12),
    borderRadius: BORDER_RADII.XXS,
  },
  pieChartItemContent: {
    ...flexStyles.flexRow,
    alignItems: 'center',
    gap: horizontalScale(4),
  },
  pieChartItemText: {
    fontSize: getFontSize(14),
    fontWeight: FONT_WEIGHTS.REGULAR,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_REGULAR,
    color: '#44444F',
    lineHeight: getFontSize(18),
    letterSpacing: 0.1,
  },
  pieChartItemValue: {
    fontSize: getFontSize(14),
    fontWeight: FONT_WEIGHTS.BOLD,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD,
    color: '#44444F',
    lineHeight: getFontSize(18),
    letterSpacing: 0.1,
  },
  loadingContainer: {
    ...flexStyles.flexCenter,
    paddingVertical: verticalScale(40),
    backgroundColor: COLORS.WHITE,
    flex: 1,
  },
  noDataContainer: {
    ...flexStyles.flexCenter,
    paddingVertical: verticalScale(40),
  },
});

export const getLinkPieChartItemColor = (index: number) => {
  switch (index) {
    case 0:
      return BRANDS_COLORS.AMAZON;

    case 1:
      return BRANDS_COLORS.MEESHO;

    case 2:
      return BRANDS_COLORS.AJIO;

    case 3:
      return BRANDS_COLORS.MYNTRA;

    default:
      return COLORS.GREY_BACKGROUND;
  }
};
