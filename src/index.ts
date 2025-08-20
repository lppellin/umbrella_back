import "dotenv/config";
import "reflect-metadata";

import express from "express";

import { AppDataSource } from "./data-source";
import cors from "cors";

import authRouter from "./routes/auth.routes";
import logger from "./config/winston";

import { handleError } from './middlewares/handleError';
import productRouter from './routes/product.routes';
import userRouter from './routes/user.routes';
import movementRouter from './routes/movement.routes';
import branchRouter from "./routes/branch.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/login", authRouter);
app.use("/user", userRouter);
app.use("/products", productRouter);
app.use("/movements", movementRouter);
app.use("/branches", branchRouter);

app.use(handleError);

AppDataSource.initialize()
  .then(() => {
    app.listen(process.env.PORT, () => {
      logger.info(`Servidor rodando na porta ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    logger.error("Erro na conexão com o banco de dados:", error);
    process.exit(1);
  });
