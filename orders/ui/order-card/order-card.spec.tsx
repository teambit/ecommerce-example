import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { OrderCard } from './order-card.js';
import { mockOrder, OrderStatus, type Order } from '@shop-online/orders.entities.order';
import styles from './order-card.module.scss';

describe('OrderCard', () => {
  it('should render order details correctly', () => {
    const order: Order = mockOrder({
      status: OrderStatus.CONFIRMED,
      total: 149.99,
      itemCount: 2,
    });

    const { container } = render(
      <MemoryRouter>
        <OrderCard order={order} />
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.orderCard}`)).toBeInTheDocument();
    expect(container.querySelector('h3')?.textContent).toContain(`Order #${order.id.substring(0, 8)}`);
    expect(container.querySelector(`[data-status="${order.status}"]`)?.textContent).toBe(order.status);
    expect(container.querySelector('p:nth-child(2)')?.textContent).toContain('Placed on');
    expect(container.querySelector('p:nth-child(5)')?.textContent).toBe('2 items');
    expect(container.querySelector('p:nth-child(7)')?.textContent).toBe('$149.99');
    expect(container.querySelector('p:nth-child(9)')?.textContent).toContain(order.shippingAddress.city);
    expect(container.querySelector('p:nth-child(9)')?.textContent).toContain(order.shippingAddress.state);
  });

  it('should call onViewDetails when the button is clicked', () => {
    const order = mockOrder();
    const onViewDetails = vi.fn();

    const { container } = render(
      <MemoryRouter>
        <OrderCard order={order} onViewDetails={onViewDetails} />
      </MemoryRouter>
    );

    const button = container.querySelector('button');
    button?.click();

    expect(onViewDetails).toHaveBeenCalledWith(order.id);
  });

  it('should render a link with detailsUrl when onViewDetails is not provided', () => {
    const order = mockOrder();
    const detailsUrlPattern = '/orders/{id}';

    const { container } = render(
      <MemoryRouter>
        <OrderCard order={order} detailsUrlPattern={detailsUrlPattern} />
      </MemoryRouter>
    );

    const link = container.querySelector('a');
    expect(link).toBeInTheDocument();
    expect(link?.getAttribute('href')).toBe(detailsUrlPattern.replace('{id}', order.id));
  });
});