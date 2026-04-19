/**
 * Tujuan: Layar progres/perjalanan latihan pengguna.
 * Dipakai oleh: TabLayout (app/(tabs)/_layout.tsx)
 * Dependensi: react-native
 * Fungsi utama: JourneyScreen
 * Side effect: Menampilkan UI skeleton.
 */
import { View, Text } from 'react-native';

export default function JourneyScreen() {
  return (
    <View className="flex-1 bg-background justify-center items-center">
      <Text className="text-on-surface font-bold text-xl">Your Journey</Text>
    </View>
  );
}
