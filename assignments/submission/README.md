# CampusStore (campusstore-mobile)

A campus-essentials browsing app built with Expo, Expo Router and TypeScript. Browse stationery, snacks, study gear, bottles and room essentials. The catalogue is read live from Supabase. It is a browsing interface only: no cart, checkout or login.

## Setup

1. Create a Supabase project with the Data API enabled.
2. In the SQL Editor run `database/schema.sql`, `database/seed.sql`, then `database/permissions.sql`.
3. Copy `.env.example` to `.env` and fill in the project URL and the **publishable** key.
4. Run:

```bash
npm install
npx expo start -c
```

## What each milestone added

| # | Milestone | Summary |
|---|-----------|---------|
| A1 | Static home shell | Header (name, tagline, campus location in a `flexDirection: 'row'`), search `TextInput`, `ScrollView` with "Shop by Category" title and intro, `SafeAreaView`, `StyleSheet.create`. |
| A2 | Interactive home | Controlled search (`useState`, `value`/`onChangeText`), clear button for non-empty input, "Searching for: ..." preview (no filtering), typed `categories.ts`, reusable `CategoryCard` with `onPress` callback, 3-column `flexWrap` grid via `map`. |
| A3 | Navigation | Root `Stack` + native tabs (Home / Explore), single dynamic `category/[id].tsx`, `router.push` with `id`, `categories.find`, `category?.name`-style title, "Category not found" for invalid ids. |
| A4 | Products | Typed `Product` data (12 products, `categoryId` links to `Category.id`), reusable `ProductCard` with typed `onAdd`, `products.filter` per category, product-specific "Cart coming soon" alert. |
| A5 | FlatList catalog | `FlatList` with `keyExtractor`, `numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent` (title + count), `ListEmptyComponent` for a valid empty category, distinct invalid-id view. |
| A6 | Database schema | `category` and `products` tables, identity keys, foreign key, constraints, RLS ([schema.sql](database/schema.sql), [constraint-tests.sql](database/constraint-tests.sql)). |
| A7 | Seed and SQL | 6 categories, 15 products by batch insert plus 1 by Table Editor ([seed.sql](database/seed.sql), [queries.sql](database/queries.sql)). |
| A8 | Secure Data API | SELECT-only grants and read policies ([permissions.sql](database/permissions.sql)), [Postman collection](database/campusstore.postman_collection.json). |
| A9 | Live categories | Supabase client, `.env`, categories fetched in `useEffect` with loading, error and empty states. |
| A10 | Live products | Server-filtered products with `Promise.all`, not-found and empty states, odd-count grid fix, local data files removed. |


## Architecture

```text
Expo app → supabase-js → HTTPS Data API → PostgreSQL (grants + RLS)
```

```text
category (1) ──< (many) products
id                       category_id → category.id
name (unique)            name, quantity, image
image                    price (numeric, >= 0)
                         stock, is_available
```

A category with products cannot be deleted (`ON DELETE RESTRICT`).

## Security model

- **Table exposure** decides whether the Data API can see a table at all.
- **Grants** decide which operations a role can do: `anon` and `authenticated` have `SELECT` only.
- **RLS policies** decide which rows are returned: all categories, and products where `is_available` is true.

The publishable key is safe inside the app because it only has these permissions. The database password and secret/service-role keys are never used by the app, and `.env` is not committed.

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
database/                schema, seed, queries, permissions, Postman collection
utils/
  supabase.ts            Supabase client
src/
  app/
    _layout.tsx          Root Stack
    (tabs)/
      _layout.tsx        Native tabs
      _layout.web.tsx    Tab bar for web
      index.tsx          Home (live categories)
      explore.tsx        Explore
    category/
      [id].tsx           Category screen (live products, FlatList)
  components/
    CategoryCard.tsx
    ProductCard.tsx
  constants/
    theme.ts             Design tokens
  types/
    category.ts
    product.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  category_id: string; // refers to Category.id
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

Database IDs are numbers and are converted to strings for navigation.

## Test scenarios

1. Home shows a spinner, then the categories from the database.
2. Search preview and ✕ clear button work.
3. Each category shows only its own products, two per row. An odd count keeps the last card at half width.
4. **ADD** shows an alert naming that product.
5. **Sports Corner** (no products) shows "No products yet".
6. `/category/999` shows "Category not found".
7. Without `.env`, or when a request fails, an error message is shown instead of a crash.
8. Changing a product in Supabase and reopening its category shows the new value.
9. A guest `PATCH` from Postman is denied and the price stays the same.

Product counts after seeding and the one manual insert: Stationery 4, Snacks 3, Study Gear 4, Bottles 3, Room Essentials 2, Sports Corner 0.

Known limitation: images are external Unsplash links. If one fails to load, an emoji tile is shown.

## Demo

[Watch the demo video](demo/demo.mp4): live categories, search, tabs, product grid, ADD alert, empty category, and a price changed in Supabase showing in the app.

## Screenshots

### A6: Database schema

**Category table**

<img src="screenshots/a6-1.png" alt="Category table" width="700">

**Products table**

<img src="screenshots/a6-3.png" alt="Products table" width="700">

**Negative price rejected**

<img src="screenshots/a6-2.png" alt="Negative price rejected" width="700">

### A7: Seed and SQL

**Products after the manual insert**

<img src="screenshots/a7-1.png" alt="Products after the manual insert" width="700">

**JOIN with category names**

<img src="screenshots/a7-2.png" alt="JOIN with category names" width="700">

**Targeted image update**

<img src="screenshots/a7-3.png" alt="Targeted image update" width="700">

### A8: Data API

**Privileges: both client roles can read but not insert, update or delete**

<img src="screenshots/a8-1.png" alt="Privileges: both client roles can read but not insert, update or delete" width="700">

**Postman run: reads return 200, guest PATCH returns 401**

<img src="screenshots/a8-2.png" alt="Postman run: reads return 200, guest PATCH returns 401" width="700">

**Guest PATCH response: permission denied**

<img src="screenshots/a8-3.png" alt="Guest PATCH response: permission denied" width="500">

**Product 1 (Cotton Hostel Bedsheet) set to unavailable: the public list starts at id 2**

<img src="screenshots/a8-4.png" alt="Product 1 (Cotton Hostel Bedsheet) set to unavailable: the public list starts at id 2" width="500">

### A9: Live categories

**Home loaded from Supabase**

<img src="screenshots/a9-1.png" alt="Home loaded from Supabase" width="280">

**Category renamed in the database**

<img src="screenshots/a9-2.png" alt="Category renamed in the database" width="280">

### A10: Live products

**Odd-count grid**

<img src="screenshots/a10-1.png" alt="Odd-count grid" width="280">

**Empty category**

<img src="screenshots/a10-2.png" alt="Empty category" width="280">
