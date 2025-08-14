import type { SlotRegistry } from '@bitdev/harmony.harmony';

export interface SearchItem {
  /**
   * name of the item
   */
  name: string;

  /**
   * The title of the search item.
   */
  title: string;
  /**
   * A description of the search item.
   */
  description: string;
  /**
   * A link to the search item.
   */
  link: string;
  /**
   * An image URL for the search item.
   */
  imageUrl: string;
  /**
   * The type of the search item.
   */
  type: string;
  /**
   * The entity ID of the search item.
   */
  entityId: string;
  /**
   * A list of labels for the search item.
   */
  labels: string[];
}

export type SearchItemSlot = SlotRegistry<SearchItem[]>;