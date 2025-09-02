// Simple test script to debug registration
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function testRegistration() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_auth_db');
    console.log('Connected to MongoDB');

    // Test user creation
    const testUser = new User({
      email: 'test@example.com',
      password: 'password123',
      firstName: 'Test',
      lastName: 'User'
    });

    const savedUser = await testUser.save();
    console.log('User created successfully:', {
      id: savedUser._id,
      email: savedUser.email,
      firstName: savedUser.firstName,
      lastName: savedUser.lastName
    });

    // Clean up
    await User.findByIdAndDelete(savedUser._id);
    console.log('Test user deleted');

    process.exit(0);
  } catch (error) {
    console.error('Test failed:', error);
    process.exit(1);
  }
}

testRegistration();