import React from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const settings = () => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-[#1E1E1E]">
      <Text className="text-2xl font-bold text-red-500">settings</Text>
    </SafeAreaView>
  )
}

export default settings
