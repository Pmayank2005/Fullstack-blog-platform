# 🏗️ Full-Stack Blog Platform — Architecture Document

> **Project**: Fullstack Blog Platform  
> **Generated**: July 12, 2026  
> **Stack**: React 19 · Express 5 · PostgreSQL · Prisma 7 · Docker

---

## 1. System Overview

```mermaid
graph TB
    subgraph Client["🖥️ Frontend — React 19 + Vite 8"]
        UI["Pages & Components"]
        RQ["React Query Cache"]
        CTX["Context Providers"]
        AX["Axios HTTP Client"]
    end

    subgraph Server["⚙️ Backend — Express 5 + Node 22"]
        MW["Middleware Stack"]
        RT["Route Layer"]
        CT["Controller Layer"]
        SV["Service Layer"]
    end

    subgraph Data["🗄️ Data — PostgreSQL"]
        PR["Prisma ORM v7"]
        DB[("PostgreSQL DB")]
    end

    UI --> RQ --> AX
    CTX --> AX
    AX -- "HTTP/JSON + JWT Bearer" --> MW
    MW --> RT --> CT --> SV --> PR --> DB
```

---

## 2. Tech Stack Summary

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Runtime** | Node.js | 22 (Alpine) | Server runtime |
| **Frontend Framework** | React | 19.2 | UI rendering |
| **Build Tool** | Vite | 8.0 | Dev server & bundler |
| **CSS** | Tailwind CSS | 4.3 | Utility-first styling |
| **Server Data** | React Query | 5.x | Async state management |
| **HTTP Client** | Axios | 1.16 | API communication |
| **Routing** | React Router DOM | 7.15 | Client-side routing |
| **Markdown** | react-md-editor / react-markdown | latest | Post authoring & rendering |
| **Icons** | Lucide React | 1.16 | Icon library |
| **Notifications** | react-hot-toast | 2.6 | Toast notifications |
| **Backend Framework** | Express | 5.2 | HTTP server |
| **ORM** | Prisma | 7.8 | Database access |
| **Database** | PostgreSQL | latest | Persistent storage |
| **Auth** | jsonwebtoken + bcryptjs | 9.x / 3.x | JWT auth & password hashing |
| **Validation** | Zod | 4.4 | Schema validation |
| **Security** | Helmet + express-rate-limit | 8.x | Headers & rate limiting |
| **Containerization** | Docker Compose | — | Multi-service orchestration |

---

## 3. Directory Structure

```
Week_4/
├── .env / .env.example          # Shared environment variables
├── docker-compose.yml           # Multi-service orchestration
├── README.md
│
├── backend/
│   ├── Dockerfile               # Multi-stage production build
│   ├── package.json
│   ├── prisma.config.ts
│   ├── prisma/
│   │   ├── schema.prisma        # Database schema (User, Post, Comment)
│   │   └── seed.js              # Database seeder
│   ├── generated/prisma/        # Auto-generated Prisma Client
│   └── src/
│       ├── server.js            # Entry point — DB connect + graceful shutdown
│       ├── app.js               # Express app — middleware pipeline
│       ├── config/index.js      # Centralized configuration
│       ├── routes/
│       │   ├── index.js         # Route aggregator
│       │   ├── auth.routes.js
│       │   ├── post.routes.js
│       │   ├── comment.routes.js
│       │   └── admin.routes.js
│       ├── controllers/         # Request → Response (thin layer)
│       │   ├── auth.controller.js
│       │   ├── post.controller.js
│       │   ├── comment.controller.js
│       │   └── admin.controller.js
│       ├── services/            # Business logic (fat layer)
│       │   ├── auth.service.js
│       │   ├── post.service.js
│       │   ├── comment.service.js
│       │   └── admin.service.js
│       ├── middleware/
│       │   ├── auth.middleware.js      # JWT protect / optionalAuth / authorize
│       │   ├── error.middleware.js     # Centralized error handler
│       │   └── validate.middleware.js  # Zod schema validation
│       ├── validations/
│       │   ├── auth.validation.js
│       │   ├── post.validation.js
│       │   └── comment.validation.js
│       └── lib/
│           ├── prisma.js        # Prisma Client singleton
│           ├── appError.js      # Custom error factories
│           ├── asyncHandler.js  # Async wrapper for controllers
│           └── slug.js          # Slug generation utility
│
└── frontend/
    ├── index.html
    ├── package.json
    └── src/
        ├── main.jsx             # React root + QueryClientProvider
        ├── App.jsx              # Provider tree (Theme → Auth → Routes)
        ├── theme.css            # Design tokens
        ├── index.css            # Global styles
        ├── App.css              # App-level styles
        ├── context/
        │   ├── AuthContext.jsx   # Auth state (user, login, logout, register)
        │   └── ThemeContext.jsx  # Theme state (dark/light toggle)
        ├── lib/
        │   ├── api.js           # Axios instance + interceptors
        │   ├── apiService.js    # Typed API service (auth, posts, comments)
        │   └── utils.js         # Shared utility functions
        ├── hooks/
        │   ├── usePosts.js      # React Query hooks for posts CRUD
        │   ├── useComments.js   # React Query hooks for comments
        │   └── useIsAdmin.js    # Admin role check hook
        ├── routes/
        │   ├── index.jsx        # BrowserRouter + all route definitions
        │   ├── ProtectedRoute.jsx
        │   └── ProtectedAdminRoute.jsx
        ├── layouts/
        │   ├── MainLayout.jsx   # App shell (Navbar + Outlet)
        │   └── AuthLayout.jsx   # Auth pages layout
        ├── pages/
        │   ├── PostsPage.jsx        # Blog feed with pagination & search
        │   ├── SinglePostPage.jsx   # Post detail + comments
        │   ├── CreatePostPage.jsx   # Markdown editor + publish
        │   ├── EditPostPage.jsx     # Edit existing post
        │   ├── LoginPage.jsx
        │   ├── RegisterPage.jsx
        │   └── AdminDashboard.jsx   # Admin panel (user/post mgmt)
        └── components/
            ├── Navbar.jsx
            ├── MarkdownEditor.jsx
            └── ui/              # Reusable UI primitives
                ├── Avatar.jsx
                ├── Button.jsx
                ├── Input.jsx
                ├── Textarea.jsx
                ├── Pagination.jsx
                ├── Skeleton.jsx
                ├── EmptyState.jsx
                └── ErrorFallback.jsx
```

---

## 4. Database Schema (ERD)

```mermaid
erDiagram
    USER ||--o{ POST : "authors"
    USER ||--o{ COMMENT : "writes"
    POST ||--o{ COMMENT : "has"

    USER {
        uuid id PK
        string email UK
        string username UK
        string password
        enum role "USER | ADMIN"
        string bio "nullable"
        string avatar "nullable"
        datetime created_at
        datetime updated_at
    }

    POST {
        uuid id PK
        string title
        string content
        string slug UK
        string excerpt "nullable"
        boolean published "default: true"
        uuid author_id FK
        datetime created_at
        datetime updated_at
    }

    COMMENT {
        uuid id PK
        string content
        uuid author_id FK
        uuid post_id FK
        datetime created_at
        datetime updated_at
    }
```

**Key design decisions:**
- UUIDs for all primary keys (security — no sequential ID enumeration)
- Cascading deletes: deleting a User removes their Posts and Comments
- Database indexes on `author_id`, `created_at`, and `slug` for query performance
- `slug` enables SEO-friendly URLs

---

## 5. Backend Architecture

### 5.1 Layered Architecture Pattern

```mermaid
graph LR
    REQ["HTTP Request"] --> MW["Middleware"]
    MW --> RT["Routes"]
    RT --> CT["Controllers"]
    CT --> SV["Services"]
    SV --> ORM["Prisma ORM"]
    ORM --> DB[("PostgreSQL")]

    style CT fill:#4f46e5,color:#fff
    style SV fill:#7c3aed,color:#fff
```

| Layer | Responsibility | Example |
|-------|---------------|---------|
| **Middleware** | Auth, validation, rate-limiting, error handling | `auth.middleware.js` |
| **Routes** | HTTP method + path → controller mapping | `post.routes.js` |
| **Controllers** | Parse request, call service, format response | `post.controller.js` |
| **Services** | Core business logic, DB queries, authorization | `post.service.js` |
| **Lib** | Shared utilities (Prisma client, errors, helpers) | `prisma.js`, `appError.js` |

### 5.2 Express Middleware Pipeline

```
Request → Helmet → CORS → Rate Limiter → Body Parser → Cookie Parser → Morgan Logger
        → Route Matching → [Auth Middleware] → [Validation] → Controller → Response
        → 404 Handler → Centralized Error Handler
```

### 5.3 API Endpoint Inventory

#### Auth (`/api/auth`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/auth/register` | ✗ | Register new user |
| `POST` | `/auth/login` | ✗ | Login, returns JWT |
| `GET` | `/auth/me` | ✓ | Get current user profile |

#### Posts (`/api/posts`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/posts` | ✗ | List posts (paginated, searchable, sortable) |
| `GET` | `/posts/slug/:slug` | ✗ | Get post by slug |
| `GET` | `/posts/:id` | ✗ | Get post by ID |
| `GET` | `/posts/user/my` | ✓ | Get authenticated user's posts |
| `POST` | `/posts` | ✓ | Create post (Zod validated) |
| `PUT` | `/posts/:id` | ✓ | Update post (owner/admin only) |
| `DELETE` | `/posts/:id` | ✓ | Delete post (owner/admin only) |

#### Comments (`/api/posts/:postId/comments`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/posts/:postId/comments` | ✗ | List comments for a post |
| `POST` | `/posts/:postId/comments` | ✓ | Add comment |
| `DELETE` | `/posts/:postId/comments/:commentId` | ✓ | Delete comment |

#### Admin (`/api/admin`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| Various | `/admin/*` | ✓ ADMIN | Admin management endpoints |

### 5.4 Standardized API Response Format

```json
// Success
{ "success": true, "data": { ... }, "message": "optional" }

// Error
{ "success": false, "message": "Error description" }

// Paginated
{ "success": true, "data": {
    "posts": [...],
    "pagination": {
      "currentPage": 1, "perPage": 10, "total": 42,
      "totalPages": 5, "hasNextPage": true, "hasPrevPage": false
    }
}}
```

---

## 6. Frontend Architecture

### 6.1 Component & Provider Tree

```mermaid
graph TD
    STRICT["StrictMode"] --> QCP["QueryClientProvider"]
    QCP --> EB["ErrorBoundary"]
    EB --> TP["ThemeProvider"]
    TP --> AP["AuthProvider"]
    AP --> ROUTER["BrowserRouter"]
    AP --> TOAST["Toaster"]
    ROUTER --> AUTH_LAYOUT["AuthLayout"]
    ROUTER --> MAIN_LAYOUT["MainLayout"]

    AUTH_LAYOUT --> LOGIN["LoginPage"]
    AUTH_LAYOUT --> REGISTER["RegisterPage"]

    MAIN_LAYOUT --> NAVBAR["Navbar"]
    MAIN_LAYOUT --> POSTS["PostsPage"]
    MAIN_LAYOUT --> SINGLE["SinglePostPage"]
    MAIN_LAYOUT --> CREATE["CreatePostPage"]
    MAIN_LAYOUT --> EDIT["EditPostPage"]
    MAIN_LAYOUT --> ADMIN["AdminDashboard"]
```

### 6.2 State Management Strategy

| State Type | Solution | Scope |
|-----------|---------|-------|
| **Server state** (posts, comments) | React Query | Global cache with stale/gc timers |
| **Auth state** (user, token) | React Context + localStorage | Global |
| **Theme state** (dark/light) | React Context | Global |
| **Form state** | Local component state | Component |
| **UI state** (modals, pagination) | Local component state | Component |

### 6.3 Data Flow — Fetching Posts

```mermaid
sequenceDiagram
    participant Page as PostsPage
    participant Hook as usePosts()
    participant RQ as React Query
    participant API as Axios Client
    participant Server as Express API
    participant DB as PostgreSQL

    Page->>Hook: usePosts({ page: 1 })
    Hook->>RQ: useQuery(queryKey, queryFn)
    RQ-->>Page: Return cached data (if fresh)
    RQ->>API: postsAPI.getAll(params)
    API->>API: Attach JWT via interceptor
    API->>Server: GET /api/posts?page=1
    Server->>DB: Prisma findMany + count
    DB-->>Server: Posts + total count
    Server-->>API: { success, data: { posts, pagination } }
    API-->>RQ: Response data
    RQ-->>Page: { data, isLoading, error }
```

### 6.4 React Query Configuration

```
Default staleTime:  2 minutes  (data considered fresh)
Default gcTime:     10 minutes (unused cache garbage collected)
Retry:              1 attempt for queries, 0 for mutations
Refetch on focus:   Disabled
```

**Query Key Factory Pattern** — All keys derived from `postKeys` object for consistent invalidation:
```
['posts']                          → all post queries
['posts', 'list', { page, ... }]  → filtered list
['posts', 'detail', slug]         → single post by slug
['posts', 'my', filters]          → current user's posts
```

---

## 7. Authentication Flow

```mermaid
sequenceDiagram
    participant User as Browser
    participant Auth as AuthContext
    participant API as Axios
    participant Server as Express
    participant JWT as JWT Library
    participant DB as PostgreSQL

    Note over User,DB: Registration / Login Flow
    User->>Auth: login({ email, password })
    Auth->>API: POST /api/auth/login
    API->>Server: Request
    Server->>DB: Find user, verify bcrypt hash
    DB-->>Server: User record
    Server->>JWT: sign({ userId }, secret, { expiresIn: 7d })
    JWT-->>Server: Token
    Server-->>API: { user, token }
    API-->>Auth: Response
    Auth->>Auth: localStorage.setItem('token', token)
    Auth->>Auth: setUser(user), setIsAuthenticated(true)

    Note over User,DB: Subsequent Requests
    User->>API: Any API call
    API->>API: Interceptor attaches Authorization: Bearer <token>
    API->>Server: Request with JWT
    Server->>JWT: verify(token)
    Server->>DB: Confirm user exists
    Server-->>API: Protected resource

    Note over User,DB: Token Expiry / Invalid
    API->>Server: Request with expired token
    Server-->>API: 401 Unauthorized
    API->>API: Response interceptor catches 401
    API->>Auth: Clear localStorage, redirect to /login
```

**Key security features:**
- Passwords hashed with **bcryptjs** (never stored in plain text)
- JWT tokens expire in **7 days** (configurable)
- Auto-logout on **401 response** via Axios interceptor
- Token validation on app mount via `GET /auth/me`

---

## 8. Security Architecture

```mermaid
graph LR
    REQ["Incoming Request"] --> HELMET["Helmet<br/>Security Headers"]
    HELMET --> CORS["CORS<br/>Origin Whitelist"]
    CORS --> RATE["Rate Limiter<br/>100 req/15min"]
    RATE --> AUTH_RATE["Auth Rate Limiter<br/>20 req/15min"]
    AUTH_RATE --> JWT_CHECK["JWT Verification"]
    JWT_CHECK --> RBAC["Role-Based Access<br/>USER | ADMIN"]
    RBAC --> ZOD["Zod Validation"]
    ZOD --> HANDLER["Request Handler"]
```

| Measure | Implementation | Details |
|---------|---------------|---------|
| **HTTP Headers** | Helmet | CSP, X-Frame-Options, HSTS, etc. |
| **CORS** | Express CORS | Whitelisted origins, credentials enabled |
| **Rate Limiting** | express-rate-limit | 100 req/15min (API), 20 req/15min (auth) |
| **Authentication** | JWT Bearer tokens | 7-day expiry, server-side user validation |
| **Authorization** | Role-based (RBAC) | `USER` and `ADMIN` roles |
| **Input Validation** | Zod schemas | All mutation endpoints validated |
| **Password Security** | bcryptjs | Salted hashing |
| **Error Handling** | Centralized middleware | No stack traces leaked in production |
| **Body Limits** | Express | 10MB JSON limit |

---

## 9. Route Protection (Frontend)

| Route | Layout | Guard | Access |
|-------|--------|-------|--------|
| `/login` | AuthLayout | PublicRoute | Unauthenticated only (redirects if logged in) |
| `/register` | AuthLayout | PublicRoute | Unauthenticated only |
| `/` | MainLayout | ProtectedRoute | Authenticated users |
| `/posts/create` | MainLayout | ProtectedRoute | Authenticated users |
| `/posts/:id` | MainLayout | ProtectedRoute | Authenticated users |
| `/posts/:id/edit` | MainLayout | ProtectedRoute | Authenticated users |
| `/admin` | MainLayout | ProtectedAdminRoute | Admin role only |

---

## 10. Deployment Architecture (Docker)

```mermaid
graph TB
    subgraph Docker["Docker Compose — blog_network"]
        FE["frontend<br/>blog_platform_web<br/>:5173"]
        BE["backend<br/>blog_platform_api<br/>:5000"]
    end

    EXT_DB[("External PostgreSQL<br/>(DATABASE_URL)")]

    FE -- "VITE_API_URL" --> BE
    BE -- "DATABASE_URL" --> EXT_DB

    USER["🌐 Browser"] --> FE
    USER --> BE
```

**Backend Dockerfile** — Multi-stage build:
1. **Builder stage**: Install all deps → generate Prisma client
2. **Production stage**: Install production deps only → copy built artifacts → health check → start

**Environment variables** flow through `.env` → `docker-compose.yml` → container `environment`.

---

## 11. Key Design Patterns

| Pattern | Where Used | Benefit |
|---------|-----------|---------|
| **Layered Architecture** | Backend (Route→Controller→Service→ORM) | Separation of concerns |
| **Repository Pattern** | Services via Prisma | Decouples business logic from DB |
| **Factory Functions** | `appError.js` error factories | Consistent error creation |
| **Query Key Factory** | `usePosts.js` postKeys object | Predictable cache invalidation |
| **Interceptor Pattern** | Axios request/response interceptors | Cross-cutting concerns (auth, errors) |
| **Provider Pattern** | React Context (Auth, Theme) | Dependency injection for global state |
| **Protected Route Pattern** | Route guards (ProtectedRoute, ProtectedAdminRoute) | Declarative access control |
| **Async Handler** | `asyncHandler.js` wrapper | Eliminates try/catch boilerplate |
| **Graceful Shutdown** | `server.js` SIGTERM/SIGINT handlers | Clean resource cleanup |
| **Optimistic UX** | React Query `placeholderData` | Smooth pagination transitions |
