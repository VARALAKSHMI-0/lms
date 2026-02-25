#!/bin/bash

# LMS Project Setup Script
# This script sets up both backend and frontend

echo "🚀 Learning Management System - Setup Script"
echo "=============================================="

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Backend Setup
echo -e "${YELLOW}Setting up Backend...${NC}"
cd server

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

echo "Installing backend dependencies..."
npm install

echo -e "${GREEN}✓ Backend setup complete${NC}"

# Frontend Setup
echo -e "${YELLOW}Setting up Frontend...${NC}"
cd ../client

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

echo "Installing frontend dependencies..."
npm install

echo -e "${GREEN}✓ Frontend setup complete${NC}"

# Summary
echo ""
echo "=============================================="
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo "=============================================="
echo ""
echo "Next steps:"
echo "1. Start Backend:  cd server && npm run dev"
echo "2. Start Frontend: cd client && npm start"
echo "3. Seed Data:      cd server && npm run seed"
echo ""
echo "Demo credentials:"
echo "  Admin: admin@lms.com / Admin@123"
echo "  Student: student1@lms.com / Student@123"
echo ""
echo "Open http://localhost:3000 in your browser"
echo ""
