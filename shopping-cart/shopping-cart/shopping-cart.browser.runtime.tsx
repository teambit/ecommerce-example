import { SymphonyPlatformAspect, type SymphonyPlatformBrowser } from '@bitdev/symphony.symphony-platform';
import { SportsShoesPlatformAspect, type SportsShoesPlatformBrowser } from '@shop-online/sports-shoes-platform.sports-shoes-platform';
import { ShoppingCartIcon } from '@shop-online/shopping-cart.header-action.shopping-cart-icon';
import { ShoppingCartPage } from '@shop-online/shopping-cart.pages.shopping-cart-page';
import type { ShoppingCartConfig } from './shopping-cart-config.js';
import { CartItemAction, CartItemActionSlot } from './cart-item-action.js';
import { CartSummary, CartSummarySlot } from './cart-summary.js';

export class ShoppingCartBrowser {
  constructor(
    private shoppingCartConfig: ShoppingCartConfig,
    private cartItemActionSlot: CartItemActionSlot,
    private cartSummarySlot: CartSummarySlot,
    private symphonyPlatform: SymphonyPlatformBrowser,
    private sportsShoesPlatform: SportsShoesPlatformBrowser,
  ) {}

  /**
   * register a list of cart item-action.
   */
  registerCartItemAction(cartItemActions: CartItemAction[]) {
    this.cartItemActionSlot.register(cartItemActions);
    return this;
  }

  /**
   * list all cart item-action.
   */
  listCartItemActions() {
    return this.cartItemActionSlot.flatValues();
  }

  /**
   * register a list of cart summary.
   */
  registerCartSummary(cartSummarys: CartSummary[]) {
    this.cartSummarySlot.register(cartSummarys);
    return this;
  }

  /**
   * list all cart summary.
   */
  listCartSummarys() {
    return this.cartSummarySlot.flatValues();
  }

  static dependencies = [SymphonyPlatformAspect, SportsShoesPlatformAspect];

  static async provider(
    [symphonyPlatform, sportsShoesPlatform]: [SymphonyPlatformBrowser, SportsShoesPlatformBrowser],
    config: ShoppingCartConfig,
    [cartItemActionSlot, cartSummarySlot]: [CartItemActionSlot, CartSummarySlot]
  ) {
    const shoppingCart = new ShoppingCartBrowser(
      config,
      cartItemActionSlot,
      cartSummarySlot,
      symphonyPlatform,
      sportsShoesPlatform,
    );

    symphonyPlatform.registerRoute([
      {
        path: '/cart',
        component: ShoppingCartPage,
      },
    ]);

    sportsShoesPlatform.registerHeaderAction([
      {
        name: 'shopping-cart-icon',
        component: ShoppingCartIcon,
      },
    ]);

    sportsShoesPlatform.registerUserBarMenuItem([
      {
        name: 'shopping-cart-link',
        label: 'Cart',
        href: '/cart',
      },
    ]);

    sportsShoesPlatform.registerHeaderLink([
      {
        name: 'shopping-cart-header-link',
        label: 'Cart',
        href: '/cart',
      },
    ]);

    return shoppingCart;
  }
}

export default ShoppingCartBrowser;