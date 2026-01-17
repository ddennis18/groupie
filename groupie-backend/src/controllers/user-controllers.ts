import { type NextFunction, type Request, type Response } from "express";
import bcrypt from "bcrypt";
import {
  createUser,
  findUserByEmail,
  findUserByUsername,
  generateHashedPassword,
} from "../services/user-services.ts";
import type { SignUpData } from "../types/user-types.ts";

export async function signUpController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data: SignUpData = req.body;
    console.log(data)

    const userExists: boolean =
      await findUserByUsername(data.username) !== null ||
      await findUserByEmail(data.email) !== null;

    if (userExists) {
      return res
        .status(401)
        .send({ message: "username and/or email already taken" });
    }

    const hashedPassword: string = await generateHashedPassword(data.password);
    data.password = hashedPassword;

    const newUser = await createUser(data);

    return res
      .status(201)
      .send({ message: "user created successfully", user: newUser });
  } catch (error) {
    console.error(error);
    next(error);
  }
}
