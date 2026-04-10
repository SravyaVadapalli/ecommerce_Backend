# E-commerce API Documentation

## Base URL



## Authentication
Most endpoints require JWT authentication. Include the token in the Authorization header:


## Endpoints

### Authentication

#### Register User
```http
POST /auth/register


{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}


POST /auth/login

GET /auth/me


GET /products?page=1&limit=10&category=Electronics&sort=price_asc