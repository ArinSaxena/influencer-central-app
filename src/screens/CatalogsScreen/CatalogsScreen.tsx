import React, { useRef } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import CreateCatalog from './components/CreateCatalog/CreateCatalog';
import AppBottomSheet from '@/components/ui/AppBottomSheet/AppBottomSheet';
import { useCatalogScreen } from './hooks/useCatalogScreen';
import LinearGradient from 'react-native-linear-gradient';
import { AuthStackColors } from '@/theme/colors';
import { globalStyles as commonStyles } from '@/theme/globalStyles';
import AppButton from '@/components/ui/AppButton';
import { CatalogsScreenStyles as styles } from './CatalogsScreen.styles';
import SwitchSelectorComponent from '@/components/common/Switch/Switch';
import { switchData } from './CatalogScreen.utils';
import { verticalScale } from '@/utils/scaling';
import { CatalogType } from './CatalogScreen.types';
import RenderCatalog from './components/RenderCatalog/RenderCatalog';
import { CatalogScreenProps } from '@/navigation/stacks/CatalogStack/CatalogStack.types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCreateCatalog } from './hooks/useCreateCatalog';
import { useCatalogMutations } from './hooks/useCatalogMutations';

const CatalogsScreen: React.FC<CatalogScreenProps> = ({ navigation, route }) => {
  const {
    isBottomSheetOpen,
    setIsBottomSheetOpen,
    selectedCatalog,
    setSelectedCatalog,
    onCatalogPress,
    showCatalogsData,
    catalogsLoading,
  } = useCatalogScreen({ navigation, route });

  const {
    catalogDetails,
    handleCatalogDetails,
    handleAddLink,
    links,
    handleCreateCatalog,
    setLinks,
    linkCreationLoading,
  } = useCreateCatalog();
  const { handleDeleteCatalog, deleteCatalogLoading } = useCatalogMutations();

  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleOpenBottomSheet = () => {
    setIsBottomSheetOpen(0);
    bottomSheetRef.current?.expand();
  };

  if (catalogsLoading || deleteCatalogLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <SwitchSelectorComponent
        options={switchData}
        onPress={(value) => {
          setSelectedCatalog(value as CatalogType);
        }}
        style={styles.switchStyles}
        buttonColor={AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE}
        height={verticalScale(40)}
        selectedValue={selectedCatalog}
        initial={0}
      />

      <FlatList
        data={showCatalogsData}
        renderItem={({ item }) => (
          <RenderCatalog
            catalog={item}
            onPress={onCatalogPress}
            onDeletePress={handleDeleteCatalog}
          />
        )}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.contentContainer}
        style={styles.flatList}
      />

      <AppBottomSheet
        ref={bottomSheetRef}
        index={isBottomSheetOpen}
        snapPoints={['55%', '75%', '90%']}
        enablePanDownToClose={true}
        onChange={(index) => {
          setIsBottomSheetOpen(index);
        }}
        backgroundStyle={{}}
      >
        <CreateCatalog
          handleClose={() => setIsBottomSheetOpen(-1)}
          setCatalogDetails={handleCatalogDetails}
          handleAddLink={handleAddLink}
          links={links}
          handleCreateCatalog={handleCreateCatalog}
          catalogDetails={catalogDetails}
          setLinks={setLinks}
          linkCreationLoading={linkCreationLoading}
        />
      </AppBottomSheet>

      {isBottomSheetOpen === -1 && (
        <View style={styles.ctaContainer}>
          <LinearGradient
            colors={[
              AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE,
              AuthStackColors.LOGIN_BUTTON_GRADIENT_TWO,
            ]}
            style={commonStyles.loginButtonStyles}
          >
            <AppButton
              title={'Create New Catalog'}
              style={commonStyles.loginButtonStyles}
              disabled={false}
              textStyle={commonStyles.loginButtonTextStyles}
              onPress={handleOpenBottomSheet} // Updated handler
            />
          </LinearGradient>
        </View>
      )}
    </SafeAreaView>
  );
};

export default CatalogsScreen;
