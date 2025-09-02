#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

console.log('🔍 MERN Auth Troubleshooter\n');

async function checkRequirements() {
    console.log('1. Checking system requirements...');
    
    // Check Node.js version
    console.log(`   Node.js version: ${process.version}`);
    
    // Check if MongoDB is running
    try {
        const { execSync } = require('child_process');
        const mongoVersion = execSync('mongod --version', { encoding: 'utf8' });
        console.log('   ✅ MongoDB is installed');
    } catch (error) {
        console.log('   ❌ MongoDB not found or not running');
        console.log('   💡 Install MongoDB: https://docs.mongodb.com/manual/installation/');
    }
    
    console.log('');
}

async function checkBackendSetup() {
    console.log('2. Checking backend setup...');
    
    const backendPath = path.join(__dirname, 'backend');
    
    // Check if backend directory exists
    if (!fs.existsSync(backendPath)) {
        console.log('   ❌ Backend directory not found');
        return false;
    }
    console.log('   ✅ Backend directory exists');
    
    // Check package.json
    const packageJsonPath = path.join(backendPath, 'package.json');
    if (!fs.existsSync(packageJsonPath)) {
        console.log('   ❌ package.json not found in backend');
        return false;
    }
    console.log('   ✅ package.json exists');
    
    // Check node_modules
    const nodeModulesPath = path.join(backendPath, 'node_modules');
    if (!fs.existsSync(nodeModulesPath)) {
        console.log('   ⚠️  node_modules not found - dependencies need to be installed');
        console.log('   💡 Run: cd backend && npm install');
    } else {
        console.log('   ✅ node_modules exists');
    }
    
    // Check .env file
    const envPath = path.join(backendPath, '.env');
    if (!fs.existsSync(envPath)) {
        console.log('   ⚠️  .env file not found');
        console.log('   💡 Creating default .env file...');
        
        const defaultEnv = `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern_auth_db
JWT_SECRET=your-super-secret-jwt-key-${Date.now()}
JWT_EXPIRE=24h`;
        
        fs.writeFileSync(envPath, defaultEnv);
        console.log('   ✅ .env file created');
    } else {
        console.log('   ✅ .env file exists');
        
        // Check .env contents
        const envContent = fs.readFileSync(envPath, 'utf8');
        const requiredVars = ['MONGODB_URI', 'JWT_SECRET'];
        
        requiredVars.forEach(varName => {
            if (envContent.includes(varName)) {
                console.log(`   ✅ ${varName} is set`);
            } else {
                console.log(`   ❌ ${varName} is missing`);
            }
        });
    }
    
    console.log('');
    return true;
}

async function checkFrontendSetup() {
    console.log('3. Checking frontend setup...');
    
    const frontendPath = path.join(__dirname, 'frontend');
    
    // Check if frontend directory exists
    if (!fs.existsSync(frontendPath)) {
        console.log('   ❌ Frontend directory not found');
        return false;
    }
    console.log('   ✅ Frontend directory exists');
    
    // Check package.json
    const packageJsonPath = path.join(frontendPath, 'package.json');
    if (!fs.existsSync(packageJsonPath)) {
        console.log('   ❌ package.json not found in frontend');
        return false;
    }
    console.log('   ✅ package.json exists');
    
    // Check node_modules
    const nodeModulesPath = path.join(frontendPath, 'node_modules');
    if (!fs.existsSync(nodeModulesPath)) {
        console.log('   ⚠️  node_modules not found - dependencies need to be installed');
        console.log('   💡 Run: cd frontend && npm install');
    } else {
        console.log('   ✅ node_modules exists');
    }
    
    console.log('');
    return true;
}

async function testDatabaseConnection() {
    console.log('4. Testing database connection...');
    
    try {
        console.log('   🔄 Running database test...');
        
        const testProcess = spawn('node', ['backend/debug-registration.js'], {
            cwd: __dirname,
            stdio: 'pipe'
        });
        
        let output = '';
        testProcess.stdout.on('data', (data) => {
            output += data.toString();
        });
        
        testProcess.stderr.on('data', (data) => {
            output += data.toString();
        });
        
        return new Promise((resolve) => {
            testProcess.on('close', (code) => {
                console.log(output);
                if (code === 0) {
                    console.log('   ✅ Database test passed');
                    resolve(true);
                } else {
                    console.log('   ❌ Database test failed');
                    resolve(false);
                }
            });
        });
    } catch (error) {
        console.log('   ❌ Could not run database test:', error.message);
        return false;
    }
}

async function provideSolutions() {
    console.log('🔧 Common Solutions:\n');
    
    console.log('If you\'re getting registration errors:');
    console.log('1. Make sure MongoDB is running:');
    console.log('   - Windows: Start MongoDB service');
    console.log('   - macOS: brew services start mongodb/brew/mongodb-community');
    console.log('   - Linux: sudo systemctl start mongod');
    console.log('');
    
    console.log('2. Install dependencies:');
    console.log('   cd backend && npm install');
    console.log('   cd frontend && npm install');
    console.log('');
    
    console.log('3. Start the servers:');
    console.log('   Backend: cd backend && npm run dev');
    console.log('   Frontend: cd frontend && npm start');
    console.log('');
    
    console.log('4. Test the endpoints:');
    console.log('   Health check: http://localhost:5000/api/health');
    console.log('   Test endpoint: http://localhost:5000/api/test');
    console.log('');
    
    console.log('5. Debug registration:');
    console.log('   cd backend && node debug-registration.js');
    console.log('');
    
    console.log('6. Test simplified server:');
    console.log('   cd backend && node test-server.js');
    console.log('');
}

async function main() {
    await checkRequirements();
    const backendOk = await checkBackendSetup();
    const frontendOk = await checkFrontendSetup();
    
    if (backendOk) {
        await testDatabaseConnection();
    }
    
    await provideSolutions();
    
    console.log('🎯 Next Steps:');
    console.log('1. Fix any issues mentioned above');
    console.log('2. Run: node start-backend.js');
    console.log('3. In another terminal: node start-frontend.js');
    console.log('4. Try registering a user at http://localhost:3000/register');
}

main().catch(console.error);