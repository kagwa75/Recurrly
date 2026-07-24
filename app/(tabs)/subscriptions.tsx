import React from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const subscriptions = () => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-[#1E1E1E]">
      <Text className="text-2xl font-bold text-red-500">subscriptions</Text>
    </SafeAreaView>
  )
}

export default subscriptions
