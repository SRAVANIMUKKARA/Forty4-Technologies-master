# User Management Dashboard

A full-stack web application for managing users with CRUD operations. Built with React.js frontend and Node.js/Express backend, connected to MongoDB database.

## 🚀 Tech Stack

### Frontend
- **React.js** - UI library with functional components and hooks
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Express Validator** - Server-side validation
- **CORS** - Cross-origin resource sharing

## 📋 Features

### Core Functionality
- **Dashboard**: View all users in a responsive card layout
- **Create User**: Add new users with comprehensive form validation
- **View Details**: Detailed user information page
- **Edit User**: Update existing user information
- **Delete User**: Remove users with confirmation dialog

### User Data Fields
- Name (required)
- Email (required, validated, unique)
- Phone (required)
- Company (required)
- Address:
  - Street (required)
  - City (required)
  - Zipcode (required)
  - Geographic coordinates (lat/lng, optional)

### Validation
- **Client-side**: Real-time form validation with error messages
- **Server-side**: Express-validator with comprehensive rules
- **Database-level**: Mongoose schema validation

### UI/UX Features
- Responsive design (mobile, tablet, desktop)
- Loading states and error handling
- Smooth animations and hover effects
- Professional, clean interface
- Accessible navigation

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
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

3. **Environment Configuration:**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` file with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/usermanagement
   PORT=5000
   ```

4. **Start MongoDB:**
   - Local: `mongod` (if installed locally)
   - Atlas: Use your connection string

5. **Run the backend server:**
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

   Server will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to project root (where package.json is):**
   ```bash
   cd ..
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   Application will open at `http://localhost:5173`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get single user |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |
| GET | `/api/health` | Health check |

### Sample API Usage

**Create User:**
```javascript
POST /api/users
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "123-456-7890",
  "company": "Acme Inc",
  "address": {
    "street": "123 Main St",
    "city": "Anytown",
    "zipcode": "12345",
    "geo": {
      "lat": 40.7128,
      "lng": -74.0060
    }
  }
}
```

## 📁 Project Structure

```
├── src/                    # Frontend source code
│   ├── components/         # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── UserCard.jsx
│   │   ├── UserForm.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   ├── pages/             # Page components
│   │   ├── Dashboard.jsx
│   │   ├── CreateUser.jsx
│   │   ├── UserDetails.jsx
│   │   └── EditUser.jsx
│   ├── context/           # React Context
│   │   └── UserContext.jsx
│   ├── services/          # API service layer
│   │   └── api.js
│   ├── App.jsx           # Main App component
│   └── main.jsx          # Entry point
├── backend/              # Backend source code
│   ├── models/           # Mongoose models
│   │   └── User.js
│   ├── routes/           # Express routes
│   │   └── users.js
│   ├── server.js         # Server entry point
│   └── package.json      # Backend dependencies
├── package.json          # Frontend dependencies
└── README.md            # Project documentation
```

## 🔧 Development Features

- **Hot reload** for both frontend and backend
- **Error boundaries** and comprehensive error handling
- **Responsive design** with mobile-first approach
- **Form validation** on multiple levels
- **Loading states** for better user experience
- **Context API** for state management
- **Modular architecture** for maintainability

## 🚀 Deployment

### Frontend (Vite Build)
```bash
npm run build
# Deploy dist/ folder to your hosting provider
```

### Backend
```bash
# Set NODE_ENV=production in your environment
npm start
```

### Environment Variables for Production
```
MONGODB_URI=your_production_mongodb_uri
PORT=5000
NODE_ENV=production
```

## 📝 Additional Notes

- **Database**: MongoDB with proper indexing for performance
- **Validation**: Comprehensive client and server-side validation
- **Error Handling**: Graceful error handling throughout the application
- **Security**: Input sanitization and validation
- **Performance**: Optimized queries and responsive design
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.