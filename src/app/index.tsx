import { Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-600">
        Welcome to CourseApp!
      </Text>
      <Text className="mt-2 text-gray-500">
        Open up app/index.tsx to start working on your app!
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}
