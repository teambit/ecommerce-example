import type { SlotRegistry } from '@bitdev/harmony.harmony';
import type { ReactNode } from 'react';

export interface ProductDetailsTab {
  /**
   * name of the item
   */
  name: string;

  /**
   * Label of the tab
   */
  label: string;
  /**
   * Component to render when tab is active
   */
  component: React.ComponentType<ProductProps>;
}

export type ProductDetailsTabSlot = SlotRegistry<ProductDetailsTab[]>;

export interface ProductProps {
  /**
   * The product to display
   */
  product: any;
}