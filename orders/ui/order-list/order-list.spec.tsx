import React from 'react';
import { render, screen } from '@testing-library/react';
import { OrderList } from './order-list.js';
import { mockOrders } from '@shop-online/orders.entities.order';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import styles from './order-list.module.scss';

describe('OrderList', () => {
  it('should render an empty state message when no orders are provided', () => {
    const { container } = render(
      <MockProvider>
        <OrderList orders={[]} />
      </MockProvider>
    );

    const emptyTitle = container.querySelector(`.${styles.emptyTitle}`);
    expect(emptyTitle).toBeInTheDocument();
    expect(emptyTitle?.textContent).toBe('No Orders Found');

    const emptyMessage = container.querySelector(`.${styles.emptyMessage}`);
    expect(emptyMessage).toBeInTheDocument();
    expect(emptyMessage?.textContent).toBe("You don't have any orders yet. Start shopping to create your first order!");
  });

  it('should render a list of orders when orders are provided', () => {
    const orders = mockOrders(3);
    const { container } = render(
      <MockProvider>
        <OrderList orders={orders} />
      </MockProvider>
    );
    const orderCards = container.querySelectorAll('.order-card');
    expect(orderCards.length).toBe(3);
  });

  it('should apply the correct grid template columns based on the columns prop', () => {
    const orders = mockOrders(3);
    const columns = 2;
    const { container } = render(
      <MockProvider>
        <OrderList orders={orders} columns={columns} />
      </MockProvider>
    );
    const orderList = container.querySelector(`.${styles.orderList}`);
    expect((orderList as HTMLElement)?.style.gridTemplateColumns).toBe(`repeat(${columns}, 1fr)`);
  });
});