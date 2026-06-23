# JWT Authentication Project

A complete JWT-based authentication system with React frontend and Express backend.

## Project Structure

```
JWT/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   └── userController.js     # Auth controllers (login, register, profile, refresh)
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification middleware
│   ├── models/
│   │   └── user.js               # MongoDB User schema
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication routes
│   │   └── userRoutes.js         # User routes
│   ├── services/
│   │   └── tokenService.js       # JWT token generation & verification
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── server.js                 # Express server entry point
│
└── frontend/
    ├── src/
    │   ├── Components/
    │   │   └── Navbar.jsx
    │   ├── Services/
    │   │   └── api.js            # Axios instance with interceptors
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Dashboard.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    └── index.html
```

## Setup Instructions

### Backend Setup

1. Navigate to backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` file with:

   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   JWT_SECRET=yesyes
   JWT_REFRESH_SECRET=yesyesyes
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   Expected output: `server port is running at 5000`

### Frontend Setup

1. Navigate to frontend folder:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Expected: Available at `http://localhost:5173`

## API Endpoints

### Authentication Routes

| Method | Endpoint    | Description                      |
| ------ | ----------- | -------------------------------- |
| POST   | `/register` | Register new user                |
| POST   | `/login`    | Login user                       |
| POST   | `/refresh`  | Refresh access token             |
| GET    | `/profile`  | Get user profile (requires auth) |

### Request/Response Examples

**Register:**

```json
POST /register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
Response: { "message": "User Registered Successfully" }
```

**Login:**

```json
POST /login
{
  "email": "john@example.com",
  "password": "password123"
}
Response: {
  "message": "Login successful",
  "accessToken": "eyJhbGc..."
}
```

**Profile:**

```json
GET /profile
Headers: { "Authorization": "Bearer <accessToken>" }
Response: {
  "message": "welcome",
  "user": {
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

## Features

### Backend

- ✅ User registration with password hashing (bcryptjs)
- ✅ User login with JWT tokens
- ✅ Access token (10s expiry) & Refresh token (1m expiry)
- ✅ Protected routes with auth middleware
- ✅ Refresh token rotation
- ✅ Secure cookie storage for refresh tokens

### Frontend

- ✅ React Router navigation
- ✅ Form validation
- ✅ Error handling & display
- ✅ Axios interceptors for token management
- ✅ Auto token refresh on 401 response
- ✅ Secure token storage (localStorage)

## Authentication Flow

1. **Registration**: User creates account → password hashed → stored in DB
2. **Login**: User credentials verified → access + refresh tokens generated
3. **Request**: Frontend includes access token in Authorization header
4. **Refresh**: When access token expires, refresh token used to get new access token
5. **Protected Routes**: Auth middleware validates token before granting access

## Token Details

- **Access Token**: 10 seconds expiry - used for API requests
- **Refresh Token**: 1 minute expiry - stored in httpOnly cookie
- **Token Format**: Bearer token in Authorization header

## Frontend Components

### Login Page

- Email and password input
- Form validation
- Error messages display
- Link to register page

### Register Page

- Name, email, password inputs
- Form validation
- Error handling
- Redirect to login on success

### Dashboard

- Protected route (requires token)
- Display user profile
- Logout button
- Refresh token button

## Axios API Instance

The frontend uses a custom axios instance with interceptors:

- Auto-adds Authorization header from localStorage
- Auto-handles 401 responses by refreshing token
- Retries failed request with new token
- Configured for credentials (cookies)

## Environment Variables

### Backend (.env)

```
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/
PORT=5000
JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
```

## Troubleshooting

### Backend won't start

- Check MongoDB connection string in `.env`
- Ensure port 5000 is available
- Run: `npm install` to install dependencies

### Frontend can't connect to backend

- Ensure backend is running on port 5000
- Check CORS settings in `server.js`
- Verify baseURL in `src/Services/api.js`

### Login fails with 500 error

- Check backend console for error messages
- Verify user exists in database
- Check `.env` file has JWT_SECRET and JWT_REFRESH_SECRET

### Token expiration issues

- Access token expires every 10 seconds (by design for testing)
- Refresh token expires every 1 minute
- Frontend auto-refreshes token on 401 response

## Token Expiry Times (for Development)

Currently set for quick testing:

- Access Token: 10 seconds
- Refresh Token: 1 minute

For production, change in `backend/services/tokenService.js`:

```javascript
expiresIn: "15m",  // Access token
expiresIn: "7d",   // Refresh token
```
