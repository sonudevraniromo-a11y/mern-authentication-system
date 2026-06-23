const User = require("../models/User");
const bcrypt = require("bcryptjs");


exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password");
    
    res.json(users);
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    if (req.user.userId === req.params.id) {
      return res.status(400).json({
        message: "You cannot delete yourself",
      });
    }
    
    const user = await User.findByIdAndDelete(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    
    res.json({
      message: "User deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.changeRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    
    user.role = user.role === "admin" ? "user" : "admin";
    
    await user.save();
    
    res.json({
      message: "Role updated",
      user,
    });
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};


exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    
    if (!isMatch) {
      return res.status(400).json({
        message: "Old password incorrect",
      });
    }
    
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    user.password = hashedPassword;
    
    await user.save();
    
    res.json({
      message: "Password changed successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};
