import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cardShadow, colors, fontSize, fontWeight, radius, spacing } from '@/constants/theme';

const tips = [
  { emoji: '📚', title: 'Study smart', text: 'Lamps, laptop stands and stationery for long library nights.' },
  { emoji: '🍿', title: 'Snack breaks', text: 'Energy bars, noodles and trail mix for between classes.' },
  { emoji: '🛏️', title: 'Settle in', text: 'Bedsheets and baskets to make your hostel room feel like home.' },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>
          CampusStore is a browsing app for campus essentials. Pick a category on Home to see what is in stock.
        </Text>

        {tips.map((tip) => (
          <View key={tip.title} style={styles.card}>
            <Text style={styles.cardEmoji}>{tip.emoji}</Text>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{tip.title}</Text>
              <Text style={styles.cardText}>{tip.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: fontSize.display, fontWeight: fontWeight.bold, color: colors.text },
  subtitle: {
    fontSize: fontSize.body,
    lineHeight: 20,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    boxShadow: cardShadow,
  },
  cardEmoji: { fontSize: 32, marginRight: spacing.lg },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: fontSize.title, fontWeight: fontWeight.bold, color: colors.text },
  cardText: { fontSize: fontSize.body, lineHeight: 20, color: colors.textSecondary, marginTop: spacing.xs },
});
