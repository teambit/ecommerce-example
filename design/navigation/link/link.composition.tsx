import { MemoryRouter } from 'react-router-dom';
import { Link } from './link.js';

export const BasicLink = () => {
  return (
    <MemoryRouter>
      <Link href="/products">Shop Products</Link>
    </MemoryRouter>
  );
};

export const ExternalLink = () => {
  return (
    <MemoryRouter>
      <Link href="https://example.com" external target="_blank">
        Visit External Site
      </Link>
    </MemoryRouter>
  );
};

export const CustomStyledLink = () => {
  return (
    <MemoryRouter>
      <Link href="/special-offers" className="custom-link" style={{ fontWeight: 'bold' }}>
        Special Offers
      </Link>
    </MemoryRouter>
  );
};

export const LinkWithCallback = () => {
  return (
    <MemoryRouter>
      <Link 
        href="/cart" 
        onClick={(e) => {
          console.log('Link clicked');
          // Prevent default behavior if needed
          // e.preventDefault();
        }}
      >
        View Cart
      </Link>
    </MemoryRouter>
  );
};