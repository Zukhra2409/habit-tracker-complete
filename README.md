# 🎯 Habit Tracker

A full-stack habit tracking application built with Node.js, Express, MongoDB, and vanilla JavaScript.

![Habit Tracker](https://via.placeholder.com/800x400?text=Habit+Tracker+Screenshot)

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)

---

## 🌟 Project Overview

Habit Tracker is a web application that helps users build and maintain positive habits. Users can:

- Create and manage daily habits
- Track progress with streaks and completion counts
- Organize habits by categories (Health, Mind, Work, etc.)
- Filter habits by time of day (Morning, Afternoon, Evening)
- Update their profile information
- Use dark/light theme modes

---

## ✨ Features

### Authentication & Security
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes with middleware
- ✅ Role-based access control (User, Premium, Admin)

### Habit Management
- ✅ Create, read, update, and delete habits
- ✅ Mark habits as complete/incomplete
- ✅ Track daily progress and streaks
- ✅ Filter by category and time of day
- ✅ Archive habits

### User Experience
- ✅ Responsive design (mobile & desktop)
- ✅ Dark/Light theme toggle
- ✅ Real-time validation
- ✅ Toast notifications
- ✅ Clean and modern UI

---

## 🛠 Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcrypt.js** - Password hashing
- **Joi** - Data validation
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with custom properties
- **Vanilla JavaScript** - No frameworks
- **Fetch API** - HTTP requests

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/habit-tracker.git
cd habit-tracker
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Configure environment variables**

Create a `.env` file in the `backend` directory:

```env
# MongoDB Connection
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/habittracker?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this

# Server Configuration
PORT=5002
NODE_ENV=development

# Client URL
CLIENT_URL=http://localhost:5002
```

**Important:** Replace `MONGO_URI` with your actual MongoDB Atlas connection string.

4. **Start the server**
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

5. **Access the application**

Open your browser and navigate to:
```
http://localhost:5002
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5002/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "username": "john",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### User Endpoints (Protected)

> **Note:** All user endpoints require `Authorization: Bearer <token>` header

#### Get User Profile
```http
GET /api/users/profile
```

**Headers:**
```
Authorization: Bearer <your-token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john",
    "email": "john@example.com",
    "role": "user",
    "avatar": "",
    "bio": "",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Update User Profile
```http
PUT /api/users/profile
```

**Headers:**
```
Authorization: Bearer <your-token>
```

**Request Body:**
```json
{
  "username": "john_updated",
  "email": "john_new@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_updated",
    "email": "john_new@example.com",
    ...
  }
}
```

---

### Habit Endpoints (Protected)

> **Note:** All habit endpoints require `Authorization: Bearer <token>` header

#### Get All Habits
```http
GET /api/habits
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "habits": [
    {
      "_id": "507f191e810c19729de860ea",
      "title": "Morning Meditation",
      "description": "10 minutes of breathing exercises",
      "area": "Mind",
      "timeOfDay": "Morning",
      "targetPerDay": 1,
      "icon": "moon",
      "todayCount": 1,
      "streakDays": 7,
      "lastDoneDate": "2024-01-01T08:00:00.000Z",
      "archived": false,
      "user": "507f1f77bcf86cd799439011",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T08:00:00.000Z"
    }
  ]
}
```

#### Get Single Habit
```http
GET /api/habits/:id
```

**Response (200):**
```json
{
  "success": true,
  "habit": {
    "_id": "507f191e810c19729de860ea",
    "title": "Morning Meditation",
    ...
  }
}
```

#### Create Habit
```http
POST /api/habits
```

**Request Body:**
```json
{
  "title": "Drink Water",
  "description": "Drink 8 glasses of water",
  "area": "Health",
  "timeOfDay": "Morning",
  "targetPerDay": 8,
  "icon": "droplet"
}
```

**Response (201):**
```json
{
  "success": true,
  "habit": {
    "_id": "507f191e810c19729de860ea",
    "title": "Drink Water",
    ...
  }
}
```

#### Update Habit
```http
PUT /api/habits/:id
```

**Request Body (General Update):**
```json
{
  "title": "Drink More Water",
  "targetPerDay": 10
}
```

**Request Body (Mark as Done - Increment):**
```json
{
  "delta": 1
}
```

**Request Body (Undo - Decrement):**
```json
{
  "delta": -1
}
```

**Response (200):**
```json
{
  "success": true,
  "habit": {
    "_id": "507f191e810c19729de860ea",
    "todayCount": 5,
    "streakDays": 8,
    ...
  }
}
```

#### Delete Habit
```http
DELETE /api/habits/:id
```

**Response (200):**
```json
{
  "success": true,
  "data": {}
}
```

---

### Error Responses

All endpoints may return the following error responses:

**400 Bad Request:**
```json
{
  "success": false,
  "message": "Validation error message"
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

**404 Not Found:**
```json
{
  "success": false,
  "message": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## 📸 Screenshots

### 1. Register Page
![Register Page](https://via.placeholder.com/800x500?text=Register+Page)

**Features:**
- Username, email, and password validation
- Real-time error messages
- Link to login page
- Theme toggle

---

### 2. Login Page
![Login Page](https://via.placeholder.com/800x500?text=Login+Page)

**Features:**
- Email and password authentication
- Form validation
- Error handling
- Responsive design

---

### 3. Habits Dashboard
![Habits Dashboard](https://via.placeholder.com/800x500?text=Habits+Dashboard)

**Features:**
- List/Grid view toggle
- Search functionality
- Filter by time of day and category
- Quick actions (Complete, Undo, Delete)
- Habit progress indicators
- Streak tracking

---

### 4. Create/Edit Habit
![Create Habit](https://via.placeholder.com/800x500?text=Create+Habit+Form)

**Features:**
- Habit title and description
- Category selection
- Time of day picker
- Target per day counter
- Icon selector
- Archive option

---

### 5. User Profile
![User Profile](https://via.placeholder.com/800x500?text=User+Profile)

**Features:**
- View account details
- Update username and email
- See account creation date
- Role display

---

### 6. Dark Theme
![Dark Theme](https://via.placeholder.com/800x500?text=Dark+Theme)

**Features:**
- Beautiful gradient background
- Glassmorphism effects
- High contrast for readability
- Smooth transitions

---

## 📁 Project Structure

```
habit-tracker/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── habitController.js    # Habit CRUD operations
│   │   └── userController.js     # User profile operations
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification & RBAC
│   │   └── errorMiddleware.js    # Error handling
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Habit.js              # Habit schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── habitRoutes.js        # Habit endpoints
│   │   └── userRoutes.js         # User endpoints
│   ├── utils/
│   │   └── validators.js         # Joi validation schemas
│   ├── app.js                    # Express app setup
│   ├── server.js                 # Server entry point
│   ├── .env                      # Environment variables
│   └── package.json              # Dependencies
│
├── public/
│   ├── assets/
│   │   ├── styles.css            # Global styles
│   │   ├── app.js                # Main frontend logic
│   │   ├── auth-pages.js         # Login/Register logic
│   │   ├── form.js               # Habit form logic
│   │   ├── habits.js             # Habits page logic
│   │   └── profile.js            # Profile page logic
│   ├── index.html                # Landing page
│   ├── login.html                # Login page
│   ├── register.html             # Registration page
│   ├── habits.html               # Habits dashboard
│   ├── habit-form.html           # Create/Edit habit
│   └── profile.html              # User profile
│
└── README.md                     # This file
```

---

## 🔒 Security Features

1. **Password Hashing:** All passwords are hashed using bcrypt before storage
2. **JWT Authentication:** Secure token-based authentication with 7-day expiry
3. **Protected Routes:** Middleware verifies tokens before accessing protected resources
4. **Role-Based Access:** Different permission levels (user, premium, admin)
5. **Input Validation:** Joi validation on all user inputs
6. **CORS Protection:** Configured CORS policy
7. **Error Handling:** Centralized error handling with appropriate status codes

---

## 🎨 Design Features

- **Responsive Design:** Works on mobile, tablet, and desktop
- **Theme Support:** Light and dark modes
- **Modern UI:** Glassmorphism and gradient effects
- **Accessibility:** Proper contrast ratios and semantic HTML
- **Smooth Animations:** Toast notifications and transitions

---

## 🧪 Testing

Test the API using the included test script:

```bash
cd backend
node test-api.js
```

This will:
1. Register a new user
2. Create a habit
3. List all habits
4. Update a habit (mark as done)
5. Delete a habit

---

## 🚀 Deployment

### Deploy to Render (Recommended)

1. Create account on [Render.com](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Set environment variables in Render dashboard:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
5. Deploy!

### Deploy to Railway

1. Create account on [Railway.app](https://railway.app)
2. Create new project from GitHub
3. Add environment variables
4. Deploy automatically

---

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET` | Secret key for JWT signing | `your-random-secret-key` |
| `PORT` | Server port | `5002` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5002` |

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Icons from Emoji
- Design inspiration from modern habit tracking apps
- MongoDB Atlas for database hosting
- Render/Railway for deployment

---

## 📮 Contact & Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Email: support@habittracker.com
- Join our Discord: [link]

---

**Happy habit tracking! 🎯**
