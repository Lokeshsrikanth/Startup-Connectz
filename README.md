# Startup Connectz

[![Website](https://img.shields.io/badge/Website-startupconnectz.com-blue?style=for-the-badge&logo=google-chrome&logoColor=white)](https://www.startupconnectz.com/)
[![React](https://img.shields.io/badge/React-19.0.0-blue?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

**[Startup Connectz](https://www.startupconnectz.com/)** is a premium, end-to-end digital ecosystem designed to connect budding startups, seasoned investors, domain-specific mentors, and individual innovators. The platform streamlines business validation, fundraising pitches, mentorship scheduling, and resource sharing to accelerate growth.

---

## 📖 Table of Contents
1. [Domain Knowledge & Features](#-domain-knowledge--features)
2. [Project Architecture](#-project-architecture)
3. [Technology Stack](#-technology-stack)
4. [Environment Configuration](#-environment-configuration)
5. [Getting Started](#%EF%B8%8F-getting-started)
6. [API Specifications](#-api-specifications)
7. [Licensing](#-licensing)

---

## 💡 Domain Knowledge & Features

Startup Connectz acts as an incubator and connector. It splits the core domain functionalities into five distinctive user roles:

### 🚀 1. Startups
- **Profile Building**: Create rich company profiles including pitch decks, fundraising requirements, industry focus, and financial details.
- **GST Verification**: Built-in verification mechanisms to check the authenticity of registered startups.
- **DPIIT Recognition**: Self-certification tools and guidance for getting recognized by the **Department for Promotion of Industry and Internal Trade (DPIIT)** to leverage tax exemptions and fast-track patent examinations.
- **Certificate Management**: Securely upload and showcase business licenses and recognition awards.

### 💼 2. Investors
- **Curated Matchmaking**: Filter startups based on industry categories (e.g., Healthcare, Energy, Financials, Information Technology).
- **Direct Connect**: Initiate secure conversations and review verified documents directly.
- **Transaction Details**: Track investment pipelines, offers, and premium membership benefits.

### 🎓 3. Mentors
- **Advisor Profiles**: Define expert fields, availability, and advisory terms.
- **Guidance Board**: Review and consult startups, providing feedback on their business models, pitches, and self-certification applications.

### 👤 4. Individuals (Ideators)
- **Idea Submission**: Submit raw innovative business concepts.
- **Incubator Connection**: Gain early feedback from mentors or find co-founders to form structured startup entities.

### 🛡️ 5. Admin Panel
- **User Management**: Approve or reject startup, mentor, and investor verifications.
- **System Control**: Manage categories, platform regulations, transaction records, and messages.

---

## 📂 Project Architecture

The project is structured as a decoupled monorepo:

```
startupconnect/
├── back-end/                # Node.js + Express REST API Server
│   ├── config/              # Database connection settings
│   ├── controllers/         # Request handling & business logic (admin/user)
│   ├── middleware/          # JWT Authentication & authorization filters
│   ├── models/              # MongoDB schemas (User, Startup, Mentor, Investor, Idea, etc.)
│   ├── routes/              # Express endpoint routing
│   ├── uploads/             # Storage for uploaded startup pitches/certificates
│   └── server.js            # Server entry point
├── front-end/               # React + Tailwind CSS client
│   ├── public/              # Public index pages and static assets
│   ├── src/                 # Client source code
│   │   ├── admin/           # Admin Dashboard pages and components
│   │   └── user/            # User Dashboard, landing pages, and interactive forms
│   └── tailwind.config.js   # Style design system definitions
└── package.json             # Root workspace settings
```

---

## 🛠️ Technology Stack

### Frontend Client
- **Core Library**: React (v19)
- **Styling & Theme**: Tailwind CSS & Styled Components (harmonized glassmorphism interfaces)
- **Carousels & Animation**: Swiper JS
- **Client Email System**: EmailJS integration

### Backend API Server
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database (ODM)**: MongoDB + Mongoose
- **Security**: JSON Web Tokens (JWT) & Bcrypt password hashing
- **File Processing**: Multer (handling multipart/form-data for uploads)
- **Mail Transporter**: Nodemailer

---

## ⚙️ Environment Configuration

Both modules require setup of local environment files. Rename the template files to configure:

### Backend Setup (`back-end/.env`)
Create a `.env` file inside the `back-end` directory following `back-end/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/StartupConnect
JWT_SECRET=your_jwt_secret_here
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-email-password
```

### Frontend Setup (`front-end/.env.admin` and `front-end/.env.user`)
Create appropriate configuration files depending on the execution mode:
- **Admin Build**: Configure `REACT_APP_IS_ADMIN=true` in `front-end/.env.admin`
- **User Build**: Configure `REACT_APP_IS_ADMIN=false` in `front-end/.env.user`

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Instance (Atlas or Local)

### 1. Install Workspace Dependencies
Install dependencies globally for the backend and frontend modules:
```bash
# Install backend packages
cd back-end
npm install

# Install frontend packages
cd ../front-end
npm install
```

### 2. Start Services

#### Run Backend Server
```bash
cd back-end
node server.js
```
The server will start running at `http://localhost:5000`.

#### Run Frontend Client
```bash
cd front-end
npm start
```
The application will launch on your default browser at `http://localhost:3000`.

---

## 📄 Licensing

Distributed under the MIT License. See `LICENSE` for more details.

---

*For platform updates, announcements, or help, visit [Startup Connectz](https://www.startupconnectz.com/).*
