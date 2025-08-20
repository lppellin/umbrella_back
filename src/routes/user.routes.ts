import { Router } from "express";
import UserController from "../controllers/UserController";
import hasProfile from "../middlewares/hasProfile";
import { UserProfile } from "../entities/User";
import hasProfileOrIsSameUser from "../middlewares/hasProfileOrIsSameUser";

const userRouter = Router();

const userController = new UserController();

userRouter.get("/", hasProfile(UserProfile.ADMIN), userController.listUsers);
userRouter.post("/", hasProfile(UserProfile.ADMIN), userController.create);
userRouter.get("/:id", hasProfileOrIsSameUser(UserProfile.ADMIN), userController.getById);
userRouter.patch("/:id/status", hasProfile(UserProfile.ADMIN), userController.patchById);

export default userRouter;