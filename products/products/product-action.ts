import type { SlotRegistry } from '@bitdev/harmony.harmony';
import type { ReactNode } from 'react';

export interface ProductAction {
  /**
   * name of the item
   */
  name: string;

  /**
   * component to render as the product action.
   */
  component: React.ComponentType<ProductActionProps>;
}

export type ProductActionSlot = SlotRegistry<ProductAction[]>;

export interface ProductActionProps {
  /**
   * The product to display the action for.
   */
  product: any;
}