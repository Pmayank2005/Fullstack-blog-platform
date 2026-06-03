# Full-Stack Blog Platform

A modern, full-stack blog application built with **React**, **Express**, **Prisma**, and **PostgreSQL**.

## 🎯 Features

- ✅ **User Authentication** - Register, login with JWT-based auth
- ✅ **Blog Posts** - Create, read, update, delete with pagination and search
- ✅ **Comments** - Add and delete comments on posts
- ✅ **Responsive Design** - Mobile-first UI with Tailwind CSS
- ✅ **Error Handling** - Comprehensive error boundaries and validation
- ✅ **Real-time Notifications** - Toast notifications for user feedback
- ✅ **Type-Safe Database** - Prisma ORM with PostgreSQL

## 📋 Prerequisites

- **Node.js** 18+ and npm 9+
- **PostgreSQL** 15+ (or use Docker)
- **Git**

## 🚀 Quick Start

### Option 1: Local Development

1. **Clone and setup**
```bash
cd Week_4

# Backend setup
cd backend
npm install
cp .env.example .env
# Update .env with your database credentials

# Frontend setup
cd ../frontend
npm install
cp .env.example .env
```

2. **Start services**

Open two terminals:

**Terminal 1 - Backend:**
```bash
cd backend
npm run prisma:migrate:dev  # Run migrations
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

3. **Access the app**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- API Health: http://localhost:5000/api/health

### Option 2: Docker Compose (Recommended)

1. **Setup environment**
```bash
cp .env.example .env
# Edit .env with your desired configuration
```

2. **Start all services**
```bash
docker-compose up --build
```

This will start:
- PostgreSQL database
- Express backend API (port 5000)
- React frontend (port 5173)

3. **Access the app**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## 📁 Project Structure

```
Week_4/
├── backend/               # Express + Prisma server
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── controllers/  # Route handlers
│   │   ├── services/     # Business logic
│   │   ├── middleware/   # Auth, validation, errors
│   │   └── lib/          # Utilities (prisma, error handling)
│   ├── prisma/
│   │   ├── schema.prisma # Database schema
│   │   └── seed.js       # Seed data
│   └── Dockerfile
│
├── frontend/             # React + Vite app
│   ├── src/
│   │   ├── pages/        # Page components
│   │   ├── components/   # Reusable components
│   │   ├── hooks/        # React Query hooks
│   │   ├── context/      # Auth context
│   │   ├── lib/          # API client, utilities
│   │   └── routes/       # Route configuration
│   └── Dockerfile
│
├── docker-compose.yml    # Multi-service orchestration
└── .env.example         # Environment template
```

## 🔧 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts Endpoints
- `GET /api/posts` - List all posts (with pagination, search, sort)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)

### Comments Endpoints
- `GET /api/posts/:postId/comments` - Get post comments
- `POST /api/posts/:postId/comments` - Create comment (protected)
- `DELETE /api/posts/:postId/comments/:commentId` - Delete comment (protected)

## 🔐 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/blog_platform
JWT_SECRET=your_secret_key
CORS_ORIGINS=http://localhost:5173,http://localhost:5174
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📦 Available Scripts

### Backend
```bash
npm run dev              # Development server with nodemon
npm run start            # Production server
npm run prisma:migrate:dev  # Create and apply migrations
npm run prisma:migrate:deploy  # Apply migrations (production)
npm run prisma:generate # Generate Prisma client
npm run seed            # Seed database with sample data
```

### Frontend
```bash
npm run dev              # Development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
```

## 🗄️ Database Schema

### User
```prisma
model User {
  id        String @id @default(cuid())
  email     String @unique
  name      String
  password  String (hashed)
  posts     Post[]
  comments  Comment[]
}
```

### Post
```prisma
model Post {
  id        String @id @default(cuid())
  title     String
  content   String
  slug      String @unique
  author    User
  comments  Comment[]
  createdAt DateTime @default(now())
}
```

### Comment
```prisma
model Comment {
  id        String @id @default(cuid())
  content   String
  post      Post
  author    User
  createdAt DateTime @default(now())
}
```

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS, React Router v7 |
| State Management | React Query, Context API |
| Backend | Express.js, Node.js |
| Database | PostgreSQL, Prisma ORM |
| Authentication | JWT (Access tokens) |
| Validation | Zod |
| Testing | (To be added) |
| Deployment | Docker, docker-compose |

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

### Database connection error
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify credentials match your PostgreSQL setup

### Prisma migration issues
```bash
# Reset database (development only)
npm run prisma:reset

# View Prisma Studio
npm run prisma:studio
```

## 📝 License

MIT License - feel free to use this for learning and development.

## 🤝 Contributing

This is an educational project. Feel free to fork and create pull requests.

## 📧 Support

For issues and questions, please open a GitHub issue.

---

**Happy blogging!** 🚀