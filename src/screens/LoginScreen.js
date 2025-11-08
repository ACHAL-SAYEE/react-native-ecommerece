import React, { useEffect, useState } from 'react';
import { View, Button, Text, ActivityIndicator } from 'react-native';
import { GoogleSignin,isSuccessResponse } from '@react-native-google-signin/google-signin';
import { createMMKV } from 'react-native-mmkv'

 const storage = createMMKV()

export default function LoginScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '256060665955-bn6v29qbffku3g4mj52rvj3uog3mkah3.apps.googleusercontent.com',
      offlineAccess: true,
    });
    checkSignedIn();
  }, []);

  const checkSignedIn = async () => {
    const isSignedIn =  GoogleSignin.hasPreviousSignIn();
    if (isSignedIn) {
      const info =  GoogleSignin.getCurrentUser();
      console.log("info ",info)
      setUser(info);
      storage.set('user', JSON.stringify(info));
      navigation.replace('MainTabs');
    }
  };

  const signIn = async () => {
    try {
      setLoading(true);
      await GoogleSignin.hasPlayServices();
      const reponse = await GoogleSignin.signIn();
      console.log("userInfo ",reponse)
      if(isSuccessResponse(reponse)){
      setUser(reponse.data);
      storage.set('user', JSON.stringify(reponse.data));
      navigation.replace('MainTabs');
      }

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>Login with Google</Text>
      <Button title="Sign in with Google" onPress={signIn} />
    </View>
  );
}
