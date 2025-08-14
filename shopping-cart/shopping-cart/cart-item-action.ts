import type { SlotRegistry } from '@bitdev/harmony.harmony';
import type { ReactNode } from 'react';

export interface CartItemAction {
  /**
   * name of the cart item action.
   */
  name: string;

  /**
   * The React component to render for the cart item action.
   */
  component: React.ComponentType<CartItemActionProps>;
}

export interface CartItemActionProps {
  /**
   * The ID of the cart item.
   */
  itemId: string;
  /**
   * Callback function to remove the item from the cart.
   */
  onRemove: (itemId: string) => void;
  /**
   * Callback function to update the quantity of the item in the cart.
   */
  onUpdateQuantity: (itemId: string, quantity: number) => void;
}

export type CartItemActionSlot = SlotRegistry<CartItemAction[]>;