/**
 * Tujuan: Menyediakan data dummy movements untuk Movement Library.
 * Dipakai oleh: app/(tabs)/index.tsx (LibraryScreen)
 * Dependensi: Tidak ada (pure data module)
 * Fungsi utama: Konstanta array movements, interface Movement, imageAssets map
 * Side effect: Tidak ada (statis di memory).
 */

import { ImageSourcePropType } from 'react-native';

export interface Movement {
  id: string;
  title: string;
  muscleGroup: string;
  description: string;
  image: ImageSourcePropType;
}

/**
 * Static require map — Metro bundles these at compile time.
 * Keeps the require() calls at top-level for bundler compatibility.
 */
const imageAssets = {
  assisted_pushup: require('../../assets/movements/assisted_pushup.png'),
  pullup_negative: require('../../assets/movements/pullup_negative.png'),
  hollow_body_hold: require('../../assets/movements/hollow_body_hold.png'),
};

export const movements: Movement[] = [
  {
    id: 'm_001',
    title: 'Assisted Push-up',
    muscleGroup: 'Chest & Triceps',
    description:
      'A foundational pushing movement focusing on chest, shoulders, and triceps engagement.',
    image: imageAssets.assisted_pushup,
  },
  {
    id: 'm_002',
    title: 'Pull-up Negative',
    muscleGroup: 'Back & Biceps',
    description:
      'Build the eccentric strength required for a strict pull-up by controlling the descent.',
    image: imageAssets.pullup_negative,
  },
  {
    id: 'm_003',
    title: 'Hollow Body Hold',
    muscleGroup: 'Core',
    description:
      'The core position for all advanced calisthenics, generating full-body tension.',
    image: imageAssets.hollow_body_hold,
  },
];
