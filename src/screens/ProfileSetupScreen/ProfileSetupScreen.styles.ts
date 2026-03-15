import { StyleSheet } from 'react-native';

import { AuthStackColors } from '@/theme/colors';
import { BORDER_RADII } from '@/theme/borderStyles';

export const profileSetupScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '4%',
    paddingTop: '5%',
    backgroundColor: '#fff',
  },
  progressBarContainer: {
    marginTop: 16,
    height: 6,
    backgroundColor: 'transparent',
  },
  progressBarBackground: {
    width: '100%',
    height: 9,
    backgroundColor: AuthStackColors.PROGRESS_BAR_BACKGROUND,
    borderRadius: BORDER_RADII.SEMI_CIRCLE,
  },
  progressBarFill: {
    width: '30%',
    height: 9,
    backgroundColor: 'red',
    borderRadius: 5,
  },
  content: {
    marginTop: 40,
    gap: 12,
  },
  contentContainer: {
    gap: 20,
  },
  transparentButton: {
    backgroundColor: 'transparent',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 17,
  },
  arrow: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '400',
    marginLeft: 7,
  },
  NextBtn: {
    marginVertical: 18,
  },
});
