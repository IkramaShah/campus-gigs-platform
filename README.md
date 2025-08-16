# CampusGigs - Local Gig Finder for Students

A full-stack web application that connects students with quick tasks and opportunities to earn money in their free time. Built with React.js, Node.js, and Tailwind CSS.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication for students
- **Gig Management**: Create, browse, and apply for gigs
- **Points System**: Digital wallet and points management
- **Real-time Communication**: Socket.io for live updates
- **Location-based Services**: Find gigs near your campus
- **Rating System**: Build reputation through reviews and ratings
- **Responsive Design**: Modern UI that works on all devices

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcrypt
- **Real-time**: Socket.io
- **Validation**: Express-validator
- **File Handling**: Multer

### Frontend
- **Framework**: React.js 18
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
campusgigs/
├── backend/                 # Node.js API server
│   ├── models/             # Database models
│   ├── routes/             # API route handlers
│   ├── middleware/         # Custom middleware
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── config.env          # Environment configuration
├── frontend/               # React.js client application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   ├── App.js          # Main app component
│   │   └── index.js        # App entry point
│   ├── public/             # Static assets
│   ├── package.json        # Frontend dependencies
│   └── tailwind.config.js  # Tailwind CSS configuration
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Copy `config.env` and rename to `.env`
   - Update the following variables:
     ```
     MONGODB_URI=your_mongodb_connection_string
     JWT_SECRET=your_super_secret_jwt_key
     PORT=5000
     FRONTEND_URL=http://localhost:3000
     ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## 📱 Key Features

### For Students Posting Gigs
- Create detailed gig descriptions with budgets
- Set deadlines and location requirements
- Review and select applicants
- Rate and review completed work
- Manage gig status and payments

### For Students Applying to Gigs
- Browse available gigs by category
- Filter by location, budget, and deadline
- Submit proposals with pricing
- Build reputation through ratings
- Earn money to your digital wallet

### Platform Features
- Real-time notifications
- Secure payment system
- User verification system
- Search and filtering
- Mobile-responsive design

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `POST /api/auth/logout` - User logout

### Gigs
- `GET /api/gigs` - Get all gigs with filtering
- `POST /api/gigs` - Create a new gig
- `GET /api/gigs/:id` - Get gig by ID
- `PUT /api/gigs/:id` - Update gig
- `DELETE /api/gigs/:id` - Delete gig
- `POST /api/gigs/:id/apply` - Apply for a gig
- `PUT /api/gigs/:id/assign` - Assign gig to applicant

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/wallet` - Get wallet information
- `GET /api/users/transactions` - Get transaction history
- `GET /api/users/gigs` - Get user's gigs

## 🎨 UI Components

The application includes a comprehensive set of reusable UI components:

- **Navigation**: Responsive navbar with authentication state
- **Cards**: Gig cards, user profile cards, and feature cards
- **Forms**: Login, registration, gig creation, and profile editing
- **Buttons**: Primary, secondary, outline, and status-based buttons
- **Badges**: Category, status, and priority indicators
- **Modals**: Confirmation dialogs and forms

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Build and deploy to your preferred hosting service
3. Ensure MongoDB connection is accessible
4. Set up proper CORS configuration

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Update API endpoints for production
4. Configure environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Email: hello@campusgigs.com
- Documentation: [Coming Soon]
- Issues: [GitHub Issues]

## 🔮 Future Enhancements

- **Mobile App**: React Native application
- **Payment Integration**: Stripe/PayPal integration
- **Video Calls**: Built-in video conferencing
- **AI Matching**: Smart gig-student matching
- **Analytics Dashboard**: Detailed insights and reports
- **Multi-language Support**: Internationalization
- **Advanced Search**: AI-powered search and recommendations

---

**CampusGigs** - Empowering students to earn money and build connections through meaningful gigs and opportunities. 