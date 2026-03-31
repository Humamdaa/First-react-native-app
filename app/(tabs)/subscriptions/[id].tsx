import { Link, useLocalSearchParams } from 'expo-router';

import { Text, View } from 'react-native';

const SubscriptionsDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-2xl font-bold text-blue-500 mb-6 text-center">
        Subscriptions Details: {id}
      </Text>

      <Link
        href="/(tabs)" // هنا المسار الصحيح للصفحة الرئيسية داخل (tabs)
        className="mt-4 rounded-lg bg-primary px-6 py-4 shadow-md w-full"
        style={{ elevation: 5 }}
      >
        <Text className="text-black font-semibold text-center text-lg">
          Go back to Home
        </Text>
      </Link>
    </View>
  );
};

export default SubscriptionsDetails;
