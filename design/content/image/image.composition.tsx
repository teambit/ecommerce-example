import React from 'react';
import { Image } from './image.js';

export const BasicImage = () => {
  return (
    <Image 
      src="https://images.unsplash.com/photo-1584293485045-3b38c835789c?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBwcm9kdWN0JTIwc2hvdHxlbnwxfDB8fG9yYW5nZXwxNzQ0MTU4MTAwfDA&ixlib=rb-4.0.3"
      alt="Running shoes product shot on orange background"
      width="100%"
      height="auto"
    />
  );
};

export const ImageWithCustomDimensions = () => {
  return (
    <div style={{ maxWidth: '400px' }}>
      <Image 
        src="https://images.unsplash.com/photo-1579041925269-c0e75d501785?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxydW5uaW5nJTIwc2hvZXMlMjBwcm9kdWN0JTIwc2hvdHxlbnwxfDB8fG9yYW5nZXwxNzQ0MTU4MTAwfDA&ixlib=rb-4.0.3"
        alt="Orange and black sports shoe product shot"
        height={300}
        objectFit="contain"
      />
    </div>
  );
};

export const ImageWithObjectFitCover = () => {
  return (
    <div style={{ maxWidth: '300px', height: '300px' }}>
      <Image 
        src="https://images.unsplash.com/photo-1472289065668-ce650ac443d2?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw4fHxydW5uaW5nJTIwc2hvZXMlMjBwcm9kdWN0JTIwc2hvdHxlbnwxfDB8fG9yYW5nZXwxNzQ0MTU4MTAwfDA&ixlib=rb-4.0.3"
        alt="Minimalist pencils on yellow surface"
        objectFit="cover"
        style={{ height: '100%' }}
      />
    </div>
  );
};

export const ImageGrid = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', maxWidth: '600px' }}>
      <Image 
        src="https://images.unsplash.com/photo-1582142507449-a6d837657400?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw3fHxydW5uaW5nJTIwc2hvZXMlMjBwcm9kdWN0JTIwc2hvdHxlbnwxfDB8fG9yYW5nZXwxNzQ0MTU4MTAwfDA&ixlib=rb-4.0.3"
        alt="Black and clear glass container on orange background"
        height={200}
      />
      <Image 
        src="https://images.unsplash.com/photo-1511107898938-65e7577d8fcf?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxMHx8cnVubmluZyUyMHNob2VzJTIwcHJvZHVjdCUyMHNob3R8ZW58MXwwfHxvcmFuZ2V8MTc0NDE1ODEwMHww&ixlib=rb-4.0.3"
        alt="Book on grey marble bookends"
        height={200}
      />
    </div>
  );
};