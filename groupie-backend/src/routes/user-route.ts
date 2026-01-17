import { Router } from "express";
import { signUpController } from "../controllers/user-controllers.ts";

const userRouter = Router();

//auth routes
userRouter.post("/signup", signUpController);
userRouter.post("/login", (req, res) => {
  return res.status(200).send();
});
userRouter.post("/logout", (req, res) => {
  return res.status(200).send();
});

//search with query parameters such as username and in what groups
userRouter.get("/search", (req, res) => {
  return res.status(200).send();
});

export default userRouter;
