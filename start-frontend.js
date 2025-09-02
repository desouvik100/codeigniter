#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('⚛️  Starting MERN Auth Frontend...\n');

// Change to frontend directory
process.chdir(path.join(__dirname, 'frontend'));

// Install dependencies if node_modules doesn't exist
const fs = require('fs');
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  const install = spawn('npm', ['install'], { stdio: 'inherit' });
  
  install.on('close', (code) => {
    if (code === 0) {
      startApp();
    } else {
      console.error('❌ Failed to install dependencies');
      process.exit(1);
    }
  });
} else {
  startApp();
}

function startApp() {
  console.log('🔧 Starting React development server...');
  
  // Start the React app
  const app = spawn('npm', ['start'], { stdio: 'inherit' });
  
  app.on('close', (code) => {
    console.log(`React app exited with code ${code}`);
  });
  
  app.on('error', (error) => {
    console.error('❌ Failed to start React app:', error.message);
  });
}