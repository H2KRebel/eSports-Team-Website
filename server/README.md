# Onic Esports Backend Server

Backend server for the Onic Esports website with MongoDB integration for order management.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the server directory:
```env
MONGODB_URI=mongodb://localhost:27017/onic-esports
PORT=3001
```

For MongoDB Atlas (cloud), use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/onic-esports
```

3. Make sure MongoDB is running:
   - Local: Install MongoDB and start the service
   - Cloud: Use MongoDB Atlas and get your connection string

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:3001`

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/orders` - Create a new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 3001)
