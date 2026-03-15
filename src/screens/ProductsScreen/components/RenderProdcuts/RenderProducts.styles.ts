import { StyleSheet } from 'react-native';
import { horizontalScale, verticalScale } from '../../../../utils/scaling';
import { getFontSize } from '../../../../utils/fontScaling';
import { BORDER_RADII } from '../../../../theme/borderStyles';
import { flexStyles } from '../../../../theme/flexStyles';
import { COLORS } from '../../../../theme/colors';

export const RenderProductsStyles = StyleSheet.create({
  container: {
    width: horizontalScale(158),
    height: verticalScale(203.87),
    backgroundColor: COLORS.PRODUCT_CARD_BG,
    borderRadius: BORDER_RADII.XS,
    gap: verticalScale(5.1),
    padding: horizontalScale(0),
  },
  imageContainer: {
    width: horizontalScale(158),
    height: verticalScale(164.63),
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADII.XS,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    ...flexStyles.flexColumn,
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    alignSelf: 'stretch',
    gap: verticalScale(1.53),
    paddingHorizontal: horizontalScale(0),
    paddingVertical: verticalScale(7.65),
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADII.XS,
  },
  topRow: {
    ...flexStyles.flexRow,
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    flexWrap: 'wrap',
    gap: horizontalScale(5.1),
    width: '100%',
  },
  productName: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontWeight: '400',
    fontSize: getFontSize(9),
    lineHeight: getFontSize(8.15) * 1.21,
    color: COLORS.BLACK,
    maxWidth: horizontalScale(128.95),
  },
  price: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontWeight: '400',
    fontSize: getFontSize(8),
    lineHeight: getFontSize(7.14) * 1.26,
    color: COLORS.BLACK,
    textAlign: 'right',
  },
  bottomRow: {
    ...flexStyles.flexRow,
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    gap: horizontalScale(1.53),
    width: '100%',
  },
  category: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontWeight: '400',
    fontSize: getFontSize(8),
    lineHeight: getFontSize(7.14) * 1.26,
    color: 'rgba(0, 0, 0, 0.52)',
    maxWidth: horizontalScale(42.3),
    textAlign: 'left',
  },
  deleteText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontWeight: '400',
    fontSize: getFontSize(7.14),
    lineHeight: getFontSize(7.14) * 1.26,
    color: 'rgba(0, 0, 0, 0.52)',
    textAlign: 'right',
  },
});
