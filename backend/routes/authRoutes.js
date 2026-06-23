const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/authController");
const {forgotPassword , resetPassword , verifyEmail , resendVerification , logout , logoutAll } = require("../controllers/authController")
const { loginLimiter } = require("../middleware/rateLimit");
const { registerValidator, loginValidator, forgotPasswordValidator, resetPasswordValidator } = require("../validators/authValidator");
const validateRequest = require("../middleware/validateRequest");
const authMiddleware = require("../middleware/authMiddleware")



authRouter.post("/login", loginLimiter , loginValidator , validateRequest , authController.login);
authRouter.post("/register", registerValidator, validateRequest, authController.register);
authRouter.post("/refresh", authController.refresh);
authRouter.post("/forgot-password", forgotPasswordValidator , validateRequest , forgotPassword);
authRouter.post("/reset-password/:token", resetPasswordValidator , validateRequest ,  resetPassword);
authRouter.get("/verify-email/:token", verifyEmail);
authRouter.post("/resend-verification", resendVerification);
authRouter.post("/logout-all", authMiddleware, logoutAll);
authRouter.post("/logout", authMiddleware, logout);

module.exports = authRouter;
