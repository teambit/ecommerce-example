import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Homepage } from './homepage.js';

export const BasicHomepage = () => (
  <MockProvider>
    <ShopOnlineTheme>
      <Homepage />
    </ShopOnlineTheme>
  </MockProvider>
);

export const CustomHomepage = () => (
  <MockProvider>
    <ShopOnlineTheme>
      <Homepage 
        heroTitle="Run Faster, Jump Higher, Perform Better" 
        heroSubtitle="Discover our premium collection of sports shoes designed to enhance your athletic performance and style."
        heroImageUrl="https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
        heroPrimaryCta="Explore Collection"
        featuresTitle="Why Athletes Choose Us"
        featuresCaption="PERFORMANCE FEATURES"
        footerBrandName="AthleteShoes"
      />
    </ShopOnlineTheme>
  </MockProvider>
);

export const WithCustomFooterLogo = () => {
  const CustomLogo = () => (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '10px',
      fontSize: '24px',
      fontWeight: 'bold'
    }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
      </svg>
      SpeedRunners
    </div>
  );

  return (
    <MockProvider>
      <ShopOnlineTheme>
        <Homepage 
          footerLogo={<CustomLogo />}
          footerBrandName="SpeedRunners"
        />
      </ShopOnlineTheme>
    </MockProvider>
  );
};