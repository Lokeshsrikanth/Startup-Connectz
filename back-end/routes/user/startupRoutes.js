const express = require("express");
const multer = require("multer");
const path = require("path");
const startupController = require("../../controllers/user/startupController");

const router = express.Router();

// Configure Multer for file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

router.get("/startups", startupController.getAllStartups);
router.post("/register", upload.single("file"), startupController.createStartup);
router.get("/:id", startupController.getStartupById);
router.put("/:id", upload.single("file"), startupController.updateStartup);
router.delete("/:id", startupController.deleteStartup);

module.exports = router;
