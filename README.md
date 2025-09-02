# MERN Stack Authentication & Teacher Management System

A complete MERN (MongoDB, Express.js, React.js, Node.js) stack application featuring JWT-based authentication and teacher management with a 1-1 relationship between users and teachers.

## 🚀 Quick Start (Recommended)

### Option 1: Automated Setup
```bash
# Start backend (installs dependencies automatically)
node start-backend.js

# In another terminal, start frontend
node start-frontend.js
```

### Option 2: Manual Setup
Follow the detailed setup instructions below.

## Features

### Backend (Node.js + Express + MongoDB)
- ✅ JWT-based authentication (Register, Login, Logout)
- ✅ Protected API routes with middleware
- ✅ MongoDB with Mongoose ODM
- ✅ User and Teacher models with 1-1 relationship
- ✅ Single API endpoint to create both user and teacher records
- ✅ CORS enabled for frontend communication
- ✅ Input validation with express-validator
- ✅ Password hashing with bcryptjs
- ✅ Error handling middleware
- ✅ Rate limiting and security headers

### Frontend (React.js)
- ✅ React Router for navigation
- ✅ Context API for state management
- ✅ JWT token storage and automatic authentication
- ✅ Protected routes
- ✅ Responsive design with custom CSS
- ✅ Form validation with react-hook-form and yup
- ✅ Toast notifications
- ✅ Data tables for users and teachers
- ✅ CRUD operations for teachers
- ✅ Dashboard with statistics

## Database Schema

### Users Collection (auth_user equivalent)
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  isActive: Boolean,
  role: String (enum: ['user', 'teacher', 'admin']),
  createdAt: Date,
  updatedAt: Date
}
```

### Teachers Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', unique), // 1-1 relationship
  subject: String,
  department: String,
  experienceYears: Number,
  qualification: String,
  phone: String,
  address: String,
  salary: Number,
  hireDate: Date,
  specializations: [String],
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Teacher Routes (All Protected)
- `GET /api/teachers` - Get all teachers with pagination
- `GET /api/teachers/:id` - Get single teacher
- `POST /api/teachers` - Create teacher (creates both user and teacher records)
- `PUT /api/teachers/:id` - Update teacher
- `DELETE /api/teachers/:id` - Soft delete teacher

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern_auth_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=24h
```

4. Start MongoDB service (if running locally)

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

### 1. Register a New User
- Navigate to `http://localhost:3000/register`
- Fill in the registration form
- Upon successful registration, you'll be automatically logged in

### 2. Login
- Navigate to `http://localhost:3000/login`
- Enter your email and password
- Upon successful login, you'll be redirected to the dashboard

### 3. Dashboard
- View system statistics
- See recent teachers
- Navigate to different sections

### 4. Teacher Management
- Navigate to the Teachers page
- Click "Add Teacher" to create a new teacher (creates both user and teacher records)
- Edit or delete existing teachers
- View teacher details in a data table

### 5. User Management
- Navigate to the Users page
- View all users with their roles and status
- See user statistics

### 6. Profile
- View your user profile information
- See account status and security information

## Key Features Demonstrated

### 1. JWT Authentication
- Secure token-based authentication
- Automatic token refresh handling
- Protected routes on both frontend and backend

### 2. 1-1 Relationship Implementation
- User and Teacher models with foreign key relationship
- Single API endpoint creates both records atomically
- Proper data integrity with MongoDB references

### 3. MERN Stack Integration
- MongoDB for data persistence
- Express.js for REST API
- React.js for frontend UI
- Node.js for backend runtime

### 4. Modern React Patterns
- Functional components with hooks
- Context API for global state
- Custom hooks for authentication
- Form validation with react-hook-form

### 5. Security Best Practices
- Password hashing
- JWT token expiration
- CORS configuration
- Rate limiting
- Input validation
- Error handling

## Project Structure

```
mern-auth-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Teacher.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── teachers.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ProtectedRoute.js
│   │   │   └── TeacherForm.js
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Teachers.js
│   │   │   ├── Users.js
│   │   │   └── Profile.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   └── teacherService.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs for password hashing
- express-validator for input validation
- cors for cross-origin requests
- helmet for security headers
- express-rate-limit for rate limiting

### Frontend
- React.js (v18)
- React Router DOM for routing
- React Hook Form for form handling
- Yup for form validation
- Axios for HTTP requests
- React Toastify for notifications
- Lucide React for icons
- Context API for state management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. Registration Server Error
**Problem**: Getting server error when registering new user

**Solutions**:
- Ensure MongoDB is running: `mongod` or start MongoDB service
- Check if port 27017 is available
- Verify `.env` file exists in backend directory
- Check backend console for detailed error messages

#### 2. MongoDB Connection Error
**Problem**: Cannot connect to MongoDB

**Solutions**:
```bash
# Install MongoDB locally or use MongoDB Atlas
# For local MongoDB:
brew install mongodb/brew/mongodb-community  # macOS
sudo apt-get install mongodb  # Ubuntu

# Start MongoDB service
brew services start mongodb/brew/mongodb-community  # macOS
sudo systemctl start mongod  # Ubuntu
```

#### 3. Port Already in Use
**Problem**: Port 5000 or 3000 already in use

**Solutions**:
```bash
# Kill processes on ports
npx kill-port 5000
npx kill-port 3000

# Or change ports in .env (backend) and package.json (frontend)
```

#### 4. CORS Errors
**Problem**: Cross-origin request blocked

**Solutions**:
- Ensure backend is running on port 5000
- Check CORS configuration in server.js
- Verify frontend proxy in package.json

#### 5. JWT Token Issues
**Problem**: Authentication not working

**Solutions**:
- Clear browser localStorage
- Check JWT_SECRET in .env file
- Verify token expiration time

### Debug Mode
To run in debug mode with detailed logging:

```bash
# Backend
cd backend
DEBUG=* npm run dev

# Frontend
cd frontend
REACT_APP_DEBUG=true npm start
```

### Test Registration Manually
```bash
cd backend
node test-registration.js
```

## License

This project is licensed under the MIT License.