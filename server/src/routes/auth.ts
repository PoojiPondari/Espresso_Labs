import { Router } from 'express';
import passport from 'passport';
import { AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// Google OAuth routes
router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));

router.get('/google/callback',
  passport.authenticate('google', {
    failureRedirect: process.env.FRONTEND_URL + '/login',
    session: true
  }),
  (req, res) => {
    res.redirect(process.env.FRONTEND_URL + '/chat');
  }
);

// Logout route
router.get('/logout', (req: AuthenticatedRequest, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.redirect(process.env.FRONTEND_URL + '/');
  });
});

// Get current user
router.get('/me', (req: AuthenticatedRequest, res) => {
  if (req.isAuthenticated()) {
    res.json({ user: req.user });
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

export default router; 