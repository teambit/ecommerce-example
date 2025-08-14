import React, { useState } from 'react';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { TextInput } from './text-input.js';

export const BasicTextInput = () => {
  const [value, setValue] = useState('');
  
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px', maxWidth: '400px' }}>
        <TextInput 
          id="basic-input"
          value={value}
          onChange={setValue}
          placeholder="Enter your text here"
          label="Text Input"
        />
      </div>
    </ShopOnlineTheme>
  );
};

export const EmailInputWithLabel = () => {
  const [value, setValue] = useState('');
  
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px', maxWidth: '400px' }}>
        <TextInput 
          id="email-input"
          type="email"
          value={value}
          onChange={setValue}
          placeholder="example@email.com"
          label="Email Address"
          required
        />
      </div>
    </ShopOnlineTheme>
  );
};

export const PasswordInput = () => {
  const [value, setValue] = useState('');
  
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px', maxWidth: '400px' }}>
        <TextInput 
          id="password-input"
          type="password"
          value={value}
          onChange={setValue}
          placeholder="Enter your password"
          label="Password"
        />
      </div>
    </ShopOnlineTheme>
  );
};

export const InputWithError = () => {
  const [value, setValue] = useState('test');
  
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px', maxWidth: '400px' }}>
        <TextInput 
          id="error-input"
          value={value}
          onChange={setValue}
          placeholder="Enter your username"
          label="Username"
          error="This username is already taken"
        />
      </div>
    </ShopOnlineTheme>
  );
};