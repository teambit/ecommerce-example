/* eslint-disable no-alert */
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { CtaButton } from './cta-button.js';

export const PrimaryButton = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <CtaButton onClick={() => alert('Primary button clicked!')}>
          Shop New Arrivals
        </CtaButton>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const SecondaryButton = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <CtaButton 
          appearance="secondary"
          onClick={() => alert('Secondary button clicked!')}
        >
          Explore Collection
        </CtaButton>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const TertiaryButton = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <CtaButton 
          appearance="tertiary"
          onClick={() => alert('Tertiary button clicked!')}
        >
          View Details
        </CtaButton>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const LinkButton = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <CtaButton 
          href="/products/running-shoes"
          appearance="primary"
        >
          Shop Running Shoes
        </CtaButton>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const ExternalLinkButton = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <CtaButton 
          href="https://example.com/sale"
          external={true}
          appearance="secondary"
        >
          View Special Offers
        </CtaButton>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const DisabledButton = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <CtaButton 
          disabled={true}
          onClick={() => alert('This should not trigger!')}
        >
          Out of Stock
        </CtaButton>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};