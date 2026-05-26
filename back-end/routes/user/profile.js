const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Startup = require("../models/Startup");

// Secret key for JWT (ensure it's stored securely in environment variables)
const JWT_SECRET = "a718bcb1b57b40f14d4f20ef5eec3f47dfc19d484b190d4407e9040e2e3dc61b0d02c1aa389337eb78627c955b7b483a69f745065a15e56e58123ca76b8de94d";

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "Access denied. No token provided." });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id; // Extract user ID from token
    next();
  } catch (error) {
    res.status(400).json({ message: "Invalid token." });
  }
};

// Dashboard route to fetch user profile data
router.get("/profile", verifyToken, async (req, res) => {
  try {
    // Fetch user data
    const user = await User.findById(req.userId).populate("startup");
    if (!user) return res.status(404).json({ message: "User not found." });

    // If no startup reference exists on the user, try to find startup by email
    let startup = user.startup;
    if (!startup) {
      startup = await Startup.findOne({ email: user.email });
    }

    // Construct the profile response data
    const profileData = {
      user: {
        name: user.name || "N/A",
        email: user.email || "N/A",
        mobile: user.mobile || "N/A",
        createdAt: user.createdAt ? user.createdAt.toLocaleDateString() : "N/A",
      },
      startup: startup
        ? {
            startupName: startup.startupName || "N/A",
            funding: startup.funding || "Unknown",
            stage: startup.stage || "N/A",
            brief: startup.brief || "N/A",
            location: `${startup.city || "N/A"}, ${startup.state || "N/A"}`,
            industry: startup.industry || "N/A",
            sector: startup.sector || "N/A",
            entityNature: startup.entityNature || "N/A",
            udyogAadhaar: startup.udyogAadhaar || "N/A",
            interestAreas: startup.interestAreas || {},
          }
        : null,
    };

    res.status(200).json(profileData);
  } catch (error) {
    console.error("Error fetching profile data:", error.message);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;
