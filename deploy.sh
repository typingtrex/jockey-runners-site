#!/bin/bash

# Raindrop Deployment Script for Runner Progress Tracker
echo "🚀 Deploying AI Running Progress Tracker to Netlify with Raindrop..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Run this script from the project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

# Git setup (if not already done)
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: AI Running Progress Tracker"
    
    echo "🌐 Next steps:"
    echo "1. Create a new repository on GitHub"
    echo "2. Add remote: git remote add origin https://github.com/yourusername/runner-progress-tracker.git"
    echo "3. Push to GitHub: git push -u origin main"
    echo "4. Connect to Netlify and install LiquidMetal extension"
    echo "5. Deploy to Netlify"
else
    echo "📝 Git repository already exists"
fi

echo ""
echo "✅ Project is ready for deployment!"
echo ""
echo "🎯 DEPLOYMENT CHECKLIST:"
echo "□ Push code to GitHub repository"
echo "□ Create Netlify account and connect repository"
echo "□ Install LiquidMetal extension from Netlify marketplace"
echo "□ Get API key from https://liquidmetal.run"
echo "□ Configure LiquidMetal extension with API key"
echo "□ Provision Raindrop resources (SmartBucket, SmartMemory, SmartSQL)"
echo "□ Deploy to Netlify"
echo ""
echo "🔗 Useful Links:"
echo "- Netlify: https://app.netlify.com"
echo "- LiquidMetal: https://liquidmetal.run"
echo "- Extension: https://app.netlify.com/extensions"