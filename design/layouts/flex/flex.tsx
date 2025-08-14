import { CSSProperties, ReactNode } from 'react';
import classNames from 'classnames';
import styles from './flex.module.scss';

export type FlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';
export type FlexJustify = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
export type FlexAlign = 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';

export type FlexProps = {
  /**
   * The content to be arranged within the flex container
   */
  children?: ReactNode;

  /**
   * Controls the direction in which flex items are placed
   * @default 'row'
   */
  direction?: FlexDirection;

  /**
   * Controls whether flex items wrap onto multiple lines
   * @default 'nowrap'
   */
  wrap?: FlexWrap;

  /**
   * Aligns flex items along the main axis
   * @default 'flex-start'
   */
  justifyContent?: FlexJustify;

  /**
   * Aligns flex items along the cross axis
   * @default 'flex-start'
   */
  alignItems?: FlexAlign;

  /**
   * Controls alignment of multiple lines of flex items
   * @default 'stretch'
   */
  alignContent?: FlexAlign;

  /**
   * Spacing between flex items
   */
  gap?: string | number;

  /**
   * Additional CSS class for the flex container
   */
  className?: string;

  /**
   * Inline styles to override default styling
   */
  style?: CSSProperties;

  /**
   * Makes the flex container take up the full width of its parent
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Makes the flex container take up the full height of its parent
   * @default false
   */
  fullHeight?: boolean;
};

export function Flex({
  children,
  direction = 'row',
  wrap = 'nowrap',
  justifyContent = 'flex-start',
  alignItems = 'flex-start',
  alignContent = 'stretch',
  gap,
  className,
  style,
  fullWidth = false,
  fullHeight = false,
}: FlexProps) {
  return (
    <div
      className={classNames(
        styles.flex,
        styles[`direction${direction.charAt(0).toUpperCase() + direction.slice(1)}`],
        styles[`wrap${wrap.charAt(0).toUpperCase() + wrap.slice(1)}`],
        styles[`justify${justifyContent.charAt(0).toUpperCase() + justifyContent.slice(1).replace(/-/g, '')}`],
        styles[`align${alignItems.charAt(0).toUpperCase() + alignItems.slice(1).replace(/-/g, '')}`],
        styles[`alignContent${alignContent.charAt(0).toUpperCase() + alignContent.slice(1).replace(/-/g, '')}`],
        { [styles.fullWidth]: fullWidth },
        { [styles.fullHeight]: fullHeight },
        className
      )}
      style={{
        ...(gap && { gap: typeof gap === 'number' ? `${gap}px` : gap }),
        ...style,
      }}
    >
      {children}
    </div>
  );
}