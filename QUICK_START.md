# Quick Start Checklist

## ✅ Completed Fixes

### Backend (/backend)

- [x] Fixed `server.js` - converted ES6 imports to CommonJS requires
- [x] Fixed `controllers/userController.js` - added all required functions (login, register, refresh, profile)
- [x] Fixed `middleware/authMiddleware.js` - converted to CommonJS
- [x] Fixed `routes/authRoutes.js` - proper Express router setup
- [x] Created `routes/userRoutes.js` - profile route
- [x] `.env` file configured with JWT secrets

### Frontend (/frontend)

- [x] Fixed `src/pages/Login.jsx` - using api instance
- [x] Fixed `src/pages/Register.jsx` - using api instance
- [x] Fixed `src/pages/Dashboard.jsx` - fixed API calls
- [x] `src/Services/api.js` - axios interceptors configured

## 🚀 How to Run

### Step 1: Start Backend

```bash
cd backend
npm start
```

Expected: `server port is running at 5000`

### Step 2: Start Frontend

```bash
cd frontend
npm run dev
```

Expected: `Local: http://localhost:5173`

### Step 3: Test the Flow

1. Go to `http://localhost:5173`
2. Click "Register" - create new account
3. Fill in: Name, Email, Password
4. Click "Register"
5. You'll be redirected to Login page
6. Login with your credentials
7. You should see Dashboard with your name
8. Click "Refresh Token" - token will refresh
9. Click "LogOut" - back to login

## 🔍 Testing Individual Endpoints

Use any API client (Postman, Thunder Client, curl)

### Test Register

```bash
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"123456"}'
```

### Test Login

```bash
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```

### Test Profile (replace TOKEN with actual token)

```bash
curl http://localhost:5000/profile \
  -H "Authorization: Bearer TOKEN"
```

### Test Refresh

```bash
curl -X POST http://localhost:5000/refresh \
  -H "Cookie: refreshToken=YOUR_REFRESH_TOKEN"
```

## 📝 What's Included

### Backend Features

- ✅ User registration with bcrypt password hashing
- ✅ Login with JWT token generation
- ✅ Access token (10s) and refresh token (1m) generation
- ✅ Protected routes with auth middleware
- ✅ Token refresh endpoint
- ✅ User profile endpoint
- ✅ Error handling and validation
- ✅ CORS configured for frontend

### Frontend Features

- ✅ React Router for navigation
- ✅ Login page with form validation
- ✅ Register page with error handling
- ✅ Dashboard (protected route)
- ✅ Axios interceptors for automatic token management
- ✅ Auto token refresh on 401
- ✅ Logout functionality

## 🐛 Troubleshooting

### Backend won't start?

Check these in order:

1. MongoDB connection: Is MONGO_URI correct in `.env`?
2. Dependencies: Run `npm install` in backend folder
3. Port 5000: Is it already in use? Change PORT in `.env`
4. Environment: Is `.env` file in backend root directory?

### Frontend can't connect?

Check these:

1. Is backend running on port 5000?
2. Check browser console (F12) for errors
3. Network tab - verify requests going to localhost:5000
4. Check CORS: origin should be "http://localhost:5173"

### Login fails?

1. Check backend console for detailed error
2. Try registering again with new email
3. Check if user exists in MongoDB
4. Verify JWT_SECRET in `.env` matches

### Token issues?

1. Check localStorage in browser DevTools (F12)
2. Token should update every 10 seconds
3. Refresh button manually refreshes token
4. Check if refresh token cookie is set (httpOnly)

## 📊 Token Timeline

For testing purposes:

- Access token: expires in 10 seconds
- Refresh token: expires in 1 minute
- Auto-refresh: happens automatically when token expires
- Manual refresh: click "Refresh Token" button on dashboard

For production, change expiresIn in `backend/services/tokenService.js`

## 🔐 Security Notes

- ✅ Passwords hashed with bcryptjs (10 rounds)
- ✅ Refresh tokens stored in httpOnly cookies
- ✅ Access tokens in localStorage
- ✅ Auth middleware validates all protected routes
- ✅ CORS configured to only accept frontend origin
- ✅ Token validation on every request

## 📁 File Structure Summary

```
backend/
├── server.js           ← Main entry point (start here)
├── controllers/        ← Business logic
├── middleware/         ← Auth validation
├── models/             ← Database schemas
├── services/           ← Token generation
├── routes/             ← API endpoints
├── config/             ← DB connection
└── .env                ← Configuration

frontend/
├── src/
│   ├── pages/          ← Login, Register, Dashboard
│   ├── Services/       ← API calls (api.js)
│   ├── App.jsx         ← Routes
│   └── main.jsx        ← Entry point
└── index.html
```

## ✨ Next Steps

1. ✅ Verify backend starts: `npm start` in backend folder
2. ✅ Verify frontend starts: `npm run dev` in frontend folder
3. ✅ Test registration: Create new account
4. ✅ Test login: Login with credentials
5. ✅ Test dashboard: See user profile
6. ✅ Test token refresh: Click refresh button
7. ✅ Test logout: Return to login page

---

**All systems are now set up and ready to go! Start the backend first, then the frontend.** 🎉
