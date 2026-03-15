import { View, Text, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import AppImage from '../../../../components/ui/AppImage';
import MenuOption from '../../../../components/common/MenuOption';
import { RenderCatalogProps } from './RenderCatalog.types';
import { RenderCatalogStyles as styles } from './RenderCatalog.styles';
import { horizontalScale, verticalScale } from '../../../../utils/scaling';

const RenderCatalog: React.FC<RenderCatalogProps> = ({ catalog, onPress, onDeletePress }) => {
  const { catalog_name, catalog_desc, images, id } = catalog;
  const imageCount = images.length;

  const [menuVisible, setMenuVisible] = useState(false);
  const [anchorPosition, setAnchorPosition] = useState({ x: 0, y: 0 });

  const handleOptionsPress = (event: any) => {
    event.target.measure(
      (x: number, y: number, width: number, height: number, pageX: number, pageY: number) => {
        setAnchorPosition({ x: pageX, y: pageY + height });
        setMenuVisible(true);
      }
    );
  };

  const menuOptions = [
    {
      optionName: 'Edit Catalog',
      onPress: () => {
        console.log('Edit catalog:', id);
      },
      icon: (
        <Image
          source={require('../../../../assets/images/copyIcon.png')}
          style={{ width: horizontalScale(16), height: verticalScale(16) }}
        />
      ),
    },
    {
      optionName: 'Share Catalog',
      onPress: () => {
        console.log('Share catalog:', id);
      },
      icon: (
        <Image
          source={require('../../../../assets/images/shareIcon.png')}
          style={{ width: horizontalScale(16), height: verticalScale(16) }}
        />
      ),
    },
    {
      optionName: 'Delete Catalog',
      onPress: () => {
        if (onDeletePress) {
          onDeletePress(id);
        }
      },
      icon: (
        <Image
          source={require('../../../../assets/images/blackBackIcon.png')}
          style={{ width: horizontalScale(16), height: verticalScale(16) }}
        />
      ),
    },
  ];

  const renderImageGrid = () => {
    if (imageCount === 0) {
      return (
        <View style={styles.placeholderContainer}>
          <Text style={styles.placeholderText}>No Images</Text>
        </View>
      );
    }

    if (imageCount === 1) {
      return <AppImage source={{ uri: images[0] }} style={styles.singleImage} resizeMode="cover" />;
    }

    if (imageCount === 2) {
      return (
        <View style={styles.twoImageContainer}>
          <AppImage source={{ uri: images[0] }} style={styles.halfWidthImage} resizeMode="cover" />
          <AppImage source={{ uri: images[1] }} style={styles.halfWidthImage} resizeMode="cover" />
        </View>
      );
    }

    if (imageCount === 3) {
      return (
        <View style={styles.threeImageContainer}>
          <View style={styles.topRow}>
            <AppImage
              source={{ uri: images[0] }}
              style={styles.halfWidthImage}
              resizeMode="cover"
            />
            <AppImage
              source={{ uri: images[1] }}
              style={styles.halfWidthImage}
              resizeMode="cover"
            />
          </View>
          <AppImage source={{ uri: images[2] }} style={styles.fullWidthImage} resizeMode="cover" />
        </View>
      );
    }

    return (
      <View style={styles.fourImageContainer}>
        <AppImage
          source={{ uri: images[0] }}
          style={[styles.quarterImage, styles.quarterImageTopLeft]}
          resizeMode="cover"
        />
        <AppImage
          source={{ uri: images[1] }}
          style={[styles.quarterImage, styles.quarterImageTopRight]}
          resizeMode="cover"
        />
        <AppImage
          source={{ uri: images[2] }}
          style={[styles.quarterImage, styles.quarterImageBottomLeft]}
          resizeMode="cover"
        />
        <AppImage
          source={{ uri: images[3] }}
          style={[styles.quarterImage, styles.quarterImageBottomRight]}
          resizeMode="cover"
        />
      </View>
    );
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        if (onPress) {
          onPress(id);
        }
      }}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>{renderImageGrid()}</View>

      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.catalogName} numberOfLines={1}>
            {catalog_name}
          </Text>
          <Text style={styles.catalogDescription} numberOfLines={2}>
            {catalog_desc}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.optionsButton}
          onPress={handleOptionsPress}
          activeOpacity={0.6}
        >
          <View style={styles.threeDots}>
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </TouchableOpacity>
      </View>

      <MenuOption
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        anchorPosition={anchorPosition}
        options={menuOptions}
      />
    </TouchableOpacity>
  );
};

export default RenderCatalog;
