import type { SlotRegistry } from '@bitdev/harmony.harmony';
import { ComponentType } from 'react';

export interface HeaderAction {
  /**
   * name of the item
   */
  name: string;
  /**
   * the weight of the item.
   */
  weight?: number;
  /**
   * the component to render for the header action.
   */
  component: ComponentType;
}

export type HeaderActionSlot = SlotRegistry<HeaderAction[]>;