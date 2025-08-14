import { MemoryRouter } from 'react-router-dom';
import { NotFoundPage } from './not-found-page.js';

export const BasicNotFoundPage = () => {
  return (
    <MemoryRouter>
      <NotFoundPage />
    </MemoryRouter>
  );
};

export const WithCustomContent = () => {
  return (
    <MemoryRouter>
      <NotFoundPage 
        title="Oops! Page Missing"
        description="We couldn't find the sports shoes you were looking for. Please try a different page or head back to our homepage to browse our collection."
        homeLinkText="Browse Collection"
      />
    </MemoryRouter>
  );
};

export const WithCustomImage = () => {
  return (
    <MemoryRouter>
      <NotFoundPage 
        imageSrc="https://storage.googleapis.com/shoponline-bucket/assets/404-running-shoes.png"
        imageAlt="Running shoes not found"
        title="These Shoes Ran Away!"
        description="Looks like the shoes you were looking for sprinted off the page. Let's find you some others that won't run away!"
      />
    </MemoryRouter>
  );
};