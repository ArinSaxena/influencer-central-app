import { StyleSheet } from 'react-native';
import { horizontalScale, verticalScale } from '../../utils/scaling';
import { getFontSize } from '../../utils/fontScaling';
import { FONT_WEIGHTS } from '../../theme/typography';
import { COLORS } from '@/theme/colors';
import { BORDER_RADII } from '@/theme/borderStyles';

export const analyticsOverviewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  headerTitle: {
    fontSize: getFontSize(24),
    fontWeight: FONT_WEIGHTS.BOLD,
    marginBottom: verticalScale(20),
    color: '#1E293B',
  },
  cardSpacing: {
    height: verticalScale(16),
  },
  mainContainer: {
    paddingHorizontal: horizontalScale(16),
  },
  cardContainer: {
    gap: verticalScale(16),
  },
  switchStyles: {
    marginBottom: verticalScale(20),
    backgroundColor: COLORS.GREY_BACKGROUND,
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(8),
    borderRadius: BORDER_RADII.SEMI_CIRCLE,
  },
});
