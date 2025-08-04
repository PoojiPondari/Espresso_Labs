import request from 'supertest';
import express from 'express';
import session from 'express-session';
import passport from 'passport';

// Mock the server setup for testing
const app = express();

app.use(session({
  secret: 'test-secret',
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

describe('Authentication', () => {
  test('should redirect to Google OAuth', async () => {
    const response = await request(app)
      .get('/auth/google')
      .expect(302);
    
    expect(response.header.location).toContain('accounts.google.com');
  });

  test('should handle logout', async () => {
    const response = await request(app)
      .get('/auth/logout')
      .expect(302);
    
    expect(response.header.location).toBe('http://localhost:3000/');
  });
}); 