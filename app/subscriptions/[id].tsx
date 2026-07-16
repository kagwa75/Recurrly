import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

const SubscriptionDetails = () => {
    const id = useLocalSearchParams().id;
  return (
    <View>
      <Text>SubscriptionDetails are {id}</Text>
    </View>
  )
}

export default SubscriptionDetails