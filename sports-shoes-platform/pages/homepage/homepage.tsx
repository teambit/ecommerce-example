import type { CSSProperties, ReactNode } from 'react';
import { Hero } from '@shop-online/sports-shoes-platform.sections.hero';
import { FeaturesSection, type FeatureType } from '@shop-online/sports-shoes-platform.sections.features-section';
import { Footer, type FooterLinkType, type SocialIconType } from '@shop-online/sports-shoes-platform.layout.footer';
import classNames from 'classnames';
import styles from './homepage.module.scss';

export type HomepageProps = {
  /**
   * Hero section title
   */
  heroTitle?: string;
  
  /**
   * Hero section subtitle
   */
  heroSubtitle?: string;
  
  /**
   * Hero section image URL
   */
  heroImageUrl?: string;
  
  /**
   * Hero section primary CTA text
   */
  heroPrimaryCta?: string;
  
  /**
   * Hero section primary CTA URL
   */
  heroPrimaryCtaUrl?: string;
  
  /**
   * Hero section secondary CTA text
   */
  heroSecondaryCta?: string;
  
  /**
   * Hero section secondary CTA URL
   */
  heroSecondaryCtaUrl?: string;
  
  /**
   * Features section title
   */
  featuresTitle?: string;
  
  /**
   * Features section subtitle
   */
  featuresSubtitle?: string;
  
  /**
   * Features section caption
   */
  featuresCaption?: string;
  
  /**
   * Features to display
   */
  features?: FeatureType[];
  
  /**
   * Features section CTA text
   */
  featuresCta?: string;
  
  /**
   * Features section CTA URL
   */
  featuresCtaUrl?: string;
  
  /**
   * Footer link sections
   */
  footerLinkSections?: {
    title: string;
    links: FooterLinkType[];
  }[];
  
  /**
   * Footer copyright text
   */
  footerCopyrightText?: string;
  
  /**
   * Footer brand name
   */
  footerBrandName?: string;
  
  /**
   * Footer logo
   */
  footerLogo?: ReactNode;
  
  /**
   * Footer social icons
   */
  footerSocialIcons?: SocialIconType[];
  
  /**
   * Show newsletter signup in footer
   */
  showFooterNewsletter?: boolean;
  
  /**
   * Additional class name for styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: CSSProperties;
}

/**
 * Default features for the homepage
 */
const DEFAULT_FEATURES: FeatureType[] = [
  {
    title: 'Advanced Cushioning',
    description: 'Experience unparalleled comfort with our proprietary cushioning technology that absorbs impact and returns energy with every step.',
    image: 'https://images.unsplash.com/photo-1584735175315-9d5df23be620?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    alt: 'Advanced cushioning technology in sports shoes'
  },
  {
    title: 'Breathable Materials',
    description: 'Our shoes feature innovative mesh materials that maximize airflow, keeping your feet cool and dry during intense workouts.',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    alt: 'Breathable mesh materials in sports shoes'
  },
  {
    title: 'Precision Support',
    description: 'Engineered with targeted support zones that provide stability where you need it most, enhancing performance and reducing injury risk.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    alt: 'Precision support features in sports shoes'
  },
  {
    title: 'Lightweight Construction',
    description: 'Ultra-lightweight designs that reduce fatigue and improve agility without compromising on durability or support.',
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    alt: 'Lightweight construction of sports shoes'
  }
];

/**
 * Default footer links for the homepage
 */
const DEFAULT_FOOTER_LINKS = [
  {
    title: 'Shop',
    links: [
      { label: 'Running', href: '/products?category=running' },
      { label: 'Basketball', href: '/products?category=basketball' },
      { label: 'Training', href: '/products?category=training' },
      { label: 'Lifestyle', href: '/products?category=lifestyle' },
      { label: 'New Arrivals', href: '/products?new=true' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Shipping & Returns', href: '/shipping-returns' },
      { label: 'Size Guide', href: '/size-guide' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Track Order', href: '/orders' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Sustainability', href: '/sustainability' },
      { label: 'Press', href: '/press' },
      { label: 'Affiliates', href: '/affiliates' }
    ]
  }
];

/**
 * Default social icons for the homepage footer
 */
const DEFAULT_SOCIAL_ICONS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/sportshoes',
    external: true,
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    )
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/sportshoes',
    external: true,
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    )
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/sportshoes',
    external: true,
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/sportshoes',
    external: true,
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    )
  }
];

/**
 * Homepage component for the sports shoes platform.
 * Composes hero section, features section, and footer into a visually appealing layout.
 */
export function Homepage({
  heroTitle = 'Elevate Your Performance With Premium Sports Footwear',
  heroSubtitle = 'Discover our collection of high-performance sports shoes designed for athletes and sports enthusiasts. Engineered for comfort, durability, and peak performance.',
  heroImageUrl = 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
  heroPrimaryCta = 'Shop Collection',
  heroPrimaryCtaUrl = '/products',
  heroSecondaryCta = 'Explore Categories',
  heroSecondaryCtaUrl = '/products',
  featuresTitle = 'Performance Technologies',
  featuresSubtitle = 'Our shoes integrate cutting-edge technologies that enhance your athletic performance and provide superior comfort.',
  featuresCaption = 'INNOVATIVE FEATURES',
  features = DEFAULT_FEATURES,
  featuresCta = 'Shop All Shoes',
  featuresCtaUrl = '/products',
  footerLinkSections = DEFAULT_FOOTER_LINKS,
  footerCopyrightText = 'All rights reserved. Premium sports footwear for athletes.',
  footerBrandName = 'SportShoes',
  footerLogo,
  footerSocialIcons = DEFAULT_SOCIAL_ICONS,
  showFooterNewsletter = true,
  className,
  style
}: HomepageProps) {
  return (
    <div className={classNames(styles.homepage, className)} style={style}>
      <section className={styles.heroSection}>
        <Hero
          title={heroTitle}
          subtitle={heroSubtitle}
          imageUrl={heroImageUrl}
          imageAlt="Premium sports shoes for athletic performance"
          ctaText={heroPrimaryCta}
          ctaUrl={heroPrimaryCtaUrl}
          secondaryCtaText={heroSecondaryCta}
          secondaryCtaUrl={heroSecondaryCtaUrl}
          className={styles.hero}
        />
      </section>

      <section className={styles.featuresSection}>
        <FeaturesSection
          title={featuresTitle}
          subtitle={featuresSubtitle}
          caption={featuresCaption}
          features={features}
          ctaText={featuresCta}
          ctaUrl={featuresCtaUrl}
          background="secondary"
          align="center"
          className={styles.features}
        />
      </section>

      <footer className={styles.footerSection}>
        <Footer
          linkSections={footerLinkSections}
          copyrightText={footerCopyrightText}
          copyrightYear={new Date().getFullYear()}
          socialIcons={footerSocialIcons}
          brandName={footerBrandName}
          logo={footerLogo}
          showNewsletter={showFooterNewsletter}
          className={styles.footer}
        />
      </footer>
    </div>
  );
}