const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware")
const adminMiddleware = require("../middleware/adminMiddleware")
const { getAllUsers , deleteUser , changeRole , changePassword , forgotPassword , resetPassword , logout , logoutAll } = require("../controllers/userController"); 
const { changePasswordValidator } = require("../validators/authValidator");
const validateRequest = require("../middleware/validateRequest");


router.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    message: "Welcome Admin",
  });
});

router.delete("/:id", authMiddleware, adminMiddleware, deleteUser);

router.patch("/:id/role", authMiddleware, adminMiddleware, changeRole);

router.put("/change-password", authMiddleware, changePasswordValidator , validateRequest , changePassword);

router.get("/users", authMiddleware, adminMiddleware, getAllUsers);



module.exports = router ;