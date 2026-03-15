import { View, Text, TouchableOpacity, TextInput, Modal, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import { createCatalogStyles as styles } from './CreateCatalog.styles';
import { CreateCatalogProps, CreateCatalogFormData } from './CreateCatalogs.types';
import AppIcon from '../../../../components/ui/AppIcon';
import AppInput from '@/components/ui/AppInput/AppInput';
import AppButton from '@/components/ui/AppButton';

const CreateCatalog: React.FC<CreateCatalogProps> = ({
  handleClose,
  setCatalogDetails,
  handleAddLink,
  links,
  setLinks,
  handleCreateCatalog,
  catalogDetails,
  linkCreationLoading,
}) => {
  const [productLink, setProductLink] = useState('');

  //this method will add a product link to the list of links
  const handleAddProductLink = () => {
    if (links.length >= 5) {
      Alert.alert('You can only add 5 products to a catalog');
      return;
    } else {
      if (productLink.trim()) {
        handleAddLink(productLink.trim());
        setProductLink('');
      }
    }
  };

  const handleRemoveLink = (index: number) => {
    const updatedLinks = links.filter((_, i) => i !== index);
    setLinks(updatedLinks);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Create catalog</Text>
          <Text style={styles.subtitle}>Give your catalog a name & description</Text>
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Input for name */}
        <View style={styles.inputField}>
          <Text style={styles.label}>Catalog name</Text>
          <TextInput
            style={[styles.input, styles.inputText]}
            placeholder="Enter block name"
            placeholderTextColor="#717680"
            value={catalogDetails?.catalogName || ''}
            onChangeText={(value) => setCatalogDetails({ ...catalogDetails, catalogName: value })}
          />
        </View>

        {/* Input for description */}
        <View style={styles.inputField}>
          <Text style={styles.label}>Description</Text>
          <AppInput
            style={[styles.input, styles.inputText]}
            placeholder="Write description..."
            placeholderTextColor="#717680"
            value={catalogDetails?.catalogDescription || ''}
            onChangeText={(value) =>
              setCatalogDetails({ ...catalogDetails, catalogDescription: value })
            }
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.inputField}>
          <Text style={styles.label}>Product Link</Text>
          <View style={styles.linkInputContainer}>
            {/* Input for product link */}
            <TextInput
              style={[styles.input, styles.inputText, styles.linkInput]}
              placeholder="Enter product link..."
              placeholderTextColor="#717680"
              value={productLink}
              onChangeText={setProductLink}
            />
            <TouchableOpacity
              style={styles.addLinkButton}
              onPress={handleAddProductLink}
              disabled={!productLink.trim()}
            >
              <Text style={[styles.addLinkText, !productLink.trim() && styles.addLinkTextDisabled]}>
                {linkCreationLoading ? 'Adding...' : 'Add'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.linksContainer}>
          {links.length > 0 && (
            <View style={styles.linksSection}>
              <Text style={styles.linksTitle}>Product Links ({links.length})</Text>
              <View style={styles.linksContainer}>
                {links.map((link, index) => (
                  <View key={index} style={styles.linkBox}>
                    <Text style={styles.linkText} numberOfLines={2}>
                      {link}
                    </Text>
                    <View style={styles.linkActions}>
                      <TouchableOpacity
                        style={styles.deleteLinkButton}
                        onPress={() => handleRemoveLink(index)}
                      >
                        <AppIcon name="times" iconSize={14} iconColor="#717680" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      </View>

      <View style={styles.actions}>
        <View style={styles.actionsContent}>
          <AppButton
            style={styles.saveButton}
            onPress={handleCreateCatalog}
            disabled={
              !catalogDetails?.catalogName.trim() || !catalogDetails?.catalogDescription.trim()
            }
            textStyle={styles.saveButtonText}
            title="Save"
          />
        </View>
      </View>
    </View>
  );
};

export default CreateCatalog;
