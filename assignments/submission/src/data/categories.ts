export type Category = {
  id: string;
  name: string;
  image: string;
};

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=400&h=400&fit=crop&q=75`;

export const categories: Category[] = [
  { id: '1', name: 'Stationery', image: photo('1683920990654-613bc7026574') },
  { id: '2', name: 'Snacks', image: photo('1623179007436-1d366e78ba68') },
  { id: '3', name: 'Study Gear', image: photo('1779444480590-9bf6f021d5d4') },
  { id: '4', name: 'Bottles', image: photo('1544003484-3cd181d17917') },
  { id: '5', name: 'Room Essentials', image: photo('1757417983938-2c2a931d41aa') },
  // Valid category with no products: used to demo the A5 empty state.
  { id: '6', name: 'Sports Corner', image: photo('1777304012133-f0adc5292813') },
];

// Emoji drawn on top of each tile (products reuse their category's emoji).
export const categoryEmoji: Record<string, string> = {
  '1': '✏️',
  '2': '🍿',
  '3': '💡',
  '4': '🥤',
  '5': '🛏️',
  '6': '⚽',
};

// Soft pastel per category: tile placeholder while photos load, and header badge colour.
export const categoryTint: Record<string, string> = {
  '1': '#DBEAFE',
  '2': '#FEF3C7',
  '3': '#D1FAE5',
  '4': '#EDE9FE',
  '5': '#FCE7F3',
  '6': '#E2E8F0',
};
