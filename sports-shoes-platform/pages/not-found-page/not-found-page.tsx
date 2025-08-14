import { ReactNode } from 'react';
import classNames from 'classnames';
import { Link } from '@shop-online/design.navigation.link';
import { Heading } from '@shop-online/design.typography.heading';
import { Paragraph } from '@shop-online/design.typography.paragraph';
import { Image } from '@shop-online/design.content.image';
import { Flex } from '@shop-online/design.layouts.flex';
import styles from './not-found-page.module.scss';

export type NotFoundPageProps = {
  /**
   * Title text for the not found page
   */
  title?: string;
  
  /**
   * Description text providing information about the error
   */
  description?: string;
  
  /**
   * Text for the home link button
   */
  homeLinkText?: string;
  
  /**
   * The URL to redirect to when clicking the home link
   */
  homeHref?: string;
  
  /**
   * Custom image source URL for the not found illustration
   */
  imageSrc?: string;
  
  /**
   * Alternative text for the image
   */
  imageAlt?: string;
  
  /**
   * Additional content to display below the main content
   */
  children?: ReactNode;
  
  /**
   * Additional CSS class for styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function NotFoundPage({
  title = '404 - Page Not Found',
  description = 'Sorry, we couldn\'t find the page you\'re looking for. Please check the URL or return to our homepage to continue shopping for your perfect sports shoes.',
  homeLinkText = 'Back to Home',
  homeHref = '/',
  imageSrc = 'https://storage.googleapis.com/shoponline-bucket/assets/404-shoes.png',
  imageAlt = 'Page not found illustration',
  children,
  className,
  style
}: NotFoundPageProps) {
  return (
    <Flex 
      direction="column" 
      justifyContent="center" 
      alignItems="center"
      className={classNames(styles.notFoundContainer, className)}
      style={style}
      fullWidth
    >
      <div className={styles.animationContainer}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          className={styles.image}
          objectFit="contain"
          loading="eager"
        />
      </div>
      
      <Heading level={1} className={styles.heading}>
        {title}
      </Heading>
      
      <Paragraph 
        size="large" 
        className={styles.description}
      >
        {description}
      </Paragraph>
      
      <Link 
        href={homeHref}
        className={styles.homeLink}
      >
        {homeLinkText}
      </Link>
      
      {children}
    </Flex>
  );
}