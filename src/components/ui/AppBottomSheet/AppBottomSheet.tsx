import React, { forwardRef, useMemo, ReactNode } from 'react';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { AppBottomSheetProps } from './AppBottomSheet.types';
import { bottomSheetStyles } from './AppBottomSheet.styles';

const AppBottomSheet = forwardRef<BottomSheet, AppBottomSheetProps>(
  (
    { children, snapPoints = ['25%', '50%', '80%'], enablePanDownToClose = true, ...props },
    ref
  ) => {
    const memoizedSnapPoints = useMemo(() => snapPoints, [snapPoints]);

    return (
      <BottomSheet
        ref={ref}
        snapPoints={memoizedSnapPoints}
        enablePanDownToClose={enablePanDownToClose}
        {...props}
      >
        <BottomSheetView style={bottomSheetStyles.container}>{children}</BottomSheetView>
      </BottomSheet>
    );
  }
);

AppBottomSheet.displayName = 'AppBottomSheet';

export default AppBottomSheet;

// Most Useful Props

// snapPoints – defines heights the sheet can snap to.

// index – sets initial position (0 = open, -1 = closed).

// enablePanDownToClose – allows swipe-down to close.

// backdropComponent – adds a dimmed backdrop overlay.

// backgroundStyle – style for sheet background (radius, color).

// handleComponent – custom UI for the grab handle.

// onChange – callback when snap index changes.

// detached – makes sheet free-floating instead of modal.

// keyboardBehavior – how sheet behaves with keyboard (interactive, extend, etc.).

// keyboardBlurBehavior – how sheet restores when keyboard closes.

// animatedIndex – animated value of current snap index.

// animatedPosition – animated value of sheet’s Y position.
