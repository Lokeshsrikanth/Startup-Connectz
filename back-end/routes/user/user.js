const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  updateProfile,
  getUserDashboard,
  getStartupProfile,
  getMentorProfile,
  getInvestorProfile,
  
  getUserProfile
} =  require('../../controllers/user/userController');

const verifyToken = require("../../middleware/authMiddleware");

// Register Route
router.post("/register", registerUser);

// Login Route
router.post("/login", loginUser);

// Forget password
router.post("/forgot-password", forgotPassword);

// Reset password
router.post("/reset-password/:token", resetPassword);

// Dashboard Route
router.get("/dashboard", verifyToken, getUserDashboard);

// Profile Routes
router.get("/startup-profile", verifyToken, getStartupProfile);
router.get("/investor-profile", verifyToken, getInvestorProfile);
router.get("/mentor-profile", verifyToken, getMentorProfile);
router.get("/profile", verifyToken, getUserProfile);
router.put("/update-startup-profile", verifyToken, updateProfile);
router.put("/update-mentor-profile", verifyToken, updateProfile);

module.exports = router;
