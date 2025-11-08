import React from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useCartStore } from '../stores/useCartStore';

export default function CartScreen({ navigation }) {
  const { items, updateQty, removeItem, clear } = useCartStore();

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = items.reduce((sum, i) => sum + i.discount * i.qty, 0);
  const tax = items.reduce((sum, i) => sum + i.taxRate * i.qty, 0);
  const total = subtotal - discount+tax;
  const confirmRemove = (itemId, itemName) => {
    Alert.alert(
      'Remove Item',
      `Are you sure you want to remove "${itemName}" from your cart?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeItem(itemId),
        },
      ],
    );
  };
  if (items.length === 0)
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Cart is empty</Text>
        <Button
          title="Continue Shopping"
          onPress={() => navigation.navigate('Products')}
        />
      </View>
    );

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: 'row',
              // borderWidth: 2,
              overflowX: 'scroll',
              marginBottom: 10,
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
            contentContainerStyle={{}}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={{ marginRight: 20, width: 100, textAlign: 'center' }}
              >
                {item.name}
              </Text>
              <Image
                source={{ uri: item.image }}
                style={styles.image}
                resizeMode="contain"
              />
            </View>

            <View style={styles.container}>
              <TouchableOpacity
                style={[styles.button, styles.qtyButton]}
                onPress={() => updateQty(item.id, Math.max(1, item.qty - 1))}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.quantityText}>{item.qty}</Text>

              <TouchableOpacity
                style={[styles.button, styles.qtyButton]}
                onPress={() => updateQty(item.id, item.qty + 1)}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.removeButton]}
                onPress={() => confirmRemove(item.id, item.name)}
              >
                <Text style={styles.removeText}>X</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <Text>Subtotal: ₹{subtotal.toFixed(2)}</Text>
      <Text>Discount: ₹{discount.toFixed(2)}</Text>
      <Text>Tax: ₹{tax.toFixed(2)}</Text>
      <Text>Total: ₹{total.toFixed(2)}</Text>
      <Button title="Checkout" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: 50, height: 50 },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButton: {
    backgroundColor: '#007bff',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 15,
  },
  removeButton: {
    backgroundColor: '#ff4444',
  },
  removeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
