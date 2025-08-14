import { ReactNode, ComponentType } from 'react';
import { useThemeController, ThemeMode } from '@shop-online/design.shop-online-theme';
import classNames from 'classnames';
import styles from './theme-toggler.module.scss';
import { MoonIcon } from './moon-icon.js';
import { SunIcon } from './sun-icon.js';

export type ThemeTogglerProps = {
  /**
   * Additional class name for the theme toggler
   */
  className?: string;
  
  /**
   * Custom style properties
   */
  style?: React.CSSProperties;
  
  /**
   * Custom icon for the light theme. If not provided, a sun icon will be used
   */
  lightIcon?: ComponentType;
  
  /**
   * Custom icon for the dark theme. If not provided, a moon icon will be used
   */
  darkIcon?: ComponentType;
  
  /**
   * Size of the toggler button (in pixels)
   */
  size?: number;
  
  /**
   * Whether to show the current theme label next to the icon
   */
  showLabel?: boolean;
  
  /**
   * Custom label for the light theme
   */
  lightLabel?: string;
  
  /**
   * Custom label for the dark theme
   */
  darkLabel?: string;
  
  /**
   * Custom children to render instead of the default toggle button
   */
  children?: ReactNode;
  
  /**
   * Callback function called when theme is toggled
   */
  onToggle?: (newTheme: ThemeMode) => void;
};

export function ThemeToggler({
  className,
  style,
  lightIcon: LightIcon = SunIcon,
  darkIcon: DarkIcon = MoonIcon,
  size = 24,
  showLabel = false,
  lightLabel = "Light",
  darkLabel = "Dark",
  children,
  onToggle,
}: ThemeTogglerProps) {
  const { themeMode, toggleTheme } = useThemeController();
  
  const handleToggle = () => {
    const newTheme = themeMode === 'light' ? 'dark' : 'light';
    toggleTheme();
    if (onToggle) {
      onToggle(newTheme);
    }
  };
  
  const Icon = themeMode === 'light' ? DarkIcon : LightIcon;
  const label = themeMode === 'light' ? darkLabel : lightLabel;
  
  if (children) {
    return (
      <div 
        className={classNames(styles.themeToggler, className)}
        style={style}
        onClick={handleToggle}
      >
        {children}
      </div>
    );
  }
  
  return (
    <button 
      type="button"
      className={classNames(styles.themeToggler, styles[themeMode], className)}
      style={{
        ...style,
        width: showLabel ? 'auto' : size,
        height: size,
      }}
      onClick={handleToggle}
      aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} theme`}
    >
      <Icon />
      {showLabel && <span className={styles.label}>{label}</span>}
    </button>
  );
}