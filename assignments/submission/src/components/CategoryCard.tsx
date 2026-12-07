import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { categoryStyle, colors, fontSize, fontWeight, radius, spacing } from '@/constants/theme';
import type { Category } from '@/types/category';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}
    >
      <View style={[styles.tile, { backgroundColor: categoryStyle(category.name).tint }]}>
        {!failed && (
          <Image
            source={{ uri: category.image }}
            style={StyleSheet.absoluteFill}
            onError={() => setFailed(true)}
            accessibilityLabel={category.name}
          />
        )}
        {failed && <Text style={styles.emoji}>{categoryStyle(category.name).emoji}</Text>}
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center' },
  pressed: { opacity: 0.7, transform: [{ scale: 0.96 }] },
  tile: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 32 },
  name: {
    marginTop: spacing.sm,
    fontSize: fontSize.caption,
    fontWeight: fontWeight.bold,
    lineHeight: 16,
    color: colors.text,
    textAlign: 'center',
  },
});
