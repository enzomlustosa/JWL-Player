<div align="center">
  <img src="frontend/src/assets/images/Logo/jwl_logo.png" alt="JWL Player" width="360" />

  <h1>JWL Player</h1>
  <p><strong>Sua música. Sua biblioteca. Do seu jeito.</strong></p>

  <p>
    Projeto FIECFY - Uma biblioteca musical pessoal com player próprio, upload de faixas, capas personalizadas,
    artistas, álbuns e playlists. Um projeto full-stack desenvolvido como trabalho acadêmico
    e experiência prática de desenvolvimento web.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Status-Em%20Produção-22C55E?style=for-the-badge" alt="Status: em produção" />
    <a href="https://jwl-player.vercel.app">
      <img src="https://img.shields.io/badge/Vercel-Online-black?style=for-the-badge&logo=vercel" alt="Deploy online na Vercel" />
    </a>
    <a href="https://jwl-api-production.up.railway.app/health">
      <img src="https://img.shields.io/badge/Railway-API%20Online-0B0D0E?style=for-the-badge&logo=railway" alt="API online na Railway" />
    </a>
    <a href="https://www.aihonestybadge.com/">
      <img src="https://www.aihonestybadge.com/badges/ai-assisted.svg" alt="AI Assisted" height="28" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Node.js-ESM-339933?logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white" alt="Prisma 7" />
    <img src="https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white" alt="MySQL" />
  </p>

</div>

---
# Teste o Projeto!

> **Deploy na Vercel (Frontend):** https://jwl-player.vercel.app  
> **API em produção (Railway):** https://jwl-api-production.up.railway.app/health


## ✦ Sobre o projeto

O **JWL Player** começou como "**Fiecfy**". Um projeto desenvolvido como trabalho acadêmico para o curso Técnico em Informática para Internet da FIEC, com a proposta de criar um clone do aplicativo **Spotify**. Ao longo do desenvolvimento, o projeto passou por uma reformulação de escopo, e principalmente de identidade, sendo agora uma plataforma própria de biblioteca e reprodução musical chamada **JWL Player**.

A ideia central foi oferecer ao usuário maior controle sobre sua própria coleção musical, sem depender de um catálogo fechado ou das limitações dos serviços tradicionais de streaming. A plataforma permite cadastrar artistas, criar álbuns, enviar arquivos de áudio, personalizar capas e cores, organizar faixas em playlists e reproduzir músicas em um player integrado.

Mais do que uma simples mudança de nome, o JWL representa a evolução do Fiecfy: uma aplicação full-stack com identidade visual própria, interface escura, detalhes em rosa `#FF0666`, efeitos de glassmorphism e referências visuais a players musicais e interfaces digitais.

> **Status:** em produção na Vercel (Frontend) e na Railway (API Express + Prisma 7 + MySQL 8).

## ◈ Identidade visual

A interface foi construída individualmente pelo autor, com uma direção visual própria, priorizando contraste, cores de destaque, transparências e elementos personalizados.

<div align="center">
  <img src="frontend/src/assets/images/Logo/jwl_logo.png" alt="Logotipo JWL" width="300" />
  <br />
  <sub>Identidade visual do JWL Player</sub>
</div>

**Paleta principal**

| Cor                | Hex       | Uso                                |
| ------------------ | --------- | ---------------------------------- |
| Rosa JWL           | `#FF0666` | Cor de destaque e ações principais |
| Rosa escuro        | `#D90557` | Variação de destaque               |
| Vinho              | `#5C0225` | Camadas e acentos escuros          |
| Fundo              | `#030303` | Fundo principal                    |
| Superfície         | `#0A0A0A` | Painéis e superfícies              |
| Superfície elevada | `#121212` | Elementos e cartões                |

## ✧ Funcionalidades

### Biblioteca e organização

- Cadastro e gerenciamento de artistas.
- Criação e edição de álbuns.
- Cadastro, edição e remoção de faixas.
- Upload de arquivos de áudio e imagens de capa.
- Personalização de capas e cores de destaque.
- Criação e gerenciamento de playlists.
- Playlist automática de favoritos.
- Adição e remoção de faixas em playlists.
- Busca e listagem de conteúdo com paginação na API.

### Player

- Reprodução de arquivos de áudio usando a API nativa `HTMLAudioElement`.
- Controles de play/pause, faixa anterior e próxima.
- Barra de progresso e busca por posição na faixa.
- Controle de volume.
- Reprodução aleatória e repetição.
- Fila de reprodução.
- Visualizador animado integrado à experiência do player.
- Persistência de preferências e restauração de informações da reprodução.

### Conta e experiência

- Cadastro e login com autenticação JWT.
- Rotas privadas no frontend.
- Perfil com informações e preferências do usuário.
- Tela de configurações (em expansão).
- Feedback visual com notificações.
- Estados de carregamento e mensagens de erro.

## ⌘ Stack tecnológica

| Camada                | Tecnologias                      |
| --------------------- | -------------------------------- |
| Frontend              | React 19, JavaScript, Vite 8     |
| Estilização           | Tailwind CSS 4, CSS Modules      |
| Navegação             | React Router DOM 7               |
| Ícones                | Lucide React                     |
| Notificações          | Sonner                           |
| Backend               | Node.js, Express 5               |
| ORM                   | Prisma 7                         |
| Banco de dados        | MySQL / MariaDB                  |
| Autenticação          | JSON Web Token (JWT), bcrypt     |
| Validação             | Zod                              |
| Upload                | Multer                           |
| E-mail                | Nodemailer + Mailtrap (opcional) |
| Dados de demonstração | Faker.js                         |
| Testes de API         | Postman                          |

## ⌂ Estrutura do projeto

```text
JWL-Player/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/          # Prisma e configuração de uploads
│   │   ├── controllers/     # Regras das operações da API
│   │   ├── middlewares/     # Autenticação, validação e erros
│   │   ├── routes/          # Endpoints REST
│   │   ├── services/        # Serviços auxiliares, como e-mail
│   │   ├── utils/           # Erros e serialização
│   │   ├── validators/      # Schemas Zod
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Account/
│   │   │   ├── Auth/
│   │   │   ├── Content/
│   │   │   ├── Contexts/
│   │   │   ├── Display/
│   │   │   ├── Landing/
│   │   │   ├── Player/
│   │   │   ├── Settings/
│   │   │   └── Sidebar/
│   │   ├── assets/
│   │   ├── hooks/
│   │   ├── scripts/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## ▶ Como executar localmente

### Requisitos

- Node.js e npm em versões compatíveis com Vite 8.
- MySQL ou MariaDB em execução.
- Git.

### 1. Clone o repositório

```bash
git clone https://github.com/enzomlustosa/JWL-Player.git
cd JWL-Player
```

### 2. Configure o banco de dados

Crie um banco de dados MySQL local. Por exemplo:

```sql
CREATE DATABASE jwl;
```

### 3. Configure o backend

```bash
cd backend
npm install
```

Copie `.env.example` para `.env` e preencha as variáveis:

```env
PORT=3000
DATABASE_URL="mysql://root:sua_senha@localhost:3306/jwl"
JWT_SECRET="substitua-por-uma-chave-secreta-forte"
FRONTEND_URL="http://localhost:5173"

# Opcional: configuração de e-mail pelo Mailtrap
MAIL_HOST="sandbox.smtp.mailtrap.io"
MAIL_PORT=2525
MAIL_USER=""
MAIL_PASS=""
MAIL_FROM="JWL Player <no-reply@jwl.local>"
```

Aplique as migrations e gere o Prisma Client:

```bash
npx prisma migrate dev
npx prisma generate
```

Para inserir os dados de demonstração:

```bash
npx prisma db seed
```

Inicie a API:

```bash
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

Verifique se está funcionando acessando:

```text
http://localhost:3000/health
```

A resposta esperada é semelhante a:

```json
{
  "ok": true,
  "message": "JWL API rodando!"
}
```

### 4. Configure o frontend

Abra outro terminal, na raiz do repositório:

```bash
cd frontend
npm install
```

Copie `frontend/.env.example` para `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

Inicie o Vite:

```bash
npm run dev
```

O frontend ficará disponível em `http://localhost:5173`.

### 5. Scripts disponíveis

| Diretório | Comando | Descrição |
| --- | --- | --- |
| `backend` | `npm run dev` | Inicia a API com Nodemon |
| `backend` | `npm start` | Inicia a API em modo normal |
| `frontend` | `npm run dev` | Inicia o servidor Vite |
| `frontend` | `npm run build` | Gera a build de produção |
| `frontend` | `npm run preview` | Visualiza a build localmente |
| `frontend` | `npm run lint` | Executa o ESLint |

## ⇄ API REST

A API é organizada por recursos e utiliza JSON para comunicação. As rotas de escrita e os recursos privados exigem autenticação quando indicado.

| Método | Endpoint | Descrição | Acesso |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Criar conta | Público |
| `POST` | `/auth/login` | Autenticar usuário | Público |
| `GET` | `/auth/me` | Consultar usuário autenticado | JWT |
| `PUT` | `/auth/me` | Atualizar perfil | JWT |
| `GET` | `/artists` | Listar artistas | Público |
| `GET` | `/artists/:id` | Consultar artista | Público |
| `POST` | `/artists` | Criar artista | JWT |
| `PUT` | `/artists/:id` | Atualizar artista | JWT |
| `DELETE` | `/artists/:id` | Remover artista | JWT |
| `GET` | `/albums` | Listar álbuns | Público |
| `GET` | `/albums/:id` | Consultar álbum | Público |
| `POST` | `/albums` | Criar álbum | JWT |
| `PUT` | `/albums/:id` | Atualizar álbum | JWT |
| `DELETE` | `/albums/:id` | Remover álbum | JWT |
| `GET` | `/tracks` | Listar faixas | Público |
| `GET` | `/tracks/:id` | Consultar faixa | Público |
| `POST` | `/tracks` | Criar faixa e enviar áudio/capa | JWT |
| `PUT` | `/tracks/:id` | Atualizar faixa | JWT |
| `DELETE` | `/tracks/:id` | Remover faixa | JWT |
| `GET` | `/playlists` | Listar playlists | Público / JWT opcional |
| `GET` | `/playlists/:id` | Consultar playlist | Público / JWT opcional |
| `GET` | `/playlists/favorites` | Consultar favoritos do usuário | JWT |
| `POST` | `/playlists/favorites/toggle` | Alternar favorito de uma faixa | JWT |
| `POST` | `/playlists` | Criar playlist | JWT |
| `PUT` | `/playlists/:id` | Atualizar playlist | JWT |
| `DELETE` | `/playlists/:id` | Remover playlist | JWT |
| `POST` | `/playlists/:id/tracks` | Adicionar faixa à playlist | JWT |
| `DELETE` | `/playlists/:id/tracks/:trackId` | Remover faixa da playlist | JWT |

A coleção de requisições para testes está disponível em [`backend/postman_collection.json`](backend/postman_collection.json).

> **Atenção:** o seed cria uma conta de demonstração (`teste@jwl.com`, senha `123456`). Use essas credenciais somente em ambiente local/de demonstração. Não as utilize em produção.

## ◫ Requisitos acadêmicos

O projeto também foi desenvolvido considerando os requisitos de avaliação das disciplinas de desenvolvimento frontend e backend.

| Requisito | Implementação no JWL |
| --- | --- |
| React + Vite | Aplicação frontend baseada em React e Vite |
| Componentização | Interface dividida em componentes por responsabilidade |
| SPA e navegação | React Router DOM |
| Responsividade | Layout com utilitários do Tailwind CSS |
| Formulários controlados | Telas de login e cadastro |
| Armazenamento de token | JWT armazenado no `localStorage` |
| Rotas protegidas | Componente `PrivateRoute` |
| Consumo de API | Serviço centralizado em `frontend/src/services/api.js` |
| Variáveis de ambiente | `VITE_API_URL` |
| Renderização dinâmica | Dados recebidos da API renderizados nos componentes |
| Context API | Contextos de Player e UI |
| Player real | Elemento HTML `<audio>` controlado com `useRef` |
| Tratamento de erros | Middleware backend e tratamento de falhas no frontend |
| Feedback visual | Sonner |
| Skeleton loading | Estados de carregamento na interface |
| CSS Modules | `GlowButton.module.css` |
| API REST | Rotas Express separadas por recurso |
| Banco relacional | MySQL com Prisma e migrations |
| Validação | Schemas com Zod |
| Segurança | JWT e hash de senhas com bcrypt |
| Upload | Multer para áudio e imagens |

## ◇ Transparência sobre o uso de IA

Este projeto foi desenvolvido com uso de ferramentas de inteligência artificial como apoio ao processo de implementação. A participação da IA variou de acordo com a etapa:

- **Backend:** uma parte significativa da implementação foi desenvolvida com auxílio substancial de IA; alguns trechos e funcionalidades foram gerados integralmente por ferramentas de IA.
- **Frontend:** a IA também auxiliou em ajustes finais, correções e implementação de partes específicas. Isso não representa a origem de toda a interface.
- **Identidade visual e design:** grande parte do frontend, incluindo a direção visual, criação e composição dos logotipos, escolha da paleta de cores e boa parte da estilização com Tailwind CSS, foi feita manualmente pelo autor.
- **Documentação:** este README foi elaborado com auxílio de IA a partir da análise dos arquivos do repositório e dos requisitos do projeto.

O objetivo desta declaração é deixar claro onde a IA participou, sem atribuir a ela o trabalho manual de design e frontend, nem esconder sua participação na implementação do backend.

<div align="center">
  <a href="https://www.aihonestybadge.com/">
    <img src="https://www.aihonestybadge.com/badges/ai-assisted.svg" alt="AI Assisted Badge" height="32" />
  </a>
  <br />
  <sub>AI Assisted — declaração de transparência, não uma certificação ou auditoria independente.</sub>
</div>

## 🚧 Roadmap

- [x] Estrutura inicial do frontend e identidade visual.
- [x] Player de áudio integrado à interface.
- [x] Context API para estado do player e da interface.
- [x] API Express e integração com Prisma.
- [x] Autenticação e rotas protegidas.
- [x] CRUD de artistas, álbuns, faixas e playlists.
- [x] Upload de arquivos de áudio e imagens.
- [x] Favoritos e organização de playlists.
- [x] Revisão geral, testes e correções finais.
- [x] Deploy do backend e banco de dados.
- [x] Deploy público do frontend na Vercel.
- [x] Documentação final e validação de todos os requisitos.

## ☁ Deploy

<a href="https://jwl-player.vercel.app">
  <img src="https://img.shields.io/badge/Vercel-Online-black?style=for-the-badge&logo=vercel" alt="Deploy Vercel online" />
</a>
<a href="https://jwl-api-production.up.railway.app/health">
  <img src="https://img.shields.io/badge/Railway-API%20Online-0B0D0E?style=for-the-badge&logo=railway" alt="API Railway online" />
</a>

O JWL Player está hospedado e acessível em produção na Vercel (Frontend) e na Railway (Backend + MySQL).

**Frontend (Vercel):** https://jwl-player.vercel.app  
**Backend / API (Railway):** https://jwl-api-production.up.railway.app

## Desenvolvedor

<div align="center">
  <strong>Enzo Meneghin Lustosa</strong>
  <br />
  Desenvolvedor do JWL Player
  <br /><br />
  <a href="https://github.com/enzomlustosa">
    <img src="https://img.shields.io/badge/GitHub-enzomlustosa-181717?style=for-the-badge&logo=github" alt="GitHub de Enzo Meneghin Lustosa" />
  </a>
  <a href="https://github.com/enzomlustosa/JWL-Player">
    <img src="https://img.shields.io/badge/Projeto-JWL%20Player-FF0666?style=for-the-badge&logo=github&logoColor=white" alt="Repositório JWL Player" />
  </a>
</div>

---

<div align="center">
  <sub>JWL Player · Uma biblioteca musical pessoal, construída faixa por faixa.</sub>
</div>
