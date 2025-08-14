import React from 'react';
import classNames from 'classnames';
import { CtaButton } from '@shop-online/design.actions.cta-button';
import { Image } from '@shop-online/design.content.image';
import { SectionLayout } from '@shop-online/design.layouts.section-layout';
import { Link } from '@shop-online/design.navigation.link';
import { Heading } from '@shop-online/design.typography.heading';
import { Paragraph } from '@shop-online/design.typography.paragraph';

import styles from './hero.module.scss';

export type HeroProps = {
  /**
   * Main heading text for the hero section
   */
  title?: string;
  /**
   * Secondary text that provides more context
   */
  subtitle?: string;
  /**
   * URL of the hero image
   */
  imageUrl?: string;
  /**
   * Alternative text for the hero image
   */
  imageAlt?: string;
  /**
   * Text for the primary call-to-action button
   */
  ctaText?: string;
  /**
   * URL for the call-to-action button
   */
  ctaUrl?: string;
  /**
   * Optional secondary CTA text
   */
  secondaryCtaText?: string;
  /**
   * Optional URL for secondary CTA
   */
  secondaryCtaUrl?: string;
  /**
   * Additional class name for custom styling
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function Hero({
  title = 'Elevate Your Game With Premium Sports Footwear',
  subtitle = 'Discover our collection of high-performance sports shoes designed for athletes and sports enthusiasts. Engineered for comfort, durability, and peak performance.',
  imageUrl = 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1950&q=80',
  imageAlt = 'Premium sports shoes for athletic performance',
  ctaText = 'Shop Collection',
  ctaUrl = '/products',
  secondaryCtaText = 'Explore Categories',
  secondaryCtaUrl = '/products',
  className,
  style
}: HeroProps) {
  return (
    <div className={classNames(styles.hero, className)} style={style}>
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <SectionLayout
            align="left"
            background="default"
            className={styles.textContent}
          >
            <Heading level={1} className={styles.title}>
              {title}
            </Heading>
            <Paragraph size="large" className={styles.subtitle}>
              {subtitle}
            </Paragraph>
            <div className={styles.ctaContainer}>
              <CtaButton href={ctaUrl} appearance="primary">
                {ctaText}
              </CtaButton>
              {secondaryCtaText && (
                <Link href={secondaryCtaUrl} className={styles.secondaryCta}>
                  {secondaryCtaText}
                </Link>
              )}
            </div>
          </SectionLayout>
        </div>
        <div className={styles.imageContainer}>
          <Image 
            src={imageUrl} 
            alt={imageAlt} 
            className={styles.heroImage}
            objectFit="cover"
          />
          <div className={styles.imageOverlay} />
        </div>
      </div>
    </div>
  );
}