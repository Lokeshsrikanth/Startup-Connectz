const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      minlength: 3, 
      maxlength: 50 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"] 
    },
    password: { 
      type: String, 
      required: true 
    }, // Hashed password
    userType: {
      type: String,
      enum: ["Startup", "Mentor", "Investor", "Admin"], // Define valid roles
      required: true,
      default: "Startup",
    },
    startup: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Startup", 
      required: false 
    },
    mentor: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Mentor", 
      required: false 
    },
    investor: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Investor", 
      required: false 
    },
    profileImage: { 
      type: String, 
      default: "/images/default-profile.png" // Default profile image
    },
    resetPasswordToken: { 
      type: String, 
      required: false 
    }, // For password reset
    resetPasswordExpires: { 
      type: Date, 
      required: false 
    }, // Token expiry
    profileCompleted: { 
      type: Boolean, 
      default: false 
    }, // Track profile completion
  },
  { timestamps: true } // Auto-add createdAt and updatedAt
);

module.exports = mongoose.model("User", userSchema);
