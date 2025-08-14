import { MemoryRouter } from 'react-router-dom';
import { Logo } from '@shop-online/design.content.logo';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Footer } from './footer.js';

// Basic footer with default values
export const BasicFooter = () => {
  return (
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );
};

// Footer with custom brand and sections
export const CustomFooter = () => {
  return (
    <MemoryRouter>
      <Footer 
        brandName="RunPro Athletes"
        copyrightText="Premium athletic footwear. All rights reserved."
        copyrightYear={2023}
        linkSections={[
          {
            title: 'Shop',
            links: [
              { label: 'New Arrivals', href: '/new-arrivals' },
              { label: 'Best Sellers', href: '/best-sellers' },
              { label: 'Sale', href: '/sale' },
              { label: 'Collections', href: '/collections' },
            ],
          },
          {
            title: 'Customer Service',
            links: [
              { label: 'Contact Us', href: '/contact' },
              { label: 'Track Order', href: '/track-order' },
              { label: 'Warranty', href: '/warranty' },
              { label: 'Store Locator', href: '/stores' },
            ],
          },
          {
            title: 'About',
            links: [
              { label: 'Our Story', href: '/our-story' },
              { label: 'Athletes', href: '/athletes' },
              { label: 'Press', href: '/press' },
              { label: 'Affiliates', href: '/affiliates' },
            ],
          },
        ]}
      />
    </MemoryRouter>
  );
};

// Footer with logo and without newsletter
export const FooterWithLogo = () => {
  return (
    <MemoryRouter>
      <Footer
        logo={<Logo name="ShoeSpot" slogan="Run Your Way" size={50} />}
        showNewsletter={false}
        socialIcons={[
          {
            name: 'Instagram',
            href: 'https://instagram.com',
            external: true,
            icon: () => (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            ),
          },
          {
            name: 'Twitter',
            href: 'https://twitter.com',
            external: true,
            icon: () => (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            ),
          },
        ]}
      />
    </MemoryRouter>
  );
};

// Footer in a mock provider environment
export const FooterInMockProvider = () => {
  return (
    <MockProvider initialRoute="/">
      <Footer 
        brandName="SportsElite" 
        copyrightText="Leading the way in sports footwear."
        linkSections={[
          {
            title: 'Categories',
            links: [
              { label: 'Running', href: '/running' },
              { label: 'Training', href: '/training' },
              { label: 'Outdoor', href: '/outdoor' },
            ],
          },
          {
            title: 'Help',
            links: [
              { label: 'Size Guide', href: '/size-guide' },
              { label: 'Shipping', href: '/shipping' },
              { label: 'Returns', href: '/returns' },
            ],
          },
        ]}
      />
    </MockProvider>
  );
};