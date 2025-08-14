import { useQuery, useMutation, gql, QueryResult } from '@apollo/client';
import { Order } from '@shop-online/orders.entities.order';

const LIST_ORDERS_QUERY = gql`
  query ListOrders($options: ListOrdersOptions) {
    listOrders(options: $options) {
      id
      createdAt
      updatedAt
      status
      total
      items {
        productId
        quantity
        price
      }
    }
  }
`;

const GET_ORDER_QUERY = gql`
  query GetOrder($options: GetOrderOptions!) {
    getOrder(options: $options) {
      id
      createdAt
      updatedAt
      status
      total
      items {
        productId
        quantity
        price
      }
    }
  }
`;

const CREATE_ORDER_MUTATION = gql`
  mutation CreateOrder($options: CreateOrderOptions!) {
    createOrder(options: $options) {
      id
      createdAt
      updatedAt
      status
      total
      items {
        productId
        quantity
        price
      }
    }
  }
`;

const UPDATE_ORDER_MUTATION = gql`
  mutation UpdateOrder($options: UpdateOrderOptions!) {
    updateOrder(options: $options) {
      id
      createdAt
      updatedAt
      status
      total
      items {
        productId
        quantity
        price
      }
    }
  }
`;

const CANCEL_ORDER_MUTATION = gql`
  mutation CancelOrder($options: CancelOrderOptions!) {
    cancelOrder(options: $options) {
      id
      createdAt
      updatedAt
      status
      total
    }
  }
`;

/**
 * Options for listing orders
 */
export type ListOrdersOptions = {
  /** Maximum number of orders to fetch */
  limit?: number;
  /** Number of orders to skip for pagination */
  offset?: number;
  /** Filter orders by status */
  status?: string;
};

/**
 * Hook for fetching a list of orders with optional filtering and pagination
 * @param options - Pagination and filtering options
 * @param mockOptions - Optional mock data for testing
 * @returns Query result with orders data, loading state, and error information
 */
export function useListOrders(
  options?: ListOrdersOptions,
  mockOptions?: { mockData?: Order[] }
): QueryResult<{ listOrders: Order[] }, { options: ListOrdersOptions }> & { orders: Order[] } {
  const result = useQuery<{ listOrders: Order[] }, { options: ListOrdersOptions }>(LIST_ORDERS_QUERY, {
    variables: { options },
    skip: !!mockOptions?.mockData,
  });

  if (mockOptions?.mockData) {
    return {
      data: { listOrders: mockOptions.mockData },
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve({ data: { listOrders: mockOptions.mockData } }),
      orders: mockOptions.mockData,
    };
  }

  return {
    ...result,
    orders: result.data?.listOrders ? result.data.listOrders.map(order => Order.from(order)) : [],
  };
}

/**
 * Options for fetching a single order
 */
export type GetOrderOptions = {
  /** ID of the order to fetch */
  id: string;
};

/**
 * Hook for fetching a single order by ID
 * @param options - Options containing the order ID
 * @param mockOptions - Optional mock data for testing
 * @returns Query result with order data, loading state, and error information
 */
export function useGetOrder(
  options: GetOrderOptions,
  mockOptions?: { mockData?: Order }
): QueryResult<{ getOrder: Order }, { options: GetOrderOptions }> & { order: Order | undefined } {
  const result = useQuery<{ getOrder: Order }, { options: GetOrderOptions }>(GET_ORDER_QUERY, {
    variables: { options },
    skip: !options.id || !!mockOptions?.mockData,
  });

  if (mockOptions?.mockData) {
    return {
      data: { getOrder: mockOptions.mockData },
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve({ data: { getOrder: mockOptions.mockData } }),
      order: mockOptions.mockData,
    };
  }

  return {
    ...result,
    order: result.data?.getOrder ? Order.from(result.data.getOrder) : undefined,
  };
}

/**
 * Options for creating an order
 */
export type CreateOrderOptions = {
  /** Items to include in the order */
  items: {
    /** Product ID */
    productId: string;
    /** Quantity of the product */
    quantity: number;
    /** Price of the product */
    price: number;
  }[];
  /** Total price of the order */
  total?: number;
};

/**
 * Hook for creating a new order
 * @returns Mutation function and result with created order data, loading state, and error information
 */
export function useCreateOrder() {
  const [createOrderMutation, result] = useMutation(CREATE_ORDER_MUTATION);

  const createOrder = async (options: CreateOrderOptions) => {
    try {
      const response = await createOrderMutation({
        variables: { options },
      });
      
      return response.data?.createOrder 
        ? Order.from(response.data.createOrder) 
        : undefined;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  };

  return {
    createOrder,
    data: result.data?.createOrder ? Order.from(result.data.createOrder) : undefined,
    loading: result.loading,
    error: result.error,
  };
}

/**
 * Options for updating an order
 */
export type UpdateOrderOptions = {
  /** ID of the order to update */
  id: string;
  /** New status for the order */
  status?: string;
};

/**
 * Hook for updating an existing order
 * @returns Mutation function and result with updated order data, loading state, and error information
 */
export function useUpdateOrder() {
  const [updateOrderMutation, result] = useMutation(UPDATE_ORDER_MUTATION);

  const updateOrder = async (options: UpdateOrderOptions) => {
    try {
      const response = await updateOrderMutation({
        variables: { options },
      });
      
      return response.data?.updateOrder 
        ? Order.from(response.data.updateOrder) 
        : undefined;
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  };

  return {
    updateOrder,
    data: result.data?.updateOrder ? Order.from(result.data.updateOrder) : undefined,
    loading: result.loading,
    error: result.error,
  };
}

/**
 * Options for canceling an order
 */
export type CancelOrderOptions = {
  /** ID of the order to cancel */
  id: string;
};

/**
 * Hook for canceling (deleting) an order
 * @returns Mutation function and result with canceled order data, loading state, and error information
 */
export function useCancelOrder() {
  const [cancelOrderMutation, result] = useMutation(CANCEL_ORDER_MUTATION);

  const cancelOrder = async (options: CancelOrderOptions) => {
    try {
      const response = await cancelOrderMutation({
        variables: { options },
      });
      
      return response.data?.cancelOrder 
        ? Order.from(response.data.cancelOrder) 
        : undefined;
    } catch (error) {
      console.error('Error canceling order:', error);
      throw error;
    }
  };

  return {
    cancelOrder,
    data: result.data?.cancelOrder ? Order.from(result.data.cancelOrder) : undefined,
    loading: result.loading,
    error: result.error,
  };
}