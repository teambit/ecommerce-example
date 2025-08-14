import MongoStore from 'connect-mongo';
import session from 'express-session';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import { getModelForClass } from '@typegoose/typegoose';
import {
  SymphonyPlatformAspect,
  type SymphonyPlatformNode,
} from '@bitdev/symphony.symphony-platform';
import { User } from '@shop-online/sports-shoes-platform.entities.user';
import { sportsShoesPlatformGqlSchema } from './sports-shoes-platform.graphql.js';
import type { SportsShoesPlatformConfig } from './sports-shoes-platform-config.js';
import { CreateUserOptions, GetUserOptions, ListUsersOptions, LoginUserOptions, PlatformManifest, UpdateUserOptions } from './user-options.js';
import { UserRepository } from './user-repository.js';
import { UserModel } from './user.model.js';

export class SportsShoesPlatformNode {
  constructor(
    private sportsShoesPlatformConfig: SportsShoesPlatformConfig,
    private userRepository: UserRepository,
    private symphonyPlatform: SymphonyPlatformNode,
  ) {}

  /**
   * Creates a new user.
   */
  async createUser(options: CreateUserOptions): Promise<User> {
    const userModel = await this.userRepository.createUser(options);
    return this.mapUser(userModel);
  }

  /**
   * Logs in an existing user.
   */
  async loginUser(options: LoginUserOptions): Promise<User | null> {
    const userModel = await this.userRepository.login(options.email || options.username, options.password);
    if (!userModel) return null;
    return this.mapUser(userModel);
  }

  /**
   * Logs out a user.
   */
  logoutUser(user: User): boolean {
    // Invalidate session
    return true;
  }

  /**
   * Updates an existing user.
   */
  async updateUser(options: UpdateUserOptions, user: any): Promise<User> {
    const updatedUser = await this.userRepository.update(user.id, options);
    if (!updatedUser) {
      throw new Error('User not found');
    }
    return this.mapUser(updatedUser);
  }

  /**
   * Gets a user by ID, email, or username.
   */
  async getUser(options: GetUserOptions, currentUser?: any): Promise<User | null> {
    let userModel;
    if (options.id) {
      userModel = await this.userRepository.findById(options.id);
    } else if (options.email) {
      userModel = await this.userRepository.findByEmail(options.email);
    } else if (options.username) {
      userModel = await this.userRepository.findByName(options.username);
    }

    if (!userModel) return null;
    return this.mapUser(userModel);
  }

  /**
   * Lists users with pagination and search.
   */
  async listUsers(options: ListUsersOptions = {}, currentUser?: any): Promise<User[]> {
    const users = await this.userRepository.list(options.offset, options.limit, options.search);
    return users.map(user => this.mapUser(user));
  }

  /**
   * Gets the platform manifest.
   */
  getPlatformManifest(): PlatformManifest {
    return {
      name: 'Sports Shoes Platform',
      version: '1.0.0',
      description: 'A platform for buying and selling sports shoes.'
    };
  }

  /**
   * Maps a UserModel to a User entity.
   */
  private mapUser(userModel: any): User {
    return User.from({
      id: userModel.id,
      username: userModel.username,
      email: userModel.email,
      createdAt: userModel.createdAt,
      updatedAt: userModel.updatedAt,
    });
  }

  static dependencies = [SymphonyPlatformAspect];

  static defaultConfig: SportsShoesPlatformConfig = {
    mongoUrl: process.env.MONGO_URL, //process.env.MONGO_URL,
    sessionSecretKey: 'secret-session',
  };

  static async provider(
    [symphonyPlatform]: [SymphonyPlatformNode],
    config: SportsShoesPlatformConfig,
  ) {
    if (config.mongoUrl) await mongoose.connect(config.mongoUrl);
    const userModel = getModelForClass(UserModel);
    const userRepository = new UserRepository(userModel);
    const sportsShoesPlatform = new SportsShoesPlatformNode(config, userRepository, symphonyPlatform);

    const gqlSchema = sportsShoesPlatformGqlSchema(sportsShoesPlatform);

    symphonyPlatform.registerBackendServer([
      {
        gql: gqlSchema,
      }
    ]);

    /**
     * implement a middleware to authenticate users
     * and attach the user to the request.
     */
    symphonyPlatform.registerMiddlewares([
      bodyParser.urlencoded({ extended: true }),
      session({
        store: config.mongoUrl
          ? MongoStore.create({
              mongoUrl: config.mongoUrl,
            })
          : undefined,
        secret: config.sessionSecretKey,
        resave: false,
        saveUninitialized: true,
        cookie: { secure: 'auto', sameSite: true }, // Set true if using HTTPS
      }),
    ]);

    symphonyPlatform.registerOnStart(async () => {
      const existingDocs = await userModel.find().limit(1);
      const hasDocs = Boolean(existingDocs.length);
      if (hasDocs) return undefined;
      // await userModel.insertMany(userModelMock); // userModelMock is not defined
      return undefined;
    });

    return sportsShoesPlatform;
  }
}

export default SportsShoesPlatformNode;