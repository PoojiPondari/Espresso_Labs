

https://github.com/user-attachments/assets/19b56614-6232-431a-8922-b8d08ed22492

# Real-Time Chat Application

A real-time chat application built with ReactJS, TypeScript, Node.js, Express, and Socket.IO that allows users to join different chat rooms and interact in real-time.

## Features

- **Real-Time Communication**: Bidirectional messaging using Socket.IO
- **Authentication**: Google OAuth integration for secure user access
- **Multiple Chat Rooms**: Dynamic room creation and joining
- **Online Users**: Real-time display of users in each room
- **Message History**: In-memory message storage per room
- **Modern UI**: Beautiful, responsive interface with TypeScript

## Tech Stack

### Frontend
- ReactJS with TypeScript
- Socket.IO Client
- React Router for navigation
- Tailwind CSS for styling
- React Icons

### Backend
- Node.js with Express
- Socket.IO for real-time communication
- Google OAuth for authentication
- TypeScript for type safety

## Project Structure

```
Espreso_assesment/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/         # Custom hooks
│   │   ├── types/         # TypeScript types
│   │   ├── utils/         # Utility functions
│   │   └── App.tsx        # Main app component
│   ├── package.json
│   └── tsconfig.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── routes/        # Express routes
│   │   ├── socket/        # Socket.IO handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── types/         # TypeScript types
│   │   └── server.ts      # Main server file
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start (Recommended)

**For Windows:**
```bash
.\setup.bat
```

**For Linux/macOS:**
```bash
chmod +x setup.sh
./setup.sh
```

**Manual Setup:**

1. **Install dependencies:**
```bash
npm run install:all
```

2. **Start the application:**
```bash
npm run dev
```

3. **Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### Development Mode Features

The application is configured to work in **development mode** without requiring Google OAuth setup:

- ✅ **Mock Authentication**: Automatically logs in as "Demo User"
- ✅ **Real-time Messaging**: Full Socket.IO functionality
- ✅ **Room Management**: Create and join chat rooms
- ✅ **Online Users**: See who's currently in each room

### Production Setup (Optional)

To enable Google OAuth authentication:

1. **Set up Google OAuth credentials** at [Google Cloud Console](https://console.cloud.google.com/)
2. **Create a `.env` file** in the server directory:
```env
PORT=3001
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
SESSION_SECRET=your_session_secret
FRONTEND_URL=http://localhost:3000
```
3. **Restart the servers** to enable OAuth authentication

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Create OAuth 2.0 credentials
5. Add `http://localhost:3001/auth/google/callback` to authorized redirect URIs
6. Copy the Client ID and Client Secret to your `.env` file

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Click "Sign in with Google" to authenticate
3. Create a new chat room or join an existing one
4. Start chatting in real-time!

## Architecture

### Frontend Architecture
- **Component-based**: Modular React components for reusability
- **TypeScript**: Type safety throughout the application
- **Custom Hooks**: Encapsulated logic for Socket.IO and authentication
- **Context API**: Global state management for user and room data

### Backend Architecture
- **RESTful API**: Express routes for authentication and room management
- **Socket.IO**: Real-time bidirectional communication
- **Session Management**: Secure user sessions with Express sessions
- **Room Management**: In-memory storage for rooms and messages

### Real-Time Communication Flow
1. User connects to Socket.IO server
2. User joins a specific room
3. Messages are broadcasted to all users in the room
4. Online user list is updated in real-time
5. Room events (user join/leave) are broadcasted

## What I'd Improve With More Time

### Performance & Scalability
- **Database Integration**: Replace in-memory storage with MongoDB or PostgreSQL
- **Redis**: Implement Redis for session storage and message caching
- **Load Balancing**: Add multiple Socket.IO servers with Redis adapter
- **Message Pagination**: Implement infinite scroll for message history

### Security & Features
- **Message Encryption**: End-to-end encryption for messages
- **File Sharing**: Support for image and file uploads
- **Push Notifications**: Browser notifications for new messages
- **User Profiles**: Customizable user profiles and avatars
- **Message Reactions**: Like, react, and reply to messages

### Testing & Quality
- **Unit Tests**: Jest testing for components and utilities
- **E2E Tests**: Cypress or Playwright for end-to-end testing
- **Error Handling**: Comprehensive error boundaries and logging
- **Accessibility**: ARIA labels and keyboard navigation

### User Experience
- **Typing Indicators**: Show when users are typing
- **Message Status**: Read receipts and delivery status
- **Dark Mode**: Theme switching capability
- **Mobile Optimization**: Progressive Web App features

## API Endpoints

### Authentication
- `GET /auth/google` - Initiate Google OAuth
- `GET /auth/google/callback` - Google OAuth callback
- `GET /auth/logout` - Logout user

### Rooms
- `GET /api/rooms` - Get all chat rooms
- `POST /api/rooms` - Create a new chat room
- `GET /api/rooms/:id` - Get room details

### Socket.IO Events
- `join-room` - Join a chat room
- `leave-room` - Leave a chat room
- `send-message` - Send a message to a room
- `typing` - User typing indicator
- `stop-typing` - Stop typing indicator

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - feel free to use this project for learning and development. 
