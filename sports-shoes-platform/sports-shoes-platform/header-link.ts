import type { SlotRegistry } from '@bitdev/harmony.harmony';
import { ComponentType } from 'react';

export interface HeaderLink {
  /**
   * name of the item
   */
  name: string;
  /**
   * the weight of the item.
   */
  weight?: number;
  /**
   * the label of the item.
   */
  label: string;
  /**
   * the href of the item.
   */
  href: string;
}

export type HeaderLinkSlot = SlotRegistry<HeaderLink[]>;