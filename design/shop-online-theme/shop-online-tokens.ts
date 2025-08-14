/**
 * Shop Online tokens theme.
 * Include all tokens in this object.
 */
export function shopOnlineTokens() {
  const tokens = {
    /**
     * Color Palette - vibrant and energetic colors suitable for a sports shoes e-commerce platform
     */
    colors: {
      primary: {
        default: '#FF5722', // Vibrant orange - energetic, action-oriented
        hover: '#FF7043', // Lighter orange for hover
        active: '#E64A19', // Darker orange for active states
      },
      secondary: {
        default: '#00BCD4', // Bright blue - fresh, sporty
        hover: '#26C6DA', // Lighter blue for hover
        active: '#00ACC1', // Darker blue for active states
      },
      accent: {
        default: '#8BC34A', // Fresh green - vitality, energy
        hover: '#9CCC65', // Lighter green for hover
        active: '#7CB342', // Darker green for active states
      },
      surface: {
        background: '#F5F5F5', // Light gray background
        primary: '#FFFFFF', // White surface for cards, modals
        secondary: '#EEEEEE', // Slightly darker for secondary surfaces
      },
      text: {
        primary: '#212121', // Dark gray for primary text
        secondary: '#757575', // Medium gray for secondary text
        inverse: '#FFFFFF', // White text for dark backgrounds
      },
      status: {
        positive: { default: '#4CAF50', subtle: '#C8E6C9' }, // Green for success/positive
        negative: { default: '#F44336', subtle: '#FFCDD2' }, // Red for errors/negative
        warning: { default: '#FFC107', subtle: '#FFECB3' }, // Amber for warnings
        info: { default: '#2196F3', subtle: '#BBDEFB' }, // Blue for information
      },
      discount: {
        badge: '#E91E63', // Pink for discount badges
        text: '#FFFFFF', // White text on discount badges
      },
      category: {
        running: '#FF9800', // Orange for running shoes category
        basketball: '#9C27B0', // Purple for basketball shoes
        training: '#3F51B5', // Indigo for training shoes
        lifestyle: '#009688', // Teal for lifestyle shoes
      },
      overlay: 'rgba(0, 0, 0, 0.5)', // Semi-transparent overlay for modals
    },

    /**
     * Border definitions
     */
    borders: {
      default: {
        color: '#E0E0E0', // Light gray border
        width: '1px',
        style: 'solid',
      },
      focus: {
        color: '#FF5722', // Primary color for focus state
        width: '2px',
        style: 'solid',
        offset: '2px',
      },
      radius: {
        small: '4px', // For buttons, inputs
        medium: '8px', // For cards, product tiles
        large: '16px', // For modals, larger sections
        circle: '50%', // For circular elements
        pill: '9999px', // For pill-shaped elements like tags
      },
    },

    /**
     * Typography System
     */
    typography: {
      fontFamily: "'Montserrat', 'Roboto', sans-serif", // Modern, sporty typeface
      sizes: {
        display: { large: '56px', medium: '48px', small: '36px' },
        heading: {
          h1: '32px',
          h2: '28px',
          h3: '24px',
          h4: '20px',
          h5: '18px',
          h6: '16px',
        },
        body: { large: '18px', medium: '16px', default: '16px', small: '14px' },
        caption: { default: '12px', medium: '14px' },
      },
      lineHeight: {
        base: '1.5', // Standard line height for body text
        heading: '1.2', // Tighter for headings
        relaxed: '1.7', // More space for readable product descriptions
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semiBold: '600',
        bold: '700',
      },
      letterSpacing: {
        tight: '-0.02em', // For headings
        normal: '0',
        wide: '0.05em', // For certain accents or labels
      },
    },

    /**
     * Spacing & Layout
     */
    spacing: {
      xs: '4px',
      small: '8px',
      default: '16px',
      medium: '24px',
      large: '32px',
      xl: '48px',
      xxl: '64px',
    },

    layout: {
      /**
       * Maximum width sizes for responsive layouts
       */
      maxPageWidth: '1440px',
      maxContentWidth: '1200px',
      
      /**
       * Grid system
       */
      columns: '12',
      gutter: '24px',
      
      /**
       * Responsive breakpoints
       */
      breakpoints: {
        mobile: '480px',
        tablet: '768px',
        desktop: '1024px',
        wide: '1280px',
      },
      
      /**
       * Product grid
       */
      productGrid: {
        mobileColumns: '1',
        tabletColumns: '2',
        desktopColumns: '3',
        wideColumns: '4',
        gap: '24px',
      },
      
      /**
       * Header and navigation
       */
      headerHeight: '72px',
      sideNavWidth: '280px',
      
      /**
       * Cart and checkout
       */
      cartWidth: '380px',
    },

    /**
     * Visual Effects
     */
    effects: {
      shadows: {
        xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
        small: '0 2px 4px rgba(0, 0, 0, 0.1)',
        medium: '0 4px 8px rgba(0, 0, 0, 0.12)',
        large: '0 8px 16px rgba(0, 0, 0, 0.15)',
        xl: '0 12px 24px rgba(0, 0, 0, 0.2)',
        inset: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
        raised: '0 10px 25px rgba(0, 0, 0, 0.1), 0 2px 10px rgba(0, 0, 0, 0.05)',
        productHover: '0 14px 28px rgba(0, 0, 0, 0.15), 0 10px 10px rgba(0, 0, 0, 0.08)',
      },
      opacity: { 
        disabled: '0.5', 
        hover: '0.9', 
        faint: '0.2', 
        semiOpaque: '0.7',
      },
      gradients: {
        primary: 'linear-gradient(135deg, #FF5722, #FF9800)',
        secondary: 'linear-gradient(135deg, #00BCD4, #03A9F4)',
        accent: 'linear-gradient(135deg, #8BC34A, #4CAF50)',
        dark: 'linear-gradient(to right, #212121, #424242)',
        hero: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 100%)',
      },
      blur: {
        small: 'blur(4px)',
        medium: 'blur(8px)',
        large: 'blur(16px)',
      },
    },

    /**
     * Interaction & Motion
     */
    interactions: {
      cursor: { 
        pointer: 'pointer', 
        disabled: 'not-allowed', 
        text: 'text', 
        grab: 'grab', 
        grabbing: 'grabbing',
      },
      zIndex: { 
        base: '1', 
        dropdown: '50',
        sticky: '100', 
        modal: '200', 
        tooltip: '300', 
        overlay: '400',
      },
      transitions: {
        duration: { 
          fast: '0.15s', 
          medium: '0.3s', 
          slow: '0.5s', 
          verySlow: '0.8s',
        },
        easing: {
          easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
          easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
          easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
          spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        },
        property: {
          all: 'all',
          transform: 'transform',
          opacity: 'opacity',
          color: 'color',
          shadow: 'box-shadow',
          background: 'background-color',
        },
      },
      hoverEffect: {
        scale: 'scale(1.05)',
        lift: 'translateY(-4px)',
        shadow: '0 14px 28px rgba(0, 0, 0, 0.15), 0 10px 10px rgba(0, 0, 0, 0.08)',
      },
    },
    
    /**
     * Product display
     */
    products: {
      aspectRatio: '3/4', // Standard product image ratio
      thumbnailSize: '80px',
      galleryHeight: '500px',
      saleTag: {
        color: '#FFFFFF',
        background: '#E91E63',
        padding: '4px 8px',
      },
    },
  };

  return tokens;
}

/**
 * Use tokens from this schema as css variables in your components.
 * For example, use `surfaceColor` as css variable `--surface-color`
 */
export type ShopOnlineThemeSchema = ReturnType<typeof shopOnlineTokens>;