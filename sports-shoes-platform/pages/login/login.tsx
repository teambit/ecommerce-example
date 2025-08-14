import React, { useState } from 'react';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import { Flex } from '@shop-online/design.layouts.flex';
import { Heading } from '@shop-online/design.typography.heading';
import { TextInput } from '@shop-online/design.inputs.text-input';
import { Button } from '@shop-online/design.actions.button';
import classNames from 'classnames';
import styles from './login.module.scss';

/**
 * Props for the Login component
 */
export type LoginProps = {
  /**
   * Optional callback for successful login
   */
  onLoginSuccess?: (user: any) => void;
  /**
   * Optional custom class name
   */
  className?: string;
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * Login component for the Sports Shoes Platform
 * 
 * This component provides a user-friendly login interface with input validation
 * and error handling. It leverages the authentication hooks from the platform.
 */
export function Login({ onLoginSuccess, className, style }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!username.trim() || !password.trim()) {
      setFormError('Please enter both username and password');
      return;
    }
    
    setIsLoading(true);
    setFormError('');
    
    try {
      const user = await login(username, password);
      if (onLoginSuccess) {
        onLoginSuccess(user);
      }
    } catch (err) {
      // Error is already handled by the useAuth hook
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex 
      direction="column" 
      alignItems="center" 
      justifyContent="center" 
      className={classNames(styles.loginContainer, className)} 
      style={style}
    >
      <div className={styles.loginCard}>
        <Heading level={2} className={styles.loginHeading}>
          Login to Sports Shoes
        </Heading>
        
        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <TextInput
            id="username"
            label="Username or Email"
            value={username}
            onChange={setUsername}
            placeholder="Enter your username or email"
            required
          />
          
          <TextInput
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            type="password"
            placeholder="Enter your password"
            required
          />
          
          {(formError || error) && (
            <div className={styles.errorMessage}>
              {formError || (error && error.message)}
            </div>
          )}
          
          <Button 
            type="submit" 
            disabled={isLoading}
            className={styles.loginButton}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
          
          <div className={styles.formFooter}>
            <a href="/signup" className={styles.signupLink}>
              Don&apos;t have an account? Sign up
            </a>
            <a href="/forgot-password" className={styles.forgotPasswordLink}>
              Forgot password?
            </a>
          </div>
        </form>
      </div>
    </Flex>
  );
}