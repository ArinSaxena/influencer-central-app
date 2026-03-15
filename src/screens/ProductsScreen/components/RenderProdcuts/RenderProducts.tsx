import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import AppImage from '../../../../components/ui/AppImage';
import { RenderProductsStyles as styles } from './RenderProducts.styles';
import AppButton from '@/components/ui/AppButton';
import { RenderProductsProps } from './RenderProducts.types';

const RenderProducts: React.FC<RenderProductsProps> = ({
  productName = "Nike Blazer Mid '77",
  productCost = '₹7,119',
  productDescription = "Men's shoes",
  productImage,
}) => {
  const truncatedDescription = productDescription.substring(0, 8);

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <AppImage
          source={
            productImage
              ? { uri: productImage }
              : require('../../../../assets/images/arrowImage.png')
          }
          style={styles.productImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.topRow}>
          <Text style={styles.productName} numberOfLines={2}>
            {productName}
          </Text>
          <Text style={styles.price}>{productCost}</Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.category}>{truncatedDescription}</Text>
          <AppButton onPress={() => {}} textStyle={styles.deleteText} title="Delete" />
        </View>
      </View>
    </View>
  );
};

export default RenderProducts;
