/* eslint-disable max-classes-per-file */
import { prop, modelOptions, index } from '@typegoose/typegoose';
import { v4 as uuidv4 } from 'uuid';

@modelOptions({ schemaOptions: { _id: false } })
class CartItemModel {
  @prop({ type: String, default: () => uuidv4() })
  public id: string;

  @prop({ type: String, required: true })
  public productId: string;

  @prop({ type: Number, required: true })
  public quantity: number;

  @prop({ type: Number, required: true })
  public price: number;
}

@index({ userId: 1 })
@modelOptions({
  schemaOptions: {
    timestamps: true,
  },
})
class CartModel {
  @prop({ type: String, required: true, unique: true })
  public userId: string;

  @prop({ type: () => [CartItemModel], default: [] })
  public items: CartItemModel[];
}

export { CartModel, CartItemModel };