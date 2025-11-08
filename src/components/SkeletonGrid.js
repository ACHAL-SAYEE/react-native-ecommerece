import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function SkeletonGrid() {
  const skeletons = Array(6).fill(0); // 6 placeholders
  return (
    <View style={styles.container}>
      {skeletons.map((_, i) => (
        <View key={i} style={styles.card}>
          <View style={styles.image} />
          <View style={styles.text} />
          <View style={styles.textShort} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    height: 180,
    backgroundColor: '#eee',
    borderRadius: 8,
    marginBottom: 12,
    padding: 8,
  },
  image: {
    height: 100,
    backgroundColor: '#ddd',
    borderRadius: 6,
    marginBottom: 10,
  },
  text: {
    height: 14,
    backgroundColor: '#ddd',
    borderRadius: 4,
    marginBottom: 6,
  },
  textShort: {
    width: '70%',
    height: 14,
    backgroundColor: '#ddd',
    borderRadius: 4,
  },
});
