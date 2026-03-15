import { BORDER_RADII, BORDER_WIDTHS } from '@/theme/borderStyles';
import { ANALYTICS_COLORS, BRANDS_COLORS, COLORS } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { horizontalScale, verticalScale } from '@/utils/scaling';
import { StyleSheet } from 'react-native';
import { styles } from '../ProfileSetupScreen/components/BioPreview/BioPreview.styles';
import { FONT_FAMILIES, FONT_SIZES, FONT_WEIGHTS } from '@/theme/typography';
import { getFontSize } from '@/utils/fontScaling';

export const analyticsDashboardStyles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.WHITE,
    flexGrow: 1,
  },
  mainContainer: {
    paddingHorizontal: horizontalScale(16),
    backgroundColor: COLORS.WHITE,
    flexGrow: 1,
    paddingBottom: verticalScale(40),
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
    marginTop: verticalScale(40),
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
    gap: horizontalScale(42),
  },
  pieChartLegendRowSecond: {
    gap: horizontalScale(58),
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

  switchStyles: {
    marginBottom: verticalScale(20),
    backgroundColor: COLORS.GREY_BACKGROUND,
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(8),
    borderRadius: BORDER_RADII.SEMI_CIRCLE,
  },
  loadingContainer: {
    flex: 1,
    ...flexStyles.flexCenter,
    paddingVertical: verticalScale(40),
    backgroundColor: COLORS.WHITE,
  },
});

export const getPieChartItemColor = (brand: string) => {
  switch (brand.toLowerCase()) {
    case 'amazon':
      return {
        backgroundColor: BRANDS_COLORS.AMAZON,
      };
    case 'meesho':
      return {
        backgroundColor: BRANDS_COLORS.MEESHO,
      };
    case 'ajio':
      return {
        backgroundColor: BRANDS_COLORS.AJIO,
      };
    case 'myntra':
      return {
        backgroundColor: BRANDS_COLORS.MYNTRA,
      };
    default:
      return {
        backgroundColor: BRANDS_COLORS.AMAZON, // fallback color
      };
  }
};
