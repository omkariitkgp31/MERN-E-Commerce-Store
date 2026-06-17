# 🛍️ MERN Stack E-Commerce Store

A premium, full-featured e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js). This project implements a modern shopping experience including user authentication, category-based product navigation, a shopping cart, a favorite items list, order management, PayPal payment integration, and a comprehensive admin control panel.

![Project Preview](./thumb.png)

---

## 🚀 Key Features

### 👤 User Features
- **Secure Authentication:** JWT-based login, registration, and logout with cookie storage.
- **Product Navigation:** Filter products by category, search by query, and sort by brand or rating.
- **Product Reviews & Ratings:** Customers can write reviews and rate products (stars rating).
- **Shopping Cart:** Add, update, or remove items; quantity selectors; and subtotal calculations.
- **Wishlist / Favorites:** Bookmark items to a personalized favorites list.
- **Checkout Flow:** Standard order checkout including shipping address details, order summaries, and payment options.
- **PayPal Integration:** Live payment gateway for simulating and completing real-time payments.

### 👑 Admin Features
- **Dashboard Analytics:** Visual charts using ApexCharts for tracking monthly sales and revenue.
- **User Management:** Create, view, update, and delete users; promote users to admin status.
- **Product Management:** Complete CRUD interface for products (create, update, delete, stock levels, and upload images).
- **Category Management:** Manage e-commerce product categories (CRUD operations).
- **Order Management:** View all user orders, track shipping status, and mark orders as delivered.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React, Vite | Next-generation frontend build tooling and component-based UI |
| **Styling** | Tailwind CSS, Flowbite | Modern utility-first CSS styling and interactive UI components |
| **State Management** | Redux Toolkit | Centralized state management for authentication, cart, and wishlist |
| **Data Fetching** | RTK Query | Automated caching, loading states, and backend API integration |
| **Backend** | Node.js, Express | Fast, unopinionated web server and routing framework |
| **Database** | MongoDB, Mongoose | NoSQL database with object data modeling (ODM) for schema validation |
| **Payment Gateway** | PayPal SDK | Sandbox integration for secure payments |
| **File Storage** | Multer | Local filesystem image uploads |

---

## 📁 Project Structure

```text
MERN-E-Commerce-Store/
├── backend/                  # Express/Node.js server files
│   ├── config/               # Database and environment configurations
│   ├── controllers/          # Business logic handlers
│   ├── middlewares/          # Custom Express middleware (auth, uploads)
│   ├── models/               # Mongoose database schemas
│   ├── routes/               # REST API route endpoints
│   ├── utils/                # Token generation and backend helper scripts
│   ├── index.js              # Application entry point
│   └── seeder.js             # Database seeding script
├── frontend/                 # Vite-powered React client application
│   ├── public/               # Static public assets
│   ├── src/                  # Source React application
│   │   ├── components/       # Global reusable UI components
│   │   ├── pages/            # Page-view containers (Auth, Admin, Orders, etc.)
│   │   ├── redux/            # RTK Redux store and RTK Query API Slices
│   │   ├── Utils/            # Frontend helper functions and local storage managers
│   │   ├── App.jsx           # Main React component
│   │   ├── index.css         # Global CSS imports (Tailwind directives)
│   │   └── main.jsx          # Vite React entry point
│   ├── package.json          # Frontend dependencies and scripts
│   └── vite.config.js        # Vite configurations (includes local dev proxy)
├── package.json              # Root project dependencies and concurrently scripts
└── README.md                 # Project documentation
```

---

## ⚙️ Setup & Installation

### 📋 Prerequisites
- **Node.js** (v16.x or higher recommended)
- **npm** (v7.x or higher)
- **MongoDB** (Local instance or MongoDB Atlas Cloud URI)

### 🔧 Step-by-Step Guide

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/your-username/MERN-E-Commerce-Store.git
   cd MERN-E-Commerce-Store
   ```

2. **Install Root and Workspace Dependencies:**
   Install dependencies for the root, backend, and frontend folders:
   ```bash
   # Install root dependencies
   npm install

   # Install frontend dependencies
   cd frontend && npm install
   cd ..
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and define the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PAYPAL_CLIENT_ID=your_paypal_sandbox_client_id
   NODE_ENV=development
   ```

4. **Seed Database (Optional):**
   Populate your database with sample categories, products, and a preconfigured admin user:
   ```bash
   node backend/seeder.js
   ```
   *Note: This script deletes existing records in users, categories, and products before seeding.*
   - **Default Admin Account:**
     - **Email:** `admin@store.com`
     - **Password:** `admin123`

5. **Run the Application:**
   Start the backend and frontend concurrently in development mode from the root directory:
   ```bash
   npm run dev
   ```
   - **Backend API:** runs on [http://localhost:5000](http://localhost:5000)
   - **Frontend App:** runs on [http://localhost:5173](http://localhost:5173) (Vite proxies `/api/*` and `/uploads/*` requests to port 5000)

---

## 📡 Key API Endpoints

### 👤 Users (`/api/users`)
- `POST /api/users` - Register a new user
- `POST /api/users/auth` - Authenticate user & get token (cookie)
- `POST /api/users/logout` - Logout user & clear cookie
- `GET /api/users/profile` - Get current user profile info
- `PUT /api/users/profile` - Update current user profile info
- `GET /api/users` (Admin only) - Retrieve list of all users

### 🏷️ Categories (`/api/category`)
- `POST /api/category` (Admin only) - Create a category
- `PUT /api/category/:categoryId` (Admin only) - Update a category
- `DELETE /api/category/:categoryId` (Admin only) - Delete a category
- `GET /api/category/categories` - Fetch all categories

### 📦 Products (`/api/products`)
- `POST /api/products` (Admin only) - Add a product
- `PUT /api/products/:id` (Admin only) - Edit product details
- `DELETE /api/products/:id` (Admin only) - Delete a product
- `GET /api/products` - Fetch all products with sorting/filtering
- `POST /api/products/:id/reviews` - Add a review & rating to a product

### 🛒 Orders (`/api/orders`)
- `POST /api/orders` - Create a new order
- `GET /api/orders/:id` - Fetch details of a specific order
- `PUT /api/orders/:id/pay` - Update order payment status
- `PUT /api/orders/:id/deliver` (Admin only) - Update order shipping status to delivered
- `GET /api/orders/mine` - Retrieve authenticated user's order history

---

## 🛡️ License

This project is licensed under the **ISC License**. Feel free to use it as a foundation for your own projects!



