import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import ProductCard from '@/components/ProductCard';
import { categoryStyle, colors, fontSize, fontWeight, radius, spacing } from '@/constants/theme';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

// What was loaded, and for which route ID.
type Result = {
  id: string;
  category: Category | null;
  products: Product[];
  error: string;
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [result, setResult] = useState<Result | null>(null);

  // IDs are numbers in the database, so anything else cannot match a category.
  const validId = /^\d+$/.test(id);

  useEffect(() => {
    if (!supabase || !validId) return;
    const client = supabase;
    let active = true; // ignore a late response for an older ID

    async function load() {
      const [categoryResult, productResult] = await Promise.all([
        client.from('category').select('id, name, image').eq('id', id).maybeSingle(),
        client.from('products').select('id, category_id, name, image, quantity, price').eq('category_id', id).order('id'),
      ]);
      if (!active) return;

      const category = categoryResult.data;
      setResult({
        id,
        category: category ? { ...category, id: String(category.id) } : null,
        products: (productResult.data ?? []).map((row) => ({
          ...row,
          id: String(row.id),
          category_id: String(row.category_id),
          price: Number(row.price),
        })),
        error: categoryResult.error?.message ?? productResult.error?.message ?? '',
      });
    }

    load();
    return () => {
      active = false;
    };
  }, [id, validId]);

  const goHome = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const renderMessage = (emoji: string, title: string, text: string) => (
    <View style={styles.centered}>
      <Stack.Screen options={{ title: 'Category' }} />
      <Text style={styles.stateEmoji}>{emoji}</Text>
      <Text style={styles.stateTitle}>{title}</Text>
      <Text style={styles.stateText}>{text}</Text>
      <Pressable onPress={goHome} style={styles.cta} accessibilityRole="button">
        <Text style={styles.ctaText}>Back to Home</Text>
      </Pressable>
    </View>
  );

  const notFound = () =>
    renderMessage('🧭', 'Category not found', `We could not find a category with the ID “${id}”.`);

  if (!supabase) return renderMessage('⚙️', 'Not configured', 'Supabase is not configured. Check your .env file.');
  if (!validId) return notFound();

  // A result for another ID is stale, so it counts as still loading.
  if (result?.id !== id) {
    return (
      <View style={styles.centered}>
        <Stack.Screen options={{ title: 'Category' }} />
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (result.error) return renderMessage('📡', 'Could not load products', result.error);

  const { category, products } = result;
  if (!category) return notFound();

  // An odd count gets one invisible cell (null) so the last card keeps half width.
  const gridData = products.length % 2 === 1 ? [...products, null] : products;

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be addable to your cart soon.`);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={gridData}
        keyExtractor={(item) => item?.id ?? 'spacer'}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            {item && <ProductCard product={item} onAdd={handleAdd} />}
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={[styles.headerBadge, { backgroundColor: categoryStyle(category.name).tint }]}>
              <Text style={styles.headerEmoji}>{categoryStyle(category.name).emoji}</Text>
            </View>
            <View>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.count}>
                {products.length} {products.length === 1 ? 'item' : 'items'} available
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
