import { BORDER_RADII, BORDER_WIDTHS } from '@/theme/borderStyles';
import { BORDER_COLORS, COLORS } from '@/theme/colors';
import { horizontalScale, verticalScale } from '@/utils/scaling';
import { StyleSheet } from 'react-native';

export const linksScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: horizontalScale(16),
    gap: verticalScale(16),
  },
  listContent: {
    gap: verticalScale(20),
  },
  searchInputStyles: {
    borderWidth: BORDER_WIDTHS.THIN,
    borderColor: BORDER_COLORS.BORDER_PRIMARY,
    borderRadius: BORDER_RADII.M,
    paddingLeft: horizontalScale(40),
    paddingVertical: verticalScale(16),
    width: '100%',
  },
  searchIconImage: {
    position: 'absolute',
    left: horizontalScale(10),
  },
  ctaContainer: {
    position: 'absolute',
    bottom: verticalScale(6),
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: horizontalScale(10),
    zIndex: 1000,
  },
});
