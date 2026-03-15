import { BottomSheetProps } from '@gorhom/bottom-sheet';
import { ReactNode } from 'react';

export interface AppBottomSheetProps extends BottomSheetProps {
  children: ReactNode;
  snapPoints?: string[];
  initialIndex?: number;
  enablePanDownToClose?: boolean;
}
