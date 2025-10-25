# E-Commerce Backend API

Express.js backend server with MongoDB integration.

## Quick Start

```bash
# Install dependencies
npm install

# Create .env file with your configuration
cp .env.example .env

# Seed database with sample products
node seed.js

# Start server
npm start

# Development mode (with auto-restart)
npm run dev
```

## Environment Variables

Create a `.env` file in this directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
```

## API Testing

You can test the API using:
- **Postman** - Import and test endpoints
- **Thunder Client** (VS Code extension)
- **cURL** commands

### Example Requests

**Register User:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

**Get Products:**
```bash
curl http://localhost:3000/api/products
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## MongoDB Setup

### Local MongoDB
1. Install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. Use `mongodb://localhost:27017/ecommerce` in .env

### MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Add to .env: `mongodb+srv://username:password@cluster.mongodb.net/ecommerce`

## File Structure

```
backend/
├── models/          # Mongoose schemas
├── routes/          # API route handlers
├── middleware/      # Authentication middleware
├── server.js        # Main server file
├── seed.js          # Database seeding script
└── package.json     # Dependencies
```

## Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `node seed.js` - Populate database with sample data

## API Documentation

See main README.md for complete API endpoint documentation.

