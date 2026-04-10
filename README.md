
**README.md**
```markdown
# E-commerce Backend API

A complete, production-ready e-commerce backend built with Node.js, Express, and MongoDB.

## 🚀 Features

- **User Authentication**: JWT-based authentication with registration, login, and profile management
- **Product Management**: CRUD operations with filtering, sorting, and pagination
- **Shopping Cart**: Add/remove items, update quantities, persist cart data
- **Order Processing**: Create orders, track status, cancel orders
- **Payment Simulation**: Mock payment processing for testing
- **Security**: Input validation, rate limiting, helmet protection, CORS
- **API Documentation**: Comprehensive documentation for all endpoints

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn



🔧 Environment Variables
Variable	Description	Default
PORT	Server port	5000
NODE_ENV	Environment	development
MONGODB_URI	MongoDB connection string	mongodb://localhost:27017/ecommerce_db
JWT_SECRET	JWT secret key	-
JWT_EXPIRE	JWT expiration time	7d
CORS_ORIGIN	CORS allowed origin	http://localhost:3000
📡 API Endpoints
Authentication
POST /api/v1/auth/register - Register new user

POST /api/v1/auth/login - Login user

GET /api/v1/auth/me - Get user profile

PUT /api/v1/auth/updateprofile - Update profile

Products
GET /api/v1/products - Get all products

GET /api/v1/products/:id - Get single product

POST /api/v1/products - Create product (admin)

PUT /api/v1/products/:id - Update product (admin)

DELETE /api/v1/products/:id - Delete product (admin)

Cart
GET /api/v1/cart - Get cart

POST /api/v1/cart - Add to cart

PUT /api/v1/cart/:productId - Update cart item

DELETE /api/v1/cart/:productId - Remove from cart

DELETE /api/v1/cart - Clear cart

Orders
POST /api/v1/orders - Create order

GET /api/v1/orders - Get user orders

GET /api/v1/orders/:id - Get order details

PUT /api/v1/orders/:id/cancel - Cancel order

🧪 Testing
Run tests:

bash
npm test
Run tests in watch mode:

bash
npm test:watch
