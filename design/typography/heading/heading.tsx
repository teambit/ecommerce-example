import React from 'react';
import classNames from 'classnames';
import styles from './heading.module.scss';

export type HeadingProps = {
  /**
   * The semantic HTML heading level (h1-h6)
   */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  
  /**
   * The visual level of the heading, which might differ from the semantic level
   * for maintaining visual hierarchy while preserving semantics
   */
  visualLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  
  /**
   * The content to display inside the heading
   */
  children: React.ReactNode;
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function Heading({
  level = 1,
  visualLevel,
  children,
  className,
  style,
}: HeadingProps) {
  const effectiveVisualLevel = visualLevel || level;
  
  const headingClass = classNames(
    styles.heading,
    styles[`level${effectiveVisualLevel}`],
    className
  );

  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
  
  return (
    <Tag className={headingClass} style={style}>
      {children}
    </Tag>
  );
}