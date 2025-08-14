import { ReactNode, MouseEvent } from 'react';
import { Link as RouterLink, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import classNames from 'classnames';
import styles from './link.module.scss';

export type LinkProps = {
  /**
   * The URL to navigate to
   */
  href: string;
  /**
   * Whether the link is external (outside the application)
   */
  external?: boolean;
  /**
   * Link content
   */
  children: ReactNode;
  /**
   * The target attribute specifies where to open the linked document
   */
  target?: '_self' | '_blank' | '_parent' | '_top';
  /**
   * The relationship between the current page and the linked document
   */
  rel?: string;
  /**
   * Click event handler
   */
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  /**
   * Additional CSS class for styling
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function Link({
  href,
  external = false,
  children,
  target = '_self',
  rel,
  onClick,
  className,
  style,
}: LinkProps) {
  const finalClassName = classNames(styles.link, className);
  
  // For external links, use a regular anchor tag
  if (external) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        className={finalClassName}
        style={style}
      >
        {children}
      </a>
    );
  }
  
  // For internal links, use React Router's Link component
  return (
    <RouterLink
      to={href}
      onClick={onClick}
      className={finalClassName}
      style={style}
    >
      {children}
    </RouterLink>
  );
}

// Re-export React Router hooks
export {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams
};