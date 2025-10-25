# E-Commerce Mobile Application

A full-stack e-commerce mobile application built with React Native (Expo), Express.js, and MongoDB. This app provides a complete shopping experience with user authentication, product browsing, cart management, and order processing.

## 📱 Features

### Frontend (React Native Expo)
- **7 Complete Screens:**
  1. **Login/Register Screen** - User authentication with form validation
  2. **Home Screen** - Product grid with search functionality
  3. **Product Details Screen** - Detailed product information with reviews
  4. **Category/Filter Screen** - Filter products by category, price, and rating
  5. **Cart Screen** - Shopping cart with quantity management
  6. **Checkout Screen** - Order placement with shipping and payment details
  7. **Profile Screen** - User profile and order history
  8. **Order Confirmation Screen** - Order summary with estimated delivery

### Backend (Express.js + MongoDB)
- RESTful API with full CRUD operations
- User authentication with JWT tokens
- Product management
- Cart operations (add, update, remove)
- Order processing and tracking
- User profile management

### Database (MongoDB)
- Products collection
- Users collection with hashed passwords
- Orders collection with order history
- Cart collection for shopping cart data

## 🛠️ Technology Stack

### Frontend
- **React Native** with Expo
- **React Navigation** (Stack + Bottom Tabs)
- **React Native Paper** (UI Components)
- **Axios** (HTTP requests)
- **React Native Animatable** (Animations)
- **AsyncStorage** (Local storage)

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **bcryptjs** (Password hashing)
- **jsonwebtoken** (JWT authentication)
- **CORS** enabled

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB installed locally OR MongoDB Atlas account
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator/Android Emulator or Expo Go app on physical device

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Taha_App(Ecommerce)
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Configure Environment Variables
Create a `.env` file in the `backend` folder:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

**For MongoDB Atlas (Cloud Database):**
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string
- Replace `MONGODB_URI` with your Atlas connection string:
  ```
  MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
  ```

**For Local MongoDB:**
- Install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
- Start MongoDB service:
  - **Windows:** MongoDB runs as a service automatically
  - **Mac:** `brew services start mongodb-community`
  - **Linux:** `sudo systemctl start mongod`

#### Seed Database with Sample Products
```bash
node seed.js
```

This will populate your database with 15 sample products.

#### Start Backend Server
```bash
npm start
# or for development with auto-restart
npm run dev
```

The server will run on `http://localhost:3000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Configure API URL

Edit `frontend/src/config/api.js`:

```javascript
// For Android Emulator
const API_URL = 'http://10.0.2.2:3000/api';

// For iOS Simulator
const API_URL = 'http://localhost:3000/api';

// For Physical Device (replace with your computer's IP)
const API_URL = 'http://192.168.1.100:3000/api';
```

**Finding Your Computer's IP Address:**
- **Windows:** `ipconfig` in Command Prompt (look for IPv4 Address)
- **Mac/Linux:** `ifconfig` or `ip addr` in Terminal

#### Start Expo Development Server
```bash
npx expo start
```

#### Run on Device/Emulator
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app for physical device

## 📁 Project Structure

```
Taha_App(Ecommerce)/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── User.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── profile.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── seed.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── screens/
│   │   │   ├── auth/
│   │   │   │   ├── LoginScreen.js
│   │   │   │   └── RegisterScreen.js
│   │   │   ├── HomeScreen.js
│   │   │   ├── ProductDetailsScreen.js
│   │   │   ├── CategoryScreen.js
│   │   │   ├── CartScreen.js
│   │   │   ├── CheckoutScreen.js
│   │   │   ├── OrderConfirmationScreen.js
│   │   │   └── ProfileScreen.js
│   │   ├── navigation/
│   │   │   └── AppNavigator.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   └── config/
│   │       └── api.js
│   ├── App.js
│   ├── app.json
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories/all` - Get all categories
- `POST /api/products/:id/reviews` - Add product review

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders (Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order

### Profile (Protected)
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

## 🔐 Authentication Flow

1. User registers or logs in
2. Server generates JWT token
3. Token is stored in AsyncStorage
4. Token is attached to all protected API requests
5. Server verifies token with middleware

## 🛒 Shopping Flow

1. **Browse Products** - View products on Home or Category screen
2. **View Details** - Click on product to see full details
3. **Add to Cart** - Add items to cart with desired quantity
4. **Manage Cart** - Update quantities or remove items
5. **Checkout** - Enter shipping address and select payment method
6. **Order Confirmation** - View order summary and estimated delivery
7. **Order History** - View past orders in Profile screen

## 📊 Database Schema

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  image_url: String,
  category: String,
  stock: Number,
  rating: Number,
  reviews: [{ user, comment, rating, date }]
}
```

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  address: String,
  phone: String
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  user_id: ObjectId (ref: User),
  items: [{
    product_id: ObjectId (ref: Product),
    quantity: Number,
    price: Number,
    name: String,
    image_url: String
  }],
  total_amount: Number,
  status: String,
  shipping_address: String,
  payment_method: String,
  order_date: Date
}
```

### Cart Collection
```javascript
{
  _id: ObjectId,
  user_id: ObjectId (ref: User),
  product_id: ObjectId (ref: Product),
  quantity: Number
}
```

## 🎨 UI Components

The app uses React Native Paper for a consistent Material Design UI:
- Cards for product display
- Buttons with various modes (contained, outlined, text)
- Text inputs with validation
- Chips for categories and filters
- Snackbars for notifications
- Activity indicators for loading states
- Dialogs for confirmations

## 🔄 State Management

- **AuthContext** - Manages user authentication state
- **CartContext** - Manages shopping cart state
- **React Hooks** - useState, useEffect, useContext for local state

## 📱 Navigation Structure

```
Bottom Tab Navigator
├── Home Tab (Stack)
│   ├── Home Screen
│   └── Product Details Screen
├── Categories Tab (Stack)
│   ├── Category Screen
│   └── Product Details Screen
├── Cart Tab (Stack)
│   ├── Cart Screen
│   ├── Checkout Screen
│   └── Order Confirmation Screen
└── Profile Tab (Stack)
    └── Profile Screen

Auth Stack (when not logged in)
├── Login Screen
└── Register Screen
```

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
```
Solution: Make sure MongoDB is running
- Check connection string in .env file
- For local: ensure MongoDB service is started
- For Atlas: verify network access and credentials
```

**Port Already in Use:**
```
Solution: Change PORT in .env or kill process using port 3000
- Windows: netstat -ano | findstr :3000, then taskkill /PID <PID> /F
- Mac/Linux: lsof -ti:3000 | xargs kill
```

### Frontend Issues

**Cannot Connect to Backend:**
```
Solution: Update API_URL in frontend/src/config/api.js
- Use correct IP address for your setup
- Ensure backend server is running
- Check firewall settings
```

**Expo Start Issues:**
```
Solution: Clear Expo cache
npx expo start -c
```

**Module Not Found:**
```
Solution: Reinstall dependencies
rm -rf node_modules
npm install
```

## 🧪 Testing the App

### Test User Credentials
You can register a new user or use these test credentials after seeding:

**Create a test user by registering through the app**

### Test Products
The seed script adds 15 products across categories:
- Electronics (iPhone, MacBook, AirPods, etc.)
- Shoes (Nike, Adidas)
- Clothing (Jeans, Hoodie)
- Accessories (Backpack, Sunglasses)
- Home & Kitchen (Instant Pot, Dyson Vacuum)

## 📸 Screenshots

### Authentication Screens
- Login Screen with email/password
- Register Screen with full form validation

### Main Screens
- Home Screen with product grid and search
- Product Details with images, reviews, and add to cart
- Category Screen with filters (category, price, rating)
- Cart Screen with quantity controls
- Checkout Screen with shipping and payment
- Order Confirmation with order summary
- Profile Screen with user info and order history

## 🚀 Deployment

### Backend Deployment (Heroku)
```bash
# Install Heroku CLI
heroku login
heroku create your-app-name
git push heroku main
heroku config:set MONGODB_URI=your_atlas_uri
heroku config:set JWT_SECRET=your_secret
```

### Backend Deployment (Railway/Render)
- Connect GitHub repository
- Set environment variables
- Deploy automatically

### Frontend Deployment
```bash
# Build for production
eas build --platform android
eas build --platform ios

# Or publish to Expo
eas update
```

## 📝 Future Enhancements

- [ ] Product search with autocomplete
- [ ] Wishlist functionality
- [ ] Product reviews and ratings by users
- [ ] Order tracking
- [ ] Push notifications
- [ ] Payment gateway integration
- [ ] Admin panel for product management
- [ ] Image upload for products
- [ ] Social login (Google, Facebook)
- [ ] Dark mode theme

## 👨‍💻 Developer

**Taha**
- Repository: A2 - MAD Assignment

## 📄 License

This project is created for educational purposes as part of MAD (Mobile Application Development) coursework.

## 🙏 Acknowledgments

- React Native Paper for UI components
- Expo for development platform
- MongoDB for database
- Express.js for backend framework
- Unsplash for product images

---

## Quick Start Commands

```bash
# Backend
cd backend
npm install
node seed.js
npm start

# Frontend (in new terminal)
cd frontend
npm install
npx expo start
```

**Happy Shopping! 🛍️**

