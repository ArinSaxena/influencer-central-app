import { SwitchOption } from '@/components/common/Switch/Switch.types';

export const switchData: SwitchOption[] = [
  {
    label: 'Your Picks',
    value: 'your-picks',
    accessibilityLabel: 'your-picks-switch',
    testID: 'your-picks-switch',
  },
  {
    label: 'Curated Picks',
    value: 'curated-picks',
    accessibilityLabel: 'curated-picks-switch',
    testID: 'curated-picks-switch',
  },
];

export const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
