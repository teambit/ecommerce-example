/**
 * Represents a physical address
 */
export type AddressType = {
  /**
   * Street address including apartment/unit number
   */
  street: string;
  
  /**
   * City name
   */
  city: string;
  
  /**
   * State or province name
   */
  state: string;
  
  /**
   * Postal or ZIP code
   */
  zip: string;
  
  /**
   * Country name
   */
  country: string;
}