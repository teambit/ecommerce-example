import { renderHook } from '@testing-library/react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { mockOrder, mockOrders } from '@shop-online/orders.entities.order';
import { 
  useListOrders,
  useGetOrder,
  useCreateOrder,
  useUpdateOrder,
  useCancelOrder
} from './use-orders.js';

const wrapper = ({ children }) => (
  <MockProvider mocks={[]}>
    {children}
  </MockProvider>
);

describe('useListOrders', () => {
  it('should return mock orders when mockData is provided', () => {
    const mockOrdersData = mockOrders(3);
    const { result } = renderHook(() => useListOrders({}, { mockData: mockOrdersData }), { wrapper });
    
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
    expect(result.current.orders).toEqual(mockOrdersData);
  });
});

describe('useGetOrder', () => {
  it('should return a mock order when mockData is provided', () => {
    const mockOrderData = mockOrder();
    const { result } = renderHook(() => useGetOrder({ id: '123' }, { mockData: mockOrderData }), { wrapper });
    
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
    expect(result.current.order).toEqual(mockOrderData);
  });
});

describe('useCreateOrder', () => {
  it('should provide a createOrder function', () => {
    const { result } = renderHook(() => useCreateOrder(), { wrapper });
    
    expect(typeof result.current.createOrder).toBe('function');
  });
});

describe('useUpdateOrder', () => {
  it('should provide an updateOrder function', () => {
    const { result } = renderHook(() => useUpdateOrder(), { wrapper });
    
    expect(typeof result.current.updateOrder).toBe('function');
  });
});

describe('useCancelOrder', () => {
  it('should provide a cancelOrder function', () => {
    const { result } = renderHook(() => useCancelOrder(), { wrapper });
    
    expect(typeof result.current.cancelOrder).toBe('function');
  });
});