import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-2xl font-bold text-blue-500 mb-6">
        Welcome to Nativewind!
      </Text>

      {/* Sign In */}
      <Link
        href="/(auth)/sign-in"
        className="mt-4 w-full rounded-lg bg-primary px-6 py-4 shadow-md"
        style={{ elevation: 5 }}
      >
        <Text className="text-black font-semibold text-center text-lg">
          Go to Sign In
        </Text>
      </Link>

      {/* Sign Up */}
      <Link
        href="/(auth)/sign-up"
        className="mt-4 w-full rounded-lg bg-primary px-6 py-4 shadow-md"
        style={{ elevation: 5 }}
      >
        <Text className="text-black font-semibold text-center text-lg">
          Go to Sign Up
        </Text>
      </Link>

      {/* Claude Max Subscription */}
      <Link
        href={{
          pathname: '/(tabs)/subscriptions/[id]',
          params: { id: 'claude' },
        }}
        className="mt-4 w-full rounded-lg bg-primary px-6 py-4 shadow-md"
        style={{ elevation: 5 }}
      >
        <Text className="text-black font-semibold text-center text-lg">
          Claude Max Subscription
        </Text>
      </Link>

      {/* Spotify Subscription */}
      <Link
        href={{
          pathname: '/(tabs)/subscriptions/[id]',
          params: { id: 'spotify' },
        }}
        className="mt-4 w-full rounded-lg bg-primary px-6 py-4 shadow-md"
        style={{ elevation: 5 }}
      >
        <Text className="text-black font-semibold text-center text-lg">
          Spotify Subscription
        </Text>
      </Link>
    </View>
  );
}
