import { IMAGES } from '@/assets';
import AppButton from '@/components/ui/AppButton';
import AppImage from '@/components/ui/AppImage';
import React from 'react';
import { Text, View } from 'react-native';
import { HeaderProps } from './Header.types';
import { styles } from './Header.styles';
const Header: React.FC<HeaderProps> = ({ activeIndex, handleBackPress }) => {
  return (
    <View style={styles.header}>
      <View style={styles.salesAnalytics}>
        <AppButton
          onPress={handleBackPress}
          icon={
            <AppImage
              source={IMAGES.profileSetup.blackBackIcon}
              style={styles.backArrowContainer}
            />
          }
          showIcon={true}
        />
        {activeIndex === 0 && <Text style={styles.headerTitle}>Sales Analytics</Text>}
      </View>
      {activeIndex === 0 && (
        <AppButton
          icon={<AppImage source={IMAGES.profileSetup.threeDots} style={styles.threeDotsIcon} />}
          showIcon={true}
        />
      )}
    </View>
  );
};

export default Header;
