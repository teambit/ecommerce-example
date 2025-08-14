import React from 'react';

export type SliderArrowProps = {
  /**
   * Direction of the arrow
   */
  direction: 'left' | 'right';
  
  /**
   * Additional CSS class
   */
  className?: string;
};

export function SliderArrow({ direction, className }: SliderArrowProps) {
  return (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: direction === 'left' ? 'rotate(180deg)' : 'none' }}
    >
      <path 
        d="M9 6L15 12L9 18" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}