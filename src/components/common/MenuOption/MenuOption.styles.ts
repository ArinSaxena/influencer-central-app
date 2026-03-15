import { StyleSheet, Platform } from 'react-native';
import { COLORS, BORDER_COLORS } from '../../../theme/colors';
import { BORDER_RADII } from '../../../theme/borderStyles';
import { flexStyles } from '../../../theme/flexStyles';
import { FONT_FAMILIES } from '../../../theme/typography';
import { getFontSize } from '../../../utils/fontScaling';
import { horizontalScale, verticalScale } from '../../../utils/scaling';

export const menuOptionStyles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Platform.OS === 'ios' ? 'rgba(0, 0, 0, 0.35)' : 'rgba(0, 0, 0, 0.4)',

    ...(Platform.OS === 'ios' && {
      backgroundColor: 'rgba(0, 0, 0, 0.25)',
    }),
  },
  container: {
    position: 'absolute',
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADII.M,

    ...(Platform.OS === 'ios'
      ? {
          shadowColor: COLORS.BLACK,
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.15,
          shadowRadius: 8,

          borderWidth: 0.5,
          borderColor: 'rgba(0, 0, 0, 0.1)',
        }
      : {
          elevation: 8,
          shadowColor: COLORS.BLACK,
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.15,
          shadowRadius: 8,
        }),
    minWidth: horizontalScale(180),
    maxWidth: horizontalScale(300),
    // Ensure container can accommodate all options properly
    paddingVertical: verticalScale(4),
    // iOS-specific: ensure proper overflow handling
    ...(Platform.OS === 'ios' && {
      overflow: 'visible',
      // Add extra safety margin to prevent clipping
      marginBottom: verticalScale(10),
    }),

    ...(Platform.OS === 'ios' && {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
    }),

    ...(Platform.OS === 'ios' && {
      shadowColor: COLORS.WHITE,
      shadowOffset: {
        width: 0,
        height: -1,
      },
      shadowOpacity: 0.8,
      shadowRadius: 1,
    }),
  },
  option: {
    ...flexStyles.flexRow,
    ...flexStyles.alignCenter,
    paddingHorizontal: horizontalScale(18),
    paddingVertical: verticalScale(14),
    borderBottomWidth: 0.5,
    borderBottomColor: Platform.OS === 'ios' ? 'rgba(0, 0, 0, 0.08)' : BORDER_COLORS.BORDER_PRIMARY,
    ...(Platform.OS === 'ios' && {
      backgroundColor: 'transparent',
    }),
    // Ensure option has enough height and doesn't get clipped
    minHeight: verticalScale(48),
  },
  lastOption: {
    borderBottomWidth: 0,
    // Add extra padding to the last option to prevent clipping
    paddingBottom: verticalScale(18),
    // Ensure the last option has proper spacing from container edge
    marginBottom: verticalScale(4),
    ...(Platform.OS === 'ios' && {
      borderBottomLeftRadius: BORDER_RADII.M,
      borderBottomRightRadius: BORDER_RADII.M,
      // iOS-specific: ensure last option is fully visible
      overflow: 'visible',
    }),
  },
  optionContent: {
    ...flexStyles.flexRow,
    ...flexStyles.alignCenter,
    flex: 1,
    // Ensure content doesn't overflow
    minHeight: verticalScale(20),
  },
  iconContainer: {
    marginRight: horizontalScale(14),
    width: horizontalScale(22),
    height: horizontalScale(22),
    ...flexStyles.alignCenter,
    ...flexStyles.justifyCenter,
    ...(Platform.OS === 'ios' && {
      borderRadius: horizontalScale(4),
    }),
  },
  optionText: {
    fontSize: getFontSize(15),
    fontFamily:
      Platform.OS === 'ios'
        ? FONT_FAMILIES.PLUS_JAKARTA_SANS_MEDIUM
        : FONT_FAMILIES.PLUS_JAKARTA_SANS_REGULAR,
    color: Platform.OS === 'ios' ? 'rgba(0, 0, 0, 0.85)' : COLORS.BLACK,
    flex: 1,
    // Ensure text doesn't get clipped
    lineHeight: getFontSize(20),
    ...(Platform.OS === 'ios' && {
      fontWeight: '500',
      letterSpacing: 0.2,
    }),
  },
  optionActive:
    Platform.OS === 'ios'
      ? {
          backgroundColor: 'rgba(0, 122, 255, 0.08)',
          borderLeftWidth: 3,
          borderLeftColor: 'rgba(0, 122, 255, 0.6)',
          paddingLeft: horizontalScale(15), // Compensate for border
        }
      : {},
});
