/* eslint-disable @typescript-eslint/no-use-before-define */
import { ReactNode } from 'react';
import classNames from 'classnames';
import { Link } from '@shop-online/design.navigation.link';
import styles from './footer.module.scss';
import { FooterLinkType } from './footer-link-type.js';
import { SocialIconType } from './social-icon-type.js';

export type FooterProps = {
  /**
   * Links to display in the footer, organized by sections
   */
  linkSections?: {
    /**
     * Section title
     */
    title: string;
    /**
     * Links in this section
     */
    links: FooterLinkType[];
  }[];
  /**
   * Copyright text to display
   */
  copyrightText?: string;
  /**
   * Year for copyright
   */
  copyrightYear?: number;
  /**
   * Social media icons to display
   */
  socialIcons?: SocialIconType[];
  /**
   * Additional class name for styling
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
  /**
   * Brand name to display in footer
   */
  brandName?: string;
  /**
   * Logo to display in footer
   */
  logo?: ReactNode;
  /**
   * Newsletter subscription section
   */
  showNewsletter?: boolean;
};

export function Footer({
  linkSections = defaultLinkSections,
  copyrightText = `All rights reserved.`,
  copyrightYear = new Date().getFullYear(),
  socialIcons = defaultSocialIcons,
  className,
  style,
  brandName = `ShoeSpot`,
  logo,
  showNewsletter = true,
}: FooterProps) {
  return (
    <footer className={classNames(styles.footer, className)} style={style}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            {logo}
            {!logo && <span className={styles.brandName}>{brandName}</span>}
            <p className={styles.brandDescription}>
              Premium athletic footwear for every athlete and enthusiast.
            </p>
            <div className={styles.socialIcons}>
              {socialIcons.map((icon, index) => {
                const Icon = icon.icon;
                return (
                  <Link
                    key={index}
                    href={icon.href}
                    external={icon.external}
                    className={styles.socialIcon}
                    aria-label={icon.name}
                  >
                    <Icon />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className={styles.linksContainer}>
            {linkSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className={styles.linkSection}>
                <h3 className={styles.sectionTitle}>{section.title}</h3>
                <ul className={styles.linkList}>
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex} className={styles.linkItem}>
                      <Link
                        href={link.href}
                        external={link.external}
                        className={styles.link}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {showNewsletter && (
            <div className={styles.newsletter}>
              <h3 className={styles.newsletterTitle}>Stay Updated</h3>
              <p className={styles.newsletterText}>
                Subscribe to our newsletter for the latest products and exclusive offers.
              </p>
              <div className={styles.newsletterForm}>
                <input
                  type="email"
                  placeholder="Your email address"
                  className={styles.newsletterInput}
                />
                <button className={styles.newsletterButton}>Subscribe</button>
              </div>
            </div>
          )}
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {copyrightYear} {brandName}. {copyrightText}
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy-policy" className={styles.bottomLink}>
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className={styles.bottomLink}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Default values for the component
const defaultLinkSections = [
  {
    title: 'Products',
    links: [
      { label: 'Running', href: '/products?category=running' },
      { label: 'Basketball', href: '/products?category=basketball' },
      { label: 'Training', href: '/products?category=training' },
      { label: 'Lifestyle', href: '/products?category=lifestyle' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Shipping', href: '/shipping' },
      { label: 'Returns', href: '/returns' },
      { label: 'Size Guide', href: '/size-guide' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
      { label: 'Sustainability', href: '/sustainability' },
    ],
  },
];

const defaultSocialIcons = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    external: true,
    icon: FacebookIcon,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    external: true,
    icon: InstagramIcon,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com',
    external: true,
    icon: TwitterIcon,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    external: true,
    icon: YouTubeIcon,
  },
];

// Mock social media icon components
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}