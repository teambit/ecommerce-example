// @ts-nocheck
import { useState } from 'react';
import classNames from 'classnames';
import { Card } from '@shop-online/design.content.card';
import { Image } from '@shop-online/design.content.image';
import { Link } from '@shop-online/design.navigation.link';
import { Badge } from '@shop-online/design.content.badge';
import { Heading } from '@shop-online/design.typography.heading';
import { Paragraph } from '@shop-online/design.typography.paragraph';
import { Price } from '@shop-online/products.ui.price';
import { Product } from '@shop-online/products.entities.product';
import type { ProductCardProps } from './product-card-props-type.js';
import styles from './product-card.module.scss';

/**
 * A product card component for displaying sports shoes products
 * with image, title, price, and description.
 */
export function ProductCard({
  product,
  onClick,
  onAddToCart,
  className,
  style
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  // Calculate discount if applicable
  const hasDiscount = product.price < 200; // Mock discount condition
  const originalPrice = hasDiscount ? product.price * 1.25 : undefined;
  const discountPercentage = hasDiscount ? 20 : undefined;
  
  // Determine category badge properties
  const categoryMap = {
    'running': { label: 'Running', color: 'primary' },
    'basketball': { label: 'Basketball', color: 'secondary' },
    'training': { label: 'Training', color: 'accent' },
    'lifestyle': { label: 'Lifestyle', color: 'info' }
  };
  
  // Mock category based on product ID for demo purposes
  const mockCategory = ['running', 'basketball', 'training', 'lifestyle'][parseInt(product.id, 10) % 4] as keyof typeof categoryMap;
  const category = categoryMap[mockCategory];
  
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  return (
    <Card
      className={classNames(styles.productCard, className)}
      style={style}
      interactive={!!onClick}
      onClick={onClick}
      variant="elevated"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseEnterCapture={() => setIsHovered(true)}
      onMouseLeaveCapture={() => setIsHovered(false)}
    >
      <div className={styles.imageContainer}>
        <Image 
          src={product.imageUrl || "https://images.unsplash.com/photo-1615290643080-e379930bf0cb?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw0fHxydW5uaW5nJTIwc2hvZXN8ZW58MXwxfHxvcmFuZ2V8MTc0NDE1OTY5Nnww&ixlib=rb-4.0.3"} 
          alt={product.name}
          className={styles.image}
          objectFit="cover"
        />
        
        <Badge 
          label={category.label}
          color={category.color as any}
          variant="filled"
          size="small"
          className={styles.categoryBadge}
        />
        
        {hasDiscount && (
          <Badge
            label={`-${discountPercentage}%`}
            color="error"
            variant="filled"
            size="small"
            className={styles.discountBadge}
          />
        )}
      </div>
      
      <div className={styles.content}>
        <Heading level={3} visualLevel={5} className={styles.title}>
          {product.name}
        </Heading>
        
        <Paragraph size="small" className={styles.description}>
          {product.description}
        </Paragraph>
        
        <div className={styles.footer}>
          <div>
            {hasDiscount && originalPrice && (
              <span className={styles.originalPrice}>
                ${originalPrice.toFixed(2)}
              </span>
            )}
            <Price 
              price={product.price} 
              isDiscounted={hasDiscount}
              originalPrice={originalPrice}
            />
          </div>
          
          <div className={styles.actions}>
            <Link 
              href={`/products/${product.id}`}
            >
              View Details
            </Link>
            
            <Badge
              label="Add to Cart"
              color="primary"
              variant={isHovered ? "filled" : "outlined"}
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation();
                handleAddToCart();
              }}
              clickable
            />
          </div>
        </div>
      </div>
    </Card>
  );
}