// Frontend constants
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export const HTTP_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  CONFLICT: 409,
  INTERNAL_ERROR: 500,
};

export const ROUTES = {
  HOME: "/",
  LOGIN: "/",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
};

export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
};

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/register",
    LOGIN: "/login",
    LOGOUT: "/logout",
    REFRESH: "/refresh",
  },
  USER: {
    PROFILE: "/profile",
  },
};
