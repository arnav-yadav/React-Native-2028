import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { cardShadow, colors, fontSize, fontWeight, radius, spacing } from '@/constants/theme';
import { categoryEmoji, categoryTint } from '@/data/categories';
import type { Product } from '@/data/products';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={[styles.tile, { backgroundColor: categoryTint[product.categoryId] ?? colors.border }]}>
        {!failed && (
          <Image
            source={{ uri: product.image }}
            style={StyleSheet.absoluteFill}
            onError={() => setFailed(true)}
            accessibilityLabel={product.name}
          />
        )}
        {failed && <Text style={styles.emoji}>{categoryEmoji[product.categoryId] ?? '🛍️'}</Text>}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          onPress={() => onAdd(product)}
          hitSlop={8}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
        >
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    boxShadow: cardShadow,
  },
  tile: {
    aspectRatio: 1.1,
    borderRadius: radius.md,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 32 },
  name: {
    marginTop: spacing.md,
    fontSize: fontSize.body,
    fontWeight: fontWeight.bold,
    lineHeight: 20,
    color: colors.text,
    minHeight: 40, // equal card heights for 1- or 2-line names
  },
  quantity: {
    marginTop: spacing.xs,
    fontSize: fontSize.caption,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  price: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  addButton: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  pressed: { opacity: 0.7 },
  addText: {
    fontSize: fontSize.caption,
    fontWeight: fontWeight.bold,
    letterSpacing: 0.5,
    color: colors.primary,
  },
});
