import { BORDER_RADII } from '@/theme/borderStyles';
import { verticalScale, horizontalScale } from '@/utils/scaling';
import { StyleSheet } from 'react-native';
import { flexStyles } from '@/theme/flexStyles';

export const styles = StyleSheet.create({
  bioContainer: {
    gap: verticalScale(10),
  },
  bioImgContainer: {
    ...flexStyles.flexRow,
    gap: horizontalScale(12),
    height: '80%',
  },
  bioImage: {
    width: '48%',
    height: '100%',
    borderRadius: BORDER_RADII.M,
  },
});
