import React, { useMemo } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCartStore } from '../stores/useCartStore';

export default function FloatingCartButton({ style }) {
  const navigation = useNavigation();
  const items = useCartStore((s) => s.items);

  // compute total quantity (memoized)
  const itemCount = useMemo(() => {
    if (!items || items.length === 0) return 0;
    return items.reduce((sum, it) => sum + (it.qty || 0), 0);
  }, [items]);

  const handlePress = () => {
    navigation.navigate('Cart');
  };



  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={handlePress}
      style={[styles.container, style]}
    >
      <View style={styles.button}>
        <Text style={styles.icon}>🛒</Text>
      </View>

      {itemCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {itemCount > 99 ? '99+' : itemCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 18,
    bottom: 26,
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 8,
  },
  button: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#007bff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 26,
    color: '#fff',
    lineHeight: Platform.OS === 'android' ? 30 : 26,
  },
  badge: {
    position: 'absolute',
    right: -6,
    top: -6,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#ff3b30',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: '#fff',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
});
