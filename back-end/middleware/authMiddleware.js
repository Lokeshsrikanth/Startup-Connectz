// authMiddleware.js
const jwt = require("jsonwebtoken");

const JWT_SECRET = "a718bcb1b57b40f14d4f20ef5eec3f47dfc19d484b190d4407e9040e2e3dc61b0d02c1aa389337eb78627c955b7b483a69f745065a15e56e58123ca76b8de94d";

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "Access denied. No token provided." });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id; // Attach the user ID to the request object
    next();
  } catch (error) {
    res.status(400).json({ message: "Invalid token." });
  }
};

module.exports = verifyToken;
