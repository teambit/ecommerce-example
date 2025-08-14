import React, { useState, useEffect } from 'react';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import { useOrders } from '@shop-online/orders.hooks.use-orders';
import { OrderList } from '@shop-online/orders.ui.order-list';
import classNames from 'classnames';
import styles from './order-history-page.module.scss';
import { CSSProperties } from 'react';

export type OrderHistoryPageProps = {
  /**
   * Additional CSS class name
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: CSSProperties;
};

const PAGE_SIZE = 10;
const STATUS_OPTIONS = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export function OrderHistoryPage({ className, style }: OrderHistoryPageProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('All');
  
  const { orders, loading, error, totalCount } = useOrders({
    limit: PAGE_SIZE,
    offset: (currentPage - 1) * PAGE_SIZE,
    status: statusFilter !== 'All' ? statusFilter.toLowerCase() : undefined
  });

  const totalPages = Math.ceil((totalCount || 0) / PAGE_SIZE);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatusFilter(event.target.value);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  useEffect(() => {
    // Reset to first page if filters change and current page is out of bounds
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [totalCount, currentPage, totalPages]);

  return (
    <PageLayout title="Order History" className={classNames(styles.container, className)} style={style}>
      <div className={styles.header}>
        <h1 className={styles.title}>Order History</h1>
      </div>

      <div className={styles.filterSection}>
        <span className={styles.filterLabel}>Filter by status:</span>
        <select 
          className={styles.select} 
          value={statusFilter} 
          onChange={handleStatusChange}
        >
          {STATUS_OPTIONS.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className={styles.loadingContainer}>
          <p>Loading your orders...</p>
        </div>
      ) : error ? (
        <div className={styles.noOrders}>
          <p className={styles.noOrdersText}>Sorry, there was an error loading your orders.</p>
        </div>
      ) : orders && orders.length > 0 ? (
        <>
          <OrderList orders={orders} />
          
          <div className={styles.paginationContainer}>
            <button 
              className={styles.paginationButton}
              onClick={handlePrevPage}
              disabled={currentPage <= 1}
            >
              Previous
            </button>
            
            <span className={styles.paginationInfo}>
              Page {currentPage} of {totalPages || 1}
            </span>
            
            <button 
              className={styles.paginationButton}
              onClick={handleNextPage}
              disabled={currentPage >= totalPages}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <div className={styles.noOrders}>
          <p className={styles.noOrdersText}>You haven&apos;t placed any orders yet.</p>
          <p>When you do, they&apos;ll appear here for you to track.</p>
        </div>
      )}
    </PageLayout>
  );
}