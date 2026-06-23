// Configuration and Constants
const config = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:5173",
};

const TOKEN_EXPIRY = {
  ACCESS: process.env.ACCESS_TOKEN_EXPIRY || "10s",
  REFRESH: process.env.REFRESH_TOKEN_EXPIRY || "1m",
};

const HTTP_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_ERROR: 500,
};

const ERROR_MESSAGES = {
  USER_NOT_FOUND: "User not found",
  INVALID_CREDENTIALS: "Invalid credentials",
  EMAIL_EXISTS: "Email already exists",
  NO_TOKEN: "No token provided",
  INVALID_TOKEN: "Invalid token",
  SERVER_ERROR: "Server error",
  MISSING_FIELDS: "Missing required fields",
  WEAK_PASSWORD: "Password must be at least 6 characters",
  INVALID_EMAIL: "Invalid email format",
};

const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: "Login successful",
  REGISTER_SUCCESS: "User registered successfully",
  TOKEN_REFRESHED: "Token refreshed successfully",
  PROFILE_RETRIEVED: "Profile retrieved successfully",
};

module.exports = {
  config,
  TOKEN_EXPIRY,
  HTTP_CODES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
};
