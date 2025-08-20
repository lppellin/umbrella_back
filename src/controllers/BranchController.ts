import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../data-source";
import { Branch } from "../entities/Branch";

class BranchController {
  private branchRepository;

  constructor() {
    this.branchRepository = AppDataSource.getRepository(Branch);
  }

  getBranches = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const branches = await this.branchRepository.find({
        relations: ["user"],
        order: { id: "ASC" },
      });

      res.status(200).json(branches);
    } catch (error) {
      next(error);
    }
  };

  getLoggedBranch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.userId;
      const branch = await this.branchRepository.findOne({
        where: { user_id: Number(userId) },
        relations: ["user"],
      });
      if (!branch) {
        res.status(404).json({ message: "Filial não encontrada." });
        return;
      }
      res.status(200).json(branch);
    } catch (error) {
      next(error);
    }
  };
}

export default BranchController;
