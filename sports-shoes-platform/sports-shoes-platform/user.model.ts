import { prop, index } from '@typegoose/typegoose';
import bcrypt from 'bcryptjs';

@index({ username: 'text', email: 'text' })
export class UserModel {
  @prop({ required: true, unique: true, type: String })
  public id!: string;

  @prop({ required: true, unique: true, type: String })
  public username!: string;

  @prop({ required: true, unique: true, type: String })
  public email!: string;

  @prop({ required: true, type: String })
  public _password!: string;

  @prop({ type: String })
  public avatar?: string;

  @prop({ required: true, type: [String], default: [] })
  public roles!: string[];

  @prop({ type: Date, default: Date.now })
  public createdAt?: Date;

  @prop({ type: Date, default: Date.now })
  public updatedAt?: Date;
  
  // Hash password before saving
  set password(rawPassword: string) {
    this._password = bcrypt.hashSync(rawPassword, 10);
  }

  get password() {
    return this._password;
  }

  // Compare password
  public async verifyPassword(rawPassword: string): Promise<boolean> {
    return bcrypt.compare(rawPassword, this._password);
  }
}

export const userModelMock = [
  {
    id: '1',
    username: 'admin',
    roles: ['admin'],
    email: 'admin@example.com',
    _password: '12345',
  },
  {
    id: '2',
    username: 'john-doe',
    roles: [],
    email: 'john@example.com',
    _password: '12345',
  }
];