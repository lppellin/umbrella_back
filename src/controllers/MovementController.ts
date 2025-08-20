import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Movement, movementStatus } from "../entities/Movement";
import { Product } from "../entities/Product";
import { Branch } from "../entities/Branch";
import AppError from "../utils/AppError";


class MovementController {
  private movementRepository;
  private productRepository;

  constructor() {
    this.movementRepository = AppDataSource.getRepository(Movement);
    this.productRepository = AppDataSource.getRepository(Product);
  }

  getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const movements = await this.movementRepository.find({
        relations: ["product", "branch.user"],
        order: { id: "ASC" },
      });

      res.status(200).json(movements);
    } catch (error) {
      next(error);
    }
  };

  getByBranch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.userId;

      const branch = await AppDataSource.getRepository(Branch).findOne({
        where: { user_id: Number(userId) },
      });

      if (!branch) {
        res.status(403).json({ message: "Usuário não é uma filial." });
        return;
      }

      const movements = await this.movementRepository.find({
        where: { destination_branch_id: branch.id },
        relations: ["product", "product.branch", "product.branch.user", "branch", "branch.user"],
        order: { id: "ASC" },
      });

      res.status(200).json(movements);
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { destination_branch_id, product_id, quantity } = req.body;

      if (!destination_branch_id || !product_id || !quantity) {
        throw new AppError("Todos os campos são obrigatórios.", 400);
      }

      if (quantity <= 0) {
        throw new AppError("A quantidade deve ser maior que zero.", 400);
      }

      const branchOrigin = await AppDataSource.getRepository(Branch).findOne({
        where: { user_id: Number(req.userId) },
      });

      if (!branchOrigin) {
        throw new AppError("Filial de origem não encontrada.", 404);
      }

      const product = await this.productRepository.findOne({
        where: { id: product_id, branch_id: branchOrigin.id },
      });

      if (!product) {
        throw new AppError("Produto não encontrado na filial de origem.", 404);
      }

      if (product.branch_id === destination_branch_id) {
        throw new AppError("A filial de origem não pode ser a mesma que a filial de destino.", 400);
      }

      if (product.amount < quantity) {
        throw new AppError("Estoque insuficiente para essa movimentação.", 400);
      }

      product.amount -= quantity;
      await this.productRepository.save(product);

      const movement = this.movementRepository.create({
        destination_branch_id,
        product_id,
        quantity,
      });

      await this.movementRepository.save(movement);

      res.status(201).json(movement);
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const movement = await this.movementRepository.findOne({
        where: { id: Number(id) },
      });

      if (!movement) {
        throw new AppError("Movimentação não encontrada.", 404);
      }

      if (movement.status !== "PENDING") {
        throw new AppError("Apenas movimentações com status PENDING podem ser excluídas.", 400);
      }

      const branch = await AppDataSource.getRepository(Branch).findOne({
        where: { user_id: Number(userId) },
      });

      if (
        !branch ||
        (movement.branch && branch.id !== movement.branch.id && branch.id !== movement.destination_branch_id)
      ) {
        throw new AppError("Você não tem permissão para excluir esta movimentação.", 403);
      }

      await this.movementRepository.remove(movement);

      res.status(200).json({ message: "Movimentação excluída com sucesso." });
    } catch (error) {
      next(error);
    }
  }; 
// ...após o método delete...

  start = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const movement = await this.movementRepository.findOneBy({ id: Number(req.params.id) });
      if (!movement) throw new AppError("Movimentação não encontrada.", 404);
      if (movement.driver_id) throw new AppError("Já possui motorista", 409);
      movement.driver_id = Number(req.userId);
      movement.status = 'IN_PROGRESS';
      await this.movementRepository.save(movement);
      res.status(200).json(movement);
    } catch (error) {
      next(error);
    }
  };

  end = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const movement = await this.movementRepository.findOne({
        where: { id: Number(req.params.id) },
        relations: ["product"],
      });
      if (!movement) throw new AppError("Movimentação não encontrada.", 404);
      if (movement.driver_id !== Number(req.userId)) throw new AppError("Não autorizado", 403);
      movement.status = 'FINISHED';
      await this.movementRepository.save(movement);

      // Cria novo produto na filial destino
      await this.productRepository.save({
        name: movement.product.name,
        amount: movement.quantity,
        branch_id: movement.destination_branch_id,
      });

      res.status(200).json(movement);
    } catch (error) {
      next(error);
    }
  };
  
  start = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const movement = await this.movementRepository.findOneBy({ id: Number(req.params.id) });
      if (!movement) throw new AppError("Movimentação não encontrada.", 404);
      if (movement.driver_id) throw new AppError("Já possui motorista", 409);
      movement.driver_id = Number(req.userId);
      movement.status = "IN_PROGRESS" as movementStatus;
      await this.movementRepository.save(movement);
      res.status(200).json(movement);
    } catch (error) {
      next(error);
    }
  };

  end = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const movement = await this.movementRepository.findOne({
        where: { id: Number(req.params.id) },
        relations: ["product"],
      });
      if (!movement) throw new AppError("Movimentação não encontrada.", 404);
      if (movement.driver_id !== Number(req.userId)) throw new AppError("Não autorizado", 403);
      movement.status = movementStatus.FINISHED;
      await this.movementRepository.save(movement);

      await this.productRepository.save({
        name: movement.product.name,
        amount: movement.quantity,
        branch_id: movement.destination_branch_id,
      });

      res.status(200).json(movement);
    } catch (error) {
      next(error);
    }
  };
}

export default MovementController;
