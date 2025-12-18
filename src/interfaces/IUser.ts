import mongoose, { Document } from "mongoose";

export default interface IUser extends Document {
  name: string;
  surname: string;
  email: string;
  password: string;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
}
