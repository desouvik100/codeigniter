const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

// Test route
app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!' });
});

// Test MongoDB connection
app.get('/test-db', async (req, res) => {
    try {
        const dbState = mongoose.connection.readyState;
        const states = {
            0: 'disconnected',
            1: 'connected',
            2: 'connecting',
            3: 'disconnecting'
        };
        
        res.json({
            mongodb: states[dbState],
            uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_auth_db'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Test registration endpoint (simplified)
app.post('/test-register', async (req, res) => {
    try {
        console.log('Received registration request:', req.body);
        
        // Just echo back the data for testing
        res.json({
            success: true,
            message: 'Test registration endpoint working',
            received: req.body
        });
    } catch (error) {
        console.error('Test registration error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 5001; // Use different port to avoid conflicts

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_auth_db', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('✅ MongoDB connected successfully');
    
    app.listen(PORT, () => {
        console.log(`🚀 Test server running on port ${PORT}`);
        console.log(`Test endpoints:`);
        console.log(`- GET  http://localhost:${PORT}/test`);
        console.log(`- GET  http://localhost:${PORT}/test-db`);
        console.log(`- POST http://localhost:${PORT}/test-register`);
        console.log(`\nTo test registration:`);
        console.log(`curl -X POST http://localhost:${PORT}/test-register -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"password123","firstName":"Test","lastName":"User"}'`);
    });
})
.catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
});