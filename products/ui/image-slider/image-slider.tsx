import React, { useState, useEffect, useCallback } from 'react';
import classNames from 'classnames';
import { Image } from '@shop-online/design.content.image';
import { Link } from '@shop-online/design.navigation.link';
import styles from './image-slider.module.scss';
import { SliderArrow } from './slider-arrow.js';

export type ImageSliderProps = {
  /**
   * Array of image URLs to display in the slider
   */
  images: string[];
  
  /**
   * Alternative text for images
   */
  alt?: string;
  
  /**
   * Auto play interval in milliseconds
   * If not provided, auto play is disabled
   */
  autoPlayInterval?: number;
  
  /**
   * Initial slide index to display
   */
  initialSlide?: number;
  
  /**
   * Show or hide navigation arrows
   */
  showArrows?: boolean;
  
  /**
   * Show or hide dot indicators
   */
  showIndicators?: boolean;
  
  /**
   * Optional click handler for when an image is clicked
   */
  onImageClick?: (index: number) => void;
  
  /**
   * Additional CSS class
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function ImageSlider({
  images = [],
  alt = 'Product image',
  autoPlayInterval,
  initialSlide = 0,
  showArrows = true,
  showIndicators = true,
  onImageClick,
  className,
  style
}: ImageSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(initialSlide);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const totalSlides = images.length;

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentSlide(index);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 300);
  }, [isTransitioning]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % totalSlides);
  }, [currentSlide, goToSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
  }, [currentSlide, goToSlide, totalSlides]);

  // Set up auto play if interval is provided
  useEffect(() => {
    if (!autoPlayInterval) return;
    
    const intervalId = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);
    
    // eslint-disable-next-line consistent-return
    return () => clearInterval(intervalId);
  }, [autoPlayInterval, nextSlide]);

  const handleImageClick = (index: number) => {
    if (onImageClick) {
      onImageClick(index);
    }
  };

  if (!images.length) {
    return null;
  }

  return (
    <div 
      className={classNames(styles.sliderContainer, className)} 
      style={style}
    >
      <div className={styles.sliderTrack}>
        {images.map((src, index) => (
          <div 
            key={`slide-${index}`}
            className={classNames(
              styles.slide,
              { 
                [styles.activeSlide]: index === currentSlide,
                [styles.transitioning]: isTransitioning
              }
            )}
            onClick={() => handleImageClick(index)}
          >
            <Image
              src={src}
              alt={`${alt} ${index + 1}`}
              className={styles.slideImage}
              objectFit="cover"
            />
          </div>
        ))}
      </div>

      {showArrows && images.length > 1 && (
        <>
          <button 
            className={classNames(styles.arrowButton, styles.prevButton)} 
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <SliderArrow direction="left" />
          </button>
          <button 
            className={classNames(styles.arrowButton, styles.nextButton)} 
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <SliderArrow direction="right" />
          </button>
        </>
      )}

      {showIndicators && images.length > 1 && (
        <div className={styles.indicators}>
          {images.map((_, index) => (
            <button
              key={`indicator-${index}`}
              className={classNames(
                styles.indicator,
                { [styles.activeIndicator]: index === currentSlide }
              )}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}