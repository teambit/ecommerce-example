// @ts-nocheck

import { ReactNode, useCallback, useState } from 'react';
import classNames from 'classnames';
import { ShopOnlineThemeProvider } from './shop-online-theme-provider.js';
import { ShopOnlineThemeSchema } from './shop-online-tokens.js';
import { ThemeContext, ThemeContextValue, ThemeMode } from './theme-controller.js';
import { themeOptions } from './theme-options.js';
import styles from './shop-online-theme.module.scss';

export type ShopOnlineThemeProps = {
  /**
   * A root ReactNode for the component tree applied with the theme.
   */
  children?: ReactNode;

  /**
   * Inject a class name to override the theme.
   * This allows customization of the theme styling.
   */
  className?: string;

  /**
   * Override tokens in the schema for customized theming.
   */
  overrides?: Partial<ShopOnlineThemeSchema>;

  /**
   * Preset of the theme (light or dark).
   */
  initialTheme?: ThemeMode;

  /**
   * Inline styles to include.
   */
  style?: React.CSSProperties;
};

/**
 * A theme for the Shop Online e-commerce platform.
 * It provides tokens, fonts and general styling for all components.
 * Supports both light and dark modes for user preference.
 */
export function ShopOnlineTheme({ 
  children, 
  initialTheme = 'light', 
  className, 
  style, 
  ...rest 
}: ShopOnlineThemeProps) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(initialTheme);
  const themePreset = themeOptions[themeMode];

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeModeState(prevMode => prevMode === 'light' ? 'dark' : 'light');
  }, []);

  const themeContextValue: ThemeContextValue = {
    themeMode,
    toggleTheme,
    setThemeMode,
  };
  
  return (
    <ThemeContext.Provider value={themeContextValue}>
      <ShopOnlineThemeProvider.ThemeProvider
        className={classNames(styles.shopOnlineTheme, className)}
        overrides={themePreset}
        style={style}
        {...rest}
      >
        {children}
      </ShopOnlineThemeProvider.ThemeProvider>
    </ThemeContext.Provider>
  );
}