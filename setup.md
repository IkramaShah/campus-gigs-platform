# CampusGigs Setup Guide

## 🚀 Quick Start

Follow these steps to get your CampusGigs application up and running:

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
# Copy config.env to .env and update the values:
cp config.env .env

# Edit .env file with your configuration:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_super_secret_jwt_key
# PORT=5000
# FRONTEND_URL=http://localhost:3000

# Start the development server
npm run dev
```

**Backend will run on:** http://localhost:5000

### 2. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

**Frontend will run on:** http://localhost:3000

### 3. Database Setup

Make sure you have MongoDB running:
- **Local MongoDB**: Install and start MongoDB service
- **Cloud MongoDB**: Use MongoDB Atlas or similar service
- Update the `MONGODB_URI` in your `.env` file

### 4. Test the Application

1. Open http://localhost:3000 in your browser
2. You should see the CampusGigs homepage
3. Click "Get Started" to register a new account
4. Or click "Login" if you already have an account

## 🔧 Configuration

### Environment Variables (.env)

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/campusgigs

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### MongoDB Setup

If you're using MongoDB locally:

```bash
# Install MongoDB (macOS with Homebrew)
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

## 📱 Features Available

### ✅ Completed
- User authentication (register/login)
- Responsive navigation
- Homepage with features showcase
- Dashboard with mock data
- Gigs browsing page
- Basic routing structure
- Tailwind CSS styling
- Component architecture

### 🚧 Coming Soon
- Gig creation form
- Gig detail pages
- User profile management
- Wallet functionality
- Real-time notifications
- Search and filtering
- File uploads
- Payment integration

## 🛠️ Development

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm start    # Starts React development server
```

### Building for Production
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm start
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   - Change PORT in .env file
   - Kill process using the port: `lsof -ti:5000 | xargs kill -9`

2. **MongoDB connection failed**
   - Check if MongoDB is running
   - Verify connection string in .env
   - Check network/firewall settings

3. **Frontend can't connect to backend**
   - Ensure backend is running on port 5000
   - Check CORS configuration
   - Verify proxy setting in package.json

4. **Dependencies issues**
   - Delete node_modules and package-lock.json
   - Run `npm install` again

### Logs

Check the console output in both terminal windows for error messages and debugging information.

## 📚 Next Steps

1. **Complete the remaining pages** (Profile, Wallet, CreateGig, etc.)
2. **Integrate with real APIs** instead of mock data
3. **Add real-time features** with Socket.io
4. **Implement file uploads** for gig attachments
5. **Add payment processing** (Stripe, PayPal)
6. **Deploy to production** (Heroku, Vercel, AWS)

## 🆘 Support

If you encounter any issues:
1. Check the console logs
2. Verify all environment variables are set
3. Ensure MongoDB is running
4. Check that all dependencies are installed

---

**Happy coding! 🎉**

Your CampusGigs application is now ready for development and customization. 