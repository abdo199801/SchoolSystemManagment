# École Excellence Backend API

A Node.js/Express backend API for the École Excellence school website, featuring PostgreSQL database integration and NodeMailer for email functionality.

## Features

- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Admissions Management**: Process and manage student admissions with email notifications
- **Contact Form Handling**: Handle contact form submissions with admin notifications
- **Newsletter Management**: Subscribe/unsubscribe users and send bulk newsletters
- **Security**: Helmet for security headers, CORS configuration, rate limiting
- **Database**: PostgreSQL with connection pooling
- **Email**: NodeMailer integration for automated emails

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Email**: NodeMailer
- **Security**: Helmet, CORS, express-rate-limit
- **Validation**: express-validator

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. **Clone the repository and navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Fill in your configuration values:
   ```env
   # Server
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5177

   # Database
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=ecole_excellence
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password

   # JWT
   JWT_SECRET=your_jwt_secret_key

   # Email (SMTP)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   ADMIN_EMAIL=admin@ecoleexcellence.com
   ```

4. **Set up PostgreSQL database:**
   - Create a database named `ecole_excellence`
   - Run the schema file:
   ```bash
   psql -U your_db_user -d ecole_excellence -f database/schema.sql
   ```

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on port 5000 (or the port specified in your `.env` file).

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user (admin only)
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (authenticated)
- `PUT /api/auth/profile` - Update user profile (authenticated)

### Admissions
- `POST /api/admissions` - Submit admission application
- `GET /api/admissions` - Get all admissions (admin only)
- `PUT /api/admissions/:id/status` - Update admission status (admin only)
- `DELETE /api/admissions/:id` - Delete admission (admin only)

### Contacts
- `POST /api/contacts` - Submit contact form
- `GET /api/contacts` - Get all contacts (admin only)
- `PUT /api/contacts/:id/read` - Mark contact as read/unread (admin only)
- `POST /api/contacts/:id/reply` - Reply to contact (admin only)
- `DELETE /api/contacts/:id` - Delete contact (admin only)

### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe to newsletter
- `POST /api/newsletter/unsubscribe` - Unsubscribe from newsletter
- `GET /api/newsletter/subscribers` - Get all subscribers (admin only)
- `POST /api/newsletter/send` - Send newsletter (admin only)
- `GET /api/newsletter/history` - Get newsletter send history (admin only)
- `DELETE /api/newsletter/subscribers/:id` - Delete subscriber (admin only)

### Blog
- `GET /api/blog` - Get all published blog posts
- `GET /api/blog/:id` - Get single blog post
- `POST /api/blog` - Create blog post (admin only)
- `PUT /api/blog/:id` - Update blog post (admin only)
- `DELETE /api/blog/:id` - Delete blog post (admin only)
- `GET /api/blog/categories/list` - Get blog categories

### Events
- `GET /api/events` - Get all published events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (admin only)
- `PUT /api/events/:id` - Update event (admin only)
- `DELETE /api/events/:id` - Delete event (admin only)
- `GET /api/events/categories/list` - Get event categories

### Testimonials
- `GET /api/testimonials` - Get all approved testimonials
- `GET /api/testimonials/:id` - Get single testimonial
- `POST /api/testimonials` - Submit testimonial
- `PUT /api/testimonials/:id/approval` - Approve/reject testimonial (admin only)
- `PUT /api/testimonials/:id` - Update testimonial (admin only)
- `DELETE /api/testimonials/:id` - Delete testimonial (admin only)
- `GET /api/testimonials/admin/pending` - Get pending testimonials (admin only)

### Health Check
- `GET /api/health` - Server health check

## Database Schema

The database includes the following tables:
- `users` - User accounts and authentication
- `admissions` - Student admission applications
- `contacts` - Contact form submissions
- `newsletter` - Newsletter subscribers
- `newsletter_sends` - Newsletter send history
- `blog_posts` - Blog content
- `events` - School events
- `testimonials` - Student/parent testimonials

## Email Configuration

The application uses NodeMailer for sending emails. Configure your SMTP settings in the `.env` file. For Gmail, you'll need to:

1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in the `SMTP_PASS` field

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing configuration
- **Rate Limiting**: API rate limiting (100 requests per 15 minutes)
- **Input Validation**: Request validation using express-validator
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for password security

## Development

### Project Structure
```
backend/
├── database/
│   └── schema.sql          # Database schema
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── admissions.js      # Admissions routes
│   ├── contacts.js        # Contact routes
│   └── newsletter.js      # Newsletter routes
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env.example           # Environment variables template
└── README.md             # This file
```

### Adding New Routes

1. Create a new route file in the `routes/` directory
2. Import and use it in `server.js`
3. Follow the existing pattern with proper error handling and validation

### Database Migrations

When making schema changes:
1. Update `database/schema.sql`
2. Test the changes in development
3. Document the changes in this README

## Deployment

1. Set `NODE_ENV=production` in your environment
2. Ensure all environment variables are properly configured
3. Use a process manager like PM2 for production
4. Set up database backups
5. Configure reverse proxy (nginx) for production deployment

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists

### Email Issues
- Verify SMTP credentials
- Check Gmail App Password setup
- Review email service provider settings

### Authentication Issues
- Verify JWT_SECRET is set
- Check token expiration (24 hours by default)
- Ensure proper Authorization header format

## Testing

### Automated API Testing
Run the included test script to verify all API endpoints are working:

```bash
npm run test-api
```

This will test:
- Health check endpoint
- Contact form submission
- Newsletter subscription
- Admission application
- Data retrieval endpoints (testimonials, blog, events)

### Manual Testing
You can also test endpoints manually using curl or tools like Postman:

```bash
# Health check
curl http://localhost:5000/api/health

# Submit contact form
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'
```

### Frontend Integration Testing
1. Start the backend server: `npm start`
2. Start the frontend: `npm run dev` (in the root directory)
3. Test the forms on the website:
   - Contact form on the Contact page
   - Admission form on the Admissions page
   - Newsletter signup on the Home page