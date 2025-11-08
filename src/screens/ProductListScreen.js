import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { fetchProducts } from '../api/productService';
import { useCartStore } from '../stores/useCartStore';
import debounce from 'lodash.debounce';
import ProductCard from '../components/ProductCard';
import SkeletonGrid from '../components/SkeletonGrid';
import FloatingCartButton from '../components/FloatingCartButton';
import { useProductStore } from '../stores/useProductStore';

export default function ProductListScreen({ navigation }) {
  const { products, setProducts, clearProducts } = useProductStore();
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredProducts = products.filter(p =>
    p.name?.toLowerCase().includes(searchText.toLowerCase()),
  );

  const addItem = useCartStore(s => s.addItem);

  const loadProducts = useCallback(
    async (pg = 1, append = false) => {
      if (loading || (pg > totalPages && append)) return;

      try {
        if (pg === 1) setRefreshing(true);
        else setLoading(true);

        const data = await fetchProducts({
          page: pg,
          pageSize: 10,
          sort: { creationDateSortOption: 'DESC' },
        });

        const newItems = Array.isArray(data?.data) ? data.data : [];
        const total = parseInt(data?.totalPages || 1);
        setTotalPages(total);

        // ✅ store globally using Zustand
        setProducts(append ? [...products, ...newItems] : newItems);
        console.log('products ', data.data, products);
        setPage(pg);
      } catch (e) {
        console.error('Error fetching products:', e);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [loading, totalPages],
  );

  const renderItem = useCallback(
    ({ item }) => (
      <ProductCard
        product={{
          id: item.productId,
          name: item.name,
          price:
            item.variants?.[0]?.externalSalesChannels?.[0]?.salePrice || 20,
          image:
            item.imageUrls?.front ||
            'https://groffer.in/wp-content/uploads/2025/02/strw.jpg',
          discount: item.totalDiscounts || 0,
          taxRate: item?.taxReference?.taxRate || 0,
        }}
        onAdd={() => addItem(item)}
        onPress={() => navigation.navigate('ProductDetails', { product: item })}
      />
    ),
    [addItem, navigation],
  );

  // initial load
  useEffect(() => {
    loadProducts(1);
  }, []);

  const handleRefresh = () => {
    setPage(1);
    clearProducts([]);
    loadProducts(1);
  };

  const handleLoadMore = () => {
    console.log('loading ', loading);
    console.log('page ', page);

    if (!loading && page < totalPages) {
      loadProducts(page + 1, true);
    }
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <TextInput
        placeholder="Search products..."
        onChangeText={text => setSearchText(text)}
        value={searchText}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 6,
          padding: 8,
          marginBottom: 10,
        }}
      />

      {loading && page === 1 ? (
        <SkeletonGrid /> 
      ) : (
        <FlatList
          data={filteredProducts}
          numColumns={2}
          initialNumToRender={10} 
          maxToRenderPerBatch={10} 
          updateCellsBatchingPeriod={50} 
          windowSize={5} 
          removeClippedSubviews={true} 
          getItemLayout={(data, index) => ({
            length: 250, 
            offset: 250 * index,
            index,
          })}
          keyExtractor={(item, i) => item.productId || i.toString()}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && !refreshing ? (
              <ActivityIndicator style={{ marginVertical: 20 }} />
            ) : null
          }
        />
      )}
      <FloatingCartButton />
    </View>
  );
}
