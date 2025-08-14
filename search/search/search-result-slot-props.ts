import type { SlotRegistry } from '@bitdev/harmony.harmony';

export interface SearchResultSlotProps {
  /**
   * name of the item
   */
  name: string;

  /**
   * The search result data for the slot.
   */
  searchResult: any;
}

export type SearchResultSlotPropsSlot = SlotRegistry<SearchResultSlotProps[]>;