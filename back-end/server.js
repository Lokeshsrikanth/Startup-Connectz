const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const userRoutes = require('./routes/user/user');
const contactFormRoutes = require('./routes/user/contactForm');
//const gstRoutes = require('./routes/user/gstRoutes');
const certificateRoutes = require('./routes/user/certificateRoutes');
const investorRoutes = require('./routes/user/investorRoutes');
const startupRoutes = require("./routes/user/startupRoutes");
//const individualRoutes = require('./routes/user/individualRoutes');
const mentorRoutes = require('./routes/user/mentorRoutes');
//const ideaRoutes = require("./routes/user/idea");


dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Route middlewares
app.use('/api/users', userRoutes);
app.use('/api/contact', contactFormRoutes);
//app.use('/api/gst', gstRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/investors', investorRoutes);
app.use("/api/startups", startupRoutes);
app.use("/api/mentors", mentorRoutes);
//app.use('/api/individual', individualRoutes);
//app.use("/api/idea", ideaRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


console.log("check")