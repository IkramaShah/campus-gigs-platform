# CampusGigs Backend

A Node.js backend API for CampusGigs - a local gig finder platform for students.

## Features

- **User Authentication**: JWT-based authentication for students
- **Gig Management**: Create, read, update, and delete gigs
- **Points System**: Digital wallet and points management
- **Real-time Communication**: Socket.io for live updates
- **File Upload**: Support for gig attachments and user avatars
- **Location-based Services**: Find gigs near your campus

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcrypt
- **Real-time**: Socket.io
- **Validation**: Express-validator
- **File Handling**: Multer

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your configuration:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. For production:
   ```bash
   npm start
   ```

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/gigs` - Get all gigs
- `POST /api/gigs` - Create a new gig
- `GET /api/gigs/:id` - Get gig by ID
- `PUT /api/gigs/:id` - Update gig
- `DELETE /api/gigs/:id` - Delete gig
- `POST /api/gigs/:id/apply` - Apply for a gig
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/wallet` - Update wallet balance

## Project Structure

```
backend/
├── models/          # Database models
├── routes/          # API route handlers
├── middleware/      # Custom middleware
├── controllers/     # Business logic
├── utils/           # Utility functions
├── server.js        # Main server file
└── package.json
```
