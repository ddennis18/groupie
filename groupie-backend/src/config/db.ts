import mongoose from "mongoose";
import config from "./env.ts";

export default async function connectDB() {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("Connected to Mongo DB server successfully")
  } catch (error) {
    console.log("Failed to Connect to mongodb")
    process.exit(1)
  }
}
