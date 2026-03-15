import { StyleSheet } from 'react-native';
import { horizontalScale, verticalScale } from '../../utils/scaling';
import { getFontSize } from '../../utils/fontScaling';
import { COLORS } from '../../theme/colors';
import { flexStyles } from '@/theme/flexStyles';

export const productStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    padding: horizontalScale(16),
  },
  title: {
    fontSize: getFontSize(24),
    fontWeight: 'bold',
    color: COLORS.BLACK,
    marginBottom: verticalScale(20),
    textAlign: 'center',
  },
  loadingText: {
    fontSize: getFontSize(16),
    color: COLORS.GRAY,
    textAlign: 'center',
    marginTop: verticalScale(20),
  },
  errorText: {
    fontSize: getFontSize(16),
    color: COLORS.ERROR_TEXT,
    textAlign: 'center',
    marginTop: verticalScale(20),
  },
  productsGrid: {
    ...flexStyles.flexRow,
    ...flexStyles.spaceBetween,
    flexWrap: 'wrap',
    gap: horizontalScale(16),
  },
  noProductsText: {
    fontSize: getFontSize(16),
    color: COLORS.GRAY,
    textAlign: 'center',
    marginTop: verticalScale(20),
  },
  columnWrapper: {
    gap: horizontalScale(16),
    ...flexStyles.flexRow,
    ...flexStyles.spaceBetween,
  },
  contentContainer: {
    gap: verticalScale(16),
  },
  flatList: {
    gap: verticalScale(16),
  },
});
