# Stanly Supply - MERN E-commerce Platform

A full-stack MERN (MongoDB, Express, React, Node.js) e-commerce application with admin panel, customer authentication, shopping cart, and order management.

##  Features

### Admin Features
- ✅ Login with credentials stored in MongoDB
- ✅ Add products (name, price, image, description, category)
- ✅ View and manage existing products
- ✅ View all orders from customers
- ✅ Delete products

### Customer Features
- ✅ Register and login with MongoDB authentication
- ✅ View available products
- ✅ Add items to cart (persisted in localStorage)
- ✅ Place orders (saved in MongoDB)
- ✅ View order history

## 🛠️ Tech Stack

### Frontend
- React.js 18
- React Router DOM
- Axios (HTTP client)
- Tailwind CSS
- Lucide Icons

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs (password hashing)

## 📁 Project Structure

```
task/
├── client/ (Frontend Root)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # Auth & Cart Context providers
│   │   ├── pages/           # Customer pages
│   │   │   └── admin/       # Admin panel pages
│   │   ├── data/            # Mock data
│   │   ├── styles/          # CSS animations
│   │   └── App.jsx          # Main app with routing
│   ├── index.html
│   ├── package.json
│   └── tailwind.config.js
│
└── server/ (Backend Root)
    ├── config/              # Database config
    ├── models/              # Mongoose models
    ├── routes/              # API routes
    ├── middleware/          # Auth middleware
    ├── utils/               # JWT utilities
    ├── server.js            # Express server
    ├── seed.js              # Database seeding
    ├── package.json
    └── .env                 # Environment variables
```

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd task
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `.env` file in the `server` directory:
```env
MONGO_URI=mongodb://localhost:27017/stanly-supply
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

**Seed the database:**
```bash
npm run seed
```

**Start the backend server:**
```bash
npm run dev
```
Server will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
# From project root
npm install
```

**Start the frontend:**
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

## 🔐 Default Credentials

### Admin Account
- **Email:** admin@stanly.com
- **Password:** admin123

### Sample Customer Account
- **Email:** customer@example.com
- **Password:** password123

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      # Register new customer
POST   /api/auth/login         # Login (admin/customer)
GET    /api/auth/me            # Get current user (protected)
```

### Products
```
GET    /api/products           # Get all products (public)
GET    /api/products/:id       # Get single product (public)
POST   /api/admin/products     # Add product (admin only)
PUT    /api/admin/products/:id # Update product (admin only)
DELETE /api/admin/products/:id # Delete product (admin only)
```

### Orders
```
POST   /api/orders             # Create order (customer)
GET    /api/orders/my-orders   # Get user's orders (customer)
GET    /api/orders/:id         # Get order details (protected)
GET    /api/admin/all          # Get all orders (admin only)
```

## 🎨 Key Features Explained

### JWT Authentication
- Token-based authentication with 30-day expiration
- Secure password hashing with bcrypt (10 salt rounds)
- Role-based access control (admin/customer)
- Protected routes on frontend and backend

### Cart Management
- Global cart state with Context API
- localStorage persistence (survives page refresh)
- Add, remove, and update quantity operations
- Automatic cart total calculation

### Order Processing
- Orders stored in MongoDB with user reference
- Shipping address captured
- Order status tracking (pending, processing, shipped, delivered)
- Complete order history for customers

### Admin Panel
- Dedicated admin dashboard with sidebar navigation
- Product CRUD operations
- Order management and viewing
- Protected admin-only routes

## 📸 Screenshots

*(Include screenshots of key pages here)*
- Login Page
- Customer Home Page
- Admin Dashboard
- Product Management
- Order Confirmation

## 🧪 Testing API with Postman

### Import Postman Collection
1. Open Postman
2. Import the collection JSON (see `/postman` folder)
3. Set environment variable `BASE_URL` to `http://localhost:5000/api`

### Authentication Flow
1. **Register** → POST `/auth/register`
2. **Login** → POST `/auth/login` → Copy the `token`
3. **Add Token** → In Postman, go to Authorization tab → Bearer Token → Paste token
4. **Make Requests** → All protected routes will now work

## 📝 Development Notes

### No Stock Management
As per requirements, stock field is for display only. Product inventory is NOT updated when orders are placed.

### No Payment Gateway
Orders are saved directly to database without payment processing. Payment integration (Stripe/PayPal) can be added later.

## 🔮 Future Enhancements

- [ ] Product search and filtering
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order tracking with status updates
- [ ] Email notifications
- [ ] Payment gateway integration (Stripe)
- [ ] Product image upload to cloud storage
- [ ] Admin analytics dashboard

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (`mongod`)
- Check `MONGO_URI` in `.env` file
- For MongoDB Atlas, ensure IP whitelist is configured

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Vite will auto-increment if 5173 is busy

### CORS Errors
- Ensure backend CORS is configured properly
- Check that frontend is using correct API URL

## 👥 Contributors

- Your Name - Full Stack Developer

## 📄 License

MIT License

---

**Built with ❤️ for the MERN Stack E-commerce Project**
