/**
 * Tujuan: Layar kumpulan gerakan kalistenik (Movement Library).
 * Dipakai oleh: TabLayout (app/(tabs)/_layout.tsx)
 * Dependensi: react-native (View, Text, Image, ScrollView, Platform),
 *             src/data/movements.ts
 * Fungsi utama: LibraryScreen, MovementCard
 * Side effect: Render UI statis library dari local asset images.
 */
import React from 'react';
import { View, Text, Image, ScrollView, Platform } from 'react-native';
import { movements, Movement } from '../../src/data/movements';

export default function LibraryScreen() {
  return (
    <View className="flex-1 bg-background items-center">
      <ScrollView className="w-full max-w-md px-4 py-6" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="mb-8 mt-2">
          <Text className="font-bold text-3xl text-on-surface mb-2 tracking-tight">
            Movement Library
          </Text>
          <Text className="font-sans text-base text-on-surface-variant leading-relaxed">
            Master the mechanics of your body. Browse our catalog of kinetic progressions.
          </Text>
        </View>

        {/* Movement Grid */}
        <View className="pb-12">
          {movements.map((movement) => (
            <MovementCard key={movement.id} movement={movement} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

interface MovementCardProps {
  movement: Movement;
}

function MovementCard({ movement }: MovementCardProps) {
  return (
    <View className="bg-surface-container-lowest rounded-3xl mb-6 overflow-hidden relative border border-outline-variant/15 shadow-sm shadow-black/5">
      {/* Ambient glow — tinted cyan light leak behind card */}
      <View
        className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full"
        style={Platform.OS === 'web' ? ({ filter: 'blur(60px)' } as any) : {}}
      />

      {/* Image — full-width, top of card */}
      <View className="w-full h-48 bg-surface-container-high/30">
        <Image
          source={movement.image}
          className="w-full h-48"
          resizeMode="cover"
        />
      </View>

      {/* Content block — "Breath" padding per Stitch design system */}
      <View className="p-6 relative z-10">
        {/* Muscle group chip */}
        <View className="self-start bg-surface-container-high rounded-full px-3 py-1 mb-3">
          <Text className="text-xs text-on-surface-variant font-semibold tracking-wide">
            {movement.muscleGroup}
          </Text>
        </View>

        <Text className="font-bold text-xl text-on-surface mb-2">
          {movement.title}
        </Text>
        <Text className="font-sans text-sm text-on-surface-variant leading-relaxed">
          {movement.description}
        </Text>
      </View>
    </View>
  );
}
