-- A7 query exercises. Run one at a time.

-- 1. All categories and all products
SELECT * FROM public.category ORDER BY id;
SELECT * FROM public.products ORDER BY id;

-- 2. Products in one category
SELECT p.name, p.price FROM public.products p
WHERE p.category_id = (SELECT id FROM public.category WHERE name = 'Snacks');

-- 3. Case-insensitive partial name search
SELECT name, price FROM public.products WHERE name ILIKE '%bottle%';

-- 4. Products below Rs 100, and all products by ascending price
SELECT name, price FROM public.products WHERE price < 100 ORDER BY price;
SELECT name, price FROM public.products ORDER BY price ASC;

-- 5. Products joined to category names
SELECT p.name, c.name AS category, p.price
FROM public.products p
JOIN public.category c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- 6. Product count per category, including empty categories
SELECT c.name, count(p.id) AS products
FROM public.category c
LEFT JOIN public.products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- 7. Targeted image update, then verify only that row changed
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1532594722383-b75fb8381b55?w=600&h=600&fit=crop&q=80'
WHERE name = 'Gel Pens, Assorted Blue & Black';

SELECT id, name, image FROM public.products WHERE name = 'Gel Pens, Assorted Blue & Black';
