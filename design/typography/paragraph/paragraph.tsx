import React from 'react';
import classNames from 'classnames';
import styles from './paragraph.module.scss';

export type ParagraphProps = {
  /**
   * The HTML element to be rendered
   * @default 'p'
   */
  element?: 'p' | 'div' | 'span';
  
  /**
   * The content to be displayed in the paragraph
   */
  children: React.ReactNode;
  
  /**
   * Optional CSS class name to override default styles
   */
  className?: string;
  
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
  
  /**
   * Optional size variant
   * @default 'default'
   */
  size?: 'small' | 'default' | 'large';
  
  /**
   * Optional weight variant
   * @default 'regular'
   */
  weight?: 'regular' | 'medium' | 'bold';
  
  /**
   * Optional color variant
   * @default 'primary'
   */
  color?: 'primary' | 'secondary' | 'accent';
  
  /**
   * Optional alignment
   * @default 'left'
   */
  align?: 'left' | 'center' | 'right' | 'justify';
};

export function Paragraph({
  element = 'p',
  children,
  className,
  style,
  size = 'default',
  weight = 'regular',
  color = 'primary',
  align = 'left',
}: ParagraphProps) {
  const Element = element as keyof React.JSX.IntrinsicElements;
  
  const paragraphClasses = classNames(
    styles.paragraph,
    styles[`size${size.charAt(0).toUpperCase() + size.slice(1)}`],
    styles[`weight${weight.charAt(0).toUpperCase() + weight.slice(1)}`],
    styles[`color${color.charAt(0).toUpperCase() + color.slice(1)}`],
    styles[`align${align.charAt(0).toUpperCase() + align.slice(1)}`],
    className
  );

  return (
    <Element className={paragraphClasses} style={style}>
      {children}
    </Element>
  );
}