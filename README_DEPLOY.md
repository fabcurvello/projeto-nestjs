# README_DEPLOY: guia de implantação e handover técnico

API **Backend NestJS** do curso Codificação para Back-End (SENAI-CRTI), projeto `projeto-aula-07`.
Explica como colocar a API no ar, o que ela precisa, quais rotas estão protegidas (de verdade) e o
que a próxima pessoa precisa saber.

> Convenção: **(testado)** = executado na máquina de desenvolvimento (Windows, PowerShell, Node
> v24.20.0, MongoDB local). **(não testado)** = roteiro de referência, sem a ferramenta ou conta.

---

## 1. Arquitetura e requisitos

```text
Cliente (Postman, front-end)
| HTTPS (443)
v
Proxy reverso ou plataforma (Nginx, Render) <- termina o TLS e repassa ao app
| HTTP (porta PORT)
v
API NestJS (Node.js) --> MongoDB (local ou Atlas)
|
+-- logs no stdout e stderr (PM2 ou painel da plataforma)
```

- **Node.js:** v24.x (testado com v24.20.0 e npm 11).
- **Banco:** MongoDB (testado no Community Server local; Atlas **não testado**).
- **Memória:** não medida. Em teste, o processo (PM2) ocupou de 64 a 110 MB nos primeiros segundos.
- **Portas:** `PORT` da API (testes: 3104); 27017 do MongoDB (interna); 80 e 443 no proxy.
- **Firewall:** só 80 e 443 abertas ao público. A porta da API e a do MongoDB ficam internas.

---

## 2. Guia de Inicialização Rápida (produção)

Depois de clonar o repositório, dentro de `projeto-aula-07`:

```powershell
# 1. Dependências (todas: o build precisa das de desenvolvimento)
npm ci
# 2. Configuração: copie o modelo e preencha com valores REAIS (nunca commite)
Copy-Item .env.production.example .env.production
# 3. Build
npm run build
# 4. Conta Admin inicial (idempotente) (testado)
$env:NODE_ENV = 'production'
npm run seed
# 5. Subir a API
node dist/main.js
```

Com **PM2** (gerenciador de processos) **(testado)**:

```powershell
$env:NODE_ENV = 'production'
pm2 start dist/main.js --name backend-nestjs
pm2 logs backend-nestjs
pm2 restart backend-nestjs
pm2 delete backend-nestjs
```

Pontos de atenção:

- `NODE_ENV=production` precisa estar no **ambiente do processo**: é ele que faz a API ler o
  `.env.production` e exigir a configuração completa. Se faltar algo, a API **recusa subir** e
  lista o que falta (fail-fast da Aula 36).
- Na Cloud (Render e similares) não se usa arquivo: as variáveis vão no painel (Aula 38).
- Valores com `#` no `.env.production` precisam de aspas, senão o dotenv corta o valor.
- Depois do deploy, `GET /status` deve responder `200` com `"database":"connected"`.

---

## 3. Tabela de Configuração (variáveis de ambiente)

Todas as variáveis que o código realmente lê (conferido no código-fonte):

- `NODE_ENV` (obrigatória em produção): `production` escolhe o `.env.production` e liga as
  validações rígidas. Lida em `src/config/env.config.ts` e `src/app.module.ts`.
- `PORT` (opcional, padrão 3000): porta HTTP da API. Lida em `src/main.ts`.
- `DATABASE_URL` (obrigatória): URI do MongoDB, local ou Atlas. Lida em `src/app.module.ts`.
- `JWT_SECRET` (obrigatória): chave do Access Token; em produção, mínimo de 32 caracteres.
  Lida em `src/app.module.ts` e `src/auth/jwt.strategy.ts`.
- `JWT_REFRESH_SECRET` (obrigatória): chave do Refresh Token, **diferente** da `JWT_SECRET`.
  Lida em `src/auth/`.
- `JWT_ACCESS_EXPIRES_IN` (opcional, padrão `15m`): validade do Access Token.
  Lida em `src/app.module.ts`.
- `ADMIN_EMAIL` (só no seed): e-mail do Admin criado por `npm run seed`.
  Lida em `src/scripts/seed-admin.ts`.
- `ADMIN_SENHA` (só no seed): senha do Admin, mínimo de 12 caracteres; recusa valores de exemplo.

Lida em `src/scripts/seed-admin.ts`.

- `TRUST_PROXY` (opcional): número de proxies confiáveis à frente da API (`1` atrás de Nginx ou
  Render). Lida em `src/config/servidor.config.ts`.
- `KEEP_ALIVE_TIMEOUT_MS` (opcional, padrão 65000): keep-alive do servidor, acima dos ~60 s dos
  balanceadores. Lida em `src/config/servidor.config.ts`.
- `HOST` (opcional): interface de escuta. `127.0.0.1` fecha a porta para a rede (Nginx na mesma
  máquina). **Não defina na Cloud.** Lida em `src/config/servidor.config.ts`.
  Gerar uma chave forte:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 4. Mapa de Rotas Protegidas

Levantado **lendo todos os controllers** e confirmado por requisições reais **sem token**
(modo produção, porta 3104, banco de teste) **(testado)**. O número é o status HTTP recebido.
`401` = barrado pelo `JwtAuthGuard`. Qualquer outro valor = a requisição chegou ao código da
rota, ou seja, a rota é **pública**.
**Exigem JWT**

| Rota                                               | Sem token               |
| -------------------------------------------------- | ----------------------- |
| `GET`, `POST`, `PATCH /produtos` e `/produtos/:id` | 401                     |
| `DELETE /produtos/:id` (JWT e perfil **Admin**)    | 401 (operador: **403**) |
| `DELETE /usuarios/:id` (só o próprio usuário)      | 401                     |
| `POST /auth/logout`                                | 401                     |
| `POST /auth/refresh` (Refresh Token)               | 401                     |
| **Públicas por desenho**                           |

| Rota                                                    | Sem token         |
| ------------------------------------------------------- | ----------------- |
| `GET /status` (health check)                            | 200               |
| `POST /auth/login` (10 por minuto por IP)               | 400 (corpo vazio) |
| `POST /usuarios` (cadastro)                             | 422 (corpo vazio) |
| `GET /api`                                              | 200               |
| **Públicas, mas deveriam ser protegidas (ver seção 9)** |
| Rota                                                    | Sem token         |
| ---                                                     | ---               |
| `GET /usuarios` e `GET /usuarios/:id`                   | 200               |
| `PATCH /usuarios/:id`                                   | 200               |
| `POST /usuarios/validar`                                | 400 (corpo vazio) |
| `GET` e `POST /categorias`                              | 200 e 422         |
| `GET` e `POST /convidados`                              | 200 e 201         |
| `PATCH` e `DELETE /convidados/:id`                      | 404 e 404         |

| `GET /livros/:id` | 200 |
| `POST /colaboradores` | 400 (corpo vazio) |
| `POST /media/upload` | 500 (sem arquivo) |
| `GET /docs` (Swagger, também em produção) | 200 |
**Checagem manual de cabeçalho (fora do sistema de Guards)**

| Rota                                                                             | Sem cabeçalho | Com cabeçalho |
| -------------------------------------------------------------------------------- | ------------- | ------------- |
| `GET /secreto` (`x-api-key`)                                                     | 403           | 200           |
| `GET /admin` (`x-user-role: supervisor`)                                         | 403           | 200           |
| Perfis: `operador` é o padrão do cadastro; `admin` é criado pelo `npm run seed`. |

---

## 5. Evidência de Validação (UAT)

Em modo **produção**, com a API sob **PM2**, build real e banco descartável **(testado)**. Os dados
de teste foram apagados ao final (`dropDatabase`).
**Sanity Check**

- `npm run build`: sem erros.
- `npm run seed` duas vezes: a 1a cria o Admin; a 2a avisa que já existe (idempotente).
- `pm2 start dist/main.js`: processo `online`.
- `GET /status`: `200`, `{"status":"ok","database":"connected",...,"version":"0.0.1"}`.
  **Fluxo E2E**
- `POST /usuarios` (cadastro): `201`, `roles: ["operador"]`.
- `POST /auth/login`: `200`, com `access_token` e `refresh_token`.

- `POST /produtos` (com token): `201`.
- `GET /produtos` (com token): `200`.
- `PATCH /produtos/:id` (com token): `200`.
  **Verificação de Segurança**
- Senha no banco: hash bcrypt (`$2b$10$...`, 60 caracteres), nunca texto puro.
- HTTPS: **não verificável** neste teste (HTTP em `localhost`); depende do proxy ou da plataforma.
  **Teste de Permissão**
- `DELETE /produtos/:id` com token de **operador**: `403 Forbidden` (RolesGuard funcionando).
- `DELETE /produtos/:id` com token de **admin**: `204 No Content`.

---

## 6. Instrução de Backup (MongoDB)

**(não testado: o `mongodump` não estava instalado na máquina de desenvolvimento)**
Instale o _MongoDB Database Tools_ e rode (no Atlas, use a URI `mongodb+srv://...`):

```powershell
# Backup (gera uma pasta com os dados)
mongodump --uri="$env:DATABASE_URL" --out=backup-AAAA-MM-DD
# Restauração
mongorestore --uri="$env:DATABASE_URL" backup-AAAA-MM-DD
```

- No **Atlas**, ative os _Cloud Backups_ (snapshots) do cluster e confira a retenção.
- Automatize o dump e guarde as cópias **fora** do servidor da API.
- **Nunca commite dumps**: contêm dados pessoais (LGPD). Inclua `backup-*` no `.gitignore`.
- Teste a restauração em um banco de teste antes de depender do backup.

---

## 7. Plano de Rollback

**(não testado: roteiro de referência)**

1. Antes de cada deploy, marque a versão no ar (tag do Git) e faça um dump (seção 6).
2. Se o deploy falhar (`/status` fora do ar, erro no log): `git checkout <tag-anterior>`.
3. `npm ci` e `npm run build`.
4. `pm2 restart backend-nestjs` (ou refaça o deploy da versão anterior no painel).
5. Confirme `GET /status` e o login.
6. Só restaure o dump se a nova versão alterou dados de forma incompatível.

---

## 8. Checklist de encerramento e handover

- [ ] Dados de teste removidos do banco de produção (`dropDatabase` só em banco **de teste**).
- [ ] Credenciais entregues por canal seguro ao responsável pela infraestrutura: `JWT_SECRET`,
      `JWT_REFRESH_SECRET`, `DATABASE_URL` e a senha do Admin. Nunca em texto puro por e-mail.
- [ ] Senha do Admin trocada depois do primeiro acesso.
- [ ] `.env.production` fora do Git (confira o `.gitignore`).
- [ ] A equipe de manutenção recebeu este documento, o mapa de rotas (seção 4) e os débitos
      (seção 9).
- [ ] `GET /status` monitorado (logs e alertas da Aula 39).

---

## 9. Débitos técnicos conhecidos (leia antes de ir para produção)

Encontrados ao levantar o mapa de rotas. **Não foram corrigidos nesta aula**: mudar a autenticação
de várias rotas é uma mudança de escopo que merece uma sessão própria.

1. **`GET /usuarios` e `GET /usuarios/:id` públicos.** Devolvem nome, e-mail e perfil sem token.
   Risco: vazamento de dados pessoais (LGPD).
2. **`PATCH /usuarios/:id` público.** Alterou o nome de um usuário sem token (`200`). A tentativa
   de trocar `roles` para `admin` **não** teve efeito. Risco: adulteração de contas.
3. **`/categorias`, `/convidados`, `/media/upload`, `/colaboradores` e `/livros` públicos.**
   Escrita e leitura sem autenticação (seção 4).
4. **`/admin` e `/secreto` com checagem manual de cabeçalho.** Um cabeçalho forjado devolveu
   `200`, e a chave `SENAI-2026` está escrita no código-fonte. Qualquer cliente se passa por
   supervisor.

5. **`/docs` (Swagger) público em produção.** Expõe o mapa da API.
6. **`POST /media/upload` sem arquivo devolve `500`.** Erro do cliente tratado como falha do
   servidor.
7. **`POST /usuarios/validar` público e sem limite de tentativas.** Só `/auth/login` tem rate
   limit (`src/app.module.ts`). Risco: força bruta de senhas.
8. **Logs legados com `console.log`** (`LoggerMiddleware` e `AuditoriaPerfilMiddleware`): sem
   hora, nível nem contexto.
9. **E-mail do usuário no log do cadastro de produto** (exigência da Aula 39): dado pessoal em log.
10. **HTTPS, backup e rollback não verificados** (seções 5, 6 e 7): dependem do ambiente real.
    Sugestão para a próxima sessão: guard global com `@Public()` só nas rotas realmente abertas
    (login, cadastro e status), perfil Admin nas rotas administrativas e remoção de `/admin` e
    `/secreto`.
