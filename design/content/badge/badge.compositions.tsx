import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Badge } from './badge.js';

// Mock icon component for the compositions
const TagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/>
  </svg>
);

const FireIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM12 20c-3.31 0-6-2.69-6-6 0-1.53.3-3.04.86-4.43 1.01 1.01 2.41 1.63 3.97 1.63 2.66 0 4.75-1.83 5.28-4.43C17.34 8.97 18 11.44 18 14c0 3.31-2.69 6-6 6z"/>
  </svg>
);

export const BasicBadges = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Badge label="New" />
        <Badge label="Sale" color="error" />
        <Badge label="Limited Edition" color="accent" />
        <Badge label="Popular" color="secondary" />
      </div>
    </ShopOnlineTheme>
  );
};

export const BadgeVariants = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Badge label="Filled" variant="filled" />
        <Badge label="Outlined" variant="outlined" />
        <Badge label="Subtle" variant="subtle" />
      </div>
    </ShopOnlineTheme>
  );
};

export const BadgeSizes = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <Badge label="Small" size="small" />
        <Badge label="Medium" size="medium" />
        <Badge label="Large" size="large" />
      </div>
    </ShopOnlineTheme>
  );
};

export const BadgesWithIcons = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Badge label="New Arrival" icon={FireIcon} color="accent" />
        <Badge label="Sale 50% Off" icon={TagIcon} color="error" />
        <Badge label="Limited Stock" icon={FireIcon} variant="outlined" color="warning" />
      </div>
    </ShopOnlineTheme>
  );
};

export const SportsCategories = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Badge label="Running" variant="subtle" />
        <Badge label="Basketball" variant="outlined" color="secondary" />
        <Badge label="Training" variant="filled" color="info" />
        <Badge label="Lifestyle" variant="outlined" color="accent" />
      </div>
    </ShopOnlineTheme>
  );
};