import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ImageSlider } from './image-slider.js';

const productImages = [
  'https://images.unsplash.com/photo-1584293485045-3b38c835789c?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
  'https://images.unsplash.com/photo-1579041925269-c0e75d501785?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
  'https://images.unsplash.com/photo-1585314614250-d213876625e1?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw0fHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
  'https://images.unsplash.com/photo-1582142507449-a6d837657400?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw1fHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3'
];

export const BasicImageSlider = () => {
  return (
    <MockProvider>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <ImageSlider 
          images={productImages} 
          alt="Product showcase"
        />
      </div>
    </MockProvider>
  );
};

export const WithAutoPlay = () => {
  return (
    <MockProvider>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <ImageSlider 
          images={productImages} 
          alt="Product showcase with autoplay"
          autoPlayInterval={3000}
        />
      </div>
    </MockProvider>
  );
};

export const MinimalistSlider = () => {
  return (
    <MockProvider>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <ImageSlider 
          images={[
            'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw2fHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
            'https://images.unsplash.com/photo-1511107898938-65e7577d8fcf?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw3fHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3'
          ]} 
          alt="Minimalist product view"
          showIndicators={false}
        />
      </div>
    </MockProvider>
  );
};

export const IndicatorsOnlySlider = () => {
  return (
    <MockProvider>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <ImageSlider 
          images={[
            'https://images.unsplash.com/photo-1548111182-8c8189a3aa69?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw4fHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
            'https://images.unsplash.com/photo-1616449458092-f41670b2367c?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw5fHxwcm9kdWN0JTIwc2hvZXN8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODM3NXww&ixlib=rb-4.0.3',
            'https://images.unsplash.com/photo-1507327667785-fa7adba0a4ec?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxMHx8cHJvZHVjdCUyMHNob2VzfGVufDF8MHx8b3JhbmdlfDE3NDQxNTgzNzV8MA&ixlib=rb-4.0.3'
          ]} 
          alt="Product indicators only"
          showArrows={false}
          initialSlide={1}
        />
      </div>
    </MockProvider>
  );
};