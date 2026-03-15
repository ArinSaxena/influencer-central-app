import { Text, View } from 'react-native';
import React from 'react';
import { IMAGES } from '@/assets';
import AppImage from '@/components/ui/AppImage';
import { BioPreviewProps } from './BioPreview.types';
import { styles } from './BioPreview.styles';

const BioPreview: React.FC<BioPreviewProps> = () => {
  return (
    <View style={styles.bioContainer}>
      <View style={styles.bioImgContainer}>
        <Text style={styles.bioImage}>
          <AppImage source={IMAGES.profileSetup.LinkInBio4} />
        </Text>
        <Text style={styles.bioImage}>
          <AppImage source={IMAGES.profileSetup.LinkInBio5} />
        </Text>
      </View>
    </View>
  );
};

export default BioPreview;
