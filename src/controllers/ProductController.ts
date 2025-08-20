
import { NextFunction, Request, Response } from "express"
import { AppDataSource } from "../data-source"
import { Product } from "../entities/Product"
import AppError from "../utils/AppError"
import { Branch } from "../entities/Branch";

class ProductController {
  private productRepository;

  constructor() {
    this.productRepository = AppDataSource.getRepository(Product);
  }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, amount, description, url_cover, value, brand } = req.body

            if (!name) {
                throw new AppError("É obrigatório informar o nome", 400)
            }

            if (!amount) {
                throw new AppError("É obrigatório informar a quantidade", 400)
            }

            if (!description) {
                throw new AppError("É obrigatório inserir uma descrição", 400)
            }

            if (!url_cover) {
                throw new AppError("É obrigatório inserir a URL da imagem", 400)
            }

            if (!brand) {
                throw new AppError("É obrigatório informar a marca", 400)
            }

            if (!value) {
                throw new AppError("É obrigatório informar o preço", 400)
            }

            const branchId = (req as any).branchId
            if (!branchId) {
                throw new AppError("Não foi possível identificar a filial do usuário", 400)
            }

            const product = this.productRepository.create({ name, amount: +amount, description, url_cover: url_cover, brand, value, branch: { id: branchId } })

            await this.productRepository.save(product)

            res.status(201).json({
                id: product.id,
                name: product.name,
                amount: product.amount,
                description: product.description,
                url_cover: product.url_cover,
                brand: product.brand,
                value: product.value,
                branchId: product.branch_id
            })

        } catch (error) {
            next(error)
        }
    }

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const products = await this.productRepository.find({
                relations: {
                    branch: {
                        user:  true  
                    }
                },
                select: {
                    branch: {
                        id: true,
                        user: {
                            name: true
                        }
                    }
                }
            })

      res.status(200).json(products);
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
      const products = await AppDataSource.getRepository(Product).find({
        where: { branch_id: branch.id },
      });
      res.status(200).json(products);
    } catch (error) {
      next(error);
    }
  };
}

export default ProductController;
