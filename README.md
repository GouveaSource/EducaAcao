# EducaAcao

## 1. Sobre o projeto

O EducaAção Solidária é um sistema para gerenciar doadores, itens, categorias e doações de uma organização social. O projeto foi desenvolvido como parte do **Projeto Integrador Extensionista (PIE II)** do curso de Análise e Desenvolvimento de Sistemas.

## 2. Tecnologias utilizadas

- **Interface:** React, Vite+ e Material UI.
- **API:** Node.js e Express.
- **Autenticação e senhas:** JSON Web Token (JWT) e bcryptjs.
- **Banco de dados:** MySQL ou MariaDB, acessado por mysql2.
- **Configuração:** dotenv.

## 3. Requisitos

- Git.
- Node.js e npm (o projeto declara npm 12.2.1 em `package.json`).
- Vite+ CLI (`vp`).
- MySQL ou MariaDB em execução.

## 4. Instalação e configuração

Clone o repositório, entre na pasta do projeto e instale as dependências:

```bash
git clone https://github.com/GouveaSource/EducaAcao.git
cd EducaAcao
vp install
```

Crie o arquivo local de configuração:

```bash
cp .env.example .env
```

Revise no `.env` os dados de conexão com o banco e a porta da API. O exemplo do repositório contém:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=alterar_senha
DB_NAME=educacao_solidaria
JWT_SECRET=troque_por_um_segredo_aleatorio_longo
JWT_EXPIRES_IN=8h
```

Substitua `DB_PASSWORD` pela senha correspondente à conta configurada e defina `JWT_SECRET` com um valor aleatório longo. Para gerar um segredo seguro no Linux ou macOS:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

`JWT_SECRET` é obrigatório para iniciar a API. `JWT_EXPIRES_IN` define a validade dos tokens, aceita formatos do `jsonwebtoken` como `8h` e, se omitido, usa `8h`. Não compartilhe nem envie o arquivo `.env` ao repositório.

## 5. Banco de dados

O banco utilizado é `educacao_solidaria`. Com o serviço MySQL/MariaDB em execução, crie a estrutura e carregue os dados fictícios:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

Esses comandos SQL são executados com uma conta do MySQL/MariaDB que tenha permissão para criar e manipular o banco. O exemplo usa `root`. Separadamente, a API conecta usando `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` e `DB_NAME` definidos no `.env`; a conta da API precisa ter acesso ao banco. O projeto não cria nem concede permissões a uma conta alternativa.

**Atenção:** `database/schema.sql` apaga e recria o banco `educacao_solidaria`. Sua execução remove os dados existentes; use-o somente na instalação inicial ou em um ambiente de testes.

Os registros de `database/seed.sql`, incluindo usuários e senhas de demonstração, são fictícios e destinados a testes.

## 6. Execução do projeto

Inicie a API e o frontend em terminais separados, na pasta do projeto.

Terminal 1 — API:

```bash
vp run api
```

Terminal 2 — frontend:

```bash
vp dev
```

## 7. Acesso ao sistema

- **Interface:** http://localhost:5173
- **Login:** http://localhost:5173/#/login
- **API:** http://localhost:3000
- **Verificação da API e conexão com o banco:** http://localhost:3000/api/health

Credenciais fictícias de demonstração:

- **Coordenadora:** `coordenadora@teste.local` / `SenhaTeste123!`
- **Voluntário:** `voluntario@teste.local` / `SenhaVoluntario123!`

## 8. Funcionalidades

- Cadastro, consulta, edição e inativação de doadores.
- Cadastro, consulta, edição e gerenciamento de categorias.
- Cadastro, consulta, edição e gerenciamento de itens, incluindo associação às categorias.
- Registro de doações com vários itens e suas quantidades.
- Consulta e edição de doações.
- Dashboard com indicadores.
- Autenticação JWT e proteção de senhas com bcrypt.
- Controle de acesso por perfil de coordenador e voluntário.
- Consulta de usuários disponível apenas para coordenadores.

## 9. Estrutura do projeto

```text
EducaAcao/
├── database/
│   ├── migrations/
│   ├── schema.sql
│   └── seed.sql
├── server/
│   ├── routes/
│   ├── auth.js
│   ├── db.js
│   └── index.js
├── src/
│   ├── componentes/
│   ├── paginas/
│   ├── servicos/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── .env.example
├── package.json
└── vite.config.ts
```
