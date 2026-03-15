import { View, Text, FlatList } from 'react-native';
import React, { useState } from 'react';
import { linksScreenStyles as styles } from './LinksScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLinksScreen } from './hooks/useLinksScreen';
import LinkCard from './components/LinkCard/LinkCard';
import { LinkDataProps } from './LinksScreen.types';
import { LINK_SCREEN_TEXTS } from './LinksScreen.utils';
import { SearchBar } from 'react-native-screens';
import SearchBox from '@/components/common/SearchBox/SearchBox';
import AppImage from '@/components/ui/AppImage';
import { IMAGES } from '@/assets';
import LinearGradient from 'react-native-linear-gradient';
import { AuthStackColors } from '@/theme/colors';
import { globalStyles as commonStyles } from '@/theme/globalStyles';
import AppButton from '@/components/ui/AppButton';
const LinksScreen = () => {
  const { links, searchLink, setSearchLink } = useLinksScreen();

  const renderItem = ({ item }: { item: LinkDataProps }) => (
    <LinkCard
      linkDate={item.dateAdded}
      onLinkCopy={() => {}}
      onLinkShare={() => {}}
      title={item.title}
      url={item.url}
      description={item.description}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <SearchBox
        placeholder={LINK_SCREEN_TEXTS.SEARCCH_LINK}
        onChangeText={setSearchLink}
        style={styles.searchInputStyles}
        searchIcon={
          <AppImage source={IMAGES.linkScreen.searchIcon} style={styles.searchIconImage} />
        }
      />
      <FlatList
        data={links}
        keyExtractor={(item, index) => item.url + index}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text>{LINK_SCREEN_TEXTS.NO_LINKS_AVAILABLE}</Text>}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.ctaContainer}>
        <LinearGradient
          colors={[
            AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE,
            AuthStackColors.LOGIN_BUTTON_GRADIENT_TWO,
          ]}
          style={commonStyles.loginButtonStyles}
        >
          <AppButton
            title={LINK_SCREEN_TEXTS.GENERATE_LINK}
            style={commonStyles.loginButtonStyles}
            disabled={false}
            textStyle={commonStyles.loginButtonTextStyles}
            onPress={() => {}}
          />
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
};

export default LinksScreen;
