import React, { useState, useEffect } from 'react';
import { useAuth, AuthState } from '@shop-online/sports-shoes-platform.hooks.use-auth';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import { useOrders } from '@shop-online/orders.hooks.use-orders';
import { OrderList } from '@shop-online/orders.ui.order-list';
import classNames from 'classnames';
import styles from './order-management.module.scss';
import { OrderStatusFilter } from './order-status-filter.js';
import { DateRangeFilter } from './date-range-filter.js';
import { UserFilter } from './user-filter.js';
import { FilterOptions } from './filter-options-type.js';

export type OrderManagementProps = {
  /**
   * Additional class name for the component
   */
  className?: string;
  /**
   * Initial filter values
   */
  initialFilters?: FilterOptions;
};

export function OrderManagement({
  className,
  initialFilters
}: OrderManagementProps) {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [filters, setFilters] = useState<FilterOptions>(initialFilters || {
    status: '',
    startDate: '',
    endDate: '',
    userId: ''
  });

  const { orders, loading, error, refetch } = useOrders({
    status: filters.status || undefined,
    limit: 50
  });

  const handleStatusChange = (status: string) => {
    setFilters(prev => ({ ...prev, status }));
  };

  const handleDateRangeChange = (startDate: string, endDate: string) => {
    setFilters(prev => ({ ...prev, startDate, endDate }));
  };

  const handleUserChange = (userId: string) => {
    setFilters(prev => ({ ...prev, userId }));
  };

  const handleRefresh = () => {
    refetch();
  };

  const filteredOrders = orders?.filter(order => {
    let passes = true;

    if (filters.userId && order.userId !== filters.userId) {
      passes = false;
    }

    if (filters.startDate && filters.endDate) {
      const orderDate = new Date(order.createdAt);
      const startDate = new Date(filters.startDate);
      const endDate = new Date(filters.endDate);
      endDate.setHours(23, 59, 59, 999); // Include the full end day

      if (orderDate < startDate || orderDate > endDate) {
        passes = false;
      }
    }

    return passes;
  });

  if (!isAuthenticated) {
    return (
      <div className={styles.unauthorized}>
        <h2>Authentication Required</h2>
        <p>Please log in to access the order management system.</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className={styles.unauthorized}>
        <h2>Access Denied</h2>
        <p>You must have admin privileges to access the order management system.</p>
      </div>
    );
  }

  return (
    <PageLayout title="Order Management" className={classNames(styles.orderManagement, className)}>
      <div className={styles.header}>
        <h1 className={styles.title}>Order Management</h1>
        <button
          className={styles.refreshButton}
          onClick={handleRefresh}
          aria-label="Refresh orders"
        >
          Refresh
        </button>
      </div>

      <div className={styles.filters}>
        <OrderStatusFilter
          selectedStatus={filters.status}
          onChange={handleStatusChange}
        />
        <DateRangeFilter
          startDate={filters.startDate}
          endDate={filters.endDate}
          onChange={handleDateRangeChange}
        />
        <UserFilter
          selectedUserId={filters.userId}
          onChange={handleUserChange}
        />
      </div>

      {loading ? (
        <div className={styles.loading}>Loading orders...</div>
      ) : error ? (
        <div className={styles.error}>
          <p>Error loading orders. Please try again later.</p>
          <button onClick={handleRefresh} className={styles.retryButton}>
            Retry
          </button>
        </div>
      ) : (
        <div className={styles.orderListContainer}>
          <OrderList
            orders={filteredOrders || []}
            isAdmin={true}
          />
          {filteredOrders && filteredOrders.length === 0 && (
            <div className={styles.emptyState}>
              <p>No orders found matching the current filters.</p>
            </div>
          )}
        </div>
      )}
    </PageLayout>
  );
}