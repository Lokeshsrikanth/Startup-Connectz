const mongoose = require('mongoose');

const investorSchema = new mongoose.Schema({
  contactInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String, required: true },
  },
  category: { type: String, required: true },
  interest: {
    investmentAmount: { type: String, required: true },
    focusAreas: { type: [String], required: true },
    investmentStage: { type: String, required: true },
    investmentLevel: { type: String, required: true },
  },
  profilePicture: { type: String }, // URL of the uploaded profile picture
}, { timestamps: true });

module.exports = mongoose.model('Investor', investorSchema);
