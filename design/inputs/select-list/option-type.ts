export type Option = {
  /**
   * The unique identifier for the option
   */
  value: string;
  
  /**
   * The display text for the option
   */
  label: string;
  
  /**
   * Whether the option is disabled
   */
  disabled?: boolean;
};