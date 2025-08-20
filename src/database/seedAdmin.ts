require('dotenv').config();
import { AppDataSource } from "../data-source";
import { User, UserProfile } from "../entities/User";
import { Branch } from "../entities/Branch";
import { Driver } from "../entities/Driver";
import { Product } from "../entities/Product";
import { Movement, movementStatus } from "../entities/Movement";
import { hash } from "bcryptjs";

async function createAdmin() {
  await AppDataSource.initialize();

  const queryRunner = AppDataSource.createQueryRunner();

  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const userRepository = queryRunner.manager.getRepository(User);
    const branchRepository = queryRunner.manager.getRepository(Branch);
    const driverRepository = queryRunner.manager.getRepository(Driver);
    const productRepository = queryRunner.manager.getRepository(Product);
    const movementRepository = queryRunner.manager.getRepository(Movement);

    const adminData = {
      name: "Admin",
      profile: UserProfile.ADMIN,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      document: "13564981631",
      status: true,
    };

    const existingAdmin = await userRepository.findOne({
      where: { email: adminData.email },
    });

    if (existingAdmin) {
      console.log("Admin já existe!");
      await queryRunner.rollbackTransaction();
      return;
    }

    if (!adminData.password) {
      throw new Error("Admin não definido nas variáveis de ambiente");
    }

    const hashedPassword = await hash(adminData.password, 8);

    const admin = userRepository.create({
      ...adminData,
      password_hash: hashedPassword,
    });

    await userRepository.save(admin);
    console.log("Admin criado com sucesso!");

    // Criar uma filial
    const branchUserData = {
      name: "Filial Matriz",
      profile: UserProfile.BRANCH,
      email: 'filialmatriz@gmail.com',
      password_hash: hashedPassword,
      document: "38.183.033/0001-97",
      status: true,
    };

    const branchCreated = await userRepository.save(branchUserData);

    const branchData = {
      street: "Rua Exemplo",
      neighborhood: "Bairro Exemplo",
      number: "123",
      complement: "Sala 1",
      city: "Cidade Exemplo",
      state: "Estado Exemplo",
      zip_code: "12345-678",
      document: "98765432100",
      user_id: branchCreated.id,
    };

    const branch = branchRepository.create(branchData);
    await branchRepository.save(branch);
    console.log("Filial criada com sucesso!");

    // Criar um motorista
    const driverUserData = {
      name: "Henrique Douglas",
      profile: UserProfile.DRIVER,
      email: 'henriquedouglas@gmail.com',
      password_hash: hashedPassword,
      document: "999.999.999-99",
      status: true,
    };

    const driverCreated = await userRepository.save(driverUserData);

    const driverData = {
      street: "Rua Exemplo",
      neighborhood: "Bairro Exemplo",
      number: "123",
      complement: "Sala 1",
      city: "Cidade Exemplo",
      state: "Estado Exemplo",
      zip_code: "12345-678",
      document: "98765432100",
      user_id: driverCreated.id,
    };

    const driver = driverRepository.create(driverData);
    await driverRepository.save(driver);
    console.log("Motorista criado com sucesso!");

    // Criar 10 produtos aleatórios vinculados à filial
    const products = [];
    for (let i = 1; i <= 10; i++) {
      const productData = {
        name: `Produto ${i}`,
        description: `Descrição do Produto ${i}`,
        amount: Math.floor(Math.random() * 100) + 1, // Quantidade aleatória entre 1 e 100
        url_cover: `https://http2.mlstatic.com/D_NQ_NP_700767-MLB79007484057_092024-O-kit-2-perfume-colnia-cebolinha-turma-da-mnica-jequiti-25ml.webp`,
        branch_id: branch.id, // Vincula o produto à filial criada,
        brand: `Marca ${i}`,
        value: 300 + Math.floor(Math.random() * 100), // Valor aleatório entre 300 e 400
      };

      const product = productRepository.create(productData);
      await productRepository.save(product);
      products.push(product);
      console.log(`Produto ${i} criado com sucesso!`);
    }

    // Criar 10 movimentações aleatórias
    for (let i = 1; i <= 10; i++) {
      const movementData = {
        destination_branch_id: branch.id, // Vincula à filial criada
        product_id: products[Math.floor(Math.random() * products.length)].id, // Produto aleatório
        quantity: Math.floor(Math.random() * 20) + 1, // Quantidade aleatória entre 1 e 20
        status: movementStatus.PENDING, // Alterna entre PENDING e IN_PROGRESS
      };

      const movement = movementRepository.create(movementData);
      await movementRepository.save(movement);
      console.log(`Movimentação ${i} criada com sucesso!`);
    }

    await queryRunner.commitTransaction();
    console.log("Transação concluída com sucesso!");
  } catch (error) {
    console.error("Erro durante a transação:", error);
    await queryRunner.rollbackTransaction();
  } finally {
    await queryRunner.release();
  }
}

createAdmin().catch(console.error);