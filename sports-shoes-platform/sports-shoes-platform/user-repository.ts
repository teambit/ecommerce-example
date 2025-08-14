import bcrypt from 'bcryptjs';
import { ReturnModelType } from '@typegoose/typegoose';
import crypto from 'crypto';
import { UserModel } from './user.model.js';

export type CreateUserProps = {
  username: string;
  email: string;
  password: string;
};

export class UserRepository {
  constructor(private userModel: ReturnModelType<typeof UserModel>) {}

  /**
   * create a new user.
   */
  async createUser(options: CreateUserProps): Promise<any> {
    const id = crypto.randomUUID();
    const passwordHash = await bcrypt.hash(options.password, 10);
    const user = await this.userModel.create({
      id,
      username: options.username,
      email: options.email,
      _password: passwordHash,
    });

    return user.toObject();
  }

  /**
   * login
   */
  async login(username: string, password: string): Promise<any|undefined> {
    if (!username || !password) return undefined;
    const user = await this.userModel.findOne({ username });
    const ok = await user?.verifyPassword(password);
    if (!ok) return undefined;
    return user?.toObject();
  }

  /**
   * get a user by name.
   */
  async findByName(username: string): Promise<any> {
    const user = await this.userModel.findOne({ username });
    return user?.toObject();
  }

  /**
   * get a user by email.
   */
  async findByEmail(email: string): Promise<any> {
    const user = await this.userModel.findOne({ email });
    return user?.toObject();
  }

  /**
   * get a user by email.
   */
  async findById(id: string): Promise<any> {
    const user = await this.userModel.findOne({ id });
    return user?.toObject();
  }

    /**
   * list users.
   */
  async list(offset: number = 0, limit: number = 10, search?: string): Promise<UserModel[]> {
    const query = search ? { $text: { $search: search } } : {};
    const users = await this.userModel.find(query).skip(offset).limit(limit);
    return users;
  }

  /**
   * update user
   */
  async update(id: string, options: Partial<CreateUserProps>): Promise<any | null> {
    const user = await this.userModel.findOneAndUpdate({ id }, options, { new: true });
    return user ? user.toObject() : null;
  }
}