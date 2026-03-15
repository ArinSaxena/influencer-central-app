import { View, Text, Pressable } from 'react-native';
import React from 'react';
import { linkCardStyles as styles } from './LinkCard.styles';
import { LinkCardProps } from './LinkCard.types';
import AppImage from '@/components/ui/AppImage';
import { IMAGES } from '@/assets';
import { flexStyles } from '@/theme/flexStyles';
import { BORDER_COLORS } from '@/theme/colors';
import { BORDER_RADII } from '@/theme/borderStyles';

const LinkCard: React.FC<LinkCardProps> = ({
  linkDate,
  onLinkCopy,
  onLinkShare,
  title,
  url,
  description,
}) => {
  return (
    <View style={styles.container}>
      {/* Title Section */}
      <View style={styles.topSection}>
        <Text style={styles.titleText}>{title}</Text>
      </View>

      <View style={styles.midSection}>
        <View style={styles.leftMid}>
          <AppImage source={IMAGES.linkScreen.linkIcon} style={styles.iconStyles} />
          <Text style={styles.shortLinktext}>{url}</Text>
        </View>

        <View style={styles.rightMid}>
          <IconActionButton onLongPress={onLinkCopy} icon={IMAGES.linkScreen.copyIcon} />
          <IconActionButton onLongPress={onLinkShare} icon={IMAGES.linkScreen.shareIcon} />
        </View>
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.bottomFirst}>
          <AppImage source={IMAGES.linkScreen.arrowIcon} style={styles.iconStyles} />
          <Text style={styles.secondaryText}>{description}</Text>
        </View>

        <View style={styles.bottomSecond}>
          <AppImage source={IMAGES.linkScreen.dateIcon} style={styles.iconStyles} />
          <Text style={styles.secondaryText}>{linkDate}</Text>
        </View>
      </View>
    </View>
  );
};

export default LinkCard;

const IconActionButton = ({ onLongPress, icon }: { onLongPress: () => void; icon: any }) => (
  <Pressable
    onLongPress={onLongPress}
    style={{
      borderWidth: 1,
      padding: '4%',
      ...flexStyles.flexCenter,
      borderColor: BORDER_COLORS.BORDER_PRIMARY,
      borderRadius: BORDER_RADII.S,
    }}
  >
    <AppImage source={icon} style={styles.iconStyles} />
  </Pressable>
);
