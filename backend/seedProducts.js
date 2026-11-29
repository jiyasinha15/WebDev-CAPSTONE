
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import "dotenv/config";

const products = [
  // ELECTRONICS
  {
    name: "Wireless Headphones",
    description: "Comfortable wireless headphones with clear sound and deep bass.",
    price: 1499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    stock: 20
  },
  {
    name: "Smart Watch",
    description: "Smart watch with fitness tracking and modern design.",
    price: 2299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    stock: 15
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable speaker with powerful sound.",
    price: 999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    stock: 25
  },
  {
    name: "Digital Camera",
    description: "Capture your favourite moments in high quality.",
    price: 8999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    stock: 8
  },
  {
    name: "Wireless Keyboard",
    description: "Sleek wireless keyboard for work and everyday use.",
    price: 1299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    stock: 18
  },

  // FASHION
  {
    name: "Classic White Sneakers",
    description: "Stylish everyday sneakers with a comfortable fit.",
    price: 1799,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    stock: 20
  },
  {
    name: "Casual Denim Jacket",
    description: "A timeless denim jacket for a casual look.",
    price: 1999,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    stock: 12
  },
  {
    name: "Classic Sunglasses",
    description: "Trendy sunglasses with a classic frame.",
    price: 799,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    stock: 30
  },
  {
    name: "Leather Handbag",
    description: "Elegant handbag for everyday use.",
    price: 2499,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    stock: 10
  },
  {
    name: "Casual Wrist Watch",
    description: "Minimal wrist watch with a stylish finish.",
    price: 1599,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
    stock: 14
  },

  // HOME
  {
    name: "Modern Table Lamp",
    description: "Beautiful lamp to brighten up your room.",
    price: 1199,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    stock: 16
  },
  {
    name: "Decorative Plant Pot",
    description: "Minimal decorative planter for your home.",
    price: 499,
    category: "Home",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    stock: 25
  },
  {
    name: "Comfort Cushion",
    description: "Soft cushion to make your sofa more comfortable.",
    price: 699,
    category: "Home",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    stock: 20
  },
  {
    name: "Wall Clock",
    description: "Elegant wall clock for modern interiors.",
    price: 899,
    category: "Home",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600",
    stock: 12
  },
  {
    name: "Ceramic Coffee Mug",
    description: "Simple ceramic mug for your favourite beverages.",
    price: 349,
    category: "Home",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
    stock: 40
  },

  // ACCESSORIES
  {
    name: "Travel Backpack",
    description: "Spacious backpack for college, work and travel.",
    price: 1399,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    stock: 18
  },
  {
    name: "Minimal Wallet",
    description: "Compact wallet with a clean and practical design.",
    price: 599,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    stock: 22
  },
  {
    name: "Water Bottle",
    description: "Reusable bottle for everyday hydration.",
    price: 399,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    stock: 35
  },
  {
    name: "Travel Watch Case",
    description: "Protective case to keep your watch safe while travelling.",
    price: 799,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600",
    stock: 10
  },
  {
    name: "Premium Backpack",
    description: "Everyday backpack with a spacious storage design.",
    price: 1899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600",
    stock: 15
  }
];

const seedProducts = async () => {
  try {
    await connectDB();

    const operations = products.map((product) => ({
      updateOne: {
        filter: { name: product.name },
        update: { $set: product },
        upsert: true
      }
    }));

    await Product.bulkWrite(operations);

    console.log("20 demo products added/updated successfully!");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedProducts();
