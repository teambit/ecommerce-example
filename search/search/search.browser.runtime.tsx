import React, { ReactNode } from 'react';
import { SymphonyPlatformAspect, type SymphonyPlatformBrowser } from '@bitdev/symphony.symphony-platform';
import { SportsShoesPlatformAspect, type SportsShoesPlatformBrowser, HeaderAction, Route, UserBarMenuItem } from '@shop-online/sports-shoes-platform.sports-shoes-platform';
import { HeaderSearchInput } from '@shop-online/search.header-action.header-search-input';
import { SearchPage } from '@shop-online/search.pages.search-page';
import { SearchIcon } from '@shop-online/search.icons.search-icon';
import type { SearchConfig } from './search-config.js';
import { SearchResultItem, SearchResultItemSlot } from './search-result-item.js';
import { SearchResultSlotProps, SearchResultSlotPropsSlot } from './search-result-slot-props.js';

export class SearchBrowser {
  constructor(
    private searchConfig: SearchConfig,
    private searchResultItemSlot: SearchResultItemSlot,
    private searchResultSlotPropsSlot: SearchResultSlotPropsSlot,
    private symphonyPlatform: SymphonyPlatformBrowser,
    private sportsShoesPlatform: SportsShoesPlatformBrowser,
  ) {}

  /**
   * register a list of search result-item.
   */
  registerSearchResultItem(searchResultItems: SearchResultItem[]) {
    this.searchResultItemSlot.register(searchResultItems);
    return this;
  }

  /**
   * list all search result-item.
   */
  listSearchResultItems() {
    return this.searchResultItemSlot.flatValues();
  }

  /**
   * register a list of search result-slot-props.
   */
  registerSearchResultSlotProps(searchResultSlotPropss: SearchResultSlotProps[]) {
    this.searchResultSlotPropsSlot.register(searchResultSlotPropss);
    return this;
  }

  /**
   * list all search result-slot-props.
   */
  listSearchResultSlotPropss() {
    return this.searchResultSlotPropsSlot.flatValues();
  }

  static dependencies = [SymphonyPlatformAspect, SportsShoesPlatformAspect];

  static async provider(
    [symphonyPlatform, sportsShoesPlatform]: [SymphonyPlatformBrowser, SportsShoesPlatformBrowser],
    config: SearchConfig,
    [searchResultItemSlot, searchResultSlotPropsSlot]: [SearchResultItemSlot, SearchResultSlotPropsSlot]
  ) {
    const searchBrowser = new SearchBrowser(config, searchResultItemSlot, searchResultSlotPropsSlot, symphonyPlatform, sportsShoesPlatform);

    const routes: Route[] = [
      {
        name: 'search',
        path: '/search',
        component: SearchPage,
      },
    ];

    symphonyPlatform.registerRoute(routes);

    const headerActions: HeaderAction[] = [
      {
        name: 'search-input',
        component: HeaderSearchInput as React.ComponentType<ReactNode>,
      },
    ];

    sportsShoesPlatform.registerHeaderAction(headerActions);

    const userMenuItems: UserBarMenuItem[] = [
      {
        name: 'search-link',
        label: 'Search',
        href: '/search',
        icon: SearchIcon,
      },
    ];

    sportsShoesPlatform.registerUserBarMenuItem(userMenuItems);

    return searchBrowser;
  }
}

export default SearchBrowser;