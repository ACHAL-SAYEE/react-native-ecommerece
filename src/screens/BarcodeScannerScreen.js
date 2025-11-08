import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, Text, Button, Alert, StyleSheet, Platform } from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCodeScanner,
} from 'react-native-vision-camera';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';
import { useProductStore } from '../stores/useProductStore';

export default function BarcodeScannerScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(false);
  const [flash, setFlash] = useState(false);
  const device = useCameraDevice('back');
  const [isScanning, setIsScanning] = useState(true);
  const { products } = useProductStore();
  console.log('products 123 ', products);
  const CAMERA_PERMISSION =
    Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
  const lastScanTime = useRef(0);

  const requestCameraPermission = useCallback(async () => {
    const result = await request(CAMERA_PERMISSION);
    handlePermissionResult(result);
  }, []);

  const handlePermissionResult = result => {
    console.log('result');
    switch (result) {
      case RESULTS.GRANTED:
        setHasPermission(true);
        break;
      case RESULTS.DENIED:
        requestCameraPermission();
        break;
      case RESULTS.BLOCKED:
        Alert.alert(
          'Permission Required',
          'Camera permission is blocked. Please enable it from settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => openSettings() },
          ],
        );
        break;
      default:
        setHasPermission(false);
        break;
    }
  };

  useEffect(() => {
    (async () => {
      const result = await check(CAMERA_PERMISSION);
      if (result === RESULTS.GRANTED) {
        setHasPermission(true);
      } else {
        handlePermissionResult(result);
      }
    })();
  }, []);

  const codeScanner = useCodeScanner({
    codeTypes: ['ean-13', 'ean-8', 'upc-a', 'upc-e', 'code-128'],
    onCodeScanned: codes => {
      if (!isScanning || codes.length === 0) return;

      const now = Date.now();
      if (now - lastScanTime.current < 2000) return;
      lastScanTime.current = now;

      const scannedCode = codes[0].value;
      console.log('scannedCode ', scannedCode);
      const product = products.find(item => {
        return item.variants[0].barcodes[0] == scannedCode;
      });
      setIsScanning(false);
      console.log('product 12 ', product);

      if (product == undefined) {
        Alert.alert('product not found', 'The scanned product as not found', [
          {
            text: 'OK',
            style: 'cancel',
            onPress: () => setIsScanning(true),
          },
        ]);
      } else {
        Alert.alert('Product Scanned', product.name, [
          {
            text: 'View Product',
            onPress: () => {
              navigation.navigate('Home', {
                screen: 'ProductDetails',
                params: { product },
              });

              setTimeout(() => setIsScanning(true), 1500);
            },
          },
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => setIsScanning(true),
          },
        ]);
      }
    },
  });

  if (!device) return <Text>Loading camera...</Text>;

  if (!hasPermission)
    return (
      <View style={styles.center}>
        <Text>Camera permission required</Text>
        <Button title="Grant Permission" onPress={requestCameraPermission} />
      </View>
    );

  return (
    <View style={{ flex: 1 }}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        codeScanner={isScanning ? codeScanner : undefined}
        torch={flash ? 'on' : 'off'}
      />
      <View style={styles.overlay}>
        <Button
          title={flash ? 'Flash Off' : 'Flash On'}
          onPress={() => setFlash(prev => !prev)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  overlay: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    alignItems: 'center',
  },
});
