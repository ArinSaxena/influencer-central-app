import { StyleSheet } from 'react-native';
import { COLORS, AuthStackColors } from '../../../../theme/colors';
import { FONT_SIZES, FONT_WEIGHTS, FONT_FAMILIES } from '../../../../theme/typography';
import { BORDER_RADII, BORDER_WIDTHS } from '@/theme/borderStyles';
import { horizontalScale, verticalScale } from '@/utils/scaling';
import { flexStyles } from '@/theme/flexStyles';
import { getFontSize } from '@/utils/fontScaling';

export const createCatalogStyles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
  },
  header: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(20),
    borderBottomWidth: BORDER_WIDTHS.THIN,
    borderBottomColor: COLORS.GRAY,
  },
  headerContent: {
    gap: 4,
  },
  title: {
    fontSize: FONT_SIZES.L,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: '#181D27',
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_SEMI_BOLD,
  },
  subtitle: {
    fontSize: FONT_SIZES.S,
    fontWeight: FONT_WEIGHTS.REGULAR,
    color: '#535862',
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_REGULAR,
  },
  closeButton: {
    position: 'absolute',
    top: verticalScale(12),
    right: horizontalScale(16),
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },

  content: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(20),
    gap: verticalScale(16),
  },
  inputField: {
    gap: verticalScale(6),
  },
  label: {
    fontSize: FONT_SIZES.S,
    fontWeight: FONT_WEIGHTS.MEDIUM,
    color: '#414651',
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_MEDIUM,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D5D7DA',
    borderRadius: 8,
    paddingHorizontal: horizontalScale(14),
    paddingVertical: verticalScale(10),
    backgroundColor: COLORS.WHITE,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  inputText: {
    fontSize: FONT_SIZES.M,
    fontWeight: FONT_WEIGHTS.REGULAR,
    color: '#717680',
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_REGULAR,
  },
  addProductButton: {
    ...flexStyles.flexRow,
    alignItems: 'center',
    gap: horizontalScale(4),
    paddingHorizontal: horizontalScale(14),
    paddingVertical: verticalScale(10),
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#D5D7DA',
    borderRadius: 8,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  addProductText: {
    fontSize: FONT_SIZES.M,
    fontWeight: FONT_WEIGHTS.REGULAR,
    color: '#535862',
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_REGULAR,
  },

  // Product Link Input Styles
  linkInputContainer: {
    ...flexStyles.flexRow,
    gap: horizontalScale(8),
    alignItems: 'flex-end',
  },
  linkInput: {
    flex: 1,
  },
  addLinkButton: {
    backgroundColor: AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE,
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(10),
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addLinkText: {
    fontSize: FONT_SIZES.S,
    fontWeight: FONT_WEIGHTS.MEDIUM,
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_MEDIUM,
  },
  addLinkTextDisabled: {
    opacity: 0.5,
  },

  linksSection: {
    gap: verticalScale(12),
  },
  linksTitle: {
    fontSize: FONT_SIZES.S,
    fontWeight: FONT_WEIGHTS.MEDIUM,
    color: '#414651',
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_MEDIUM,
  },
  linksContainer: {
    gap: verticalScale(8),
    maxHeight: verticalScale(220),
    paddingVertical: verticalScale(10),
    paddingBottom: verticalScale(20),
  },
  linkBox: {
    ...flexStyles.flexRow,
    ...flexStyles.alignCenter,
    ...flexStyles.spaceBetween,
    backgroundColor: '#F8F9FA',
    borderWidth: BORDER_WIDTHS.THIN,
    borderColor: COLORS.GRAY,
    borderRadius: BORDER_RADII.M,
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(10),
  },
  linkText: {
    flex: 1,
    fontSize: FONT_SIZES.S,
    fontWeight: FONT_WEIGHTS.REGULAR,
    color: '#535862',
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_REGULAR,
    marginRight: horizontalScale(8),
  },
  removeLinkButton: {
    padding: horizontalScale(4),
  },

  // Edit Link Styles
  editLinkContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(8),
  },
  editLinkInput: {
    flex: 1,
    margin: 0,
    paddingVertical: verticalScale(8),
  },
  editActions: {
    flexDirection: 'row',
    gap: horizontalScale(4),
  },
  saveEditButton: {
    padding: horizontalScale(6),
    backgroundColor: '#28A745',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelEditButton: {
    padding: horizontalScale(6),
    backgroundColor: '#DC3545',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Link Actions Styles
  linkActions: {
    ...flexStyles.flexRow,
    ...flexStyles.alignCenter,
    gap: horizontalScale(8),
  },
  editLinkButton: {
    padding: horizontalScale(6),
    backgroundColor: '#007BFF',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteLinkButton: {
    padding: horizontalScale(6),
    backgroundColor: 'transparent',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },

  actions: {
    paddingTop: verticalScale(12),
  },
  actionsContent: {
    paddingHorizontal: horizontalScale(16),
    paddingBottom: verticalScale(16),
    gap: verticalScale(12),
  },
  saveButton: {
    backgroundColor: AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE,
    borderRadius: BORDER_RADII.M,
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(24),
    ...flexStyles.alignCenter,
    ...flexStyles.justifyCenter,
    shadowColor: '#000',
    shadowOffset: {
      width: 4,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    fontSize: FONT_SIZES.S,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILIES.PLUS_JAKARTA_SANS_BOLD,
  },
  closeButtonText: {
    fontSize: getFontSize(16),
    color: '#717680',
    fontWeight: '600',
  },
});
