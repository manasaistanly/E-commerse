import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

// Load environment variables
dotenv.config();

// Sample products data
const productsData = [
    {
        name: "The MVP Crew",
        price: 59.00,
        category: "Tops",
        image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=1000&auto=format&fit=crop",
        description: "Heavyweight french terry cotton. Boxy fit. Engineered for the modern creator.",
        stock: true
    },
    {
        name: "Stanly Moves Hat",
        price: 28.00,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop",
        description: "Structured 6-panel cap with 3D embroidery. One size fits most.",
        stock: true
    },
    {
        name: "Power Duffel",
        price: 49.00,
        category: "Bags",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop",
        description: "Water-resistant coating. Dedicated shoe compartment. Built for the hustle.",
        stock: true
    },
    {
        name: "Sprint Quarter Zip",
        price: 89.00,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop",
        description: "Performance blend fabric. Reflective details for night runs.",
        stock: true
    },
    {
        name: "Front Runner Tee",
        price: 34.00,
        category: "Tops",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
        description: "Breathable mesh panels. Anti-odor technology.",
        stock: false
    },
    {
        name: "Launch Pads (2 Pairs)",
        price: 14.00,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=1000&auto=format&fit=crop",
        description: "Cushioned sole. Arch support band. Stay grounded.",
        stock: true
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        console.log('🗑️  Clearing existing data...');
        await Product.deleteMany({});
        await Order.deleteMany({});

        console.log('📦 Creating products...');
        const products = await Product.insertMany(productsData);
        console.log(`✅ ${products.length} products created`);

        console.log('\n✨ Database seeded successfully!');
        console.log('\n💡 Please register a new account to access the application.');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error);
        process.exit(1);
    }
};

seedDatabase();
