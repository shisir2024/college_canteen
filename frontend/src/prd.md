# 📄 Product Requirements Document (PRD)
## 🏫 College Canteen Ordering System

---

## 1. 📌 Overview
The College Canteen Ordering System is a digital platform that enables students and staff to order food online from the college canteen. It helps reduce long queues, saves time, and improves operational efficiency through real-time updates and seamless web access.

---

## 2. 🎯 Objectives
- Minimize waiting time in canteen queues.
- Enable seamless online food ordering.
- Provide real-time order tracking using WebSocket technology.
- Improve canteen management efficiency.
- Maintain digital records of orders, payments, and feedback.

---

## 3. 👥 Users
### Students & Staff (Customers)
- Browse menu, place orders, leave reviews, and track order status in real-time.

### Admin (Canteen Manager)
- Manage the menu, oversee incoming orders, update order statuses, and push real-time notifications to users.

---

## 4. 🔑 Key Features

### 🧑‍🎓 User Features
- User registration and login (JWT Authentication).
- Browse menu items by categories (Snacks, Meals, Drinks).
- Add/remove items from the cart.
- Place orders and select pickup preferences.
- Real-time order tracking and notifications.
- Leave reviews and ratings on specific menu items.
- View order history.

### 🍔 Menu Management (Admin)
- Dashboard to add, edit, or delete food items.
- Update item availability dynamically.
- Upload images for food items.

### 🛒 Order Management
- Real-time sync of orders to the Admin dashboard.
- Admin can instantly update order status:
  - **Pending** -> **Preparing** -> **Ready** -> **Completed**
- Users receive real-time alerts when their order status changes.

### 💳 Payment
- Online integration / Cash on pickup support.

---

## 5. ⚙️ Functional Requirements

### Authentication
- Users must register and log in via secure credentials.
- Passwords must be hashed via bcrypt.
- Session management using JSON Web Tokens (JWT).

### Ordering System
- Cart state management on the front-end.
- Automatic total price calculation.
- Prevent ordering of unavailable items.

### Real-Time System
- Socket.IO integration so users do not need to refresh the page to see when their food is ready.
- Active connection tracking to minimize server overhead.

---

## 6. 🚫 Non-Functional Requirements
- **Performance:** Dynamic page rendering via React; rapid API responses.
- **Scalability:** Able to handle break-time rushes (high concurrency).
- **Security:** Secure endpoints, sanitized inputs, and protected routes.
- **Usability:** Responsive UI supporting mobile and desktop users.

---

## 7. 🧱 System Architecture (MERN Stack)
- **Frontend:** React.js (via Vite), Tailwind CSS for styling, React Router for navigation.
- **Backend:** Node.js environment running an Express.js server.
- **Database:** MongoDB, using Mongoose for Object Data Modeling (ODM).
- **Real-Time Engine:** Socket.IO for WebSocket communication between Node and React.

---

## 8. 🔄 User Flow
1. User logs in.
2. Browses the dynamic menu.
3. Adds items to the cart.
4. Places the order.
5. Order appears instantly on Admin's screen.
6. Admin moves the order to "Preparing" -> "Ready".
7. User receives a real-time notification to pick up the food.
8. User picks up food and Admin marks it as "Completed".
9. User leaves a review on the item.

---

## 9. 📊 Data Model

### User
- UserID, Name, Email, Hashed Password, Role (User/Admin).

### MenuItem
- ItemID, Name, Price, Description, ImageURL, Category, isAvailable.

### Order
- OrderID, UserID, Array of Items (with quantities), Total Price, Status, PaymentInfo, Timestamp.

### Review
- ReviewID, UserID, MenuItemID, Rating, Comment, Timestamp.

### Notification
- NotificationID, UserID, Message, isRead, Timestamp.

---

## 10. ⚠️ Constraints
- Users must have an active internet connection to see real-time status.
- Admin must proactively push status updates for the system to be effective.

---

## 11. 🚀 Future Enhancements
- Pre-order scheduling (order now, pick up in 3 hours).
- QR code-based pickup verification.
- Advanced AI-based recommendations based on previous orders.
- Full native mobile application using React Native.

---

## 12. ✅ Success Metrics
- Average wait time reduced by >50%.
- Increase in daily cafeteria revenue.
- High user engagement and positive review scores.