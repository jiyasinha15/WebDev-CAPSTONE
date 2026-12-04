# 🛍️ ShopEase – MERN Stack E-Commerce Platform

**ShopEase** is a full-stack e-commerce web application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). It provides a user-friendly online shopping experience where customers can explore products, manage wishlists, place orders, and track their purchases, while administrators can manage products and customer orders.

---

## 📌 1. Problem Statement

Traditional shopping methods require customers to visit physical stores, which can be time-consuming and inconvenient. Customers may also face difficulties comparing products, checking availability, and managing their purchases.

ShopEase aims to solve these problems by providing an online shopping platform where customers can browse products, purchase items, and manage their orders conveniently. It also provides administrators with a centralized dashboard to manage products and orders efficiently.

## 💡 2. Proposed Solution

ShopEase is designed as a responsive e-commerce platform with two main user roles:

- **Customer:** Can register, log in, browse products, add products to cart, manage wishlist, place orders, and track order status.
- **Admin:** Can manage products, upload product images, update product details, delete products, and manage customer orders.

The application uses REST APIs for communication between the frontend and backend, MongoDB for data storage, and Cloudinary for product image hosting.

## ✨ 3. Key Features

### Customer Features
- User Registration and Login
- Secure Authentication using JWT
- Browse All Products
- Product Details and Categories
- Add Products to Cart
- Update Product Quantity
- Remove Products from Cart
- Persistent Wishlist
- Place Orders
- View Order History
- Track Order Status
- Responsive User Interface

### Admin Features
- Admin Authentication and Authorization
- Admin Dashboard
- Add New Products
- Update Existing Products
- Delete Products
- Upload Product Images using Cloudinary
- Manage Customer Orders
- Update Order Status
- View Products and Orders

### Order Tracking
Orders support the following statuses:

1. Pending
2. Processing
3. Shipped
4. Delivered
5. Cancelled

## 🛠️ 4. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JavaScript | Application logic |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| Axios | API communication |
| React Router | Frontend navigation |
| JWT | Authentication |
| bcrypt | Password hashing |
| Cloudinary | Product image storage |
| Multer | Image upload handling |
| Lucide React | Icons |

## 🏗️ 5. Project Architecture

The project follows a client-server architecture.

```text
                 CUSTOMER / ADMIN
                         |
                         v
                 REACT FRONTEND
                         |
                    AXIOS API
                         |
                         v
                EXPRESS.JS SERVER
                         |
              ---------------------
              |         |         |
           Routes   Middleware  Controllers
              |         |         |
              ---------------------
                         |
                         v
                  MONGODB DATABASE
                         |
                         v
                    CLOUDINARY
                 (Product Images)
```

## 📂 6. Project Folder Structure

```text
ShopEase/
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Wishlist.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── wishlistRoutes.js
│   │
│   ├── server.js
│   ├── seedAdmin.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── api.js
│   │   ├── store.jsx
│   │   ├── WishlistContext.jsx
│   │   ├── OrderTracker.jsx
│   │   └── style.css
│   │
│   └── package.json
│
└── README.md
```

## ⚙️ 7. Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- MongoDB
- Git
- VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/jiyasinha15/WebDev-CAPSTONE
```

```bash
cd ShopEase
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopease
JWT_SECRET=your_jwt_secret

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Replace the placeholder values with your own credentials.

### Step 3: Start Backend Server

```bash
npm run dev
```

Backend server will run at:

`http://localhost:5000`

### Step 4: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend application will run at:

`http://localhost:5173`

## 👥 8. User Roles and Responsibilities

### Customer

- Register and log in securely.
- Explore available products.
- Add products to cart.
- Manage wishlist.
- Place orders.
- View previous orders.
- Track order progress.

### Administrator

- Access the admin dashboard.
- Add, edit, and delete products.
- Upload product images.
- View customer orders.
- Update order status.
- Manage the store inventory.

## 🔗 9. API Documentation

Base URL:

`http://localhost:5000/api`

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a customer |
| POST | `/auth/login` | Login user |

### Product APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product details |
| POST | `/products` | Add a product (Admin) |
| PUT | `/products/:id` | Update product (Admin) |
| DELETE | `/products/:id` | Delete product (Admin) |

### Order APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/orders` | Place an order |
| GET | `/orders/myorders` | Get customer orders |
| GET | `/orders` | Get orders (Admin) |
| PATCH | `/orders/:id/status` | Update order status (Admin) |

### Wishlist APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/wishlist` | Get customer wishlist |
| POST | `/wishlist/:productId` | Add product to wishlist |
| DELETE | `/wishlist/:productId` | Remove product from wishlist |

### Image Upload API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload product image to Cloudinary (Admin) |

**Note:** Protected endpoints require a valid JWT authentication token. Admin-only endpoints additionally require administrator authorization.

## 🔐 10. Security Features

- JWT-based user authentication.
- Password hashing using bcrypt.
- Protected API routes.
- Role-based access control.
- Admin-only product management.
- Input validation.
- Image upload file type and size restrictions.
- Environment variables for sensitive configuration.

## 🗄️ 11. Database Models

The application uses MongoDB with Mongoose.

Main collections:

- **Users:** Stores customer and administrator information.
- **Products:** Stores product details, price, category, image, and stock.
- **Orders:** Stores customer orders, purchased items, total amount, and order status.
- **Wishlists:** Stores products saved by individual customers.

## 🚀 12. Future Enhancements

The following features can be added in future versions:

- Online Payment Gateway Integration
- Product Reviews and Ratings
- Coupon and Discount System
- Downloadable PDF Invoices
- Sales Analytics Dashboard
- Advanced Product Filters
- Email Notifications
- Multiple Delivery Addresses

## 🎯 13. Learning Outcomes

Through the development of ShopEase, the following concepts were implemented and explored:

- Full-stack web application development.
- REST API design and implementation.
- Database design and management.
- Authentication and authorization.
- React state management.
- Frontend-backend integration.
- Image upload and cloud storage.
- CRUD operations.
- Role-based application design.

## 👩‍💻 14. Project Information

**Project Name:** ShopEase – MERN Stack E-Commerce Platform

**Project Type:** Full Stack Web Development

**Developer:** Jiya Sinha

**Technology:** MERN Stack

---

⭐ If you find this project useful, consider giving the repository a star!

**ShopEase – Making Online Shopping Simple, Smart, and Convenient.**
