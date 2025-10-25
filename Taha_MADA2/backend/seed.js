const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Sample products data
const products = [
  {
    name: "iPhone 15 Pro Max",
    description: "The latest iPhone with A17 Pro chip, titanium design, and advanced camera system. Experience the power of Apple's most advanced smartphone.",
    price: 1199,
    image_url: "https://images.unsplash.com/photo-1696446702520-3c73a2ff0d2f?w=500",
    category: "Electronics",
    stock: 50,
    rating: 4.8
  },
  {
    name: "MacBook Pro 16-inch",
    description: "Powerful laptop with M3 Pro chip, stunning Liquid Retina XDR display, and incredible battery life. Perfect for professionals.",
    price: 2499,
    image_url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    category: "Electronics",
    stock: 30,
    rating: 4.9
  },
  {
    name: "AirPods Pro (2nd Gen)",
    description: "Active noise cancellation, personalized spatial audio, and all-day battery life in a compact design.",
    price: 249,
    image_url: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500",
    category: "Electronics",
    stock: 100,
    rating: 4.7
  },
  {
    name: "Nike Air Max 270",
    description: "Comfortable and stylish running shoes with Max Air cushioning. Perfect for everyday wear and athletic activities.",
    price: 150,
    image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Shoes",
    stock: 75,
    rating: 4.6
  },
  {
    name: "Adidas Ultraboost",
    description: "Premium running shoes with responsive Boost cushioning and flexible knit upper for maximum comfort.",
    price: 180,
    image_url: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500",
    category: "Shoes",
    stock: 60,
    rating: 4.7
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones with exceptional sound quality and 30-hour battery life.",
    price: 399,
    image_url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500",
    category: "Electronics",
    stock: 45,
    rating: 4.9
  },
  {
    name: "Levi's 501 Original Jeans",
    description: "Classic straight fit jeans with authentic styling and timeless design. A wardrobe essential.",
    price: 70,
    image_url: "https://images.unsplash.com/photo-1542272454315-7f6fabf989a5?w=500",
    category: "Clothing",
    stock: 120,
    rating: 4.5
  },
  {
    name: "Champion Hoodie",
    description: "Comfortable cotton blend hoodie with classic logo. Perfect for casual wear and layering.",
    price: 45,
    image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    category: "Clothing",
    stock: 90,
    rating: 4.4
  },
  {
    name: "Samsung Galaxy Watch 6",
    description: "Advanced smartwatch with health tracking, fitness features, and seamless connectivity.",
    price: 349,
    image_url: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500",
    category: "Electronics",
    stock: 55,
    rating: 4.6
  },
  {
    name: "The North Face Backpack",
    description: "Durable and spacious backpack with multiple compartments. Perfect for outdoor adventures and daily commute.",
    price: 89,
    image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Accessories",
    stock: 70,
    rating: 4.7
  },
  {
    name: "Ray-Ban Aviator Sunglasses",
    description: "Classic aviator sunglasses with UV protection and timeless style. An iconic fashion statement.",
    price: 154,
    image_url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
    category: "Accessories",
    stock: 85,
    rating: 4.8
  },
  {
    name: "Canon EOS R6",
    description: "Full-frame mirrorless camera with 20MP sensor and advanced autofocus. Perfect for photography enthusiasts.",
    price: 2499,
    image_url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
    category: "Electronics",
    stock: 25,
    rating: 4.9
  },
  {
    name: "Instant Pot Duo",
    description: "7-in-1 multi-cooker that pressure cooks, slow cooks, sautés, and more. Makes cooking easy and fast.",
    price: 89,
    image_url: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500",
    category: "Home & Kitchen",
    stock: 65,
    rating: 4.7
  },
  {
    name: "Dyson V15 Detect",
    description: "Powerful cordless vacuum with laser detection and intelligent suction adjustment.",
    price: 649,
    image_url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500",
    category: "Home & Kitchen",
    stock: 40,
    rating: 4.8
  },
  {
    name: "Kindle Paperwhite",
    description: "Waterproof e-reader with 6.8-inch display and adjustable warm light. Read comfortably anywhere.",
    price: 139,
    image_url: "https://images.unsplash.com/photo-1592842049110-dbbccc2ccf08?w=500",
    category: "Electronics",
    stock: 80,
    rating: 4.6
  }
];

// Connect to MongoDB and seed products
const MONGODB_URI = 'mongodb://localhost:27017/ecommerce';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log('✅ Connected to MongoDB');
  
  // Clear existing products
  await Product.deleteMany({});
  console.log('🗑️  Cleared existing products');
  
  // Insert sample products
  await Product.insertMany(products);
  console.log('✅ Sample products added successfully');
  console.log(`📦 Total products: ${products.length}`);
  
  mongoose.connection.close();
  console.log('👋 Database connection closed');
})
.catch((err) => {
  console.error('❌ Error:', err);
  process.exit(1);
});

