export type FeatureType = {
  /**
   * Title of the feature
   */
  title: string;
  
  /**
   * Description of the feature
   */
  description: string;
  
  /**
   * URL of the feature image
   */
  image: string;
  
  /**
   * Alt text for the feature image
   */
  alt?: string;
  
  /**
   * Optional link to more information about the feature
   */
  link?: string;
};