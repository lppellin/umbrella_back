import { Router } from "express";

import ProductController from "../controllers/ProductController";
import verifyToken from "../middlewares/auth";
import { isBranch } from "../middlewares/isBranch";


const productRouter = Router();
const productController = new ProductController();

productRouter.get("/", verifyToken, isBranch, productController.getAll)
productRouter.post("/", verifyToken, isBranch, productController.create)
productRouter.get("/me", verifyToken, productController.getByBranch);

export default productRouter;
