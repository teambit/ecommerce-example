import { prop, index } from '@typegoose/typegoose';

@index({ productName: 'text' })
export class ProductModel {
  @prop({ unique: true, required: true, type: String })
  public id: string;

  @prop({ required: true, type: String })
  public productName: string;
}

export const productModelMock = [
  {
    id: '1',
    productName: 'Black Shoes'
  },
  {
    id: '2',
    productName: 'White Shoes'
  },
  {
    id: '3',
    productName: 'Blue Shoes'
  },
  {
    id: '4',
    productName: 'Red Shoes'
  },
  {
    id: '5',
    productName: 'Vine Shoes'
  },
];