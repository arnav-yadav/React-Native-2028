-- CampusStore seed data. Safe to run again: existing rows are skipped.

-- Sports Corner stays empty on purpose, to show the "No products yet" state.
INSERT INTO public.category (name, image)
VALUES
  ('Stationery', 'https://images.unsplash.com/photo-1683920990654-613bc7026574?w=400&h=400&fit=crop&q=75'),
  ('Snacks', 'https://images.unsplash.com/photo-1623179007436-1d366e78ba68?w=400&h=400&fit=crop&q=75'),
  ('Study Gear', 'https://images.unsplash.com/photo-1779444480590-9bf6f021d5d4?w=400&h=400&fit=crop&q=75'),
  ('Bottles', 'https://images.unsplash.com/photo-1544003484-3cd181d17917?w=400&h=400&fit=crop&q=75'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1757417983938-2c2a931d41aa?w=400&h=400&fit=crop&q=75'),
  ('Sports Corner', 'https://images.unsplash.com/photo-1777304012133-f0adc5292813?w=400&h=400&fit=crop&q=75')
ON CONFLICT (name) DO NOTHING;

-- Batch insert of 15 products. Category IDs are looked up by name.
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT v.name, c.id, v.quantity, v.price, v.image
FROM (VALUES
  ('Stationery', 'Ruled A4 Notebook (200 pages)', 'Pack of 1', 85, 'https://images.unsplash.com/photo-1761322572550-967ea8c0bfd9?w=400&h=400&fit=crop&q=75'),
  ('Stationery', 'Gel Pens, Assorted Blue & Black', 'Pack of 5', 60, 'https://images.unsplash.com/photo-1532594722383-b75fb8381b55?w=400&h=400&fit=crop&q=75'),
  ('Stationery', 'Neon Highlighter Set', 'Pack of 4', 99, 'https://images.unsplash.com/photo-1784524314355-525c6783b55f?w=400&h=400&fit=crop&q=75'),
  ('Snacks', 'Dark Chocolate Nut Bars', '6 bars', 120, 'https://images.unsplash.com/photo-1679143121610-4154257edf92?w=400&h=400&fit=crop&q=75'),
  ('Snacks', 'Instant Masala Noodles', 'Pack of 4', 70, 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&h=400&fit=crop&q=75'),
  ('Snacks', 'Trail Mix Nuts & Raisins', '250 g', 149, 'https://images.unsplash.com/photo-1543158181-1274e5362710?w=400&h=400&fit=crop&q=75'),
  ('Study Gear', 'Foldable Laptop Stand', '1 piece', 599, 'https://images.unsplash.com/photo-1758640920659-0bb864175983?w=400&h=400&fit=crop&q=75'),
  ('Study Gear', 'Clip-on LED Desk Lamp', '1 piece', 349, 'https://images.unsplash.com/photo-1523380262778-076eb862d38f?w=400&h=400&fit=crop&q=75'),
  ('Study Gear', 'Pocket Calculator', '1 piece', 275, 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400&h=400&fit=crop&q=75'),
  ('Study Gear', 'Wireless Mouse', '1 piece', 449, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&q=75'),
  ('Bottles', 'Insulated Steel Bottle', '750 ml', 499, 'https://images.unsplash.com/photo-1664714628878-9d2aa898b9e3?w=400&h=400&fit=crop&q=75'),
  ('Bottles', 'Leak-proof Sipper Bottle', '1 litre', 199, 'https://images.unsplash.com/photo-1598638946557-bce0eceda3b7?w=400&h=400&fit=crop&q=75'),
  ('Bottles', 'Clear Water Bottle', '1 litre', 45, 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop&q=75'),
  ('Room Essentials', 'Woven Storage Basket', '1 piece', 279, 'https://images.unsplash.com/photo-1752051549245-c4f8da736d8d?w=400&h=400&fit=crop&q=75'),
  ('Room Essentials', 'Cotton Hostel Bedsheet', 'Single bed', 449, 'https://images.unsplash.com/photo-1770232274485-b35ee5092cbe?w=400&h=400&fit=crop&q=75')
) AS v(category, name, quantity, price, image)
JOIN public.category c ON c.name = v.category
WHERE NOT EXISTS (
  SELECT 1 FROM public.products p WHERE p.name = v.name AND p.category_id = c.id
);

-- One more product is added by hand in Table Editor (not by this script):
--   name:        Sticky Notes
--   category_id: the id of Stationery
--   quantity:    4 pads
--   price:       55
--   image:       https://images.unsplash.com/photo-1578450671530-5b6a7c9f32a8?w=400&h=400&fit=crop&q=75

SELECT c.name, count(p.id) AS products
FROM public.category c LEFT JOIN public.products p ON p.category_id = c.id
GROUP BY c.id, c.name ORDER BY c.id;
