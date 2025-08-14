/* eslint-disable max-classes-per-file */
import { prop, index } from '@typegoose/typegoose';

export class ProductVariant {
  @prop({ required: true, type: String })
  public name: string;

  @prop({ required: true, type: String })
  public sku: string;

  @prop({ required: true, type: Number })
  public price: number;

  @prop({ type: () => [String] })
  public imageUrls?: string[];
}

@index({ name: 'text', description: 'text' })
export class ProductModel {
  @prop({ unique: true, required: true, type: String })
  public id: string;

  @prop({ required: true, type: String })
  public name: string;

  @prop({ type: String })
  public description?: string;

  @prop({ required: true, type: Number })
  public price: number;

  @prop({ type: String })
  public categoryId?: string;

  @prop({ type: () => [String] })
  public imageUrls?: string[];

  @prop({ type: () => [String] })
  public videoUrls?: string[];

  @prop({ type: () => [ProductVariant] })
  public variants?: ProductVariant[];
}

export const productModelMock = [
  {
    id: '1',
    name: 'Black Shoes',
    description: 'Cool black shoes',
    price: 79.99,
    imageUrls: ["https://images.unsplash.com/photo-1584293485045-3b38c835789c?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3"],
    videoUrls: [],
    variants: [],
  },
  {
    id: '2',
    name: 'White Shoes',
    description: 'Clean white shoes',
    price: 89.99,
    imageUrls: ["https://images.unsplash.com/photo-1579041925269-c0e75d501785?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3"],
    videoUrls: [],
    variants: [],
  },
  {
    id: '3',
    name: 'Blue Shoes',
    description: 'Amazing blue shoes',
    price: 99.99,
    imageUrls: ["https://images.unsplash.com/photo-1530136109162-e521efb90a27?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwzfHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3"],
    videoUrls: [],
    variants: [],
  },
  {
    id: '4',
    name: 'Red Shoes',
    description: 'New red shoes',
    price: 109.99,
    imageUrls: ["https://images.unsplash.com/photo-1530279281203-4c60af01ee58?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw0fHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3"],
    videoUrls: [],
    variants: [],
  },
  {
    id: '5',
    name: 'Vine Shoes',
    description: 'Excellent vine shoes',
    price: 119.99,
    imageUrls: ["https://images.unsplash.com/photo-1585314614250-d213876625e1?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw1fHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3"],
    videoUrls: [],
    variants: [],
  },
];