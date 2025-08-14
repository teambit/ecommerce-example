// @ts-nocheck
import { ReturnModelType } from '@typegoose/typegoose';
import { Cart } from '@shop-online/shopping-cart.entities.cart';
import { CartItem } from '@shop-online/shopping-cart.entities.cart-item';
import { CartModel, CartItemModel } from './cart.model.js';

export class CartRepository {
  constructor(private cartModel: ReturnModelType<typeof CartModel>) {}

  async addItemToCart(userId: string, productId: string, quantity: number): Promise<Cart | null> {
    let cart = await this.getCart(userId);

    if (!cart) {
      cart = await this.createCart(userId);
    }

    const existingItemIndex = cart.items.findIndex((item) => item.productId === productId);

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      const newItem = new CartItemModel();
      newItem.productId = productId;
      newItem.quantity = quantity;
      newItem.price = 100; // @todo get price from product
      cart.items.push(newItem);
    }

    await this.cartModel.updateOne({ userId }, { $set: { items: cart.items } }, { upsert: true });
    return this.getCart(userId);
  }

  async updateCartItem(userId: string, itemId: string, quantity: number): Promise<Cart | null> {
    const cart = await this.getCart(userId);

    if (!cart) {
      return null;
    }

    const itemIndex = cart.items.findIndex((item) => item.id === itemId);

    if (itemIndex === -1) {
      return null;
    }

    cart.items[itemIndex].quantity = quantity;
    await this.cartModel.updateOne({ userId }, { $set: { items: cart.items } }, { upsert: true });
    return this.getCart(userId);
  }

  async removeCartItem(userId: string, itemId: string): Promise<Cart | null> {
    const cart = await this.getCart(userId);

    if (!cart) {
      return null;
    }

    cart.items = cart.items.filter((item) => item.id !== itemId);
    await this.cartModel.updateOne({ userId }, { $set: { items: cart.items } }, { upsert: true });
    return this.getCart(userId);
  }

  async getCart(userId: string): Promise<Cart> {
    const cart = await this.cartModel.findOne({ userId }).exec();
    return cart ? Cart.from(cart) : this.createCart(userId);
  }

  async clearCart(userId: string): Promise<Cart> {
    let cart = await this.getCart(userId);

    if (!cart) {
      cart = await this.createCart(userId);
    }

    cart.items = [];
    await this.cartModel.updateOne({ userId }, { $set: { items: cart.items } }, { upsert: true });
    return this.getCart(userId);
  }

  private async createCart(userId: string): Promise<Cart> {
    const cart = new this.cartModel({ userId, items: [] });
    await cart.save();
    return Cart.from(cart);
  }
}