import { BORDER_RADII } from '@/theme/borderStyles';
import { COLORS } from '@/theme/colors';
import { flexStyles } from '@/theme/flexStyles';
import { horizontalScale, verticalScale } from '@/utils/scaling';
import { StyleSheet } from 'react-native';

// Styles remain the same
export const CatalogsScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.WHITE,
    position: 'relative',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  ctaContainer: {
    position: 'absolute',
    bottom: verticalScale(14),
    left: 0,
    right: 0,
    paddingHorizontal: horizontalScale(12),
  },
  switchStyles: {
    backgroundColor: COLORS.GREY_BACKGROUND,
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(8),
    borderRadius: BORDER_RADII.SEMI_CIRCLE,
  },
  switchButton: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 10,
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(10),
  },
  //styles between two columns
  columnWrapper: {
    ...flexStyles.spaceBetween,
  },
  contentContainer: {
    marginTop: verticalScale(10),
  },
  flatList: {
    marginVertical: verticalScale(10),
  },
  loadingContainer: {
    ...flexStyles.flexCenter,
    paddingVertical: verticalScale(40),
    backgroundColor: COLORS.WHITE,
    flex: 1,
  },
});
