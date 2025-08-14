import React from 'react';
import { Card } from '@shop-online/design.content.card';
import { Heading } from '@shop-online/design.typography.heading';
import { Paragraph } from '@shop-online/design.typography.paragraph';
import { Button } from '@shop-online/design.actions.button';
import { Order, OrderStatus } from '@shop-online/orders.entities.order';
import classNames from 'classnames';
import styles from './order-card.module.scss';

export type OrderCardProps = {
  /**
   * The order to display
   */
  order: Order;
  /**
   * Optional click handler for the view details button
   */
  onViewDetails?: (orderId: string) => void;
  /**
   * Optional URL pattern for order details page
   * Will be used if onViewDetails is not provided
   * The pattern should contain {id} placeholder that will be replaced with the order ID
   * Example: "/orders/{id}"
   */
  detailsUrlPattern?: string;
  /**
   * Optional additional class name
   */
  className?: string;
  /**
   * Optional additional inline styles
   */
  style?: React.CSSProperties;
}

/**
 * A card component that displays order details
 */
export function OrderCard({ 
  order, 
  onViewDetails, 
  detailsUrlPattern = '/orders/{id}', 
  className, 
  style 
}: OrderCardProps) {
  const formattedDate = new Date(order.orderDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(order.total);

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(order.id);
    }
  };

  const detailsUrl = onViewDetails ? undefined : detailsUrlPattern.replace('{id}', order.id);

  return (
    <Card 
      className={classNames(styles.orderCard, className)} 
      style={style}
      variant="outlined"
      interactive
    >
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.mainInfo}>
            <Heading level={3} visualLevel={4}>Order #{order.id.substring(0, 8)}</Heading>
            <div className={styles.statusBadge} data-status={order.status}>
              {order.status}
            </div>
          </div>
          <Paragraph size="small" color="secondary">
            Placed on {formattedDate}
          </Paragraph>
        </div>
        
        <div className={styles.details}>
          <div className={styles.detailRow}>
            <Paragraph size="small" color="secondary">Items</Paragraph>
            <Paragraph weight="medium">{order.itemCount} items</Paragraph>
          </div>
          
          <div className={styles.detailRow}>
            <Paragraph size="small" color="secondary">Total</Paragraph>
            <Paragraph weight="bold">{formattedTotal}</Paragraph>
          </div>
          
          <div className={styles.detailRow}>
            <Paragraph size="small" color="secondary">Shipping to</Paragraph>
            <Paragraph>{order.shippingAddress.city}, {order.shippingAddress.state}</Paragraph>
          </div>
        </div>
        
        <div className={styles.actions}>
          <Button 
            appearance="secondary" 
            onClick={handleViewDetails}
            href={detailsUrl}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}