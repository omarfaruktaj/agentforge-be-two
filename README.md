# 🚀 Next.js 16 Starter Template

**Production-ready, fully optimized, framework-agnostic template**

A clean, minimal foundation for building any type of web application with Next.js 16, TypeScript, and modern best practices.

## ✨ What's Included

### Core Features

- 🏗️ **Next.js 16** — App Router, Server Components, Turbopack
- 🔐 **Authentication** — Multi-provider (Credentials, Google, GitHub)
- 👤 **User Management** — Profiles, sessions, roles/permissions
- ⚙️ **Settings** — User preferences and account management
- 📊 **Dashboard** — Generic starting page
- 🎨 **UI Library** — shadcn/ui with Tailwind CSS 4
- 📦 **Prisma ORM** — Database with SQLite (dev) / PostgreSQL (prod)
- 🔄 **TanStack Query** — Server state management
- 🌗 **Dark Mode** — Built-in with next-themes
- 📝 **TypeScript** — Strict mode, full type safety

### Developer Experience

- ✅ **Zero Duplication** — Consolidated utilities and configs
- ✅ **Best Practices** — Modern Next.js patterns
- ✅ **Fully Typed** — Complete TypeScript coverage
- ✅ **Optimized** — React Compiler, Turbopack
- ✅ **Well Documented** — Comprehensive guides included
- ✅ **Ready to Extend** — Clear patterns for adding features

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun
- PostgreSQL or SQLite

### Setup

```bash
# Clone the template
git clone https://github.com/yourusername/nextjs-starter.git
cd nextjs-starter

# Install dependencies
bun install
# or npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Initialize database
bun run db:push
# or: bun run db:migrate

# Start development server
bun run dev
# Visit http://localhost:3000
```

### First Steps

1. **Customize Configuration**

   ```bash
   # Update src/config/site.ts with your app details
   nano src/config/site.ts
   ```

2. **Add Your Features**

   ```bash
   # Create your feature folder
   mkdir src/features/your-feature
   # Follow patterns in src/features/auth/
   ```

3. **Create Your API Routes**
   ```bash
   # Use utilities from src/server/api/utils.ts
   # Example route in src/app/api/v1/your-feature/
   ```

---

## 📚 Documentation

This template includes comprehensive guides:

| Guide                                                      | Purpose                                         |
| ---------------------------------------------------------- | ----------------------------------------------- |
| [**OPTIMIZATION_GUIDE.md**](OPTIMIZATION_GUIDE.md)         | Complete optimization overview & usage patterns |
| [**QUICK_REFERENCE.md**](QUICK_REFERENCE.md)               | Common patterns and code examples               |
| [**TEMPLATE_CLEANUP_GUIDE.md**](TEMPLATE_CLEANUP_GUIDE.md) | What was removed and how to extend              |
| [**REFACTORING_SUMMARY.md**](REFACTORING_SUMMARY.md)       | Detailed refactoring audit trail                |

---

## 🎯 Architecture

### Configuration Hierarchy

```
Environment Variables (process.env)
    ↓
src/config/env.ts (validation)
    ↓
src/lib/time-constants.ts (derived values)
src/config/site.ts (feature config)
    ↓
Utilities & Components
```

### Core Utilities

**Authentication & Roles**

```typescript
import { extractRoleData, getPrimaryRole } from "@/server/auth/utils";

const { primaryRole, permissions } = extractRoleData(userRoles);
```

**Time Constants**

```typescript
import { TIME_MS, SESSION_CONFIG } from "@/lib/time-constants";

setTimeout(() => {}, TIME_MS.MINUTE);
```

**API Utilities**

```typescript
import {
  parseQueryParams,
  createApiResponse,
  requireAuth,
} from "@/server/api/utils";

const { page, limit, offset } = parseQueryParams(searchParams);
```

**Environment**

```typescript
import { isProduction, isDevelopment, getEnv } from "@/lib/env";

if (isProduction()) {
  /* ... */
}
```

---

## 📦 Tech Stack

| Layer             | Technology              |
| ----------------- | ----------------------- |
| **Framework**     | Next.js 16              |
| **Language**      | TypeScript 5            |
| **Styling**       | Tailwind CSS 4          |
| **Database**      | Prisma ORM 7            |
| **Auth**          | NextAuth.js v4          |
| **State**         | TanStack Query, Zustand |
| **UI Components** | shadcn/ui, Radix UI     |
| **Forms**         | React Hook Form, Zod    |
| **Testing**       | Vitest, Testing Library |

---

## 🔧 Development Commands

```bash
# Development
bun run dev              # Start dev server
bun run build            # Build for production
bun run start            # Start production server

# Database
bun run db:push          # Push Prisma schema
bun run db:migrate       # Run migrations
bun run db:generate      # Generate Prisma client
bun run seed             # Seed database

# Quality
bun run lint             # Run ESLint
bun run test             # Run tests
bun run test:watch       # Run tests in watch mode

# Setup
bun run setup            # Run setup script
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/          # Auth routes (login, register)
│   ├── (dashboard)/     # Protected routes
│   │   ├── dashboard/   # Main dashboard
│   │   └── settings/    # User settings
│   ├── api/             # API routes
│   │   ├── auth/
│   │   ├── health/
│   │   └── v1/          # Your custom routes
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── providers/       # Context providers
│   ├── layouts/         # Page layouts
│   ├── shared/          # Shared components
│   └── ui/              # shadcn/ui components
├── config/
│   ├── env.ts          # Environment validation
│   ├── site.ts         # App configuration (CUSTOMIZE)
│   └── database.ts
├── features/
│   └── auth/           # Authentication feature
├── lib/
│   ├── time-constants.ts
│   ├── env.ts
│   ├── db.ts
│   └── utils.ts
├── server/
│   ├── auth/
│   │   ├── config.ts   # NextAuth config
│   │   └── utils.ts    # Auth utilities
│   └── api/
│       └── utils.ts    # API utilities
├── store/              # Zustand stores
├── types/              # TypeScript types
└── utils/              # Client utilities
```

---

## 🔐 Security Features

- ✅ Environment variable validation
- ✅ CSRF protection (NextAuth.js)
- ✅ Secure session management
- ✅ Password hashing (bcryptjs)
- ✅ Rate limiting ready
- ✅ Input validation (Zod)
- ✅ SQL injection prevention (Prisma)

---

## 🌍 Deployment

### Docker

```bash
bun run build
docker build -t myapp .
docker run -p 3000:3000 myapp
```

### Vercel

```bash
vercel deploy
```

### Other Platforms

Standalone build includes all dependencies:

```bash
# Build generates .next/standalone
# Deploy the standalone folder
```

---

## 🛠️ Extending the Template

### Adding a Feature

1. Create feature folder: `src/features/your-feature/`
2. Add routes: `src/app/(dashboard)/your-feature/`
3. Add API: `src/app/api/v1/your-feature/`
4. Update navigation in `src/config/site.ts`
5. Use utilities for consistency

See [TEMPLATE_CLEANUP_GUIDE.md](TEMPLATE_CLEANUP_GUIDE.md) for detailed examples.

---

## 🧪 Testing

```bash
# Run tests
bun run test

# Watch mode
bun run test:watch

# Coverage
bun run test -- --coverage
```

---

## 📊 Performance

- **React Compiler** — Automatic memoization
- **Turbopack** — Fast development builds
- **Optimized Dependencies** — No unused packages
- **Image Optimization** — Next.js Image component
- **Code Splitting** — Automatic route-based splitting

---

## 🤝 Contributing

To improve this template:

1. Fork the repository
2. Create a feature branch
3. Make improvements
4. Update documentation
5. Submit a pull request

---

## 📄 License

MIT - Feel free to use for any project

---

## 🆘 Support

- **Documentation** — See guides in root directory
- **Issues** — GitHub Issues
- **Discussions** — GitHub Discussions

---

**Built for developers who value clean code, best practices, and productivity.**

Start your next project with confidence! 🚀

- ♿ **Accessibility (a11y)** — WCAG compliance guidelines
- ⚡ **Core Web Vitals** — Performance optimization

**Backend & Data Skills:**

- 🗄️ **Prisma ORM v7** — Database skills and CLI usage
- 🗄️ **Prisma Development** — Prisma best practices
- ✅ **Zod Schema Validation** — Runtime type validation
- 📋 **React Hook Form + Zod** — Form validation patterns
- 🏪 **Zustand State Management** — Client state patterns
- 🔍 **TanStack Query** — Server state management
- 🔐 **NextAuth Authentication** — Auth.js integration
- 🔐 **Auth.js Skills** — Next.js 16 auth patterns

**Security & Infrastructure:**

- 🛡️ **OWASP Security** — Security best practices
- 🔒 **Security Best Practices** — General security guidelines
- 🔑 **RBAC Access Control** — Role-based permissions
- 🚦 **Rate Limiting** — Abuse protection patterns
- 🐳 **DevOps Engineer** — Docker, CI/CD, deployment
- 🔄 **GitHub Actions Workflow** — CI/CD automation

**Business & Productivity:**

- 💳 **Stripe Payments** — Payment integration
- 📧 **Email SMTP** — Email sending automation
- 🌐 **Internationalization (i18n)** — Multi-language support
- 🔎 **SEO Best Practices** — Search engine optimization
- 🏷️ **Meta Tags Optimizer** — SEO meta tag patterns
- 📝 **SEO AEO Best Practices** — AI engine optimization
- 📁 **File Uploads** — File upload handling
- 🔌 **WebSocket Realtime** — Real-time communication
- 📊 **API Error Handling** — Error handling patterns
- 📝 **Structured Logging** — Log standardization
- 🧪 **Vitest Testing** — Testing patterns
- 🔍 **Find Skills** — Discover and install more skills

> To add more skills: `npx skills find [query]` or browse [skills.sh](https://skills.sh/)

### DevOps

- 🐳 **Docker** — Multi-stage production build + dev compose
- 🔄 **CI/CD** — GitHub Actions for lint, test, build, deploy
- 🧪 **Testing** — Vitest with React Testing Library
- 📚 **Documentation** — Architecture, API, Security, Contributing, Deployment

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh) >= 1.2
- [Node.js](https://nodejs.org) >= 20

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/agentforge.git
cd agentforge

# Run the setup script
bun run setup

# Start development server
bun run dev
```

### Environment Variables

Copy `.env` and configure the following:

```env
# Required
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-min-32-chars"
NEXTAUTH_URL="http://localhost:3000"

# AI Providers (add as needed)
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."
GOOGLE_AI_API_KEY="AI..."

# OAuth (optional)
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (dashboard)/        # Dashboard route group
│   ├── api/v1/             # Versioned API routes
│   └── layout.tsx          # Root layout
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Sidebar, layout components
│   └── providers/          # React context providers
├── features/               # Feature modules
│   ├── auth/               # Authentication
│   ├── dashboard/          # Dashboard
│   ├── projects/           # Project management
│   ├── ai-chat/            # AI chat interface
│   └── notifications/      # Notifications
├── services/
│   └── ai/                 # AI integration layer
│       ├── providers/      # OpenAI, Anthropic, Google
│       ├── utils/          # Token counting, costs
│       ├── tools/          # AI tool registry
│       └── prompts/        # System prompts
└── lib/                    # Shared utilities
```

## 🧪 Testing

```bash
# Run all tests
bun run test

# Run tests in watch mode
bun run test -- --watch

# Run with coverage
bun run test -- --coverage
```

## 🐳 Docker

```bash
# Development
docker compose -f docker/docker-compose.yml up

# Production
docker compose -f docker/docker-compose.prod.yml up -d
```

## 📚 Documentation

| Document                             | Description                          |
| ------------------------------------ | ------------------------------------ |
| [Architecture](docs/ARCHITECTURE.md) | System design, layers, data flow     |
| [API Reference](docs/API.md)         | Endpoints, authentication, responses |
| [Security](docs/SECURITY.md)         | Auth flow, RBAC, best practices      |
| [Contributing](docs/CONTRIBUTING.md) | Development workflow, code style     |
| [Deployment](docs/DEPLOYMENT.md)     | Docker, Vercel, Fly.io guides        |

## 🛠️ Scripts

| Command         | Description                    |
| --------------- | ------------------------------ |
| `bun run dev`   | Start development server       |
| `bun run build` | Build for production           |
| `bun run start` | Start production server        |
| `bun run lint`  | Run ESLint                     |
| `bun run test`  | Run Vitest                     |
| `bun run seed`  | Seed database with sample data |
| `bun run setup` | First-time project setup       |

## 🏗️ Architecture

AgentForge follows a **feature-driven architecture** with clear separation of concerns:

- **Presentation Layer**: Pages, components, hooks
- **Feature Layer**: Self-contained feature modules
- **Service Layer**: Business logic and AI integration
- **Infrastructure Layer**: Database, auth, API routes

Each feature module contains its own types, schemas, repositories, services, components, hooks, and tests.

## 🔐 Security

- **Authentication**: NextAuth.js v4 with multiple OAuth providers
- **Authorization**: Role-based access control (RBAC)
- **Validation**: Zod schemas at all API boundaries
- **Data Protection**: Prisma ORM prevents SQL injection
- **Password Security**: bcryptjs with 12 salt rounds

See [SECURITY.md](docs/SECURITY.md) for detailed security documentation.

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

Built with ❤️ using Next.js, TypeScript, and AI.
