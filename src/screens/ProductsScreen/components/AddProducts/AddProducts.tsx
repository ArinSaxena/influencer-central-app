import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import { AddProductsStyles as styles } from './AddProducts.styles';
import AppButton from '@/components/ui/AppButton';
import AppInput from '@/components/ui/AppInput';
import { AddProductsProps } from './AddProducts.types';

const AddProducts: React.FC<AddProductsProps> = ({
  onClose,
  productLink,
  setProductLink,
  linkDetails,
  addProductLoading,
  createProductLink,
  onSave,
  removeLink,
  saveProductLoading,
}) => {
  const links = Array.from(linkDetails.keys());
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Add product</Text>
          <Text style={styles.subtitle}>Add your product to collection</Text>
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <View style={styles.content}>
        <View style={styles.form}>
          <View style={styles.inputField}>
            <Text style={styles.label}>Product Link</Text>
            <View style={styles.linkInputContainer}>
              <AppInput
                placeholder="Enter product link..."
                value={productLink}
                onChangeText={setProductLink}
                style={styles.linkInput}
                placeholderTextColor="#717680"
              />
              <AppButton
                style={styles.addLinkButton}
                onPress={() => createProductLink(productLink)}
                disabled={!productLink.trim()}
                textStyle={styles.addLinkText}
                title={addProductLoading ? 'Adding...' : 'Add'}
                loading={addProductLoading}
              />
            </View>
          </View>

          {links.length > 0 && (
            <View style={styles.linksSection}>
              <Text style={styles.linksTitle}>Product Links ({links.length})</Text>
              <ScrollView contentContainerStyle={styles.linksContainer}>
                {links.map((link, index) => (
                  <View key={index} style={styles.linkBox}>
                    <Text style={styles.linkText} numberOfLines={2}>
                      {link}
                    </Text>
                    <View style={styles.linkActions}>
                      <TouchableOpacity
                        style={styles.deleteLinkButton}
                        onPress={() => removeLink(link)}
                      >
                        <Text style={styles.deleteIcon}>✕</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerDivider} />
        <View style={styles.footerContent}>
          <AppButton
            title={saveProductLoading ? 'Saving...' : 'Save'}
            onPress={onSave}
            style={styles.saveButton}
            textStyle={styles.saveButtonText}
          />
        </View>
      </View>
    </View>
  );
};

export default AddProducts;
