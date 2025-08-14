export type AddItemToCartOptions = {
  productId: string;
  quantity: number;
};

export type UpdateCartItemOptions = {
  itemId: string;
  quantity: number;
};

export type RemoveCartItemOptions = {
  itemId: string;
};