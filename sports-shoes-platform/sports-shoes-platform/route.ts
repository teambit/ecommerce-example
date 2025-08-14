import type { SlotRegistry } from '@bitdev/harmony.harmony';
import { ComponentType } from 'react';

export interface Route {
  /**
   * name of the item
   */
  name: string;
  /**
   * the path of the route.
   */
  path: string;
  /**
   * the component to render for the route.
   */
  component: ComponentType;
}

export type RouteSlot = SlotRegistry<Route[]>;