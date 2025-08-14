import { useQuery, useMutation, gql } from '@apollo/client';
import { InventoryItem, PlainInventoryItem } from '@shop-online/inventory.entities.inventory-item';
import { InventoryItemFilterOptions } from './inventory-item-filter-options-type.js';

const LIST_INVENTORY_ITEMS = gql`
  query ListInventoryItems($options: ListInventoryItemsOptions) {
    listInventoryItems(options: $options) {
      id
      name
      description
      price
      stockLevel
      supplierId
    }
  }
`;

const GET_INVENTORY_ITEM = gql`
  query GetInventoryItem($options: GetInventoryItemOptions!) {
    getInventoryItem(options: $options) {
      id
      name
      description
      price
      stockLevel
      supplierId
    }
  }
`;

const UPDATE_INVENTORY_ITEM = gql`
  mutation UpdateInventoryItem($options: UpdateInventoryItemOptions!) {
    updateInventoryItem(options: $options) {
      id
      name
      description
      price
      stockLevel
      supplierId
    }
  }
`;

const ADJUST_STOCK_LEVEL = gql`
  mutation AdjustStockLevel($options: AdjustStockLevelOptions!) {
    adjustStockLevel(options: $options) {
      id
      name
      description
      price
      stockLevel
      supplierId
    }
  }
`;

/**
 * Options for listing inventory items
 */
export type ListInventoryItemsOptions = {
  /** Maximum number of items to return */
  limit?: number;
  /** Number of items to skip */
  offset?: number;
  /** Field to sort by */
  sort?: string;
  /** Sort order (asc or desc) */
  order?: string;
  /** Filter criteria */
  filter?: string;
  /** Optional mock data for testing */
  mockData?: PlainInventoryItem[];
};

/**
 * Hook for fetching a list of inventory items
 * @param options - Options for the query including pagination, sorting, and filtering
 * @returns Query result with inventory items data, loading state, and error
 */
export function useInventoryItems(options?: ListInventoryItemsOptions) {
  // Handle mock data if provided
  if (options?.mockData) {
    const inventoryItems = options.mockData.map(item => InventoryItem.from(item));
    return {
      data: inventoryItems,
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve({ data: inventoryItems })
    };
  }

  const { data, loading, error, refetch } = useQuery(LIST_INVENTORY_ITEMS, {
    variables: { options: options ? { ...options, mockData: undefined } : undefined },
    skip: !!options?.mockData
  });

  const inventoryItems = data?.listInventoryItems
    ? data.listInventoryItems.map((item: PlainInventoryItem) => InventoryItem.from(item))
    : [];

  return {
    data: inventoryItems,
    loading,
    error,
    refetch
  };
}

/**
 * Options for fetching a single inventory item
 */
export type GetInventoryItemOptions = {
  /** ID of the inventory item to fetch */
  id: string;
  /** Optional mock data for testing */
  mockData?: PlainInventoryItem;
};

/**
 * Hook for fetching a single inventory item by ID
 * @param options - Options containing the ID and optional mock data
 * @returns Query result with inventory item data, loading state, and error
 */
export function useInventoryItem(options: GetInventoryItemOptions) {
  // Handle mock data if provided
  if (options?.mockData) {
    const inventoryItem = InventoryItem.from(options.mockData);
    return {
      data: inventoryItem,
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve({ data: inventoryItem })
    };
  }

  const { data, loading, error, refetch } = useQuery(GET_INVENTORY_ITEM, {
    variables: { options: { id: options.id } },
    skip: !!options.mockData
  });

  const inventoryItem = data?.getInventoryItem
    ? InventoryItem.from(data.getInventoryItem)
    : undefined;

  return {
    data: inventoryItem,
    loading,
    error,
    refetch
  };
}

/**
 * Options for updating an inventory item
 */
export type UpdateInventoryItemOptions = {
  /** ID of the inventory item to update */
  id: string;
  /** New name for the inventory item */
  name?: string;
  /** New description for the inventory item */
  description?: string;
  /** New price for the inventory item */
  price?: number;
  /** New stock level for the inventory item */
  stockLevel?: number;
  /** New supplier ID for the inventory item */
  supplierId?: string;
};

/**
 * Hook for updating an inventory item
 * @returns Function to update inventory item and mutation state
 */
export function useUpdateInventoryItem() {
  const [updateItemMutation, { data, loading, error }] = useMutation(UPDATE_INVENTORY_ITEM);

  /**
   * Update an inventory item
   * @param options - Update options containing item ID and fields to update
   * @returns Promise resolving to the updated inventory item
   */
  const updateInventoryItem = async (options: UpdateInventoryItemOptions) => {
    const response = await updateItemMutation({
      variables: { options }
    });

    return response.data?.updateInventoryItem
      ? InventoryItem.from(response.data.updateInventoryItem)
      : undefined;
  };

  return {
    updateInventoryItem,
    data: data?.updateInventoryItem ? InventoryItem.from(data.updateInventoryItem) : undefined,
    loading,
    error
  };
}

/**
 * Options for adjusting stock level
 */
export type AdjustStockLevelOptions = {
  /** ID of the inventory item */
  id: string;
  /** Quantity to adjust (positive for increase, negative for decrease) */
  quantity: number;
};

/**
 * Hook for adjusting the stock level of an inventory item
 * @returns Function to adjust stock level and mutation state
 */
export function useAdjustStockLevel() {
  const [adjustStockMutation, { data, loading, error }] = useMutation(ADJUST_STOCK_LEVEL);

  /**
   * Adjust the stock level of an inventory item
   * @param options - Options containing item ID and quantity to adjust
   * @returns Promise resolving to the updated inventory item
   */
  const adjustStockLevel = async (options: AdjustStockLevelOptions) => {
    const response = await adjustStockMutation({
      variables: { options }
    });

    return response.data?.adjustStockLevel
      ? InventoryItem.from(response.data.adjustStockLevel)
      : undefined;
  };

  return {
    adjustStockLevel,
    data: data?.adjustStockLevel ? InventoryItem.from(data.adjustStockLevel) : undefined,
    loading,
    error
  };
}

/**
 * Hook for inventory items requiring reorder
 * @param options - Options for filtering and pagination
 * @returns Query result with inventory items that need reordering
 */
export function useInventoryItemsNeedingReorder(options?: ListInventoryItemsOptions) {
  const result = useInventoryItems(options);
  
  const itemsNeedingReorder = result.data
    ? result.data.filter(item => item.needsReorder)
    : [];

  return {
    ...result,
    data: itemsNeedingReorder
  };
}

/**
 * Hook for filtering inventory items by various criteria
 * @param filterOptions - Options for filtering inventory items
 * @param queryOptions - Options for the underlying query
 * @returns Filtered inventory items with loading state and error
 */
export function useFilteredInventoryItems(
  filterOptions: InventoryItemFilterOptions,
  queryOptions?: ListInventoryItemsOptions
) {
  // Convert filter options to a string format the API can understand
  const filterString = Object.entries(filterOptions)
    .filter(([_, value]) => value !== undefined && value !== '')
    .map(([key, value]) => `${key}:${value}`)
    .join(',');

  const options = {
    ...queryOptions,
    filter: filterString || undefined
  };

  return useInventoryItems(options);
}

export type { PlainInventoryItem };