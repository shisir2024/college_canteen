require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const MenuItem = require('./models/MenuItem');
const User = require('./models/User');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const menuItems = [
  // Breakfast
  { name: 'Idli Sambar', price: 30, category: 'Breakfast', availability: true, description: 'Soft steamed rice cakes with sambar', rating: 4.5, reviews: 120, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&auto=format&fit=crop' },
  { name: 'Masala Dosa', price: 50, category: 'Breakfast', availability: true, description: 'Crispy dosa with potato filling', rating: 4.7, reviews: 200, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&auto=format&fit=crop' },
  { name: 'Poha', price: 25, category: 'Breakfast', availability: true, description: 'Flattened rice with spices', rating: 4.2, reviews: 85, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&auto=format&fit=crop' },
  { name: 'Upma', price: 30, category: 'Breakfast', availability: true, description: 'Semolina with vegetables', rating: 4.0, reviews: 65, image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&auto=format&fit=crop' },
  { name: 'Vada Sambar', price: 35, category: 'Breakfast', availability: true, description: 'Crispy lentil fritters with sambar', rating: 4.4, reviews: 95, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop' },
  { name: 'Aloo Paratha', price: 40, category: 'Breakfast', availability: true, description: 'Stuffed potato flatbread', rating: 4.6, reviews: 110, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&auto=format&fit=crop' },

  // Main Course
  { name: 'Veg Thali', price: 80, category: 'Main Course', availability: true, description: 'Complete meal with rice, roti, dal, sabzi', rating: 4.8, reviews: 250, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&auto=format&fit=crop' },
  { name: 'Paneer Butter Masala', price: 90, category: 'Main Course', availability: true, description: 'Cottage cheese in creamy tomato gravy', rating: 4.7, reviews: 180, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&auto=format&fit=crop' },
  { name: 'Dal Tadka', price: 60, category: 'Main Course', availability: true, description: 'Yellow lentils with tempering', rating: 4.5, reviews: 140, image: 'https://img.freepik.com/free-photo/indian-dhal-spicy-curry-bowl-spices-herbs-rustic-black-wooden-table_2829-18712.jpg' },
  { name: 'Chole Bhature', price: 70, category: 'Main Course', availability: true, description: 'Spicy chickpeas with fried bread', rating: 4.6, reviews: 160, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&auto=format&fit=crop' },
  { name: 'Rajma Rice', price: 65, category: 'Main Course', availability: true, description: 'Kidney beans curry with rice', rating: 4.4, reviews: 130, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&auto=format&fit=crop' },
  { name: 'Veg Biryani', price: 85, category: 'Main Course', availability: true, description: 'Aromatic rice with mixed vegetables', rating: 4.7, reviews: 190, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop' },
  { name: 'Palak Paneer', price: 85, category: 'Main Course', availability: true, description: 'Cottage cheese in spinach gravy', rating: 4.5, reviews: 145, image: 'https://images.unsplash.com/photo-1590166426065-68cb6c74e6d6?w=400&auto=format&fit=crop' },

  // Snacks
  { name: 'Samosa', price: 15, category: 'Snacks', availability: true, description: 'Crispy pastry with potato filling', rating: 4.6, reviews: 300, image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&auto=format&fit=crop' },
  { name: 'Veg Momo', price: 35, category: 'Snacks', availability: true, description: 'Steamed dumplings with vegetables', rating: 4.3, reviews: 175, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&auto=format&fit=crop' },
  { name: 'Pani Puri', price: 50, category: 'Snacks', availability: true, description: 'Crispy puris with spicy water', rating: 4.7, reviews: 220, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&auto=format&fit=crop' },
  { name: 'Vada Pav', price: 20, category: 'Snacks', availability: true, description: 'Potato fritter in bread bun', rating: 4.5, reviews: 280, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&auto=format&fit=crop' },
  { name: 'Pakora', price: 30, category: 'Snacks', availability: true, description: 'Mixed vegetable fritters', rating: 4.2, reviews: 150, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop' },
  { name: 'Spring Roll', price: 40, category: 'Snacks', availability: true, description: 'Crispy rolls with vegetable filling', rating: 4.4, reviews: 125, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&auto=format&fit=crop' },
  { name: 'Bread Pakora', price: 25, category: 'Snacks', availability: true, description: 'Bread slices dipped in gram flour', rating: 4.3, reviews: 100, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop' },

  // Rice & Noodles
  { name: 'Veg Fried Rice', price: 70, category: 'Rice & Noodles', availability: true, description: 'Stir-fried rice with vegetables', rating: 4.5, reviews: 200, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&auto=format&fit=crop' },
  { name: 'Hakka Noodles', price: 70, category: 'Rice & Noodles', availability: true, description: 'Indo-Chinese style noodles', rating: 4.6, reviews: 210, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&auto=format&fit=crop' },
  { name: 'Schezwan Rice', price: 75, category: 'Rice & Noodles', availability: true, description: 'Spicy rice with schezwan sauce', rating: 4.4, reviews: 165, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&auto=format&fit=crop' },
  { name: 'Veg Pulao', price: 60, category: 'Rice & Noodles', availability: true, description: 'Fragrant rice with mixed vegetables', rating: 4.3, reviews: 140, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&auto=format&fit=crop' },

  // Beverages
  { name: 'Masala Chai', price: 15, category: 'Beverages', availability: true, description: 'Indian spiced tea', rating: 4.7, reviews: 350, image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&auto=format&fit=crop' },
  { name: 'Coffee', price: 20, category: 'Beverages', availability: true, description: 'Hot filter coffee', rating: 4.5, reviews: 280, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&auto=format&fit=crop' },
  { name: 'Cold Coffee', price: 40, category: 'Beverages', availability: true, description: 'Chilled coffee with ice cream', rating: 4.6, reviews: 240, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&auto=format&fit=crop' },
  { name: 'Lassi', price: 30, category: 'Beverages', availability: true, description: 'Sweet yogurt drink', rating: 4.4, reviews: 190, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&auto=format&fit=crop' },
  { name: 'Lemon Soda', price: 25, category: 'Beverages', availability: true, description: 'Refreshing lemon fizzy drink', rating: 4.2, reviews: 160, image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=400&auto=format&fit=crop' },
  { name: 'Buttermilk', price: 20, category: 'Beverages', availability: true, description: 'Spiced yogurt drink', rating: 4.3, reviews: 145, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&auto=format&fit=crop' },

  // Desserts
  { name: 'Gulab Jamun', price: 30, category: 'Desserts', availability: true, description: 'Sweet milk solid balls in syrup', rating: 4.8, reviews: 270, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop' },
  { name: 'Jalebi', price: 35, category: 'Desserts', availability: true, description: 'Crispy sweet pretzel-shaped dessert', rating: 4.6, reviews: 200, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&auto=format&fit=crop' },
  { name: 'Rasgulla', price: 30, category: 'Desserts', availability: true, description: 'Soft cottage cheese balls in syrup', rating: 4.5, reviews: 180, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop' },
  { name: 'Ice Cream', price: 40, category: 'Desserts', availability: true, description: 'Assorted flavors', rating: 4.7, reviews: 310, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&auto=format&fit=crop' },
  { name: 'Kheer', price: 35, category: 'Desserts', availability: true, description: 'Rice pudding with dry fruits', rating: 4.4, reviews: 155, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop' },

  // Breads
  { name: 'Roti (2 pcs)', price: 15, category: 'Breads', availability: true, description: 'Whole wheat flatbread', rating: 4.3, reviews: 200, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&auto=format&fit=crop' },
  { name: 'Naan', price: 20, category: 'Breads', availability: true, description: 'Leavened flatbread', rating: 4.5, reviews: 180, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&auto=format&fit=crop' },
  { name: 'Butter Naan', price: 25, category: 'Breads', availability: true, description: 'Naan with butter', rating: 4.6, reviews: 190, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&auto=format&fit=crop' },
  { name: 'Garlic Naan', price: 30, category: 'Breads', availability: true, description: 'Naan with garlic topping', rating: 4.7, reviews: 175, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&auto=format&fit=crop' },

  // Non-Veg
  { name: 'Chicken Biryani', price: 120, category: 'Non-Veg', availability: true, description: 'Aromatic rice with tender chicken pieces', rating: 4.9, reviews: 320, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop' },
  { name: 'Butter Chicken', price: 140, category: 'Non-Veg', availability: true, description: 'Creamy tomato curry with chicken', rating: 4.8, reviews: 280, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&auto=format&fit=crop' },
  { name: 'Chicken Fried Rice', price: 100, category: 'Non-Veg', availability: true, description: 'Fried rice with chicken chunks', rating: 4.6, reviews: 210, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&auto=format&fit=crop' },
  { name: 'Egg Curry', price: 80, category: 'Non-Veg', availability: true, description: 'Boiled eggs in spicy gravy', rating: 4.5, reviews: 180, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&auto=format&fit=crop' },
  { name: 'Chicken Momo', price: 60, category: 'Non-Veg', availability: true, description: 'Steamed dumplings with chicken filling', rating: 4.4, reviews: 150, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&auto=format&fit=crop' },
  { name: 'Chicken Roll', price: 50, category: 'Non-Veg', availability: true, description: 'Crispy rolls with chicken filling', rating: 4.3, reviews: 140, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&auto=format&fit=crop' }
];

// Default users for testing
const defaultUsers = [
  {
    name: 'Admin User',
    email: 'admin@canteen.com',
    password: 'Admin@123',
    role: 'admin'
  },
  {
    name: 'Staff Member',
    email: 'staff@canteen.com',
    password: 'Staff@123',
    role: 'staff'
  },
  {
    name: 'Test Student',
    email: 'student@canteen.com',
    password: 'Student@123',
    role: 'student'
  }
];

const seedMenu = async () => {
  try {
    await connectDB();

    // ── Seed Menu Items ───────────────────────────────────────────
    await MenuItem.deleteMany({});
    console.log('Cleared existing menu items');
    await MenuItem.insertMany(menuItems);
    console.log(`✅ Successfully added ${menuItems.length} menu items!`);

    console.log('\nMenu Summary:');
    const categories = [...new Set(menuItems.map(item => item.category))];
    categories.forEach(cat => {
      const count = menuItems.filter(item => item.category === cat).length;
      console.log(`  ${cat}: ${count} items`);
    });

    // ── Seed Default Users ────────────────────────────────────────
    console.log('\nSeeding default users...');
    for (const userData of defaultUsers) {
      const exists = await User.findOne({ email: userData.email });
      if (!exists) {
        await User.create(userData); // password hashed by pre-save hook
        console.log(`  ✅ Created ${userData.role}: ${userData.email}`);
      } else {
        console.log(`  ⚠️  Already exists: ${userData.email}`);
      }
    }

    console.log('\n🎉 Seed completed!');
    console.log('─────────────────────────────');
    console.log('Default Login Credentials:');
    console.log('  Admin  → admin@canteen.com   / Admin@123');
    console.log('  Staff  → staff@canteen.com   / Staff@123');
    console.log('  Student→ student@canteen.com / Student@123');
    console.log('─────────────────────────────');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding:', error);
    process.exit(1);
  }
};

seedMenu();
