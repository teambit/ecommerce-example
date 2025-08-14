import { TokenViewer } from '@bitdesign/sparks.sparks-theme';
import { useTheme } from './shop-online-theme-provider.js';
import { ShopOnlineTheme } from './shop-online-theme.js';

function ViewTokens() {
  const theme = useTheme();
  return <TokenViewer theme={theme} />;
}

export const LightTheme = () => {
  return (
    <ShopOnlineTheme>
      <ViewTokens />
    </ShopOnlineTheme>
  );
};

export const DarkTheme = () => {
  return (
    <ShopOnlineTheme initialTheme='dark'>
      <ViewTokens />
    </ShopOnlineTheme>
  );
};

export const ThemeSwitchDemo = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Shop Online Theme</h1>
        <p>This theme provides design tokens for a sports shoes e-commerce platform.</p>
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          justifyContent: 'center', 
          marginTop: '20px' 
        }}>
          <button style={{ 
            padding: '10px 20px', 
            backgroundColor: 'var(--colors-primary-default)', 
            color: 'white', 
            border: 'none', 
            borderRadius: 'var(--borders-radius-small)',
            cursor: 'pointer'
          }}>
            Shop Now
          </button>
          <button style={{ 
            padding: '10px 20px', 
            backgroundColor: 'var(--colors-secondary-default)', 
            color: 'white', 
            border: 'none', 
            borderRadius: 'var(--borders-radius-small)',
            cursor: 'pointer'
          }}>
            View Collection
          </button>
        </div>
      </div>
    </ShopOnlineTheme>
  );
};

export const CategoryColorDemo = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ padding: '20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Shop By Category</h2>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-around', 
          flexWrap: 'wrap', 
          gap: '15px' 
        }}>
          {[
            { name: 'Running', color: 'var(--colors-category-running)' },
            { name: 'Basketball', color: 'var(--colors-category-basketball)' },
            { name: 'Training', color: 'var(--colors-category-training)' },
            { name: 'Lifestyle', color: 'var(--colors-category-lifestyle)' }
          ].map((category) => (
            <div key={category.name} style={{ 
              backgroundColor: category.color, 
              color: 'white', 
              padding: '40px 30px', 
              borderRadius: 'var(--borders-radius-medium)',
              textAlign: 'center',
              minWidth: '150px',
              boxShadow: 'var(--effects-shadows-medium)'
            }}>
              <h3>{category.name}</h3>
              <p style={{ marginTop: '10px' }}>View Collection</p>
            </div>
          ))}
        </div>
      </div>
    </ShopOnlineTheme>
  );
};