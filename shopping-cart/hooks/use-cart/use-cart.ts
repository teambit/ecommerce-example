/* eslint-disable @typescript-eslint/no-shadow */
/* eslint-disable no-console */
import { useQuery, useMutation, gql } from '@apollo/client';
import { Cart } from '@shop-online/shopping-cart.entities.cart';

// GraphQL queries and mutations
const GET_CART = gql`
  query GetCart {
    getCart {
      id
      items {
        id
        productId
        quantity
        price
      }
      total
    }
  }
`;

const ADD_ITEM_TO_CART = gql`
  mutation AddItemToCart($options: AddItemToCartOptions!) {
    addItemToCart(options: $options) {
      id
      items {
        id
        productId
        quantity
        price
      }
      total
    }
  }
`;

const UPDATE_CART_ITEM = gql`
  mutation UpdateCartItem($options: UpdateCartItemOptions!) {
    updateCartItem(options: $options) {
      id
      items {
        id
        productId
        quantity
        price
      }
      total
    }
  }
`;

const REMOVE_CART_ITEM = gql`
  mutation RemoveCartItem($options: RemoveCartItemOptions!) {
    removeCartItem(options: $options) {
      id
      items {
        id
        productId
        quantity
        price
      }
      total
    }
  }
`;

const CLEAR_CART = gql`
  mutation ClearCart {
    clearCart {
      id
      items {
        id
        productId
        quantity
        price
      }
      total
    }
  }
`;

/**
 * Options for the useCart hook
 */
export type UseCartOptions = {
  /**
   * Mock data for testing purposes
   */
  mockData?: Cart;
};

/**
 * A React hook for managing shopping cart data
 * @param options - Optional configuration including mock data for testing
 * @returns An object containing cart data, loading state, error state, and cart manipulation functions
 */
export function useCart(options?: UseCartOptions) {
  // Query to fetch cart data
  const { data, loading, error, refetch } = useQuery(GET_CART, {
    skip: !!options?.mockData,
    fetchPolicy: 'cache-and-network',
  });

  // Mutations for cart operations
  const [addItemMutation, { loading: addLoading, error: addError }] = useMutation(ADD_ITEM_TO_CART);
  const [updateItemMutation, { loading: updateLoading, error: updateError }] = useMutation(UPDATE_CART_ITEM);
  const [removeItemMutation, { loading: removeLoading, error: removeError }] = useMutation(REMOVE_CART_ITEM);
  const [clearCartMutation, { loading: clearLoading, error: clearError }] = useMutation(CLEAR_CART);

  /**
   * Adds an item to the cart
   * @param productId - The ID of the product to add
   * @param quantity - The quantity to add (default: 1)
   * @returns The updated cart
   */
  const addItem = async (productId: string, quantity: number = 1) => {
    try {
      const response = await addItemMutation({
        variables: {
          options: {
            productId,
            quantity,
          },
        },
      });
      return Cart.from(response.data.addItemToCart);
    } catch (error) {
      console.error('Error adding item to cart:', error);
      throw error;
    }
  };

  /**
   * Updates an item in the cart
   * @param itemId - The ID of the cart item to update
   * @param quantity - The new quantity
   * @returns The updated cart
   */
  const updateItem = async (itemId: string, quantity: number) => {
    try {
      const response = await updateItemMutation({
        variables: {
          options: {
            itemId,
            quantity,
          },
        },
      });
      return Cart.from(response.data.updateCartItem);
    } catch (error) {
      console.error('Error updating cart item:', error);
      throw error;
    }
  };

  /**
   * Removes an item from the cart
   * @param itemId - The ID of the cart item to remove
   * @returns The updated cart
   */
  const removeItem = async (itemId: string) => {
    try {
      const response = await removeItemMutation({
        variables: {
          options: {
            itemId,
          },
        },
      });
      return Cart.from(response.data.removeCartItem);
    } catch (error) {
      console.error('Error removing cart item:', error);
      throw error;
    }
  };

  /**
   * Clears all items from the cart
   * @returns The empty cart
   */
  const clearCart = async () => {
    try {
      const response = await clearCartMutation();
      return Cart.from(response.data.clearCart);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  };

  // If mock data is provided, use it instead of the query result
  const cart = options?.mockData
    ? options.mockData
    : data?.getCart
    ? Cart.from(data.getCart)
    : undefined;

  const isLoading = loading || addLoading || updateLoading || removeLoading || clearLoading;
  const cartError = error || addError || updateError || removeError || clearError;

  return {
    cart,
    loading: isLoading,
    error: cartError,
    refetch,
    addItem,
    updateItem,
    removeItem,
    clearCart,
  };
}