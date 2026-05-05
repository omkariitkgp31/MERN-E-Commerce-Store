import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/productModel.js";
import Category from "./models/categoryModel.js";
import User from "./models/userModel.js";
import bcrypt from "bcryptjs";

dotenv.config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
};

const seedData = async () => {
  await connectDB();

  // Clear existing data
  await Product.deleteMany();
  await Category.deleteMany();
  await User.deleteMany();

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);
  const adminUser = await User.create({
    username: "admin",
    email: "admin@store.com",
    password: hashedPassword,
    isAdmin: true,
  });

  // Create categories
  const electronics = await Category.create({ name: "Electronics" });
  const clothing = await Category.create({ name: "Clothing" });
  const accessories = await Category.create({ name: "Accessories" });

  // Create sample products
  const products = [
    {
      name: "iPhone 15 Pro",
      description: "Latest iPhone with A17 Pro chip, titanium design, and USB-C.",
      price: 999,
      category: electronics._id,
      quantity: 50,
      brand: "Apple",
      countInStock: 50,
      rating: 4.8,
      numReviews: 120,
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",
    },
    {
      name: "Samsung Galaxy S24",
      description: "Android flagship with AI features and 200MP camera.",
      price: 799,
      category: electronics._id,
      quantity: 40,
      brand: "Samsung",
      countInStock: 40,
      rating: 4.6,
      numReviews: 95,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80",
    },
    {
      name: "Sony WH-1000XM5",
      description: "Industry-leading noise cancelling wireless headphones.",
      price: 349,
      category: electronics._id,
      quantity: 30,
      brand: "Sony",
      countInStock: 30,
      rating: 4.9,
      numReviews: 200,
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80",
    },
    {
      name: "Nike Air Max 270",
      description: "Comfortable sneakers with Max Air unit for all-day cushioning.",
      price: 150,
      category: clothing._id,
      quantity: 100,
      brand: "Nike",
      countInStock: 100,
      rating: 4.5,
      numReviews: 340,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    },
    {
      name: "Apple Watch Series 9",
      description: "Advanced health features with double tap gesture.",
      price: 399,
      category: accessories._id,
      quantity: 60,
      brand: "Apple",
      countInStock: 60,
      rating: 4.7,
      numReviews: 180,
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80",
    },
    {
      name: "MacBook Pro 14-inch",
      description: "Powerful laptop with M3 Pro chip and Liquid Retina XDR display.",
      price: 1999,
      category: electronics._id,
      quantity: 20,
      brand: "Apple",
      countInStock: 20,
      rating: 4.9,
      numReviews: 75,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
    },
  ];

  await Product.insertMany(products);

  console.log("✅ Data seeded successfully!");
  console.log("👤 Admin user: admin@store.com / password: admin123");
  process.exit(0);
};

seedData().catch((err) => {
  console.error(err);
  process.exit(1);
});
