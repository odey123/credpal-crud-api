# CredPal CRUD API

A RESTful CRUD API built with Node.js, Express, TypeScript, MongoDB, and JWT Authentication.

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod (type-safe schema validation)
- **Security**: bcrypt for password hashing

## Project Structure

```
src/
├── config/         # Database configuration
├── controllers/    # Route handlers
├── middleware/     # Auth & validation middleware
├── models/         # Mongoose schemas
├── routes/         # API routes
├── schemas/        # Zod validation schemas
├── types/          # TypeScript interfaces
├── utils/          # Helper functions
├── app.ts          # Express app setup
└── server.ts       # Entry point
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
# Copy .env.example to .env and update values
cp .env.example .env
```

3. Start the development server:
```bash
npm run dev
```

4. For production:
```bash
npm run build
npm start
```

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and get JWT token |

### Products (Protected - Requires JWT)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/products` | Create a new product |
| GET | `/products` | Get all products (with pagination) |
| GET | `/products/:id` | Get a product by ID |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Postman Setup Guide

### 1. Create a New Collection
- Open Postman and create a new collection named "CredPal CRUD API"

### 2. Set Up Environment Variables
Create a new environment with:
- `baseUrl`: `http://localhost:5000/api`
- `token`: (leave empty, will be set after login)

### 3. Configure Requests

#### Register User
- **Method**: POST
- **URL**: `{{baseUrl}}/auth/register`
- **Body** (raw JSON):
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
- **Method**: POST
- **URL**: `{{baseUrl}}/auth/login`
- **Body** (raw JSON):
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Tests** (to auto-save token):
```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    pm.environment.set("token", response.data.token);
}
```

#### Create Product
- **Method**: POST
- **URL**: `{{baseUrl}}/products`
- **Headers**: `Authorization: Bearer {{token}}`
- **Body** (raw JSON):
```json
{
  "name": "iPhone 15 Pro",
  "description": "Latest Apple smartphone with A17 chip and titanium design",
  "price": 999.99,
  "category": "Electronics",
  "quantity": 50
}
```

#### Get All Products
- **Method**: GET
- **URL**: `{{baseUrl}}/products?page=1&limit=10`
- **Headers**: `Authorization: Bearer {{token}}`

#### Get Product by ID
- **Method**: GET
- **URL**: `{{baseUrl}}/products/:id`
- **Headers**: `Authorization: Bearer {{token}}`

#### Update Product
- **Method**: PUT
- **URL**: `{{baseUrl}}/products/:id`
- **Headers**: `Authorization: Bearer {{token}}`
- **Body** (raw JSON):
```json
{
  "price": 899.99,
  "quantity": 45
}
```

#### Delete Product
- **Method**: DELETE
- **URL**: `{{baseUrl}}/products/:id`
- **Headers**: `Authorization: Bearer {{token}}`

### 4. Authorization Setup (Alternative)
Instead of adding headers manually, you can:
1. Go to Collection settings → Authorization
2. Select "Bearer Token"
3. Set Token to `{{token}}`
4. All requests will inherit this authorization

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please enter a valid email"
    }
  ]
}
```

## Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Input Validation**: Zod schemas for type-safe validation
- **Error Handling**: Centralized error middleware
- **Pagination**: Built-in pagination for list endpoints
- **Authorization**: Users can only modify their own products

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production server
