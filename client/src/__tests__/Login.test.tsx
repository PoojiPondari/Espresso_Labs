import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import Login from '../components/Login';

// Mock the auth context
jest.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    login: jest.fn(),
    loading: false
  })
}));

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Login Component', () => {
  test('renders login form', () => {
    renderWithProviders(<Login />);
    
    expect(screen.getByText('Welcome to ChatApp')).toBeInTheDocument();
    expect(screen.getByText('Sign in with Google')).toBeInTheDocument();
  });

  test('displays features list', () => {
    renderWithProviders(<Login />);
    
    expect(screen.getByText('Real-time messaging')).toBeInTheDocument();
    expect(screen.getByText('Multiple chat rooms')).toBeInTheDocument();
    expect(screen.getByText("See who's online")).toBeInTheDocument();
    expect(screen.getByText('Secure authentication')).toBeInTheDocument();
  });

  test('shows loading state', () => {
    jest.mocked(useAuth).mockReturnValue({
      login: jest.fn(),
      loading: true
    });

    renderWithProviders(<Login />);
    
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
}); 