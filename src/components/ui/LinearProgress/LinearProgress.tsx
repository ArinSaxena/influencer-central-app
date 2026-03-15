import React from 'react';
import { View } from 'react-native';
import { LinearProgressProps } from './LinearProgress.types';
const LinearProgress: React.FC<LinearProgressProps> = ({ styles, progressPercent }) => {
  return (
    <View style={styles.progressBarContainer}>
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
      </View>
    </View>
  );
};

export default LinearProgress;
