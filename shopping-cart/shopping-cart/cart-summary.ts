import type { SlotRegistry } from '@bitdev/harmony.harmony';

export interface CartSummary {
  /**
   * name of the cart summary.
   */
  name: string;

  /**
   * The React component to render for the cart summary.
   */
  component: React.ComponentType<CartSummaryProps>;
}

export interface CartSummaryProps {
  /**
   * The total price of the items in the cart.
   */
  totalPrice: number;
  /**
   * The number of items in the cart.
   */
  itemCount: number;
}

export type CartSummarySlot = SlotRegistry<CartSummary[]>;