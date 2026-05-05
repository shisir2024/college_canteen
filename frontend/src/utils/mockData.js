// Initialize mock data in localStorage
export const initializeMockData = () => {
  // FORCE REFRESH - Always update with latest data
  const menuItems = [
      // Breakfast
      { _id: '1', name: 'Idli Sambar', price: 30, category: 'Breakfast', availability: true, description: 'Soft steamed rice cakes with sambar', rating: 4.5, reviews: 120, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400' },
      { _id: '2', name: 'Masala Dosa', price: 50, category: 'Breakfast', availability: true, description: 'Crispy dosa with potato filling', rating: 4.7, reviews: 200, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400' },
      { _id: '3', name: 'Poha', price: 25, category: 'Breakfast', availability: true, description: 'Flattened rice with spices', rating: 4.2, reviews: 85, image: 'https://www.funfoodfrolic.com/wp-content/uploads/2024/04/Kanda-Poha-Blog.jpg' },
      { _id: '4', name: 'Upma', price: 30, category: 'Breakfast', availability: true, description: 'Semolina with vegetables', rating: 4.0, reviews: 65, image: 'https://madhurasrecipe.com/wp-content/uploads/2020/10/Veg-Upma.jpg' },
      { _id: '5', name: 'Vada Sambar', price: 35, category: 'Breakfast', availability: true, description: 'Crispy lentil fritters with sambar', rating: 4.4, reviews: 95, image: 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/2/sambar_vada.webp?updatedAt=1730797766736' },
      { _id: '6', name: 'Aloo Paratha', price: 40, category: 'Breakfast', availability: true, description: 'Stuffed potato flatbread', rating: 4.6, reviews: 110, image: 'https://static.toiimg.com/thumb/53109843.cms?imgsize=244340&width=800&height=800' },

      // Main Course
      { _id: '7', name: 'Veg Thali', price: 80, category: 'Main Course', availability: true, description: 'Complete meal with rice, roti, dal, sabzi', rating: 4.8, reviews: 250, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
      { _id: '8', name: 'Paneer Butter Masala', price: 90, category: 'Main Course', availability: true, description: 'Cottage cheese in creamy tomato gravy', rating: 4.7, reviews: 180, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400' },
      { _id: '9', name: 'Dal Tadka', price: 60, category: 'Main Course', availability: true, description: 'Yellow lentils with tempering', rating: 4.5, reviews: 140, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNq8SKeCynndo9DvCdyNhPrj3Kb4UO8VF78A&s' },
      { _id: '10', name: 'Chole Bhature', price: 70, category: 'Main Course', availability: true, description: 'Spicy chickpeas with fried bread', rating: 4.6, reviews: 160, image: 'https://holycowvegan.net/wp-content/uploads/2025/11/chole-bhature-4.jpg' },
      { _id: '11', name: 'Rajma Rice', price: 65, category: 'Main Course', availability: true, description: 'Kidney beans curry with rice', rating: 4.4, reviews: 130, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPWabwClVFiJEqLjc92fyJ7GxHyUMMT0BkxEuIO1wzQoPNE0iDYgacKif36X4PRc9_vki58L5zy-2WW-9m85Zg4ZDKbF2tOaCoT-s0-lg&s=10' },
      { _id: '12', name: 'Veg Biryani', price: 85, category: 'Main Course', availability: true, description: 'Aromatic rice with mixed vegetables', rating: 4.7, reviews: 190, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
      { _id: '13', name: 'Palak Paneer', price: 85, category: 'Main Course', availability: true, description: 'Cottage cheese in spinach gravy', rating: 4.5, reviews: 145, image: 'https://www.indianveggiedelight.com/wp-content/uploads/2017/10/palak-paneer-recipe-featured.jpg' },

      // Snacks
      { _id: '14', name: 'Samosa', price: 15, category: 'Snacks', availability: true, description: 'Crispy pastry with potato filling', rating: 4.6, reviews: 300, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
      { _id: '15', name: 'Veg Momo', price: 35, category: 'Snacks', availability: true, description: 'Steamed dumplings with vegetables', rating: 4.3, reviews: 175, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400' },
      { _id: '16', name: 'Pani Puri', price: 50, category: 'Snacks', availability: true, description: 'Crispy puris with spicy water', rating: 4.7, reviews: 220, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfLf40t2rOzTqiIY0Br3Pnmm3WmSP9e09ggA&s' },
      { _id: '17', name: 'Vada Pav', price: 20, category: 'Snacks', availability: true, description: 'Potato fritter in bread bun', rating: 4.5, reviews: 280, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDmGkPbMl9EwqNvX6-kmJffgtRv2KMEEd9_A&s' },
      { _id: '18', name: 'Pakora', price: 30, category: 'Snacks', availability: true, description: 'Mixed vegetable fritters', rating: 4.2, reviews: 150, image: 'https://holycowvegan.net/wp-content/uploads/2025/04/vegetable-pakora-42.jpeg' },
      { _id: '19', name: 'Spring Roll', price: 40, category: 'Snacks', availability: true, description: 'Crispy rolls with vegetable filling', rating: 4.4, reviews: 125, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400' },
      { _id: '20', name: 'Bread Pakora', price: 25, category: 'Snacks', availability: true, description: 'Bread slices dipped in gram flour', rating: 4.3, reviews: 100, image: 'https://cdn.prod.website-files.com/64931d2aee18510b47f4bb1f/6840b079332c91ced5cb2045_Sandwich-bread-Pakora-Recipe-Cover.jpg' },

      // Rice & Noodles
      { _id: '21', name: 'Veg Fried Rice', price: 70, category: 'Rice & Noodles', availability: true, description: 'Stir-fried rice with vegetables', rating: 4.5, reviews: 200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREs_5FT-5coNK9wyGzbhqkapvV46Lzc7YvCg&s' },
      { _id: '22', name: 'Hakka Noodles', price: 70, category: 'Rice & Noodles', availability: true, description: 'Indo-Chinese style noodles', rating: 4.6, reviews: 210, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400' },
      { _id: '23', name: 'Schezwan Rice', price: 75, category: 'Rice & Noodles', availability: true, description: 'Spicy rice with schezwan sauce', rating: 4.4, reviews: 165, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400' },
      { _id: '24', name: 'Chicken Pulao', price: 60, category: 'Rice & Noodles', availability: true, description: 'Fragrant rice with tender chicken pieces', rating: 4.3, reviews: 140, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbx76JKBX7tJ-Ls6Y0ZnqwKU2-E9F6fVOYZA&s' },

      // Beverages
      { _id: '25', name: 'Masala Chai', price: 15, category: 'Beverages', availability: true, description: 'Indian spiced tea', rating: 4.7, reviews: 350, image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
      { _id: '26', name: 'Coffee', price: 20, category: 'Beverages', availability: true, description: 'Hot filter coffee', rating: 4.5, reviews: 280, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400' },
      { _id: '27', name: 'Cold Coffee', price: 40, category: 'Beverages', availability: true, description: 'Chilled coffee with ice cream', rating: 4.6, reviews: 240, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400' },
      { _id: '28', name: 'Lassi', price: 30, category: 'Beverages', availability: true, description: 'Sweet yogurt drink', rating: 4.4, reviews: 190, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400' },
      { _id: '29', name: 'Lemon Soda', price: 25, category: 'Beverages', availability: true, description: 'Refreshing lemon fizzy drink', rating: 4.2, reviews: 160, image: 'https://i0.wp.com/thejoyfilledkitchen.com/wp-content/uploads/2021/04/Sparkling-Lemonade-1-2.jpg?resize=740%2C793&ssl=1' },
      { _id: '30', name: 'Buttermilk', price: 20, category: 'Beverages', availability: true, description: 'Spiced yogurt drink', rating: 4.3, reviews: 145, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400' },

      // Desserts
      { _id: '31', name: 'Chocolate Cake', price: 30, category: 'Desserts', availability: true, description: 'Rich and moist chocolate cake', rating: 4.8, reviews: 270, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
      { _id: '32', name: 'Jalebi', price: 35, category: 'Desserts', availability: true, description: 'Crispy sweet pretzel-shaped dessert', rating: 4.6, reviews: 200, image: 'https://binjalsvegkitchen.com/wp-content/uploads/2023/10/Instant-Jalebi-H1.jpg' },
      { _id: '33', name: 'Rasgulla', price: 30, category: 'Desserts', availability: true, description: 'Soft cottage cheese balls in syrup', rating: 4.5, reviews: 180, image: 'https://c.ndtvimg.com/2019-12/rt2n8olg_rasgulla_625x300_04_December_19.jpg' },
      { _id: '34', name: 'Ice Cream', price: 40, category: 'Desserts', availability: true, description: 'Assorted flavors', rating: 4.7, reviews: 310, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { _id: '35', name: 'Kheer', price: 35, category: 'Desserts', availability: true, description: 'Rice pudding with dry fruits', rating: 4.4, reviews: 155, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgesKcUqN2L6golaAWn-yxfI6AcYamBiP5Bg&s' },

      // Breads
      { _id: '38', name: 'Bread', price: 25, category: 'Breads', availability: true, description: 'Fresh bread', rating: 4.6, reviews: 190, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400' },

      // Non-Veg
      { _id: '40', name: 'Chicken Biryani', price: 120, category: 'Non-Veg', availability: true, description: 'Aromatic rice with tender chicken pieces', rating: 4.9, reviews: 320, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
      { _id: '41', name: 'Butter Chicken', price: 140, category: 'Non-Veg', availability: true, description: 'Creamy tomato curry with chicken', rating: 4.8, reviews: 280, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
      { _id: '42', name: 'Chicken Fried Rice', price: 100, category: 'Non-Veg', availability: true, description: 'Fried rice with chicken chunks', rating: 4.6, reviews: 210, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
      { _id: '43', name: 'Egg Curry', price: 80, category: 'Non-Veg', availability: true, description: 'Boiled eggs in spicy gravy', rating: 4.5, reviews: 180, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRngdKmlwSuV6owjSjOfBVoTOrKbhMuKPVp8w&s' },
      { _id: '44', name: 'Chicken Momo', price: 60, category: 'Non-Veg', availability: true, description: 'Steamed dumplings with chicken filling', rating: 4.4, reviews: 150, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400' },
      { _id: '45', name: 'Chicken Roll', price: 50, category: 'Non-Veg', availability: true, description: 'Crispy rolls with chicken filling', rating: 4.3, reviews: 140, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400' }
    ];
    
    localStorage.setItem('menuItems', JSON.stringify(menuItems));

  if (!localStorage.getItem('orders')) {
    localStorage.setItem('orders', JSON.stringify([]));
  }
};

export const getMenuItems = () => {
  return JSON.parse(localStorage.getItem('menuItems') || '[]');
};

export const getOrders = (userId = null) => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  return userId ? orders.filter(o => o.userId === userId) : orders;
};

export const createOrder = (order) => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const newOrder = {
    ...order,
    _id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    status: 'pending',
    estimatedTime: 15, // minutes
    preparationStartTime: null,
    readyTime: null
  };
  orders.unshift(newOrder);
  localStorage.setItem('orders', JSON.stringify(orders));
  return newOrder;
};

export const updateOrderStatus = (orderId, status) => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const index = orders.findIndex(o => o._id === orderId);
  if (index !== -1) {
    orders[index].status = status;
    
    // Update timestamps based on status
    if (status === 'preparing' && !orders[index].preparationStartTime) {
      orders[index].preparationStartTime = new Date().toISOString();
      orders[index].estimatedTime = 15;
    } else if (status === 'ready' && !orders[index].readyTime) {
      orders[index].readyTime = new Date().toISOString();
    }
    
    localStorage.setItem('orders', JSON.stringify(orders));
    return orders[index];
  }
  return null;
};

export const addMenuItem = (item) => {
  const items = JSON.parse(localStorage.getItem('menuItems') || '[]');
  const newItem = { ...item, _id: Date.now().toString() };
  items.push(newItem);
  localStorage.setItem('menuItems', JSON.stringify(items));
  return newItem;
};

export const updateMenuItem = (id, updates) => {
  const items = JSON.parse(localStorage.getItem('menuItems') || '[]');
  const index = items.findIndex(i => i._id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    localStorage.setItem('menuItems', JSON.stringify(items));
    return items[index];
  }
  return null;
};

export const deleteMenuItem = (id) => {
  const items = JSON.parse(localStorage.getItem('menuItems') || '[]');
  const filtered = items.filter(i => i._id !== id);
  localStorage.setItem('menuItems', JSON.stringify(filtered));
};

export const getUsers = () => {
  return JSON.parse(localStorage.getItem('users') || '[]');
};
