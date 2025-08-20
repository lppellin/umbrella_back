import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";
import AppError from "../utils/AppError";

export interface BranchRequest extends Request {
  userId: string;
  branchId: number;
}

export async function isBranch(req: Request, res: Response, next: NextFunction) {
  const userId = (req as BranchRequest).userId;

  if (!userId) {
    return next(new AppError("userId não fornecido.", 400));
  }

  const userRepository = AppDataSource.getRepository(User);
  const user = await userRepository.findOne({
    where: { id: Number(userId) }, 
    relations: ["branch"]
  });

  if (!user) {
    return next(new AppError("Usuário não encontrado.", 404));
  }

  if (!user || user.profile !== "BRANCH") {
    return next(new AppError("Acesso negado. Apenas filiais podem executar essa ação.", 403));
  }

  if (!user.branch) {
    return next(new AppError("Filial não encontrada para este usuário.", 400));
  }

  (req as BranchRequest).branchId = user.branch.id;

  return next();
}
