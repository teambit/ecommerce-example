import { ComponentType } from 'react';
import { Icon, IconProps, createIcon } from '@shop-online/design.content.icon';
import type { OrderIconProps } from './order-icon-type.js';

/**
 * An icon representing an order or purchase.
 * Commonly used in order-related interfaces, checkout pages,
 * and order history sections.
 */
export const OrderIcon: ComponentType<OrderIconProps> = ({ 
  size = 24,
  color,
  className,
  style,
  onClick,
  title = 'Order',
  ...rest
}) => {
  return (
    <Icon
      size={size}
      color={color}
      className={className}
      style={style}
      onClick={onClick}
      title={title}
      {...rest}
    >
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-7-2h2v-4h4v-2h-4V7h-2v4H8v2h4z" />
    </Icon>
  );
};

/**
 * Creates a reusable order icon component that can be customized
 * with the standard icon properties.
 */
export const orderIcon = createIcon(
  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-7-2h2v-4h4v-2h-4V7h-2v4H8v2h4z" />
);

export default OrderIcon;