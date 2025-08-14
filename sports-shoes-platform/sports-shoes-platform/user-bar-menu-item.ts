import type { SlotRegistry } from '@bitdev/harmony.harmony';
import { ComponentType } from 'react';

export interface UserBarMenuItem {
  /**
   * name of the item
   */
  name: string;
  /**
   * the label of the item.
   */
  label: string;
  /**
   * the icon of the item.
   */
  icon?: ComponentType;
  /**
   * the href of the item.
   */
  href: string;
  /**
   * the weight of the item.
   */
  weight?: number;
}

export type UserBarMenuItemSlot = SlotRegistry<UserBarMenuItem[]>;