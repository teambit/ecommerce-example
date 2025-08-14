import { SymphonyPlatformAspect, type SymphonyPlatformNode } from '@bitdev/symphony.symphony-platform';
import { SportsShoesPlatformAspect, type SportsShoesPlatformNode } from '@shop-online/sports-shoes-platform.sports-shoes-platform';
import { getModelForClass } from '@typegoose/typegoose';
import { User } from '@shop-online/sports-shoes-platform.entities.user';
import { Cart } from '@shop-online/shopping-cart.entities.cart';
import { CartItem } from '@shop-online/shopping-cart.entities.cart-item';
import type { ShoppingCartConfig } from './shopping-cart-config.js';
import { CartProductProvider, CartProductProviderSlot } from './cart-product-provider.js';
import { shoppingCartGqlSchema } from './shopping-cart.graphql.js';
import { CartRepository } from './cart-repository.js';
import { CartModel } from './cart.model.js';
import { AddItemToCartOptions, RemoveCartItemOptions, UpdateCartItemOptions } from './shopping-cart-options.js';

export class ShoppingCartNode {
  private cartRepository: CartRepository;

  constructor(
    private shoppingCartConfig: ShoppingCartConfig,
    private cartProductProviderSlot: CartProductProviderSlot,
    private symphonyPlatform: SymphonyPlatformNode,
    private sportsShoesPlatform: SportsShoesPlatformNode,
  ) {
    const cartModel = getModelForClass(CartModel);
    this.cartRepository = new CartRepository(cartModel);
  }

  /**
   * register a list of cart product-provider.
   */
  registerCartProductProvider(cartProductProviders: CartProductProvider[]) {
    this.cartProductProviderSlot.register(cartProductProviders);
    return this;
  }

  /**
   * list all cart product-provider.
   */
  listCartProductProviders() {
    return this.cartProductProviderSlot.flatValues();
  }

  /**
   * Adds an item to the cart.
   */
  async addItemToCart(options: AddItemToCartOptions, user: User): Promise<Cart> {
    const cart = await this.cartRepository.addItemToCart(user.id, options.productId, options.quantity);
    return cart ? Cart.from(cart) : null;
  }

  /**
   * Updates a cart item.
   */
  async updateCartItem(options: UpdateCartItemOptions, user: User): Promise<Cart> {
    const cart = await this.cartRepository.updateCartItem(user.id, options.itemId, options.quantity);
    return cart ? Cart.from(cart) : null;
  }

  /**
   * Removes a cart item.
   */
  async removeCartItem(options: RemoveCartItemOptions, user: User): Promise<Cart> {
    const cart = await this.cartRepository.removeCartItem(user.id, options.itemId);
    return cart ? Cart.from(cart) : null;
  }

  /**
   * Gets the cart for a user.
   */
  async getCart(user: User): Promise<Cart | null> {
    const cart = await this.cartRepository.getCart(user.id);
    return cart ? Cart.from(cart) : null;
  }

  /**
   * Clears the cart for a user.
   */
  async clearCart(user: User): Promise<Cart> {
    const cart = await this.cartRepository.clearCart(user.id);
    return cart ? Cart.from(cart) : null;
  }

  static dependencies = [SymphonyPlatformAspect, SportsShoesPlatformAspect];

  static async provider(
    [symphonyPlatform, sportsShoesPlatform]: [SymphonyPlatformNode, SportsShoesPlatformNode],
    config: ShoppingCartConfig,
    [cartProductProviderSlot]: [CartProductProviderSlot]
  ) {
    const shoppingCart = new ShoppingCartNode(config, cartProductProviderSlot, symphonyPlatform, sportsShoesPlatform);

    const gqlSchema = shoppingCartGqlSchema(shoppingCart);

    symphonyPlatform.registerBackendServer([
      {
        gql: gqlSchema,
      },
    ]);

    return shoppingCart;
  }
}

export default ShoppingCartNode;