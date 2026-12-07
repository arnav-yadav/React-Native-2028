// Single source of design values (8-point spacing grid, 4 font sizes, 2 weights).

export const colors = {
  primary: '#0A5C45',
  primarySoft: '#ECF5F1', // ~5% primary, for secondary buttons / chips
  accent: '#D4F46B',
  onPrimaryMuted: '#CDE7DD',
  bg: '#F6F7F9',
  surface: '#FFFFFF',
  text: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  promo: '#FEF3C7',
  promoText: '#B45309',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 8, md: 12, lg: 16, xl: 24 };

export const fontSize = { caption: 12, body: 14, title: 18, display: 28 };

export const fontWeight = { regular: '400', bold: '700' } as const;

// Soft shadow tinted with the brand colour (never pure black/grey).
export const cardShadow = '0 4px 16px rgba(10, 92, 69, 0.08)';

// Emoji and pastel per category, looked up by name because database IDs are generated.
// A category added later in the database gets the default.
const categoryStyles: Record<string, { emoji: string; tint: string }> = {
  Stationery: { emoji: '✏️', tint: '#DBEAFE' },
  Snacks: { emoji: '🍿', tint: '#FEF3C7' },
  'Study Gear': { emoji: '💡', tint: '#D1FAE5' },
  Bottles: { emoji: '🥤', tint: '#EDE9FE' },
  'Room Essentials': { emoji: '🛏️', tint: '#FCE7F3' },
  'Sports Corner': { emoji: '⚽', tint: '#E2E8F0' },
};

export const categoryStyle = (name: string) => categoryStyles[name] ?? { emoji: '🛍️', tint: colors.border };
