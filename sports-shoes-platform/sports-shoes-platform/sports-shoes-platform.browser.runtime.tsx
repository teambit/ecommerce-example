import { SymphonyPlatformAspect, type SymphonyPlatformBrowser } from '@bitdev/symphony.symphony-platform';
import { Logo } from '@shop-online/design.content.logo';
import { Header } from '@shop-online/sports-shoes-platform.layout.header';
import { UserBar } from '@shop-online/sports-shoes-platform.composites.user-bar';
import { NotFoundPage } from '@shop-online/sports-shoes-platform.pages.not-found-page';
import { Login } from '@shop-online/sports-shoes-platform.pages.login';
import { Signup } from '@shop-online/sports-shoes-platform.pages.signup';
import { Homepage } from '@shop-online/sports-shoes-platform.pages.homepage';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';

import { ComponentType, ReactNode } from 'react';
import { UserBarMenuItem, UserBarMenuItemSlot } from './user-bar-menu-item.js';
import { HeaderAction, HeaderActionSlot } from './header-action.js';
import { Route, RouteSlot } from './route.js';
import { HeaderLink, HeaderLinkSlot } from './header-link.js';
import type { SportsShoesPlatformConfig } from './sports-shoes-platform-config.js';

export interface HeaderLinkType {
  id: string;
  label: string;
  href: string;
}

export interface UserBarMenuItemType {
  name: string;
  label: string;
  icon?: ComponentType;
  href: string;
  weight?: number;
}

export class SportsShoesPlatformBrowser {
  constructor(
    private sportsShoesPlatformConfig: SportsShoesPlatformConfig,
    private headerLinkSlot: HeaderLinkSlot,
    private routeSlot: RouteSlot,
    private headerActionSlot: HeaderActionSlot,
    private userBarMenuItemSlot: UserBarMenuItemSlot,
    private symphonyPlatform: SymphonyPlatformBrowser,
  ) {}

  /**
   * register a list of header link.
   */
  registerHeaderLink(headerLinks: HeaderLink[]) {
    this.headerLinkSlot.register(headerLinks);
    return this;
  }

  /**
   * list all header link.
   */
  listHeaderLinks() {
    return this.headerLinkSlot.flatValues();
  }

  /**
   * register a list of route.
   */
  registerRoute(routes: Route[]) {
    this.routeSlot.register(routes);
    return this;
  }

  /**
   * list all route.
   */
  listRoutes() {
    return this.routeSlot.flatValues();
  }

  /**
   * register a list of header action.
   */
  registerHeaderAction(headerActions: HeaderAction[]) {
    this.headerActionSlot.register(headerActions);
    return this;
  }

  /**
   * list all header action.
   */
  listHeaderActions() {
    return this.headerActionSlot.sortByWeight();
  }

  /**
   * register a list of user bar-menu-item.
   */
  registerUserBarMenuItem(userBarMenuItems: UserBarMenuItem[]) {
    this.userBarMenuItemSlot.register(userBarMenuItems);
    return this;
  }

  /**
   * list all user bar-menu-item.
   */
  listUserBarMenuItems() {
    return this.userBarMenuItemSlot.flatValues();
  }

  static dependencies = [SymphonyPlatformAspect];

  static async provider(
    [symphonyPlatform]: [SymphonyPlatformBrowser],
    config: SportsShoesPlatformConfig,
    [headerLinkSlot, routeSlot, headerActionSlot, userBarMenuItemSlot]: [HeaderLinkSlot, RouteSlot, HeaderActionSlot, UserBarMenuItemSlot]
  ) {
    const sportsShoesPlatform = new SportsShoesPlatformBrowser(config, headerLinkSlot, routeSlot, headerActionSlot, userBarMenuItemSlot, symphonyPlatform);

    symphonyPlatform.registerTheme(ShopOnlineTheme);
    symphonyPlatform.registerPageNotFound(NotFoundPage);

    symphonyPlatform.registerLayoutEntry([
      {
        position: 'top',
        component: () => {
          const headerLinks = sportsShoesPlatform.listHeaderLinks();
          const headerActions = sportsShoesPlatform.listHeaderActions() as any;

          return (
            <Header
              logo={<Logo />}
              links={headerLinks.map((link) => ({ id: link.name, label: link.label, href: link.href }))}
              actions={headerActions.map((action) => action.component )}
            />
          );
        }
      }
    ]);

    sportsShoesPlatform.registerRoute([
      {
        path: '/',
        name: 'home',
        component: Homepage
      },
      {
        path: '/login',
        name: 'login',
        component: Login
      },
      {
        path: '/signup',
        name: 'signup',
        component: Signup
      }
    ]);

    symphonyPlatform.registerRoute(sportsShoesPlatform.listRoutes().map(route => ({
      path: route.path,
      component: route.component
    })));

    sportsShoesPlatform.registerHeaderLink([
      ...sportsShoesPlatform.listHeaderLinks()
    ]);

    sportsShoesPlatform.registerHeaderAction([
      {
        name: 'user-bar',
        weight: 100,
        component: () => {
          const menuItems = sportsShoesPlatform.listUserBarMenuItems();
          return (
            <UserBar
              menuItems={menuItems.map((item) => ({
                name: item.name,
                label: item.label,
                icon: item.icon,
                href: item.href,
                weight: item.weight
              }))}
            />
          );
        }
      },
    ]);

    return sportsShoesPlatform;
  }
}

export default SportsShoesPlatformBrowser;
