import React from 'react';
import classNames from 'classnames';
import { Heading } from '@shop-online/design.typography.heading';
import { Paragraph } from '@shop-online/design.typography.paragraph';
import styles from './section-layout.module.scss';

export type SectionLayoutProps = {
  /**
   * Main title for the section
   */
  title?: string;
  
  /**
   * Secondary subtitle for the section
   */
  subtitle?: string;
  
  /**
   * Small caption text displayed above the title
   */
  caption?: string;
  
  /**
   * Children content to be displayed in the section
   */
  children: React.ReactNode;
  
  /**
   * Background color style for the section
   * @default 'default'
   */
  background?: 'default' | 'primary' | 'secondary';
  
  /**
   * Text alignment for the section header
   * @default 'left'
   */
  align?: 'left' | 'center' | 'right';
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Additional style properties
   */
  style?: React.CSSProperties;
};

export function SectionLayout({
  title,
  subtitle,
  caption,
  children,
  background = 'default',
  align = 'left',
  className,
  style
}: SectionLayoutProps) {
  return (
    <section 
      className={classNames(
        styles.section, 
        styles[`background${background.charAt(0).toUpperCase() + background.slice(1)}`],
        styles[`align${align.charAt(0).toUpperCase() + align.slice(1)}`],
        className
      )}
      style={style}
    >
      <div className={styles.container}>
        {(caption || title || subtitle) && (
          <header className={styles.header}>
            {caption && (
              <Paragraph 
                size="small" 
                weight="medium" 
                className={styles.caption}
              >
                {caption}
              </Paragraph>
            )}
            
            {title && (
              <Heading 
                level={2} 
                className={styles.title}
              >
                {title}
              </Heading>
            )}
            
            {subtitle && (
              <Paragraph 
                size="large" 
                className={styles.subtitle}
              >
                {subtitle}
              </Paragraph>
            )}
          </header>
        )}
        
        <div className={styles.content}>
          {children}
        </div>
      </div>
    </section>
  );
}