import React,{memo} from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useCartStore } from '../stores/useCartStore';

export default function memoProductCard({ product, onAdd, onPress }) {
  const addItem = useCartStore(s => s.addItem);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1,
      taxRate: product.taxRate,
      discount:product.discount
    });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image
        source={{
          uri:
            product.image ||
            'https://groffer.in/wp-content/uploads/2025/02/strw.jpg',
        }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.badge}>
        <Text style={styles.badgeText}>-{product.discount || 0}%</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name || 'Product'}
        </Text>
        <Text style={styles.price}>₹{product.price || 0}</Text>
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.addText}>+ Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 6,
  },
  info: {
    marginTop: 8,
  },
  name: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    marginBottom: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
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
  badge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'red',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
