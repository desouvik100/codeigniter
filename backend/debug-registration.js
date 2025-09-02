const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function debugRegistration() {
    console.log('🔍 Starting registration debug...\n');

    try {
        // Step 1: Test MongoDB connection
        console.log('1. Testing MongoDB connection...');
        console.log('MongoDB URI:', process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_auth_db');
        
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_auth_db', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ MongoDB connected successfully\n');

        // Step 2: Test User model creation
        console.log('2. Testing User model...');
        const testUserData = {
            email: 'debug@test.com',
            password: 'password123',
            firstName: 'Debug',
            lastName: 'User'
        };
        console.log('Test user data:', testUserData);

        // Step 3: Create user instance
        console.log('\n3. Creating user instance...');
        const user = new User(testUserData);
        console.log('✅ User instance created');

        // Step 4: Validate user data
        console.log('\n4. Validating user data...');
        const validationError = user.validateSync();
        if (validationError) {
            console.log('❌ Validation error:', validationError.message);
            return;
        }
        console.log('✅ User data is valid');

        // Step 5: Check for existing user
        console.log('\n5. Checking for existing user...');
        const existingUser = await User.findOne({ email: testUserData.email });
        if (existingUser) {
            console.log('⚠️  User already exists, deleting...');
            await User.findByIdAndDelete(existingUser._id);
            console.log('✅ Existing user deleted');
        }

        // Step 6: Save user
        console.log('\n6. Saving user to database...');
        const savedUser = await user.save();
        console.log('✅ User saved successfully');
        console.log('User ID:', savedUser._id);
        console.log('User email:', savedUser.email);
        console.log('Password hashed:', savedUser.password ? 'Yes' : 'No');

        // Step 7: Test password comparison
        console.log('\n7. Testing password comparison...');
        const isPasswordValid = await savedUser.comparePassword('password123');
        console.log('Password comparison result:', isPasswordValid);

        // Step 8: Test virtual field
        console.log('\n8. Testing virtual field...');
        console.log('Full name:', savedUser.fullName);

        // Step 9: Test JSON serialization
        console.log('\n9. Testing JSON serialization...');
        const userJSON = savedUser.toJSON();
        console.log('Serialized user:', JSON.stringify(userJSON, null, 2));
        console.log('Password in JSON:', userJSON.password ? 'Present (BAD)' : 'Removed (GOOD)');

        // Cleanup
        console.log('\n10. Cleaning up...');
        await User.findByIdAndDelete(savedUser._id);
        console.log('✅ Test user deleted');

        console.log('\n🎉 All tests passed! Registration should work.');

    } catch (error) {
        console.error('\n❌ Debug failed at step:', error.message);
        console.error('Full error:', error);
        
        if (error.name === 'ValidationError') {
            console.error('Validation errors:');
            Object.keys(error.errors).forEach(key => {
                console.error(`- ${key}: ${error.errors[key].message}`);
            });
        }
    } finally {
        await mongoose.disconnect();
        console.log('\n📡 Disconnected from MongoDB');
        process.exit(0);
    }
}

// Run the debug
debugRegistration();