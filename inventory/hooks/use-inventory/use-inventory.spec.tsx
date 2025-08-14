import { renderHook, act } from '@testing-library/react';
import { useInventoryItems, useInventoryItem, useUpdateInventoryItem, useAdjustStockLevel, useInventoryItemsNeedingReorder, useFilteredInventoryItems } from './use-inventory.js';
import { InventoryItem, mockInventoryItem } from '@shop-online/inventory.entities.inventory-item';
import { useQuery, useMutation, gql, ApolloClient, InMemoryCache } from '@apollo/client';
import { MockedResponse } from '@apollo/client/testing';

vi.mock('@apollo/client', async () => {
  const actualApolloClient = await vi.importActual<typeof import('@apollo/client')>('@apollo/client');
  const useQueryMock = vi.fn();
  const useMutationMock = vi.fn();
  return {
    ...actualApolloClient,
    useQuery: useQueryMock,
    useMutation: useMutationMock,
  };
});

const mockedUseQuery = vi.mocked(useQuery);
const mockedUseMutation = vi.mocked(useMutation);

describe('useInventoryItems', () => {
  it('should return inventory items from mock data', () => {
    const mockData = [mockInventoryItem()];
    const { result } = renderHook(() => useInventoryItems({ mockData }));

    expect(result.current.data).toEqual(mockData);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });
});

describe('useInventoryItem', () => {
  it('should return a single inventory item from mock data', () => {
    const mockItem = mockInventoryItem();
    const { result } = renderHook(() => useInventoryItem({ id: mockItem.id, mockData: mockItem }));

    expect(result.current.data).toEqual(mockItem);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });
});

describe('useUpdateInventoryItem', () => {
  it('should call updateInventoryItem mutation', async () => {
    const mockUpdateInventoryItem = mockInventoryItem();
    mockedUseMutation.mockReturnValue([
      vi.fn().mockResolvedValue({ data: { updateInventoryItem: mockUpdateInventoryItem.toObject() } }),
      { data: undefined, loading: false, error: undefined, called: false, client: null, reset: vi.fn() },
    ]);

    const { result } = renderHook(() => useUpdateInventoryItem());
    const updateOptions = {
      id: mockUpdateInventoryItem.id,
      name: 'New Name',
    };

    const updatedItem = await result.current.updateInventoryItem(updateOptions);

    expect(updatedItem).toEqual(mockUpdateInventoryItem);
  });
});