// Test cases:

// Renders login form.
// Shows error on invalid credentials.
// Inputs have labels and aria attributes.

import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider } from '../context/AuthContext';
import { MemoryRouter } from 'react-router-dom';
import Login from './Login';
import { test, expect } from 'vitest';

test('renders login form', () => {
  render(
    <AuthProvider>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </AuthProvider>
  );
  expect(screen.getByPlaceholderText(/Username/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument();
});

test('shows error on invalid credentials', () => {
  render(
    <AuthProvider>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </AuthProvider>
  );
  fireEvent.change(screen.getByPlaceholderText(/Username/i), {
    target: { value: 'wrong' },
  });
  fireEvent.change(screen.getByPlaceholderText(/Password/i), {
    target: { value: 'wrong' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Login/i }));
  expect(screen.getByText(/Invalid credentials/i)).toBeInTheDocument();
});

test('inputs have labels and aria attributes', () => {
  render(
    <AuthProvider>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </AuthProvider>
  );
  expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Login/i })).toBeInTheDocument();
});
