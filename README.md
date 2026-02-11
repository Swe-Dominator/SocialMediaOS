<div align="center">
  <h1>⚡ SocialMediaOS</h1>
  <p><strong>The all-in-one Social Media Operating System</strong></p>
  <p>Manage social accounts, schedule content, track leads, build funnels, run affiliate campaigns, and monitor compliance — all from a single dashboard.</p>

  <br/>

  ![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
  ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
  ![License](https://img.shields.io/badge/License-MIT-green)
</div>

---

## 📸 Screenshots

<details>
<summary>Click to expand screenshots</summary>

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Affiliate Links

![Affiliate Links](docs/screenshots/affiliate-links.png)

### Social Accounts

![Social Accounts](docs/screenshots/social-accounts.png)

### Analytics

![Analytics](docs/screenshots/analytics.png)

</details>

---

## ✨ Features

### 📱 Social Media Management

- **Multi-platform accounts** — Connect Facebook, Instagram, YouTube, TikTok, LinkedIn, Twitter, Pinterest, Threads
- **Content Calendar** — Create, schedule, and publish posts across platforms
- **Engagement Analytics** — Track likes, comments, shares, and reach per post

### 👥 CRM & Lead Management

- **Contacts Database** — Full CRUD with search, filtering by status, and lead scoring
- **Sales Pipelines** — Kanban-style board with drag-and-drop deal management
- **Bulk Import** — Import leads via CSV or JSON payloads

### 🔗 Affiliate Marketing Suite

- **Cloaked Links** — Auto-generated short slugs with click tracking
- **Sub-ID Tracking** — Granular campaign attribution (e.g., `tiktok_video_001`)
- **Bridge Pages** — Customizable warm-up pages with themes, headlines, and benefit lists
- **Revenue Dashboard** — Real-time clicks, conversions, and revenue per link

### 📄 Landing Pages

- **Template Engine** — 5 built-in templates (Hero CTA, Video Opt-in, Split Feature, etc.)
- **Conversion Tracking** — Visits, conversions, and CVR per page
- **Publish/Unpublish** — One-click toggle for page visibility

### 🛡️ Compliance Sentinel

- **Content Scanner** — Scan posts for banned words (crypto scheme, guaranteed results, etc.)
- **FTC Disclosure Checks** — Verify affiliate disclosures are present
- **Custom Rules** — Platform-specific rules with severity levels

### 📊 Analytics & Dashboard

- **Unified KPIs** — Social accounts, posts, leads, pipeline value, affiliate metrics at a glance
- **Event Tracking** — Post published, lead created, form submission, link click, page visit, deal created
- **Charts** — Interactive bar charts, area charts, and pie charts via Recharts

---

## 🏗️ Architecture

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │────▶│   Backend    │────▶│  PostgreSQL  │
│  React/Vite  │     │ Express/Node │     │     16       │
│  Port 3000   │     │  Port 4000   │     │  Port 5432   │
└──────────────┘     └──────┬───────┘     └──────────────┘
                            │
                     ┌──────▼───────┐
                     │    Redis     │
                     │   Port 6379  │
                     └──────────────┘
```

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Vite, Tailwind CSS, Recharts, Lucide Icons | SPA with dark theme UI |
| **Backend** | Node.js 20, Express, Prisma ORM | RESTful API with JWT auth |
| **Database** | PostgreSQL 16 | Relational data (12 models) |
| **Cache** | Redis 7 | Session caching, job queues |
| **Proxy** | Nginx | Reverse proxy for frontend |
| **Orchestration** | Docker Compose | Single-command deployment |

---

## 🚀 Quick Start

### Prerequisites

- **Docker Desktop** (v20+) with Docker Compose
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/Swe-Dominator/SocialMediaOS.git
cd SocialMediaOS
```

### 2. Start All Services

```bash
docker compose up -d
```

This will:

1. Pull PostgreSQL 16 and Redis 7 images
2. Build the backend and frontend Docker images
3. Start all 4 services with health checks
4. Run Prisma schema push to create database tables
5. Seed the database with demo data

### 3. Open the App

```
URL:    http://localhost:3000
Admin:  admin@smos.dev / Admin123!
Demo:   demo@smos.dev  / Demo123!
```

---

## 📁 Project Structure

```
SocialMediaOS/
├── docker-compose.yml          # Service orchestration
├── backend/
│   ├── Dockerfile              # Multi-stage Node.js build
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma       # 12 data models + enums
│   │   └── seed.js             # Demo data population
│   └── src/
│       ├── index.js            # Express server + route mounting
│       ├── middleware/
│       │   ├── auth.js         # JWT authentication + RBAC
│       │   └── errorHandler.js # Centralized error handling
│       └── routes/
│           ├── auth.js         # Register, Login, /me
│           ├── users.js        # User management (Admin)
│           ├── socialAccounts.js
│           ├── posts.js        # CRUD + publish simulation
│           ├── leads.js        # CRUD + search + bulk import
│           ├── pipelines.js    # Pipelines + Deals
│           ├── landingPages.js
│           ├── affiliateLinks.js # Cloaked links + click tracking
│           ├── bridgePages.js
│           ├── compliance.js   # Content scanner + rules
│           ├── analytics.js    # Events + summary aggregation
│           └── dashboard.js    # Unified KPI endpoint
├── frontend/
│   ├── Dockerfile              # Multi-stage Vite build + Nginx
│   ├── nginx.conf              # Reverse proxy config
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── api.js              # Centralized API client
│       ├── context/
│       │   └── AuthContext.jsx # JWT auth state management
│       ├── components/
│       │   └── Layout.jsx      # Sidebar + header shell
│       └── pages/
│           ├── Login.jsx
│           ├── Dashboard.jsx
│           ├── SocialAccounts.jsx
│           ├── ContentCalendar.jsx
│           ├── Contacts.jsx
│           ├── Pipelines.jsx
│           ├── LandingPages.jsx
│           ├── AffiliateLinks.jsx
│           ├── BridgePages.jsx
│           ├── Compliance.jsx
│           ├── Analytics.jsx
│           └── Settings.jsx
```

---

## 🔐 Security

| Feature | Implementation |
|---------|---------------|
| **Authentication** | JWT tokens with bcrypt password hashing |
| **Authorization** | Role-based access control (ADMIN, MANAGER, AGENT, VIEWER) |
| **Input Validation** | Zod schema validation on all endpoints |
| **Security Headers** | Helmet.js middleware |
| **CORS** | Configurable origin whitelist |
| **Error Handling** | Centralized handler — no stack traces in production |

---

## 🔌 API Reference

All endpoints require `Authorization: Bearer <token>` header (except auth routes).

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create a new account |
| `POST` | `/api/auth/login` | Authenticate and receive JWT |
| `GET` | `/api/auth/me` | Get current user |
| `GET` | `/api/dashboard` | Aggregated KPIs |
| `GET/POST` | `/api/social-accounts` | Manage platform connections |
| `GET/POST` | `/api/posts` | Content creation and scheduling |
| `POST` | `/api/posts/:id/publish` | Publish a post |
| `GET/POST` | `/api/leads` | Contact management |
| `POST` | `/api/leads/bulk` | Bulk import contacts |
| `GET/POST` | `/api/pipelines` | Sales pipeline management |
| `POST` | `/api/pipelines/:id/deals` | Create deals in a pipeline |
| `GET/POST` | `/api/landing-pages` | Landing page builder |
| `GET/POST` | `/api/affiliate-links` | Cloaked link management |
| `GET` | `/api/affiliate-links/:slug/click` | Track link clicks |
| `GET/POST` | `/api/bridge-pages` | Affiliate bridge pages |
| `POST` | `/api/compliance/scan` | Scan content for violations |
| `GET/POST` | `/api/compliance/rules` | Manage compliance rules |
| `GET` | `/api/analytics/summary` | Aggregated analytics |
| `GET` | `/api/analytics/events` | Raw event list |

---

## 🐳 Docker Commands

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f

# View specific service logs
docker compose logs -f backend

# Stop all services
docker compose down

# Stop and remove volumes (reset database)
docker compose down -v

# Rebuild after code changes
docker compose build --no-cache && docker compose up -d
```

---

## 🛠️ Development (Without Docker)

### Backend

```bash
cd backend
npm install
# Set DATABASE_URL and REDIS_URL in .env
npx prisma db push
npx prisma db seed
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🗺️ Roadmap

- [ ] Drag-and-drop pipeline board
- [ ] Real social media API integrations (Meta, X, TikTok)
- [ ] AI-powered content generation
- [ ] Browser automation for lead scraping
- [ ] Postback URL integration for affiliate networks
- [ ] Email notification system
- [ ] Team collaboration & permissions
- [ ] Dark/light theme toggle
- [ ] Mobile responsive optimizations
- [ ] Webhook event system

---

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">
  <sub>Built with ❤️ using Node.js, React, PostgreSQL, and Docker</sub>
</div>
