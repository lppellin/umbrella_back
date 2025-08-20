import { AppDataSource } from "./../data-source";
import { Repository } from "typeorm";
import { User } from "../entities/User";
import { NextFunction, Request, Response } from "express";

import bcrypt from "bcrypt";
import tokenGenerator from "../utils/tokenGenerator";
import AppError from "../utils/AppError";

export class AuthController {
  private authRepository: Repository<User>;

  constructor() {
    this.authRepository = AppDataSource.getRepository(User);
  }

  public login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, password } = req.body;

            if (!email) {
                throw new AppError("O campo email é obrigatório", 400);
            } else if (!password) {
                throw new AppError("O campo senha é obrigatório", 400);
            }

            const user = await this.authRepository.findOneBy({ email });

            if (!user) {
                throw new AppError("Email e/ou senha inválidos!!!", 401);
            }

            const isValidPassword = await bcrypt.compare(
                password,
                user?.password_hash
            );

            if (!isValidPassword) {
                throw new AppError("Email e/ou senha inválido(s)!!!", 401);
            }

            const token = tokenGenerator(user);
            
            res.status(200).json({ id: user.id, name: user.name, profile: user.profile, token: token });

        } catch (error) {
            next(error);
        }
  };
}
