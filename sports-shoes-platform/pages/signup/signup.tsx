import React, { useState } from 'react';
import { Flex } from '@shop-online/design.layouts.flex';
import { Heading } from '@shop-online/design.typography.heading';
import { TextInput } from '@shop-online/design.inputs.text-input';
import { Button } from '@shop-online/design.actions.button';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import styles from './signup.module.scss';

export type SignupProps = {
  /**
   * Additional class name for styling
   */
  className?: string;
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
  /**
   * Redirect path after successful signup
   */
  redirectPath?: string;
};

export function Signup({ 
  className, 
  style, 
  redirectPath = '/products'
}: SignupProps): React.JSX.Element {
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleUsernameChange = (value: string) => setUsername(value);
  const handleEmailChange = (value: string) => setEmail(value);
  const handlePasswordChange = (value: string) => setPassword(value);
  const handleConfirmPasswordChange = (value: string) => setConfirmPassword(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      setFormError('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      await signup(username, email, password);
      navigate(redirectPath);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={classNames(styles.signupContainer, className)} style={style}>
      <Flex direction="column" alignItems="center" justifyContent="center" fullWidth className={styles.formWrapper}>
        <div className={styles.formCard}>
          <Heading level={1} className={styles.title}>Create an Account</Heading>
          <p className={styles.subtitle}>Join our community of sports enthusiasts</p>

          {formError && <div className={styles.errorMessage}>{formError}</div>}

          <form onSubmit={handleSubmit}>
            <Flex direction="column" gap="16px">
              <TextInput
                label="Username"
                value={username}
                onChange={handleUsernameChange}
                placeholder="Enter your username"
                required
              />
              
              <TextInput
                label="Email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your email"
                required
              />
              
              <TextInput
                label="Password"
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Create a password"
                required
              />
              
              <TextInput
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
                placeholder="Confirm your password"
                required
              />
              
              <Button 
                type="submit" 
                disabled={isLoading}
                className={styles.submitButton}
              >
                {isLoading ? 'Creating Account...' : 'Sign Up'}
              </Button>
            </Flex>
          </form>
          
          <div className={styles.loginLinkContainer}>
            <p>Already have an account? <a className={styles.loginLink} href="/login">Log in</a></p>
          </div>
        </div>
      </Flex>
    </div>
  );
}