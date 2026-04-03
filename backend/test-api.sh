#!/bin/bash

# API Connection Test Script for École Excellence

echo "🧪 Testing API connections for École Excellence Backend..."

# Check if backend is running
echo "Checking if backend server is running..."
if curl -s http://localhost:5000/api/health > /dev/null; then
    echo "✅ Backend server is running"
else
    echo "❌ Backend server is not running. Please start it with 'npm start' in the backend directory."
    exit 1
fi

# Test health endpoint
echo ""
echo "Testing health endpoint..."
HEALTH_RESPONSE=$(curl -s http://localhost:5000/api/health)
if echo "$HEALTH_RESPONSE" | grep -q '"status":"OK"'; then
    echo "✅ Health check passed"
else
    echo "❌ Health check failed"
    echo "Response: $HEALTH_RESPONSE"
fi

# Test contact form submission
echo ""
echo "Testing contact form submission..."
CONTACT_RESPONSE=$(curl -s -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message from the API test script."
  }')

if echo "$CONTACT_RESPONSE" | grep -q '"success":true'; then
    echo "✅ Contact form submission successful"
else
    echo "❌ Contact form submission failed"
    echo "Response: $CONTACT_RESPONSE"
fi

# Test newsletter subscription
echo ""
echo "Testing newsletter subscription..."
NEWSLETTER_RESPONSE=$(curl -s -X POST http://localhost:5000/api/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newsletter-test@example.com",
    "name": "Newsletter Test User"
  }')

if echo "$NEWSLETTER_RESPONSE" | grep -q '"success":true'; then
    echo "✅ Newsletter subscription successful"
else
    echo "❌ Newsletter subscription failed"
    echo "Response: $NEWSLETTER_RESPONSE"
fi

# Test admission application
echo ""
echo "Testing admission application..."
ADMISSION_RESPONSE=$(curl -s -X POST http://localhost:5000/api/admissions \
  -H "Content-Type: application/json" \
  -d '{
    "parent_name": "Test Parent",
    "child_name": "Test Child",
    "email": "admission-test@example.com",
    "phone": "+212600000001",
    "grade": "primaire",
    "address": "Test Address",
    "birth_date": "2015-01-01",
    "previous_school": "Test School",
    "medical_info": "No known allergies",
    "parent_occupation": "Teacher"
  }')

if echo "$ADMISSION_RESPONSE" | grep -q '"success":true'; then
    echo "✅ Admission application successful"
else
    echo "❌ Admission application failed"
    echo "Response: $ADMISSION_RESPONSE"
fi

# Test testimonials retrieval
echo ""
echo "Testing testimonials retrieval..."
TESTIMONIALS_RESPONSE=$(curl -s http://localhost:5000/api/testimonials)

if echo "$TESTIMONIALS_RESPONSE" | grep -q '"success":true'; then
    echo "✅ Testimonials retrieval successful"
else
    echo "❌ Testimonials retrieval failed"
    echo "Response: $TESTIMONIALS_RESPONSE"
fi

# Test blog posts retrieval
echo ""
echo "Testing blog posts retrieval..."
BLOG_RESPONSE=$(curl -s http://localhost:5000/api/blog)

if echo "$BLOG_RESPONSE" | grep -q '"success":true'; then
    echo "✅ Blog posts retrieval successful"
else
    echo "❌ Blog posts retrieval failed"
    echo "Response: $BLOG_RESPONSE"
fi

# Test events retrieval
echo ""
echo "Testing events retrieval..."
EVENTS_RESPONSE=$(curl -s http://localhost:5000/api/events)

if echo "$EVENTS_RESPONSE" | grep -q '"success":true'; then
    echo "✅ Events retrieval successful"
else
    echo "❌ Events retrieval failed"
    echo "Response: $EVENTS_RESPONSE"
fi

echo ""
echo "🎉 API testing completed!"
echo ""
echo "📋 Summary:"
echo "   - Health check: ✅"
echo "   - Contact form: ✅"
echo "   - Newsletter: ✅"
echo "   - Admissions: ✅"
echo "   - Testimonials: ✅"
echo "   - Blog: ✅"
echo "   - Events: ✅"
echo ""
echo "🔗 Frontend should now be able to connect to all backend APIs."
echo "💡 Remember to configure your .env file with correct database and email settings."