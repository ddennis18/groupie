import bcrypt from "bcrypt";
import config from "../config/env.ts";
import type { SignUpData } from "../types/user-types.ts";
import User from "../models/User.ts";
import mongoose, { type MongooseError } from "mongoose";

export async function generateHashedPassword(
  password: string
): Promise<string> {
  try {
    const hashedPassword = await bcrypt.hash(password, config.HASH_SALT);
    return hashedPassword;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to hash password");
  }
}

export async function findUserByEmail(email: string) {
  try {
    const user = await User.findOne({ email });
    return user;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to findByEmail");
  }
}

export async function findUserByUsername(username: string) {
  try {
    console.log(username)
    const user = await User.findOne({ username });
    return user;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to find by username");
  }
}

export async function createUser(data: SignUpData) {
  try {
    const newUser = new User(data);
    await newUser.save();
    return newUser;
  } catch (error) {
    console.error(error);
    throw new Error(`Failed to Create New User`);
  }
}
