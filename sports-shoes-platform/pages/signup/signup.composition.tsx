import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Signup } from './signup.js';

export const BasicSignup = () => {
  return (
    <MockProvider initialRoute="/signup">
      <Signup />
    </MockProvider>
  );
};

export const SignupWithCustomRedirect = () => {
  return (
    <MockProvider initialRoute="/signup">
      <Signup redirectPath="/dashboard" />
    </MockProvider>
  );
};

export const MobileSignupView = () => {
  return (
    <MockProvider initialRoute="/signup" style={{ maxWidth: '480px', margin: '0 auto' }}>
      <Signup />
    </MockProvider>
  );
};