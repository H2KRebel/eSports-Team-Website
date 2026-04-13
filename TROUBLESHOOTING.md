# Troubleshooting Order Submission Errors

If you're getting "Failed to submit order" errors, follow these steps:

## 1. Check if Backend Server is Running

Open a terminal and run:
```bash
cd server
npm run dev
```

You should see:
```
Server is running on port 3001
Connected to MongoDB
```

If you see MongoDB connection errors, proceed to step 2.

## 2. Check MongoDB Connection

### Option A: Local MongoDB
- Make sure MongoDB is installed and running
- Check if MongoDB service is running:
  - Windows: Open Services and look for "MongoDB"
  - Mac/Linux: `sudo systemctl status mongod` or `brew services list`

### Option B: MongoDB Atlas (Cloud)
- Make sure your `.env` file has the correct connection string
- Format: `mongodb+srv://username:password@cluster.mongodb.net/onic-esports`
- Make sure your IP address is whitelisted in MongoDB Atlas

## 3. Verify Server is Accessible

Open your browser and go to:
```
http://localhost:3001/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Server is running",
  "database": "connected",
  "timestamp": "..."
}
```

If `database` shows "disconnected", MongoDB is not connected.

## 4. Check Browser Console

Open browser DevTools (F12) and check the Console tab for detailed error messages.

## 5. Common Issues

### Issue: "Cannot connect to server"
**Solution**: Make sure the backend server is running on port 3001

### Issue: "Database not connected"
**Solution**: 
- Check MongoDB is running
- Verify `.env` file has correct `MONGODB_URI`
- Check MongoDB connection string format

### Issue: CORS errors
**Solution**: The server already has CORS enabled, but if you see CORS errors, make sure the server is running

### Issue: Port already in use
**Solution**: Change the PORT in `.env` file or stop the process using port 3001

## 6. Test the API Directly

You can test the order endpoint using curl or Postman:

```bash
curl -X POST http://localhost:3001/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"id": 1, "name": "Test", "price": 10, "quantity": 1}],
    "shippingInfo": {
      "firstName": "Test",
      "lastName": "User",
      "email": "test@example.com",
      "phone": "1234567890",
      "address": "123 Test St",
      "city": "Test City",
      "state": "TS",
      "zipCode": "12345",
      "country": "USA"
    },
    "total": 10
  }'
```

## Quick Fix Checklist

- [ ] Backend server is running (`cd server && npm run dev`)
- [ ] MongoDB is running (local or Atlas)
- [ ] `.env` file exists in `server/` directory
- [ ] `MONGODB_URI` in `.env` is correct
- [ ] Port 3001 is not blocked by firewall
- [ ] Browser console shows detailed error (check DevTools)
