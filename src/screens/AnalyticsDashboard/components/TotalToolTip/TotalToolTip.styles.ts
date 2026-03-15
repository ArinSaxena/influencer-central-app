import { StyleSheet, Platform } from 'react-native';
import { horizontalScale, verticalScale } from '../../../../utils/scaling';
import { getFontSize } from '../../../../utils/fontScaling';
import { COLORS, AuthStackColors, ANALYTICS_COLORS } from '../../../../theme/colors';
import { BORDER_RADII } from '../../../../theme/borderStyles';
import { flexStyles } from '../../../../theme/flexStyles';

export const TotalToolTipStyles = StyleSheet.create({
  container: {
    ...flexStyles.flexColumn,
    alignItems: 'center',
  },
  topSection: {
    ...flexStyles.flexRow,
    padding: horizontalScale(8),
    borderRadius: BORDER_RADII.S,
   
    ...(Platform.OS === 'ios' ? {
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.34,
      shadowRadius: 6.27,
    } : {
      // Android: Use minimal elevation and override with explicit shadow properties
      elevation: 0,

    }),
  },
  leftSide: {
    ...flexStyles.flexColumn,
    gap: verticalScale(8),
    width: horizontalScale(134),
  },
  labelContainer: {
    ...flexStyles.flexRow,
    alignItems: 'center',
    gap: horizontalScale(8),
    borderRadius: BORDER_RADII.XS,
  },
  labelText: {
    fontSize: getFontSize(13),
    fontWeight: '500',
    lineHeight: getFontSize(16),
    letterSpacing: -0.13,
  },
  valueText: {
    fontSize: getFontSize(24),
    fontWeight: '500',
    lineHeight: getFontSize(24),
  },
  changeContainer: {
    ...flexStyles.flexRow,
    alignItems: 'center',
    gap: horizontalScale(4),
  },
  percentageText: {
    fontSize: getFontSize(13),
    fontWeight: '600',
    lineHeight: getFontSize(16),
    letterSpacing: -0.13,
    textAlign: 'center',
  },
  timeFrameText: {
    fontSize: getFontSize(13),
    fontWeight: '500',
    lineHeight: getFontSize(16),
    letterSpacing: -0.13,
  },
  arrowContainer: {
    ...flexStyles.flexRow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'stretch',
    paddingHorizontal: horizontalScale(10),
  },
  arrow: {
    width: horizontalScale(10.39),
    height: verticalScale(9),
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: horizontalScale(5),
    borderRightWidth: horizontalScale(5),
    borderBottomWidth: verticalScale(9),
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
});

// Helper function to get dynamic styles based on active state
export const getTotalToolTipDynamicStyles = (isActive: boolean) => {
  return {
    topSection: {
      backgroundColor: isActive ? AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE : 'transparent',
      borderWidth: isActive ? 1 : 0.5,
      borderColor: isActive ? 'rgba(155, 0, 0, 0.15)' : ANALYTICS_COLORS.INACTIVE_BORDER_COLOR,
    },
    labelText: {
      color: isActive ? COLORS.WHITE : ANALYTICS_COLORS.INACTIVE_LABEL_COLOR,
    },
    valueText: {
      color: isActive ? COLORS.WHITE : ANALYTICS_COLORS.INACTIVE_VALUE_COLOR,
    },
    percentageText: {
      color: isActive
        ? ANALYTICS_COLORS.POSITIVE_CHANGE_GREEN
        : ANALYTICS_COLORS.INACTIVE_PERCENTAGE_COLOR,
    },
    timeFrameText: {
      color: isActive ? COLORS.WHITE : ANALYTICS_COLORS.INACTIVE_LABEL_COLOR,
    },
    arrow: {
      borderBottomColor: isActive
        ? AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE
        : ANALYTICS_COLORS.INACTIVE_BORDER_COLOR,
    },
  };
};
