/**
 * Tujuan: Layar utama protokol latihan hari ini.
 * Dipakai oleh: TabLayout (app/(tabs)/_layout.tsx)
 * Dependensi: react-native
 * Fungsi utama: TodayScreen
 * Side effect: Menampilkan UI skeleton.
 */
import { View, Text } from 'react-native';

export default function TodayScreen() {
  return (
    <View className="flex-1 bg-background justify-center items-center">
      <Text className="text-on-surface font-bold text-xl">Today's Protocol</Text>
    </View>
  );
}
