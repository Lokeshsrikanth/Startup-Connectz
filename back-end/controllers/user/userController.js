const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require('../../models/user/user');  // Adjust the path to point correctly
const Startup = require("../../models/user/Startup");
const Mentor = require("../../models/user/Mentor");
const Investor = require("../../models/user/Investor");
const crypto = require("crypto");

const  sendEmail  = require("../../utils/sendEmail");

const JWT_SECRET = process.env.JWT_SECRET || "a718bcb1b57b40f14d4f20ef5eec3f47dfc19d484b190d4407e9040e2e3dc61b0d02c1aa389337eb78627c955b7b483a69f745065a15e56e58123ca76b8de94d";

const registerUser = async (req, res) => {
  const { name, email, password, userType, ...otherFields } = req.body;

  try {
    if (!userType || !["Startup", "Mentor", "Investor"].includes(userType)) {
      return res.status(400).json({ message: "Invalid or missing user type." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      userType,
      ...otherFields,
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully!" });
  } catch (error) {
    console.error("Registration error:", error.message);
    res.status(500).json({ message: "Server error, please try again later." });
  }
};
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: user._id, userType: user.userType },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      token,
      userType: user.userType,
      message: "Login successful!",
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Server error, please try again later." });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  // Input validation
  if (!email || !validator.isEmail(email)) {
    return res.status(400).json({ message: "Please provide a valid email address." });
  }

  try {
    // Check if the user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Generate a unique reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Hash the token for storing securely in DB
    const resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");

    // Set expiration for the token (1 hour)
    const resetPasswordExpire = Date.now() + 3600 * 1000;

    // Update user with the reset token and expiration time
    user.resetPasswordToken = resetPasswordToken;
    user.resetPasswordExpire = resetPasswordExpire;
    await user.save();

    // Create a reset URL
    const resetURL = `${req.protocol}://${req.get("host")}/api/v1/users/reset-password/${resetToken}`;

    // Send password reset email
    await sendEmail({
      email,
      subject: "Password Reset Request",
      message: `You are receiving this email because you requested to reset your password. Click the link below to reset your password:\n\n${resetURL}\n\nIf you did not request this, please ignore this email.`,
    });

    res.status(200).json({ message: "Password reset link sent to your email." });
  } catch (error) {
    console.error("Error in forgotPassword:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// Reset Password
const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  try {
    // Hash the token to compare with the stored hash
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // Find the user with the matching token
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() }, // Ensure token is not expired
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired reset token." });
    }

    // Hash the new password and update the user
    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.status(200).json({ message: "Password reset successfully." });
  } catch (error) {
    console.error("Error in resetPassword:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};


const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).lean();
    if (!user) return res.status(404).json({ message: "User not found." });

    // Dynamically populate based on userType
    const populatedUser = await User.findById(req.userId).populate(user.userType.toLowerCase());

    let profileData = { user: populatedUser };

    switch (user.userType) {
      case "Startup":
        profileData.startup = populatedUser.startup;
        break;
      case "Mentor":
        profileData.mentor = populatedUser.mentor;
        break;
      case "Investor":
        profileData.investor = populatedUser.investor;
        break;
    }

    res.status(200).json(profileData);
  } catch (error) {
    console.error("Error fetching profile:", error.message);
    res.status(500).json({ message: "Server error." });
  }
};

// Get User Dashboard
const getUserDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("name email");
    if (!user) return res.status(404).json({ message: "User not found." });

    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user details:", error.message);
    res.status(500).json({ message: "Server error." });
  }
};

const getStartupProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("startup");
    if (!user) return res.status(404).json({ message: "User not found." });

    let startup = user.startup;
    if (!startup) {
      startup = await Startup.findOne({ email: user.email });
    }

    const startupProfileData = {
      user: {
        name: user.name || "N/A",
        email: user.email || "N/A",
        createdAt: user.createdAt ? user.createdAt.toLocaleDateString() : "N/A",
      },
      startup: startup
        ? {
            startupName: startup.startupName || "N/A",
            funding: startup.funding || "Unknown",
            stage: startup.stage || "N/A",
            brief: startup.brief || "N/A",
            mobile: startup.mobile || "N/A", // Get mobile from startup
            state: startup.state || "N/A",
            city: startup.city || "N/A",
            industry: startup.industry || "N/A",
            sector: startup.sector || "N/A",
            entityNature: startup.entityNature || "N/A",
             udyogAadhaar: startup.udyogAadhaar || "N/A",
            interestAreas: startup.interestAreas || {},
            website: startup.website || "N/A",
            appLink: startup.appLink || "N/A",
          }
        : null,
    };

    res.status(200).json(startupProfileData);
  } catch (error) {
    console.error("Error fetching profile data:", error.message);
    res.status(500).json({ message: "Server error." });
  }
};
const getMentorProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("mentor");
    if (!user) return res.status(404).json({ message: "User not found." });

    let mentor = user.mentor;
    if (!mentor) {
      mentor = await Mentor.findOne({ email: user.email });
    }

    const mentorProfileData = {
      user: {
        name: user.name || "N/A",
        email: user.email || "N/A",
        createdAt: user.createdAt ? user.createdAt.toLocaleDateString() : "N/A",
      },
      mentor: mentor
        ? {
            mentorName: mentor.mentorName || "N/A",
            mobile: mentor?.mobile || "N/A", // Get mobile from mentor
            network: mentor.network || "N/A",
            tieEmail: mentor.tieEmail || "N/A",
            password: mentor.password ? "********" : "N/A",
            description: mentor.description || "N/A",
            file: mentor.file || "N/A",
            activeMonths: mentor.activeMonths || "Unknown",
            interest: mentor.interest || "N/A",
            industry: mentor.industry || "N/A",
            sectors: mentor.sectors || "N/A",
            stages: mentor.stages || "N/A",
            brief: mentor.brief || "N/A",
            city:mentor.city || "N/A",
            state: mentor.state || "N/A",
            successStories: mentor.successStories || false,
            startupName: mentor.startupName || "N/A",
            websiteLink: mentor.websiteLink || "N/A",
            hubProfileLink: mentor.hubProfileLink || "N/A",
            successbrief: mentor.successbrief || "N/A",
          }
        : null,
    };

    res.status(200).json(mentorProfileData);
  } catch (error) {
    console.error("Error fetching mentor profile data:", error.message);
    res.status(500).json({ message: "Server error." });
  }
};

const getInvestorProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("investor");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    let investor = user.investor || await Investor.findOne({ "contactInfo.email": user.email });

    const investorProfileData = {
      user: {
        name: user.name || "N/A",
        email: user.email || "N/A",
        mobile: user.mobile || "N/A",
        createdAt: user.createdAt ? user.createdAt.toISOString() : "N/A",
      },
      investor: investor
        ? {
            contactInfo: {
              name: investor.contactInfo?.name || "N/A",
              email: investor.contactInfo?.email || "N/A",
              phone: investor.contactInfo?.phone || "N/A",
              location: investor.contactInfo?.location || "N/A",
            },
            category: investor.category || "N/A",
            interest: {
              investmentAmount: investor.interest?.investmentAmount || "N/A",
              focusAreas: investor.interest?.focusAreas || ["N/A"],
              investmentStage: investor.interest?.investmentStage || "N/A",
              investmentLevel: investor.interest?.investmentLevel || "N/A",
            },
            profilePicture: investor.profilePicture || null,
            createdAt: investor.createdAt ? investor.createdAt.toISOString() : "N/A",
          }
        : "No investor profile found",
    };

    return res.status(200).json(investorProfileData);
  } catch (error) {
    console.error("Error fetching investor profile:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

// Update user profile data
const updateProfile = async (req, res) => {
  const userId = req.user.id;
  const userType = req.user.userType;

  const {
    email,
    mobile,
    website,
    appLink,
    industry,
    state,
    city,
  } = req.body;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.email = email || user.email;
    await user.save();

    if (userType === 'Startup') {
      const startupProfile = await Startup.findOneAndUpdate(
        { user: userId },
        { mobile, website, appLink, industry, state, city },
        { new: true, upsert: true }
      );
      return res.json({ message: 'Startup profile updated', startup: startupProfile });
    } else if (userType === 'Mentor') {
      const mentorProfile = await Mentor.findOneAndUpdate(
        { user: userId },
        { mobile, websiteLink: website, hubProfileLink: appLink, industry, state, city },
        { new: true, upsert: true }
      );
      return res.json({ message: 'Mentor profile updated', mentor: mentorProfile });
    }

    res.status(400).json({ message: 'Invalid user type' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserDashboard,
  getStartupProfile,
  getMentorProfile,
  getInvestorProfile,
  getUserProfile,
  forgotPassword,
  updateProfile,
  resetPassword,
};
