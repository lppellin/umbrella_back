import { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError";

export function isDriver(req: Request, res: Response, next: NextFunction) {
  if (!req.userProfile || req.userProfile !== "DRIVER") {
    throw new AppError("Acesso permitido apenas para motoristas", 403);
  }

  return next();
}