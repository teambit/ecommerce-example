import { ReactNode } from 'react';
import classNames from 'classnames';
import { Order } from '@shop-online/orders.entities.order';
import { OrderCard } from '@shop-online/orders.ui.order-card';
import { Flex } from '@shop-online/design.layouts.flex';
import { OrderListProps } from './order-list-props.js';
import styles from './order-list.module.scss';

/**
 * A component that displays a list of orders in a grid layout
 */
export function OrderList({
  orders = [],
  columns = 3,
  onOrderClick,
  detailsUrlPattern = '/orders/{id}',
  className,
  style
}: OrderListProps) {
  if (!orders.length) {
    return (
      <div className={classNames(styles.emptyState, className)} style={style}>
        <h3 className={styles.emptyTitle}>No Orders Found</h3>
        <p className={styles.emptyMessage}>
          You don&apos;t have any orders yet. Start shopping to create your first order!
        </p>
      </div>
    );
  }

  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    ...style
  };

  const handleOrderClick = (orderId: string) => {
    if (onOrderClick) {
      onOrderClick(orderId);
    }
  };

  return (
    <div 
      className={classNames(styles.orderList, className)} 
      style={gridStyle}
    >
      {orders.map((order) => (
        <OrderCard
          key={order.toObject().id}
          order={order}
          onViewDetails={handleOrderClick}
          detailsUrlPattern={detailsUrlPattern}
        />
      ))}
    </div>
  );
}