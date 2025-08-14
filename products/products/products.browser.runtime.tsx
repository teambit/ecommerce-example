import React from 'react';
import { SymphonyPlatformAspect, type SymphonyPlatformBrowser } from '@bitdev/symphony.symphony-platform';
import { SportsShoesPlatformAspect, type SportsShoesPlatformBrowser, 
  // HeaderLink, Route, UserBarMenuItem 
} from '@shop-online/sports-shoes-platform.sports-shoes-platform';
import { SearchAspect, type SearchBrowser } from '@shop-online/search.search';
import { ShoppingCartAspect, type ShoppingCartBrowser } from '@shop-online/shopping-cart.shopping-cart';
import { ProductCatalogPage } from '@shop-online/products.pages.product-catalog-page';
import { ProductDetailsPage } from '@shop-online/products.pages.product-details-page';
import { ProductSearchResult } from '@shop-online/products.search.product-search-result';
// import { CreateProduct } from '@shop-online/products.admin.create-product';
// import { EditProduct } from '@shop-online/products.admin.edit-product';
// import { useTheme } from '@shop-online/design.shop-online-theme';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductDetailsTab, ProductDetailsTabSlot } from './product-details-tab.js';
import { ProductAction, ProductActionSlot } from './product-action.js';
import type { ProductsConfig } from './products-config.js';

export class ProductsBrowser {
  constructor(
    private productsConfig: ProductsConfig,
    private productActionSlot: ProductActionSlot,
    private productDetailsTabSlot: ProductDetailsTabSlot,
    private symphonyPlatform: SymphonyPlatformBrowser,
    private sportsShoesPlatform: SportsShoesPlatformBrowser,
    private search: SearchBrowser,
    private shoppingCart: ShoppingCartBrowser
  ) {}

  /**
   * register a list of product action.
   */
  registerProductAction(productActions: ProductAction[]) {
    this.productActionSlot.register(productActions);
    return this;
  }

  /**
   * list all product action.
   */
  listProductActions() {
    return this.productActionSlot.flatValues();
  }

  /**
   * register a list of product details-tab.
   */
  registerProductDetailsTab(productDetailsTabs: ProductDetailsTab[]) {
    this.productDetailsTabSlot.register(productDetailsTabs);
    return this;
  }

  /**
   * list all product details-tab.
   */
  listProductDetailsTabs() {
    return this.productDetailsTabSlot.flatValues();
  }

  static dependencies = [SymphonyPlatformAspect, SportsShoesPlatformAspect, SearchAspect, ShoppingCartAspect];

  static async provider(
    [symphonyPlatform, sportsShoesPlatform, search, shoppingCart]: [
      SymphonyPlatformBrowser,
      SportsShoesPlatformBrowser,
      SearchBrowser,
      ShoppingCartBrowser
    ],
    config: ProductsConfig,
    [productActionSlot, productDetailsTabSlot]: [ProductActionSlot, ProductDetailsTabSlot]
  ) {
    const products = new ProductsBrowser(
      config,
      productActionSlot,
      productDetailsTabSlot,
      symphonyPlatform,
      sportsShoesPlatform,
      search,
      shoppingCart
    );

    symphonyPlatform.registerRoute([
      {
        path: '/products',
        component: ProductCatalogPage,
      },
      {
        path: '/products/:productId',
        component: () => {
          const { productId } = useParams();
          return <ProductDetailsPage productId={productId} />;
        },
      },
    ]);

    sportsShoesPlatform.registerHeaderLink([
      {
        name: 'products-link',
        label: 'Products',
        href: '/products',
      },
    ]);

    search.registerSearchResultItem([
      {
        name: 'product-search-result',
        type: 'product',
        component: (props) => {
          return <ProductSearchResult product={props.searchResult} />;
        },
      },
    ]);

    sportsShoesPlatform.registerUserBarMenuItem([
      {
        name: 'create-product-menu-item',
        label: 'Create Product',
        href: '/admin/products/create',
      },
    ]);

    return products;
  }
}

export default ProductsBrowser;