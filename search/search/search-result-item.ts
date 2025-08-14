import type { SlotRegistry } from '@bitdev/harmony.harmony';
import type * as React from 'react';
import type { SearchResultSlotProps } from './search-result-slot-props.js';

export interface SearchResultItem {
  /**
   * name of the item
   */
  name: string;

  /**
   * The type of the search result item.
   */
  type: string;
  /**
   * The component to render for the search result item.
   */
  component: React.ComponentType<SearchResultSlotProps>;
}

export type SearchResultItemSlot = SlotRegistry<SearchResultItem[]>;