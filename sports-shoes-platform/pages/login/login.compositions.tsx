import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { mockUser } from '@shop-online/sports-shoes-platform.entities.user';
import { Login } from './login.js';

export const DefaultLogin = () => {
  return (
    <MockProvider>
      <Login />
    </MockProvider>
  );
};

export const LoginWithCustomStyling = () => {
  return (
    <MockProvider>
      <Login className="custom-login" style={{ backgroundColor: '#f5f5f5' }} />
    </MockProvider>
  );
};

export const LoginWithSuccessCallback = () => {
  const handleLoginSuccess = (user: any) => {
    console.log('User logged in successfully:', user);
  };

  return (
    <MockProvider>
      <Login onLoginSuccess={handleLoginSuccess} />
    </MockProvider>
  );
};