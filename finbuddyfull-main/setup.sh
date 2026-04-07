#!/bin/bash

# FinBuddy Setup Script
# This script helps you set up FinBuddy quickly

set -e

echo "🚀 FinBuddy Setup Script"
echo "========================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo "📦 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node --version) found${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✅ npm $(npm --version) found${NC}"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Dependencies installed successfully${NC}"
else
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi
echo ""

# Check if .env exists
if [ -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file already exists${NC}"
    read -p "Do you want to overwrite it? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Keeping existing .env file"
    else
        cp .env.example .env
        echo -e "${GREEN}✅ Created new .env file${NC}"
    fi
else
    cp .env.example .env
    echo -e "${GREEN}✅ Created .env file from template${NC}"
fi
echo ""

# Prompt for Supabase credentials
echo "🗄️  Supabase Configuration"
echo "=========================="
echo "Get your credentials from: https://supabase.com"
echo ""

read -p "Enter your Supabase URL (or press Enter to skip): " SUPABASE_URL
read -p "Enter your Supabase Anon Key (or press Enter to skip): " SUPABASE_KEY

if [ ! -z "$SUPABASE_URL" ] && [ ! -z "$SUPABASE_KEY" ]; then
    # Update .env file
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        sed -i '' "s|EXPO_PUBLIC_SUPABASE_URL=.*|EXPO_PUBLIC_SUPABASE_URL=$SUPABASE_URL|" .env
        sed -i '' "s|EXPO_PUBLIC_SUPABASE_ANON_KEY=.*|EXPO_PUBLIC_SUPABASE_ANON_KEY=$SUPABASE_KEY|" .env
    else
        # Linux
        sed -i "s|EXPO_PUBLIC_SUPABASE_URL=.*|EXPO_PUBLIC_SUPABASE_URL=$SUPABASE_URL|" .env
        sed -i "s|EXPO_PUBLIC_SUPABASE_ANON_KEY=.*|EXPO_PUBLIC_SUPABASE_ANON_KEY=$SUPABASE_KEY|" .env
    fi
    echo -e "${GREEN}✅ Supabase credentials saved${NC}"
else
    echo -e "${YELLOW}⚠️  Skipped Supabase configuration${NC}"
    echo "You can add credentials later in .env file"
fi
echo ""

# Prompt for AI API key
echo "🤖 AI Configuration"
echo "==================="
echo "Choose your AI provider:"
echo "1. Groq (Recommended - Fast & Free)"
echo "2. OpenRouter (Alternative)"
echo ""

read -p "Enter choice (1 or 2, or press Enter to skip): " AI_CHOICE

if [ "$AI_CHOICE" = "1" ]; then
    echo ""
    echo "Get your Groq API key from: https://console.groq.com"
    read -p "Enter your Groq API Key: " GROQ_KEY
    
    if [ ! -z "$GROQ_KEY" ]; then
        if [[ "$OSTYPE" == "darwin"* ]]; then
            sed -i '' "s|EXPO_PUBLIC_GROQ_API_KEY=.*|EXPO_PUBLIC_GROQ_API_KEY=$GROQ_KEY|" .env
        else
            sed -i "s|EXPO_PUBLIC_GROQ_API_KEY=.*|EXPO_PUBLIC_GROQ_API_KEY=$GROQ_KEY|" .env
        fi
        echo -e "${GREEN}✅ Groq API key saved${NC}"
    fi
elif [ "$AI_CHOICE" = "2" ]; then
    echo ""
    echo "Get your OpenRouter API key from: https://openrouter.ai"
    read -p "Enter your OpenRouter API Key: " OPENROUTER_KEY
    
    if [ ! -z "$OPENROUTER_KEY" ]; then
        if [[ "$OSTYPE" == "darwin"* ]]; then
            sed -i '' "s|EXPO_PUBLIC_OPENROUTER_API_KEY=.*|EXPO_PUBLIC_OPENROUTER_API_KEY=$OPENROUTER_KEY|" .env
        else
            sed -i "s|EXPO_PUBLIC_OPENROUTER_API_KEY=.*|EXPO_PUBLIC_OPENROUTER_API_KEY=$OPENROUTER_KEY|" .env
        fi
        echo -e "${GREEN}✅ OpenRouter API key saved${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  Skipped AI configuration${NC}"
    echo "You can add API key later in .env file"
fi
echo ""

# Summary
echo "📋 Setup Summary"
echo "================"
echo ""

if [ ! -z "$SUPABASE_URL" ]; then
    echo -e "${GREEN}✅ Supabase configured${NC}"
else
    echo -e "${YELLOW}⚠️  Supabase not configured${NC}"
fi

if [ ! -z "$GROQ_KEY" ] || [ ! -z "$OPENROUTER_KEY" ]; then
    echo -e "${GREEN}✅ AI configured${NC}"
else
    echo -e "${YELLOW}⚠️  AI not configured${NC}"
fi

echo ""
echo "📚 Next Steps"
echo "============="
echo ""

if [ -z "$SUPABASE_URL" ]; then
    echo "1. Set up Supabase:"
    echo "   - Go to https://supabase.com"
    echo "   - Create a new project"
    echo "   - Run supabase/schema.sql in SQL Editor"
    echo "   - Run supabase/seed.sql in SQL Editor"
    echo "   - Add credentials to .env file"
    echo ""
fi

if [ -z "$GROQ_KEY" ] && [ -z "$OPENROUTER_KEY" ]; then
    echo "2. Set up AI:"
    echo "   - Go to https://console.groq.com (recommended)"
    echo "   - Create an API key"
    echo "   - Add key to .env file"
    echo ""
fi

echo "3. Start the development server:"
echo "   npm run dev"
echo ""

echo "4. Open the app:"
echo "   - Press 'w' for web"
echo "   - Press 'i' for iOS simulator"
echo "   - Press 'a' for Android emulator"
echo "   - Scan QR code with Expo Go app"
echo ""

echo "📖 Documentation"
echo "================"
echo "- Quick Start: QUICK_START.md"
echo "- Full Setup: SETUP.md"
echo "- API Docs: API_DOCS.md"
echo "- Troubleshooting: TROUBLESHOOTING.md"
echo ""

echo -e "${GREEN}🎉 Setup complete!${NC}"
echo ""
echo "Run 'npm run dev' to start developing!"
