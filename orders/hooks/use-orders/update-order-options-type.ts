/**
 * Options for updating an existing order
 */
export type UpdateOrderOptionsType = {
  /**
   * Unique identifier of the order to update
   */
  id: string;
  
  /**
   * New status to set for the order
   */
  status?: string;
};