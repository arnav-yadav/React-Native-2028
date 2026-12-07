import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import CategoryCard from '@/components/CategoryCard';
import { colors, fontSize, fontWeight, radius, spacing } from '@/constants/theme';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

// Never leave search "blank": suggest what students look for most.
const popularSearches = ['Notebooks', 'Noodles', 'Bottles', 'Desk lamp'];

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(supabase !== null);
  const [error, setError] = useState(supabase ? '' : 'Supabase is not configured. Check your .env file.');

  useEffect(() => {
    if (!supabase) return;
    let active = true; // ignore a response that arrives after the screen is gone

    supabase
      .from('category')
      .select('id, name, image')
      .order('id')
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setError(`Could not load categories: ${error.message}`);
        else setCategories(data.map((row) => ({ ...row, id: String(row.id) })));
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.tagline}>READY FOR YOUR NEXT CLASS</Text>
            <Text style={styles.appName}>CampusStore</Text>
            <View style={styles.locationRow}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                North Campus, Block C Student Hub ▾
              </Text>
            </View>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🎒</Text>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            accessibilityLabel="Search campus items"
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              hitSlop={12}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
        )}
      </View>

      {/* CONTENT */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
          keyboardShouldPersistTaps="handled"
        >
          {popularSearches.map((term) => (
            <Pressable
              key={term}
              onPress={() => setSearchQuery(term)}
              style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}
              accessibilityRole="button"
              accessibilityLabel={`Search for ${term}`}
            >
              <Text style={styles.chipText}>{term}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.banner}>
          <View style={styles.bannerText}>
            <Text style={styles.bannerLabel}>BACK-TO-CLASS</Text>
            <Text style={styles.bannerTitle}>Everything for campus life</Text>
            <Text style={styles.bannerSub}>Pick up at the Student Hub</Text>
          </View>
          <Text style={styles.bannerEmoji}>🎓</Text>
        </View>

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Stationery, snacks, study gear, bottles and room essentials, all in one place.
        </Text>

        {loading && <ActivityIndicator size="large" color={colors.primary} />}
        {error !== '' && <Text style={styles.status}>{error}</Text>}
        {!loading && error === '' && categories.length === 0 && (
          <Text style={styles.status}>No categories available yet.</Text>
        )}

        <View style={styles.grid}>
          {categories.map((category) => (
            <View key={category.id} style={styles.gridItem}>
              <CategoryCard category={category} onPress={handleCategoryPress} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },

  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.lg },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandBlock: { flex: 1 },
  tagline: { fontSize: fontSize.caption, fontWeight: fontWeight.bold, letterSpacing: 0.5, color: colors.accent },
  appName: { fontSize: fontSize.display, fontWeight: fontWeight.bold, color: colors.surface, marginTop: spacing.xs },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  locationIcon: { fontSize: fontSize.caption, marginRight: spacing.xs },
  locationText: { flex: 1, fontSize: fontSize.body, color: colors.onPrimaryMuted },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.md,
  },
  badgeText: { fontSize: 24 },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    height: 48,
    marginTop: spacing.lg,
  },
  searchIcon: { fontSize: fontSize.title, marginRight: spacing.md },
  searchInput: { flex: 1, fontSize: fontSize.body, color: colors.text, paddingVertical: 0 },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  clearText: { fontSize: fontSize.caption, fontWeight: fontWeight.bold, color: colors.textSecondary },
  searchPreview: {
    fontSize: fontSize.body,
    fontWeight: fontWeight.bold,
    color: colors.accent,
    marginTop: spacing.md,
  },

  scroll: {
    flex: 1,
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
  },
  scrollContent: { paddingTop: spacing.lg, paddingBottom: spacing.xxl },

  chipRow: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  chipPressed: { backgroundColor: colors.primarySoft },
  chipText: { fontSize: fontSize.body, color: colors.text },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.promo,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  bannerText: { flex: 1 },
  bannerLabel: { fontSize: fontSize.caption, fontWeight: fontWeight.bold, letterSpacing: 1, color: colors.promoText },
  bannerTitle: { fontSize: fontSize.title, fontWeight: fontWeight.bold, color: colors.text, marginTop: spacing.xs },
  bannerSub: { fontSize: fontSize.body, color: colors.textSecondary, marginTop: spacing.xs },
  bannerEmoji: { fontSize: 48, marginLeft: spacing.sm },

  sectionTitle: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.bold,
    color: colors.text,
    paddingHorizontal: spacing.lg,
  },
  sectionIntro: {
    fontSize: fontSize.body,
    lineHeight: 20,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  status: { fontSize: fontSize.body, color: colors.textSecondary, textAlign: 'center', paddingHorizontal: spacing.xl },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.sm },
  gridItem: { width: '33.3333%', paddingHorizontal: spacing.sm, paddingBottom: spacing.lg },
});
