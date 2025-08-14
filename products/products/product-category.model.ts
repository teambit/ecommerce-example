import { prop, index } from '@typegoose/typegoose';

@index({ name: 'text', description: 'text' })
export class ProductCategoryModel {
  @prop({ unique: true, required: true, type: String })
  public id: string;

  @prop({ required: true, type: String })
  public name: string;

  @prop({ type: String })
  public description?: string;

  @prop({ type: String })
  public imageUrl?: string;
}

export const productCategoryModelMock = [
  {
    id: '1',
    name: 'Shoes',
    description: 'All kinds of shoes',
    imageUrl: "https://images.unsplash.com/photo-1590822162154-e781f7ca72c0?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw5fHxzcG9ydHMlMjBzaG9lcyUyMHByb2R1Y3QlMjBjYXRhbG9nfGVufDF8MHx8b3JhbmdlfDE3NDQxNjA2MjV8MA&ixlib=rb-4.0.3",
  },
  {
    id: '2',
    name: 'Shirts',
    description: 'All kinds of shirts',
    imageUrl: "https://images.unsplash.com/photo-1590822185813-9f18a6910a42?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxMHx8c3BvcnRzJTIwc2hvZXMlMjBwcm9kdWN0JTIwY2F0YWxvZ3xlbnwxfDB8fG9yYW5nZXwxNzQ0MTYwNjI1fDA&ixlib=rb-4.0.3",
  },
];