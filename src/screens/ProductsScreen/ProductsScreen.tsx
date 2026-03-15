import { FlatList } from 'react-native';
import React, { useRef, useState } from 'react';
import { ProductScreenProps } from '@/navigation/stacks/CatalogStack/CatalogStack.types';
import { useProducts } from './hooks/useProducts';
import { productStyles as styles } from './Products.styles';
import RenderProducts from './components/RenderProdcuts/RenderProducts';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppBottomSheet from '@/components/ui/AppBottomSheet/AppBottomSheet';
import BottomSheet from '@gorhom/bottom-sheet';
import AddProducts from './components/AddProducts';
import { useMutateCatalog } from './hooks/useMutateCatalog';

const ProductsScreen = ({ route, navigation }: ProductScreenProps) => {
  const { catalogId } = route.params;

  const {
    linkToAdd,
    setLinkToAdd,
    createProductLink,
    addProductsInCatalog,
    addProductLoading,
    linkDetails,
    removeLink,
    saveProductLoading,
  } = useMutateCatalog(catalogId);
  const { productsList } = useProducts(catalogId);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState<number>(0);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={productsList}
        renderItem={({ item }) => (
          <RenderProducts
            productId={item.productId}
            productName={item.productName}
            productDescription={item.productDescription}
            productCost={item.productCost}
            productImage={item.productImage}
          />
        )}
        keyExtractor={(item) => item.productId}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.contentContainer}
        style={styles.flatList}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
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
        <AddProducts
          linkDetails={linkDetails}
          removeLink={removeLink}
          onClose={() => setIsBottomSheetOpen(-1)}
          onSave={addProductsInCatalog}
          productLink={linkToAdd}
          setProductLink={setLinkToAdd}
          createProductLink={createProductLink}
          addProductLoading={addProductLoading}
          saveProductLoading={saveProductLoading}
        />
      </AppBottomSheet>
    </SafeAreaView>
  );
};

export default ProductsScreen;
