<div align="center">
  <img src="frontend/src/assets/images/Logo/jwl_logo.png" alt="JWL Player" width="360" />

  <h1>Projeto Fiecfy: JWL Player</h1>
  <p><strong>Crie, publique e compartilhe música.</strong></p>

  <p>
    Evolução do projeto acadêmico <strong>FIECFY</strong> — uma plataforma musical colaborativa onde cada usuário pode
    criar seu catálogo, publicar faixas, álbuns e playlists para a comunidade ou manter seus conteúdos privados.
    Reúne uploads de áudio e capas, gerenciamento de artistas, playlists pessoais e um player com visualizador reativo.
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
      <img src="https://img.shields.io/badge/AI-Assisted-7C3AED?style=for-the-badge" alt="AI Assisted" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Node.js-22%2B%20ESM-339933?logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white" alt="Prisma 7" />
    <img src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white" alt="MySQL 8" />
  </p>

  <p>
    <a href="https://jwl-player.vercel.app"><strong>▶ Abrir Aplicação (Vercel)</strong></a> •
    <a href="https://jwl-api-production.up.railway.app/health"><strong>⚡ API Healthcheck (Railway)</strong></a> •
    <a href="backend/postman_collection.json"><strong>📮 Collection Postman</strong></a>
  </p>
</div>

---

## ☁ Links em Produção

| Serviço | Plataforma | URL |
| --- | --- | --- |
| **Frontend (SPA)** | Vercel | [https://jwl-player.vercel.app](https://jwl-player.vercel.app) |
| **Backend (API REST)** | Railway | [https://jwl-api-production.up.railway.app](https://jwl-api-production.up.railway.app) |
| **Healthcheck da API** | Railway | [https://jwl-api-production.up.railway.app/health](https://jwl-api-production.up.railway.app/health) |
| **Collection de Testes** | Postman / Thunder Client | [`backend/postman_collection.json`](backend/postman_collection.json) |

---

## ✦ Sobre o projeto

O **Projeto Fiecfy: JWL Player** começou só como **"Fiecfy"**, desenvolvido como projeto final das disciplinas de Linguagem Programação III e IV (Front-end e Back-end) no curso Técnico em Informática para Internet da FIEC, inicialmente inspirado no **Spotify**. Ao longo do desenvolvimento, ganhou identidade própria e se tornou uma plataforma onde criação e descoberta musical acontecem lado a lado.

No JWL, cada pessoa pode cadastrar artistas, enviar faixas e montar álbuns com áudio, capas e cores personalizadas. Esses conteúdos podem ser publicados para que todos os usuários os encontrem e ouçam, ou mantidos privados. Playlists ajudam cada usuário a organizar sua própria seleção, inclusive com músicas públicas da comunidade. O player mantém a reprodução contínua e inclui um visualizador que reage ao áudio.

---

## ◈ Identidade visual

A interface foi construída pelo autor com foco em tema escuro, alto contraste, detalhes em rosa `#FF0666`, efeitos de glassmorphism e tipografia **Barlow**.

<div align="center">
  <img src="frontend/src/assets/images/Logo/jwl_icon.png" alt="Ícone JWL" width="96" />
  <br />
  <sub>Logomarca e paleta principal do JWL Player</sub>
</div>

<br />

| Cor | Hex | Uso |
| --- | --- | --- |
| Rosa JWL | `#FF0666` | Cor de destaque e ações principais |
| Rosa escuro | `#D90557` | Estados hover e variações de destaque |
| Vinho | `#5C0225` | Camadas, gradientes e acentos escuros |
| Fundo | `#030303` | Fundo principal |
| Superfície | `#0A0A0A` | Painéis e superfícies |
| Superfície elevada | `#121212` | Cartões, modais e controles |

---

## ✧ Funcionalidades

### Biblioteca e organização
- **Artistas:** cadastro, edição e exclusão de artistas com foto e cor de destaque.
- **Álbuns:** criação de álbuns com múltiplas faixas, capa, cor de destaque e exclusão com confirmação e limpeza automática das faixas/arquivos.
- **Faixas únicas:** upload de áudio e capa com leitura automática de duração, além de edição completa (nome, capa, áudio, artistas e `accentColor`).
- **Playlists:** cada usuário cria e edita suas próprias playlists, adiciona músicas públicas da comunidade ou suas faixas e controla se a playlist será pública ou privada.
- **Meus Favoritos:** playlist fixa e inapagável por usuário, sincronizada em tempo real com os botões de curtir (❤️) em todo o app.
- **Descoberta e compartilhamento:** faixas, álbuns e playlists públicos aparecem para todos os usuários; conteúdos privados ficam visíveis somente para quem os criou.
- **Sua Biblioteca:** acesso rápido ao conteúdo próprio e às playlists do usuário, com busca para encontrar e organizar música.
- **Limpeza de armazenamento:** exclusão lógica (`deletedAt`) em faixas e remoção automática de arquivos físicos antigos/excluídos no servidor.

### Player e experiência
- **Player contínuo:** `<audio>` controlado via Context API + `useRef`, mantendo a música tocando ao navegar entre rotas (ex.: `/app` ↔ `/settings`).
- **Persistência local:** restaura a última faixa, fila, volume e segundo exato salvo no `localStorage` ao reabrir a aplicação.
- **Controles completos:** play/pause, avançar/voltar, barra de progresso interativa com tooltip de tempo, volume/mute, aleatório e repetição.
- **FancyVisualizer:** visualizador em tela cheia com disco de vinil animado e reatividade ao áudio via Web Audio API, com cores de destaque da faixa ou do álbum.

### Conta e segurança
- Cadastro e login com **JWT Bearer** e senhas criptografadas com **bcrypt**.
- Disparo automático de e-mail de boas-vindas com **Nodemailer + Mailtrap** no cadastro (com fallback seguro caso não configurado).
- Rotas privadas no frontend via `PrivateRoute` e edição de perfil do usuário.
- Skeletons (`animate-pulse`), notificações **Sonner** e tratamento centralizado de erros na API.

---

## ⌘ Stack tecnológica

| Camada | Tecnologias |
| --- | --- |
| **Frontend** | React 19 (JavaScript Vanilla), Vite 8, React Router DOM 7 |
| **Estilização & UI** | Tailwind CSS 4, CSS Modules (`GlowButton.module.css`), Lucide React, Sonner |
| **Backend** | Node.js 22+ (ESM), Express 5 |
| **ORM & Banco** | Prisma 7 (`prisma7.config.ts` + `@prisma/adapter-mariadb`), MySQL 8 |
| **Segurança & Validação** | JWT (`jsonwebtoken`), `bcrypt`, Zod, CORS |
| **Arquivos & E-mail** | Multer (volume persistente em `/data/uploads`), Nodemailer + Mailtrap |
| **Testes & Seed** | Faker.js (`prisma db seed`), Postman Collection |
| **Deploy** | Vercel (Frontend) + Railway (API + MySQL + Volume) |

---

## ⌂ Estrutura do projeto

```text
JWL-Player/
├── backend/
│   ├── prisma/
│   │   ├── migrations/              # Histórico de migrations MySQL
│   │   ├── schema.prisma            # Models: User, Artist, Album, Track, Playlist, PlaylistTrack
│   │   └── seed.js                  # População de dados fake com Faker.js
│   ├── src/
│   │   ├── config/                  # Conexão Prisma e configuração Multer/uploads
│   │   ├── controllers/             # Regras de negócio (auth, artists, albums, tracks, playlists)
│   │   ├── middlewares/             # auth / optionalAuth, validação Zod e errorHandler global
│   │   ├── routes/                  # Rotas REST
│   │   ├── services/                # Envio de e-mail (Mailtrap)
│   │   ├── utils/                   # AppError, parseIds e serializers (DTOs)
│   │   ├── validators/              # Schemas de entrada com Zod
│   │   └── server.js                # Entry point Express
│   ├── .env.example
│   ├── package.json
│   ├── postman_collection.json      # Collection pronta para importar no Postman/Thunder Client
│   └── prisma7.config.ts
│
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Account/             # Modal de perfil do usuário
│   │   │   ├── Auth/                # Login, Register e PrivateRoute
│   │   │   ├── Content/             # Modais e formulários de criação/edição
│   │   │   ├── Contexts/            # PlayerContext/Provider e UIContext/Provider
│   │   │   ├── Display/             # Home, rotas internas e controles de navegação
│   │   │   ├── Landing/             # Landing page pública
│   │   │   ├── Misc/                # GlowButton (CSS Module), Popup, Cursor
│   │   │   ├── Player/              # PlayerBar, PlayerControls, ProgressBar, FancyVisualizer
│   │   │   ├── Settings/            # Tela de configurações
│   │   │   └── Sidebar/             # Barra lateral "Sua Biblioteca"
│   │   ├── assets/
│   │   ├── hooks/                   # Hook principal usePlayer
│   │   ├── scripts/                 # ELSD (localStorage) e frames do favicon
│   │   ├── services/                # Cliente HTTP centralizado (VITE_API_URL)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vercel.json                  # Rewrites SPA para React Router
│
└── README.md
```

---

## ▶ Como executar localmente

### Requisitos
- **Node.js 22+** e **npm**
- **MySQL 8** ou **MariaDB** em execução
- **Git**

### 1. Clone o repositório

```bash
git clone https://github.com/enzomlustosa/JWL-Player.git
cd JWL-Player
```

### 2. Crie o banco de dados local

```sql
CREATE DATABASE jwl;
```

### 3. Configure e inicie o backend

```bash
cd backend
npm install
```

Copie `backend/.env.example` para `backend/.env` e preencha suas credenciais:

```env
PORT=3000
DATABASE_URL="mysql://root:sua_senha@localhost:3306/jwl"
JWT_SECRET="substitua-por-uma-chave-secreta-forte"
FRONTEND_URL="http://localhost:5173"

# Opcional: caminho customizado de uploads (em produção: /data/uploads)
# UPLOADS_DIR="/data/uploads"

# Opcional: envio de e-mail de boas-vindas via Mailtrap
MAIL_HOST="sandbox.smtp.mailtrap.io"
MAIL_PORT=2525
MAIL_USER=""
MAIL_PASS=""
MAIL_FROM="JWL Player <no-reply@jwl.local>"
```

Aplique as migrations, gere o Prisma Client e (opcionalmente) popule dados de demonstração:

```bash
npx prisma migrate dev
npx prisma generate
npx prisma db seed
```

Inicie a API:

```bash
npm run dev
```

A API estará rodando em `http://localhost:3000` (teste em `http://localhost:3000/health`).

### 4. Configure e inicie o frontend

Em outro terminal, a partir da raiz do repositório:

```bash
cd frontend
npm install
```

Copie `frontend/.env.example` para `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

Inicie o servidor Vite:

```bash
npm run dev
```

Acesse `http://localhost:5173`.

### 5. Scripts disponíveis

| Diretório | Comando | Descrição |
| --- | --- | --- |
| `backend` | `npm run dev` | Inicia a API em desenvolvimento com Nodemon |
| `backend` | `npm start` | Executa `prisma migrate deploy` e inicia a API |
| `frontend` | `npm run dev` | Inicia o servidor de desenvolvimento Vite |
| `frontend` | `npm run build` | Gera a build de produção em `frontend/dist` |
| `frontend` | `npm run preview` | Visualiza a build localmente |
| `frontend` | `npm run lint` | Executa a verificação ESLint |

---

## ⇄ API REST

Rotas de escrita e recursos privados exigem header `Authorization: Bearer <token>`. Uploads de áudio/capa utilizam `multipart/form-data`.

| Método | Endpoint | Descrição | Acesso |
| --- | --- | --- | --- |
| `GET` | `/health` | Status da API | Público |
| `POST` | `/auth/register` | Criar conta (e cria *Meus Favoritos*) | Público |
| `POST` | `/auth/login` | Autenticar e gerar JWT | Público |
| `GET` | `/auth/me` | Consultar perfil autenticado | JWT |
| `PUT` | `/auth/me` | Atualizar perfil | JWT |
| `GET` | `/artists` | Listar artistas (`page`, `limit`, `search`) | Público |
| `GET` | `/artists/:id` | Consultar artista | Público |
| `POST` | `/artists` | Criar artista (com imagem opcional) | JWT |
| `PUT` | `/artists/:id` | Atualizar artista | JWT |
| `DELETE` | `/artists/:id` | Remover artista | JWT |
| `GET` | `/albums` | Listar álbuns com faixas e artistas | Público |
| `GET` | `/albums/:id` | Consultar álbum | Público |
| `POST` | `/albums` | Criar álbum (com capa opcional) | JWT |
| `PUT` | `/albums/:id` | Atualizar álbum | JWT |
| `DELETE` | `/albums/:id` | Remover álbum e faixas associadas | JWT |
| `GET` | `/tracks` | Listar faixas ativas (`page`, `limit`, `search`) | Público |
| `GET` | `/tracks/:id` | Consultar faixa | Público |
| `POST` | `/tracks` | Criar faixa com upload de áudio/capa | JWT |
| `PUT` | `/tracks/:id` | Atualizar faixa e arquivos | JWT |
| `DELETE` | `/tracks/:id` | Soft delete da faixa + remoção dos arquivos | JWT |
| `GET` | `/playlists` | Listar playlists (inclui favoritos do dono se autenticado) | Público / JWT opcional |
| `GET` | `/playlists/favorites` | Consultar playlist fixa *Meus Favoritos* | JWT |
| `POST` | `/playlists/favorites/toggle` | Curtir / descurtir faixa em *Meus Favoritos* | JWT |
| `GET` | `/playlists/:id` | Consultar playlist | Público / JWT opcional |
| `POST` | `/playlists` | Criar playlist | JWT |
| `PUT` | `/playlists/:id` | Atualizar playlist (bloqueado em *Meus Favoritos*) | JWT |
| `DELETE` | `/playlists/:id` | Remover playlist (bloqueado em *Meus Favoritos*) | JWT |
| `POST` | `/playlists/:id/tracks` | Adicionar faixa à playlist (N:M) | JWT |
| `DELETE` | `/playlists/:id/tracks/:trackId` | Remover faixa da playlist (N:M) | JWT |

> **Observação:** o `prisma db seed` cria um usuário local de demonstração (`teste@jwl.com`, senha `123456`) apenas para testes locais — nunca utilize em produção.

---

## ◫ Atendimento aos Requisitos Acadêmicos

| Requisito | Implementação no JWL |
| --- | --- |
| **React + Vite + Tailwind (JS Vanilla)** | Frontend em React 19, JavaScript puro (sem TypeScript), Vite 8 e Tailwind 4 |
| **Componentização & CSS Modules** | Componentes isolados por domínio + `GlowButton.module.css` |
| **SPA, Rotas & Proteção** | `react-router-dom`, `vercel.json` e `PrivateRoute` com token JWT no `localStorage` |
| **Integração & Formatação** | `VITE_API_URL`, `apiRequest`, `useEffect`, `.map()` com `key`, datas `DD/MM/AAAA` e duração `MM:SS` |
| **Context API & `<audio>` com `useRef`** | `PlayerProvider` + `UIProvider` e `<audio>` global persistente entre rotas |
| **UX & Tratamento de Erros** | Skeletons (`animate-pulse`), Toasts (`sonner`), `try/catch/finally` e `errorHandler` JSON |
| **Banco Relacional, Migrations & Seed** | MySQL 8 com Prisma 7 (`prisma migrate`), relacionamentos 1:N e N:M, `deletedAt` em `Track` e `seed.js` (Faker) |
| **Paginação, Busca & Eager Loading** | `skip`/`take`, filtro `contains`, `include` e serializers escondendo `passwordHash` |
| **Segurança, Upload & E-mail** | JWT Bearer, `bcrypt`, validação Zod, Multer (`/uploads`) e Nodemailer + Mailtrap |
| **Deploy & Documentação** | Online na Vercel e Railway + Collection Postman configurada para produção |

---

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

---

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

## Versão anterior

A versão anterior do projeto, FIECfy, está disponível no [repositório fiecfy-frontend](https://github.com/enzomlfiec/fiecfy-frontend/tree/main).
