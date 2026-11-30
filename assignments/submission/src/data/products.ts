export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=400&h=400&fit=crop&q=75`;

export const products: Product[] = [
  // 1 - Stationery
  { id: 'p1', categoryId: '1', name: 'Ruled A4 Notebook (200 pages)', price: 85, quantity: 'Pack of 1', image: photo('1761322572550-967ea8c0bfd9') },
  { id: 'p2', categoryId: '1', name: 'Gel Pens, Assorted Blue & Black', price: 60, quantity: 'Pack of 5', image: photo('1532594722383-b75fb8381b55') },
  { id: 'p3', categoryId: '1', name: 'Neon Highlighter Set', price: 99, quantity: 'Pack of 4', image: photo('1784524314355-525c6783b55f') },
  // 2 - Snacks
  { id: 'p4', categoryId: '2', name: 'Dark Chocolate Nut Bars', price: 120, quantity: '6 bars', image: photo('1679143121610-4154257edf92') },
  { id: 'p5', categoryId: '2', name: 'Instant Masala Noodles', price: 70, quantity: 'Pack of 4', image: photo('1612927601601-6638404737ce') },
  { id: 'p6', categoryId: '2', name: 'Trail Mix Nuts & Raisins', price: 149, quantity: '250 g', image: photo('1543158181-1274e5362710') },
  // 3 - Study Gear
  { id: 'p7', categoryId: '3', name: 'Foldable Laptop Stand', price: 599, quantity: '1 piece', image: photo('1758640920659-0bb864175983') },
  { id: 'p8', categoryId: '3', name: 'Clip-on LED Desk Lamp', price: 349, quantity: '1 piece', image: photo('1523380262778-076eb862d38f') },
  // 4 - Bottles
  { id: 'p9', categoryId: '4', name: 'Insulated Steel Bottle', price: 499, quantity: '750 ml', image: photo('1664714628878-9d2aa898b9e3') },
  { id: 'p10', categoryId: '4', name: 'Leak-proof Sipper Bottle', price: 199, quantity: '1 litre', image: photo('1598638946557-bce0eceda3b7') },
  // 5 - Room Essentials
  { id: 'p11', categoryId: '5', name: 'Woven Storage Basket', price: 279, quantity: '1 piece', image: photo('1752051549245-c4f8da736d8d') },
  { id: 'p12', categoryId: '5', name: 'Cotton Hostel Bedsheet', price: 449, quantity: 'Single bed', image: photo('1770232274485-b35ee5092cbe') },
];
