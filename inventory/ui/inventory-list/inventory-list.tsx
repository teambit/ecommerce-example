import { useState } from 'react';
import classNames from 'classnames';
import { InventoryItem } from '@shop-online/inventory.entities.inventory-item';
import styles from './inventory-list.module.scss';

/**
 * Props for the InventoryList component
 */
export type InventoryListProps = {
  /**
   * Array of inventory items to display
   */
  items: InventoryItem[];
  /**
   * Callback function when quantity is updated
   */
  onUpdateQuantity?: (itemId: string, newQuantity: number) => void;
  /**
   * Callback function when reorder is needed
   */
  onReorder?: (itemId: string) => void;
  /**
   * Custom class name for the component
   */
  className?: string;
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
};

/**
 * A component that displays a list of inventory items with actions to update quantities
 */
export function InventoryList({
  items = [],
  onUpdateQuantity,
  onReorder,
  className,
  style
}: InventoryListProps) {
  const [editItemId, setEditItemId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);

  const handleEdit = (item: InventoryItem) => {
    setEditItemId(item.id);
    setEditValue(item.stockLevel);
  };

  const handleSave = (itemId: string) => {
    if (onUpdateQuantity && editValue >= 0) {
      onUpdateQuantity(itemId, editValue);
    }
    setEditItemId(null);
  };

  const handleCancel = () => {
    setEditItemId(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 0) {
      setEditValue(value);
    }
  };

  const handleReorder = (itemId: string) => {
    if (onReorder) {
      onReorder(itemId);
    }
  };

  return (
    <div className={classNames(styles.container, className)} style={style}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.header}>Product Name</th>
            <th className={styles.header}>Stock Level</th>
            <th className={styles.header}>Location</th>
            <th className={styles.header}>Reorder Level</th>
            <th className={styles.header}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={5} className={styles.emptyState}>
                No inventory items found
              </td>
            </tr>
          ) : (
            items.map(item => (
              <tr key={item.id} className={classNames(styles.row, { [styles.lowStock]: item.needsReorder })}>
                <td className={styles.cell}>{item.name}</td>
                <td className={styles.cell}>
                  {editItemId === item.id ? (
                    <input
                      type="number"
                      min="0"
                      value={editValue}
                      onChange={handleChange}
                      className={styles.quantityInput}
                      autoFocus
                    />
                  ) : (
                    <span className={classNames({ [styles.lowStockText]: item.needsReorder })}>
                      {item.stockLevel}
                    </span>
                  )}
                </td>
                <td className={styles.cell}>{item.location}</td>
                <td className={styles.cell}>{item.reorderLevel}</td>
                <td className={styles.actions}>
                  {editItemId === item.id ? (
                    <>
                      <button
                        className={classNames(styles.button, styles.saveButton)}
                        onClick={() => handleSave(item.id)}
                      >
                        Save
                      </button>
                      <button
                        className={classNames(styles.button, styles.cancelButton)}
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className={classNames(styles.button, styles.editButton)}
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      {item.needsReorder && (
                        <button
                          className={classNames(styles.button, styles.reorderButton)}
                          onClick={() => handleReorder(item.id)}
                        >
                          Reorder
                        </button>
                      )}
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}