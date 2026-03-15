import { StyleSheet } from 'react-native';
import { COLORS } from '../../../../theme/colors';
import { BORDER_RADII } from '../../../../theme/borderStyles';
import { flexStyles } from '../../../../theme/flexStyles';
import { horizontalScale, verticalScale } from '../../../../utils/scaling';
import { getFontSize } from '../../../../utils/fontScaling';

export const RenderCatalogStyles = StyleSheet.create({
  container: {
    width: horizontalScale(158),
    marginBottom: verticalScale(16),
  },
  imageContainer: {
    width: horizontalScale(158),
    height: verticalScale(158),
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADII.M,
    overflow: 'hidden',
    marginBottom: verticalScale(8),
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  placeholderContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.GREY_BACKGROUND,
    ...flexStyles.flexCenter,
  },
  placeholderText: {
    color: COLORS.GREY_TEXT,
    fontSize: getFontSize(12),
    fontFamily: 'PlusJakartaSansRegular',
  },
  singleImage: {
    width: '100%',
    height: '100%',
  },
  twoImageContainer: {
    ...flexStyles.flexRow,
    width: '100%',
    height: '100%',
  },
  halfWidthImage: {
    width: '50%',
    height: '100%',
  },
  threeImageContainer: {
    width: '100%',
    height: '100%',
  },
  topRow: {
    ...flexStyles.flexRow,
    height: '50%',
    width: '100%',
  },
  fullWidthImage: {
    width: '100%',
    height: '50%',
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  fourImageContainer: {
    width: '100%',
    height: '100%',
  },
  quarterImage: {
    width: '50%',
    height: '50%',
    position: 'absolute',
  },
  quarterImageTopLeft: {
    top: 0,
    left: 0,
  },
  quarterImageTopRight: {
    top: 0,
    right: 0,
  },
  quarterImageBottomLeft: {
    bottom: 0,
    left: 0,
  },
  quarterImageBottomRight: {
    bottom: 0,
    right: 0,
  },
  contentContainer: {
    ...flexStyles.flexRow,
    ...flexStyles.spaceBetween,
    ...flexStyles.alignStart,
    paddingHorizontal: horizontalScale(4),
  },
  textContainer: {
    flex: 1,
    marginRight: horizontalScale(8),
  },
  catalogName: {
    fontSize: getFontSize(12),
    fontFamily: 'PlusJakartaSansBold',
    fontWeight: '700',
    color: '#181D27',
    marginBottom: verticalScale(4),
    lineHeight: 14,
  },
  catalogDescription: {
    fontSize: getFontSize(10),
    fontFamily: 'PlusJakartaSansMedium',
    fontWeight: '500',
    color: '#535862',
    lineHeight: 12,
  },
  optionsButton: {
    width: horizontalScale(14),
    height: verticalScale(14),
    ...flexStyles.flexCenter,
  },
  threeDots: {
    ...flexStyles.flexColumn,
    ...flexStyles.spaceBetween,
    height: verticalScale(10),
  },
  dot: {
    width: horizontalScale(2),
    height: verticalScale(2),
    backgroundColor: '#5A5A5A',
    borderRadius: BORDER_RADII.XXXS,
  },
});
