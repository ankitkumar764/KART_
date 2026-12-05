// .env padho (ye script server.js se nahi chalti, isliye yahan alag se load karna padta hai)
import 'dotenv/config';

import mongoose from 'mongoose';
import Product from './models/product.js';
import { connectDB } from './config/db.js';

// Fake products ki list
const products = [
  { title: 'Wireless Earbuds', description: 'Bluetooth 5.3 earbuds with 24 hour battery life.', price: 1999, category: 'Electronics', image: 'https://placehold.co/400x400?text=Earbuds', stock: 25 },
  { title: 'Smart Watch', description: 'Fitness tracker with heart rate and sleep monitor.', price: 2999, category: 'Electronics', image: 'https://placehold.co/400x400?text=Smart+Watch', stock: 15 },
  { title: 'Bluetooth Speaker', description: 'Portable waterproof speaker with deep bass.', price: 1499, category: 'Electronics', image: 'https://placehold.co/400x400?text=Speaker', stock: 30 },
  { title: 'Power Bank 20000mAh', description: 'Fast charging power bank with dual USB ports.', price: 1299, category: 'Electronics', image: 'https://placehold.co/400x400?text=Power+Bank', stock: 40 },
  { title: 'JavaScript: The Good Parts', description: 'Classic book to understand core JavaScript concepts.', price: 499, category: 'Books', image: 'https://placehold.co/400x400?text=JS+Book', stock: 50 },
  { title: 'Clean Code', description: 'A handbook of writing readable and maintainable code.', price: 699, category: 'Books', image: 'https://placehold.co/400x400?text=Clean+Code', stock: 20 },
  { title: 'Atomic Habits', description: 'Build good habits and break bad ones.', price: 399, category: 'Books', image: 'https://placehold.co/400x400?text=Atomic+Habits', stock: 60 },
  { title: 'Cotton T-Shirt', description: 'Comfortable round neck cotton t-shirt.', price: 399, category: 'Clothes', image: 'https://placehold.co/400x400?text=T-Shirt', stock: 100 },
  { title: 'Denim Jacket', description: 'Classic blue denim jacket, regular fit.', price: 1799, category: 'Clothes', image: 'https://placehold.co/400x400?text=Denim+Jacket', stock: 12 },
  { title: 'Running Shoes', description: 'Lightweight shoes with cushioned sole.', price: 2499, category: 'Clothes', image: 'https://placehold.co/400x400?text=Shoes', stock: 18 },
  { title: 'Steel Water Bottle', description: 'Insulated bottle, keeps drinks cold for 24 hours.', price: 599, category: 'Home', image: 'https://placehold.co/400x400?text=Bottle', stock: 45 },
  { title: 'Desk Lamp', description: 'LED desk lamp with 3 brightness levels.', price: 899, category: 'Home', image: 'https://placehold.co/400x400?text=Desk+Lamp', stock: 0 },
];

const seedData = async () => {
  try {
    // 1. DB se connect karo
    await connectDB();

    // 2. Purane saare products hata do (taaki seed baar baar chalane pe duplicate na bane)
    await Product.deleteMany();

    // 3. Naye products ek saath daal do
    await Product.insertMany(products);

    console.log(`${products.length} products seeded`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
  } finally {
    // 4. Connection band karo aur script khatam
    await mongoose.connection.close();
    process.exit();
  }
};

seedData();