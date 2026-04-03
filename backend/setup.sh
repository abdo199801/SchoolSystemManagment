#!/bin/bash

# École Excellence Backend Setup Script

echo "🚀 Setting up École Excellence Backend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp .env.example .env
    echo "✅ .env file created. Please edit it with your configuration values."
    echo ""
    echo "📝 Required configuration:"
    echo "   - Database credentials (DB_USER, DB_PASSWORD, DB_NAME)"
    echo "   - JWT secret (JWT_SECRET)"
    echo "   - SMTP settings for email (SMTP_USER, SMTP_PASS)"
    echo ""
    echo "🔧 After configuring .env, run this script again or manually set up the database."
    exit 0
fi

# Database setup
echo "🗄️  Setting up database..."

# Extract database config from .env
DB_USER=$(grep "DB_USER=" .env | cut -d '=' -f2)
DB_HOST=$(grep "DB_HOST=" .env | cut -d '=' -f2)
DB_PORT=$(grep "DB_PORT=" .env | cut -d '=' -f2)
DB_NAME=$(grep "DB_NAME=" .env | cut -d '=' -f2)
DB_PASSWORD=$(grep "DB_PASSWORD=" .env | cut -d '=' -f2)

# Check if database exists, create if not
echo "Checking if database '$DB_NAME' exists..."
DB_EXISTS=$(psql -h $DB_HOST -p $DB_PORT -U $DB_USER -lqt | cut -d \| -f 1 | grep -w $DB_NAME | wc -l)

if [ $DB_EXISTS -eq 0 ]; then
    echo "Creating database '$DB_NAME'..."
    createdb -h $DB_HOST -p $DB_PORT -U $DB_USER $DB_NAME
    if [ $? -ne 0 ]; then
        echo "❌ Failed to create database. Please check your PostgreSQL credentials."
        exit 1
    fi
    echo "✅ Database created successfully"
else
    echo "✅ Database already exists"
fi

# Run schema
echo "Running database schema..."
psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f database/schema.sql

if [ $? -ne 0 ]; then
    echo "❌ Failed to run database schema"
    exit 1
fi

echo "✅ Database schema applied successfully"

# Test server startup
echo "🧪 Testing server startup..."
timeout 10s npm start > /dev/null 2>&1 &
SERVER_PID=$!

sleep 5

if kill -0 $SERVER_PID 2>/dev/null; then
    echo "✅ Server started successfully"
    kill $SERVER_PID
else
    echo "⚠️  Server may have issues. Check logs for details."
fi

echo ""
echo "🎉 Backend setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Review and update your .env file with correct values"
echo "   2. Start the server: npm start"
echo "   3. Test the API endpoints at http://localhost:5000/api/health"
echo "   4. Connect your frontend to the backend"
echo ""
echo "📖 See README.md for detailed documentation"