import { Link, useNavigation } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const login = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView>
    <View>
      <Text>login</Text>
      <Link 
      href={"/(tabs)"}
         className ='items-center bg-blue-500 p-2 rounded' 
      >
        <Text>Back</Text>
      </Link>
    </View>
    </SafeAreaView>
  )
}

export default login