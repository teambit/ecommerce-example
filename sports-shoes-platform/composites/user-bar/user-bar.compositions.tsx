import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { mockUser } from '@shop-online/sports-shoes-platform.entities.user';
import { UserBar } from './user-bar.js';

// Logged out state composition
export const LoggedOutUserBar = () => {
  return (
    <MockProvider>
      <UserBar />
    </MockProvider>
  );
};

// Logged in state with menu items
export const LoggedInUserBar = () => {
  const menuItems = [
    {
      name: 'profile',
      label: 'My Profile',
      href: '/profile',
    },
    {
      name: 'orders',
      label: 'My Orders',
      href: '/orders',
    },
    {
      name: 'wishlist',
      label: 'Wishlist',
      href: '/wishlist',
    },
    {
      name: 'settings',
      label: 'Account Settings',
      href: '/settings',
    },
  ];

  return (
    <MockProvider
      mocks={[
        {
          result: {
            data: {
              me: mockUser({
                name: 'John Doe',
                email: 'john.doe@example.com',
                avatar: 'https://i.pravatar.cc/300'
              }).toObject()
            }
          }
        }
      ]}
    >
      <UserBar menuItems={menuItems} />
    </MockProvider>
  );
};

// Custom styling example
export const CustomStyledUserBar = () => {
  const menuItems = [
    {
      name: 'profile',
      label: 'My Profile',
      href: '/profile',
    },
    {
      name: 'orders',
      label: 'My Orders',
      href: '/orders',
    }
  ];

  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ 
          padding: '20px', 
          backgroundColor: 'var(--colors-surface-background)',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <UserBar 
            menuItems={menuItems}
            className="custom-user-bar"
          />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};