import { Router } from "express";
import { isBranch } from "../middlewares/isBranch";
import verifyToken from "../middlewares/auth";
import BranchController from "../controllers/BranchController";

const branchRouter = Router();

const branchController = new BranchController();

branchRouter.get("/", branchController.getBranches);
branchRouter.get("/me", verifyToken, isBranch, branchController.getLoggedBranch);

export default branchRouter;
