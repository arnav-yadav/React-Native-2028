import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import ProductCard from '@/components/ProductCard';
import { colors, fontSize, fontWeight, radius, spacing } from '@/constants/theme';
import { categories, categoryEmoji, categoryTint } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);

  const goHome = () => (router.canGoBack() ? router.back() : router.replace('/'));

  // Invalid category: a different view from the empty-category state below.
  if (!category) {
    return (
      <View style={styles.centered}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.stateEmoji}>🧭</Text>
        <Text style={styles.stateTitle}>Category not found</Text>
        <Text style={styles.stateText}>
          We could not find a category with the ID “{id}”. Head back and pick one from Home.
        </Text>
        <Pressable onPress={goHome} style={styles.cta} accessibilityRole="button">
          <Text style={styles.ctaText}>Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be addable to your cart soon.`);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={[styles.headerBadge, { backgroundColor: categoryTint[category.id] }]}>
              <Text style={styles.headerEmoji}>{categoryEmoji[category.id] ?? '🛍️'}</Text>
            </View>
            <View>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} available
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.stateEmoji}>📦</Text>
            <Text style={styles.stateTitle}>No products yet</Text>
            <Text style={styles.stateText}>
              {category.name} is a real category, but nothing is stocked here right now. Check back soon, or
              browse another category.
            </Text>
            <Pressable onPress={goHome} style={styles.cta} accessibilityRole="button">
              <Text style={styles.ctaText}>Browse categories</Text>
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  listContent: { paddingHorizontal: spacing.md, paddingBottom: spacing.xxl, flexGrow: 1 },
  row: { justifyContent: 'space-between' },
  cell: { flex: 1, maxWidth: '50%', padding: spacing.sm },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerBadge: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  headerEmoji: { fontSize: 32 },
  title: { fontSize: fontSize.display, fontWeight: fontWeight.bold, color: colors.text },
  count: { fontSize: fontSize.body, color: colors.textSecondary, marginTop: spacing.xs },

  empty: { alignItems: 'center', paddingTop: spacing.xxl, paddingHorizontal: spacing.xl },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
    backgroundColor: colors.bg,
  },
  stateEmoji: { fontSize: 48, marginBottom: spacing.md },
  stateTitle: { fontSize: fontSize.title, fontWeight: fontWeight.bold, color: colors.text, textAlign: 'center' },
  stateText: {
    fontSize: fontSize.body,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  cta: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xl,
    minHeight: 48,
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  ctaText: { fontSize: fontSize.body, fontWeight: fontWeight.bold, color: colors.surface },
});
