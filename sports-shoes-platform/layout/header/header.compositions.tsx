import { MemoryRouter } from 'react-router-dom';
import { Logo } from '@shop-online/design.content.logo';
import { Link } from '@shop-online/design.navigation.link';
import { ThemeToggler } from '@shop-online/design.actions.theme-toggler';
import { Flex } from '@shop-online/design.layouts.flex';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Header } from './header.js';

export const BasicHeader = () => {
  return (
    <MockProvider>
      <Header />
    </MockProvider>
  );
};

export const HeaderWithCustomLinks = () => {
  const customLinks = [
    { id: '1', label: 'New Arrivals', href: '/new-arrivals' },
    { id: '2', label: 'Men', href: '/products?gender=men' },
    { id: '3', label: 'Women', href: '/products?gender=women' },
    { id: '4', label: 'Kids', href: '/products?gender=kids' },
    { id: '5', label: 'Sale', href: '/sale' },
  ];

  return (
    <MockProvider>
      <Header links={customLinks} />
    </MockProvider>
  );
};

export const HeaderWithUserSection = () => {
  const UserBar = () => (
    <Flex alignItems="center" gap="var(--spacing-default)">
      <Link href="/cart">Cart (3)</Link>
      <Link href="/account">My Account</Link>
    </Flex>
  );

  const actions = [
    () => <Link href="/wishlist">Wishlist</Link>,
    () => <Link href="/search">Search</Link>,
  ];

  return (
    <MockProvider>
      <Header 
        userBar={<UserBar />}
        actions={actions}
      />
    </MockProvider>
  );
};

export const HeaderWithCustomLogo = () => {
  const customLogo = (
    <Logo 
      name="FastFeet" 
      slogan="Performance Footwear" 
      size={45}
      src="https://storage.googleapis.com/shoe-shop-assets/logo-fast-feet.svg"
    />
  );

  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <Header 
          logo={customLogo}
          showThemeToggler={false}
        />
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};