import User from "../models/UserModel";
import IUser from "../interfaces/IUser";

export class UserRepository {
  public async getUsers(): Promise<IUser[]> {
    const users = await User.find();
    return users;
  }

  public async getUser(id: string): Promise<IUser | null> {
    const user = await User.findById(id);
    return user;
  }

  public async createUser(user: Partial<IUser>): Promise<IUser> {
    const newUser = new User(user);
    await newUser.save();
    return newUser;
  }

  public async updateUser(
    id: string,
    user: Partial<IUser>
  ): Promise<IUser | null> {
    const updatedUser = await User.findByIdAndUpdate(id, user, { new: true });
    return updatedUser;
  }

  public async deleteUser(id: string): Promise<IUser | null> {
    const deletedUser = await User.findByIdAndDelete(id);
    return deletedUser;
  }

  public async findByEmail(email: string): Promise<IUser | null> {
    const user = await User.findOne({ email });
    return user;
  }
}
