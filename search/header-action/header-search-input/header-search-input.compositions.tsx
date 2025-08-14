import { MemoryRouter } from 'react-router-dom';
import { HeaderSearchInput } from './header-search-input.js';

export const BasicHeaderSearchInput = () => {
  return (
    <MemoryRouter>
      <HeaderSearchInput />
    </MemoryRouter>
  );
};

export const WithCustomPlaceholder = () => {
  return (
    <MemoryRouter>
      <HeaderSearchInput 
        placeholder="Find shoes, clothing, and more..." 
      />
    </MemoryRouter>
  );
};

export const WithDefaultQuery = () => {
  return (
    <MemoryRouter>
      <HeaderSearchInput 
        defaultQuery="running shoes" 
        buttonText="Find"
      />
    </MemoryRouter>
  );
};

export const CustomizedHeaderSearch = () => {
  return (
    <MemoryRouter>
      <div style={{ padding: '20px', background: '#f5f5f5' }}>
        <HeaderSearchInput 
          placeholder="What are you looking for today?"
          buttonText="Go"
          className="custom-search"
          style={{ maxWidth: '500px' }}
        />
      </div>
    </MemoryRouter>
  );
};