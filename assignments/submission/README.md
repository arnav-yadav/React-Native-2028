# CampusStore (campusstore-mobile)

A campus-essentials browsing app built with Expo, Expo Router and TypeScript. Browse stationery, snacks, study gear, bottles and room essentials. It is a browsing interface only: no cart, checkout or storage.

## Run

```bash
npm install
npx expo start
```

## What each milestone added

| # | Milestone | Summary |
|---|-----------|---------|
| A1 | Static home shell | Header (name, tagline, campus location in a `flexDirection: 'row'`), search `TextInput`, `ScrollView` with "Shop by Category" title and intro, `SafeAreaView`, `StyleSheet.create`. |
| A2 | Interactive home | Controlled search (`useState`, `value`/`onChangeText`), clear button for non-empty input, "Searching for: ..." preview (no filtering), typed `categories.ts`, reusable `CategoryCard` with `onPress` callback, 3-column `flexWrap` grid via `map`. |
| A3 | Navigation | Root `Stack` + native tabs (Home / Explore), single dynamic `category/[id].tsx`, `router.push` with `id`, `categories.find`, `category?.name`-style title, "Category not found" for invalid ids. |
| A4 | Products | Typed `Product` data (12 products, `categoryId` links to `Category.id`), reusable `ProductCard` with typed `onAdd`, `products.filter` per category, product-specific "Cart coming soon" alert. |
| A5 | FlatList catalog | `FlatList` with `keyExtractor`, `numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent` (title + count), `ListEmptyComponent` for a valid empty category, distinct invalid-id view. |

## Navigation flow

```text
Root Stack
├── (tabs)            ← native tabs, header hidden
│   ├── Home          ← search + category grid
│   └── Explore
└── category/[id]     ← pushed on top of tabs; Back returns to Home
```

## Folder tree

```text
src/
  app/
    _layout.tsx          Root Stack
    (tabs)/
      _layout.tsx        Native tabs
      index.tsx          Home
      explore.tsx        Explore
    category/
      [id].tsx           Dynamic category screen (FlatList)
  components/
    CategoryCard.tsx
    ProductCard.tsx
  constants/
    theme.ts             Design tokens (colours, 8-pt spacing, type scale)
  data/
    categories.ts
    products.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string; // refers to Category.id
  name: string;
  price: number;      // numeric; ₹ is added in the UI
  quantity: string;   // pack size, e.g. "Pack of 5"
  image: string;
};
```

## Test scenarios

1. Home opens with header, search and category grid; scrolls on a small phone.
2. Type in search: "Searching for: ..." appears for non-blank text; ✕ appears only when the input is non-empty and clears it.
3. Tap each of Stationery, Snacks, Study Gear, Bottles, Room Essentials: the title and products match that category only (2 cards per row).
4. Tap **ADD** on any product: alert names that exact product ("Cart coming soon"). No cart state.
5. **Sports Corner** (valid id `6`, zero products): shows the "No products yet" empty state.
6. Open `/category/999`: shows "Category not found" (different from scenario 5). Back returns to Home.
7. Tabs (Home / Explore) work; category detail opens above the tabs in the root Stack.
8. Photos come from Unsplash (free licence). If one fails to load, the tile falls back to the category emoji.

## Screenshots

Add `home.png` and `category.png` here after running the app.
