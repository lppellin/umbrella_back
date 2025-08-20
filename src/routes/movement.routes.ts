import { Router } from "express";
import MovementController from "../controllers/MovementController";
import { isBranch } from "../middlewares/isBranch";
import { isDriver } from "../middlewares/isDriver";
import verifyToken from "../middlewares/auth";
import isDriverOrBranch from "../middlewares/isDriverOrBranch";
import { UserProfile } from "../entities/User";

declare global {
  namespace Express {
    interface Request {
      userId: string;
      userProfile: string;
    }
  }
}

const movementRouter = Router();
const movementController = new MovementController();

movementRouter.get("/", isDriverOrBranch([UserProfile.DRIVER, UserProfile.BRANCH]), movementController.getAll);
movementRouter.get("/branches/me", verifyToken, isBranch, movementController.getByBranch);
movementRouter.post("/", verifyToken, isBranch, movementController.create);
movementRouter.delete("/:id", verifyToken, isBranch, movementController.delete);
movementRouter.patch("/:id/start", isDriver, movementController.start);
movementRouter.patch("/:id/end", isDriver, movementController.end);

export default movementRouter;
