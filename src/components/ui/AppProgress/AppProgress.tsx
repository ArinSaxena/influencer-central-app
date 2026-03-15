// import React from 'react';
// import { AppProgressProps } from './AppProgress.types';
// import { View } from 'react-native';

// const AppProgress: React.FC<AppProgressProps> = ({ barContainerStyles, barStyles }) => {
//   return (
//     <View style={[barContainerStyles]}>
//       <View style={barStyles} />
//     </View>
//   );
// };

// export default AppProgress;

import React from 'react';
import { View, StyleSheet } from 'react-native';

interface AppProgressProps {
  progressPercent: number; // value between 0 and 100
}

const AppProgress: React.FC<AppProgressProps> = ({ progressPercent }) => {
  return (
    <View style={styles.track}>
      <View style={[styles.progress, { width: `${progressPercent}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    height: 6,
    width: '100%',
    backgroundColor: '#E0E0E0', // Light gray background
    borderRadius: 5,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: '#FF3B30', // iOS-style red
    borderRadius: 5,
  },
});

export default AppProgress;


