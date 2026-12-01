# EducaAcao

Sistema de gerenciamento de doações desenvolvido para uma organização social, com o objetivo de facilitar o cadastro de doadores, categorias, itens e o controle das doações recebidas.

Projeto desenvolvido como parte do **Projeto Integrador Extensionista (PIE II)** do curso de Análise e Desenvolvimento de Sistemas.

## Tecnologias utilizadas

- **Frontend:** React, Vite+ e Material UI.
- **Backend:** Node.js, Express, JWT e bcryptjs.
- **Banco de dados:** MySQL / MariaDB.
- **Conexão com o banco:** mysql2.
- **Variáveis de ambiente:** dotenv.

## Requisitos

Antes de iniciar, é necessário ter instalado:

- Git.
- Node.js.
- Vite+.
- MySQL ou MariaDB.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/GouveaSource/EducaAcao.git
```

Acesse a pasta do projeto:

```bash
cd EducaAcao
```

Instale as dependências:

```bash
vp install
```

Crie o arquivo de configuração a partir do exemplo:

```bash
cp .env.example .env
```

Configure as informações de conexão com o banco de dados no arquivo `.env`:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=educacao
DB_PASSWORD=sua_senha
DB_NAME=educacao_solidaria
JWT_SECRET=troque_por_um_segredo_aleatorio_longo
JWT_EXPIRES_IN=8h
```

Ajuste os valores conforme a configuração do seu ambiente.

`JWT_SECRET` é obrigatório e deve conter um segredo aleatório e longo. Para gerar um
valor seguro no Linux ou macOS:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

`JWT_EXPIRES_IN` define a validade do token e aceita formatos aceitos pelo
`jsonwebtoken`, como `8h`. Quando omitido, a API usa `8h`.

**Importante:** o arquivo `.env` contém informações de conexão e não deve ser compartilhado ou enviado ao repositório.

## Banco de dados

O projeto utiliza o banco de dados `educacao_solidaria`.

Para criar a estrutura do banco, execute:

```bash
mysql -u root -p < database/schema.sql
```

Para inserir os dados fictícios utilizados como exemplo:

```bash
mysql -u root -p < database/seed.sql
```

O banco deve estar em execução e o usuário configurado precisa ter as permissões necessárias.

**Atenção:** o arquivo `schema.sql` recria o banco de dados e contém um comando de exclusão da base existente. Sua execução apaga os dados anteriores. Utilize-o somente na instalação inicial ou em um ambiente de testes.

## Executando o projeto

O frontend e o backend devem ser executados em terminais separados.

**1. Iniciar a API:**

```bash
vp run api
```

A API ficará disponível em:

`http://localhost:3000`

Para verificar a conexão com o banco de dados, acesse:

`http://localhost:3000/api/health`

**2. Iniciar o frontend:**

Em outro terminal, execute:

```bash
vp dev
```

O frontend ficará disponível em:

`http://localhost:5173`

## Autenticação

Acesse `http://localhost:5173/#/login` e informe um dos usuários fictícios configurados
no seed:

- Coordenadora: `coordenadora@teste.local` / `SenhaTeste123!`
- Voluntário: `voluntario@teste.local` / `SenhaVoluntario123!`

O login é realizado pelo endpoint público:

```text
POST /api/auth/login
Content-Type: application/json

{
  "email": "coordenadora@teste.local",
  "senha": "SenhaTeste123!"
}
```

A resposta contém o JWT e os dados básicos do usuário. Nas requisições protegidas,
envie o token no cabeçalho:

```text
Authorization: Bearer <JWT>
```

O endpoint `/api/health` e o login são públicos. As rotas de doadores, itens,
categorias e doações exigem autenticação. A sessão é armazenada no localStorage nas
chaves `educacao_token` e `educacao_usuario` e é removida no logout.

A listagem `GET /api/usuarios` também exige autenticação e é restrita ao perfil
coordenador. Ela retorna somente nome, e-mail, perfil e status dos usuários.

## Funcionalidades

O sistema possui as seguintes funcionalidades:

- Cadastro, consulta, edição e inativação de doadores.
- Cadastro, consulta, edição e gerenciamento de categorias.
- Cadastro, consulta, edição e gerenciamento de itens.
- Consulta dos usuários cadastrados para coordenadores.
- Associação de itens às respectivas categorias.
- Registro de doações vinculadas aos doadores.
- Associação de vários itens e suas quantidades a uma mesma doação.
- Dashboard com totais de doações e distribuição mensal por categoria.
- Preservação do histórico de registros por meio de inativação, quando aplicável.

## Estrutura do projeto

```text
EducaAcao/
├── database/
│   ├── migrations/
│   ├── schema.sql
│   └── seed.sql
├── server/
│   ├── routes/
│   ├── db.js
│   ├── index.js
│   └── validation.js
├── src/
│   ├── componentes/
│   │   ├── BaseTable.jsx
│   │   ├── EstilosPagina.jsx
│   │   └── Layout.jsx
│   ├── paginas/
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── doadores/
│   │   ├── categorias/
│   │   ├── itens/
│   │   ├── doacoes/
│   │   └── nova-doacao/
│   ├── tema/
│   │   └── tema.js
│   ├── servicos/
│   └── utils/
├── .env.example
├── package.json
└── README.md
```

Os estilos das telas são escritos em CSS-in-JS com Emotion/MUI e ficam em um
arquivo `estilos.js` dentro da pasta de cada página. Componentes e padrões
compartilhados ficam em `componentes/EstilosPagina.jsx` e os tokens globais de
cores, tipografia e componentes ficam em `tema/tema.js`.

## Observações

- Os dados disponibilizados no arquivo `seed.sql` são fictícios e utilizados para demonstração e testes.
- O banco de dados precisa estar em execução para que a API funcione corretamente.
- A API e o frontend são executados separadamente.
- A API não inicia se `JWT_SECRET` não estiver configurado no `.env`.
