import mongoose from "mongoose";
import { MONGODB_URI } from "./config";

export const connectToDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected.");
  } catch (error) {
    console.log(error);
  }
}