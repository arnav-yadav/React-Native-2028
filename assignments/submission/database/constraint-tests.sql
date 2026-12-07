-- Run AFTER seed.sql, ONE statement at a time. All three must FAIL.

-- 1. Negative price (check constraint)
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT 'Bad price', id, '1', -5, 'https://example.com/x.png' FROM public.category LIMIT 1;

-- 2. Category that does not exist (foreign key)
INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Orphan', 999999, '1', 10, 'https://example.com/x.png');

-- 3. Deleting a category that still has products (ON DELETE RESTRICT)
DELETE FROM public.category WHERE name = 'Stationery';
