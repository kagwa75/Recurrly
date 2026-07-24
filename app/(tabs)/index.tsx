import '@/global.css';
import { Link } from 'expo-router';
import { Text } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
 
export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-[#1E1E1E]">
      <Text className="text-2xl font-bold text-red-500">
        Welcome to Nativewind!
      </Text>
      <Link href="/(auth)/login" className="mt-4 rounded bg-blue-500 px-4 py-2">
        Go to Login
      </Link>
      <Link href={{ pathname: "/subscriptions/[id]", 
        params: { id: "123" }
      }} className="mt-4 rounded bg-blue-500 px-4 py-2">
        Go to Subscription Details
      </Link>
    </SafeAreaView>
  );
}
