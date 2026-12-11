<p align="center">
  <a href="https://nestjs.com/" target="_blank"><img src="https://nestjs.com/img/logo-small.svg" width="100" alt="NestJS" /></a>
</p>

<h1 align="center">Projeto NestJS — Backend na Prática</h1>

<p align="center">
  Repositório-modelo das aulas de <strong>Backend com NestJS</strong> do curso de <strong>Desenvolvedor Fullstack</strong><br/>
  <strong>SENAI Digitech — Centro de Referência em TIC RJ</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-conclu%C3%ADdo-success?style=flat" alt="Status: concluído" />
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Swagger-85EA2D?style=flat&logo=swagger&logoColor=black" alt="Swagger" />
  <img src="https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=flat&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/PM2-2B037A?style=flat&logo=pm2&logoColor=white" alt="PM2" />
</p>

---

## Sobre este repositório

Este é o projeto de referência que construí, aula a aula, junto com meus alunos na unidade curricular de Backend do curso de **Desenvolvedor Fullstack** do **SENAI Digitech — Centro de Referência em TIC RJ**.

O desenvolvimento seguiu a sequência das apostilas oficiais do curso. Cada conteúdo teórico virou código funcionando em sala: os alunos acompanharam a implementação, reproduziram os exemplos nos próprios projetos e podem usar este repositório como gabarito para revisar, comparar soluções e retomar qualquer aula.

O projeto cresceu de forma incremental, em quatro blocos:

1. **Fundamentos do NestJS:** estrutura da aplicação, rotas, DTOs, middlewares, upload de mídia, tratamento de erros, validação com Zod e documentação Swagger.
2. **Persistência com MongoDB e Mongoose:** CRUD completo com filtros, ordenação e paginação, relacionamentos entre coleções com *population*, hooks de schema para criptografar senhas e um filtro global que traduz os erros do banco em respostas HTTP seguras.
3. **Segurança:** autenticação com JWT, proteção de rotas com guards do Passport, autorização por perfis (RBAC), sessões com Refresh Token e logout, defesa contra ataques comuns (força bruta, NoSQL Injection, cabeçalhos inseguros) e adequação à LGPD com anonimização de contas e auditoria de acessos.
4. **Produção e implantação:** configuração por ambiente com validação *fail-fast*, health check, seed do usuário Admin, ajustes do servidor para rodar atrás de proxy reverso ou na Cloud, logs estruturados com rede de segurança para erros inesperados e um guia completo de implantação e handover técnico.

> ✅ **Projeto concluído:** o repositório contém todo o conteúdo da unidade curricular, da aula 07 à aula 40.

## Como navegar pelas aulas

Os commits são numerados de acordo com a aula correspondente. Para ver exatamente o que foi construído em uma aula, abra o [histórico de commits](../../commits/main) e consulte o commit com o número dela.

### Fundamentos do NestJS

| Aula | Conteúdo |
|:---:|---|
| 07 | Estrutura e fundamentos do NestJS: módulos, controllers e providers |
| 08 | Route handlers: `GET` e `POST` |
| 09 | Route handlers: `PUT`, `PATCH` e `DELETE` |
| 10 | Rotas dinâmicas e parâmetros de rota |
| 11 | Fluxos de imagem e mídia em APIs (upload com Multer) |
| 12 | Request e Response avançados |
| 13 | Middlewares e interceptação de requisições |
| 15 | Tratamento de erros, exception filters e status codes HTTP |
| 16 | Validação de dados com schemas Zod e pipes personalizados |
| 17 | Documentação da API com Swagger (OpenAPI) |

> A aula 14 foi desenvolvida em um repositório à parte, por isso não aparece nesta sequência.

### Persistência com MongoDB e Mongoose

| Aula | Conteúdo |
|:---:|---|
| 18 | Integração Node.js–MongoDB e segurança (variáveis de ambiente com `@nestjs/config`) |
| 19 | Introdução ao Mongoose ODM: conexão gerenciada pelo Nest com `MongooseModule.forRootAsync` |
| 20 | Schemas e Models com Mongoose: modelagem do `Produto` com validações no schema |
| 21 | CRUD com Mongoose: **Create** (Model injetado no service, campo `unique`) |
| 22 | CRUD com Mongoose: **Read**, com filtro por categoria, ordenação por preço e paginação |
| 23 | CRUD com Mongoose: **Update** parcial com `$set` e `runValidators` |
| 24 | CRUD com Mongoose: **Delete** com regra de negócio (só remove produto com estoque zerado) |
| 25 | Relacionamentos entre coleções (`Produto` → `Categoria`) e *population* |
| 26 | Middlewares do Mongoose (hooks): `pre('save')` com hash de senha via bcrypt no recurso `usuarios` |
| 27 | Tratamento de exceções de banco: filtro global que converte erros do MongoDB em status HTTP |

### Segurança

| Aula | Conteúdo |
|:---:|---|
| 28 | Pilares da segurança da informação (confidencialidade, integridade e disponibilidade): aula conceitual |
| 29 | Criptografia de senhas com bcrypt: `POST /usuarios/validar` com `bcrypt.compare` e resposta igual para e-mail inexistente e senha errada |
| 30 | Autenticação com JWT: `POST /auth/login` emite o token assinado com a chave do `.env` |
| 31 | Proteção de rotas: `JwtStrategy` do Passport e `JwtAuthGuard` nos produtos (`401` sem token válido); botão *Authorize* no Swagger. Extra: decorator `@Public()` e guard global com `APP_GUARD` |
| 32 | Perfis de usuário e autorização RBAC: enum `Role`, decorator `@Roles()` e `RolesGuard` (`403`); só `admin` remove produtos |
| 33 | Gestão de sessões: Access Token de 15 min, Refresh Token com chave própria guardado só como hash, `POST /auth/refresh` e logout global em `POST /auth/logout` |
| 34 | Prevenção de ataques comuns: `helmet`, limite de 10 logins por minuto por IP (`429`) e `ValidationPipe` com class-validator contra NoSQL Injection |
| 35 | Proteção de dados pessoais (LGPD): direito ao esquecimento com anonimização da conta em `DELETE /usuarios/:id` e middleware de auditoria de acesso ao perfil |

### Produção e implantação

| Aula | Conteúdo |
|:---:|---|
| 36 | Preparação para produção: `.env` ou `.env.production` escolhido pelo `NODE_ENV` e validação *fail-fast* da configuração (variáveis obrigatórias, porta válida e, em produção, chaves JWT com no mínimo 32 caracteres, diferentes entre si e sem valores de exemplo) |
| 37 | Estratégias de implantação: health check em `GET /status` (`200` com banco conectado, `503` sem banco) e `npm run seed`, que cria a conta Admin inicial de forma idempotente |
| 38 | Configuração de servidores e Cloud: `TRUST_PROXY`, `KEEP_ALIVE_TIMEOUT_MS` (65 s, acima dos ~60 s dos balanceadores) e `HOST`; versão da API lida do `package.json` e exibida no `/status` |
| 39 | Monitoramento e logs: `Logger` nativo do Nest com nível, contexto e horário, log de auditoria no cadastro de produtos e `AllExceptionsFilter`, que registra o stack trace no servidor e devolve ao cliente apenas um `500` genérico |
| 40 | Documentação de implantação e encerramento: [`README_DEPLOY.md`](README_DEPLOY.md) com arquitetura, guia de inicialização, variáveis de ambiente, mapa de rotas protegidas, evidências de UAT, backup, rollback, checklist de handover e débitos técnicos |

## O que o projeto aborda

- **Arquitetura NestJS:** módulos, controllers, services, injeção de dependência e DTOs
- **API REST completa:** CRUD com os verbos HTTP e rotas dinâmicas nos recursos `livros`, `produtos`, `convidados`, `colaboradores`, `categorias` e `usuarios`
- **Manipulação de mídia:** upload e entrega de arquivos com Multer
- **Middlewares:** registro de logs das requisições
- **Tratamento de erros:** filtro de exceções HTTP com respostas padronizadas, filtro global para erros do banco (duplicidade → `409`, ID inválido → `400`, validação → `422`, banco indisponível → `503`) e filtro *catch-all* para qualquer outro erro, sem expor detalhes internos ao cliente
- **Validação:** pipe personalizado com Zod para validar o corpo das requisições
- **Documentação:** Swagger/OpenAPI gerado a partir do código
- **Persistência:** MongoDB com Mongoose, local ou no Atlas, com conexão gerenciada pelo `MongooseModule`
- **Modelagem de dados:** schemas com validações (`required`, `min`, `unique`, `trim`), `timestamps` e referências entre coleções com `populate`
- **Consultas:** filtros, ordenação e paginação (5 itens por página) em `GET /produtos`
- **Hooks do Mongoose:** `pre('save')` que criptografa a senha com bcrypt; as listagens de usuários nunca devolvem a senha
- **Autenticação:** login com JWT (`@nestjs/jwt`), estratégias e guards do Passport, rotas públicas marcadas com `@Public()` e autenticação pelo botão *Authorize* do Swagger
- **Autorização (RBAC):** perfis `admin` e `operador`, com `@Roles()` e `RolesGuard`; o cadastro ignora qualquer tentativa de enviar `roles` no corpo
- **Sessões:** Access Token curto, Refresh Token armazenado apenas como hash (SHA-256 + bcrypt), renovação sem senha e logout que revoga todas as sessões
- **Prevenção de ataques:** cabeçalhos de segurança com Helmet, *rate limit* no login contra força bruta, validação de tipos com class-validator contra NoSQL Injection e tempo de resposta igual para não revelar quais e-mails existem
- **LGPD:** exclusão de conta por anonimização (o `_id` é mantido para preservar referências), restrita ao titular ou a um admin, índice de e-mail único só entre contas ativas e log de auditoria a cada consulta de perfil
- **Configuração por ambiente:** variáveis com `@nestjs/config`, arquivo `.env.production` em produção e validação na subida: se algo estiver faltando ou fraco, a API se recusa a iniciar e lista o que corrigir
- **Implantação:** build de produção, seed idempotente da conta Admin, execução com PM2 e health check para monitores e balanceadores
- **Servidor atrás de proxy ou na Cloud:** `trust proxy` para que o *rate limit* enxergue o IP real do cliente, keep-alive ajustado para evitar `502` no balanceador e escuta restrita a `127.0.0.1` quando há Nginx na mesma máquina
- **Monitoramento e logs:** `Logger` do Nest com níveis e contexto, logs de auditoria e registro de erros inesperados com stack trace apenas no servidor
- **Handover técnico:** documentação de implantação com mapa de rotas conferido por requisições reais, roteiros de backup e rollback e lista de débitos técnicos
- **Qualidade:** testes automatizados com Vitest e Supertest, lint com Oxlint (com checagem de tipos) e formatação com Prettier

## Tecnologias

| Categoria | Ferramentas |
|---|---|
| Framework | NestJS, Express |
| Linguagem | TypeScript |
| Banco de dados | MongoDB, Mongoose, `@nestjs/mongoose` |
| Autenticação e autorização | `@nestjs/jwt`, `@nestjs/passport`, Passport, passport-jwt |
| Segurança | bcrypt (hash de senhas), Helmet, express-rate-limit |
| Validação | Zod, class-validator |
| Documentação | Swagger (`@nestjs/swagger`) |
| Upload | Multer |
| Implantação | PM2, proxy reverso (Nginx) ou plataforma Cloud (Render) |
| Testes | Vitest, Supertest |
| Qualidade de código | Oxlint, Prettier |

## Estrutura do projeto

```
src/
├── admin/            # Rotas administrativas
├── auth/             # Login JWT, refresh/logout, estratégias, guards, @Public() e @Roles()
├── categorias/       # Categorias referenciadas pelos produtos (MongoDB)
├── colaboradores/    # Recurso persistido no MongoDB (schema Mongoose)
├── common/
│   ├── filters/      # Filtro global de erros do MongoDB e filtro catch-all (AllExceptionsFilter)
│   ├── pipes/        # Pipe de validação com Zod
│   └── rate-limit.ts # Limite de tentativas de login por IP
├── config/           # Escolha do .env por ambiente, validação fail-fast e ajustes do servidor HTTP
├── convidados/       # CRUD com DTOs, interfaces e service
├── filtros/          # Filtro global de exceções HTTP
├── livros/           # CRUD de livros
├── logger/           # Middleware de log
├── media/            # Upload e entrega de imagens/arquivos
├── produtos/         # CRUD de produtos no MongoDB, com filtros, paginação, population, rotas protegidas e log de auditoria
├── scripts/          # Seed da conta Admin (npm run seed)
├── seguranca/        # Rotas de exemplo de segurança
├── status/           # Health check (GET /status)
├── usuarios/         # Usuários com bcrypt, perfis, anonimização (LGPD) e auditoria de acesso
├── app.module.ts     # Configuração, MongoDB, JWT, Passport, Models e middlewares
└── main.ts           # Bootstrap, ajustes do servidor, Helmet, ValidationPipe, Swagger e filtros globais
```

## Como executar

**Pré-requisitos:** Node.js (LTS; testado com a v24) e MongoDB (local ou Atlas).

### Desenvolvimento

```bash
# 1. Clone o repositório
git clone https://github.com/fabcurvello/projeto-nestjs.git
cd projeto-nestjs

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# edite o .env e informe a DATABASE_URL do seu MongoDB,
# a JWT_SECRET e a JWT_REFRESH_SECRET (duas chaves diferentes)

# 4. Rode em modo de desenvolvimento
npm run start:dev
```

A API sobe em `http://localhost:3000` e a documentação interativa (Swagger) fica em **`http://localhost:3000/docs`**. Para conferir se a API e o banco estão no ar, acesse `http://localhost:3000/status`.

Para gerar cada chave JWT:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

As rotas protegidas exigem token. Cadastre um usuário em `POST /usuarios`, faça login em `POST /auth/login` e cole o `access_token` no botão **Authorize** do Swagger. O cadastro sempre cria o perfil `operador`; para ter um `admin`, use o seed descrito abaixo.

### Produção

Em produção, a API lê o arquivo `.env.production` (ou as variáveis definidas no painel da plataforma Cloud) e só sobe se a configuração estiver completa e segura. O `NODE_ENV` precisa estar definido no ambiente do processo, nunca dentro do próprio arquivo `.env`.

```powershell
npm ci
npm run build
$env:NODE_ENV = 'production'
npm run seed                                  # cria a conta Admin (ADMIN_EMAIL e ADMIN_SENHA)
pm2 start dist/main.js --name backend-nestjs  # ou: node dist/main.js
```

O passo a passo completo, com todas as variáveis de ambiente, o mapa de rotas protegidas, as evidências de validação, os roteiros de backup e rollback e o checklist de handover, está no **[README_DEPLOY.md](README_DEPLOY.md)**.

### Outros comandos

```bash
npm run build       # compila o projeto
npm run start:prod  # executa a versão compilada
npm run seed        # cria a conta Admin inicial (rode depois do build)
npm run test        # executa os testes
npm run test:cov    # testes com relatório de cobertura
npm run lint        # análise estática com Oxlint
npm run format      # formata o código com Prettier
```

> **Atenção:** nunca faça commit dos arquivos `.env` e `.env.production`, de credenciais reais do banco, das chaves JWT nem da senha do Admin. Use sempre o `.env.example` como referência.

## Débitos técnicos conhecidos

Por ser um projeto didático, construído incrementalmente, algumas rotas das primeiras aulas continuam públicas e há pontos que ainda não foram verificados em um ambiente real (HTTPS, backup e rollback). A lista completa, com os riscos de cada item e a sugestão de correção, está na [seção 9 do README_DEPLOY.md](README_DEPLOY.md#9-débitos-técnicos-conhecidos-leia-antes-de-ir-para-produção). Leia antes de usar este código como base para um sistema em produção.

## Sobre o professor

**Fabricio Curvello** é desenvolvedor e professor de desenvolvimento de software. Leciona no SENAI-RJ desde 1997, em cursos de programação, banco de dados, web e desenvolvimento fullstack, e no Centro Universitário IBMR desde 2018, nos cursos de Análise e Desenvolvimento de Sistemas, Ciência da Computação e Gestão de TI.

No backend, trabalha com os alunos a construção de APIs profissionais com NestJS e TypeScript, do primeiro endpoint até a implantação em produção, sempre com foco em boas práticas de arquitetura, validação, documentação, segurança, testes e operação, que são as competências cobradas pelo mercado.

- LinkedIn: [linkedin.com/in/fabriciocurvello](https://www.linkedin.com/in/fabriciocurvello)
- YouTube: [@fabriciocurvello](https://www.youtube.com/@fabriciocurvello)
- GitHub: [github.com/fabcurvello](https://github.com/fabcurvello)
- Currículo Lattes: [lattes.cnpq.br/2406072276749635](http://lattes.cnpq.br/2406072276749635)

---

<p align="center">
  Material de apoio às aulas do curso de Desenvolvedor Fullstack — SENAI Digitech, Centro de Referência em TIC RJ.
</p>
