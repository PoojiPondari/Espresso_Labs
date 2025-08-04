import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import session from 'express-session';
import passport from 'passport';
import GoogleStrategy from 'passport-google-oauth20';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';

import authRoutes from './routes/auth';
import roomRoutes from './routes/rooms';
import { socketAuth } from './middleware/auth';
import { setupChatHandlers } from './socket/chatHandler';
import { User, ServerToClientEvents, ClientToServerEvents, InterServerEvents, SocketData } from './types';

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
  }
});

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Passport configuration
app.use(passport.initialize());
app.use(passport.session());

// Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  callbackURL: '/auth/google/callback'
}, (accessToken, refreshToken, profile, done) => {
  // Create user object from Google profile
  const user: User = {
    id: profile.id,
    email: profile.emails?.[0]?.value || '',
    name: profile.displayName || '',
    picture: profile.photos?.[0]?.value || '',
    googleId: profile.id
  };
  
  return done(null, user);
}));

passport.serializeUser((user: User, done) => {
  done(null, user);
});

passport.deserializeUser((user: User, done) => {
  done(null, user);
});

// Routes
app.use('/auth', authRoutes);
app.use('/api/rooms', roomRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Socket.IO connection handler
io.on('connection', (socket) => {
  // For development, create a mock user if no session user exists
  let user = socket.request.user as User;
  
  if (!user) {
    // Create mock user for development
    user = {
      id: 'dev-user-1',
      googleId: 'dev-google-id-1',
      name: 'Demo User',
      email: 'demo@example.com',
      picture: 'https://via.placeholder.com/40x40/3B82F6/FFFFFF?text=D'
    };
  }
  
  socket.data.user = user;
  console.log(`User connected: ${user.name} (${socket.id})`);
  
  setupChatHandlers(io, socket);
  
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${user.name} (${socket.id})`);
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
}); 