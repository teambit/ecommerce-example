import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { PageLayout } from './page-layout.js';

const mockedContent = (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h2>Nike Air Zoom Collection</h2>
    <p>Discover our latest running shoes with Nike Air Zoom technology.</p>
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: '20px',
      flexWrap: 'wrap',
      marginTop: '30px'
    }}>
      {[1, 2, 3].map(item => (
        <div key={item} style={{
          width: '250px',
          padding: '15px',
          backgroundColor: 'var(--colors-surface-secondary)',
          borderRadius: 'var(--borders-radius-medium)',
          boxShadow: 'var(--effects-shadows-small)'
        }}>
          <div style={{
            width: '100%',
            height: '180px',
            backgroundColor: '#f0f0f0',
            borderRadius: 'var(--borders-radius-small)',
            marginBottom: '15px'
          }}></div>
          <h3>Nike Air Zoom Pegasus {36 + item}</h3>
          <p>Running Shoes</p>
          <p style={{ fontWeight: 'bold' }}>$129.99</p>
        </div>
      ))}
    </div>
  </div>
);

export const BasicPageLayout = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <PageLayout
          title="Nike Running Shoes | Shop Online"
          description="Explore our collection of Nike running shoes for maximum comfort and performance."
        >
          {mockedContent}
        </PageLayout>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const WithNavigationTabs = () => {
  const tabs = [
    {
      id: 'running',
      label: 'Running',
      content: mockedContent
    },
    {
      id: 'basketball',
      label: 'Basketball',
      content: (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Nike Basketball Collection</h2>
          <p>Professional-grade basketball shoes for the court.</p>
        </div>
      )
    },
    {
      id: 'training',
      label: 'Training',
      content: (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Nike Training Footwear</h2>
          <p>Versatile shoes designed for gym and training sessions.</p>
        </div>
      )
    }
  ];

  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <PageLayout
          title="Nike Sports Shoes | Categories"
          description="Browse Nike sports shoes by category - running, basketball, and training options available."
          navigationTabs={tabs}
          defaultActiveTabId="running"
        >
          <div>{mockedContent}</div>
        </PageLayout>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const FullSEOSetup = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <PageLayout
          title="Nike Air Jordan | Limited Edition Collection"
          description="Exclusive Air Jordan limited edition collection now available. Premium basketball shoes with iconic design."
          keywords="nike, air jordan, basketball shoes, limited edition, premium sneakers"
          canonicalUrl="https://shop-online.com/nike/air-jordan-collection"
        >
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1>Air Jordan Collection</h1>
            <p style={{ 
              fontSize: 'var(--typography-sizes-body-large)', 
              maxWidth: '800px', 
              margin: '0 auto 40px' 
            }}>
              The legendary basketball shoes worn by Michael Jordan, now available in limited edition colorways.
            </p>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '30px',
              flexWrap: 'wrap' 
            }}>
              {[1, 2].map(item => (
                <div key={item} style={{
                  width: '300px',
                  padding: '20px',
                  backgroundColor: 'var(--colors-surface-secondary)',
                  borderRadius: 'var(--borders-radius-medium)',
                  boxShadow: 'var(--effects-shadows-product-hover)'
                }}>
                  <div style={{
                    width: '100%',
                    height: '220px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: 'var(--borders-radius-small)',
                    marginBottom: '15px'
                  }}></div>
                  <h3>Air Jordan {item === 1 ? 'XXXV' : 'XXXVI'}</h3>
                  <p>Signature Basketball Shoes</p>
                  <p style={{ fontWeight: 'bold' }}>$189.99</p>
                </div>
              ))}
            </div>
          </div>
        </PageLayout>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};