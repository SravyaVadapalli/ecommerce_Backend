const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const User = require('../models/User');

dotenv.config();

const products = [
  {
    name: "iPhone 15 Pro Max",
    description: "The latest iPhone with A17 Pro chip, titanium design, and advanced camera system.",
    price: 1199,
    compareAtPrice: 1299,
    category: "Electronics",
    brand: "Apple",
    sku: "IP15PM-001",
    stock: 50,
    images: [
      { url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569", isPrimary: true }
    ],
    tags: ["iphone", "apple", "smartphone", "premium"],
    isFeatured: true
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android smartphone with AI features and S Pen.",
    price: 1199,
    compareAtPrice: 1299,
    category: "Electronics",
    brand: "Samsung",
    sku: "SGS24-001",
    stock: 45,
    images: [
      { url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf", isPrimary: true }
    ],
    tags: ["samsung", "android", "smartphone"],
    isFeatured: true
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones with exceptional sound quality.",
    price: 399,
    compareAtPrice: 449,
    category: "Electronics",
    brand: "Sony",
    sku: "SONY-WH1000-001",
    stock: 100,
    images: [
      { url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb", isPrimary: true }
    ],
    tags: ["headphones", "sony", "audio", "wireless"],
    isFeatured: true
  },
  {
    name: "MacBook Pro 16-inch",
    description: "Powerful laptop with M3 Pro chip for professionals.",
    price: 2499,
    category: "Electronics",
    brand: "Apple",
    sku: "MBP16-001",
    stock: 30,
    images: [
      { url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8", isPrimary: true }
    ],
    tags: ["macbook", "apple", "laptop", "professional"]
  },
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with air cushioning technology.",
    price: 150,
    compareAtPrice: 180,
    category: "Clothing",
    brand: "Nike",
    sku: "NIKE-270-001",
    stock: 200,
    images: [
      { url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", isPrimary: true }
    ],
    tags: ["shoes", "nike", "sports", "running"],
    isFeatured: true
  },
  {
    name: "The Midnight Library",
    description: "A novel about regrets and the choices that define our lives.",
    price: 24.99,
    category: "Books",
    brand: "Penguin",
    sku: "BOOK-ML-001",
    stock: 150,
    images: [
      { url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c", isPrimary: true }
    ],
    tags: ["book", "fiction", "bestseller"]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to database');
    
    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    console.log('Cleared existing data');
    
    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Inserted ${createdProducts.length} products`);
    
    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
      emailVerified: true
    });
    console.log('✅ Created admin user: admin@example.com / admin123');
    
    // Create test user
    const testUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'test123',
      role: 'user',
      emailVerified: true
    });
    console.log('✅ Created test user: test@example.com / test123');
    
    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('Admin - Email: admin@example.com, Password: admin123');
    console.log('User  - Email: test@example.com, Password: test123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();