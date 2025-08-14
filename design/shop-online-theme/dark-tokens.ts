import { DeepPartial } from '@bitdesign/sparks.sparks-theme';
import { ShopOnlineThemeSchema } from "./shop-online-tokens.js";

/**
 * Override tokens for the dark theme.
 * Overrides the default light theme tokens.
 */
export const darkThemeSchema: DeepPartial<ShopOnlineThemeSchema> = {
  colors: {
    primary: {
      default: '#FF7043', // Brighter orange for dark mode
      hover: '#FF8A65', // Lighter orange for hover
      active: '#FF5722', // Slightly darker for active states
    },
    secondary: {
      default: '#26C6DA', // Brighter cyan for dark mode
      hover: '#4DD0E1', // Lighter cyan for hover
      active: '#00BCD4', // Original cyan for active states
    },
    accent: {
      default: '#9CCC65', // Brighter green for dark mode
      hover: '#AED581', // Lighter green for hover
      active: '#8BC34A', // Original green for active states
    },
    surface: {
      background: '#121212', // Dark background
      primary: '#1E1E1E', // Slightly lighter surface
      secondary: '#2D2D2D', // Secondary surface
    },
    text: {
      primary: '#FFFFFF', // White for primary text
      secondary: '#B0B0B0', // Light gray for secondary text
      inverse: '#212121', // Dark text for light backgrounds (if needed)
    },
    status: {
      positive: { default: '#66BB6A', subtle: '#1B5E20' }, // Brighter green with darker subtle
      negative: { default: '#EF5350', subtle: '#B71C1C' }, // Brighter red with darker subtle
      warning: { default: '#FFCA28', subtle: '#F57F17' }, // Brighter amber with darker subtle
      info: { default: '#42A5F5', subtle: '#0D47A1' }, // Brighter blue with darker subtle
    },
    discount: {
      badge: '#F06292', // Brighter pink for discount badges
      text: '#FFFFFF', // White text remains the same
    },
    category: {
      running: '#FFA726', // Brighter orange for running shoes
      basketball: '#AB47BC', // Brighter purple for basketball shoes
      training: '#5C6BC0', // Brighter indigo for training shoes
      lifestyle: '#26A69A', // Brighter teal for lifestyle shoes
    },
    overlay: 'rgba(0, 0, 0, 0.7)', // Darker overlay for better contrast
  },
  borders: {
    default: {
      color: '#424242', // Darker border color for dark mode
      width: '1px',
      style: 'solid',
    },
    focus: {
      color: '#FF7043', // Brighter primary color for focus
      width: '2px',
      style: 'solid',
      offset: '2px',
    },
  },
  effects: {
    shadows: {
      xs: '0 1px 3px rgba(0, 0, 0, 0.2)',
      small: '0 2px 6px rgba(0, 0, 0, 0.3)',
      medium: '0 4px 10px rgba(0, 0, 0, 0.4)',
      large: '0 8px 20px rgba(0, 0, 0, 0.5)',
      xl: '0 12px 28px rgba(0, 0, 0, 0.6)',
      inset: 'inset 0 2px 6px rgba(0, 0, 0, 0.3)',
      raised: '0 10px 30px rgba(0, 0, 0, 0.4), 0 2px 12px rgba(0, 0, 0, 0.3)',
      productHover: '0 14px 32px rgba(0, 0, 0, 0.5), 0 10px 14px rgba(0, 0, 0, 0.4)',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #FF7043, #FFA726)',
      secondary: 'linear-gradient(135deg, #26C6DA, #29B6F6)',
      accent: 'linear-gradient(135deg, #9CCC65, #66BB6A)',
      dark: 'linear-gradient(to right, #121212, #2D2D2D)',
      hero: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.9) 100%)',
    },
  }
};