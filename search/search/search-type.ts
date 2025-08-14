import type { SlotRegistry } from '@bitdev/harmony.harmony';
import type { SearchItem } from './search-item.js';

export interface SearchType {
  /**
   * name of the item
   */
  name: string;

  /**
   * A function that returns a list of search items.
   */
  listItems: () => SearchItem[];
}

export type SearchTypeSlot = SlotRegistry<SearchType[]>;