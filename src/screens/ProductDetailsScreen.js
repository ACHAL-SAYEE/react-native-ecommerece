import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Button,
  TouchableOpacity,
  Share,
  StyleSheet,
  FlatList,
  Dimensions,
} from 'react-native';
import { useCartStore } from '../stores/useCartStore';

const { width } = Dimensions.get('window');

export default function ProductDetailsScreen({ route, navigation }) {
  const { product, scannedCode } = route.params || {};
  const addItem = useCartStore(s => s.addItem);
  const updateQty = useCartStore(s => s.updateQty);
  const cartItems = useCartStore(s => s.items);
  const [qty, setQty] = useState(1);

  const productData = product || {}; // fallback in case of scanned code handling

  // If navigated via barcode scan (scannedCode), you could fetch product by barcode here.
  // Example (pseudo):
  // useEffect(() => { if (scannedCode && !product) fetchByBarcode(scannedCode); }, []);

  const handleAddToCart = () => {
    addItem({
      id: productData.productId,
      name: productData.name,
      price:
        productData.variants?.[0]?.externalSalesChannels?.[0]?.salePrice || 20,
      image:
        productData.imageUrls?.front ||
        'https://groffer.in/wp-content/uploads/2025/02/strw.jpg',
      qty,
      taxRate: productData.taxRate || 0,
      discount: productData.totalDiscounts || 0
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this product: ${productData.name} - ₹${productData.price}`,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const renderImage = ({ item }) => (
    <Image source={{ uri: item }} style={styles.image} resizeMode="contain" />
  );

  return (
    <ScrollView style={styles.container}>
      {/* ✅ Image carousel */}
      {productData.imageUrls && productData.imageUrls.length > 0 ? (
        <FlatList
          data={productData.imageUrls}
          renderItem={renderImage}
          horizontal
          pagingEnabled
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
        />
      ) : (
        <Image
          source={{
            uri:
              productData.imageUrls?.front ||
              'https://groffer.in/wp-content/uploads/2025/02/strw.jpg',
          }}
          style={styles.image}
          resizeMode="contain"
        />
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{productData.name || 'Product Name'}</Text>
        <Text style={styles.price}>
          ₹
          {productData.variants?.[0]?.externalSalesChannels?.[0]?.salePrice ||
            20}
        </Text>

        {productData.discount && (
          <Text style={styles.discount}>-{productData.discount}% off</Text>
        )}

        <Text style={styles.desc}>
          {productData.description || 'No description available.'}
        </Text>

        {/* Quantity selector */}
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => setQty(prev => Math.max(1, prev - 1))}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qtyValue}>{qty}</Text>

          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => setQty(prev => prev + 1)}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={handleAddToCart} style={styles.addBtn}>
          <Text style={styles.addText}>Add to Cart</Text>
        </TouchableOpacity>
        <View style={{ height: 10 }} />
        <Button title="Share Product" onPress={handleShare} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width, height: 300 },
  infoContainer: { padding: 16 },
  name: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  price: { fontSize: 18, fontWeight: 'bold', color: '#222' },
  discount: { color: 'green', marginVertical: 4 },
  desc: { fontSize: 14, color: '#555', marginVertical: 10 },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    justifyContent: 'flex-start',
  },
  qtyButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  qtyText: { fontSize: 18, fontWeight: 'bold' },
  qtyValue: { marginHorizontal: 15, fontSize: 16 },
  addBtn: {
    marginTop: 8,
    backgroundColor: '#007bff',
    paddingVertical: 6,
    borderRadius: 4,
  },
  addText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
});
