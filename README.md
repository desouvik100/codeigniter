# Teacher Management System

Hey there! 👋 This is a web app I built for managing teachers and handling user accounts. It's like a mini school management system that's actually easy to use.

## What does this thing do?

# Start the backend
node start-backend.js

# In another terminal, start the frontend
node start-frontend.js

The scripts will install everything you need and get things running. Then just go to `http://localhost:3000` and you're good to go!

**For managing teachers:**
- One form fills out both user and teacher info
- Nice tables to see everyone at a glance
- Edit details without breaking anything
- Search and filter (coming soon!)
Once everything's running:

**Step 1: Create your account**
- Go to the register page
- Fill in your details
- You're automatically logged in

**Step 2: Look around**
- The dashboard shows you what's going on
- Navigation is pretty self-explanatory

**Step 3: Add some teachers**
- Click "Teachers" in the menu
- Hit "Add Teacher" 
- Fill in their info (name, what they teach, salary, etc.)
- Save it

**Step 4: Manage everything**
- View all teachers in a nice table
- Edit anyone's details
- See all users in the system
- Check your own profile

## If something goes wrong

**"I can't register new users!"**
- MongoDB probably isn't running. The troubleshooter script will help: `node troubleshoot.js`

**"Nothing loads!"**
- Make sure both backend and frontend are running
- Check if anything else is using ports 3000 or 5000

**"I'm getting weird errors"**
- Try the debug script: `cd backend && node debug-registration.js`
- It'll tell you exactly what's broken

## Want to set it up manually?

Sometimes the automatic scripts don't work. Here's the manual way:

**Backend setup:**
```bash
cd backend
npm install
```

Create a file called `.env` in the backend folder:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mern_auth_db
JWT_SECRET=make-this-something-random-and-long
JWT_EXPIRE=24h
```

Start it:
```bash
npm run dev
```

**Frontend setup:**
```bash
cd frontend
npm install
npm start
```

## What's under the hood?

**Backend:** Node.js + Express + MongoDB
- Handles all the data and security
- REST API that the frontend talks to
- JWT tokens for secure login

**Frontend:** React
- Modern, component-based interface
- Responsive design
- Form validation and error handling

**Database:** MongoDB
- Stores users and teachers
- Proper relationships between data
- Fast queries
**Ports already in use:**
- Something else is using port 3000 or 5000
- Either stop that other thing or change the ports

**Registration fails:**
- Run `node troubleshoot.js` - it'll find the problem
- Usually it's MongoDB not running

**Can't log in:**
- Clear your browser's local storage
- Make sure you're using the right email/password
