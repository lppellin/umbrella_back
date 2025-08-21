# Umbrella ☂️

## Índice
- [Introdução](#introducao)
- [Funcionalidades Principais](#funcionalidades-principais)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Rotas da API](#rotas-da-api)
- [Configuração e Execução do Projeto](#configuracao-e-execucao)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Melhorias Futuras](#melhorias-futuras)

## <a id="introducao"></a>1. Introdução
O App Umbrella tem por objetivo realizer a gestão de movimentações de produtos entre as filiais de uma rede farmacêutica, garantindo controle de estoque em tempo real e rastreamento completo das operações.
Neste projeto fui responsável pela lógica das telas de listagem e cadastro de movimentações.

##  <a id="funcionalidades-principais"></a>2. Funcionalidades Principais
-  Autenticação de usuários com diferentes perfis e permissões (Admin, Filial, Motorista)
-  Cadastro e transferência de produtos entre as filiais
-  Controle de estoque em tempo real por filial
-  Rastreamento completo das movimentações (Pendente/Em Progresso/Concluído)

## <a id="tecnologias-utilizadas"></a>3. Tecnologias Utilizadas

### Backend
![Node.js](https://img.shields.io/badge/-Node.js-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)
[![Express](https://img.shields.io/badge/-Express-000000?logo=express&logoColor=white)](https://expressjs.com/)
![TypeORM](https://img.shields.io/badge/-TypeORM-FE0909?logo=typeorm&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/-JWT-000000?logo=json-web-tokens&logoColor=white)

### Ferramentas
![Git](https://img.shields.io/badge/-Git-F05032?logo=git&logoColor=white)

## <a id="rotas-da-api"></a>4. Principais Endpoints

### 
- `POST /login` - Login de usuários
- `POST /users` - Cadastro de usuários (Usuários ADMIN)
- `GET /users` - Listagem de usuários (Usuários ADMIN)
- `GET /users/:id` - Detalhes de um usuário (Usuários ADMIN e o próprio usuário)
- `PATCH /users/:id/status` - Ativa/desativa usuário (Usuários ADMIN)
- `POST /products` - Cadastro de produto (Usuários FILIAL)
- `GET /products` - Lista todos os produtos (Usuários FILIAL)
- `POST /movements` - Cria nova movimentação (Usuários FILIAL)
- `GET /movements` - Lista movimentações (Usuários FILIAL/MOTORISTA)
- `DELETE /movements/:id` - Exclui movimentações pendentes (Usuários FILIAL)
- `PATCH /movements/:id/start` - Inicia entrega (Usuários MOTORISTA)
- `PATCH /movements/:id/end` - Finaliza entrega (Usuários MOTORISTA)

##  <a id="configuracao-e-execucao"></a>5. Configuração e Execução do Projeto

### Pré-requisitos
- Node.js
- PostgreSQL
- NPM

### Passo a Passo
```bash
1. Clonar repositório
git clone https://github.com/DEVinHouse-Clamed-V3/backend-projeto-final-squad-1.git

2. Instalar Dependências
npm install

3. Configurar ambiente
cp .env-example .env

4. Preencher o arquivo .env com as informações necessárias

5. Criar banco de dados com o nome de sua preferência

6. Executar migrações
npm run migration:run

7. Popular dados iniciais
npm run seed

8. Iniciar servidor
npm run start
```
|   |   |
|---|---|
| ⚠️ | Para testar o funcionamento do sistema, logue com o e-mail e senha que foram criados com o arquivo seed. |

## <a id="estrutura-do-projeto"></a>6. Estrutura do Projeto

```bash
📁 src/
├─ config/        # Conexões globais
├─ controllers/   # Lógicas dos endpoints
├─ database/      # Seed
├─ entities/      # Entidades TypeORM
├─ middlewares/   # Autenticação e autorização de rotas
├─ migrations/    # Scripts do banco
├─ routes/        # Arquivos de rotas
├─ utils/         # Funções auxiliares
```

## <a id="melhorias-futuras"></a>7. Melhorias Futuras

- Adicionar suporte a categorias de produtos (ex.: medicamentos controlados, genéricos, higiene, beleza).
- Implementar controle de validade dos produtos, com alertas para itens próximos do vencimento.
- Criar endpoints para importar/exportar produtos em massa (CSV ou Excel).
- Implementar cache (Redis) para endpoints de listagem de produtos e filiais.

## 8. Apresentação
[Link para a apresentação do projeto](https://www.canva.com/design/DAGpJ8xQ9ss/9T5y2kQWqx2I_E0IeJbggQ/edit?utm_content=DAGpJ8xQ9ss&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton)
  

