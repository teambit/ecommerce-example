import { createTheme } from '@bitdesign/sparks.sparks-theme';
import { ShopOnlineThemeSchema, shopOnlineTokens } from './shop-online-tokens.js';

/**
 * Creating and declaring the shop online theme.
 * Define the theme schema as a type variable for proper type completions.
 */
export const ShopOnlineThemeProvider = createTheme<ShopOnlineThemeSchema>({
  tokens: shopOnlineTokens,
});

/**
 * A React hook for contextual access to design tokens from components.
 */
export const { useTheme } = ShopOnlineThemeProvider;