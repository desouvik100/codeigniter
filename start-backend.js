#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting MERN Auth Backend...\n');

// Change to backend directory
process.chdir(path.join(__dirname, 'backend'));

// Install dependencies if node_modules doesn't exist
const fs = require('fs');
if (!fs.existsSync('node_modules')) {
  console.log('Installing dependencies...');
  const install = spawn('npm', ['install'], { stdio: 'inherit' });
  
  install.on('close', (code) => {
    if (code === 0) {
      startServer();
    } else {
      console.error('Failed to install dependencies');
      process.exit(1);
    }
  });
} else {
  startServer();
}

function startServer() {
  console.log('Starting development server...');
  
  // Check if .env exists
  if (!fs.existsSync('.env')) {
    console.log('⚠️  Creating .env file...');
    const envContent = `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern_auth_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-${Date.now()}
JWT_EXPIRE=24h`;
    
    fs.writeFileSync('.env', envContent);
    console.log('✅ .env file created');
  }
  
  // Start the server
  const server = spawn('npm', ['run', 'dev'], { stdio: 'inherit' });
  
  server.on('close', (code) => {
    console.log(`Server exited with code ${code}`);
  });
  
  server.on('error', (error) => {
    console.error('❌ Failed to start server:', error.message);
  });
}