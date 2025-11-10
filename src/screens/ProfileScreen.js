import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV();

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = storage.getString('user');
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        setUser(parsed);
      } catch (e) {
        console.error('Error parsing stored user:', e);
      }
    }
    setLoading(false);
  }, []);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await GoogleSignin.signOut();
            storage.remove('user');
            navigation.replace('Login');
          } catch (err) {
            console.error('Logout error:', err);
          }
        },
      },
    ]);
  };

  if (loading)
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;

  if (!user)
    return (
      <View style={styles.center}>
        <Text style={styles.text}>No user found.</Text>
        <Button
          title="Go to Login"
          onPress={() => navigation.replace('Login')}
        />
      </View>
    );

  const { user: userInfo } = user;

  return (
    <View style={styles.container}>
      {userInfo?.photo && (
        <Image source={{ uri: userInfo.photo }} style={styles.avatar} />
      )}
      <Text style={styles.name}>{userInfo?.name}</Text>
      <Text style={styles.email}>{userInfo?.email}</Text>

      <View style={styles.btnContainer}>
        <Button title="Logout" color="#d9534f" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    borderWidth: 1,
  },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  name: { fontSize: 22, fontWeight: 'bold', marginBottom: 5, borderWidth: 1 },
  email: { fontSize: 16, color: '#555', marginBottom: 30 },
  text: { fontSize: 16, color: '#777', marginBottom: 20 },
  btnContainer: { width: '60%' },
});
