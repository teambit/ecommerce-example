import React, { useState } from 'react';
import classNames from 'classnames';
import styles from './image.module.scss';
import type { ImageProps } from './image-type.js';

/**
 * A responsive image component for the sports shoes platform
 */
export function Image({
  src,
  alt,
  width,
  height,
  className,
  style,
  onLoad,
  onError,
  loading = 'lazy',
  objectFit = 'cover',
}: ImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const imgStyle: React.CSSProperties = {
    width,
    height,
    objectFit,
    ...style,
  };

  return (
    <div
      className={classNames(
        styles.container,
        {
          [styles.loaded]: isLoaded,
          [styles.error]: hasError,
        },
        className
      )}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          style={imgStyle}
          className={styles.image}
          onLoad={handleLoad}
          onError={handleError}
          loading={loading}
        />
      ) : (
        <div className={styles.fallback}>
          <span className={styles.fallbackText}>Image not available</span>
        </div>
      )}
      {!isLoaded && !hasError && <div className={styles.loader} />}
    </div>
  );
}