import React from 'react';
import classNames from 'classnames';
import { Link } from '@shop-online/design.navigation.link';
import { Paragraph } from '@shop-online/design.typography.paragraph';
import { Image } from '@shop-online/design.content.image';
import { SectionLayout } from '@shop-online/design.layouts.section-layout';
import { Card } from '@shop-online/design.content.card';
import styles from './features-section.module.scss';
import { FeatureType } from './feature-type.js';

export type FeaturesSectionProps = {
  /**
   * Title of the features section
   */
  title?: string;
  
  /**
   * Subtitle to display below the title
   */
  subtitle?: string;
  
  /**
   * Caption to display above the title
   */
  caption?: string;
  
  /**
   * List of features to display
   */
  features?: FeatureType[];
  
  /**
   * Text for the call-to-action button
   */
  ctaText?: string;
  
  /**
   * URL for the call-to-action button
   */
  ctaUrl?: string;
  
  /**
   * Background style for the section
   */
  background?: 'default' | 'primary' | 'secondary';
  
  /**
   * Text alignment for the section
   */
  align?: 'left' | 'center' | 'right';
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

const DEFAULT_FEATURES: FeatureType[] = [
  {
    title: 'Advanced Cushioning',
    description: 'Experience ultimate comfort with our responsive cushioning technology that adapts to your stride.',
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Shoe cushioning technology'
  },
  {
    title: 'Breathable Materials',
    description: 'Stay cool and dry with our innovative breathable mesh designed for maximum airflow.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Breathable shoe material'
  },
  {
    title: 'Durable Construction',
    description: 'Built to last with reinforced stitching and premium materials that withstand intense training.',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Durable shoe construction'
  },
  {
    title: 'Eco-Friendly Materials',
    description: 'Sustainable shoes made with recycled materials to reduce environmental impact without compromising performance.',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    alt: 'Eco-friendly shoe materials'
  }
];

export function FeaturesSection({
  title = 'Why Choose Our Sport Shoes',
  subtitle = 'Discover the advanced technology and premium materials that make our shoes the perfect choice for athletes.',
  caption = 'INNOVATIVE FEATURES',
  features = DEFAULT_FEATURES,
  ctaText = 'Shop All Shoes',
  ctaUrl = '/products',
  background = 'default',
  align = 'center',
  className,
  style
}: FeaturesSectionProps) {
  return (
    <SectionLayout
      title={title}
      subtitle={subtitle}
      caption={caption}
      background={background}
      align={align}
      className={classNames(styles.featuresSection, className)}
      style={style}
    >
      <div className={styles.featuresGrid}>
        {features.map((feature, index) => (
          <Card 
            key={index}
            variant="outlined"
            className={styles.featureCard}
          >
            <div className={styles.featureImageContainer}>
              <Image 
                src={feature.image} 
                alt={feature.alt || feature.title}
                className={styles.featureImage}
                objectFit="cover"
              />
            </div>
            <div className={styles.featureContent}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <Paragraph 
                size="default"
                color="secondary"
                className={styles.featureDescription}
              >
                {feature.description}
              </Paragraph>
            </div>
          </Card>
        ))}
      </div>
      
      {ctaText && (
        <div className={styles.ctaContainer}>
          <Link 
            href={ctaUrl} 
            className={styles.ctaButton}
          >
            {ctaText}
          </Link>
        </div>
      )}
    </SectionLayout>
  );
}