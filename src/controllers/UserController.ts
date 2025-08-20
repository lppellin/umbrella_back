import { Request, Response } from "express";
import { User, UserProfile } from "../entities/User";
import StringUtils from "../utils/StringUtils";
import { AppDataSource } from "../data-source";
import bcrypt from "bcrypt";
import { Driver } from "../entities/Driver";
import { Branch } from "../entities/Branch";

class UserController {
  private userRepository = AppDataSource.getRepository(User);
  private driversRepository = AppDataSource.getRepository(Driver);
  private branchesRepository = AppDataSource.getRepository(Branch);

  listUsers = async (req: Request, res: Response) => {
    try {
      const { profile } = req.query;

      if (profile && !StringUtils.isValidProfile(profile as string)) {
        res.status(400).json({ message: "Perfil inválido." });
        return;
      }

      const users = await this.userRepository.find({
        where: profile ? { profile: profile as UserProfile } : {},
        select: ["id", "name", "status", "profile"],
      });

      res.status(200).json(users);
      return;
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
      res.status(500).json({ message: "Erro interno do servidor" });
      return;
    }
  }

  create = async (req: Request, res: Response) => {
    try {
      let { name, profile, email, password, url_cover, document, cep, rua, bairro, numero, complemento, estado, cidade } = req.body;

      const erros = []
      if (!name) {
        erros.push("Nome inválido.")
      }
      if (!StringUtils.isValidProfile(profile)) {
        erros.push("Perfil inválido.")
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !emailRegex.test(email)) {
        erros.push("Email inválido.")
      }

      if (!password || password.length < 6 || password.length > 20) {
        erros.push("A senha não pode estar vazia e deve conter entre 6 e 20 caracteres.")
      }

      if (!document) {
        erros.push("Documento inválido.")
      } else if (UserProfile.DRIVER === profile) {
        if (!StringUtils.isValidCpf(document)) {
          erros.push("O documento deve ser um CPF válido.")
        }
      } else if (UserProfile.BRANCH === profile) {
        if (!StringUtils.isValidCnpj(document)) {
          erros.push("O documento deve ser um CNPJ válido.")
        }
      }

      if (!url_cover) {
        erros.push("Imagem inválida.")
      }

      if (!cep) {
        erros.push("CEP inválido.")
      }

      if (!rua) {
        erros.push("Rua inválida.")
      }

      if (!bairro) {
        erros.push("Bairro inválido.")
      }

      if (!numero) {
        erros.push("Número inválido.")
      }

      if (!estado) {
        erros.push("Estado inválido.")
      }

      if (!cidade) {
        erros.push("Cidade inválida.")
      }

      if (erros.length > 0) {
        res.status(400).json({ message: erros.join(" ") });
        return;
      }

      const existingUser = await this.userRepository.findOne({ where: { email } });
      if (existingUser) {
        res.status(409).json({ message: "Email já cadastrado." });
      }

      const salt = await bcrypt.genSalt(10);
      let passwordHash = await bcrypt.hash(password, salt);

      const user = this.userRepository.create({ name, url_cover, email, password_hash: passwordHash, profile });
      await this.userRepository.save(user);

      if (UserProfile.DRIVER === profile) {
        const driver = this.driversRepository.create({
          document,
          zip_code: cep,
          street: rua,
          neighborhood: bairro,
          number: numero,
          state: estado,
          city: cidade,
          complement: complemento,
          user
        });
        await this.driversRepository.save(driver);
      }

      if (UserProfile.BRANCH === profile) {
        const branches = this.branchesRepository.create({
          document,
          zip_code: cep,
          street: rua,
          neighborhood: bairro,
          number: numero,
          state: estado,
          city: cidade,
          complement: complemento,
          user
        });
        await this.branchesRepository.save(branches);
      }

      res.status(201).json({ name, profile })
    } catch (error) {
      console.error("Erro ao criar usuário:", error);
      res.status(500).json({ message: "Erro interno do servidor" });
      return;
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const user = await this.userRepository.findOne({
        where: {
          id: Number(req.params.id),
        },
      });

      if (!user) {
        res.status(200).json({});
        return;
      }

      let fullAddress = {
        zip_code: "",
        street: "",
        neighborhood: "",
        number: "",
        state: "",
        city: "",
        complement: ""
      }

      if (user.driver) {
        const driver = user.driver;

        fullAddress = {
          zip_code: driver.zip_code,
          street: driver.street,
          neighborhood: driver.neighborhood,
          number: driver.number,
          state: driver.state,
          city: driver.city,
          complement: driver.complement
        }
      } else if (user.branch) {
        const branch = user.branch;
        fullAddress = {
          zip_code: branch.zip_code,
          street: branch.street,
          neighborhood: branch.neighborhood,
          number: branch.number,
          state: branch.state,
          city: branch.city,
          complement: branch.complement
        }
      }

      res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        status: user.status,
        full_address: fullAddress,
        profile: user.profile
      })
    } catch (error) {
      console.error("Erro ao buscar usuário:", error);
      res.status(500).json({ message: "Erro interno do servidor" });
      return;
    }
  }

  patchById = async (req: Request, res: Response) => {
    try {
      const user = await this.userRepository.findOne({
        where: {
          id: Number(req.params.id),
        },
      });

      if (!user) {
        res.status(204).json({});
        return;
      }

      user.status = !user.status;
      await this.userRepository.save(user);

      res.status(200).json({ status: user.status, message: "Status atualizado com sucesso." });
    } catch (error) {
      console.error("Erro ao atualizar status do usuário:", error);
      res.status(500).json({ message: "Erro interno do servidor" });
      return;
    }
  }

}
export default UserController;